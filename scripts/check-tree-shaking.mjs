/**
 * Fails when a built module has code that bundlers must keep although nobody uses its exports.
 * Every module is bundled alone, with nothing of it in use. Known exceptions are listed here.
 *
 * Usage, after `pnpm build:tsc`: node scripts/check-tree-shaking.mjs
 */
import { readdir } from "node:fs/promises"
import { join } from "node:path"
import { build } from "vite"

const packages = ["effect-app", "infra", "vue"]

const staticLayer = "a static layer reads `this.make`"
const known = {
  "effect-app/Model/filter/types/path/eager.js": "type tests",
  "effect-app/Schema/ext.js": "Date, Boolean and Number extend effect's own schemas",
  "effect-app/migration/nativeEffect.js": "fills a table in a loop",
  "effect-app/toast.js": "static accessors get `this`",
  "effect-app/withToast.js": staticLayer,
  "infra/CUPS.js": staticLayer,
  "infra/MainFiberSet.js": staticLayer,
  "infra/Store/codeFilter.js": "uses eval",
  "vue/commander.js": staticLayer,
  "vue/confirm.js": staticLayer,
  "vue/intl.js": "static accessors get `this`"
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

const kept = new Map()
let count = 0
for (const name of packages) {
  const dist = join(root, "packages", name, "dist")
  for (const entry of await readdir(dist, { recursive: true })) {
    if (!entry.endsWith(".js")) continue
    count++
    const code = await bundleUnused(join(dist, entry))
    if (code !== "") kept.set(`${name}/${entry}`, code)
  }
}

const unexpected = [...kept].filter(([module]) => !(module in known))
const gone = Object.keys(known).filter((module) => !kept.has(module))
for (const [module, code] of unexpected) {
  console.error(`${module} keeps this even when unused:\n${code.slice(0, 1_000).replace(/^/gm, "    ")}\n`)
}
if (unexpected.length > 0) {
  console.error("Initializers may only build values, effects go into statements: see scripts/annotate-pure-calls.mjs")
}
for (const module of gone) {
  console.error(`${module} is dropped now: remove it from \`known\` in scripts/check-tree-shaking.mjs`)
}
if (unexpected.length + gone.length > 0) process.exit(1)
console.log(
  `tree shaking: ${count - kept.size} of ${count} modules are dropped when unused, ${kept.size} are known not to be`
)
