/**
 * Marks calls in module-level initializers of built files with a pure annotation, so bundlers drop
 * the exports that nobody uses. Without it they keep every `S.String.pipe(...)`, class factory and layer.
 *
 * The rule for source code: an initializer only builds a value; whatever has an effect is a statement
 * (`register(x)`), and its module is listed in `sideEffects`. Never marked:
 * - calls that change an existing object: `Object.assign(S.Boolean, ...)`, `extendM(S.Date, ...)`, `map.set(...)`
 * - calls that run something: `Effect.runSync(...)`, `await ...`, `(() => ...)()`
 *
 * Usage: node scripts/annotate-pure-calls.mjs <dist folder>...
 */
import { decode, encode } from "@jridgewell/sourcemap-codec"
import { readdir, readFile, writeFile } from "node:fs/promises"
import { join } from "node:path"
import { pathToFileURL } from "node:url"
import ts from "typescript"

const annotation = "/*#__PURE__*/ "
const inlineMap = /^\/\/# sourceMappingURL=data:application\/json;(?:charset=[\w-]+;)?base64,(\S+)\s*$/m

/** Change their first argument. */
const extenders = new Set(["assign", "defineProperty", "defineProperties", "setPrototypeOf", "extend", "extendM"])
/** Change the object they are called on. */
const mutators = new Set([
  "add",
  "addEventListener",
  "clear",
  "delete",
  "fill",
  "pop",
  "push",
  "register",
  "reverse",
  "set",
  "shift",
  "sort",
  "splice",
  "unshift"
])
const runners = /^run(?:$|[A-Z])/

const unwrap = (node) => (ts.isParenthesizedExpression(node) ? unwrap(node.expression) : node)

/** Built right here, so nothing else can hold it. */
const isFresh = (node) => {
  const value = unwrap(node)
  return (
    ts.isCallExpression(value) ||
    ts.isNewExpression(value) ||
    ts.isObjectLiteralExpression(value) ||
    ts.isArrayLiteralExpression(value) ||
    ts.isClassExpression(value) ||
    ts.isFunctionLike(value)
  )
}

const isPure = (node) => {
  if (ts.isAwaitExpression(node.parent)) return false
  if (ts.isNewExpression(node)) return true
  const callee = unwrap(node.expression)
  if (ts.isFunctionLike(callee) || callee.kind === ts.SyntaxKind.ImportKeyword) return false
  const isMember = ts.isPropertyAccessExpression(callee)
  const name = isMember ? callee.name.text : ts.isIdentifier(callee) ? callee.text : ""
  if (runners.test(name)) return false
  if (extenders.has(name)) return node.arguments[0] !== undefined && isFresh(node.arguments[0])
  return !(isMember && mutators.has(name) && !isFresh(callee.expression))
}

const isStatic = (member) => member.modifiers?.some((m) => m.kind === ts.SyntaxKind.StaticKeyword) === true

const isInitializer = (statement) =>
  ts.isVariableStatement(statement) || ts.isClassDeclaration(statement) || ts.isExportAssignment(statement)

const isBaseClass = (node) => ts.isExpressionWithTypeArguments(node.parent) && ts.isHeritageClause(node.parent.parent)

/** What to insert where, for the calls that run when the module is loaded and are not annotated yet. */
const findInsertions = (source) => {
  const insertions = new Map()
  const visit = (node) => {
    if (ts.isFunctionLike(node) || ts.isClassStaticBlockDeclaration(node)) return
    if (ts.isPropertyDeclaration(node) && !isStatic(node)) return
    if ((ts.isCallExpression(node) || ts.isNewExpression(node)) && isPure(node)) {
      const start = node.getStart(source)
      const isAnnotated = /[@#]__PURE__\s*\*\/\s*$/.test(source.text.slice(0, start))
      if (!isAnnotated && !insertions.has(start)) {
        // Rolldown overlooks an annotation right after `extends`, but not one in parentheses.
        insertions.set(start, isBaseClass(node) ? `(${annotation}` : annotation)
        if (isBaseClass(node)) insertions.set(node.getEnd(), ")")
      }
    }
    ts.forEachChild(node, visit)
  }
  source.statements.filter(isInitializer).forEach(visit)
  return [...insertions].sort(([a], [b]) => a - b)
}

const shiftMap = (map, source, insertions) => {
  const lines = decode(map.mappings)
  for (const [position, text] of insertions.toReversed()) {
    const { character, line } = source.getLineAndCharacterOfPosition(position)
    for (const segment of lines[line] ?? []) {
      if (segment[0] >= character) segment[0] += text.length
    }
  }
  return { ...map, mappings: encode(lines) }
}

export const annotatePureCalls = (code, fileName = "module.js") => {
  const source = ts.createSourceFile(fileName, code, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS)
  const insertions = findInsertions(source)
  if (insertions.length === 0) return code
  let annotated = ""
  let last = 0
  for (const [position, text] of insertions) {
    annotated += code.slice(last, position) + text
    last = position
  }
  annotated += code.slice(last)
  return annotated.replace(inlineMap, (line, base64) => {
    const map = shiftMap(JSON.parse(Buffer.from(base64, "base64").toString("utf8")), source, insertions)
    return line.replace(base64, () => Buffer.from(JSON.stringify(map)).toString("base64"))
  })
}

const main = async (folders) => {
  for (const folder of folders) {
    for (const entry of await readdir(folder, { recursive: true })) {
      if (!entry.endsWith(".js")) continue
      const file = join(folder, entry)
      const code = await readFile(file, "utf8")
      const annotated = annotatePureCalls(code, file)
      if (annotated !== code) await writeFile(file, annotated)
    }
  }
}

if (process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main(process.argv.slice(2))
}
