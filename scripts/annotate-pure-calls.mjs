/**
 * Marks calls in module-level initializers of built files with a pure annotation, so bundlers drop
 * the exports that nobody uses. Without it they keep every `S.String.pipe(...)`, class factory and layer.
 *
 * The rule for source code: an initializer only builds a value; whatever has an effect is a statement
 * (`register(x)`), and its module is listed in `sideEffects`. Bundlers apply an annotation to the whole
 * chain that starts there, so a chain is only marked if every call in it is pure. Never marked:
 * - calls that change an object that may exist already: `Object.assign(S.Boolean, ...)`, `map.set(...)`
 * - calls that run something: `Effect.runSync(...)`, `effect.pipe(Effect.runSync)`, `await ...`, `(() => ...)()`
 *
 * Where this is too careful, annotate the call in the source.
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
/** Change the object they are called on, or something else through a callback. */
const mutators = new Set([
  "add",
  "addEventListener",
  "clear",
  "delete",
  "fill",
  "forEach",
  "on",
  "once",
  "pop",
  "push",
  "register",
  "reverse",
  "set",
  "shift",
  "sort",
  "splice",
  "subscribe",
  "unshift"
])
/** Call the functions they are given at once. */
const callers = new Set(["extend", "extendM", "filter", "flatMap", "map", "pipe", "reduce"])
const runners = /^(?:run|unsafeRun)(?:$|[A-Z])/

const isCall = (node) => ts.isCallExpression(node) || ts.isNewExpression(node)
const unwrap = (node) => (ts.isParenthesizedExpression(node) ? unwrap(node.expression) : node)

const nameOf = (node) => {
  if (ts.isIdentifier(node)) return node.text
  if (ts.isPropertyAccessExpression(node)) return node.name.text
  if (ts.isElementAccessExpression(node) && ts.isStringLiteral(node.argumentExpression)) {
    return node.argumentExpression.text
  }
  return undefined
}

/** Built right here, so nothing else can hold it. What another call returns may be shared. */
const isFresh = (node) => {
  const value = unwrap(node)
  if (ts.isCallExpression(value)) {
    const callee = unwrap(value.expression)
    const name = nameOf(callee)
    if (extenders.has(name)) return value.arguments[0] !== undefined && isFresh(value.arguments[0])
    if (callee.getText() === "Object.create") return true
    return ts.isPropertyAccessExpression(callee) && (name === "set" || name === "add") && isFresh(callee.expression)
  }
  return (
    ts.isNewExpression(value) ||
    ts.isObjectLiteralExpression(value) ||
    ts.isArrayLiteralExpression(value) ||
    ts.isClassExpression(value) ||
    ts.isFunctionLike(value)
  )
}

/** Names a function that runs something, such as `Effect.runSync`. */
const mentionsRunner = (node) => {
  if (ts.isFunctionLike(node)) return false
  if (ts.isPropertyAssignment(node)) return mentionsRunner(node.initializer)
  return runners.test(nameOf(node) ?? "") || ts.forEachChild(node, mentionsRunner) === true
}

/** Does something when evaluated. What functions in it do later does not count. */
const hasEffect = (node) => {
  if (ts.isFunctionLike(node)) return false
  return (
    ts.isAwaitExpression(node) ||
    ts.isDeleteExpression(node) ||
    ts.isTaggedTemplateExpression(node) ||
    ts.isPostfixUnaryExpression(node) ||
    (ts.isPrefixUnaryExpression(node) && /^(?:\+\+|--)/.test(node.getText())) ||
    (ts.isBinaryExpression(node) && ts.isAssignmentOperator(node.operatorToken.kind)) ||
    (isCall(node) && !isPure(node)) ||
    ts.forEachChild(node, hasEffect) === true
  )
}

/** A function, inline or by name, that has an effect when called. */
const changesSomething = (node) => (ts.isFunctionLike(node) ? hasEffect(node.body) : mutators.has(nameOf(node)))

/** Judges the call and what it is called on. Effects in arguments stay even if the call is dropped. */
const isPure = (node) => {
  if (ts.isAwaitExpression(node.parent) || ts.isTaggedTemplateExpression(node.parent)) return false
  const callee = unwrap(node.expression)
  const args = node.arguments ?? []
  if (ts.isFunctionLike(callee) || callee.kind === ts.SyntaxKind.ImportKeyword) return false
  if (hasEffect(callee) || mentionsRunner(callee) || args.some(mentionsRunner)) return false
  if (ts.isNewExpression(node)) return true
  const name = nameOf(callee)
  if (name === undefined && ts.isElementAccessExpression(callee)) return false
  if (callers.has(name) && args.some(changesSomething)) return false
  if (extenders.has(name)) return args[0] !== undefined && isFresh(args[0])
  return ts.isIdentifier(callee) || !mutators.has(name) || isFresh(callee.expression)
}

const isStatic = (member) => member.modifiers?.some((m) => m.kind === ts.SyntaxKind.StaticKeyword) === true

const isInitializer = (statement) =>
  ts.isVariableStatement(statement) || ts.isClassDeclaration(statement) || ts.isExportAssignment(statement)

const isBaseClass = (node) => ts.isExpressionWithTypeArguments(node.parent) && ts.isHeritageClause(node.parent.parent)

/** What to insert where, for the calls that run when the module is loaded and are not annotated yet. */
const findInsertions = (source) => {
  const insertions = new Map()
  const seen = new Set()
  const visit = (node) => {
    if (ts.isFunctionLike(node) || ts.isClassStaticBlockDeclaration(node)) return
    if (ts.isPropertyDeclaration(node) && !isStatic(node)) return
    const start = node.getStart(source)
    // The first call found at a position is the last one of its chain, so it speaks for all of them.
    if (isCall(node) && !seen.has(start)) {
      seen.add(start)
      const isAnnotated = /[@#]__PURE__\s*\*\/\s*$/.test(source.text.slice(0, start))
      if (!isAnnotated && isPure(node)) {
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
  // `pnpm watch` adds its flag to the last command of the build.
  await main(process.argv.slice(2).filter((argument) => !argument.startsWith("-")))
}
