# @effect-app/vue-components

## 4.2.2

### Patch Changes

- Updated dependencies [3bed648]
  - effect-app@4.2.2
  - @effect-app/vue@4.2.2

## 4.2.1

### Patch Changes

- 780ba25: Bundlers now drop what is unused: built modules mark the calls in their initializers as pure, `@effect-app/vue-components` declares its side effects, and the two command line programs declare theirs.
- Updated dependencies [780ba25]
  - @effect-app/vue@4.2.1
  - effect-app@4.2.1

## 4.2.0

### Patch Changes

- Updated dependencies [17ec58d]
- Updated dependencies [85fc987]
  - effect-app@4.2.0
  - @effect-app/vue@4.2.0

## 4.1.2

### Patch Changes

- Updated dependencies [41d7f91]
  - effect-app@4.1.2
  - @effect-app/vue@4.1.2

## 4.1.1

### Patch Changes

- 64ffded: Upgrade `effect` and `@effect/*` packages to `4.1.5`.
- Updated dependencies [64ffded]
- Updated dependencies [f6b8a12]
  - effect-app@4.1.1
  - @effect-app/vue@4.1.1

## 4.1.0

### Patch Changes

- Updated dependencies [b1668a6]
  - effect-app@4.1.0
  - @effect-app/vue@4.1.0

## 4.0.6

### Patch Changes

- Updated dependencies [2debb81]
- Updated dependencies [b2e7d58]
- Updated dependencies [555d9e2]
  - @effect-app/vue@4.0.6
  - effect-app@4.0.6

## 4.0.5

### Patch Changes

- Updated dependencies [385600d]
  - effect-app@4.0.5
  - @effect-app/vue@4.0.5

## 4.0.4

### Patch Changes

- bf6a79e: Update Effect dependencies to 4.0.6.
- Updated dependencies [bf6a79e]
- Updated dependencies [bf6a79e]
  - effect-app@4.0.4
  - @effect-app/vue@4.0.4

## 4.0.3

### Patch Changes

- Updated dependencies [6317235]
  - effect-app@4.0.3
  - @effect-app/vue@4.0.3

## 4.0.2

### Patch Changes

- Updated dependencies [76911ed]
- Updated dependencies [7a99d1b]
  - effect-app@4.0.2
  - @effect-app/vue@4.0.2

## 4.0.1

### Patch Changes

- 222e619: Remove effect-app helpers that Effect already provides, and add `migrateEffectAppSource` to rewrite call sites.

  Deleted aliases and wrappers now live in Effect: `String.capitalize` / `uncapitalize`, `Struct.keys`, `Record.values`, `absurd`, `Tuple.make`, `Option.isSome`, `Option.liftPredicate` for non-empty arrays, `Array.chunksOf`, `Chunk.findFirst` / `findLast` / `partition` / `containsWith`, `Array.dedupeWith`, `Effect.annotateLogsScoped`, `Deferred.await`, `Effect.fromOption`, `Result.fromOption`, and `DateTime.add` / `subtract`. `Schema.DateValid` was an alias of `Schema.Date`. The date-fns calendar wrappers and the `date-fns` dependency are gone.

  `effect-app/migration/nativeEffect` exports the replacement table and `migrateEffectAppSource(source)`, which rewrites those imports in one file. `dropUndefined` and `fromBool` stay, along with `groupByT` (any key, entry list), `randomElement`, `findFirstMap`, and the schema constructors that add construction defaults.

  `effect-app/DateTime` adds `makeZonedLocal` and `pipeZonedLocal`. `makeZonedLocal` attaches the process timezone to a `Date` without moving the instant. `pipeZonedLocal` runs the functions passed to it and returns that instant with `DateTime.toDateUtc`. `DateAdd*` and `DateSub*` migrate to `pipeZonedLocal(date, DateTime.add({ days }))`, which keeps the local calendar.

  `Chunk.containsWith` calls the equivalence as `(needle, element)`. The old `elem` called it as `(element, needle)`, so only a symmetric equivalence is unchanged. `Record.values` expects one value type, so a mapped type whose value depends on its key should use `Object.values`.

- Updated dependencies [222e619]
  - effect-app@4.0.1
  - @effect-app/vue@4.0.1

## 4.0.0

### Major Changes

- 52b0b01: Fix Schema->Codec
- 52b0b01: Effect v4 beta

### Minor Changes

- 07dd7b9: Add stream mutation support throughout the Vue commander pipeline.

  - `asStreamResult` utility (mirrors `asResult`, accepts `Stream<A, E, R>` or a factory). Reactive ref updates with each emitted value (`waiting: true`) and finalises once the stream ends (`waiting: false`); errors surface as `AsyncResult.failure`.
  - `clientFor` now exposes `mutateStream` for stream-type requests as a factory `(options?) => [resultRef, execute] & { id, running?, progress? }`. Always invoke `()` (optionally with `{ progress }`) to obtain a fresh ref+execute pair — independent invocations don't share state. Helpers expose the same shape under `xxxStream`.
  - `Command.wrapStream(client.x)` and `Command.wrap(client.x)` build a CommanderWrap from a stream entry; the factory is called per command build.
  - `Command.fn(client.x.mutateStream)` and `Command.fn(client.x.mutateStream({ progress }))` accept a stream factory or already-called tuple-with-id; the resulting command exposes `running` (live `AsyncResult`) and `progress` (formatted loading info) only when the factory was called with a `progress: (result) => Progress | undefined` formatter, where `Progress = string | { text: string; percentage: number }`.
  - `CommandBase` adds `progress?: Progress` so the `CommandButton` component overrides the Vuetify `loader` slot with a `v-progress-circular` (using `model-value` for percentage when available, otherwise indeterminate) and the formatted text alongside.
  - New example `examples/streamMutation.ts` shows modelling a long-running export operation that streams `OperationProgress | ExportComplete` events.

- a03a248: `CommandButton`: add `optionalInput` prop accepting `Option<I>`. `Some` enables button and fires click with value; `None` disables. Use when input is gated by a `computed` rather than a `v-if` on the button. Also bind `:disabled` on the `<v-btn>` (previously only `aria-disabled`).
- 5b507ae: chore: update @tanstack/vue-form to version 1.32.0 and refactor OmegaTaggedUnion component to use 'tag' instead of 'state'
- ed07e7a: Restore OmegaForm input reactivity broken by the @tanstack/vue-form 1.32 bump — the Field slot's state prop became a stale snapshot, so bind inputs to the reactive field.state instead.
- 186de3a: Stop forcing Date/Map/Set Encoded shapes to JSON.

  `Schema.Date` / `ReadonlySet` / `ReadonlyMap` now keep native Encoded types (`Date`, `Set`, `Map`). Use `DateFromString`, `ReadonlySetFromArray`, and `ReadonlyMapFromArray` when the Encoded form must be JSON. The query DSL accepts those native values, including array ops (`includes` / `in` / `includes-any`) on `Date[]` and `ReadonlySet` fields. Memory, Disk, SQL, and Cosmos convert Encoded Date/Map/Set through `Schema.toCodecJson` on write/read; query parameters and defaults lower the same way from the store schema. App types such as DateOnly stay native Encoded and JSON-lower via that schema — not a type registry.

- 07b9661: OmegaForm number fields now render Vuetify 4's `v-number-input` instead of `v-text-field type="number"` (`range` keeps its `v-slider`). Precision is schema-driven (`S.Int` → 0, plain numbers → free decimals), controls default to the stacked variant, and any `VNumberInput` prop (`precision`, `step`, `control-variant`, `decimal-separator`, ...) can be overridden per field via attrs. Schema `min`/`max` are exposed to assistive tech as spinbutton ARIA bounds but are deliberately not passed as component props, so out-of-range values keep reaching schema validation and show its localized error instead of being silently clamped.
- b9586f8: Refine `mutateStream` shape and progress reporting.

  - `mutateStream(options?)` now returns the `execute` callable directly, with `id`, `running?`, and `progress?` attached as properties. Tuple form `[ref, execute]` is gone — invoke the callable to run the stream, or pass it (or the factory) to `Command.fn` / `Command.wrap` / `Command.wrapStream`.
  - `progress` formatter return type widened from `string | undefined` to `Progress | undefined`, where `Progress = string | { text: string; percentage: number }`.
  - Stream failures now bubble through the execute effect's typed error channel `E` instead of being swallowed. The reactive `AsyncResult` ref still mirrors the failure for live progress UI.
  - `CommandBase.progress?: Progress` replaces `progressText?: string`. `CommandButton` overrides the Vuetify `loader` slot when `progress` is set, rendering a `v-progress-circular` (bound to `model-value` when a `percentage` is supplied, otherwise `indeterminate`) alongside the formatted text.
  - Factories and callables are branded with `_streamFactory` / `_streamCallable` so `Command.fn` / `Command.wrap` can disambiguate them from plain mutate functions.

- 8ff0bf9: - `CommandButton`: add optional `:map-progress` prop to compute progress from `command.result` via a custom mapper function
  - `CommandBase`: add optional `result` field exposing reactive `AsyncResult` state
  - Export `Progress` type from `@effect-app/vue`
  - `streamFn`: pipe operators now receive the initial `Effect<Stream>` (or `Stream`) value unchanged; `Stream.unwrap` is deferred until after all combinators, enabling use of `withDefaultToast` and other Effect-level combinators
  - Add `makeStreamMutation2`: like `makeStreamMutation` but returns `Effect<Stream>` per invocation (with invalidation via `Stream.ensuring`), for use with `streamFn` combinators
  - Expose `streamFn` on `XClient.Y` stream handlers and on the `Command` object
  - Expose `mutateStream2` on `XClient.Y` stream handlers, with a `wrapStream` helper that calls `streamFn` with the handler and provided combinators

### Patch Changes

- 439cbeb: Adopt module system from effect-smol: replace barrel imports with specific submodule imports (`import * as X from "effect-app/X"` / `import * as X from "effect/X"`).
- a53cdcd: temp revert
- f37889d: Fixes optionalKey input in OmegaForm
- 50ce7e6: Cleanup after tsgolint + oxlint-codegen-plugin migration:

  - Wire `@effect-app/eslint-codegen-model/oxlint` via `jsPlugins` object form (`{ name: "codegen", specifier: ... }`) so the `codegen/codegen` rule key resolves.
  - Drop `eslint-plugin-codegen` dep, patch, and `augmentedConfig` helper — codegen now runs through oxlint.
  - Break cyclic workspace dep between `eslint-codegen-model` and `eslint-shared-config`; remove dead `eslint.config.mjs` from `eslint-codegen-model`.
  - Switch `@effect-app/vue` to oxlint-only (no `.vue` files in `src`); drop its ESLint config and `eslint-shared-config` devDep.
  - Restore `@typescript-eslint` plugin and rules in shared `baseConfig` so inline `eslint-disable @typescript-eslint/...` directives resolve in `@effect-app/vue-components` (the only remaining ESLint consumer, for `.vue` files).
  - Add `globals.browser` to `vueConfig` so browser globals (`window`, `console`, `URL`, etc.) resolve.

- 6cfd83d: update effect to latest beta
- 505bfa9: Add concurrent decode helper APIs and migrate decode callsites to use them.

  - Add `withDefaultParseOptions` and keep `DefaultParseOptions` centralized.
  - Export `decodeEffectConcurrently` and `decodeUnknownEffectConcurrently` from Schema and SchemaParser modules.
  - Update repository, queue, client, form, and CLI decode paths to use concurrent decode helpers.
  - Keep schema constructors free of hardcoded parse concurrency overrides.

- 52b0b01: Beta25
- e091134: OmegaForm now runs field validation in ordered composition: OmegaForm-generated field rules first, then original schema checks. This makes custom schema filters (for example `S.makeFilter` checks) show during `onChange`/`onBlur` while preserving existing OmegaForm validation behavior and messages.
- 10b55ff: update packages
- 52b0b01: fix conversion
- c1e71a6: remove unnecessary span?
- b4ea50f: Add `FixedNuxtErrorBoundary`, extracted from duplicated per-project copies. Wraps Nuxt's error boundary with injectable `captureException`/`toastError`/`debug` props, distinguishes supported errors (setup/template) from unsupported ones (native event handlers, reported but not rendered), ignores interrupts-only Effect `CauseException` failures, and clears itself on route change.
- 2d24b25: Fixes Redacted casting
- 16fa809: Fix defaultsValueFromSchema for transformed struct schemas (e.g. decodeTo) in unions. Walk the AST properly instead of relying on schema-level .fields/.from chains.
- 23f14da: bump
- 55c6572: update packages
- cbf7488: Render indexed OmegaForm inputs outside form.Array and avoid duplicate error entries for registered array fields.
- c991be1: update packages
- 22e979c: wrap vuetify reset
- 4b95009: use Finite instead of Number
- dc465e3: update to latest effect beta
- 297331a: bogus
- 7fe9d97: omegaform: validate all fields on submit before delegating to tanstack handleSubmit, ensuring submit reveals all validation errors.
- 8c645d5: update to latest effect
- 04fc985: bump to release
- a37aa38: Update to effect beta 43
- c1e73de:
- d867272: the return of `Context`
- 0c42d67: move out Commander and friends from experimental
- 50ce7e6: Replace typescript-eslint with oxlint-tsgolint for type-aware lint. Drop ESLint entirely from non-vue packages (cli, effect-app, infra) — they now use only `oxlint --type-aware`. Vue packages keep ESLint to run `@effect-app/no-await-effect` (no tsgolint equivalent) via `@typescript-eslint/parser` + `vue-eslint-parser`.
- 52b0b01: Update Effect dependencies to 4.0.0-beta.31 across workspace packages.
- 4d41107: Uses onBlur instead of intrusive onChange
- eb28ea5: bogus
- 9d015d8: OmegaForm number fields accept both "." and "," while typing: the wrong separator is translated to the active one (locale or explicit decimal-separator). Int fields no longer silently block decimals (precision null): invalid values go through and the schema error shows.
- 635038a: OmegaForm: expose native input types `tel`, `url`, `color`, `time`, `search` (already supported by `getInputType`), and render an editable text input with a dev `console.warn` for any input type no renderer branch handles (e.g. an unrecognized `"unknown"` schema type or a custom `type`) instead of rendering nothing.
- ffc27b4: OmegaForm: deep-fill defaults for nullable nested structs. When a `S.NullOr(S.Struct(...))` field materialises because one child was filled, its untouched nullable siblings are now normalized to `null` (or their schema default) — in the live form state, and during validation and decoding — instead of being rejected as "field must not be empty".
- 07b9661: Localize `S.isBetween` validation failures: the violated side now maps to the `validation.number.min` / `validation.number.max` messages instead of falling back to the English default formatter. Also fixes the inverted `isExclusive` flag on the min/max messages for `isGreaterThan[OrEqualTo]` / `isLessThan[OrEqualTo]` (inclusive checks now say "at least/at most", strict ones "greater/less than").
- ff432eb: OmegaForm: meta extraction now walks the encoded (source) side of struct-level `decodeTo` transformations, so the outer schema drives field-level validation. Example: `S.Struct({ amount: S.NonNegativeInt }).pipe(S.decodeTo(S.Struct({ amount: S.PositiveInt }), ...))` now lets users enter `0` without a field error and the decode fallback can rewrite it before submit.
- 7695621: Fix OmegaForm default inputs leaking the internal form object as a native `form="[object Object]"` attribute, restoring browser implicit Enter-key submission. Adds a Storybook repro for the default Vuetify input renderer.
- 45951a0: OmegaForm: register custom input components per `type` via `omegaConfig.inputs`. Registered components receive the `OmegaRendererProps` contract (`{ inputProps, field, state }`) and a registered key makes `<form.Input type="...">` type-valid. Resolution order: per-instance `#default` slot → `inputs[type]` → built-in renderer. `createUseFormWithCustomInput` also honors `omegaConfig.inputs`: per-`type` registrations override the universal custom input, with the same typed `type` inference. Also drops the redundant `validators` forwarding to the internal input.
- 6eb0e52: Refactor `OmegaForm` into focused modules and switch validation to a form-level `onDynamic` validator with `revalidateLogic()` so cross-field checks re-validate on every input change. `OmegaFormStuff.ts` is gone, split into `meta/{types,checks,createMeta,walker,defaults,redacted}.ts`, `validation/localized.ts`, `errors.ts`, `hocs.ts`, `inputs.ts`, `submit.ts`, `persistency.ts`, and `types.ts`; `useOmegaForm.ts` is orchestration-only.

  Restored localization parity for `S.Email` (matched via the refine's `identifier` annotation) and for `S.Literals` / `S.Array(S.Literals(...))` (via an AST pre-pass that stamps `validation.not_a_valid` so Effect's formatter — which bypasses both hooks for `AnyOf` issues — picks them up through `findMessage`).

  Behavior tweaks worth noting: per-field standard-schema validators are removed in favor of one form-level dynamic validator; `OmegaInput`'s `:key="fieldKey"` re-mount is gone; the post-change `errorMap.onSubmit` reset is gone (relies on TanStack revalidation); JSON-schema-derived annotations are no longer merged into `FieldMeta`. Public exports are preserved.

- 635038a: Typecheck the OmegaForm Storybook stories (previously outside `tsconfig` scope) and migrate them off removed/renamed Schema APIs surfaced by it: `.withDefault` → `.withConstructorDefault`, error-filter `{ path, message }` → `{ path, issue }`, dropped deprecated `overrideDefaultValues`, and an `OmegaAutoGenMeta` type argument. Internal only — no change to the published API.
- 0fe925d: Tag-aware `ProjectableFromDomain` for `projectComputed`: projection Encoded fields must exist on the matching domain tagged state (or be computed). Prevents Overview.List SchemaErrors when cancel states omit workflow lock fields like `activeRequest`.
- 40585ca: Keep tag-aware `ProjectableFromDomain` for `projectComputed` only; restore loose key-presence guard for `project()` so view DTOs with reshaped fields keep typechecking.
- 52b0b01: Update Effect dependencies to 4.0.0-beta.28 across workspace packages.
- dead0a9: Fix OmegaForm required override handling so omitted boolean props fall back to schema metadata.
- cec026d: update packages
- beae3a0: Remove `withDefaultConstructor` wrapper, use `S.withConstructorDefault` directly with `Effect.succeed`/`Effect.sync`.
- ddd9505: Rename stream mutation helpers: `mutateStream` → `mutateToResult`, `mutateStream2` → `mutate`.
- ad0ede6: Keep tag-aware `ProjectableGuard` on both `project()` and `projectComputed` (no loose key-only paper-over).

  Hardening:

  - single-literal tags allow dual same-tag domain variants (KeysOfUnion of matched members)
  - multi-tag / string tags still require keys on every matched member
  - optional projection/domain keys checked by key presence only (not optional-assignability)

  Call sites must project domain-owned fields per tagged state.

- 61e93d8: bump
- 79074cf: Fixes optionalKey in OmegaForm handling
- 52b0b01: Update Effect dependencies to 4.0.0-beta.29 across workspace packages.
- 52b0b01: update vue-components with more effect v4
- b53382e: fix: vue components were bundling effect modules
- d2b265f: Make OmegaInput's built-in input configuration props explicit so renderer attrs remain reserved for UI-library extensions.
- 6ffa729: Fixes useOmegaFormErrorStale stale errorMap
- 13a048d: Handles blur in veutify
- e176e49: Fixes Redacted Meta in Omega Form
- d4bf24a: Add `Command.withDefaultToastStream` — a stream-aware combinator for `streamFn` that properly handles the full stream lifecycle (waiting/success/failure toasts). Unlike `withDefaultToast`, it waits for the stream to drain before showing the success toast and correctly handles stream errors.

  Strongly type `CommandBase` with `RA`/`RE` type params for `result`, and update `CommandButton`'s `mapProgress` prop to be typed as `(result: AsyncResult<RA, RE>) => Progress | undefined`.

- 52b0b01: fix union default value
- b8b9080: update packages
- 52b0b01: Configure Changesets fixed versioning for public packages.
- 9992e70: pass options
- ab2fd8d: Fix `FixedNuxtErrorBoundary` losing the app's router: `vue-router` was missing from `vite.config.mts`'s Rollup `external` list, so it got bundled into the library output with its own `Symbol("router")` injection key a different instance from the host app's real `routerKey`. `useRouter()` inside the component therefore always returned `undefined`, crashing on `.afterEach` (500 in SSR). `vue-router` is now external like `vue`, so the component resolves the host app's actual router instance.
- 2476064: Handle string form validation errors in OmegaForm.Errors without crashing, and safely ignore unsupported error values.
- 52b0b01: update effect to 4.0.0-beta.37 and drop the Schema Class disableValidation workaround now that the patched effect schema covers it
- fac725d: update effect to latest beta
- 3200fa8: apply the remaining formatting and autofix cleanup across the vue packages
- c3299f7: update packages
- 547e2e1: Update effect packages to `4.0.0-beta.107` (from `beta.90`): `effect`, `@effect/platform-node`, `@effect/platform-browser`, `@effect/atom-vue`, `@effect/sql-sqlite-node`, `@effect/vitest`, and `fast-check` to `^4.9.0`. Sync `repos/effect` subtree from `Effect-TS/effect` (effect-smol stopped publishing tags after beta.98).

  API adaptations for beta.107:

  - `concurrency: "inherit"` → `"unbounded"`
  - `Schema.ErrorClass` / `TaggedErrorClass` → `Schema.Error` / `TaggedError`
  - `Schema.LazyArbitrary` → `Schema.Arbitrary`
  - `Schema.DateValid` / `isDateValid` removed (`Schema.Date` rejects invalid dates)
  - `SchemaIssue` constructors no longer take `Option` (annotations + input)
  - filter meta via `annotations.representation` instead of `annotations.meta`
  - `context.defaultValue` → `context.constructorDefault` (single Link)
  - Class detection via `~constructor` + static `identifier`
  - Redacted detection via `representation.id`
  - localized StandardSchema hooks updated for new issue/input model
  - provide `NodeCrypto.layer` for cluster sqlite tests
  - default `sync-effect` subtree URL → `Effect-TS/effect`

- 52b0b01: update effect to 4.0.0-beta.36, adapt to Option<A> revert from A | undefined
- Update effect packages to 4.0.0-beta.52
- 3e855bc: Update Effect packages to `4.0.0-beta.83` (from `beta.74`): `effect`, `@effect/platform-node`, `@effect/platform-browser`, `@effect/sql-sqlite-node`, `@effect/atom-vue`, `@effect/vitest`.

  Adapt the infra workflow engines to beta.83 API changes:

  - `Schema.Defect` is now a constructor function — use `S.Defect()` when building the deferred-exit codec (the bare constant no longer produces a usable schema and crashed `toType`).
  - `Workflow` exposes its name as `_tag` instead of `name`. `WorkflowEngineSqlite`/`WorkflowEngineCosmos` now key the registry, codec caches, and persisted `workflow_name` off `workflow._tag`, fixing crash-recovery (stale-lease re-drive previously registered under an `undefined` key and never matched).

- 78d076a: Update effect packages to `4.0.0-beta.84` (`effect`, `@effect/platform-node`, `@effect/platform-browser`, `@effect/atom-vue`, `@effect/sql-sqlite-node`, `@effect/vitest`).
- ffd140f: Update effect packages to `4.0.0-beta.86` (from `beta.84`): `effect`, `@effect/platform-node`, `@effect/platform-browser`, `@effect/atom-vue`, `@effect/sql-sqlite-node`, `@effect/vitest`. No source changes required — typecheck and tests pass unchanged.
- e8842aa: Update effect packages to `4.0.0-beta.88` (from `beta.86`): `effect`, `@effect/platform-node`, `@effect/platform-browser`, `@effect/atom-vue`, `@effect/sql-sqlite-node`, `@effect/vitest`. Also bump `@effect-app/cli` to `2.1.0-beta.35`. No source changes required — typecheck and tests pass unchanged.
- b6dda09: Update effect packages to `4.0.0-beta.90` (from `beta.88`): `effect`, `@effect/platform-node`, `@effect/platform-browser`, `@effect/atom-vue`, `@effect/sql-sqlite-node`, `@effect/vitest`. No source changes required — typecheck and tests pass unchanged.
- 8bd5bfe: Update effect packages to `4.0.0-rc.112` (from `beta.107`): `effect`, `@effect/platform-node`, `@effect/platform-browser`, `@effect/atom-vue`, `@effect/sql-sqlite-node`, `@effect/vitest`. Sync `repos/effect` subtree from `Effect-TS/effect` at `effect@4.0.0-rc.112`.

  API adaptations for rc.112:

  - cluster encoded driver `resetAddress` → batched `resetAddresses`
  - Cosmos `unprocessedMessages` honors optional `limit` / `addresses` (only claimed rows are returned)
  - Service Bus `Runners.make` supplies `codecFor` for schema-aware RPC serialization
  - `pnpm subtree:effect` passes `--url https://github.com/Effect-TS/effect.git` (published CLI still defaults to effect-smol)
  - JSON Schema check constraints are compacted onto the parent (`minLength`/`maxLength` instead of `allOf`)

- 3bb6770: Point the package `exports` at `src` (`.vue`/`.ts`) for workspace/source consumption, matching `effect-app` and `@effect-app/vue`. The published package is unchanged — `publishConfig.exports` still ships the built `dist` artifacts, so registry consumers keep getting compiled output. This lets linked/source consumers (e.g. via embedded-source mode) load the components from `src` without a build step; runtime `.vue` is compiled by the consumer's bundler and types resolve via `vue-tsc`.
- ae1f4c0: OmegaForm/Vuetify: fix `@update:model-value` handler type mismatches on `v-text-field`, `v-textarea` and `v-radio-group` (wrap `field.handleChange` so Vuetify's concrete event value is accepted), and type the `v-radio` `:key`. Drop the stale `@vue-skip` on `Dialog` slot pass-through.

  Tooling: bind Vuetify component types during type-checking via a typecheck-only `types/vuetify-shims.d.ts` so `<v-text-field>` etc. resolve in the editor and `pnpm check`, with declaration emit isolated in `tsconfig.build.json` (no Vuetify global augmentation leaks into published types, no runtime bundle). Enable `noUnusedLocals`/`noUnusedParameters` in the check config.

- bfeaef0: fix forms
- 92b52d0: Bump
- Updated dependencies [eddda2e]
- Updated dependencies [07dd7b9]
- Updated dependencies [439cbeb]
- Updated dependencies [da83c1f]
- Updated dependencies [b2df3fa]
- Updated dependencies [199e9a5]
- Updated dependencies [b035b1c]
- Updated dependencies [664e83d]
- Updated dependencies [a4dff57]
- Updated dependencies [ba4bdc3]
- Updated dependencies [52b0b01]
- Updated dependencies [eceb3a3]
- Updated dependencies [9d3495e]
- Updated dependencies [3436d44]
- Updated dependencies [52b0b01]
- Updated dependencies [f317c5e]
- Updated dependencies [e585c9c]
- Updated dependencies [e4ff9a6]
- Updated dependencies [33b0544]
- Updated dependencies [99c43c4]
- Updated dependencies [52b0b01]
- Updated dependencies [08d092c]
- Updated dependencies [947fe20]
- Updated dependencies [21ac90a]
- Updated dependencies [a74a894]
- Updated dependencies [32f05c8]
- Updated dependencies [50ce7e6]
- Updated dependencies [6cfd83d]
- Updated dependencies [1c858d3]
- Updated dependencies [52b0b01]
- Updated dependencies [6a3d364]
- Updated dependencies [aa5ef5c]
- Updated dependencies [08d30af]
- Updated dependencies [8ff0bf9]
- Updated dependencies [992d9fa]
- Updated dependencies [505bfa9]
- Updated dependencies [939bebc]
- Updated dependencies [2b4c324]
- Updated dependencies [ba789a2]
- Updated dependencies [ab289d4]
- Updated dependencies [52b0b01]
- Updated dependencies [99a2e9b]
- Updated dependencies [e0c4835]
- Updated dependencies [8753c52]
- Updated dependencies [32dbc54]
- Updated dependencies [0a0030f]
- Updated dependencies [0263827]
- Updated dependencies [0263827]
- Updated dependencies [d23e3f6]
- Updated dependencies [aeb17bc]
- Updated dependencies [c0e5a1b]
- Updated dependencies [10b55ff]
- Updated dependencies [14aba14]
- Updated dependencies [a0075b8]
- Updated dependencies [f052d38]
- Updated dependencies [f233f3d]
- Updated dependencies [18bae5b]
- Updated dependencies [f313973]
- Updated dependencies [edc52e4]
- Updated dependencies [ea1bd46]
- Updated dependencies [85a8275]
- Updated dependencies [50b022e]
- Updated dependencies [52b0b01]
- Updated dependencies [47e3742]
- Updated dependencies [4149577]
- Updated dependencies [04fc985]
- Updated dependencies [458bb1b]
- Updated dependencies [3365758]
- Updated dependencies [54ec1ef]
- Updated dependencies [f21190c]
- Updated dependencies [1176240]
- Updated dependencies [0d4e0b8]
- Updated dependencies [31739d7]
- Updated dependencies [0b21a02]
- Updated dependencies [bbaa67e]
- Updated dependencies [a211c12]
- Updated dependencies [347af48]
- Updated dependencies [d195003]
- Updated dependencies [7519318]
- Updated dependencies [1b38043]
- Updated dependencies [07a57b6]
- Updated dependencies [bd26832]
- Updated dependencies [3053760]
- Updated dependencies [52b0b01]
- Updated dependencies [55c6572]
- Updated dependencies [f88ea34]
- Updated dependencies [dd239fa]
- Updated dependencies [66fd718]
- Updated dependencies [52b0b01]
- Updated dependencies [c991be1]
- Updated dependencies [d738811]
- Updated dependencies [702d51c]
- Updated dependencies [fc41dcf]
- Updated dependencies [8fffc3c]
- Updated dependencies [52b0b01]
- Updated dependencies [34f6a97]
- Updated dependencies [a788432]
- Updated dependencies [10e90d5]
- Updated dependencies [4b95009]
- Updated dependencies [52b0b01]
- Updated dependencies [178480a]
- Updated dependencies [2e4c018]
- Updated dependencies [c7fbd58]
- Updated dependencies [985176b]
- Updated dependencies [50d7fc1]
- Updated dependencies [dc465e3]
- Updated dependencies [f44800c]
- Updated dependencies [21017d5]
- Updated dependencies [0541f0d]
- Updated dependencies [2ebf8ae]
- Updated dependencies [8c645d5]
- Updated dependencies [8cb3de4]
- Updated dependencies [30c512d]
- Updated dependencies [50b022e]
- Updated dependencies [52b0b01]
- Updated dependencies [b952f19]
- Updated dependencies [a37aa38]
- Updated dependencies [99c43c4]
- Updated dependencies [52b0b01]
- Updated dependencies [28a0b29]
- Updated dependencies [c1e73de]
- Updated dependencies [d867272]
- Updated dependencies [1b57aa4]
- Updated dependencies [0c42d67]
- Updated dependencies [774a9b3]
- Updated dependencies [d67d17a]
- Updated dependencies [8f09f77]
- Updated dependencies [50ce7e6]
- Updated dependencies [d71d976]
- Updated dependencies [2aa8e5e]
- Updated dependencies [ed1b8a9]
- Updated dependencies [29a1e57]
- Updated dependencies [186de3a]
- Updated dependencies [52b0b01]
- Updated dependencies [52b0b01]
- Updated dependencies [6fff09c]
- Updated dependencies [11422f8]
- Updated dependencies [eb28ea5]
- Updated dependencies [52b0b01]
- Updated dependencies [8f1cf6a]
- Updated dependencies [ee9694e]
- Updated dependencies [52a31dd]
- Updated dependencies [52b0b01]
- Updated dependencies [ca94edf]
- Updated dependencies [d1c15d3]
- Updated dependencies [4bc4a27]
- Updated dependencies [a1b59bc]
- Updated dependencies [dc07df5]
- Updated dependencies [0fe925d]
- Updated dependencies [40585ca]
- Updated dependencies [5ac46cb]
- Updated dependencies [a354345]
- Updated dependencies [52b0b01]
- Updated dependencies [186de3a]
- Updated dependencies [1e4c989]
- Updated dependencies [aeb17bc]
- Updated dependencies [48d9f36]
- Updated dependencies [52b0b01]
- Updated dependencies [52b0b01]
- Updated dependencies [d31253f]
- Updated dependencies [5615e47]
- Updated dependencies [3e46e7b]
- Updated dependencies [18fd1df]
- Updated dependencies [cec026d]
- Updated dependencies [4622a75]
- Updated dependencies [88838fb]
- Updated dependencies [b3ed68a]
- Updated dependencies [f16e766]
- Updated dependencies [3bae238]
- Updated dependencies [b2e438f]
- Updated dependencies [f150cf9]
- Updated dependencies [0c88f78]
- Updated dependencies [d16845e]
- Updated dependencies [261470f]
- Updated dependencies [beae3a0]
- Updated dependencies [ddd9505]
- Updated dependencies [8792221]
- Updated dependencies [1f103b2]
- Updated dependencies [0054611]
- Updated dependencies [7bd8234]
- Updated dependencies [54bfc59]
- Updated dependencies [ad0ede6]
- Updated dependencies [89d8b3a]
- Updated dependencies [52b0b01]
- Updated dependencies [08d2e70]
- Updated dependencies [9ea024d]
- Updated dependencies [5f9cd6a]
- Updated dependencies [6252808]
- Updated dependencies [e6f2341]
- Updated dependencies [28777c1]
- Updated dependencies [821468d]
- Updated dependencies [2495ace]
- Updated dependencies [0b3e00e]
- Updated dependencies [52b0b01]
- Updated dependencies [c215db8]
- Updated dependencies [12abb55]
- Updated dependencies [0cff7c1]
- Updated dependencies [ba61aad]
- Updated dependencies [c1a6fdc]
- Updated dependencies [8ae8b53]
- Updated dependencies [a5248a9]
- Updated dependencies [37089ea]
- Updated dependencies [0e824ef]
- Updated dependencies [52b0b01]
- Updated dependencies [eb06b32]
- Updated dependencies [52b0b01]
- Updated dependencies [52b0b01]
- Updated dependencies [52b0b01]
- Updated dependencies [dd73a4a]
- Updated dependencies [025de47]
- Updated dependencies [0fa0e80]
- Updated dependencies [acfdc9e]
- Updated dependencies [1186b09]
- Updated dependencies [9be71e1]
- Updated dependencies [a69da09]
- Updated dependencies [3c1f52d]
- Updated dependencies [3a8c710]
- Updated dependencies [186de3a]
- Updated dependencies [b9586f8]
- Updated dependencies [0054611]
- Updated dependencies [583393f]
- Updated dependencies [828d264]
- Updated dependencies [61a3931]
- Updated dependencies [8ff0bf9]
- Updated dependencies [7fa3045]
- Updated dependencies [3dc0d2a]
- Updated dependencies [d4bf24a]
- Updated dependencies [459697f]
- Updated dependencies [738b482]
- Updated dependencies [3eda52e]
- Updated dependencies [fa3533e]
- Updated dependencies [b52b424]
- Updated dependencies [7c25dbb]
- Updated dependencies [b8b9080]
- Updated dependencies [b90fa30]
- Updated dependencies [57db551]
- Updated dependencies [3613e87]
- Updated dependencies [52b0b01]
- Updated dependencies [7119320]
- Updated dependencies [e944bca]
- Updated dependencies [dbcc53b]
- Updated dependencies [18b915f]
- Updated dependencies [74e6d40]
- Updated dependencies [52b0b01]
- Updated dependencies [140e192]
- Updated dependencies [9992e70]
- Updated dependencies [24f0a5a]
- Updated dependencies [256ae85]
- Updated dependencies [ac62e48]
- Updated dependencies [8bd9a11]
- Updated dependencies [52b0b01]
- Updated dependencies [fac725d]
- Updated dependencies [3200fa8]
- Updated dependencies [412f08b]
- Updated dependencies [79eb019]
- Updated dependencies [6ae3050]
- Updated dependencies [f353d48]
- Updated dependencies [0d7d197]
- Updated dependencies [52b0b01]
- Updated dependencies [01bab22]
- Updated dependencies [2a86a17]
- Updated dependencies [52b0b01]
- Updated dependencies [c3299f7]
- Updated dependencies [23a7167]
- Updated dependencies [e71eb78]
- Updated dependencies [6b57330]
- Updated dependencies [e2d00b5]
- Updated dependencies [547e2e1]
- Updated dependencies [52b0b01]
- Updated dependencies
- Updated dependencies [ea32222]
- Updated dependencies [7ca66ce]
- Updated dependencies [57a1862]
- Updated dependencies [3e855bc]
- Updated dependencies [78d076a]
- Updated dependencies [ffd140f]
- Updated dependencies [e8842aa]
- Updated dependencies [b6dda09]
- Updated dependencies [0263827]
- Updated dependencies [8bd5bfe]
- Updated dependencies [2231ef8]
- Updated dependencies [413022d]
- Updated dependencies [f052d38]
- Updated dependencies [fc98fb7]
- Updated dependencies [1df5cf5]
- Updated dependencies [b241ae5]
- Updated dependencies [677821a]
- Updated dependencies [c7bbc41]
- Updated dependencies [52b0b01]
- Updated dependencies [52b0b01]
- Updated dependencies [7328c76]
- Updated dependencies [52b0b01]
- Updated dependencies [7fd35e4]
- Updated dependencies [89b7d2f]
- Updated dependencies [52b0b01]
- Updated dependencies [4bbeb19]
  - @effect-app/vue@4.0.0
  - effect-app@4.0.0

## 4.0.0-beta.333

### Patch Changes

- Updated dependencies [e2d00b5]
  - effect-app@4.0.0-beta.333
  - @effect-app/vue@4.0.0-beta.333

## 4.0.0-beta.332

### Patch Changes

- Updated dependencies [6b57330]
  - effect-app@4.0.0-beta.332
  - @effect-app/vue@4.0.0-beta.332

## 4.0.0-beta.331

### Patch Changes

- effect-app@4.0.0-beta.331
- @effect-app/vue@4.0.0-beta.331

## 4.0.0-beta.330

### Patch Changes

- Updated dependencies [48d9f36]
  - effect-app@4.0.0-beta.330
  - @effect-app/vue@4.0.0-beta.330

## 4.0.0-beta.329

### Patch Changes

- Updated dependencies [459697f]
  - effect-app@4.0.0-beta.329
  - @effect-app/vue@4.0.0-beta.329

## 4.0.0-beta.328

### Patch Changes

- Updated dependencies [3a8c710]
  - effect-app@4.0.0-beta.328
  - @effect-app/vue@4.0.0-beta.328

## 4.0.0-beta.327

### Patch Changes

- effect-app@4.0.0-beta.327
- @effect-app/vue@4.0.0-beta.327

## 4.0.0-beta.326

### Patch Changes

- Updated dependencies [2ebf8ae]
  - effect-app@4.0.0-beta.326
  - @effect-app/vue@4.0.0-beta.326

## 4.0.0-beta.325

### Patch Changes

- Updated dependencies [f233f3d]
  - effect-app@4.0.0-beta.325
  - @effect-app/vue@4.0.0-beta.325

## 4.0.0-beta.324

### Patch Changes

- Updated dependencies [a0075b8]
  - effect-app@4.0.0-beta.324
  - @effect-app/vue@4.0.0-beta.324

## 4.0.0-beta.323

### Patch Changes

- Updated dependencies [ab289d4]
  - effect-app@4.0.0-beta.323
  - @effect-app/vue@4.0.0-beta.323

## 4.0.0-beta.322

### Patch Changes

- Updated dependencies [2231ef8]
  - effect-app@4.0.0-beta.322
  - @effect-app/vue@4.0.0-beta.322

## 4.0.0-beta.321

### Patch Changes

- Updated dependencies [18bae5b]
  - effect-app@4.0.0-beta.321
  - @effect-app/vue@4.0.0-beta.321

## 4.0.0-beta.320

### Patch Changes

- cbf7488: Render indexed OmegaForm inputs outside form.Array and avoid duplicate error entries for registered array fields.
  - effect-app@4.0.0-beta.320
  - @effect-app/vue@4.0.0-beta.320

## 4.0.0-beta.319

### Patch Changes

- 2476064: Handle string form validation errors in OmegaForm.Errors without crashing, and safely ignore unsupported error values.
  - effect-app@4.0.0-beta.319
  - @effect-app/vue@4.0.0-beta.319

## 4.0.0-beta.318

### Patch Changes

- 8bd5bfe: Update effect packages to `4.0.0-rc.112` (from `beta.107`): `effect`, `@effect/platform-node`, `@effect/platform-browser`, `@effect/atom-vue`, `@effect/sql-sqlite-node`, `@effect/vitest`. Sync `repos/effect` subtree from `Effect-TS/effect` at `effect@4.0.0-rc.112`.

  API adaptations for rc.112:

  - cluster encoded driver `resetAddress` → batched `resetAddresses`
  - Cosmos `unprocessedMessages` honors optional `limit` / `addresses` (only claimed rows are returned)
  - Service Bus `Runners.make` supplies `codecFor` for schema-aware RPC serialization
  - `pnpm subtree:effect` passes `--url https://github.com/Effect-TS/effect.git` (published CLI still defaults to effect-smol)
  - JSON Schema check constraints are compacted onto the parent (`minLength`/`maxLength` instead of `allOf`)

- Updated dependencies [8bd5bfe]
  - effect-app@4.0.0-beta.318
  - @effect-app/vue@4.0.0-beta.318

## 4.0.0-beta.317

### Minor Changes

- 186de3a: Stop forcing Date/Map/Set Encoded shapes to JSON.

  `Schema.Date` / `ReadonlySet` / `ReadonlyMap` now keep native Encoded types (`Date`, `Set`, `Map`). Use `DateFromString`, `ReadonlySetFromArray`, and `ReadonlyMapFromArray` when the Encoded form must be JSON. The query DSL accepts those native values, including array ops (`includes` / `in` / `includes-any`) on `Date[]` and `ReadonlySet` fields. Memory, Disk, SQL, and Cosmos convert Encoded Date/Map/Set through `Schema.toCodecJson` on write/read; query parameters and defaults lower the same way from the store schema. App types such as DateOnly stay native Encoded and JSON-lower via that schema — not a type registry.

### Patch Changes

- Updated dependencies [186de3a]
- Updated dependencies [186de3a]
- Updated dependencies [186de3a]
  - effect-app@4.0.0-beta.317
  - @effect-app/vue@4.0.0-beta.317

## 4.0.0-beta.316

### Patch Changes

- 9d015d8: OmegaForm number fields accept both "." and "," while typing: the wrong separator is translated to the active one (locale or explicit decimal-separator). Int fields no longer silently block decimals (precision null): invalid values go through and the schema error shows.
  - effect-app@4.0.0-beta.316
  - @effect-app/vue@4.0.0-beta.316

## 4.0.0-beta.315

### Minor Changes

- 07b9661: OmegaForm number fields now render Vuetify 4's `v-number-input` instead of `v-text-field type="number"` (`range` keeps its `v-slider`). Precision is schema-driven (`S.Int` → 0, plain numbers → free decimals), controls default to the stacked variant, and any `VNumberInput` prop (`precision`, `step`, `control-variant`, `decimal-separator`, ...) can be overridden per field via attrs. Schema `min`/`max` are exposed to assistive tech as spinbutton ARIA bounds but are deliberately not passed as component props, so out-of-range values keep reaching schema validation and show its localized error instead of being silently clamped.

### Patch Changes

- 07b9661: Localize `S.isBetween` validation failures: the violated side now maps to the `validation.number.min` / `validation.number.max` messages instead of falling back to the English default formatter. Also fixes the inverted `isExclusive` flag on the min/max messages for `isGreaterThan[OrEqualTo]` / `isLessThan[OrEqualTo]` (inclusive checks now say "at least/at most", strict ones "greater/less than").
  - effect-app@4.0.0-beta.315
  - @effect-app/vue@4.0.0-beta.315

## 4.0.0-beta.314

### Patch Changes

- Updated dependencies [61a3931]
  - @effect-app/vue@4.0.0-beta.314
  - effect-app@4.0.0-beta.314

## 4.0.0-beta.313

### Patch Changes

- Updated dependencies [eddda2e]
  - @effect-app/vue@4.0.0-beta.313
  - effect-app@4.0.0-beta.313

## 4.0.0-beta.312

### Patch Changes

- Updated dependencies [9ea024d]
  - effect-app@4.0.0-beta.312
  - @effect-app/vue@4.0.0-beta.312

## 4.0.0-beta.311

### Patch Changes

- 547e2e1: Update effect packages to `4.0.0-beta.107` (from `beta.90`): `effect`, `@effect/platform-node`, `@effect/platform-browser`, `@effect/atom-vue`, `@effect/sql-sqlite-node`, `@effect/vitest`, and `fast-check` to `^4.9.0`. Sync `repos/effect` subtree from `Effect-TS/effect` (effect-smol stopped publishing tags after beta.98).

  API adaptations for beta.107:

  - `concurrency: "inherit"` → `"unbounded"`
  - `Schema.ErrorClass` / `TaggedErrorClass` → `Schema.Error` / `TaggedError`
  - `Schema.LazyArbitrary` → `Schema.Arbitrary`
  - `Schema.DateValid` / `isDateValid` removed (`Schema.Date` rejects invalid dates)
  - `SchemaIssue` constructors no longer take `Option` (annotations + input)
  - filter meta via `annotations.representation` instead of `annotations.meta`
  - `context.defaultValue` → `context.constructorDefault` (single Link)
  - Class detection via `~constructor` + static `identifier`
  - Redacted detection via `representation.id`
  - localized StandardSchema hooks updated for new issue/input model
  - provide `NodeCrypto.layer` for cluster sqlite tests
  - default `sync-effect` subtree URL → `Effect-TS/effect`

- Updated dependencies [547e2e1]
  - effect-app@4.0.0-beta.311
  - @effect-app/vue@4.0.0-beta.311

## 4.0.0-beta.310

### Patch Changes

- Updated dependencies [0fa0e80]
  - @effect-app/vue@4.0.0-beta.310
  - effect-app@4.0.0-beta.310

## 4.0.0-beta.309

### Patch Changes

- Updated dependencies [99c43c4]
- Updated dependencies [99c43c4]
  - effect-app@4.0.0-beta.309
  - @effect-app/vue@4.0.0-beta.309

## 4.0.0-beta.308

### Patch Changes

- effect-app@4.0.0-beta.308
- @effect-app/vue@4.0.0-beta.308

## 4.0.0-beta.307

### Patch Changes

- 40585ca: Keep tag-aware `ProjectableFromDomain` for `projectComputed` only; restore loose key-presence guard for `project()` so view DTOs with reshaped fields keep typechecking.
- ad0ede6: Keep tag-aware `ProjectableGuard` on both `project()` and `projectComputed` (no loose key-only paper-over).

  Hardening:

  - single-literal tags allow dual same-tag domain variants (KeysOfUnion of matched members)
  - multi-tag / string tags still require keys on every matched member
  - optional projection/domain keys checked by key presence only (not optional-assignability)

  Call sites must project domain-owned fields per tagged state.

- Updated dependencies [40585ca]
- Updated dependencies [ad0ede6]
  - effect-app@4.0.0-beta.307
  - @effect-app/vue@4.0.0-beta.307

## 4.0.0-beta.306

### Patch Changes

- 0fe925d: Tag-aware `ProjectableFromDomain` for `projectComputed`: projection Encoded fields must exist on the matching domain tagged state (or be computed). Prevents Overview.List SchemaErrors when cancel states omit workflow lock fields like `activeRequest`.
- Updated dependencies [0fe925d]
  - effect-app@4.0.0-beta.306
  - @effect-app/vue@4.0.0-beta.306

## 4.0.0-beta.305

### Patch Changes

- Updated dependencies [8bd9a11]
  - effect-app@4.0.0-beta.305
  - @effect-app/vue@4.0.0-beta.305

## 4.0.0-beta.304

### Patch Changes

- Updated dependencies [412f08b]
  - effect-app@4.0.0-beta.304
  - @effect-app/vue@4.0.0-beta.304

## 4.0.0-beta.303

### Patch Changes

- Updated dependencies [33b0544]
  - effect-app@4.0.0-beta.303
  - @effect-app/vue@4.0.0-beta.303

## 4.0.0-beta.302

### Patch Changes

- Updated dependencies [c0e5a1b]
  - effect-app@4.0.0-beta.302
  - @effect-app/vue@4.0.0-beta.302

## 4.0.0-beta.301

### Patch Changes

- Updated dependencies [413022d]
  - @effect-app/vue@4.0.0-beta.301
  - effect-app@4.0.0-beta.301

## 4.0.0-beta.300

### Patch Changes

- ab2fd8d: Fix `FixedNuxtErrorBoundary` losing the app's router: `vue-router` was missing from `vite.config.mts`'s Rollup `external` list, so it got bundled into the library output with its own `Symbol("router")` injection key a different instance from the host app's real `routerKey`. `useRouter()` inside the component therefore always returned `undefined`, crashing on `.afterEach` (500 in SSR). `vue-router` is now external like `vue`, so the component resolves the host app's actual router instance.
  - effect-app@4.0.0-beta.300
  - @effect-app/vue@4.0.0-beta.300

## 4.0.0-beta.299

### Patch Changes

- b4ea50f: Add `FixedNuxtErrorBoundary`, extracted from duplicated per-project copies. Wraps Nuxt's error boundary with injectable `captureException`/`toastError`/`debug` props, distinguishes supported errors (setup/template) from unsupported ones (native event handlers, reported but not rendered), ignores interrupts-only Effect `CauseException` failures, and clears itself on route change.
  - effect-app@4.0.0-beta.299
  - @effect-app/vue@4.0.0-beta.299

## 4.0.0-beta.298

### Patch Changes

- Updated dependencies [08d092c]
  - effect-app@4.0.0-beta.298
  - @effect-app/vue@4.0.0-beta.298

## 4.0.0-beta.297

### Patch Changes

- Updated dependencies [30c512d]
  - effect-app@4.0.0-beta.297
  - @effect-app/vue@4.0.0-beta.297

## 4.0.0-beta.296

### Patch Changes

- Updated dependencies [e0c4835]
  - effect-app@4.0.0-beta.296
  - @effect-app/vue@4.0.0-beta.296

## 4.0.0-beta.295

### Patch Changes

- Updated dependencies [eb06b32]
  - effect-app@4.0.0-beta.295
  - @effect-app/vue@4.0.0-beta.295

## 4.0.0-beta.294

### Patch Changes

- Updated dependencies [a211c12]
- Updated dependencies [7519318]
  - effect-app@4.0.0-beta.294
  - @effect-app/vue@4.0.0-beta.294

## 4.0.0-beta.293

### Patch Changes

- Updated dependencies [d1c15d3]
  - effect-app@4.0.0-beta.293
  - @effect-app/vue@4.0.0-beta.293

## 4.0.0-beta.292

### Patch Changes

- Updated dependencies [4622a75]
  - @effect-app/vue@4.0.0-beta.292
  - effect-app@4.0.0-beta.292

## 4.0.0-beta.291

### Patch Changes

- Updated dependencies [fa3533e]
  - @effect-app/vue@4.0.0-beta.291
  - effect-app@4.0.0-beta.291

## 4.0.0-beta.290

### Patch Changes

- Updated dependencies [dc07df5]
  - effect-app@4.0.0-beta.290
  - @effect-app/vue@4.0.0-beta.290

## 4.0.0-beta.289

### Patch Changes

- Updated dependencies [a1b59bc]
  - effect-app@4.0.0-beta.289
  - @effect-app/vue@4.0.0-beta.289

## 4.0.0-beta.288

### Patch Changes

- Updated dependencies [aeb17bc]
- Updated dependencies [aeb17bc]
  - effect-app@4.0.0-beta.288
  - @effect-app/vue@4.0.0-beta.288

## 4.0.0-beta.287

### Patch Changes

- Updated dependencies [261470f]
  - effect-app@4.0.0-beta.287
  - @effect-app/vue@4.0.0-beta.287

## 4.0.0-beta.286

### Patch Changes

- b6dda09: Update effect packages to `4.0.0-beta.90` (from `beta.88`): `effect`, `@effect/platform-node`, `@effect/platform-browser`, `@effect/atom-vue`, `@effect/sql-sqlite-node`, `@effect/vitest`. No source changes required — typecheck and tests pass unchanged.
- Updated dependencies [b6dda09]
  - effect-app@4.0.0-beta.286
  - @effect-app/vue@4.0.0-beta.286

## 4.0.0-beta.285

### Patch Changes

- dead0a9: Fix OmegaForm required override handling so omitted boolean props fall back to schema metadata.
- Updated dependencies [7bd8234]
  - effect-app@4.0.0-beta.285
  - @effect-app/vue@4.0.0-beta.285

## 4.0.0-beta.284

### Patch Changes

- Updated dependencies [dd239fa]
  - @effect-app/vue@4.0.0-beta.284
  - effect-app@4.0.0-beta.284

## 4.0.0-beta.283

### Patch Changes

- 635038a: OmegaForm: expose native input types `tel`, `url`, `color`, `time`, `search` (already supported by `getInputType`), and render an editable text input with a dev `console.warn` for any input type no renderer branch handles (e.g. an unrecognized `"unknown"` schema type or a custom `type`) instead of rendering nothing.
- 45951a0: OmegaForm: register custom input components per `type` via `omegaConfig.inputs`. Registered components receive the `OmegaRendererProps` contract (`{ inputProps, field, state }`) and a registered key makes `<form.Input type="...">` type-valid. Resolution order: per-instance `#default` slot → `inputs[type]` → built-in renderer. `createUseFormWithCustomInput` also honors `omegaConfig.inputs`: per-`type` registrations override the universal custom input, with the same typed `type` inference. Also drops the redundant `validators` forwarding to the internal input.
- 635038a: Typecheck the OmegaForm Storybook stories (previously outside `tsconfig` scope) and migrate them off removed/renamed Schema APIs surfaced by it: `.withDefault` → `.withConstructorDefault`, error-filter `{ path, message }` → `{ path, issue }`, dropped deprecated `overrideDefaultValues`, and an `OmegaAutoGenMeta` type argument. Internal only — no change to the published API.
- d2b265f: Make OmegaInput's built-in input configuration props explicit so renderer attrs remain reserved for UI-library extensions.
- Updated dependencies [0054611]
- Updated dependencies [0054611]
  - effect-app@4.0.0-beta.283
  - @effect-app/vue@4.0.0-beta.283

## 4.0.0-beta.282

### Patch Changes

- 7695621: Fix OmegaForm default inputs leaking the internal form object as a native `form="[object Object]"` attribute, restoring browser implicit Enter-key submission. Adds a Storybook repro for the default Vuetify input renderer.
- e8842aa: Update effect packages to `4.0.0-beta.88` (from `beta.86`): `effect`, `@effect/platform-node`, `@effect/platform-browser`, `@effect/atom-vue`, `@effect/sql-sqlite-node`, `@effect/vitest`. Also bump `@effect-app/cli` to `2.1.0-beta.35`. No source changes required — typecheck and tests pass unchanged.
- Updated dependencies [b2df3fa]
- Updated dependencies [f150cf9]
- Updated dependencies [e8842aa]
  - effect-app@4.0.0-beta.282
  - @effect-app/vue@4.0.0-beta.282

## 4.0.0-beta.281

### Patch Changes

- ffd140f: Update effect packages to `4.0.0-beta.86` (from `beta.84`): `effect`, `@effect/platform-node`, `@effect/platform-browser`, `@effect/atom-vue`, `@effect/sql-sqlite-node`, `@effect/vitest`. No source changes required — typecheck and tests pass unchanged.
- Updated dependencies [ffd140f]
  - effect-app@4.0.0-beta.281
  - @effect-app/vue@4.0.0-beta.281

## 4.0.0-beta.280

### Patch Changes

- Updated dependencies [3eda52e]
  - effect-app@4.0.0-beta.280
  - @effect-app/vue@4.0.0-beta.280

## 4.0.0-beta.279

### Patch Changes

- Updated dependencies [5f9cd6a]
  - effect-app@4.0.0-beta.279
  - @effect-app/vue@4.0.0-beta.279

## 4.0.0-beta.278

### Patch Changes

- Updated dependencies [a354345]
- Updated dependencies [a69da09]
- Updated dependencies [18b915f]
  - @effect-app/vue@4.0.0-beta.278
  - effect-app@4.0.0-beta.278

## 4.0.0-beta.277

### Patch Changes

- Updated dependencies [74e6d40]
  - @effect-app/vue@4.0.0-beta.277
  - effect-app@4.0.0-beta.277

## 4.0.0-beta.276

### Patch Changes

- Updated dependencies [32f05c8]
  - effect-app@4.0.0-beta.276
  - @effect-app/vue@4.0.0-beta.276

## 4.0.0-beta.275

### Patch Changes

- Updated dependencies [a74a894]
  - @effect-app/vue@4.0.0-beta.275
  - effect-app@4.0.0-beta.275

## 4.0.0-beta.274

### Patch Changes

- Updated dependencies [ac62e48]
- Updated dependencies [677821a]
  - @effect-app/vue@4.0.0-beta.274
  - effect-app@4.0.0-beta.274

## 4.0.0-beta.273

### Patch Changes

- ae1f4c0: OmegaForm/Vuetify: fix `@update:model-value` handler type mismatches on `v-text-field`, `v-textarea` and `v-radio-group` (wrap `field.handleChange` so Vuetify's concrete event value is accepted), and type the `v-radio` `:key`. Drop the stale `@vue-skip` on `Dialog` slot pass-through.

  Tooling: bind Vuetify component types during type-checking via a typecheck-only `types/vuetify-shims.d.ts` so `<v-text-field>` etc. resolve in the editor and `pnpm check`, with declaration emit isolated in `tsconfig.build.json` (no Vuetify global augmentation leaks into published types, no runtime bundle). Enable `noUnusedLocals`/`noUnusedParameters` in the check config.

- Updated dependencies [664e83d]
- Updated dependencies [e4ff9a6]
  - effect-app@4.0.0-beta.273
  - @effect-app/vue@4.0.0-beta.273

## 4.0.0-beta.272

### Patch Changes

- 3bb6770: Point the package `exports` at `src` (`.vue`/`.ts`) for workspace/source consumption, matching `effect-app` and `@effect-app/vue`. The published package is unchanged — `publishConfig.exports` still ships the built `dist` artifacts, so registry consumers keep getting compiled output. This lets linked/source consumers (e.g. via embedded-source mode) load the components from `src` without a build step; runtime `.vue` is compiled by the consumer's bundler and types resolve via `vue-tsc`.
- Updated dependencies [21ac90a]
  - effect-app@4.0.0-beta.272
  - @effect-app/vue@4.0.0-beta.272

## 4.0.0-beta.271

### Patch Changes

- Updated dependencies [939bebc]
  - effect-app@4.0.0-beta.271
  - @effect-app/vue@4.0.0-beta.271

## 4.0.0-beta.270

### Patch Changes

- 78d076a: Update effect packages to `4.0.0-beta.84` (`effect`, `@effect/platform-node`, `@effect/platform-browser`, `@effect/atom-vue`, `@effect/sql-sqlite-node`, `@effect/vitest`).
- Updated dependencies [78d076a]
  - effect-app@4.0.0-beta.270
  - @effect-app/vue@4.0.0-beta.270

## 4.0.0-beta.269

### Patch Changes

- Updated dependencies [50b022e]
- Updated dependencies [50b022e]
  - effect-app@4.0.0-beta.269
  - @effect-app/vue@4.0.0-beta.269

## 4.0.0-beta.268

### Patch Changes

- Updated dependencies [acfdc9e]
  - effect-app@4.0.0-beta.268
  - @effect-app/vue@4.0.0-beta.268

## 4.0.0-beta.267

### Patch Changes

- Updated dependencies [23a7167]
- Updated dependencies [1df5cf5]
  - effect-app@4.0.0-beta.267
  - @effect-app/vue@4.0.0-beta.267

## 4.0.0-beta.266

### Patch Changes

- Updated dependencies [bbaa67e]
  - effect-app@4.0.0-beta.266
  - @effect-app/vue@4.0.0-beta.266

## 4.0.0-beta.265

### Patch Changes

- 3e855bc: Update Effect packages to `4.0.0-beta.83` (from `beta.74`): `effect`, `@effect/platform-node`, `@effect/platform-browser`, `@effect/sql-sqlite-node`, `@effect/atom-vue`, `@effect/vitest`.

  Adapt the infra workflow engines to beta.83 API changes:

  - `Schema.Defect` is now a constructor function — use `S.Defect()` when building the deferred-exit codec (the bare constant no longer produces a usable schema and crashed `toType`).
  - `Workflow` exposes its name as `_tag` instead of `name`. `WorkflowEngineSqlite`/`WorkflowEngineCosmos` now key the registry, codec caches, and persisted `workflow_name` off `workflow._tag`, fixing crash-recovery (stale-lease re-drive previously registered under an `undefined` key and never matched).

- Updated dependencies [3e855bc]
  - effect-app@4.0.0-beta.265
  - @effect-app/vue@4.0.0-beta.265

## 4.0.0-beta.264

### Patch Changes

- effect-app@4.0.0-beta.264
- @effect-app/vue@4.0.0-beta.264

## 4.0.0-beta.263

### Patch Changes

- effect-app@4.0.0-beta.263
- @effect-app/vue@4.0.0-beta.263

## 4.0.0-beta.262

### Patch Changes

- 55c6572: update packages
- Updated dependencies [55c6572]
  - effect-app@4.0.0-beta.262
  - @effect-app/vue@4.0.0-beta.262

## 4.0.0-beta.261

### Patch Changes

- effect-app@4.0.0-beta.261
- @effect-app/vue@4.0.0-beta.261

## 4.0.0-beta.260

### Patch Changes

- bogus
- Updated dependencies
  - effect-app@4.0.0-beta.260
  - @effect-app/vue@4.0.0-beta.260

## 4.0.0-beta.259

### Patch Changes

- effect-app@4.0.0-beta.259
- @effect-app/vue@4.0.0-beta.259

## 4.0.0-beta.258

### Patch Changes

- effect-app@4.0.0-beta.258
- @effect-app/vue@4.0.0-beta.258

## 4.0.0-beta.257

### Patch Changes

- Updated dependencies [e71eb78]
  - effect-app@4.0.0-beta.257
  - @effect-app/vue@4.0.0-beta.257

## 4.0.0-beta.256

### Patch Changes

- Updated dependencies [347af48]
  - effect-app@4.0.0-beta.256
  - @effect-app/vue@4.0.0-beta.256

## 4.0.0-beta.255

### Patch Changes

- Updated dependencies [52a31dd]
  - effect-app@4.0.0-beta.255
  - @effect-app/vue@4.0.0-beta.255

## 4.0.0-beta.254

### Patch Changes

- Updated dependencies [29a1e57]
  - effect-app@4.0.0-beta.254
  - @effect-app/vue@4.0.0-beta.254

## 4.0.0-beta.253

### Patch Changes

- Updated dependencies [b90fa30]
  - effect-app@4.0.0-beta.253
  - @effect-app/vue@4.0.0-beta.253

## 4.0.0-beta.252

### Patch Changes

- Updated dependencies [a788432]
  - effect-app@4.0.0-beta.252
  - @effect-app/vue@4.0.0-beta.252

## 4.0.0-beta.251

### Patch Changes

- Updated dependencies [1c858d3]
  - effect-app@4.0.0-beta.251
  - @effect-app/vue@4.0.0-beta.251

## 4.0.0-beta.250

### Patch Changes

- Updated dependencies [3053760]
  - effect-app@4.0.0-beta.250
  - @effect-app/vue@4.0.0-beta.250

## 4.0.0-beta.249

### Patch Changes

- Updated dependencies [ba789a2]
  - effect-app@4.0.0-beta.249
  - @effect-app/vue@4.0.0-beta.249

## 4.0.0-beta.248

### Patch Changes

- Updated dependencies [2a86a17]
  - effect-app@4.0.0-beta.248
  - @effect-app/vue@4.0.0-beta.248

## 4.0.0-beta.247

### Patch Changes

- Updated dependencies [01bab22]
  - effect-app@4.0.0-beta.247
  - @effect-app/vue@4.0.0-beta.247

## 4.0.0-beta.246

### Patch Changes

- effect-app@4.0.0-beta.246
- @effect-app/vue@4.0.0-beta.246

## 4.0.0-beta.245

### Minor Changes

- a03a248: `CommandButton`: add `optionalInput` prop accepting `Option<I>`. `Some` enables button and fires click with value; `None` disables. Use when input is gated by a `computed` rather than a `v-if` on the button. Also bind `:disabled` on the `<v-btn>` (previously only `aria-disabled`).

### Patch Changes

- effect-app@4.0.0-beta.245
- @effect-app/vue@4.0.0-beta.245

## 4.0.0-beta.244

### Patch Changes

- b8b9080: update packages
- Updated dependencies [b8b9080]
  - effect-app@4.0.0-beta.244
  - @effect-app/vue@4.0.0-beta.244

## 4.0.0-beta.243

### Patch Changes

- effect-app@4.0.0-beta.243
- @effect-app/vue@4.0.0-beta.243

## 4.0.0-beta.242

### Patch Changes

- Updated dependencies [da83c1f]
- Updated dependencies [21017d5]
- Updated dependencies [2495ace]
  - @effect-app/vue@4.0.0-beta.242
  - effect-app@4.0.0-beta.242

## 4.0.0-beta.241

### Patch Changes

- Updated dependencies [b035b1c]
- Updated dependencies [2aa8e5e]
  - effect-app@4.0.0-beta.241
  - @effect-app/vue@4.0.0-beta.241

## 4.0.0-beta.240

### Patch Changes

- effect-app@4.0.0-beta.240
- @effect-app/vue@4.0.0-beta.240

## 4.0.0-beta.239

### Patch Changes

- effect-app@4.0.0-beta.239
- @effect-app/vue@4.0.0-beta.239

## 4.0.0-beta.238

### Patch Changes

- effect-app@4.0.0-beta.238
- @effect-app/vue@4.0.0-beta.238

## 4.0.0-beta.237

### Patch Changes

- effect-app@4.0.0-beta.237
- @effect-app/vue@4.0.0-beta.237

## 4.0.0-beta.236

### Patch Changes

- ffc27b4: OmegaForm: deep-fill defaults for nullable nested structs. When a `S.NullOr(S.Struct(...))` field materialises because one child was filled, its untouched nullable siblings are now normalized to `null` (or their schema default) — in the live form state, and during validation and decoding — instead of being rejected as "field must not be empty".
  - effect-app@4.0.0-beta.236
  - @effect-app/vue@4.0.0-beta.236

## 4.0.0-beta.235

### Patch Changes

- 6cfd83d: update effect to latest beta
- Updated dependencies [ba4bdc3]
- Updated dependencies [6cfd83d]
  - effect-app@4.0.0-beta.235
  - @effect-app/vue@4.0.0-beta.235

## 4.0.0-beta.234

### Minor Changes

- ed07e7a: Restore OmegaForm input reactivity broken by the @tanstack/vue-form 1.32 bump — the Field slot's state prop became a stale snapshot, so bind inputs to the reactive field.state instead.

### Patch Changes

- effect-app@4.0.0-beta.234
- @effect-app/vue@4.0.0-beta.234

## 4.0.0-beta.233

### Patch Changes

- Updated dependencies [57a1862]
  - effect-app@4.0.0-beta.233
  - @effect-app/vue@4.0.0-beta.233

## 4.0.0-beta.232

### Minor Changes

- 5b507ae: chore: update @tanstack/vue-form to version 1.32.0 and refactor OmegaTaggedUnion component to use 'tag' instead of 'state'

### Patch Changes

- Updated dependencies [0263827]
- Updated dependencies [0263827]
- Updated dependencies [1176240]
- Updated dependencies [0263827]
  - effect-app@4.0.0-beta.232
  - @effect-app/vue@4.0.0-beta.232

## 4.0.0-beta.231

### Patch Changes

- Updated dependencies [7ca66ce]
  - effect-app@4.0.0-beta.231
  - @effect-app/vue@4.0.0-beta.231

## 4.0.0-beta.230

### Patch Changes

- effect-app@4.0.0-beta.230
- @effect-app/vue@4.0.0-beta.230

## 4.0.0-beta.229

### Patch Changes

- Updated dependencies [2b4c324]
  - @effect-app/vue@4.0.0-beta.229
  - effect-app@4.0.0-beta.229

## 4.0.0-beta.228

### Patch Changes

- Updated dependencies [62dafaa]
  - @effect-app/vue@4.0.0-beta.228
  - effect-app@4.0.0-beta.228

## 4.0.0-beta.227

### Patch Changes

- effect-app@4.0.0-beta.227
- @effect-app/vue@4.0.0-beta.227

## 4.0.0-beta.226

### Patch Changes

- effect-app@4.0.0-beta.226
- @effect-app/vue@4.0.0-beta.226

## 4.0.0-beta.225

### Patch Changes

- effect-app@4.0.0-beta.225
- @effect-app/vue@4.0.0-beta.225

## 4.0.0-beta.224

### Patch Changes

- Updated dependencies [1e4c989]
  - @effect-app/vue@4.0.0-beta.224
  - effect-app@4.0.0-beta.224

## 4.0.0-beta.223

### Patch Changes

- effect-app@4.0.0-beta.223
- @effect-app/vue@4.0.0-beta.223

## 4.0.0-beta.222

### Patch Changes

- b53382e: fix: vue components were bundling effect modules
  - effect-app@4.0.0-beta.222
  - @effect-app/vue@4.0.0-beta.222

## 4.0.0-beta.221

### Patch Changes

- 439cbeb: Adopt module system from effect-smol: replace barrel imports with specific submodule imports (`import * as X from "effect-app/X"` / `import * as X from "effect/X"`).
- Updated dependencies [439cbeb]
  - effect-app@4.0.0-beta.221
  - @effect-app/vue@4.0.0-beta.221

## 4.0.0-beta.220

### Patch Changes

- effect-app@4.0.0-beta.220
- @effect-app/vue@4.0.0-beta.220

## 4.0.0-beta.219

### Patch Changes

- Updated dependencies [d738811]
  - effect-app@4.0.0-beta.219
  - @effect-app/vue@4.0.0-beta.219

## 4.0.0-beta.218

### Patch Changes

- effect-app@4.0.0-beta.218
- @effect-app/vue@4.0.0-beta.218

## 4.0.0-beta.217

### Patch Changes

- Updated dependencies [0e824ef]
  - effect-app@4.0.0-beta.217
  - @effect-app/vue@4.0.0-beta.217

## 4.0.0-beta.216

### Patch Changes

- effect-app@4.0.0-beta.216
- @effect-app/vue@4.0.0-beta.216

## 4.0.0-beta.215

### Patch Changes

- effect-app@4.0.0-beta.215
- @effect-app/vue@4.0.0-beta.215

## 4.0.0-beta.214

### Patch Changes

- effect-app@4.0.0-beta.214
- @effect-app/vue@4.0.0-beta.214

## 4.0.0-beta.213

### Patch Changes

- effect-app@4.0.0-beta.213
- @effect-app/vue@4.0.0-beta.213

## 4.0.0-beta.212

### Patch Changes

- Updated dependencies [8792221]
  - effect-app@4.0.0-beta.212
  - @effect-app/vue@4.0.0-beta.212

## 4.0.0-beta.211

### Patch Changes

- effect-app@4.0.0-beta.211
- @effect-app/vue@4.0.0-beta.211

## 4.0.0-beta.210

### Patch Changes

- effect-app@4.0.0-beta.210
- @effect-app/vue@4.0.0-beta.210

## 4.0.0-beta.209

### Patch Changes

- c991be1: update packages
- Updated dependencies [c991be1]
- Updated dependencies [3bae238]
  - effect-app@4.0.0-beta.209
  - @effect-app/vue@4.0.0-beta.209

## 4.0.0-beta.208

### Patch Changes

- Updated dependencies [0d7d197]
  - @effect-app/vue@4.0.0-beta.208
  - effect-app@4.0.0-beta.208

## 4.0.0-beta.207

### Patch Changes

- Updated dependencies [8fffc3c]
  - effect-app@4.0.0-beta.207
  - @effect-app/vue@4.0.0-beta.207

## 4.0.0-beta.206

### Patch Changes

- Updated dependencies [54bfc59]
  - effect-app@4.0.0-beta.206
  - @effect-app/vue@4.0.0-beta.206

## 4.0.0-beta.205

### Patch Changes

- Updated dependencies [f313973]
  - effect-app@4.0.0-beta.205
  - @effect-app/vue@4.0.0-beta.205

## 4.0.0-beta.204

### Patch Changes

- Updated dependencies [0a0030f]
  - effect-app@4.0.0-beta.204
  - @effect-app/vue@4.0.0-beta.204

## 4.0.0-beta.203

### Patch Changes

- Updated dependencies [992d9fa]
  - effect-app@4.0.0-beta.203
  - @effect-app/vue@4.0.0-beta.203

## 4.0.0-beta.202

### Patch Changes

- Updated dependencies [1186b09]
  - effect-app@4.0.0-beta.202
  - @effect-app/vue@4.0.0-beta.202

## 4.0.0-beta.201

### Patch Changes

- Updated dependencies [d67d17a]
  - effect-app@4.0.0-beta.201
  - @effect-app/vue@4.0.0-beta.201

## 4.0.0-beta.200

### Patch Changes

- Updated dependencies [8f1cf6a]
- Updated dependencies [0cff7c1]
  - effect-app@4.0.0-beta.200
  - @effect-app/vue@4.0.0-beta.200

## 4.0.0-beta.199

### Patch Changes

- effect-app@4.0.0-beta.199
- @effect-app/vue@4.0.0-beta.199

## 4.0.0-beta.198

### Patch Changes

- Updated dependencies [32dbc54]
- Updated dependencies [dd73a4a]
  - effect-app@4.0.0-beta.198
  - @effect-app/vue@4.0.0-beta.198

## 4.0.0-beta.197

### Patch Changes

- Updated dependencies [3dc0d2a]
  - effect-app@4.0.0-beta.197
  - @effect-app/vue@4.0.0-beta.197

## 4.0.0-beta.196

### Patch Changes

- Updated dependencies [c7fbd58]
  - @effect-app/vue@4.0.0-beta.196
  - effect-app@4.0.0-beta.196

## 4.0.0-beta.195

### Patch Changes

- Updated dependencies [774a9b3]
  - effect-app@4.0.0-beta.195
  - @effect-app/vue@4.0.0-beta.195

## 4.0.0-beta.194

### Patch Changes

- Updated dependencies
  - @effect-app/vue@4.0.0-beta.194
  - effect-app@4.0.0-beta.194

## 4.0.0-beta.193

### Patch Changes

- effect-app@4.0.0-beta.193
- @effect-app/vue@4.0.0-beta.193

## 4.0.0-beta.192

### Patch Changes

- effect-app@4.0.0-beta.192
- @effect-app/vue@4.0.0-beta.192

## 4.0.0-beta.191

### Patch Changes

- 50ce7e6: Cleanup after tsgolint + oxlint-codegen-plugin migration:
  - Wire `@effect-app/eslint-codegen-model/oxlint` via `jsPlugins` object form (`{ name: "codegen", specifier: ... }`) so the `codegen/codegen` rule key resolves.
  - Drop `eslint-plugin-codegen` dep, patch, and `augmentedConfig` helper — codegen now runs through oxlint.
  - Break cyclic workspace dep between `eslint-codegen-model` and `eslint-shared-config`; remove dead `eslint.config.mjs` from `eslint-codegen-model`.
  - Switch `@effect-app/vue` to oxlint-only (no `.vue` files in `src`); drop its ESLint config and `eslint-shared-config` devDep.
  - Restore `@typescript-eslint` plugin and rules in shared `baseConfig` so inline `eslint-disable @typescript-eslint/...` directives resolve in `@effect-app/vue-components` (the only remaining ESLint consumer, for `.vue` files).
  - Add `globals.browser` to `vueConfig` so browser globals (`window`, `console`, `URL`, etc.) resolve.
- 50ce7e6: Replace typescript-eslint with oxlint-tsgolint for type-aware lint. Drop ESLint entirely from non-vue packages (cli, effect-app, infra) — they now use only `oxlint --type-aware`. Vue packages keep ESLint to run `@effect-app/no-await-effect` (no tsgolint equivalent) via `@typescript-eslint/parser` + `vue-eslint-parser`.
- Updated dependencies [50ce7e6]
- Updated dependencies [50ce7e6]
  - @effect-app/vue@4.0.0-beta.191
  - effect-app@4.0.0-beta.191

## 4.0.0-beta.190

### Patch Changes

- Updated dependencies [985176b]
  - effect-app@4.0.0-beta.190
  - @effect-app/vue@4.0.0-beta.190

## 4.0.0-beta.189

### Patch Changes

- Updated dependencies [d23e3f6]
- Updated dependencies [f44800c]
- Updated dependencies [ea32222]
  - @effect-app/vue@4.0.0-beta.189
  - effect-app@4.0.0-beta.189

## 4.0.0-beta.188

### Patch Changes

- Updated dependencies [ed1b8a9]
- Updated dependencies [f16e766]
- Updated dependencies [b2e438f]
  - @effect-app/vue@4.0.0-beta.188
  - effect-app@4.0.0-beta.188

## 4.0.0-beta.187

### Patch Changes

- Updated dependencies [0d4e0b8]
  - effect-app@4.0.0-beta.187
  - @effect-app/vue@4.0.0-beta.187

## 4.0.0-beta.186

### Patch Changes

- Updated dependencies [89b7d2f]
  - @effect-app/vue@4.0.0-beta.186
  - effect-app@4.0.0-beta.186

## 4.0.0-beta.185

### Patch Changes

- ddd9505: Rename stream mutation helpers: `mutateStream` → `mutateToResult`, `mutateStream2` → `mutate`.
- Updated dependencies [ddd9505]
  - @effect-app/vue@4.0.0-beta.185
  - effect-app@4.0.0-beta.185

## 4.0.0-beta.184

### Patch Changes

- d4bf24a: Add `Command.withDefaultToastStream` — a stream-aware combinator for `streamFn` that properly handles the full stream lifecycle (waiting/success/failure toasts). Unlike `withDefaultToast`, it waits for the stream to drain before showing the success toast and correctly handles stream errors.

  Strongly type `CommandBase` with `RA`/`RE` type params for `result`, and update `CommandButton`'s `mapProgress` prop to be typed as `(result: AsyncResult<RA, RE>) => Progress | undefined`.

- Updated dependencies [d4bf24a]
  - @effect-app/vue@4.0.0-beta.184
  - effect-app@4.0.0-beta.184

## 4.0.0-beta.183

### Minor Changes

- 8ff0bf9: - `CommandButton`: add optional `:map-progress` prop to compute progress from `command.result` via a custom mapper function
  - `CommandBase`: add optional `result` field exposing reactive `AsyncResult` state
  - Export `Progress` type from `@effect-app/vue`
  - `streamFn`: pipe operators now receive the initial `Effect<Stream>` (or `Stream`) value unchanged; `Stream.unwrap` is deferred until after all combinators, enabling use of `withDefaultToast` and other Effect-level combinators
  - Add `makeStreamMutation2`: like `makeStreamMutation` but returns `Effect<Stream>` per invocation (with invalidation via `Stream.ensuring`), for use with `streamFn` combinators
  - Expose `streamFn` on `XClient.Y` stream handlers and on the `Command` object
  - Expose `mutateStream2` on `XClient.Y` stream handlers, with a `wrapStream` helper that calls `streamFn` with the handler and provided combinators

### Patch Changes

- Updated dependencies [8ff0bf9]
- Updated dependencies [8ff0bf9]
- Updated dependencies [fc98fb7]
  - @effect-app/vue@4.0.0-beta.183
  - effect-app@4.0.0-beta.183

## 4.0.0-beta.182

### Minor Changes

- b9586f8: Refine `mutateStream` shape and progress reporting.

  - `mutateStream(options?)` now returns the `execute` callable directly, with `id`, `running?`, and `progress?` attached as properties. Tuple form `[ref, execute]` is gone — invoke the callable to run the stream, or pass it (or the factory) to `Command.fn` / `Command.wrap` / `Command.wrapStream`.
  - `progress` formatter return type widened from `string | undefined` to `Progress | undefined`, where `Progress = string | { text: string; percentage: number }`.
  - Stream failures now bubble through the execute effect's typed error channel `E` instead of being swallowed. The reactive `AsyncResult` ref still mirrors the failure for live progress UI.
  - `CommandBase.progress?: Progress` replaces `progressText?: string`. `CommandButton` overrides the Vuetify `loader` slot when `progress` is set, rendering a `v-progress-circular` (bound to `model-value` when a `percentage` is supplied, otherwise `indeterminate`) alongside the formatted text.
  - Factories and callables are branded with `_streamFactory` / `_streamCallable` so `Command.fn` / `Command.wrap` can disambiguate them from plain mutate functions.

### Patch Changes

- Updated dependencies [b9586f8]
  - @effect-app/vue@4.0.0-beta.182
  - effect-app@4.0.0-beta.182

## 4.0.0-beta.181

### Patch Changes

- Updated dependencies [583393f]
- Updated dependencies [4bbeb19]
  - effect-app@4.0.0-beta.181
  - @effect-app/vue@4.0.0-beta.181

## 4.0.0-beta.180

### Patch Changes

- Updated dependencies [7fa3045]
  - effect-app@4.0.0-beta.180
  - @effect-app/vue@4.0.0-beta.180

## 4.0.0-beta.179

### Patch Changes

- Updated dependencies [828d264]
  - @effect-app/vue@4.0.0-beta.179
  - effect-app@4.0.0-beta.179

## 4.0.0-beta.178

### Patch Changes

- Updated dependencies [07dd7b9]
  - @effect-app/vue@4.0.0-beta.178
  - effect-app@4.0.0-beta.178

## 4.0.0-beta.177

### Patch Changes

- Updated dependencies [89d8b3a]
  - effect-app@4.0.0-beta.177
  - @effect-app/vue@4.0.0-beta.177

## 4.0.0-beta.176

### Patch Changes

- pass options
- Updated dependencies
  - effect-app@4.0.0-beta.176
  - @effect-app/vue@4.0.0-beta.176

## 4.0.0-beta.175

### Patch Changes

- Updated dependencies [28777c1]
- Updated dependencies [37089ea]
  - @effect-app/vue@4.0.0-beta.175
  - effect-app@4.0.0-beta.175

## 4.0.0-beta.174

### Patch Changes

- Updated dependencies [1b38043]
- Updated dependencies [821468d]
- Updated dependencies [b241ae5]
  - @effect-app/vue@4.0.0-beta.174
  - effect-app@4.0.0-beta.174

## 4.0.0-beta.173

### Patch Changes

- Updated dependencies [4149577]
  - @effect-app/vue@4.0.0-beta.173
  - effect-app@4.0.0-beta.173

## 4.0.0-beta.172

### Patch Changes

- effect-app@4.0.0-beta.172
- @effect-app/vue@4.0.0-beta.172

## 4.0.0-beta.171

### Patch Changes

- Updated dependencies [d71d976]
  - effect-app@4.0.0-beta.171
  - @effect-app/vue@4.0.0-beta.171

## 4.0.0-beta.170

### Patch Changes

- Updated dependencies [8f09f77]
  - effect-app@4.0.0-beta.170
  - @effect-app/vue@4.0.0-beta.170

## 4.0.0-beta.169

### Patch Changes

- Updated dependencies [8ae8b53]
  - effect-app@4.0.0-beta.169
  - @effect-app/vue@4.0.0-beta.169

## 4.0.0-beta.168

### Patch Changes

- Updated dependencies [178480a]
  - effect-app@4.0.0-beta.168
  - @effect-app/vue@4.0.0-beta.168

## 4.0.0-beta.167

### Patch Changes

- Updated dependencies [140e192]
  - effect-app@4.0.0-beta.167
  - @effect-app/vue@4.0.0-beta.167

## 4.0.0-beta.166

### Patch Changes

- Updated dependencies [dbcc53b]
  - effect-app@4.0.0-beta.166
  - @effect-app/vue@4.0.0-beta.166

## 4.0.0-beta.165

### Patch Changes

- Updated dependencies [f88ea34]
- Updated dependencies [66fd718]
  - effect-app@4.0.0-beta.165
  - @effect-app/vue@4.0.0-beta.165

## 4.0.0-beta.164

### Patch Changes

- Updated dependencies [8cb3de4]
  - effect-app@4.0.0-beta.164
  - @effect-app/vue@4.0.0-beta.164

## 4.0.0-beta.163

### Patch Changes

- Updated dependencies [b952f19]
  - effect-app@4.0.0-beta.163
  - @effect-app/vue@4.0.0-beta.163

## 4.0.0-beta.162

### Patch Changes

- Updated dependencies [b52b424]
  - effect-app@4.0.0-beta.162
  - @effect-app/vue@4.0.0-beta.162

## 4.0.0-beta.161

### Patch Changes

- Updated dependencies [aa5ef5c]
  - @effect-app/vue@4.0.0-beta.161
  - effect-app@4.0.0-beta.161

## 4.0.0-beta.160

### Patch Changes

- 505bfa9: Add concurrent decode helper APIs and migrate decode callsites to use them.

  - Add `withDefaultParseOptions` and keep `DefaultParseOptions` centralized.
  - Export `decodeEffectConcurrently` and `decodeUnknownEffectConcurrently` from Schema and SchemaParser modules.
  - Update repository, queue, client, form, and CLI decode paths to use concurrent decode helpers.
  - Keep schema constructors free of hardcoded parse concurrency overrides.

- Updated dependencies [505bfa9]
  - effect-app@4.0.0-beta.160
  - @effect-app/vue@4.0.0-beta.160

## 4.0.0-beta.159

### Patch Changes

- c1e73de:
- 6eb0e52: Refactor `OmegaForm` into focused modules and switch validation to a form-level `onDynamic` validator with `revalidateLogic()` so cross-field checks re-validate on every input change. `OmegaFormStuff.ts` is gone, split into `meta/{types,checks,createMeta,walker,defaults,redacted}.ts`, `validation/localized.ts`, `errors.ts`, `hocs.ts`, `inputs.ts`, `submit.ts`, `persistency.ts`, and `types.ts`; `useOmegaForm.ts` is orchestration-only.

  Restored localization parity for `S.Email` (matched via the refine's `identifier` annotation) and for `S.Literals` / `S.Array(S.Literals(...))` (via an AST pre-pass that stamps `validation.not_a_valid` so Effect's formatter — which bypasses both hooks for `AnyOf` issues — picks them up through `findMessage`).

  Behavior tweaks worth noting: per-field standard-schema validators are removed in favor of one form-level dynamic validator; `OmegaInput`'s `:key="fieldKey"` re-mount is gone; the post-change `errorMap.onSubmit` reset is gone (relies on TanStack revalidation); JSON-schema-derived annotations are no longer merged into `FieldMeta`. Public exports are preserved.

- Updated dependencies [c1e73de]
  - effect-app@4.0.0-beta.159
  - @effect-app/vue@4.0.0-beta.159

## 4.0.0-beta.158

### Patch Changes

- Updated dependencies [3c1f52d]
- Updated dependencies [6ae3050]
  - effect-app@4.0.0-beta.158
  - @effect-app/vue@4.0.0-beta.158

## 4.0.0-beta.157

### Patch Changes

- Updated dependencies [6fff09c]
  - effect-app@4.0.0-beta.157
  - @effect-app/vue@4.0.0-beta.157

## 4.0.0-beta.156

### Patch Changes

- Updated dependencies [4bc4a27]
  - @effect-app/vue@4.0.0-beta.156
  - effect-app@4.0.0-beta.156

## 4.0.0-beta.155

### Patch Changes

- Updated dependencies [2e4c018]
- Updated dependencies [c215db8]
  - @effect-app/vue@4.0.0-beta.155
  - effect-app@4.0.0-beta.155

## 4.0.0-beta.154

### Patch Changes

- 3200fa8: apply the remaining formatting and autofix cleanup across the vue packages
- Updated dependencies [3200fa8]
  - @effect-app/vue@4.0.0-beta.154
  - effect-app@4.0.0-beta.154

## 4.0.0-beta.153

### Patch Changes

- bfeaef0: fix forms
  - effect-app@4.0.0-beta.153
  - @effect-app/vue@4.0.0-beta.153

## 4.0.0-beta.152

### Patch Changes

- 7fe9d97: omegaform: validate all fields on submit before delegating to tanstack handleSubmit, ensuring submit reveals all validation errors.
  - effect-app@4.0.0-beta.152
  - @effect-app/vue@4.0.0-beta.152

## 4.0.0-beta.151

### Patch Changes

- e091134: OmegaForm now runs field validation in ordered composition: OmegaForm-generated field rules first, then original schema checks. This makes custom schema filters (for example `S.makeFilter` checks) show during `onChange`/`onBlur` while preserving existing OmegaForm validation behavior and messages.
  - effect-app@4.0.0-beta.151
  - @effect-app/vue@4.0.0-beta.151

## 4.0.0-beta.150

### Patch Changes

- Updated dependencies [85a8275]
  - effect-app@4.0.0-beta.150
  - @effect-app/vue@4.0.0-beta.150

## 4.0.0-beta.149

### Patch Changes

- Updated dependencies [f317c5e]
  - effect-app@4.0.0-beta.149
  - @effect-app/vue@4.0.0-beta.149

## 4.0.0-beta.148

### Patch Changes

- Updated dependencies [199e9a5]
  - effect-app@4.0.0-beta.148
  - @effect-app/vue@4.0.0-beta.148

## 4.0.0-beta.147

### Patch Changes

- Updated dependencies [47e3742]
  - effect-app@4.0.0-beta.147
  - @effect-app/vue@4.0.0-beta.147

## 4.0.0-beta.146

### Patch Changes

- Updated dependencies [a4dff57]
  - effect-app@4.0.0-beta.146
  - @effect-app/vue@4.0.0-beta.146

## 4.0.0-beta.145

### Patch Changes

- Updated dependencies [12abb55]
  - effect-app@4.0.0-beta.145
  - @effect-app/vue@4.0.0-beta.145

## 4.0.0-beta.144

### Patch Changes

- Updated dependencies [11422f8]
- Updated dependencies [d31253f]
  - effect-app@4.0.0-beta.144
  - @effect-app/vue@4.0.0-beta.144

## 4.0.0-beta.143

### Patch Changes

- Updated dependencies [79eb019]
  - effect-app@4.0.0-beta.143
  - @effect-app/vue@4.0.0-beta.143

## 4.0.0-beta.142

### Patch Changes

- Updated dependencies [3436d44]
- Updated dependencies [025de47]
  - effect-app@4.0.0-beta.142
  - @effect-app/vue@4.0.0-beta.142

## 4.0.0-beta.141

### Patch Changes

- Updated dependencies [7c25dbb]
  - effect-app@4.0.0-beta.141
  - @effect-app/vue@4.0.0-beta.141

## 4.0.0-beta.140

### Patch Changes

- effect-app@4.0.0-beta.140
- @effect-app/vue@4.0.0-beta.140

## 4.0.0-beta.139

### Patch Changes

- Updated dependencies [ba61aad]
  - @effect-app/vue@4.0.0-beta.139
  - effect-app@4.0.0-beta.139

## 4.0.0-beta.138

### Patch Changes

- Updated dependencies [9be71e1]
  - @effect-app/vue@4.0.0-beta.138
  - effect-app@4.0.0-beta.138

## 4.0.0-beta.137

### Patch Changes

- 13a048d: Handles blur in veutify
  - effect-app@4.0.0-beta.137
  - @effect-app/vue@4.0.0-beta.137

## 4.0.0-beta.136

### Patch Changes

- a53cdcd: temp revert
  - effect-app@4.0.0-beta.136
  - @effect-app/vue@4.0.0-beta.136

## 4.0.0-beta.135

### Patch Changes

- f8cff13: Uses onBlur instead of intrusive onChange
- 61e93d8: bump
- Updated dependencies [c7bbc41]
  - effect-app@4.0.0-beta.135
  - @effect-app/vue@4.0.0-beta.135

## 4.0.0-beta.134

### Patch Changes

- Updated dependencies [9d3495e]
- Updated dependencies [f353d48]
  - effect-app@4.0.0-beta.134
  - @effect-app/vue@4.0.0-beta.134

## 4.0.0-beta.133

### Patch Changes

- c3299f7: update packages
- Updated dependencies [99a2e9b]
- Updated dependencies [c3299f7]
  - @effect-app/vue@4.0.0-beta.133
  - effect-app@4.0.0-beta.133

## 4.0.0-beta.132

### Patch Changes

- Updated dependencies [8753c52]
  - @effect-app/vue@4.0.0-beta.132
  - effect-app@4.0.0-beta.132

## 4.0.0-beta.131

### Patch Changes

- Updated dependencies [1b57aa4]
  - @effect-app/vue@4.0.0-beta.131
  - effect-app@4.0.0-beta.131

## 4.0.0-beta.130

### Patch Changes

- Updated dependencies [ea1bd46]
- Updated dependencies [fc41dcf]
  - effect-app@4.0.0-beta.130
  - @effect-app/vue@4.0.0-beta.130

## 4.0.0-beta.129

### Patch Changes

- Updated dependencies [34f6a97]
  - @effect-app/vue@4.0.0-beta.129
  - effect-app@4.0.0-beta.129

## 4.0.0-beta.128

### Patch Changes

- Updated dependencies [57db551]
  - effect-app@4.0.0-beta.128
  - @effect-app/vue@4.0.0-beta.128

## 4.0.0-beta.127

### Patch Changes

- Updated dependencies [6a3d364]
  - @effect-app/vue@4.0.0-beta.127
  - effect-app@4.0.0-beta.127

## 4.0.0-beta.126

### Patch Changes

- Updated dependencies [458bb1b]
  - effect-app@4.0.0-beta.126
  - @effect-app/vue@4.0.0-beta.126

## 4.0.0-beta.125

### Patch Changes

- effect-app@4.0.0-beta.125
- @effect-app/vue@4.0.0-beta.125

## 4.0.0-beta.124

### Patch Changes

- Updated dependencies [256ae85]
  - effect-app@4.0.0-beta.124
  - @effect-app/vue@4.0.0-beta.124

## 4.0.0-beta.123

### Patch Changes

- Updated dependencies [14aba14]
  - effect-app@4.0.0-beta.123
  - @effect-app/vue@4.0.0-beta.123

## 4.0.0-beta.122

### Patch Changes

- Updated dependencies [f052d38]
- Updated dependencies [07a57b6]
- Updated dependencies [f052d38]
  - effect-app@4.0.0-beta.122
  - @effect-app/vue@4.0.0-beta.122

## 4.0.0-beta.121

### Patch Changes

- Updated dependencies [5ac46cb]
  - effect-app@4.0.0-beta.121
  - @effect-app/vue@4.0.0-beta.121

## 4.0.0-beta.120

### Patch Changes

- Updated dependencies [f21190c]
  - effect-app@4.0.0-beta.120
  - @effect-app/vue@4.0.0-beta.120

## 4.0.0-beta.119

### Patch Changes

- effect-app@4.0.0-beta.119
- @effect-app/vue@4.0.0-beta.119

## 4.0.0-beta.118

### Patch Changes

- Update effect packages to 4.0.0-beta.52
- Updated dependencies [bd26832]
- Updated dependencies [08d2e70]
- Updated dependencies
  - effect-app@4.0.0-beta.118
  - @effect-app/vue@4.0.0-beta.118

## 4.0.0-beta.117

### Patch Changes

- effect-app@4.0.0-beta.117
- @effect-app/vue@4.0.0-beta.117

## 4.0.0-beta.116

### Patch Changes

- effect-app@4.0.0-beta.116
- @effect-app/vue@4.0.0-beta.116

## 4.0.0-beta.115

### Patch Changes

- effect-app@4.0.0-beta.115
- @effect-app/vue@4.0.0-beta.115

## 4.0.0-beta.114

### Patch Changes

- effect-app@4.0.0-beta.114
- @effect-app/vue@4.0.0-beta.114

## 4.0.0-beta.113

### Patch Changes

- effect-app@4.0.0-beta.113
- @effect-app/vue@4.0.0-beta.113

## 4.0.0-beta.112

### Patch Changes

- effect-app@4.0.0-beta.112
- @effect-app/vue@4.0.0-beta.112

## 4.0.0-beta.111

### Patch Changes

- Updated dependencies [ca94edf]
  - effect-app@4.0.0-beta.111
  - @effect-app/vue@4.0.0-beta.111

## 4.0.0-beta.110

### Patch Changes

- effect-app@4.0.0-beta.110
- @effect-app/vue@4.0.0-beta.110

## 4.0.0-beta.109

### Patch Changes

- effect-app@4.0.0-beta.109
- @effect-app/vue@4.0.0-beta.109

## 4.0.0-beta.108

### Patch Changes

- Updated dependencies [3e46e7b]
  - effect-app@4.0.0-beta.108
  - @effect-app/vue@4.0.0-beta.108

## 4.0.0-beta.107

### Patch Changes

- effect-app@4.0.0-beta.107
- @effect-app/vue@4.0.0-beta.107

## 4.0.0-beta.106

### Patch Changes

- effect-app@4.0.0-beta.106
- @effect-app/vue@4.0.0-beta.106

## 4.0.0-beta.105

### Patch Changes

- effect-app@4.0.0-beta.105
- @effect-app/vue@4.0.0-beta.105

## 4.0.0-beta.104

### Patch Changes

- Updated dependencies [e944bca]
  - effect-app@4.0.0-beta.104
  - @effect-app/vue@4.0.0-beta.104

## 4.0.0-beta.103

### Patch Changes

- Updated dependencies [7119320]
  - effect-app@4.0.0-beta.103
  - @effect-app/vue@4.0.0-beta.103

## 4.0.0-beta.102

### Patch Changes

- effect-app@4.0.0-beta.102
- @effect-app/vue@4.0.0-beta.102

## 4.0.0-beta.101

### Patch Changes

- ff432eb: OmegaForm: meta extraction now walks the encoded (source) side of struct-level `decodeTo` transformations, so the outer schema drives field-level validation. Example: `S.Struct({ amount: S.NonNegativeInt }).pipe(S.decodeTo(S.Struct({ amount: S.PositiveInt }), ...))` now lets users enter `0` without a field error and the decode fallback can rewrite it before submit.
  - effect-app@4.0.0-beta.101
  - @effect-app/vue@4.0.0-beta.101

## 4.0.0-beta.100

### Patch Changes

- effect-app@4.0.0-beta.100
- @effect-app/vue@4.0.0-beta.100

## 4.0.0-beta.99

### Patch Changes

- effect-app@4.0.0-beta.99
- @effect-app/vue@4.0.0-beta.99

## 4.0.0-beta.98

### Patch Changes

- effect-app@4.0.0-beta.98
- @effect-app/vue@4.0.0-beta.98

## 4.0.0-beta.97

### Patch Changes

- effect-app@4.0.0-beta.97
- @effect-app/vue@4.0.0-beta.97

## 4.0.0-beta.96

### Patch Changes

- Updated dependencies [5615e47]
  - effect-app@4.0.0-beta.96
  - @effect-app/vue@4.0.0-beta.96

## 4.0.0-beta.95

### Patch Changes

- Updated dependencies [88838fb]
  - effect-app@4.0.0-beta.95
  - @effect-app/vue@4.0.0-beta.95

## 4.0.0-beta.94

### Patch Changes

- f37889d: Fixes optionalKey input in OmegaForm
  - effect-app@4.0.0-beta.94
  - @effect-app/vue@4.0.0-beta.94

## 4.0.0-beta.93

### Patch Changes

- effect-app@4.0.0-beta.93
- @effect-app/vue@4.0.0-beta.93

## 4.0.0-beta.92

### Patch Changes

- effect-app@4.0.0-beta.92
- @effect-app/vue@4.0.0-beta.92

## 4.0.0-beta.91

### Patch Changes

- Updated dependencies [738b482]
  - effect-app@4.0.0-beta.91
  - @effect-app/vue@4.0.0-beta.91

## 4.0.0-beta.90

### Patch Changes

- effect-app@4.0.0-beta.90
- @effect-app/vue@4.0.0-beta.90

## 4.0.0-beta.89

### Patch Changes

- effect-app@4.0.0-beta.89
- @effect-app/vue@4.0.0-beta.89

## 4.0.0-beta.88

### Patch Changes

- effect-app@4.0.0-beta.88
- @effect-app/vue@4.0.0-beta.88

## 4.0.0-beta.87

### Patch Changes

- effect-app@4.0.0-beta.87
- @effect-app/vue@4.0.0-beta.87

## 4.0.0-beta.86

### Patch Changes

- effect-app@4.0.0-beta.86
- @effect-app/vue@4.0.0-beta.86

## 4.0.0-beta.85

### Patch Changes

- effect-app@4.0.0-beta.85
- @effect-app/vue@4.0.0-beta.85

## 4.0.0-beta.84

### Patch Changes

- effect-app@4.0.0-beta.84
- @effect-app/vue@4.0.0-beta.84

## 4.0.0-beta.83

### Patch Changes

- effect-app@4.0.0-beta.83
- @effect-app/vue@4.0.0-beta.83

## 4.0.0-beta.82

### Patch Changes

- effect-app@4.0.0-beta.82
- @effect-app/vue@4.0.0-beta.82

## 4.0.0-beta.81

### Patch Changes

- effect-app@4.0.0-beta.81
- @effect-app/vue@4.0.0-beta.81

## 4.0.0-beta.80

### Patch Changes

- effect-app@4.0.0-beta.80
- @effect-app/vue@4.0.0-beta.80

## 4.0.0-beta.79

### Patch Changes

- Updated dependencies [d16845e]
  - effect-app@4.0.0-beta.79
  - @effect-app/vue@4.0.0-beta.79

## 4.0.0-beta.78

### Patch Changes

- effect-app@4.0.0-beta.78
- @effect-app/vue@4.0.0-beta.78

## 4.0.0-beta.77

### Patch Changes

- Updated dependencies [3613e87]
  - effect-app@4.0.0-beta.77
  - @effect-app/vue@4.0.0-beta.77

## 4.0.0-beta.76

### Patch Changes

- fac725d: update effect to latest beta
- Updated dependencies [08d30af]
- Updated dependencies [a5248a9]
- Updated dependencies [fac725d]
  - @effect-app/vue@4.0.0-beta.76
  - effect-app@4.0.0-beta.76

## 4.0.0-beta.75

### Patch Changes

- Updated dependencies [24f0a5a]
  - effect-app@4.0.0-beta.75
  - @effect-app/vue@4.0.0-beta.75

## 4.0.0-beta.74

### Patch Changes

- Updated dependencies [54ec1ef]
  - effect-app@4.0.0-beta.74
  - @effect-app/vue@4.0.0-beta.74

## 4.0.0-beta.73

### Patch Changes

- effect-app@4.0.0-beta.73
- @effect-app/vue@4.0.0-beta.73

## 4.0.0-beta.72

### Patch Changes

- Updated dependencies [0541f0d]
  - effect-app@4.0.0-beta.72
  - @effect-app/vue@4.0.0-beta.72

## 4.0.0-beta.71

### Patch Changes

- beae3a0: Remove `withDefaultConstructor` wrapper, use `S.withConstructorDefault` directly with `Effect.succeed`/`Effect.sync`.
- Updated dependencies [beae3a0]
  - effect-app@4.0.0-beta.71
  - @effect-app/vue@4.0.0-beta.71

## 4.0.0-beta.70

### Patch Changes

- effect-app@4.0.0-beta.70
- @effect-app/vue@4.0.0-beta.70

## 4.0.0-beta.69

### Patch Changes

- dc465e3: update to latest effect beta
- Updated dependencies [dc465e3]
  - effect-app@4.0.0-beta.69
  - @effect-app/vue@4.0.0-beta.69

## 4.0.0-beta.68

### Patch Changes

- Updated dependencies [e6f2341]
  - effect-app@4.0.0-beta.68
  - @effect-app/vue@4.0.0-beta.68

## 4.0.0-beta.67

### Patch Changes

- 22e979c: wrap vuetify reset
  - effect-app@4.0.0-beta.67
  - @effect-app/vue@4.0.0-beta.67

## 4.0.0-beta.66

### Patch Changes

- Updated dependencies [edc52e4]
  - effect-app@4.0.0-beta.66
  - @effect-app/vue@4.0.0-beta.66

## 4.0.0-beta.65

### Patch Changes

- Updated dependencies [31739d7]
- Updated dependencies [1f103b2]
  - effect-app@4.0.0-beta.65
  - @effect-app/vue@4.0.0-beta.65

## 4.0.0-beta.64

### Patch Changes

- Updated dependencies [c1a6fdc]
  - effect-app@4.0.0-beta.64
  - @effect-app/vue@4.0.0-beta.64

## 4.0.0-beta.63

### Patch Changes

- Updated dependencies [b3ed68a]
  - @effect-app/vue@4.0.0-beta.63
  - effect-app@4.0.0-beta.63

## 4.0.0-beta.62

### Patch Changes

- Updated dependencies [0b21a02]
  - effect-app@4.0.0-beta.62
  - @effect-app/vue@4.0.0-beta.62

## 4.0.0-beta.61

### Patch Changes

- c1e71a6: remove unnecessary span?
  - effect-app@4.0.0-beta.61
  - @effect-app/vue@4.0.0-beta.61

## 4.0.0-beta.60

### Patch Changes

- effect-app@4.0.0-beta.60
- @effect-app/vue@4.0.0-beta.60

## 4.0.0-beta.59

### Patch Changes

- cec026d: update packages
- Updated dependencies [cec026d]
  - effect-app@4.0.0-beta.59
  - @effect-app/vue@4.0.0-beta.59

## 4.0.0-beta.58

### Patch Changes

- Updated dependencies [7fd35e4]
  - @effect-app/vue@4.0.0-beta.58
  - effect-app@4.0.0-beta.58

## 4.0.0-beta.57

### Patch Changes

- effect-app@4.0.0-beta.57
- @effect-app/vue@4.0.0-beta.57

## 4.0.0-beta.56

### Patch Changes

- 79074cf: Fixes optionalKey in OmegaForm handling
  - effect-app@4.0.0-beta.56
  - @effect-app/vue@4.0.0-beta.56

## 4.0.0-beta.55

### Patch Changes

- Updated dependencies [eceb3a3]
  - @effect-app/vue@4.0.0-beta.55
  - effect-app@4.0.0-beta.55

## 4.0.0-beta.54

### Patch Changes

- d867272: the return of `Context`
- Updated dependencies [d867272]
  - effect-app@4.0.0-beta.54
  - @effect-app/vue@4.0.0-beta.54

## 4.0.0-beta.53

### Patch Changes

- Updated dependencies [ee9694e]
  - effect-app@4.0.0-beta.53
  - @effect-app/vue@4.0.0-beta.53

## 4.0.0-beta.52

### Patch Changes

- Updated dependencies [6252808]
  - effect-app@4.0.0-beta.52
  - @effect-app/vue@4.0.0-beta.52

## 4.0.0-beta.51

### Patch Changes

- 92b52d0: Bump
  - effect-app@4.0.0-beta.51
  - @effect-app/vue@4.0.0-beta.51

## 4.0.0-beta.50

### Patch Changes

- 6ffa729: Fixes useOmegaFormErrorStale stale errorMap
  - effect-app@4.0.0-beta.50
  - @effect-app/vue@4.0.0-beta.50

## 4.0.0-beta.49

### Patch Changes

- Updated dependencies [e585c9c]
  - effect-app@4.0.0-beta.49
  - @effect-app/vue@4.0.0-beta.49

## 4.0.0-beta.48

### Patch Changes

- 16fa809: Fix defaultsValueFromSchema for transformed struct schemas (e.g. decodeTo) in unions. Walk the AST properly instead of relying on schema-level .fields/.from chains.
- Updated dependencies [0c88f78]
  - effect-app@4.0.0-beta.48
  - @effect-app/vue@4.0.0-beta.48

## 4.0.0-beta.47

### Patch Changes

- Updated dependencies [3365758]
  - effect-app@4.0.0-beta.47
  - @effect-app/vue@4.0.0-beta.47

## 4.0.0-beta.46

### Patch Changes

- 0c42d67: move out Commander and friends from experimental
- Updated dependencies [28a0b29]
- Updated dependencies [0c42d67]
  - @effect-app/vue@4.0.0-beta.46
  - effect-app@4.0.0-beta.46

## 4.0.0-beta.45

### Patch Changes

- 10b55ff: update packages
- Updated dependencies [10b55ff]
  - effect-app@4.0.0-beta.45
  - @effect-app/vue@4.0.0-beta.45

## 4.0.0-beta.44

### Patch Changes

- a37aa38: Update to effect beta 43
- Updated dependencies [a37aa38]
  - effect-app@4.0.0-beta.44
  - @effect-app/vue@4.0.0-beta.44

## 4.0.0-beta.43

### Patch Changes

- effect-app@4.0.0-beta.43
- @effect-app/vue@4.0.0-beta.43

## 4.0.0-beta.42

### Patch Changes

- Updated dependencies [d195003]
  - @effect-app/vue@4.0.0-beta.42
  - effect-app@4.0.0-beta.42

## 4.0.0-beta.41

### Patch Changes

- Updated dependencies [702d51c]
  - @effect-app/vue@4.0.0-beta.41
  - effect-app@4.0.0-beta.41

## 4.0.0-beta.40

### Patch Changes

- Updated dependencies [18fd1df]
  - @effect-app/vue@4.0.0-beta.40
  - effect-app@4.0.0-beta.40

## 4.0.0-beta.39

### Patch Changes

- Updated dependencies [10e90d5]
  - effect-app@4.0.0-beta.39
  - @effect-app/vue@4.0.0-beta.39

## 4.0.0-beta.38

### Patch Changes

- Updated dependencies [0b3e00e]
  - effect-app@4.0.0-beta.38
  - @effect-app/vue@4.0.0-beta.38

## 4.0.0-beta.37

### Patch Changes

- 04fc985: bump to release
- Updated dependencies [947fe20]
- Updated dependencies [04fc985]
  - effect-app@4.0.0-beta.37
  - @effect-app/vue@4.0.0-beta.37

## 4.0.0-beta.36

### Patch Changes

- 297331a: bogus
  - effect-app@4.0.0-beta.36
  - @effect-app/vue@4.0.0-beta.36

## 4.0.0-beta.35

### Patch Changes

- bump
  - effect-app@4.0.0-beta.35
  - @effect-app/vue@4.0.0-beta.35

## 4.0.0-beta.34

### Patch Changes

- 8c645d5: update to latest effect
- Fixes Redacted Meta in Omega Form
- Updated dependencies [8c645d5]
  - effect-app@4.0.0-beta.34
  - @effect-app/vue@4.0.0-beta.34

## 4.0.0-beta.33

### Patch Changes

- 4b95009: use Finite instead of Number
- Updated dependencies [4b95009]
- Updated dependencies [7328c76]
  - effect-app@4.0.0-beta.33
  - @effect-app/vue@4.0.0-beta.33

## 4.0.0-beta.32

### Patch Changes

- Updated dependencies [01d862a]
  - effect-app@4.0.0-beta.32
  - @effect-app/vue@4.0.0-beta.32

## 4.0.0-beta.31

### Patch Changes

- Updated dependencies [6b6d601]
  - effect-app@4.0.0-beta.31
  - @effect-app/vue@4.0.0-beta.31

## 4.0.0-beta.30

### Patch Changes

- Updated dependencies [5ec1f45]
  - effect-app@4.0.0-beta.30
  - @effect-app/vue@4.0.0-beta.30

## 4.0.0-beta.29

### Patch Changes

- Updated dependencies [a899d46]
  - effect-app@4.0.0-beta.29
  - @effect-app/vue@4.0.0-beta.29

## 4.0.0-beta.28

### Patch Changes

- Updated dependencies [0099208]
  - effect-app@4.0.0-beta.28
  - @effect-app/vue@4.0.0-beta.28

## 4.0.0-beta.27

### Patch Changes

- 601a1ff: update effect to 4.0.0-beta.37 and drop the Schema Class disableValidation workaround now that the patched effect schema covers it
- Updated dependencies [601a1ff]
  - effect-app@4.0.0-beta.27
  - @effect-app/vue@4.0.0-beta.27

## 4.0.0-beta.26

### Patch Changes

- Updated dependencies [4da28e2]
  - effect-app@4.0.0-beta.26
  - @effect-app/vue@4.0.0-beta.26

## 4.0.0-beta.25

### Patch Changes

- Updated dependencies [6282d4b]
  - effect-app@4.0.0-beta.25
  - @effect-app/vue@4.0.0-beta.25

## 4.0.0-beta.24

### Patch Changes

- Updated dependencies [32f71bf]
  - effect-app@4.0.0-beta.24
  - @effect-app/vue@4.0.0-beta.24

## 4.0.0-beta.23

### Patch Changes

- Updated dependencies [ea08a79]
  - effect-app@4.0.0-beta.23
  - @effect-app/vue@4.0.0-beta.23

## 4.0.0-beta.22

### Patch Changes

- db690e1: update vue-components with more effect v4
  - effect-app@4.0.0-beta.22
  - @effect-app/vue@4.0.0-beta.22

## 4.0.0-beta.21

### Patch Changes

- 75c72ee: update effect to 4.0.0-beta.36, adapt to Option<A> revert from A | undefined
- Updated dependencies [0d349e7]
- Updated dependencies [75c72ee]
  - effect-app@4.0.0-beta.21
  - @effect-app/vue@4.0.0-beta.21

## 4.0.0-beta.20

### Patch Changes

- Updated dependencies [aa921db]
  - effect-app@4.0.0-beta.20
  - @effect-app/vue@4.0.0-beta.20

## 4.0.0-beta.19

### Patch Changes

- Updated dependencies [ffc10a4]
  - effect-app@4.0.0-beta.19
  - @effect-app/vue@4.0.0-beta.19

## 4.0.0-beta.18

### Patch Changes

- Updated dependencies [e9dbbdd]
  - effect-app@4.0.0-beta.18
  - @effect-app/vue@4.0.0-beta.18

## 4.0.0-beta.17

### Patch Changes

- Updated dependencies [c8a6a3f]
  - effect-app@4.0.0-beta.17
  - @effect-app/vue@4.0.0-beta.17

## 4.0.0-beta.16

### Patch Changes

- Updated dependencies [56db2c4]
  - effect-app@4.0.0-beta.16
  - @effect-app/vue@4.0.0-beta.16

## 4.0.0-beta.15

### Patch Changes

- Updated dependencies [20186b6]
  - effect-app@4.0.0-beta.15
  - @effect-app/vue@4.0.0-beta.15

## 4.0.0-beta.14

### Patch Changes

- 756c8b4: fix union default value
  - effect-app@4.0.0-beta.14
  - @effect-app/vue@4.0.0-beta.14

## 4.0.0-beta.13

### Patch Changes

- c2cc230: fix conversion
- 1c3c541: Update Effect dependencies to 4.0.0-beta.31 across workspace packages.
- de2359d: Update Effect dependencies to 4.0.0-beta.28 across workspace packages.
- 0d72f34: Update Effect dependencies to 4.0.0-beta.29 across workspace packages.
- Updated dependencies [16de88c]
- Updated dependencies [1c3c541]
- Updated dependencies [de2359d]
- Updated dependencies [0d72f34]
  - effect-app@4.0.0-beta.13
  - @effect-app/vue@4.0.0-beta.13

## 4.0.0-beta.12

### Patch Changes

- 622d54a: Configure Changesets fixed versioning for public packages.
- Updated dependencies [622d54a]
  - effect-app@4.0.0-beta.12
  - @effect-app/vue@4.0.0-beta.12

## 4.0.0-beta.10

### Patch Changes

- Updated dependencies [01c70d0]
  - effect-app@4.0.0-beta.10
  - @effect-app/vue@4.0.0-beta.10

## 4.0.0-beta.9

### Patch Changes

- Updated dependencies [5727372]
  - effect-app@4.0.0-beta.9
  - @effect-app/vue@4.0.0-beta.9

## 4.0.0-beta.8

### Patch Changes

- Updated dependencies [1f336bc]
  - effect-app@4.0.0-beta.8
  - @effect-app/vue@4.0.0-beta.8

## 4.0.0-beta.7

### Patch Changes

- Updated dependencies [62b4989]
  - effect-app@4.0.0-beta.7
  - @effect-app/vue@4.0.0-beta.7

## 4.0.0-beta.6

### Patch Changes

- Updated dependencies [df75041]
  - effect-app@4.0.0-beta.6
  - @effect-app/vue@4.0.0-beta.6

## 4.0.0-beta.5

### Patch Changes

- Updated dependencies [016c5a3]
  - effect-app@4.0.0-beta.5
  - @effect-app/vue@4.0.0-beta.5

## 4.0.0-beta.4

### Patch Changes

- Updated dependencies [88b90c3]
  - effect-app@4.0.0-beta.4
  - @effect-app/vue@4.0.0-beta.4

## 4.0.0-beta.3

### Patch Changes

- Updated dependencies [3a7abae]
  - effect-app@4.0.0-beta.3
  - @effect-app/vue@4.0.0-beta.3

## 4.0.0-beta.2

### Major Changes

- 3887256: Fix Schema->Codec

### Patch Changes

- Updated dependencies [3887256]
  - effect-app@4.0.0-beta.2
  - @effect-app/vue@4.0.0-beta.2

## 4.0.0-beta.1

### Patch Changes

- 64786af: Beta25
- Updated dependencies [64786af]
- Updated dependencies [02f27bd]
  - effect-app@4.0.0-beta.1
  - @effect-app/vue@4.0.0-beta.1

## 4.0.0-beta.0

### Major Changes

- 880df28: Effect v4 beta

### Patch Changes

- Updated dependencies [880df28]
  - effect-app@4.0.0-beta.0
  - @effect-app/vue@4.0.0-beta.0

## 3.2.1

### Patch Changes

- Updated dependencies [0a667ad]
  - @effect-app/vue@2.94.1

## 3.2.0

### Minor Changes

- 1a102e2: update packages

### Patch Changes

- Updated dependencies [1a102e2]
  - effect-app@3.16.0
  - @effect-app/vue@2.94.0

## 3.1.0

### Minor Changes

- 1b67af2: bunp

## 3.0.8

### Patch Changes

- 62f5306: bump
- 2fd98cc: fix: unify number type handling and remove 'int' references across components

## 3.0.7

### Patch Changes

- 18ef23c: track min max of integers too in input props

## 3.0.6

### Patch Changes

- c3cd0a2: the fix for integers

## 3.0.5

### Patch Changes

- Updated dependencies [ed020e1]
  - @effect-app/vue@2.93.8

## 3.0.4

### Patch Changes

- Updated dependencies [4d79921]
  - @effect-app/vue@2.93.7

## 3.0.3

### Patch Changes

- ec6157f: fix: add key to field component for re-mounting on meta type changes

## 3.0.2

### Patch Changes

- 6ffeaf3: fix: enhance field registration and error handling for better component re-mounting

## 3.0.1

### Patch Changes

- 64aa49a: fix: improve error handling by using form-level fieldMeta for persistence across re-mounts

## 3.0.0

### Major Changes

- e9d17b2: restore omegaform unions without reset

### Patch Changes

- 22f3e2e: fix type

## 2.11.5

### Patch Changes

- 5d38928: fix: preserve user selections when updating tag defaults in OmegaTaggedUnionInternal

## 2.11.4

### Patch Changes

- 49d8f78: refactor: remove unused fieldKey computed property from OmegaInput component
- 49d8f78: fix: ensure nextTick is used for state change handling in OmegaTaggedUnionInternal

## 2.11.3

### Patch Changes

- 5cc33ac: fix: ensure nextTick is used for state change handling in OmegaTaggedUnionInternal

## 2.11.2

### Patch Changes

- cba2840: fix: ensure watch callbacks return undefined for consistency

## 2.11.1

### Patch Changes

- 4e51f49: fix: watch callback in useOmegaForm
- c6be4f4: lint

## 2.11.0

### Minor Changes

- 2a74553: chore: enhance metadata handling by adding unionDefaultValues to support default values for tagged schemas

### Patch Changes

- 2a74553: feat: Enhance OmegaForm with union metadata handling and nested meta flattening
- 2a74553: fix: Add key to component for reactivity and include translation in schema generation

## 2.10.11

### Patch Changes

- 36f4639: revert x2

## 2.10.10

### Patch Changes

- 5a13e93: revert

## 2.10.9

### Patch Changes

- 1523a90: fix: Adjust meta merging order and add debug log for minimum validation

## 2.10.8

### Patch Changes

- Updated dependencies [049b54a]
  - effect-app@3.15.1
  - @effect-app/vue@2.93.6

## 2.10.7

### Patch Changes

- 16bac53: feat: Enhance OmegaForm components with new input fields and schema updates

## 2.10.6

### Patch Changes

- dd2aad4: fix: intl for errors of non registered fields.

## 2.10.5

### Patch Changes

- 1b05070: Enhance CustomInput to support default slot for better flexibility

## 2.10.4

### Patch Changes

- Updated dependencies [c9989e4]
  - @effect-app/vue@2.93.5

## 2.10.3

### Patch Changes

- Updated dependencies [ecbd35f]
  - effect-app@3.15.0
  - @effect-app/vue@2.93.4

## 2.10.2

### Patch Changes

- 6a2634d: renaming
- 8320fe7: fix changed name

## 2.10.1

### Patch Changes

- 402e572: Replace defaultFromSchema with defaultValuesPriority in useOmegaForm
- faf7e9d: add utils, fix bugs
- Updated dependencies [faf7e9d]
  - effect-app@3.14.2
  - @effect-app/vue@2.93.3

## 2.10.0

### Minor Changes

- 237731a: Streamline default values

## 2.9.2

### Patch Changes

- Updated dependencies [c5a2bd5]
  - effect-app@3.14.1
  - @effect-app/vue@2.93.2

## 2.9.1

### Patch Changes

- 358782e: update packages
- Updated dependencies [9316017]
- Updated dependencies [358782e]
  - effect-app@3.14.0
  - @effect-app/vue@2.93.1

## 2.9.0

### Minor Changes

- 07f1de5: update packages and tsconfigs

### Patch Changes

- Updated dependencies [07f1de5]
  - effect-app@3.13.0
  - @effect-app/vue@2.93.0

## 2.8.0

### Minor Changes

- aa8ec75: support default values in root tagged unions

### Patch Changes

- 011b3ff: fix initialization of default values in tagged unions

## 2.7.11

### Patch Changes

- bbc0510: Improves errors ui in omegaform

## 2.7.10

### Patch Changes

- ebb9a58: Beautify errors

## 2.7.9

### Patch Changes

- bb47158: Fixes recursion

## 2.7.8

### Patch Changes

- d6b4fc9: Fix: Refinement Schemas Support

## 2.7.7

### Patch Changes

- 53f9ef6: Fix extendedClass nullability

## 2.7.6

### Patch Changes

- 696d4be: Restores opinionated nullability

## 2.7.5

### Patch Changes

- bba8e95: Fixes nullable struct useless recursion

## 2.7.4

### Patch Changes

- e95554e: Fixes Array Default Prop parsing in OmegaForm

## 2.7.3

### Patch Changes

- a22fa6a: Fixes Omega Form union slot props types
- a7526ad: Forces form reset on tag change in OmegaForm Union

## 2.7.2

### Patch Changes

- bef950e: Fixes persistency order

## 2.7.1

### Patch Changes

- a10e3bd: Enhances default extraction with extended classes and tagged union components in OmegaForm
- edd2370: Desculpame madre por mi any loco
- 09fb555: improves slots order in Omega Form Tagged Union

## 2.7.0

### Minor Changes

- ff2223d: Accept root level unions as OmegaForm citizen

### Patch Changes

- ff2223d: Adds support to nested constructors in OmegaForm defaultsValue with schema

## 2.6.2

### Patch Changes

- d2e2013: Fixes default props decoding in OmegaForm
- bf32aa2: Adds support to nested constructors in OmegaForm defaultsValue with schema

## 2.6.1

### Patch Changes

- 6649727: Improves number validation

## 2.6.0

### Minor Changes

- 61101dc: Adds withDefaultConstructor default and improves numbers validations on OmegaForm

## 2.5.0

### Minor Changes

- 1589ada: forgot type

## 2.4.12

### Patch Changes

- d9331ac: adds date type

## 2.4.11

### Patch Changes

- 321efdd: Fixes empty string validation

## 2.4.10

### Patch Changes

- 436463d: revert to cleaner solution

## 2.4.9

### Patch Changes

- b75309d: bump

## 2.4.8

### Patch Changes

- 49d3666: Tries to improve performances
- 49d3666: Tries factory

## 2.4.7

### Patch Changes

- 6e04f19: Adds cached types and reduce code repetition trying to improve performances

## 2.4.6

### Patch Changes

- 92cf3c4: Tries to improve performances

## 2.4.5

### Patch Changes

- 708a93d: let me try this

## 2.4.4

### Patch Changes

- 7fb3fdf: another try to fix this

## 2.4.3

### Patch Changes

- 6f5d50a: fuck computation

## 2.4.2

### Patch Changes

- 1197213: Fix omega name

## 2.4.1

### Patch Changes

- Updated dependencies [d840b90]
  - @effect-app/vue@2.92.2

## 2.4.0

### Minor Changes

- 7fc5f79: Fixes omega name recursion

## 2.3.1

### Patch Changes

- b3f1fdb: Fixes name for state update

## 2.3.0

### Minor Changes

- fbe3ef6: Adds custom label feature to OmegaForm

### Patch Changes

- a413539: fixes leaves recursion

## 2.2.0

### Minor Changes

- af4af34: Moves custom input class logic on higher step to be used also in custom Inputs
- a51fb5a: Adds custom class names to inputs

### Patch Changes

- 1b28bb8: fix typo
- 63dbaed: restore Leaves typing for omegaform input

## 2.1.6

### Patch Changes

- 3e38db3: Revert default Values strategy and moves everything to hook instead then on Vue OnMounted

## 2.1.5

### Patch Changes

- 71a187f: disabled FlexibleArrayPath as it causes excessive complexity in type resolution inside user projects

## 2.1.4

### Patch Changes

- bbb79cd: export missing helper?

## 2.1.3

### Patch Changes

- Updated dependencies [7784354]
  - @effect-app/vue@2.92.1

## 2.1.2

### Patch Changes

- Updated dependencies [e9ff52f]
  - @effect-app/vue@2.92.0

## 2.1.1

### Patch Changes

- 80680ec: fix: effect router back/forward etc.

## 2.1.0

### Minor Changes

- eac9f74: Adds TaggedUnion support to OmegaForm
- eb12e13: Adds preventWIndowExit option

## 2.0.0

### Major Changes

- e2fcd88: Adds A11y support to CommandButton

### Minor Changes

- 4ba3412: Improves type handling for Input Props Name, that now only accept leaves schema values and not every valid key of the schema

### Patch Changes

- 1cdad3e: Fixes extraneous prop in Omega.Array
- 757324c: Fixes nullable nested unions meta creation
- 4275f90: Adds required prop to omegaInput to force UI and add possibility to manually manage it
- 065355d: Moves modal state to Form component

## 1.9.5

### Patch Changes

- 8b27e73: relax `value` type constraint

## 1.9.4

### Patch Changes

- Updated dependencies [257e0e1]
  - @effect-app/vue@2.91.2

## 1.9.3

### Patch Changes

- Updated dependencies [e01cd05]
  - @effect-app/vue@2.91.1

## 1.9.2

### Patch Changes

- Updated dependencies [23ba90f]
  - effect-app@3.12.0
  - @effect-app/vue@2.91.0

## 1.9.1

### Patch Changes

- Updated dependencies [7735ca3]
  - @effect-app/vue@2.90.0

## 1.9.0

### Minor Changes

- df5861b: improve: split wait vs blocked state and add allowed state

  # Allowed states

  Adds support to model allowed states, e.g based on roles, so that you can conditionally render buttons based on role memberships or other states.
  Could work together with role assignments configured on API Mutations, combined with the user's role memberships hook.

  # Blocked state

  When an entity mutation is in progress, you may want to block overlapping actions, not just the clicked button.
  While `waiting` state is managing both the disabled and loading state of a button, `blocked` only affects the disabled state.
  This way you can separate which buttons show loading state and which are only blocked.
  Controlled via `blockKey` and `waitKey` options.

### Patch Changes

- Updated dependencies [df5861b]
  - @effect-app/vue@2.89.0

## 1.8.26

### Patch Changes

- Updated dependencies [5b99dee]
  - @effect-app/vue@2.88.3

## 1.8.25

### Patch Changes

- Updated dependencies [dc13916]
  - @effect-app/vue@2.88.2

## 1.8.24

### Patch Changes

- Updated dependencies [05525fe]
  - @effect-app/vue@2.88.1

## 1.8.23

### Patch Changes

- Updated dependencies [19e712e]
  - @effect-app/vue@2.88.0

## 1.8.22

### Patch Changes

- Updated dependencies [cdaaebe]
  - @effect-app/vue@2.87.4

## 1.8.21

### Patch Changes

- Updated dependencies [bbb7e0f]
  - @effect-app/vue@2.87.3

## 1.8.20

### Patch Changes

- Updated dependencies [97fcf6d]
  - @effect-app/vue@2.87.2

## 1.8.19

### Patch Changes

- Updated dependencies [ce4040d]
  - @effect-app/vue@2.87.1

## 1.8.18

### Patch Changes

- Updated dependencies [6236431]
  - @effect-app/vue@2.87.0

## 1.8.17

### Patch Changes

- Updated dependencies [371b1ba]
  - @effect-app/vue@2.86.0

## 1.8.16

### Patch Changes

- Updated dependencies [519ca08]
  - @effect-app/vue@2.85.0

## 1.8.15

### Patch Changes

- Updated dependencies [6b0a097]
  - @effect-app/vue@2.84.5

## 1.8.14

### Patch Changes

- Updated dependencies [9697a93]
  - effect-app@3.11.0
  - @effect-app/vue@2.84.4

## 1.8.13

### Patch Changes

- e0b8ebf: fix form state

## 1.8.12

### Patch Changes

- 79aa0e9: Reintroduces little filtering to avoid duplicated attrs

## 1.8.11

### Patch Changes

- 04b937a: Clean up unecessary code, simplifying attrs spread solution
- 70b60eb: filter attributes in WrappedInput to avoid conflicts with inputProps

## 1.8.10

### Patch Changes

- 80af018: Pass additional attributes to CustomInputComponent in WrappedInput

## 1.8.9

### Patch Changes

- Updated dependencies [fdf1781]
  - effect-app@3.10.2
  - @effect-app/vue@2.84.3

## 1.8.8

### Patch Changes

- 2c29462: remove (apparently) obsolete filter items

## 1.8.7

### Patch Changes

- a080086: improve: move error computation to error component.

## 1.8.6

### Patch Changes

- e78d81e: fix: submit error reset on value change.

## 1.8.5

### Patch Changes

- 9810025: alt error state fix

## 1.8.4

### Patch Changes

- ba11663: replace OmegaErrors context managed per Field, to centrally managed.

## 1.8.3

### Patch Changes

- 16aeef8: fix attrs

## 1.8.2

### Patch Changes

- f5195a8: fix label

## 1.8.1

### Patch Changes

- 3e8e34f: fix default

## 1.8.0

### Minor Changes

- a21a722: add Dialog component

## 1.7.1

### Patch Changes

- 3bc0fb8: cleanup

## 1.7.0

### Minor Changes

- 7e10617: cleanup input interfaces

## 1.6.7

### Patch Changes

- cca23ba: export types

## 1.6.6

### Patch Changes

- 459f673: feat: ability to set props type. fix props runtime shape

## 1.6.5

### Patch Changes

- 4f8590f: silence warnings

## 1.6.4

### Patch Changes

- Updated dependencies [fe49192]
  - effect-app@3.10.1
  - @effect-app/vue@2.84.2

## 1.6.3

### Patch Changes

- Updated dependencies [51ded8d]
  - effect-app@3.10.0
  - @effect-app/vue@2.84.1

## 1.6.2

### Patch Changes

- Updated dependencies [c41a876]
  - @effect-app/vue@2.84.0

## 1.6.1

### Patch Changes

- 416af32: fix type

## 1.6.0

### Minor Changes

- 062e9be: improve: flatten inputprops, remove confusing duplicate handleChange, name, modelValue and vuetifyValue

## 1.5.1

### Patch Changes

- Updated dependencies [1ba73e9]
  - @effect-app/vue@2.83.0

## 1.5.0

### Minor Changes

- 8160133: feat: add block dialog feature

## 1.4.3

### Patch Changes

- b2f5ee4: workaround strange errors undefined issue

## 1.4.2

### Patch Changes

- d73a6ab: update dep

## 1.4.1

### Patch Changes

- d0b7b62: fix: a form component unload should not reset it's state.

## 1.4.0

### Minor Changes

- 8745c0c: fix: form is set to dirty when null field included in form.
  improve: String requirement handling

## 1.3.0

### Minor Changes

- b8f5e30: update packages

### Patch Changes

- Updated dependencies [b8f5e30]
  - effect-app@3.9.0
  - @effect-app/vue@2.82.0

## 1.2.0

### Minor Changes

- 803c105: Adds createUseFormWithCustomInput utility

### Patch Changes

- 09a49a5: Fixes not clearing inputs after unmount

## 1.1.1

### Patch Changes

- 22c4af5: fix: field errors weren't cleaned up on unmount.
- 91adb28: fix: also respond to field errors.

## 1.1.0

### Minor Changes

- 5a85b82: add "handleSubmitEffect" with `checkErrors` overload.

### Patch Changes

- Updated dependencies [eeb0ca8]
  - @effect-app/vue@2.81.0

## 1.0.1

### Patch Changes

- 93a3ea7: update vue-form

## 1.0.0

### Major Changes

- 493fbb8: Replace Form/Input/Errors/AutoGen/Array use with form.Form, form.Input, form.Errors, form.AutoGen, form.Array

### Minor Changes

- 493fbb8: add radio support

### Patch Changes

- 493fbb8: add getInputType util
- 493fbb8: fix slots and bugs
- 493fbb8: apply hoc to custom input
- 493fbb8: potential fix for custom input
- 493fbb8: export OmegaVuetifyInput
- 493fbb8: cleanup
- 493fbb8: cleanup
- 493fbb8: fix types
- 493fbb8: fix autogen
- 493fbb8: type improvements
- 493fbb8: fix array slot names
- 493fbb8: improve input type
- Updated dependencies [493fbb8]
- Updated dependencies [493fbb8]
- Updated dependencies [493fbb8]
- Updated dependencies [493fbb8]
- Updated dependencies [493fbb8]
- Updated dependencies [493fbb8]
- Updated dependencies [493fbb8]
- Updated dependencies [493fbb8]
- Updated dependencies [493fbb8]
- Updated dependencies [493fbb8]
  - @effect-app/vue@2.80.3
  - effect-app@3.8.1

## 1.0.0-next.22

### Patch Changes

- Updated dependencies
  - effect-app@3.8.1-next.0
  - @effect-app/vue@2.80.3-next.9

## 1.0.0-next.21

### Patch Changes

- Updated dependencies [644bfe9]
  - @effect-app/vue@2.80.3-next.8

## 1.0.0-next.20

### Patch Changes

- Updated dependencies [02f5ecf]
  - @effect-app/vue@2.80.3-next.7

## 1.0.0-next.19

### Patch Changes

- Updated dependencies [1e3e826]
  - @effect-app/vue@2.80.3-next.6

## 1.0.0-next.18

### Patch Changes

- Updated dependencies [72292b2]
  - @effect-app/vue@2.80.3-next.5

## 1.0.0-next.17

### Patch Changes

- Updated dependencies [54b79d5]
  - @effect-app/vue@2.80.3-next.4

## 1.0.0-next.16

### Patch Changes

- Updated dependencies [69032f1]
  - @effect-app/vue@2.80.3-next.3

## 1.0.0-next.15

### Patch Changes

- f9ea6d9: fix types

## 1.0.0-next.14

### Patch Changes

- Updated dependencies [1b2a645]
  - @effect-app/vue@2.80.3-next.2

## 1.0.0-next.13

### Patch Changes

- Updated dependencies [959647d]
  - @effect-app/vue@2.80.3-next.1

## 1.0.0-next.12

### Patch Changes

- Updated dependencies [c1d2798]
  - @effect-app/vue@2.80.3-next.0

## 1.0.0-next.11

### Patch Changes

- c5921b1: export OmegaVuetifyInput

## 1.0.0-next.10

### Minor Changes

- 2f72e05: add radio support

## 1.0.0-next.9

### Patch Changes

- b754ce0: improve input type

## 1.0.0-next.8

### Patch Changes

- f470651: add getInputType util

## 1.0.0-next.7

### Patch Changes

- d1565aa: type improvements

## 1.0.0-next.6

### Patch Changes

- 838f11a: cleanup

## 1.0.0-next.5

### Patch Changes

- e4a6c30: potential fix for custom input
- 72139ad: fix autogen

## 1.0.0-next.4

### Patch Changes

- dba00f1: cleanup

## 1.0.0-next.3

### Patch Changes

- 88f0bee: fix array slot names

## 1.0.0-next.2

### Patch Changes

- f7e9412: apply hoc to custom input

## 1.0.0-next.1

### Patch Changes

- dbcd865: fix slots and bugs

## 1.0.0-next.0

### Major Changes

- 36bac0e: Replace Form/Input/Errors/AutoGen/Array use with form.Form, form.Input, form.Errors, form.AutoGen, form.Array

## 0.27.16

### Patch Changes

- 9cd6370: improve types

## 0.27.15

### Patch Changes

- a5f120c: fix: unwrap classes inside unions.

## 0.27.14

### Patch Changes

- pass form

## 0.27.13

### Patch Changes

- d094661: able to set input

## 0.27.12

### Patch Changes

- 13bcd90: provide form value from within component

## 0.27.11

### Patch Changes

- d110b30: m

## 0.27.10

### Patch Changes

- 0bd6311: fix props

## 0.27.9

### Patch Changes

- a25f62e: add password field support for vuetify

## 0.27.8

### Patch Changes

- Updated dependencies [a861b88]
  - @effect-app/vue@2.80.2

## 0.27.7

### Patch Changes

- Updated dependencies [75d3a8a]
  - @effect-app/vue@2.80.1

## 0.27.6

### Patch Changes

- Updated dependencies [3cb4c4a]
  - effect-app@3.8.0
  - @effect-app/vue@2.80.0

## 0.27.5

### Patch Changes

- eb31e11: fixes new setting collision with persistency

## 0.27.4

### Patch Changes

- Updated dependencies
  - @effect-app/vue@2.79.2

## 0.27.3

### Patch Changes

- Updated dependencies [4da7f79]
  - effect-app@3.7.1
  - @effect-app/vue@2.79.1

## 0.27.2

### Patch Changes

- Updated dependencies [5e39d08]
  - @effect-app/vue@2.79.0

## 0.27.1

### Patch Changes

- Updated dependencies [29557ba]
  - @effect-app/vue@2.78.1

## 0.27.0

### Minor Changes

- 999bba5: fix: form submit should use the schema to parse the input.

### Patch Changes

- effect-app@3.7.0
- @effect-app/vue@2.78.0

## 0.26.0

### Minor Changes

- 6d8c512: update packages

### Patch Changes

- Updated dependencies [6d8c512]
  - effect-app@3.7.0
  - @effect-app/vue@2.78.0

## 0.25.31

### Patch Changes

- Updated dependencies [d38a50a]
  - effect-app@3.6.1
  - @effect-app/vue@2.77.16

## 0.25.30

### Patch Changes

- Updated dependencies [3943a58]
  - @effect-app/vue@2.77.15

## 0.25.29

### Patch Changes

- Updated dependencies [47b7bb7]
  - @effect-app/vue@2.77.14

## 0.25.28

### Patch Changes

- Updated dependencies
  - @effect-app/vue@2.77.13

## 0.25.27

### Patch Changes

- Updated dependencies [d9f2132]
  - @effect-app/vue@2.77.12

## 0.25.26

### Patch Changes

- Updated dependencies
  - @effect-app/vue@2.77.11

## 0.25.25

### Patch Changes

- Updated dependencies
  - @effect-app/vue@2.77.10

## 0.25.24

### Patch Changes

- Updated dependencies [ff77370]
  - @effect-app/vue@2.77.9

## 0.25.23

### Patch Changes

- Updated dependencies [9b7e9d8]
  - @effect-app/vue@2.77.8

## 0.25.22

### Patch Changes

- Updated dependencies
  - @effect-app/vue@2.77.7

## 0.25.21

### Patch Changes

- Updated dependencies [46daca3]
  - @effect-app/vue@2.77.6

## 0.25.20

### Patch Changes

- Updated dependencies [62b4d08]
  - @effect-app/vue@2.77.5

## 0.25.19

### Patch Changes

- Updated dependencies [1db9eee]
  - @effect-app/vue@2.77.4

## 0.25.18

### Patch Changes

- Updated dependencies [f6cd23d]
  - @effect-app/vue@2.77.3

## 0.25.17

### Patch Changes

- Updated dependencies [fde6f9a]
  - @effect-app/vue@2.77.2

## 0.25.16

### Patch Changes

- Updated dependencies [dc9fad7]
  - @effect-app/vue@2.77.1

## 0.25.15

### Patch Changes

- Updated dependencies [44b3c85]
- Updated dependencies [b052411]
  - @effect-app/vue@2.77.0

## 0.25.14

### Patch Changes

- Updated dependencies [bf8bcae]
  - @effect-app/vue@2.76.0

## 0.25.13

### Patch Changes

- Updated dependencies [5e95031]
  - @effect-app/vue@2.75.6

## 0.25.12

### Patch Changes

- Updated dependencies [9e2331d]
  - @effect-app/vue@2.75.5

## 0.25.11

### Patch Changes

- Updated dependencies [35cfd75]
  - @effect-app/vue@2.75.4

## 0.25.10

### Patch Changes

- Updated dependencies [655d69e]
  - @effect-app/vue@2.75.3

## 0.25.9

### Patch Changes

- Updated dependencies [b805ed3]
  - @effect-app/vue@2.75.2

## 0.25.8

### Patch Changes

- Updated dependencies
  - @effect-app/vue@2.75.1

## 0.25.7

### Patch Changes

- Updated dependencies [9855837]
  - @effect-app/vue@2.75.0

## 0.25.6

### Patch Changes

- Updated dependencies
  - @effect-app/vue@2.74.2

## 0.25.5

### Patch Changes

- Updated dependencies
  - @effect-app/vue@2.74.1

## 0.25.4

### Patch Changes

- Updated dependencies [a125927]
  - @effect-app/vue@2.74.0

## 0.25.3

### Patch Changes

- Updated dependencies
  - @effect-app/vue@2.73.2

## 0.25.2

### Patch Changes

- Updated dependencies [eb082c1]
  - @effect-app/vue@2.73.1

## 0.25.1

### Patch Changes

- expose key

## 0.25.0

### Minor Changes

- form intl provider should be providing a composable

### Patch Changes

- Updated dependencies [6272279]
- Updated dependencies
  - @effect-app/vue@2.73.0

## 0.24.7

### Patch Changes

- Updated dependencies [f5929b7]
  - @effect-app/vue@2.72.4

## 0.24.6

### Patch Changes

- Updated dependencies
  - @effect-app/vue@2.72.3

## 0.24.5

### Patch Changes

- Updated dependencies [b26833d]
  - @effect-app/vue@2.72.2

## 0.24.4

### Patch Changes

- Updated dependencies [76a1b35]
  - @effect-app/vue@2.72.1

## 0.24.3

### Patch Changes

- Updated dependencies [a380576]
  - @effect-app/vue@2.72.0

## 0.24.2

### Patch Changes

- Updated dependencies [f9b5fcd]
  - @effect-app/vue@2.71.0

## 0.24.1

### Patch Changes

- Updated dependencies [03935b8]
  - @effect-app/vue@2.70.1

## 0.24.0

### Minor Changes

- 3d49d81: update packages

### Patch Changes

- Updated dependencies [3d49d81]
  - effect-app@3.6.0
  - @effect-app/vue@2.70.0

## 0.23.14

### Patch Changes

- Updated dependencies
  - @effect-app/vue@2.69.2

## 0.23.13

### Patch Changes

- Updated dependencies [08ecb10]
  - @effect-app/vue@2.69.1

## 0.23.12

### Patch Changes

- Updated dependencies [b104088]
  - @effect-app/vue@2.69.0

## 0.23.11

### Patch Changes

- Updated dependencies [a0b1ba3]
  - @effect-app/vue@2.68.0

## 0.23.10

### Patch Changes

- Updated dependencies
  - @effect-app/vue@2.67.7

## 0.23.9

### Patch Changes

- Updated dependencies
  - @effect-app/vue@2.67.6

## 0.23.8

### Patch Changes

- Updated dependencies [255d541]
  - @effect-app/vue@2.67.5

## 0.23.7

### Patch Changes

- Updated dependencies [9c37e48]
  - @effect-app/vue@2.67.4

## 0.23.6

### Patch Changes

- Updated dependencies [4665145]
  - @effect-app/vue@2.67.3

## 0.23.5

### Patch Changes

- Updated dependencies [189219b]
  - @effect-app/vue@2.67.2

## 0.23.4

### Patch Changes

- Updated dependencies [68135fb]
  - @effect-app/vue@2.67.1

## 0.23.3

### Patch Changes

- Updated dependencies [68e91c9]
- Updated dependencies [68e91c9]
  - effect-app@3.5.0
  - @effect-app/vue@2.67.0

## 0.23.2

### Patch Changes

- Updated dependencies [923f0d8]
  - effect-app@3.4.0
  - @effect-app/vue@2.66.0

## 0.23.1

### Patch Changes

- 7c39181: reduce amount of args

## 0.23.0

### Minor Changes

- 6c1d4ae: improve: try to adjust the Form onSubmit props so that they are more ergonomic to bind to

### Patch Changes

- Updated dependencies [6c1d4ae]
  - @effect-app/vue@2.65.0
  - effect-app@3.3.7

## 0.22.17

### Patch Changes

- 1c4b568: fix: onSubmit must remain reactive

## 0.22.16

### Patch Changes

- Updated dependencies [ceedc93]
  - @effect-app/vue@2.64.2

## 0.22.15

### Patch Changes

- Updated dependencies [87bbd76]
  - @effect-app/vue@2.64.1

## 0.22.14

### Patch Changes

- Updated dependencies [8d5a320]
  - @effect-app/vue@2.64.0

## 0.22.13

### Patch Changes

- Updated dependencies [7a20d60]
  - @effect-app/vue@2.63.1

## 0.22.12

### Patch Changes

- Updated dependencies [2dcfc4b]
  - @effect-app/vue@2.63.0

## 0.22.11

### Patch Changes

- Updated dependencies [30f967e]
  - @effect-app/vue@2.62.1

## 0.22.10

### Patch Changes

- c7dbdc6: Fixes nullish struct navigation

## 0.22.9

### Patch Changes

- Updated dependencies [f2b00e9]
  - @effect-app/vue@2.62.0

## 0.22.8

### Patch Changes

- Updated dependencies [a8b7074]
  - @effect-app/vue@2.61.4

## 0.22.7

### Patch Changes

- Updated dependencies [1fc3d2c]
  - @effect-app/vue@2.61.3

## 0.22.6

### Patch Changes

- Updated dependencies [2c48e28]
- Updated dependencies [2c48e28]
  - @effect-app/vue@2.61.2

## 0.22.5

### Patch Changes

- Updated dependencies [f42d895]
  - @effect-app/vue@2.61.1

## 0.22.4

### Patch Changes

- Updated dependencies [83f3df4]
  - @effect-app/vue@2.61.0

## 0.22.3

### Patch Changes

- Updated dependencies [dedf2e6]
  - @effect-app/vue@2.60.10

## 0.22.2

### Patch Changes

- Updated dependencies [4000c95]
  - effect-app@3.3.7
  - @effect-app/vue@2.60.9

## 0.22.1

### Patch Changes

- 41fcc23: add experimental wrap
- Updated dependencies [41fcc23]
- Updated dependencies [84f8ec7]
  - @effect-app/vue@2.60.8

## 0.22.0

### Minor Changes

- 4419d11: feat: allow partial defaultValues

## 0.21.2

### Patch Changes

- 882a3da: support fallback to general i18n namespace

## 0.21.1

### Patch Changes

- 267295c: fixes typos

## 0.21.0

### Minor Changes

- bc963fa: feat: add support for `i18nNamespace` to localise field labels automatically

## 0.20.7

### Patch Changes

- Updated dependencies
  - @effect-app/vue@2.60.7

## 0.20.6

### Patch Changes

- Updated dependencies [c81662b]
  - @effect-app/vue@2.60.6

## 0.20.5

### Patch Changes

- Updated dependencies
  - @effect-app/vue@2.60.5

## 0.20.4

### Patch Changes

- Updated dependencies
  - @effect-app/vue@2.60.4

## 0.20.3

### Patch Changes

- Updated dependencies [6a7e256]
  - @effect-app/vue@2.60.3

## 0.20.2

### Patch Changes

- Updated dependencies [fcdc19f]
  - @effect-app/vue@2.60.2

## 0.20.1

### Patch Changes

- Updated dependencies [515992c]
  - @effect-app/vue@2.60.1

## 0.20.0

### Minor Changes

- 0abdde2: Updates Tanstack Form that passes from peer dependency to standard dependency

## 0.19.20

### Patch Changes

- Updated dependencies [83207fc]
  - @effect-app/vue@2.60.0

## 0.19.19

### Patch Changes

- Updated dependencies [48e4c52]
  - @effect-app/vue@2.59.8

## 0.19.18

### Patch Changes

- Updated dependencies [f443974]
  - @effect-app/vue@2.59.7

## 0.19.17

### Patch Changes

- Updated dependencies [310747d]
  - @effect-app/vue@2.59.6

## 0.19.16

### Patch Changes

- Updated dependencies [5951e0a]
  - @effect-app/vue@2.59.5

## 0.19.15

### Patch Changes

- f35da3c: porting more to eslint shared config package
  - effect-app@3.3.6
  - @effect-app/vue@2.59.4

## 0.19.14

### Patch Changes

- Updated dependencies [75327b5]
  - @effect-app/vue@2.59.4

## 0.19.13

### Patch Changes

- Updated dependencies [9038ca5]
  - @effect-app/vue@2.59.3

## 0.19.12

### Patch Changes

- 8096576: new eslint shared config package
- 341fbfc: fixes OmegaArray default-items type
- Updated dependencies [8096576]
  - effect-app@3.3.6
  - @effect-app/vue@2.59.2

## 0.19.11

### Patch Changes

- Updated dependencies [d731abf]
  - @effect-app/vue@2.59.1

## 0.19.10

### Patch Changes

- Updated dependencies [52f9ef9]
  - @effect-app/vue@2.59.0

## 0.19.9

### Patch Changes

- Updated dependencies [47e83ca]
  - effect-app@3.3.5
  - @effect-app/vue@2.58.2

## 0.19.8

### Patch Changes

- Updated dependencies
  - @effect-app/vue@2.58.1

## 0.19.7

### Patch Changes

- Updated dependencies [338ba96]
  - @effect-app/vue@2.58.0

## 0.19.6

### Patch Changes

- Updated dependencies [4462bb1]
  - @effect-app/vue@2.57.0

## 0.19.5

### Patch Changes

- Updated dependencies
  - @effect-app/vue@2.56.4

## 0.19.4

### Patch Changes

- Updated dependencies [5b383d9]
  - @effect-app/vue@2.56.3

## 0.19.3

### Patch Changes

- Updated dependencies [8b2fe5f]
  - @effect-app/vue@2.56.2

## 0.19.2

### Patch Changes

- Updated dependencies [adbb1fa]
  - @effect-app/vue@2.56.1

## 0.19.1

### Patch Changes

- 86af237: fix local meta override
- Updated dependencies [ebab424]
- Updated dependencies [3a6c0cb]
- Updated dependencies [1ed35c9]
  - @effect-app/vue@2.56.0

## 0.19.0

### Minor Changes

- c9f9f29: uniform onSubmit function signatures to include formApi and meta in OmegaForm components

## 0.18.21

### Patch Changes

- 2558a37: fix types to avoid @submit clash in examples and restores form.clear signature

## 0.18.20

### Patch Changes

- Updated dependencies [042746b]
  - @effect-app/vue@2.55.10

## 0.18.19

### Patch Changes

- fix typo

## 0.18.18

### Patch Changes

- fix circle

## 0.18.17

### Patch Changes

- 70d1eb2: play with exp
- cf3ebe0: update packages
- Updated dependencies [cf3ebe0]
  - @effect-app/vue@2.55.9

## 0.18.16

### Patch Changes

- 5e4a12b: fix
- Updated dependencies [5e4a12b]
  - @effect-app/vue@2.55.8

## 0.18.15

### Patch Changes

- dfa8bbf: experiment

## 0.18.14

### Patch Changes

- Updated dependencies [716909c]
  - @effect-app/vue@2.55.7

## 0.18.13

### Patch Changes

- 18546b5: compose test
- Updated dependencies [18546b5]
  - @effect-app/vue@2.55.6

## 0.18.12

### Patch Changes

- 419f7b7: untype TSubmitMeta

## 0.18.11

### Patch Changes

- Updated dependencies [f9aee77]
  - effect-app@3.3.4
  - @effect-app/vue@2.55.5

## 0.18.10

### Patch Changes

- f6a3328: export base eslint files so that we import them in projects
- Updated dependencies [f6a3328]
  - effect-app@3.3.3
  - @effect-app/vue@2.55.4

## 0.18.9

### Patch Changes

- f5da9d0: update packages
- Updated dependencies [f5da9d0]
  - effect-app@3.3.2
  - @effect-app/vue@2.55.3

## 0.18.8

### Patch Changes

- Updated dependencies [d670d5a]
  - effect-app@3.3.1
  - @effect-app/vue@2.55.2

## 0.18.7

### Patch Changes

- Updated dependencies [1dae3ab]
  - @effect-app/vue@2.55.1

## 0.18.6

### Patch Changes

- ead8b04: fix: override onSubmit

## 0.18.5

### Patch Changes

- one more try

## 0.18.4

### Patch Changes

- 81008c1: fix overload selection

## 0.18.3

### Patch Changes

- 14b9578: fix: onSubmit type

## 0.18.2

### Patch Changes

- Updated dependencies [5330e82]
  - @effect-app/vue@2.55.0

## 0.18.1

### Patch Changes

- a9dd3a8: fix: unwrapping RuntimeFiber should happen inside useOmegaForm instead.

## 0.18.0

### Minor Changes

- d50dfe6: add support for RuntimeFiber, fix should return the Promise for eventOnSubmit.

### Patch Changes

- Updated dependencies [d50dfe6]
  - effect-app@3.3.0
  - @effect-app/vue@2.54.5

## 0.17.0

### Minor Changes

- f4ac84e: Adds @submit event handler and external loading to OmegaForm

## 0.16.0

### Minor Changes

- feat: add @submit/:is-loading support as alternative to :on-submit to OmegaForm

## 0.15.29

### Patch Changes

- Updated dependencies [a73193a]
  - @effect-app/vue@2.54.4

## 0.15.28

### Patch Changes

- Updated dependencies
  - @effect-app/vue@2.54.3

## 0.15.27

### Patch Changes

- Updated dependencies [667a106]
  - @effect-app/vue@2.54.2

## 0.15.26

### Patch Changes

- Updated dependencies [52cd239]
  - @effect-app/vue@2.54.1

## 0.15.25

### Patch Changes

- Updated dependencies [60e4105]
  - @effect-app/vue@2.54.0

## 0.15.24

### Patch Changes

- 8cb893c: dprint rules the world
- Updated dependencies [8cb893c]
  - effect-app@3.2.4
  - @effect-app/vue@2.53.4

## 0.15.23

### Patch Changes

- Updated dependencies [714a4e8]
  - @effect-app/vue@2.53.3

## 0.15.22

### Patch Changes

- Updated dependencies [503f333]
  - @effect-app/vue@2.53.2

## 0.15.21

### Patch Changes

- Updated dependencies [b74ec82]
  - @effect-app/vue@2.53.1

## 0.15.20

### Patch Changes

- Updated dependencies [0bacecb]
  - @effect-app/vue@2.53.0

## 0.15.19

### Patch Changes

- Updated dependencies [58a2740]
  - @effect-app/vue@2.52.9

## 0.15.18

### Patch Changes

- Updated dependencies [24554d1]
  - @effect-app/vue@2.52.8

## 0.15.17

### Patch Changes

- Updated dependencies [ae9e363]
  - @effect-app/vue@2.52.7

## 0.15.16

### Patch Changes

- Updated dependencies [9d16aa4]
  - @effect-app/vue@2.52.6

## 0.15.15

### Patch Changes

- Updated dependencies [02a2cd3]
  - @effect-app/vue@2.52.5

## 0.15.14

### Patch Changes

- Updated dependencies [a02c7db]
  - @effect-app/vue@2.52.4

## 0.15.13

### Patch Changes

- Updated dependencies [85c7b34]
  - @effect-app/vue@2.52.3

## 0.15.12

### Patch Changes

- Updated dependencies [ff81b46]
  - @effect-app/vue@2.52.2

## 0.15.11

### Patch Changes

- Updated dependencies [5157716]
  - @effect-app/vue@2.52.1

## 0.15.10

### Patch Changes

- Updated dependencies [6f64811]
  - @effect-app/vue@2.52.0

## 0.15.9

### Patch Changes

- Updated dependencies
  - @effect-app/vue@2.51.18

## 0.15.8

### Patch Changes

- Updated dependencies [f101ef0]
  - effect-app@3.2.3
  - @effect-app/vue@2.51.17

## 0.15.7

### Patch Changes

- Updated dependencies [33f100d]
  - effect-app@3.2.2
  - @effect-app/vue@2.51.16

## 0.15.6

### Patch Changes

- Updated dependencies [c12a49b]
  - effect-app@3.2.1
  - @effect-app/vue@2.51.15

## 0.15.5

### Patch Changes

- ee39434: Improves array slots

## 0.15.4

### Patch Changes

- 502171f: Fixes nested nullable arrays

## 0.15.3

### Patch Changes

- 4cb7cfc: bump

## 0.15.2

### Patch Changes

- 1449b91: Adds field to OmegaArray default slots and adds an example for remove
- 19de635: bump

## 0.15.1

### Patch Changes

- Updated dependencies [bd12e89]
  - effect-app@3.2.0
  - @effect-app/vue@2.51.14

## 0.15.0

### Minor Changes

- d00f8c6: Adds support for nullable arrays

## 0.14.6

### Patch Changes

- 4ea71ee: fixes irrelevant meta keys and improves error handling

## 0.14.5

### Patch Changes

- f68e71a: fix typo

## 0.14.4

### Patch Changes

- 6ff9bbc: Adds support to nested arrays

## 0.14.3

### Patch Changes

- bump
- Updated dependencies
  - @effect-app/vue@2.51.13

## 0.14.2

### Patch Changes

- 82f84b5: Fixes Vue unable to find component

## 0.14.1

### Patch Changes

- e107efe: Fixes OmegaArray state cache not updating due to Vue cuncurrency

## 0.14.0

### Minor Changes

- 663b8ee: Removes items from omega-array and move to a default-items prop
- 5235122: Improves typing

## 0.13.5

### Patch Changes

- Updated dependencies [1e4de39]
- Updated dependencies [41352d8]
  - effect-app@3.1.0
  - @effect-app/vue@2.51.12

## 0.13.4

### Patch Changes

- c996758: confusing af

## 0.13.3

### Patch Changes

- 1761ffb: Fixes wrong type extend for OmegaArray

## 0.13.2

### Patch Changes

- Updated dependencies [ce91007]
  - effect-app@3.0.10
  - @effect-app/vue@2.51.11

## 0.13.1

### Patch Changes

- 8fc1b2a: fix form input type should narrow to the type of the field, not all fields.

## 0.13.0

### Minor Changes

- d7c3a71: improve input types

### Patch Changes

- d7c3a71: fix slot issue

## 0.12.22

### Patch Changes

- 02df024: From is To and To is From, but where is To From?

## 0.12.21

### Patch Changes

- Updated dependencies [46f614a]
  - @effect-app/vue@2.51.10

## 0.12.20

### Patch Changes

- fba6690: Fixes type inference with the new tanstack query types

## 0.12.19

### Patch Changes

- Updated dependencies [ea6380f]
  - effect-app@3.0.9
  - @effect-app/vue@2.51.9

## 0.12.18

### Patch Changes

- Updated dependencies [3543bfb]
  - effect-app@3.0.8
  - @effect-app/vue@2.51.8

## 0.12.17

### Patch Changes

- Updated dependencies [4643ee7]
  - @effect-app/vue@2.51.7

## 0.12.16

### Patch Changes

- ac58cfb: chore update
- Updated dependencies [ac58cfb]
- Updated dependencies [48efb4d]
  - @effect-app/vue@2.51.6

## 0.12.15

### Patch Changes

- Updated dependencies [d42afe6]
  - effect-app@3.0.7
  - @effect-app/vue@2.51.5

## 0.12.14

### Patch Changes

- Updated dependencies [868eab6]
  - effect-app@3.0.6
  - @effect-app/vue@2.51.4

## 0.12.13

### Patch Changes

- Updated dependencies [182ca78]
  - effect-app@3.0.5
  - @effect-app/vue@2.51.3

## 0.12.12

### Patch Changes

- Updated dependencies [bc68d9f]
  - effect-app@3.0.4
  - @effect-app/vue@2.51.2

## 0.12.11

### Patch Changes

- Updated dependencies
  - @effect-app/vue@2.51.1

## 0.12.10

### Patch Changes

- Updated dependencies [c31423a]
- Updated dependencies [715dd12]
  - effect-app@3.0.3
  - @effect-app/vue@2.50.7

## 0.12.9

### Patch Changes

- Updated dependencies [4995794]
  - @effect-app/vue@2.50.6

## 0.12.8

### Patch Changes

- Updated dependencies [88bb989]
  - effect-app@3.0.2
  - @effect-app/vue@2.50.5

## 0.12.7

### Patch Changes

- Updated dependencies [74c28d1]
  - effect-app@3.0.1
  - @effect-app/vue@2.50.4

## 0.12.6

### Patch Changes

- Updated dependencies [3e4c45d]
  - effect-app@3.0.0
  - @effect-app/vue@2.50.3

## 0.12.5

### Patch Changes

- Updated dependencies [db2b575]
  - effect-app@2.56.0
  - @effect-app/vue@2.50.2

## 0.12.4

### Patch Changes

- Updated dependencies [37eb29a]
  - effect-app@2.55.0
  - @effect-app/vue@2.50.1

## 0.12.3

### Patch Changes

- Updated dependencies
  - @effect-app/vue@2.50.0

## 0.12.2

### Patch Changes

- Updated dependencies [dd30471]
  - effect-app@2.54.3
  - @effect-app/vue@2.49.1

## 0.12.1

### Patch Changes

- Updated dependencies [1960261]
  - @effect-app/vue@2.49.0

## 0.12.0

### Minor Changes

- f88f046: sentry 10

### Patch Changes

- Updated dependencies [f88f046]
  - @effect-app/vue@2.48.0

## 0.11.2

### Patch Changes

- Updated dependencies [79ffd88]
  - effect-app@2.54.2
  - @effect-app/vue@2.47.2

## 0.11.1

### Patch Changes

- Updated dependencies [9f90266]
  - effect-app@2.54.1
  - @effect-app/vue@2.47.1

## 0.11.0

### Minor Changes

- 0f2b2cf: update packages

### Patch Changes

- Updated dependencies [0f2b2cf]
  - effect-app@2.54.0
  - @effect-app/vue@2.47.0

## 0.10.8

### Patch Changes

- Updated dependencies [fa2c8d0]
  - effect-app@2.53.1
  - @effect-app/vue@2.46.8

## 0.10.7

### Patch Changes

- Updated dependencies [5c51597]
  - effect-app@2.53.0
  - @effect-app/vue@2.46.7

## 0.10.6

### Patch Changes

- Updated dependencies [244f84d]
  - effect-app@2.52.1
  - @effect-app/vue@2.46.6

## 0.10.5

### Patch Changes

- Updated dependencies [99cf15f]
  - effect-app@2.52.0
  - @effect-app/vue@2.46.5

## 0.10.4

### Patch Changes

- Updated dependencies [54dd59a]
  - effect-app@2.51.0
  - @effect-app/vue@2.46.4

## 0.10.3

### Patch Changes

- Updated dependencies [bb142a1]
  - @effect-app/vue@2.46.3

## 0.10.2

### Patch Changes

- Updated dependencies [0d33085]
  - effect-app@2.50.2
  - @effect-app/vue@2.46.2

## 0.10.1

### Patch Changes

- build fix
- Updated dependencies
  - effect-app@2.50.1
  - @effect-app/vue@2.46.1

## 0.10.0

### Minor Changes

- 0a82e7f: update packages

### Patch Changes

- Updated dependencies [0a82e7f]
  - effect-app@2.50.0
  - @effect-app/vue@2.46.0

## 0.9.4

### Patch Changes

- Updated dependencies [a36ceed]
  - effect-app@2.49.0
  - @effect-app/vue@2.45.4

## 0.9.3

### Patch Changes

- Updated dependencies [8bb246b]
  - effect-app@2.48.0
  - @effect-app/vue@2.45.3

## 0.9.2

### Patch Changes

- Updated dependencies
  - effect-app@2.47.2
  - @effect-app/vue@2.45.2

## 0.9.1

### Patch Changes

- Updated dependencies
  - effect-app@2.47.1
  - @effect-app/vue@2.45.1

## 0.9.0

### Minor Changes

- d29cb1b: refactor: drop optional identifier for Schema classes.

### Patch Changes

- Updated dependencies [d29cb1b]
- Updated dependencies [4ae597d]
  - effect-app@2.47.0
  - @effect-app/vue@2.45.0

## 0.8.13

### Patch Changes

- Updated dependencies [b095bb5]
  - effect-app@2.46.1
  - @effect-app/vue@2.44.2

## 0.8.12

### Patch Changes

- Updated dependencies [ba4ad65]
  - effect-app@2.46.0
  - @effect-app/vue@2.44.1

## 0.8.11

### Patch Changes

- Updated dependencies [2c217ce]
  - effect-app@2.45.0
  - @effect-app/vue@2.44.0

## 0.8.10

### Patch Changes

- Updated dependencies [55da9e7]
  - effect-app@2.44.0
  - @effect-app/vue@2.43.4

## 0.8.9

### Patch Changes

- Updated dependencies [b771967]
  - effect-app@2.43.3
  - @effect-app/vue@2.43.3

## 0.8.8

### Patch Changes

- Updated dependencies [aec6960]
  - effect-app@2.43.2
  - @effect-app/vue@2.43.2

## 0.8.7

### Patch Changes

- Updated dependencies [a2e1e1e]
  - effect-app@2.43.1
  - @effect-app/vue@2.43.1

## 0.8.6

### Patch Changes

- Updated dependencies [eac9c67]
  - effect-app@2.43.0
  - @effect-app/vue@2.43.0

## 0.8.5

### Patch Changes

- Updated dependencies [49d93a5]
  - effect-app@2.42.1
  - @effect-app/vue@2.42.2

## 0.8.4

### Patch Changes

- Updated dependencies [ba96171]
  - effect-app@2.42.0
  - @effect-app/vue@2.42.1

## 0.8.3

### Patch Changes

- Updated dependencies [b1d4af4]
  - effect-app@2.41.0
  - @effect-app/vue@2.42.0

## 0.8.2

### Patch Changes

- 94a43dd: Adds support to union with nested struct
- cf61b34: Adds showErrorsOnBlur
- 37bfc38: Fixes vuetify nullable number

## 0.8.1

### Patch Changes

- 380ed56: fixes wrong use of watched proxy in setValue for empty input in OmegaForm

## 0.8.0

### Minor Changes

- 08d0c44: Adds vuetify slider to type range

## 0.7.7

### Patch Changes

- a2846db: Fixes false positive setValue with falsy value like 0 as input value

## 0.7.6

### Patch Changes

- b4e7a51: removes watcher on default items of OmegaArray

## 0.7.5

### Patch Changes

- 57afead: fixes vue inference

## 0.7.4

### Patch Changes

- 26ba725: Fix type mismatch

## 0.7.3

### Patch Changes

- 127c9d0: Adds items prop to OmegaArray and fixes plain items management

## 0.7.2

### Patch Changes

- ec9d31e: Fix build

## 0.7.1

### Patch Changes

- 24f7a8f: Shout down vue warn for missing provider, 'cause is managed

## 0.7.0

### Minor Changes

- f5968af: Adds array fields in Omega Form

## 0.6.3

### Patch Changes

- 587e832: Fixes checkbox standard behaviour and add switch type

## 0.6.2

### Patch Changes

- a1e4b5b: Exports OmegaFormReturn type

## 0.6.1

### Patch Changes

- bd46585: remove legacy broken stuff

## 0.6.0

### Minor Changes

- 369170e: Adds the auto generation feature. Now you can autogenerate inputs from a schema, with mapping and sorting options

## 0.5.0

### Minor Changes

- 030de1b: - You can now combine `useForm` attributes with `OmegaForm` element props to flexibly configure your form’s behavior.
  - The standard Vuetify clear function has been standardized to adhere to the schema defined at form creation.
  - Minor fixes and improvements to TypeScript typings.

### Patch Changes

- 54c3b1e: fixes default vuetify error list styling

## 0.4.6

### Patch Changes

- Updated dependencies [fd4985d]
  - @effect-app/vue@2.41.2

## 0.4.5

### Patch Changes

- Updated dependencies [0230385]
  - effect-app@2.40.1
  - @effect-app/vue@2.41.1

## 0.4.4

### Patch Changes

- 3677a8e: Fix: correctly type slots inside form.Input component

## 0.4.3

### Patch Changes

- Updated dependencies [8cb33d5]
  - effect-app@2.40.0
  - @effect-app/vue@2.41.0

## 0.4.2

### Patch Changes

- 3797aa0: add class prop for custom styling

## 0.4.1

### Patch Changes

- 3d63b4d: fixes wrong ts implementation

## 0.4.0

### Minor Changes

- 3da34a1: - Rewrite external api to integrate `form.Input` as possible way to use `OmegaInput` and document the changes

  **BREAKING CHANGE (v0.4.0):** Users upgrading from v0.3.x need to adjust their `OmegaForm` templates.

  The `#default` slot has been replaced:

  - If you **do not** pass an external `form` prop to `OmegaForm`, rename the `#default` slot to `#internalForm`.
  - If you **do** pass an external `form` prop to `OmegaForm`, rename the `#default` slot to `#externalForm`.

  Additionally, when using the `#externalForm` slot (passing an external `form` prop):

  - **Do not** use the `form` instance provided by the slot template variables.
  - Use your **externally created/passed** `form` instance directly within the template.

  **Example Diff:**

  _Before (v0.3.x):_

  ```vue
  <template>
    <!-- Case 1: No external form prop -->
    <OmegaForm :schema="schema">
      <template #default="{ form }">
        <!-- Use form -->
      </template>
    </OmegaForm>

    <!-- Case 2: External form prop -->
    <OmegaForm :schema="schema" :form="myForm">
      <template #default="{ form }">
        <!-- Use form (implicitly myForm) -->
      </template>
    </OmegaForm>
  </template>
  ```

  _After (v0.4.0):_

  ```vue
  <template>
    <!-- Case 1: No external form prop -->
    <OmegaForm :schema="schema">
      <template #internalForm="{ form }">
        <!-- Use form -->
      </template>
    </OmegaForm>

    <!-- Case 2: External form prop -->
    <OmegaForm :schema="schema" :form="myForm">
      <!-- You can also remove the template if you don't use :subscribe prop -->
      <template #externalForm>
        <!-- Use myForm directly -->
      </template>
    </OmegaForm>
  </template>
  <script setup>
  // Assuming myForm is defined here for Case 2
  </script>
  ```

## 0.3.3

### Patch Changes

- df2e948: Fixes meta.required wrong inheritance and adds at least storybook story, waiting for unit tests

## 0.3.2

### Patch Changes

- e7c3aff: deep merge default values which comes from persistency wrt tanstack def values

## 0.3.1

### Patch Changes

- c8e5220: update OmegaForm persistency configuration to use policies array and add query params option

## 0.3.0

### Minor Changes

- 6f33b83: Enhance OmegaForm functionality with persistency support and improved input handling. Added clear and reset methods to the form API, updated internal input state management, and refined form stories for better demonstration of features.

## 0.2.8

### Patch Changes

- 7fcd006: feat: add showErrorOn props in OmegaForm Wrapper components, to manage when to show the errors

## 0.2.7

### Patch Changes

- f7909fc: Explicitly pass down model-value

## 0.2.6

### Patch Changes

- 34abab7: Changes spread order in OmegaFormVuetify

## 0.2.5

### Patch Changes

- f6043f4: manually pass clear function

## 0.2.4

### Patch Changes

- b9efc9f: Moves from custom ui to standard vuetify ui for clearable selects
- 587a06a: Fixes model value reference inside vuetify components

## 0.2.3

### Patch Changes

- Updated dependencies [d3b05cb]
- Updated dependencies [4627c7b]
- Updated dependencies [1e1f32b]
  - effect-app@2.39.1
  - @effect-app/vue@2.40.1

## 0.2.2

### Patch Changes

- Updated dependencies [bdc9d5c]
  - effect-app@2.39.0
  - @effect-app/vue@2.40.0

## 0.2.1

### Patch Changes

- d01c3e9: Manages focus in OmegaInput

## 0.2.0

### Minor Changes

- 7ac3d9d: Adds checkbox default to OmegaForm

## 0.1.3

### Patch Changes

- 21b0696: Fix: OmegaInput Attributes spreading

## 0.1.2

### Patch Changes

- Updated dependencies [8b7fdbe]
  - effect-app@2.38.5
  - @effect-app/vue@2.39.9

## 0.1.1

### Patch Changes

- b7cfa49: Fixes default styling for reset in select and autocomplete

## 0.1.0

### Minor Changes

- 98d5344: Enhance OmegaForm components with new input types and improved structure
  - Added support to CSS inside JS bundle both for modules than for custom elements
  - OmegaFormInput now fully support children as input, so vuetify it's only a default for environments that globally import that library
  - Updated OmegaInput.vue to support autocomplete and autocompletemultiple types.
  - Refactored OmegaInternalInput.vue to streamline input handling and improve slot usage.
  - Modified OmegaErrors.vue to utilize slots for better flexibility in error display.
  - Added new types to OmegaFormStuff.ts for enhanced type safety.
  - Adjusted Vite configuration to support custom elements in Vue components.

## 0.0.9

### Patch Changes

- Updated dependencies
  - effect-app@2.38.4
  - @effect-app/vue@2.39.8

## 0.0.8

### Patch Changes

- Updated dependencies
  - effect-app@2.38.3
  - @effect-app/vue@2.39.7

## 0.0.7

### Patch Changes

- Updated dependencies [c0ed28a]
- Updated dependencies [0fcab38]
  - effect-app@2.38.2
  - @effect-app/vue@2.39.6

## 0.0.6

### Patch Changes

- Updated dependencies [cd15a8e]
  - effect-app@2.38.1
  - @effect-app/vue@2.39.5

## 0.0.5

### Patch Changes

- Updated dependencies [81479bf]
  - effect-app@2.38.0
  - @effect-app/vue@2.39.4

## 0.0.4

### Patch Changes

- 6e7dc86: add support for textarea and pass attrs to input.

## 0.0.3

### Patch Changes

- Updated dependencies [7bedb13]
  - effect-app@2.37.1
  - @effect-app/vue@2.39.3

## 0.0.2

### Patch Changes

- ce0bfca: fix style

## 0.0.1

### Patch Changes

- c3a730c: initial vue-components
