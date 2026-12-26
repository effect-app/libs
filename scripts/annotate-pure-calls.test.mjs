import assert from "node:assert/strict"
import { test } from "node:test"
import { annotatePureCalls } from "./annotate-pure-calls.mjs"

const annotate = (initializer) => annotatePureCalls(`const x = ${initializer}`).slice("const x = ".length)

const unmarked = {
  "changes an existing object": [
    "map.set('a', 1)",
    "getThing().map.set('a', 1)",
    "getShared().set('a', 1)",
    "registry.register('a').build()",
    "Object.assign(S.Boolean, { a })",
    "Object.assign(shared.value, { a })",
    "pipe(map, (m) => m.set('a', 1))",
    "pipe(a, registry.register)",
    "list.map((a) => { count++ })",
    "(counter.value = 1).toString()"
  ],
  "runs something": [
    "Effect.runSync(effect)",
    "Effect['runSync'](effect)",
    "Effect.runSync(effect).pipe(f)",
    "effect.pipe(Effect.runSync)",
    "pipe(effect, Effect.runSync)",
    "pipe(effect, Effect.runSyncWith(services))",
    "pipe(effect, (e) => Effect.runSync(e))",
    "new Runner().run(effect)",
    "makeRuntime(layer).runSync(effect)",
    "(() => { effect() })()",
    "(() => { effect() })().foo()",
    "(await load()).foo()",
    "await load().foo()",
    "load()`a`"
  ]
}
for (const [reason, initializers] of Object.entries(unmarked)) {
  for (const initializer of initializers) {
    test(`does not mark what ${reason}: ${initializer}`, () => assert.equal(annotate(initializer), initializer))
  }
}

const marked = {
  // Only the call in the argument: it stays as long as the call around it.
  "Object.assign(getShared(), { a })": "Object.assign(/*#__PURE__*/ getShared(), { a })",
  "extendM(schema.pipe(f), g)": "extendM(/*#__PURE__*/ schema.pipe(f), g)",
  "S.String.pipe(f)": "/*#__PURE__*/ S.String.pipe(f)",
  "S.Class('A')({ runId: S.String })": "/*#__PURE__*/ S.Class('A')({ runId: S.String })",
  "Effect.sync(() => Effect.runSync(effect))": "/*#__PURE__*/ Effect.sync(() => Effect.runSync(effect))",
  "new Map().set('a', 1)": "/*#__PURE__*/ new Map().set('a', 1)",
  "Object.assign({}, a)": "/*#__PURE__*/ Object.assign({}, a)",
  // The effect in the argument stays, as only the call around it may go.
  "make(Effect.sync(f), map.set('a', 1))": "/*#__PURE__*/ make(/*#__PURE__*/ Effect.sync(f), map.set('a', 1))"
}
for (const [initializer, expected] of Object.entries(marked)) {
  test(`marks ${initializer}`, () => {
    assert.equal(annotate(initializer), expected)
    assert.equal(annotate(expected), expected)
  })
}

test("puts a marked base class in parentheses", () => {
  assert.equal(annotatePureCalls("class A extends B()('a') {}"), "class A extends (/*#__PURE__*/ B()('a')) {}")
})

test("leaves statements and functions alone", () => {
  const code = "register(a)\nconst f = () => make()\nclass A { b = make() }"
  assert.equal(annotatePureCalls(code), code)
})
