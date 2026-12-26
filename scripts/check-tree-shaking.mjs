/**
 * Fails when a built module has code that bundlers must keep although nobody uses its exports, or when
 * they drop code that has to stay. Every module is bundled alone, with nothing of it in use. The effects
 * that are known to stay are listed here.
 *
 * Usage, after `pnpm build:tsc`: node scripts/check-tree-shaking.mjs
 */
import { readdir } from "node:fs/promises"
import { join } from "node:path"
import ts from "typescript"
import { build } from "vite"

const packages = ["effect-app", "infra", "vue"]

/** What stays of a module: a part of each statement that has an effect. */
const known = {
  // Type tests.
  "effect-app/Model/filter/types/path/eager.js": ["expectTypeOf()"],
  // These extend effect's own schemas and must not get lost.
  "effect-app/Schema/ext.js": ["extendM(S.Date,", "Object.assign(S.Boolean,", "Object.assign(S.Number,"],
  // Fills a table.
  "effect-app/migration/nativeEffect.js": ["for (const replacement of nativeEffectReplacements)"],
  // Static accessors get `this`.
  "effect-app/toast.js": ['Context.Opaque()("Toast")'],
  "vue/intl.js": ['Context.Opaque()("I18n")'],
  // A static layer reads `this.make`.
  "effect-app/withToast.js": ['Context.Service()("WithToast"'],
  "infra/CUPS.js": ["class CUPS extends"],
  "infra/MainFiberSet.js": ['Context.Service()("MainFiberSet"'],
  "vue/commander.js": ['Context.Service()("Commander"'],
  "vue/confirm.js": ["class Confirm extends"],
  // Has no effect, but `eval` could use every declaration.
  "infra/Store/codeFilter.js": []
}

const root = join(import.meta.dirname, "..")

/** What is left of the module, without the imports. */
const bundleUnused = async (file) => {
  const entry = "\0entry"
  const result = await build({
    configFile: false,
    logLevel: "silent",
    root,
    build: {
      write: false,
      minify: false,
      rolldownOptions: {
        input: entry,
        external: (id) => id !== entry && id !== file,
        // Reading from an external namespace would count as an effect, as its exports are not known here.
        treeshake: { moduleSideEffects: (id) => id === file, propertyReadSideEffects: false }
      }
    },
    plugins: [
      {
        name: "entry",
        enforce: "pre",
        resolveId: (id) => (id === entry || id === file ? id : { external: true, id }),
        load: (id) => (id === entry ? `import ${JSON.stringify(file)}` : undefined)
      }
    ]
  })
  return result.output[0].code.replace(/^(?:import|export) .*$|^\/\/.*$/gm, "").trim()
}

/** The statements that have an effect. Declarations are only there because these, or `eval`, use them. */
const effectsIn = (code) =>
  ts
    .createSourceFile("kept.js", code, ts.ScriptTarget.Latest, true)
    .statements.filter((statement) => !ts.isVariableStatement(statement) && !ts.isDeclarationStatement(statement))
    .map((statement) => statement.getText())

const problems = []
let count = 0
let kept = 0
for (const name of packages) {
  const dist = join(root, "packages", name, "dist")
  for (const entry of await readdir(dist, { recursive: true })) {
    if (!entry.endsWith(".js")) continue
    count++
    const module = `${name}/${entry}`
    const code = await bundleUnused(join(dist, entry))
    if (code !== "") kept++
    const expected = known[module]
    const effects = effectsIn(code)
    const unexpected = effects.filter((effect) => !expected?.some((part) => effect.includes(part)))
    if (code !== "" && expected === undefined && unexpected.length === 0) unexpected.push(code)
    for (const effect of unexpected) {
      problems.push(`${module} keeps this even when unused:\n${effect.slice(0, 1_000).replace(/^/gm, "    ")}\n`)
    }
    for (const part of expected ?? []) {
      if (!effects.some((effect) => effect.includes(part))) problems.push(`${module} loses \`${part}\` when unused`)
    }
    if (code === "" && expected?.length === 0) problems.push(`${module} is dropped now: remove it from \`known\``)
  }
}

if (problems.length > 0) {
  console.error(problems.join("\n"))
  console.error("Initializers may only build values, effects go into statements: see scripts/annotate-pure-calls.mjs")
  process.exit(1)
}
console.log(
  `tree shaking: ${count - kept} of ${count} modules are dropped when unused, ${kept} keep what they are known to keep`
)
