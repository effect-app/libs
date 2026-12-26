# @effect-app/vue

## 4.2.2

### Patch Changes

- Updated dependencies [3bed648]
  - effect-app@4.2.2

## 4.2.1

### Patch Changes

- 780ba25: Bundlers now drop what is unused: built modules mark the calls in their initializers as pure, `@effect-app/vue-components` declares its side effects, and the two command line programs declare theirs.
- Updated dependencies [780ba25]
  - effect-app@4.2.1

## 4.2.0

### Patch Changes

- Updated dependencies [17ec58d]
- Updated dependencies [85fc987]
  - effect-app@4.2.0

## 4.1.2

### Patch Changes

- 41d7f91: - `effect-app/runtime`: allow passing `{ memoMap }` to `makeAppRuntime`, `initializeSync`, and `initializeAsync` so apps can share `Atom.runtime`'s `Layer.MemoMap` (`defaultRegistry.get(Atom.runtime.memoMap)`) and avoid building duplicate contexts or `Reactivity` instances.
  - `@effect-app/vue`: resolve `AtomRegistry.AtomRegistry` from Effect context in `invalidateSoft` and `invalidateAndAwait` (falling back to `defaultRegistry` when absent), and forward an optional `AtomRegistry` from `makeClient`'s base runtime context.
- Updated dependencies [41d7f91]
  - effect-app@4.1.2

## 4.1.1

### Patch Changes

- 64ffded: Upgrade `effect` and `@effect/*` packages to `4.1.5`.
- f6b8a12: Place `observeQueryAtom` at the outer edge of `withQueryOptions` so unmounting a query decrements observer count on the first teardown tick instead of cascading through `Atom.swr` and `recoverStuckWaitingOnMount` macrotasks.
- Updated dependencies [64ffded]
  - effect-app@4.1.1

## 4.1.0

### Patch Changes

- Updated dependencies [b1668a6]
  - effect-app@4.1.0

## 4.0.6

### Patch Changes

- 2debb81: Stop buffering live-query writes forever when a live fetch is interrupted while waiting for the invalidation source to be ready.
- b2e7d58: Harden live-query invalidation:

  - a pending readiness wait follows a reconfigured source (including the same source, or one configured from `ready()`), ignores stale rejections, and stops when the fetch is interrupted
  - writes are buffered per query while that query discovers its dependencies, so one slow fetch no longer blocks every live query
  - live and invalidation-mode registrations last for the observer's lifetime, so publishing a result no longer cancels a delayed invalidation
  - source resets and source switches invalidate queries that are still discovering, and newly observed live queries catch up on writes missed while unsubscribed
  - failed fetches record their dependencies, projected query families keep separate dependency metadata, and keys whose hashes collide stay distinct
  - re-entrant subscription during `subscribe` no longer leaks a subscription, and a stricter observer brings a pending delayed invalidation forward

  `acquireLiveQueryFetch` now returns a `LiveQueryFetch` handle to pass to `awaitLiveQueryFetch` and `releaseLiveQueryFetch`. `beginLiveQueryFetch`/`endLiveQueryFetch` remain as deprecated wrappers.

- 555d9e2: Keep live queries subscribed across successive repository writes: dispatch each write/reset to a snapshot of current registrations, skipping ones removed or replaced mid-dispatch. Live queries now also honor `invalidation: "soft"`.
  - effect-app@4.0.6

## 4.0.5

### Patch Changes

- Updated dependencies [385600d]
  - effect-app@4.0.5

## 4.0.4

### Patch Changes

- bf6a79e: Update Effect dependencies to 4.0.6.
- Updated dependencies [bf6a79e]
- Updated dependencies [bf6a79e]
  - effect-app@4.0.4

## 4.0.3

### Patch Changes

- Updated dependencies [6317235]
  - effect-app@4.0.3

## 4.0.2

### Patch Changes

- 76911ed: Add `suspendWaiting` so a command can park on a dialog without the spinner or the waiting toast. The button stays disabled. Both come back when the effect finishes and the rest of the command runs.
- Updated dependencies [76911ed]
- Updated dependencies [7a99d1b]
  - effect-app@4.0.2

## 4.0.1

### Patch Changes

- 222e619: Remove effect-app helpers that Effect already provides, and add `migrateEffectAppSource` to rewrite call sites.

  Deleted aliases and wrappers now live in Effect: `String.capitalize` / `uncapitalize`, `Struct.keys`, `Record.values`, `absurd`, `Tuple.make`, `Option.isSome`, `Option.liftPredicate` for non-empty arrays, `Array.chunksOf`, `Chunk.findFirst` / `findLast` / `partition` / `containsWith`, `Array.dedupeWith`, `Effect.annotateLogsScoped`, `Deferred.await`, `Effect.fromOption`, `Result.fromOption`, and `DateTime.add` / `subtract`. `Schema.DateValid` was an alias of `Schema.Date`. The date-fns calendar wrappers and the `date-fns` dependency are gone.

  `effect-app/migration/nativeEffect` exports the replacement table and `migrateEffectAppSource(source)`, which rewrites those imports in one file. `dropUndefined` and `fromBool` stay, along with `groupByT` (any key, entry list), `randomElement`, `findFirstMap`, and the schema constructors that add construction defaults.

  `effect-app/DateTime` adds `makeZonedLocal` and `pipeZonedLocal`. `makeZonedLocal` attaches the process timezone to a `Date` without moving the instant. `pipeZonedLocal` runs the functions passed to it and returns that instant with `DateTime.toDateUtc`. `DateAdd*` and `DateSub*` migrate to `pipeZonedLocal(date, DateTime.add({ days }))`, which keeps the local calendar.

  `Chunk.containsWith` calls the equivalence as `(needle, element)`. The old `elem` called it as `(element, needle)`, so only a symmetric equivalence is unchanged. `Record.values` expects one value type, so a mapped type whose value depends on its key should use `Object.values`.

- Updated dependencies [222e619]
  - effect-app@4.0.1

## 4.0.0

### Major Changes

- 52b0b01: Fix Schema->Codec
- 52b0b01: Effect v4 beta

### Minor Changes

- eddda2e: Invalidate only mounted queries (TanStack `refetchType: "active"`). Idle `gcTime` entries are marked stale and refetch on remount. `invalidateAndAwait` still waits for observed refetches to finish.
- 07dd7b9: Add stream mutation support throughout the Vue commander pipeline.

  - `asStreamResult` utility (mirrors `asResult`, accepts `Stream<A, E, R>` or a factory). Reactive ref updates with each emitted value (`waiting: true`) and finalises once the stream ends (`waiting: false`); errors surface as `AsyncResult.failure`.
  - `clientFor` now exposes `mutateStream` for stream-type requests as a factory `(options?) => [resultRef, execute] & { id, running?, progress? }`. Always invoke `()` (optionally with `{ progress }`) to obtain a fresh ref+execute pair — independent invocations don't share state. Helpers expose the same shape under `xxxStream`.
  - `Command.wrapStream(client.x)` and `Command.wrap(client.x)` build a CommanderWrap from a stream entry; the factory is called per command build.
  - `Command.fn(client.x.mutateStream)` and `Command.fn(client.x.mutateStream({ progress }))` accept a stream factory or already-called tuple-with-id; the resulting command exposes `running` (live `AsyncResult`) and `progress` (formatted loading info) only when the factory was called with a `progress: (result) => Progress | undefined` formatter, where `Progress = string | { text: string; percentage: number }`.
  - `CommandBase` adds `progress?: Progress` so the `CommandButton` component overrides the Vuetify `loader` slot with a `v-progress-circular` (using `model-value` for percentage when available, otherwise indeterminate) and the formatted text alongside.
  - New example `examples/streamMutation.ts` shows modelling a long-running export operation that streams `OperationProgress | ExportComplete` events.

- 6a3d364: Client entries are now plain objects; use `.fetch` to invoke the request.

  `client.Xxx` no longer is callable or an `Effect` itself. Call `client.Xxx.fetch(input)` (or `client.Xxx.fetch` for input-less requests) instead. `.mutate`, `.query`, `.suspense`, `.wrap`, and `.fn` are unchanged.

- 8ff0bf9: Add `Command.streamFn` — a stream-backed variant of `Command.fn`.

  The body generator (or plain function) returns a `Stream` instead of an `Effect`. The command's `waiting` state stays `true` while the stream is running and updates the reactive `result` ref for every emitted value.

  Three handler shapes are accepted:

  1. **Generator returning a Stream** (primary):
     ```ts
     Command.streamFn("exportData")(function* (arg, ctx) {
       const token = yield* getAuthToken;
       return Stream.fromEffect(startExport(token, arg.id)).pipe(
         Stream.flatMap((job) => pollProgress(job.id))
       );
     });
     ```
  2. Function returning a `Stream` directly.
  3. Function returning `Effect<Stream>` (unwrapped automatically).

- 2b4c324: Make the default mutation invalidation heuristic configurable.

  The built-in default is unchanged (collapse one namespace level: `Foo/Bar.x` invalidates `["$Foo"]`, `Foo/Bar/Baz.x` invalidates `["$Foo","$Bar"]`). Client projects can now override it globally:

  ```ts
  import { makeQueryKey, setDefaultGetQueryKey } from "@effect-app/vue";

  // invalidate the full namespace of the action (no parent collapse)
  setDefaultGetQueryKey((h) => {
    const key = makeQueryKey(h);
    const ns = key.filter((_) => _.startsWith("$"));
    if (!ns.length) throw new Error("empty query key for: " + h.id);
    return ns;
  });
  ```

  Call at app bootstrap. Pass `undefined` to restore the built-in default. Per-mutation overrides via the existing `queryInvalidation` option still take precedence.

- ba789a2: Move core service contracts and runtime-agnostic modules into `effect-app`, keep `infra` and `vue` focused on adapters, and drop the temporary `infra` compatibility re-export paths in favor of the new canonical imports.

  `@effect-app/infra` no longer re-exports moved core modules such as `./Model`, `./Emailer/service`, `./QueueMaker/service`, `./Store/service`, `./adapters/*`, or `./api/*` entrypoints.

- aeb17bc: Add `disableQueryInvalidation` flag to Command config for background saves.

  Set `disableQueryInvalidation: true` in a `Req.Command` config (3rd argument)
  to suppress all client-side query invalidation for that command — client
  `invalidatesQueries` callbacks, server-returned `metadata.invalidateQueries`,
  and repository-derived write-dependency matching are all skipped. Use for
  background saves (e.g. debounced auto-save) whose writes should not trigger
  query refetches.

  - `InvalidationConfig` gains `disableQueryInvalidation?: boolean`.
  - `RequestHandlerWithInput` gains `disableQueryInvalidation?: boolean`,
    propagated from `Request.config` by `ApiClientFactory.makeFor`.
  - `invalidateCache` early-returns `Effect.void` when the flag is set,
    applying to both regular and stream mutations.

- 8cb3de4: Add command invalidation helpers that preserve query-only resource types and pass mutation input and `Exit` results into invalidation callbacks. Update Vue `clientFor` to merge request-level invalidation config with call-site invalidation and require matching invalidation resources.
- 99c43c4: Add query-owned live invalidation with recorded dependency filtering, connect-before-fetch coordination, race buffering, and configurable client-side coalescing.
- 1e4c989: Add `mode: "optional"` overload for queries. When `mode: "optional"` is set, the `arg` must be a `WatchSource<Option<I>>`. The query is disabled (`enabled: false`) when the option is `None`, and enabled with the unwrapped value when `Some`.
- b3ed68a: Remove `legacy` from `makeClient` return and clean up `LegacyMutation`, `LegacyMutationImpl`, and related types.
- f16e766: Remove legacy `mutateToResult` stream mutation factory, `wrapStream` command builder, and standard command progress reporting (`running`/`progress` from the old stream factory path). Keep only the `mutate` path for use with `streamFn` combinators. Remove obsolete types (`StreamMutationWithExtensions`, `StreamCommandWithExtensions`, `StreamFnExtension`, `MutateStreamCallOptions`) and the internal `makeStreamMutation` function. Rename `mutate.wrapStream` shorthand to `mutate.wrap` to match the non-stream convention.
- 1f103b2: Replace `proxify` with explicit service accessor helpers: `accessFn`, `accessEffectFn`, `accessCn`, `accessEffectCn`.
- 0054611: Derive query invalidation from repository read/write dependencies and propagate dependency metadata through RPC clients.
- 28777c1: Add `select` option to `MutationOptionsBase` for a second cache invalidation after long-running operations.

  When `select` is provided, cache invalidation fires twice:

  1. Immediately when the mutation completes (existing behaviour).
  2. Again after the `select` effect finishes — useful for polling or waiting for a background job before refreshing data.

  ```ts
  useMutation(startExportCommand, {
    select: (result) => pollUntilDone(result.jobId),
  });
  ```

- 821468d: Add server-driven cache invalidation via RPC response headers.

  - `effect-app/rpc`: new `Invalidation` module with `InvalidationKey` / `InvalidationKeys` schemas, `Invalidates` annotation (for declaring static invalidation on Rpc definitions), `InvalidationSet` reference (request-scoped accumulator), and `makeInvalidationSet` helper.
  - `effect-app/middleware`: new `InvalidationMiddleware` RPC middleware tag; included in `DefaultGenericMiddlewares`.
  - `effect-app/client`: new `InvalidationKeys` module with `InvalidationKeysFromServer` reference and `makeInvalidationKeysService` helper; `apiClientFactory` now taps HTTP responses to read the `x-invalidate` header and forward keys to `InvalidationKeysFromServer`.
  - `@effect-app/infra`: new `InvalidationMiddlewareLive` RPC middleware implementation that owns the full lifecycle — creates a request-scoped `InvalidationSet` (backed by a `Ref`), pre-populates it from the `Invalidates` annotation, provides it to the handler, and after the handler completes registers an HTTP pre-response handler (via `appendPreResponseHandlerUnsafe`) to write the accumulated keys as an `x-invalidate` response header. No separate HTTP middleware is needed.
  - `@effect-app/vue`: `invalidateQueries` / `useMutation` now reads server-provided invalidation keys from `InvalidationKeysFromServer` after each mutation and applies them alongside the client-side invalidation.

- b9586f8: Refine `mutateStream` shape and progress reporting.

  - `mutateStream(options?)` now returns the `execute` callable directly, with `id`, `running?`, and `progress?` attached as properties. Tuple form `[ref, execute]` is gone — invoke the callable to run the stream, or pass it (or the factory) to `Command.fn` / `Command.wrap` / `Command.wrapStream`.
  - `progress` formatter return type widened from `string | undefined` to `Progress | undefined`, where `Progress = string | { text: string; percentage: number }`.
  - Stream failures now bubble through the execute effect's typed error channel `E` instead of being swallowed. The reactive `AsyncResult` ref still mirrors the failure for live progress UI.
  - `CommandBase.progress?: Progress` replaces `progressText?: string`. `CommandButton` overrides the Vuetify `loader` slot when `progress` is set, rendering a `v-progress-circular` (bound to `model-value` when a `percentage` is supplied, otherwise `indeterminate`) alongside the formatted text.
  - Factories and callables are branded with `_streamFactory` / `_streamCallable` so `Command.fn` / `Command.wrap` can disambiguate them from plain mutate functions.

- 828d264: Stream requests now support an optional `final` schema that models the final success type of the stream. When declared, `mutateStream`'s execute effect resolves with the last emitted value typed as `Final` instead of `void`.

  ```ts
  class MyStream extends SomethingStream<MyStream>()(
    "MyStream",
    { id: S.String },
    {
      success: S.Union([OperationProgress, ExportComplete]),
      final: ExportComplete, // execute now resolves with ExportComplete
    }
  ) {}
  ```

- 8ff0bf9: - `CommandButton`: add optional `:map-progress` prop to compute progress from `command.result` via a custom mapper function
  - `CommandBase`: add optional `result` field exposing reactive `AsyncResult` state
  - Export `Progress` type from `@effect-app/vue`
  - `streamFn`: pipe operators now receive the initial `Effect<Stream>` (or `Stream`) value unchanged; `Stream.unwrap` is deferred until after all combinators, enabling use of `withDefaultToast` and other Effect-level combinators
  - Add `makeStreamMutation2`: like `makeStreamMutation` but returns `Effect<Stream>` per invocation (with invalidation via `Stream.ensuring`), for use with `streamFn` combinators
  - Expose `streamFn` on `XClient.Y` stream handlers and on the `Command` object
  - Expose `mutateStream2` on `XClient.Y` stream handlers, with a `wrapStream` helper that calls `streamFn` with the handler and provided combinators
- 7fa3045: V1/V2/V3: stream and command requests carry invalidation metadata

  **V1** – stream final response includes metadata

  - `Invalidation.StreamResponseChunk` wraps each stream item as `{ _tag: "value", value }` and appends `{ _tag: "done", metadata }` at the end carrying all accumulated invalidation keys.

  **V2** – invalidation keys included in failures

  - `Invalidation.CommandFailureWithMetaData` and `Invalidation.StreamFailureChunk` carry keys accumulated up to the point of failure, so clients can invalidate queries even when a command or stream errors.
  - `InvalidationMiddlewareLive` wraps command failures; `routing.ts` wraps stream failures.
  - `apiClientFactory.ts` unwraps both on the client side, forwarding keys before re-failing with the original error.

  **V3** – mid-stream metadata chunks

  - `Invalidation.StreamResponseChunk` now also includes `{ _tag: "metadata", metadata }` for mid-stream invalidation.
  - After each emitted value, the server drains accumulated keys and emits a "metadata" chunk if any keys were collected since the last drain (bucket reset via `InvalidationSet.drain`).
  - `apiClientFactory.ts` processes "metadata" chunks the same as "done" chunks, forwarding keys to `InvalidationKeysFromServer` immediately.
  - `makeInvalidationKeysService` accepts an optional `onAdded` callback that fires after each key addition, enabling `mutate.ts` to trigger query invalidation mid-stream without waiting for the stream to complete.

- 3dc0d2a: Add streaming as a `stream: true` config option on `Query` / `Command` instead of a separate request type.

  `TaggedRequestFor` now exposes only `Query` and `Command` factories — the standalone `Stream` factory is removed. To produce a Stream of `success` values, pass `stream: true` in the request config. The request `type` field stays `"command" | "query"`; a new `stream: boolean` field carries the streaming flag (stripped from the stored handler config).

  ```ts
  // Query that streams results
  Req.Query<T>()("Tag", {}, { stream: true, success: ... })

  // Command that streams results
  Req.Command<T>()("Tag", {}, { stream: true, success: ... })
  ```

  Vue client mapping (per-handler properties mirror the non-stream API — `.query`, `.fn`, `.mutate`):

  - `query` + `stream: true` → exposes `.query` (read-only streaming, tracked Vue Query). Helper map key: `${name}Query`.
  - `command` + `stream: true` → exposes `.fn` and `.mutate` (mutating streaming).
  - Plain `query` / `command` unchanged.

  Server routing dispatches via the new `stream` flag (`makeStreamRpc` for streaming commands/queries, `makeCommandRpc` / `Rpc.make` otherwise).

  Also lifts the `Struct` / `TaggedStruct` and `Opaque` definitions in `effect-app/Schema` to use `S.Bottom` / `S.Opaque` directly, exposing `fields`, `mapFields`, and a `MakeIn` that allows `void` when all fields are optional. `TaggedRequestFor` request classes now use `Opaque(TaggedStruct(...))` instead of `TaggedClass`, and decoding/encoding services are derived from `success` / `error` rather than stored on the request.

  **Migration**: replace `Req.Stream` with `Req.Query` or `Req.Command` and add `stream: true` to the config — `Query` for read-only streams, `Command` for mutating streams.

- d4bf24a: Add `Command.withDefaultToastStream` — a stream-aware combinator for `streamFn` that properly handles the full stream lifecycle (waiting/success/failure toasts). Unlike `withDefaultToast`, it waits for the stream to drain before showing the success toast and correctly handles stream errors.

  Strongly type `CommandBase` with `RA`/`RE` type params for `result`, and update `CommandButton`'s `mapProgress` prop to be typed as `(result: AsyncResult<RA, RE>) => Progress | undefined`.

- 0d7d197: Add optional `groupId` and `requestId` to toast options.

  - `ToastOpts` / `ToastOptsInternal` now accept `groupId?: string` and `requestId?: string`; values pass through the toast wrapper unchanged.
  - `WithToast` / `withToast` accept `groupId` and auto-derive `requestId` once per invocation (current Effect span `traceId`, fallback `S.StringId.make()`); both are attached to every emitted toast (waiting/success/warning/error).
  - `Command.withDefaultToast` and `Command.withDefaultToastStream` set `groupId: cc.id` automatically; the stream variant also computes `requestId` once and threads it through progress, success, and failure toasts.

- fc98fb7: Add `streamQuery` support for stream-type Rpc handlers. When an Rpc is of type `"stream"`, the client now exposes a `.streamQuery` property (and `...StreamQuery` in helpers) that uses `streamedQuery` from `@tanstack/query-core` to accumulate chunks reactively as an `AsyncResult<A[], E>`.
- 4bbeb19: Add `wrapStream` support to `Command` with separate `result` and `running` props.

  **Key design:**

  - `result` is always the command's own execution outcome (from `asResult`)
  - `running` holds the stream's live `AsyncResult` ref for progress tracking

  **New behaviour:**

  - `CommanderImpl.wrapStream(mutation)` returns a callable like `wrap` — `wrapStream(mutation)()` gives `CommandOut`.
  - Accepts either `{ id, mutateStream: [...] }` or the augmented tuple directly (when `.id` is attached).
  - `Command.wrap` now accepts `{ mutateStream, id }` and the augmented tuple — both delegate to `wrapStream`.
  - `FnOptions.progress` — pass a `ComputedRef<AsyncResult>` to any `fn`-created command; surfaces as `running`.
  - `StreamMutationWithExtensions` now includes `.id` on the tuple.
  - Stream client entries expose `wrapStream` (callable), `fn`, and `mutateStream` (with `.id`).
  - Stream mutation helpers also carry `.fn` and `.id`.

  ```ts
  // Via client entry:
  const exportCmd = Command.wrapStream(client.myExport)();
  // exportCmd.result = own execution result; exportCmd.running = live stream AsyncResult

  // Via mutateStream tuple (id is attached):
  const exportCmd = Command.wrapStream(client.myExport.mutateStream)();

  // wrap also accepts the tuple:
  const exportCmd = Command.wrap(client.myExport.mutateStream)();

  // fn with external progress:
  const cmd = Command.fn({
    id: "myExport",
    progress: client.myExport.mutateStream[0],
  })(function* (arg) {
    yield* client.myExport.mutateStream[1](arg);
  });
  // cmd.running === the stream AsyncResult ref
  ```

### Patch Changes

- 439cbeb: Adopt module system from effect-smol: replace barrel imports with specific submodule imports (`import * as X from "effect-app/X"` / `import * as X from "effect/X"`).
- da83c1f: Align `InvalidationEntry` (vue) with `InvalidateQueryInstruction` (effect-app).

  `InvalidateQueryInstruction` is now parametrized over `Filters` / `Options`
  (defaulting to `Record<string, unknown>` so the core stays framework-agnostic).
  `@effect-app/vue` exposes `InvalidationEntry` as a narrowed alias substituting
  `@tanstack/vue-query`'s `InvalidateQueryFilters` and `InvalidateOptions`. Single
  source of truth for the union shape across both packages.

- 664e83d: Add Atom-native Vue query APIs, stream query pull atoms, and a TanStack-backed legacy query engine toggle.
- eceb3a3: align CauseException
- 08d092c: Update Atom query caches in memory and accumulate stream invalidations so live events do not cause repeated RPC refetches.
- a74a894: Fix atom-query suspense cleanup so per-observer wrappers unsubscribe on unmount while cached query atoms keep their idle TTL.
- 32f05c8: Remove unused dependency declarations from package manifests.
- 50ce7e6: Cleanup after tsgolint + oxlint-codegen-plugin migration:

  - Wire `@effect-app/eslint-codegen-model/oxlint` via `jsPlugins` object form (`{ name: "codegen", specifier: ... }`) so the `codegen/codegen` rule key resolves.
  - Drop `eslint-plugin-codegen` dep, patch, and `augmentedConfig` helper — codegen now runs through oxlint.
  - Break cyclic workspace dep between `eslint-codegen-model` and `eslint-shared-config`; remove dead `eslint.config.mjs` from `eslint-codegen-model`.
  - Switch `@effect-app/vue` to oxlint-only (no `.vue` files in `src`); drop its ESLint config and `eslint-shared-config` devDep.
  - Restore `@typescript-eslint` plugin and rules in shared `baseConfig` so inline `eslint-disable @typescript-eslint/...` directives resolve in `@effect-app/vue-components` (the only remaining ESLint consumer, for `.vue` files).
  - Add `globals.browser` to `vueConfig` so browser globals (`window`, `console`, `URL`, etc.) resolve.

- 6cfd83d: update effect to latest beta
- aa5ef5c: Improve `deepToRaw` to support any root input type, correctly unwrap refs/computed values, and preserve collection/date shapes (`Array`, `Map`, `Set`, `Date`) while deeply removing Vue reactivity wrappers.
- 08d30af: Fix Commander combinator type inference for void Arg and withDefaultToast callbacks

  - Use `ArgForCombinator` helper to properly resolve `void` args to `undefined` in combinator positions, enabling correct type inference for `withDefaultToast` and other curried combinators
  - Use explicit positional params in `withDefaultToast` options callbacks instead of rest spread, allowing users to omit trailing parameters

- 505bfa9: Add concurrent decode helper APIs and migrate decode callsites to use them.

  - Add `withDefaultParseOptions` and keep `DefaultParseOptions` centralized.
  - Export `decodeEffectConcurrently` and `decodeUnknownEffectConcurrently` from Schema and SchemaParser modules.
  - Update repository, queue, client, form, and CLI decode paths to use concurrent decode helpers.
  - Keep schema constructors free of hardcoded parse concurrency overrides.

- 52b0b01: Beta25
- 99a2e9b: Use warning toasts for expected commander failures, while keeping unexpected errors as error toasts.
- 8753c52: render
- d23e3f6: Delay the in-progress (waiting) toast by 1 second in `withToast` and `withDefaultToastStream`. Fast operations that produce a success/failure (or, for streams, a progress event or terminal state) within the delay window never show a waiting toast at all. Any subsequent waiting/progress/success/failure toast aborts the pending delayed toast so it never flashes after the terminal state.
- 10b55ff: update packages
- 4149577: fix queryresources
- 04fc985: Fixes error handling
- 1176240: Fix `client[Key].Input` resolving to `never` for stream request handlers. The extractor only matched `RequestHandlerWithInput`, so any `RequestStreamHandlerWithInput` entry fell through to the `never` branch. Added a parallel `RequestStreamHandlerWithInput` extract so stream Inputs surface the handler's input type.
- 0d4e0b8: Fix `isGeneratorFunction` using `isObject` instead of `isFunction`: generator functions have `typeof === "function"`, not `"object"`, so the check always returned `false`. This caused `Command.streamFn` generator-form handlers to silently pass a raw `Generator` object rather than an `Effect<Stream>`, meaning the mutation was never executed.
- d195003: Fix numeric field type detection in `getMetadataFromSchema` for Effect v4 JSON schema output. `S.Number` now emits `anyOf` instead of a top-level `type: "number"`, causing fields to fall back to `"text"`. Detection now recurses through `anyOf`/`oneOf`/`allOf` to find the underlying numeric type.
- 7519318: Fix interrupt repro tests to observe expected suspense interruption rejections.
- 1b38043: Fix lint: use typescript ~6.0.3 instead of native-preview for ESLint compatibility; keep tsgo for compilation
- 07a57b6: Limit `client.method.mutate` extensions to only expose the mutation call and `wrap`.
- 55c6572: update packages
- f88ea34: Move `makeQueryKey` into `effect-app/client` and update Vue source and tests to import it from the shared client module. Vue still re-exports `makeQueryKey` from `src/lib` for compatibility.
- dd239fa: fix atom invalidation
- 66fd718: Require `clientFor` invalidation resources when any command in the client configures them.
- c991be1: update packages
- 702d51c: also make runSync version available\
- fc41dcf: add trace id and span id to toasts
- 34f6a97: fix missing fn
- 4b95009: use Finite instead of Number
- 2e4c018: feat: add client projection
- c7fbd58: `handle`, `mutate`, and `request` are now always functions, never a raw Effect or Stream. For no-input handlers the first argument is omitted (`handle()`, `request()`, `mutate()`).
- 985176b: Align request handler input typing with the request's `make` signature. Handlers are now classified as no-input only when the request schema declares no payload fields; any payload (even fully-optional) yields a function handler whose input matches `make`'s first parameter. Adds `HandlerInput<I>` and threads it through `CommandFromRequest`.
- 50d7fc1: refactor(vue): remove 1s waiting toast delay in withDefaultToastStream
- dc465e3: update to latest effect beta
- f44800c: In-progress toasts (`withToast` waiting toast and `withDefaultToastStream` waiting/progress toasts) now persist indefinitely (`timeout: Infinity`) until replaced by the success/failure toast or dismissed. Previously they used the underlying toast adapter's default duration and could disappear before the operation finished.
- 8c645d5: update to latest effect
- 52b0b01: adapt isObject change
- b952f19: bye cruft
- a37aa38: Update to effect beta 43
- 28a0b29: expose Input
- c1e73de:
- d867272: the return of `Context`
- 1b57aa4: Add a `Commander` error-renderer registry via `Context.Reference` and apply registered guarded renderers before default error formatting.
- 0c42d67: move out Commander and friends from experimental
- 8f09f77: fix
- 50ce7e6: Replace typescript-eslint with oxlint-tsgolint for type-aware lint. Drop ESLint entirely from non-vue packages (cli, effect-app, infra) — they now use only `oxlint --type-aware`. Vue packages keep ESLint to run `@effect-app/no-await-effect` (no tsgolint equivalent) via `@typescript-eslint/parser` + `vue-eslint-parser`.
- d71d976: fix
- 2aa8e5e: `queryInvalidation` / `invalidatesQueries` accept shorthand entries (per-mutation, Command, client-level `QueryInvalidation<M>` maps, and server-side `Req.Command` `invalidatesQueries` callbacks).

  Each entry returned may now be:

  - a raw query key (`string[]`)
  - an RPC handler (`{ id, options? }`) — its query key is derived via `makeQueryKey`
  - the existing `{ filters, options }` raw tanstack-query invalidation

  ```ts
  queryInvalidation: (queryKey) => [queryKey, GetMe, PackListIndex];
  ```

  equivalent to:

  ```ts
  queryInvalidation: (queryKey) => [
    { filters: { queryKey } },
    { filters: { queryKey: makeQueryKey(GetMe) } },
    { filters: { queryKey: makeQueryKey(PackListIndex) } },
  ];
  ```

- ed1b8a9: `mutate.wrap` on stream handlers now works the same as on command/query handlers: it can be called without arguments or with only combinators, with the underlying stream handler pre-baked in.
- 52b0b01: Update Effect dependencies to 4.0.0-beta.31 across workspace packages.
- 11422f8: Update request helper typing and runtime invocation to rely on schema `.make` instead of class constructors, avoiding `new`-based assumptions for request schemas.
- eb28ea5: bogus
- 4bc4a27: Constrain `project` schema to require matching `Encoded` type with original success schema
- 0fe925d: Tag-aware `ProjectableFromDomain` for `projectComputed`: projection Encoded fields must exist on the matching domain tagged state (or be computed). Prevents Overview.List SchemaErrors when cancel states omit workflow lock fields like `activeRequest`.
- 40585ca: Keep tag-aware `ProjectableFromDomain` for `projectComputed` only; restore loose key-presence guard for `project()` so view DTOs with reshaped fields keep typechecking.
- a354345: Move release tsconfig flattening from publish to pack lifecycle so package configs are restored before registry upload/auth can fail.
- aeb17bc: Preserve Effect parent spans across query refetch and invalidation.
- 52b0b01: Update Effect dependencies to 4.0.0-beta.28 across workspace packages.
- 18fd1df: unify runPromise
- cec026d: update packages
- 4622a75: Recover interrupted queries and classify query-side suspense interrupts.

  - A query fetch that is interrupted (a subscriber lost interest, a refresh superseded it, or the component navigated) can be left `waiting = true` with no fiber running — effect-core hides the interrupt by removing the result-observer before interrupting, so it is never written back. `isStaleResult`/swr short-circuit on `waiting`, so that state is never revalidated and becomes **terminal** (a cold suspense read throws → blank page; a warm one serves stale forever). `recoverStuckWaitingOnMount` now treats a `waiting` result with `inFlight === 0` as not-yet-fetched and refetches it on mount. Interrupts are **not** auto-retried — recovery only fires for a genuine (re)mounting observer, and a live in-flight fetch (`inFlight > 0`) is joined, not superseded. Concurrent mounts share a single recovery fetch. Exposes `queryFetchStates` / `QueryFetchState`.

  - `useSuspenseQuery` / `useSuspenseQueryNew` now convert an interrupt-only failure that settles **while the component is still mounted** into a typed `SuspenseInterruptedError` (a `Data.TaggedError` carrying the original cause). Such an interrupt cannot be a navigation/unmount cancel — that path interrupts the suspense fiber itself and never yields a still-mounted `Failure` exit — so it is query-side (e.g. a server RPC interrupt `Exit` delivered over a 200). Error boundaries can render it ("the request was interrupted — reload?") instead of silencing it into a blank page, while continuing to silence genuine navigation interrupts. Adds `SuspenseInterruptedError` / `isSuspenseInterruptedError`.

- b2e438f: Remove Operations service and repo
- d16845e: Remove `TaggedRequest` from `makeRpcClient`, now only `TaggedRequestFor` is returned. Remove all legacy `meta.moduleName` support — `id` and `moduleName` are now required on `Req` type. Remove `makeRpcGroup` (use `makeRpcGroupFromRequestsAndModuleName` instead).
- ddd9505: Rename stream mutation helpers: `mutateStream` → `mutateToResult`, `mutateStream2` → `mutate`.
- 7bd8234: Use set-backed data dependencies and provide request-scoped dependency services through a shared root-checked helper.
- ad0ede6: Keep tag-aware `ProjectableGuard` on both `project()` and `projectComputed` (no loose key-only paper-over).

  Hardening:

  - single-literal tags allow dual same-tag domain variants (KeysOfUnion of matched members)
  - multi-tag / string tags still require keys on every matched member
  - optional projection/domain keys checked by key presence only (not optional-assignability)

  Call sites must project domain-owned fields per tagged state.

- ba61aad: raw dog
- 8ae8b53: input mess
- 37089ea: Consolidate multiple `invalidateQueries` calls into a single call per group using a `predicate`, reducing the number of TanStack Query invalidation calls in the common case from N to 1.
- 52b0b01: fix atom references
- 52b0b01: Update Effect dependencies to 4.0.0-beta.29 across workspace packages.
- dd73a4a: fix fn on stream semantics
- 0fa0e80: Allow query consumers to opt into non-blocking invalidation refetches.
- acfdc9e: Point development package exports at TypeScript sources while keeping published exports on compiled dist files.
- 9be71e1: fix: double guard
- a69da09: Publish from generated staging directories so release-only files are created outside the source package tree.
- 583393f: Default the stream `mutateStream` execute resolved value to the request's success type when no `final` schema is declared.

  Previously the type defaulted to `void`, but the runtime already resolves with the last emitted value. Types now match runtime behaviour: `execute` returns `Final` if a `final` schema is set, otherwise the success type.

- 61a3931: Flush stream mutation write-deps once when the first write arrives, then again on settlement. Long-running streams can refresh queries like GetActiveJob without invalidating list queries on every subsequent item write.
- fa3533e: Keep the previous suspense value across reactive-arg atom switches.

  A reactive arg re-points a resolved suspense query at a different family atom; the fresh atom starts `Initial` (no `previousSuccess` carried over), so the always-defined `data` computed found `undefined` and threw `Internal Error: suspense resolved without a latest value` during the next render flush. The always-defined ref now serves the last defined value across that transition (TanStack's keepPreviousData — Vue cannot re-suspend after mount); waiting/failure of the new fetch stays observable on the `result` ref. Applied to `.suspense()`, `.suspenseNew()` and `useAtomSuspense` via a shared `latestDefined` helper. It only throws when there has never been a value, which is unreachable once the suspense await resolved.

- b8b9080: update packages
- 57db551: Split `TaggedRequestFor` into `Query` and `Command` factories, and mark generated request classes with `type: "query" | "command"`.

  Vue client helpers now expose query-only helpers (`query`, `suspense`, `fetch`) for query requests and mutation-only helpers (`mutate`, `fetch`) for command requests.

- dbcc53b: Refactor command invalidation typing: declare resources via `Command<Self, Resources>()`, pass `invalidatesQueries` as the optional 4th argument, and enforce exact `clientFor` invalidation resources when required.
- 18b915f: Default legacy TanStack queries to Effect-Equal-aware structural sharing.
- 74e6d40: Seed legacy TanStack suspense results into Vue query refs when the observer re-points mid-flight.
- 52b0b01: Configure Changesets fixed versioning for public packages.
- 140e192: Relax invalidation resource value constraints to allow arbitrary values while preserving query-only filtering in invalidation handling.
- 9992e70: pass options
- 256ae85: cleanup
- ac62e48: Route `useUpdateQuery` through the configured query cache so TanStack-backed legacy queries receive manual cache updates.
- 52b0b01: update effect to 4.0.0-beta.37 and drop the Schema Class disableValidation workaround now that the patched effect schema covers it
- fac725d: update effect to latest beta
- 3200fa8: apply the remaining formatting and autofix cleanup across the vue packages
- 01bab22: Work around tsgo failing to reduce `S.Codec.DecodingServices<X>` (`X extends Top ? X["DecodingServices"] : never`) in generic positions, which left `unknown` and polluted the `R` channel of client handlers and RPC middleware failure context. Since the schemas involved are already constrained to `S.Top`, read `["DecodingServices"]` directly in `RequestHandlerFor`, `TagClass.FailureContext`, and the Vue `MutationExt` / `QueryProjection` types.
- 2a86a17: improve tsgo compat: avoid deferred `Schema.Type`/`Codec.Encoded`/`Codec.DecodingServices`/`Codec.EncodingServices` conditional helpers in generic positions where the type parameter is already constrained to `Schema.Top`. Index the property directly (`X["Type"]`, `X["Encoded"]`, `X["DecodingServices"]`, …) so tsgo doesn't leak `unknown` into `Effect` channels (notably `R`).

  Sites: `client/clientFor.ts` (`RequestHandlerFor`, `FinalTypeOf`, `ExtractResponse`, `ExtractEResponse`), `client/makeClient.ts` (`InputFromPayload`, `OutputFromSuccess`, `InvalidationConfigForCommand`, `TaggedRequestWithMeta` overloads), `rpc/MiddlewareMaker.ts` (`Errors`), `rpc/RpcMiddleware.ts` (`Failure`, `FailureContext`), `Schema/ext.ts` (`ReadonlySetFromArray`, `ReadonlyMapFromArray`), `infra/routing.ts` (`GetSuccessShape`, handlers, route matcher), `vue/makeClient.ts` (`MutationExt.project`, `MutationWithExtensions`, `QueryProjection`), `vue/routeParams.ts` (`parseRouteParams*`).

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
- 7ca66ce: Update to effect 4.0.0-beta.66. Remove `Yieldable` and `asEffect()` (service tags are now `Effect` directly).
- 57a1862: Update to effect 4.0.0-beta.67. Switch deps from `pkg.pr.new` snapshot back to npm beta tag.
- 3e855bc: Update Effect packages to `4.0.0-beta.83` (from `beta.74`): `effect`, `@effect/platform-node`, `@effect/platform-browser`, `@effect/sql-sqlite-node`, `@effect/atom-vue`, `@effect/vitest`.

  Adapt the infra workflow engines to beta.83 API changes:

  - `Schema.Defect` is now a constructor function — use `S.Defect()` when building the deferred-exit codec (the bare constant no longer produces a usable schema and crashed `toType`).
  - `Workflow` exposes its name as `_tag` instead of `name`. `WorkflowEngineSqlite`/`WorkflowEngineCosmos` now key the registry, codec caches, and persisted `workflow_name` off `workflow._tag`, fixing crash-recovery (stale-lease re-drive previously registered under an `undefined` key and never matched).

- 78d076a: Update effect packages to `4.0.0-beta.84` (`effect`, `@effect/platform-node`, `@effect/platform-browser`, `@effect/atom-vue`, `@effect/sql-sqlite-node`, `@effect/vitest`).
- ffd140f: Update effect packages to `4.0.0-beta.86` (from `beta.84`): `effect`, `@effect/platform-node`, `@effect/platform-browser`, `@effect/atom-vue`, `@effect/sql-sqlite-node`, `@effect/vitest`. No source changes required — typecheck and tests pass unchanged.
- e8842aa: Update effect packages to `4.0.0-beta.88` (from `beta.86`): `effect`, `@effect/platform-node`, `@effect/platform-browser`, `@effect/atom-vue`, `@effect/sql-sqlite-node`, `@effect/vitest`. Also bump `@effect-app/cli` to `2.1.0-beta.35`. No source changes required — typecheck and tests pass unchanged.
- b6dda09: Update effect packages to `4.0.0-beta.90` (from `beta.88`): `effect`, `@effect/platform-node`, `@effect/platform-browser`, `@effect/atom-vue`, `@effect/sql-sqlite-node`, `@effect/vitest`. No source changes required — typecheck and tests pass unchanged.
- 0263827: Update to effect `pkg.pr.new` snapshot at `a42ef66` (4.0.0-beta.66). Remove `Yieldable` and `asEffect()` (service tags are now `Effect` directly).
- 8bd5bfe: Update effect packages to `4.0.0-rc.112` (from `beta.107`): `effect`, `@effect/platform-node`, `@effect/platform-browser`, `@effect/atom-vue`, `@effect/sql-sqlite-node`, `@effect/vitest`. Sync `repos/effect` subtree from `Effect-TS/effect` at `effect@4.0.0-rc.112`.

  API adaptations for rc.112:

  - cluster encoded driver `resetAddress` → batched `resetAddresses`
  - Cosmos `unprocessedMessages` honors optional `limit` / `addresses` (only claimed rows are returned)
  - Service Bus `Runners.make` supplies `codecFor` for schema-aware RPC serialization
  - `pnpm subtree:effect` passes `--url https://github.com/Effect-TS/effect.git` (published CLI still defaults to effect-smol)
  - JSON Schema check constraints are compacted onto the parent (`minLength`/`maxLength` instead of `allOf`)

- 413022d: Restore TanStack `placeholderData` / `initialData` as a display-level fallback in query views. While pending with no cached value, `data` now returns the resolved placeholder (with `select` applied when set); neither option is written to the atom cache.
- f052d38: Replace `(...) => Effect.gen` with `Effect.fnUntraced` in commander `withDefaultToast`.
- 1df5cf5: Wait for Vue query result refs to settle after TanStack suspense resolves.
- b241ae5: Merge client and server-driven cache invalidation keys into a single `Effect.forEach` pass so server keys always run regardless of whether client targets are empty or custom invalidation options are used.
- 677821a: Run projected query decoders through Effect so schemas that require services can resolve during legacy TanStack query refetches.
- 7328c76: add deprecation notices
- 7fd35e4: update tanstack/query
- 89b7d2f: `Command.withDefaultToastStream`: add `progress` option to update the waiting toast with progress text on each stream element
- Updated dependencies [439cbeb]
- Updated dependencies [da83c1f]
- Updated dependencies [b2df3fa]
- Updated dependencies [199e9a5]
- Updated dependencies [b035b1c]
- Updated dependencies [664e83d]
- Updated dependencies [a4dff57]
- Updated dependencies [ba4bdc3]
- Updated dependencies [52b0b01]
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
- Updated dependencies [32f05c8]
- Updated dependencies [6cfd83d]
- Updated dependencies [1c858d3]
- Updated dependencies [52b0b01]
- Updated dependencies [992d9fa]
- Updated dependencies [505bfa9]
- Updated dependencies [939bebc]
- Updated dependencies [ba789a2]
- Updated dependencies [ab289d4]
- Updated dependencies [52b0b01]
- Updated dependencies [e0c4835]
- Updated dependencies [32dbc54]
- Updated dependencies [0a0030f]
- Updated dependencies [0263827]
- Updated dependencies [0263827]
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
- Updated dependencies [458bb1b]
- Updated dependencies [3365758]
- Updated dependencies [54ec1ef]
- Updated dependencies [f21190c]
- Updated dependencies [0d4e0b8]
- Updated dependencies [31739d7]
- Updated dependencies [0b21a02]
- Updated dependencies [bbaa67e]
- Updated dependencies [a211c12]
- Updated dependencies [347af48]
- Updated dependencies [bd26832]
- Updated dependencies [3053760]
- Updated dependencies [52b0b01]
- Updated dependencies [55c6572]
- Updated dependencies [f88ea34]
- Updated dependencies [52b0b01]
- Updated dependencies [c991be1]
- Updated dependencies [d738811]
- Updated dependencies [8fffc3c]
- Updated dependencies [52b0b01]
- Updated dependencies [a788432]
- Updated dependencies [10e90d5]
- Updated dependencies [4b95009]
- Updated dependencies [52b0b01]
- Updated dependencies [178480a]
- Updated dependencies [985176b]
- Updated dependencies [dc465e3]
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
- Updated dependencies [52b0b01]
- Updated dependencies [c1e73de]
- Updated dependencies [d867272]
- Updated dependencies [774a9b3]
- Updated dependencies [d67d17a]
- Updated dependencies [8f09f77]
- Updated dependencies [50ce7e6]
- Updated dependencies [d71d976]
- Updated dependencies [2aa8e5e]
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
- Updated dependencies [a1b59bc]
- Updated dependencies [dc07df5]
- Updated dependencies [0fe925d]
- Updated dependencies [40585ca]
- Updated dependencies [5ac46cb]
- Updated dependencies [a354345]
- Updated dependencies [52b0b01]
- Updated dependencies [186de3a]
- Updated dependencies [48d9f36]
- Updated dependencies [52b0b01]
- Updated dependencies [52b0b01]
- Updated dependencies [d31253f]
- Updated dependencies [5615e47]
- Updated dependencies [3e46e7b]
- Updated dependencies [cec026d]
- Updated dependencies [88838fb]
- Updated dependencies [3bae238]
- Updated dependencies [b2e438f]
- Updated dependencies [f150cf9]
- Updated dependencies [0c88f78]
- Updated dependencies [d16845e]
- Updated dependencies [261470f]
- Updated dependencies [beae3a0]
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
- Updated dependencies [821468d]
- Updated dependencies [2495ace]
- Updated dependencies [0b3e00e]
- Updated dependencies [52b0b01]
- Updated dependencies [c215db8]
- Updated dependencies [12abb55]
- Updated dependencies [0cff7c1]
- Updated dependencies [c1a6fdc]
- Updated dependencies [8ae8b53]
- Updated dependencies [a5248a9]
- Updated dependencies [0e824ef]
- Updated dependencies [52b0b01]
- Updated dependencies [eb06b32]
- Updated dependencies [52b0b01]
- Updated dependencies [52b0b01]
- Updated dependencies [025de47]
- Updated dependencies [acfdc9e]
- Updated dependencies [1186b09]
- Updated dependencies [a69da09]
- Updated dependencies [3c1f52d]
- Updated dependencies [3a8c710]
- Updated dependencies [186de3a]
- Updated dependencies [0054611]
- Updated dependencies [583393f]
- Updated dependencies [828d264]
- Updated dependencies [7fa3045]
- Updated dependencies [3dc0d2a]
- Updated dependencies [459697f]
- Updated dependencies [738b482]
- Updated dependencies [3eda52e]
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
- Updated dependencies [52b0b01]
- Updated dependencies [140e192]
- Updated dependencies [9992e70]
- Updated dependencies [24f0a5a]
- Updated dependencies [256ae85]
- Updated dependencies [8bd9a11]
- Updated dependencies [52b0b01]
- Updated dependencies [fac725d]
- Updated dependencies [412f08b]
- Updated dependencies [79eb019]
- Updated dependencies [6ae3050]
- Updated dependencies [f353d48]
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
- Updated dependencies [c7bbc41]
- Updated dependencies [52b0b01]
- Updated dependencies [52b0b01]
- Updated dependencies [52b0b01]
- Updated dependencies [52b0b01]
  - effect-app@4.0.0

## 4.0.0-beta.333

### Patch Changes

- Updated dependencies [e2d00b5]
  - effect-app@4.0.0-beta.333

## 4.0.0-beta.332

### Patch Changes

- Updated dependencies [6b57330]
  - effect-app@4.0.0-beta.332

## 4.0.0-beta.331

### Patch Changes

- effect-app@4.0.0-beta.331

## 4.0.0-beta.330

### Patch Changes

- Updated dependencies [48d9f36]
  - effect-app@4.0.0-beta.330

## 4.0.0-beta.329

### Patch Changes

- Updated dependencies [459697f]
  - effect-app@4.0.0-beta.329

## 4.0.0-beta.328

### Patch Changes

- Updated dependencies [3a8c710]
  - effect-app@4.0.0-beta.328

## 4.0.0-beta.327

### Patch Changes

- effect-app@4.0.0-beta.327

## 4.0.0-beta.326

### Patch Changes

- Updated dependencies [2ebf8ae]
  - effect-app@4.0.0-beta.326

## 4.0.0-beta.325

### Patch Changes

- Updated dependencies [f233f3d]
  - effect-app@4.0.0-beta.325

## 4.0.0-beta.324

### Patch Changes

- Updated dependencies [a0075b8]
  - effect-app@4.0.0-beta.324

## 4.0.0-beta.323

### Patch Changes

- Updated dependencies [ab289d4]
  - effect-app@4.0.0-beta.323

## 4.0.0-beta.322

### Patch Changes

- Updated dependencies [2231ef8]
  - effect-app@4.0.0-beta.322

## 4.0.0-beta.321

### Patch Changes

- Updated dependencies [18bae5b]
  - effect-app@4.0.0-beta.321

## 4.0.0-beta.320

### Patch Changes

- effect-app@4.0.0-beta.320

## 4.0.0-beta.319

### Patch Changes

- effect-app@4.0.0-beta.319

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

## 4.0.0-beta.317

### Patch Changes

- Updated dependencies [186de3a]
- Updated dependencies [186de3a]
- Updated dependencies [186de3a]
  - effect-app@4.0.0-beta.317

## 4.0.0-beta.316

### Patch Changes

- effect-app@4.0.0-beta.316

## 4.0.0-beta.315

### Patch Changes

- effect-app@4.0.0-beta.315

## 4.0.0-beta.314

### Patch Changes

- 61a3931: Flush stream mutation write-deps once when the first write arrives, then again on settlement. Long-running streams can refresh queries like GetActiveJob without invalidating list queries on every subsequent item write.
  - effect-app@4.0.0-beta.314

## 4.0.0-beta.313

### Minor Changes

- eddda2e: Invalidate only mounted queries (TanStack `refetchType: "active"`). Idle `gcTime` entries are marked stale and refetch on remount. `invalidateAndAwait` still waits for observed refetches to finish.

### Patch Changes

- effect-app@4.0.0-beta.313

## 4.0.0-beta.312

### Patch Changes

- Updated dependencies [9ea024d]
  - effect-app@4.0.0-beta.312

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

## 4.0.0-beta.310

### Patch Changes

- 0fa0e80: Allow query consumers to opt into non-blocking invalidation refetches.
  - effect-app@4.0.0-beta.310

## 4.0.0-beta.309

### Minor Changes

- 99c43c4: Add query-owned live invalidation with recorded dependency filtering, connect-before-fetch coordination, race buffering, and configurable client-side coalescing.

### Patch Changes

- Updated dependencies [99c43c4]
  - effect-app@4.0.0-beta.309

## 4.0.0-beta.308

### Patch Changes

- effect-app@4.0.0-beta.308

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

## 4.0.0-beta.306

### Patch Changes

- 0fe925d: Tag-aware `ProjectableFromDomain` for `projectComputed`: projection Encoded fields must exist on the matching domain tagged state (or be computed). Prevents Overview.List SchemaErrors when cancel states omit workflow lock fields like `activeRequest`.
- Updated dependencies [0fe925d]
  - effect-app@4.0.0-beta.306

## 4.0.0-beta.305

### Patch Changes

- Updated dependencies [8bd9a11]
  - effect-app@4.0.0-beta.305

## 4.0.0-beta.304

### Patch Changes

- Updated dependencies [412f08b]
  - effect-app@4.0.0-beta.304

## 4.0.0-beta.303

### Patch Changes

- Updated dependencies [33b0544]
  - effect-app@4.0.0-beta.303

## 4.0.0-beta.302

### Patch Changes

- Updated dependencies [c0e5a1b]
  - effect-app@4.0.0-beta.302

## 4.0.0-beta.301

### Patch Changes

- 413022d: Restore TanStack `placeholderData` / `initialData` as a display-level fallback in query views. While pending with no cached value, `data` now returns the resolved placeholder (with `select` applied when set); neither option is written to the atom cache.
  - effect-app@4.0.0-beta.301

## 4.0.0-beta.300

### Patch Changes

- effect-app@4.0.0-beta.300

## 4.0.0-beta.299

### Patch Changes

- effect-app@4.0.0-beta.299

## 4.0.0-beta.298

### Patch Changes

- 08d092c: Update Atom query caches in memory and accumulate stream invalidations so live events do not cause repeated RPC refetches.
- Updated dependencies [08d092c]
  - effect-app@4.0.0-beta.298

## 4.0.0-beta.297

### Patch Changes

- Updated dependencies [30c512d]
  - effect-app@4.0.0-beta.297

## 4.0.0-beta.296

### Patch Changes

- Updated dependencies [e0c4835]
  - effect-app@4.0.0-beta.296

## 4.0.0-beta.295

### Patch Changes

- Updated dependencies [eb06b32]
  - effect-app@4.0.0-beta.295

## 4.0.0-beta.294

### Patch Changes

- 7519318: Fix interrupt repro tests to observe expected suspense interruption rejections.
- Updated dependencies [a211c12]
  - effect-app@4.0.0-beta.294

## 4.0.0-beta.293

### Patch Changes

- Updated dependencies [d1c15d3]
  - effect-app@4.0.0-beta.293

## 4.0.0-beta.292

### Patch Changes

- 4622a75: Recover interrupted queries and classify query-side suspense interrupts.

  - A query fetch that is interrupted (a subscriber lost interest, a refresh superseded it, or the component navigated) can be left `waiting = true` with no fiber running — effect-core hides the interrupt by removing the result-observer before interrupting, so it is never written back. `isStaleResult`/swr short-circuit on `waiting`, so that state is never revalidated and becomes **terminal** (a cold suspense read throws → blank page; a warm one serves stale forever). `recoverStuckWaitingOnMount` now treats a `waiting` result with `inFlight === 0` as not-yet-fetched and refetches it on mount. Interrupts are **not** auto-retried — recovery only fires for a genuine (re)mounting observer, and a live in-flight fetch (`inFlight > 0`) is joined, not superseded. Concurrent mounts share a single recovery fetch. Exposes `queryFetchStates` / `QueryFetchState`.

  - `useSuspenseQuery` / `useSuspenseQueryNew` now convert an interrupt-only failure that settles **while the component is still mounted** into a typed `SuspenseInterruptedError` (a `Data.TaggedError` carrying the original cause). Such an interrupt cannot be a navigation/unmount cancel — that path interrupts the suspense fiber itself and never yields a still-mounted `Failure` exit — so it is query-side (e.g. a server RPC interrupt `Exit` delivered over a 200). Error boundaries can render it ("the request was interrupted — reload?") instead of silencing it into a blank page, while continuing to silence genuine navigation interrupts. Adds `SuspenseInterruptedError` / `isSuspenseInterruptedError`.
  - effect-app@4.0.0-beta.292

## 4.0.0-beta.291

### Patch Changes

- fa3533e: Keep the previous suspense value across reactive-arg atom switches.

  A reactive arg re-points a resolved suspense query at a different family atom; the fresh atom starts `Initial` (no `previousSuccess` carried over), so the always-defined `data` computed found `undefined` and threw `Internal Error: suspense resolved without a latest value` during the next render flush. The always-defined ref now serves the last defined value across that transition (TanStack's keepPreviousData — Vue cannot re-suspend after mount); waiting/failure of the new fetch stays observable on the `result` ref. Applied to `.suspense()`, `.suspenseNew()` and `useAtomSuspense` via a shared `latestDefined` helper. It only throws when there has never been a value, which is unreachable once the suspense await resolved.

  - effect-app@4.0.0-beta.291

## 4.0.0-beta.290

### Patch Changes

- Updated dependencies [dc07df5]
  - effect-app@4.0.0-beta.290

## 4.0.0-beta.289

### Patch Changes

- Updated dependencies [a1b59bc]
  - effect-app@4.0.0-beta.289

## 4.0.0-beta.288

### Minor Changes

- aeb17bc: Add `disableQueryInvalidation` flag to Command config for background saves.

  Set `disableQueryInvalidation: true` in a `Req.Command` config (3rd argument)
  to suppress all client-side query invalidation for that command — client
  `invalidatesQueries` callbacks, server-returned `metadata.invalidateQueries`,
  and repository-derived write-dependency matching are all skipped. Use for
  background saves (e.g. debounced auto-save) whose writes should not trigger
  query refetches.

  - `InvalidationConfig` gains `disableQueryInvalidation?: boolean`.
  - `RequestHandlerWithInput` gains `disableQueryInvalidation?: boolean`,
    propagated from `Request.config` by `ApiClientFactory.makeFor`.
  - `invalidateCache` early-returns `Effect.void` when the flag is set,
    applying to both regular and stream mutations.

### Patch Changes

- aeb17bc: Preserve Effect parent spans across query refetch and invalidation.
- Updated dependencies [aeb17bc]
  - effect-app@4.0.0-beta.288

## 4.0.0-beta.287

### Patch Changes

- Updated dependencies [261470f]
  - effect-app@4.0.0-beta.287

## 4.0.0-beta.286

### Patch Changes

- b6dda09: Update effect packages to `4.0.0-beta.90` (from `beta.88`): `effect`, `@effect/platform-node`, `@effect/platform-browser`, `@effect/atom-vue`, `@effect/sql-sqlite-node`, `@effect/vitest`. No source changes required — typecheck and tests pass unchanged.
- Updated dependencies [b6dda09]
  - effect-app@4.0.0-beta.286

## 4.0.0-beta.285

### Patch Changes

- 7bd8234: Use set-backed data dependencies and provide request-scoped dependency services through a shared root-checked helper.
- Updated dependencies [7bd8234]
  - effect-app@4.0.0-beta.285

## 4.0.0-beta.284

### Patch Changes

- dd239fa: fix atom invalidation
  - effect-app@4.0.0-beta.284

## 4.0.0-beta.283

### Minor Changes

- 0054611: Derive query invalidation from repository read/write dependencies and propagate dependency metadata through RPC clients.

### Patch Changes

- Updated dependencies [0054611]
- Updated dependencies [0054611]
  - effect-app@4.0.0-beta.283

## 4.0.0-beta.282

### Patch Changes

- e8842aa: Update effect packages to `4.0.0-beta.88` (from `beta.86`): `effect`, `@effect/platform-node`, `@effect/platform-browser`, `@effect/atom-vue`, `@effect/sql-sqlite-node`, `@effect/vitest`. Also bump `@effect-app/cli` to `2.1.0-beta.35`. No source changes required — typecheck and tests pass unchanged.
- Updated dependencies [b2df3fa]
- Updated dependencies [f150cf9]
- Updated dependencies [e8842aa]
  - effect-app@4.0.0-beta.282

## 4.0.0-beta.281

### Patch Changes

- ffd140f: Update effect packages to `4.0.0-beta.86` (from `beta.84`): `effect`, `@effect/platform-node`, `@effect/platform-browser`, `@effect/atom-vue`, `@effect/sql-sqlite-node`, `@effect/vitest`. No source changes required — typecheck and tests pass unchanged.
- Updated dependencies [ffd140f]
  - effect-app@4.0.0-beta.281

## 4.0.0-beta.280

### Patch Changes

- Updated dependencies [3eda52e]
  - effect-app@4.0.0-beta.280

## 4.0.0-beta.279

### Patch Changes

- Updated dependencies [5f9cd6a]
  - effect-app@4.0.0-beta.279

## 4.0.0-beta.278

### Patch Changes

- a354345: Move release tsconfig flattening from publish to pack lifecycle so package configs are restored before registry upload/auth can fail.
- a69da09: Publish from generated staging directories so release-only files are created outside the source package tree.
- 18b915f: Default legacy TanStack queries to Effect-Equal-aware structural sharing.
- Updated dependencies [a354345]
- Updated dependencies [a69da09]
  - effect-app@4.0.0-beta.278

## 4.0.0-beta.277

### Patch Changes

- 74e6d40: Seed legacy TanStack suspense results into Vue query refs when the observer re-points mid-flight.
  - effect-app@4.0.0-beta.277

## 4.0.0-beta.276

### Patch Changes

- 32f05c8: Remove unused dependency declarations from package manifests.
- Updated dependencies [32f05c8]
  - effect-app@4.0.0-beta.276

## 4.0.0-beta.275

### Patch Changes

- a74a894: Fix atom-query suspense cleanup so per-observer wrappers unsubscribe on unmount while cached query atoms keep their idle TTL.
  - effect-app@4.0.0-beta.275

## 4.0.0-beta.274

### Patch Changes

- ac62e48: Route `useUpdateQuery` through the configured query cache so TanStack-backed legacy queries receive manual cache updates.
- 677821a: Run projected query decoders through Effect so schemas that require services can resolve during legacy TanStack query refetches.
  - effect-app@4.0.0-beta.274

## 4.0.0-beta.273

### Patch Changes

- 664e83d: Add Atom-native Vue query APIs, stream query pull atoms, and a TanStack-backed legacy query engine toggle.
- Updated dependencies [664e83d]
- Updated dependencies [e4ff9a6]
  - effect-app@4.0.0-beta.273

## 4.0.0-beta.272

### Patch Changes

- Updated dependencies [21ac90a]
  - effect-app@4.0.0-beta.272

## 4.0.0-beta.271

### Patch Changes

- Updated dependencies [939bebc]
  - effect-app@4.0.0-beta.271

## 4.0.0-beta.270

### Patch Changes

- 78d076a: Update effect packages to `4.0.0-beta.84` (`effect`, `@effect/platform-node`, `@effect/platform-browser`, `@effect/atom-vue`, `@effect/sql-sqlite-node`, `@effect/vitest`).
- Updated dependencies [78d076a]
  - effect-app@4.0.0-beta.270

## 4.0.0-beta.269

### Patch Changes

- Updated dependencies [50b022e]
- Updated dependencies [50b022e]
  - effect-app@4.0.0-beta.269

## 4.0.0-beta.268

### Patch Changes

- acfdc9e: Point development package exports at TypeScript sources while keeping published exports on compiled dist files.
- Updated dependencies [acfdc9e]
  - effect-app@4.0.0-beta.268

## 4.0.0-beta.267

### Patch Changes

- 1df5cf5: Wait for Vue query result refs to settle after TanStack suspense resolves.
- Updated dependencies [23a7167]
  - effect-app@4.0.0-beta.267

## 4.0.0-beta.266

### Patch Changes

- Updated dependencies [bbaa67e]
  - effect-app@4.0.0-beta.266

## 4.0.0-beta.265

### Patch Changes

- 3e855bc: Update Effect packages to `4.0.0-beta.83` (from `beta.74`): `effect`, `@effect/platform-node`, `@effect/platform-browser`, `@effect/sql-sqlite-node`, `@effect/atom-vue`, `@effect/vitest`.

  Adapt the infra workflow engines to beta.83 API changes:

  - `Schema.Defect` is now a constructor function — use `S.Defect()` when building the deferred-exit codec (the bare constant no longer produces a usable schema and crashed `toType`).
  - `Workflow` exposes its name as `_tag` instead of `name`. `WorkflowEngineSqlite`/`WorkflowEngineCosmos` now key the registry, codec caches, and persisted `workflow_name` off `workflow._tag`, fixing crash-recovery (stale-lease re-drive previously registered under an `undefined` key and never matched).

- Updated dependencies [3e855bc]
  - effect-app@4.0.0-beta.265

## 4.0.0-beta.264

### Patch Changes

- effect-app@4.0.0-beta.264

## 4.0.0-beta.263

### Patch Changes

- effect-app@4.0.0-beta.263

## 4.0.0-beta.262

### Patch Changes

- 55c6572: update packages
- Updated dependencies [55c6572]
  - effect-app@4.0.0-beta.262

## 4.0.0-beta.261

### Patch Changes

- effect-app@4.0.0-beta.261

## 4.0.0-beta.260

### Patch Changes

- bogus
- Updated dependencies
  - effect-app@4.0.0-beta.260

## 4.0.0-beta.259

### Patch Changes

- effect-app@4.0.0-beta.259

## 4.0.0-beta.258

### Patch Changes

- effect-app@4.0.0-beta.258

## 4.0.0-beta.257

### Patch Changes

- Updated dependencies [e71eb78]
  - effect-app@4.0.0-beta.257

## 4.0.0-beta.256

### Patch Changes

- Updated dependencies [347af48]
  - effect-app@4.0.0-beta.256

## 4.0.0-beta.255

### Patch Changes

- Updated dependencies [52a31dd]
  - effect-app@4.0.0-beta.255

## 4.0.0-beta.254

### Patch Changes

- Updated dependencies [29a1e57]
  - effect-app@4.0.0-beta.254

## 4.0.0-beta.253

### Patch Changes

- Updated dependencies [b90fa30]
  - effect-app@4.0.0-beta.253

## 4.0.0-beta.252

### Patch Changes

- Updated dependencies [a788432]
  - effect-app@4.0.0-beta.252

## 4.0.0-beta.251

### Patch Changes

- Updated dependencies [1c858d3]
  - effect-app@4.0.0-beta.251

## 4.0.0-beta.250

### Patch Changes

- Updated dependencies [3053760]
  - effect-app@4.0.0-beta.250

## 4.0.0-beta.249

### Minor Changes

- ba789a2: Move core service contracts and runtime-agnostic modules into `effect-app`, keep `infra` and `vue` focused on adapters, and drop the temporary `infra` compatibility re-export paths in favor of the new canonical imports.

  `@effect-app/infra` no longer re-exports moved core modules such as `./Model`, `./Emailer/service`, `./QueueMaker/service`, `./Store/service`, `./adapters/*`, or `./api/*` entrypoints.

### Patch Changes

- Updated dependencies [ba789a2]
  - effect-app@4.0.0-beta.249

## 4.0.0-beta.248

### Patch Changes

- 2a86a17: improve tsgo compat: avoid deferred `Schema.Type`/`Codec.Encoded`/`Codec.DecodingServices`/`Codec.EncodingServices` conditional helpers in generic positions where the type parameter is already constrained to `Schema.Top`. Index the property directly (`X["Type"]`, `X["Encoded"]`, `X["DecodingServices"]`, …) so tsgo doesn't leak `unknown` into `Effect` channels (notably `R`).

  Sites: `client/clientFor.ts` (`RequestHandlerFor`, `FinalTypeOf`, `ExtractResponse`, `ExtractEResponse`), `client/makeClient.ts` (`InputFromPayload`, `OutputFromSuccess`, `InvalidationConfigForCommand`, `TaggedRequestWithMeta` overloads), `rpc/MiddlewareMaker.ts` (`Errors`), `rpc/RpcMiddleware.ts` (`Failure`, `FailureContext`), `Schema/ext.ts` (`ReadonlySetFromArray`, `ReadonlyMapFromArray`), `infra/routing.ts` (`GetSuccessShape`, handlers, route matcher), `vue/makeClient.ts` (`MutationExt.project`, `MutationWithExtensions`, `QueryProjection`), `vue/routeParams.ts` (`parseRouteParams*`).

- Updated dependencies [2a86a17]
  - effect-app@4.0.0-beta.248

## 4.0.0-beta.247

### Patch Changes

- 01bab22: Work around tsgo failing to reduce `S.Codec.DecodingServices<X>` (`X extends Top ? X["DecodingServices"] : never`) in generic positions, which left `unknown` and polluted the `R` channel of client handlers and RPC middleware failure context. Since the schemas involved are already constrained to `S.Top`, read `["DecodingServices"]` directly in `RequestHandlerFor`, `TagClass.FailureContext`, and the Vue `MutationExt` / `QueryProjection` types.
- Updated dependencies [01bab22]
  - effect-app@4.0.0-beta.247

## 4.0.0-beta.246

### Patch Changes

- effect-app@4.0.0-beta.246

## 4.0.0-beta.245

### Patch Changes

- effect-app@4.0.0-beta.245

## 4.0.0-beta.244

### Patch Changes

- b8b9080: update packages
- Updated dependencies [b8b9080]
  - effect-app@4.0.0-beta.244

## 4.0.0-beta.243

### Patch Changes

- effect-app@4.0.0-beta.243

## 4.0.0-beta.242

### Patch Changes

- da83c1f: Align `InvalidationEntry` (vue) with `InvalidateQueryInstruction` (effect-app).

  `InvalidateQueryInstruction` is now parametrized over `Filters` / `Options`
  (defaulting to `Record<string, unknown>` so the core stays framework-agnostic).
  `@effect-app/vue` exposes `InvalidationEntry` as a narrowed alias substituting
  `@tanstack/vue-query`'s `InvalidateQueryFilters` and `InvalidateOptions`. Single
  source of truth for the union shape across both packages.

- Updated dependencies [da83c1f]
- Updated dependencies [21017d5]
- Updated dependencies [2495ace]
  - effect-app@4.0.0-beta.242

## 4.0.0-beta.241

### Patch Changes

- 2aa8e5e: `queryInvalidation` accept shorthand entries (per-mutation, Command, and client-level `QueryInvalidation<M>` maps).

  Each entry returned may now be:

  - a raw query key (`string[]`)
  - an RPC handler (`{ id, options? }`) — its query key is derived via `makeQueryKey`
  - the existing `{ filters, options }` raw tanstack-query invalidation

  ```ts
  queryInvalidation: (queryKey) => [queryKey, GetMe, PackListIndex];
  ```

  equivalent to:

  ```ts
  queryInvalidation: (queryKey) => [
    { filters: { queryKey } },
    { filters: { queryKey: makeQueryKey(GetMe) } },
    { filters: { queryKey: makeQueryKey(PackListIndex) } },
  ];
  ```

- Updated dependencies [b035b1c]
  - effect-app@4.0.0-beta.241

## 4.0.0-beta.240

### Patch Changes

- effect-app@4.0.0-beta.240

## 4.0.0-beta.239

### Patch Changes

- effect-app@4.0.0-beta.239

## 4.0.0-beta.238

### Patch Changes

- effect-app@4.0.0-beta.238

## 4.0.0-beta.237

### Patch Changes

- effect-app@4.0.0-beta.237

## 4.0.0-beta.236

### Patch Changes

- effect-app@4.0.0-beta.236

## 4.0.0-beta.235

### Patch Changes

- 6cfd83d: update effect to latest beta
- Updated dependencies [ba4bdc3]
- Updated dependencies [6cfd83d]
  - effect-app@4.0.0-beta.235

## 4.0.0-beta.234

### Patch Changes

- effect-app@4.0.0-beta.234

## 4.0.0-beta.233

### Patch Changes

- 57a1862: Update to effect 4.0.0-beta.67. Switch deps from `pkg.pr.new` snapshot back to npm beta tag.
- Updated dependencies [57a1862]
  - effect-app@4.0.0-beta.233

## 4.0.0-beta.232

### Patch Changes

- 1176240: Fix `client[Key].Input` resolving to `never` for stream request handlers. The extractor only matched `RequestHandlerWithInput`, so any `RequestStreamHandlerWithInput` entry fell through to the `never` branch. Added a parallel `RequestStreamHandlerWithInput` extract so stream Inputs surface the handler's input type.
- 0263827: Update to effect `pkg.pr.new` snapshot at `a42ef66` (4.0.0-beta.66). Remove `Yieldable` and `asEffect()` (service tags are now `Effect` directly).
- Updated dependencies [0263827]
- Updated dependencies [0263827]
- Updated dependencies [0263827]
  - effect-app@4.0.0-beta.232

## 4.0.0-beta.231

### Patch Changes

- 7ca66ce: Update to effect 4.0.0-beta.66. Remove `Yieldable` and `asEffect()` (service tags are now `Effect` directly).
- Updated dependencies [7ca66ce]
  - effect-app@4.0.0-beta.231

## 4.0.0-beta.230

### Patch Changes

- effect-app@4.0.0-beta.230

## 4.0.0-beta.229

### Minor Changes

- 2b4c324: Make the default mutation invalidation heuristic configurable.

  The built-in default is unchanged (collapse one namespace level: `Foo/Bar.x` invalidates `["$Foo"]`, `Foo/Bar/Baz.x` invalidates `["$Foo","$Bar"]`). Client projects can now override it globally:

  ```ts
  import { makeQueryKey, setDefaultGetQueryKey } from "@effect-app/vue";

  // invalidate the full namespace of the action (no parent collapse)
  setDefaultGetQueryKey((h) => {
    const key = makeQueryKey(h);
    const ns = key.filter((_) => _.startsWith("$"));
    if (!ns.length) throw new Error("empty query key for: " + h.id);
    return ns;
  });
  ```

  Call at app bootstrap. Pass `undefined` to restore the built-in default. Per-mutation overrides via the existing `queryInvalidation` option still take precedence.

### Patch Changes

- effect-app@4.0.0-beta.229

## 4.0.0-beta.228

### Minor Changes

- 62dafaa: Default mutation invalidation now scopes to the action's full namespace instead of the parent.

  For `Foo/Bar.SaveItems` we previously invalidated `["$Foo"]` (every query under `Foo/*`); now we invalidate `["$Foo","$Bar"]` (only queries under `Foo/Bar`). This avoids accidentally refetching unrelated sibling groups when one group mutates.

  If you relied on cross-group invalidation (e.g. `Project/Configuration.save` refreshing `Project/Other.list`), opt in explicitly via the `queryInvalidation` mutation option or emit the appropriate keys server-side through `InvalidationSet`.

### Patch Changes

- effect-app@4.0.0-beta.228

## 4.0.0-beta.227

### Patch Changes

- effect-app@4.0.0-beta.227

## 4.0.0-beta.226

### Patch Changes

- effect-app@4.0.0-beta.226

## 4.0.0-beta.225

### Patch Changes

- effect-app@4.0.0-beta.225

## 4.0.0-beta.224

### Minor Changes

- 1e4c989: Add `mode: "optional"` overload for queries. When `mode: "optional"` is set, the `arg` must be a `WatchSource<Option<I>>`. The query is disabled (`enabled: false`) when the option is `None`, and enabled with the unwrapped value when `Some`.

### Patch Changes

- effect-app@4.0.0-beta.224

## 4.0.0-beta.223

### Patch Changes

- effect-app@4.0.0-beta.223

## 4.0.0-beta.222

### Patch Changes

- effect-app@4.0.0-beta.222

## 4.0.0-beta.221

### Patch Changes

- 439cbeb: Adopt module system from effect-smol: replace barrel imports with specific submodule imports (`import * as X from "effect-app/X"` / `import * as X from "effect/X"`).
- Updated dependencies [439cbeb]
  - effect-app@4.0.0-beta.221

## 4.0.0-beta.220

### Patch Changes

- effect-app@4.0.0-beta.220

## 4.0.0-beta.219

### Patch Changes

- Updated dependencies [d738811]
  - effect-app@4.0.0-beta.219

## 4.0.0-beta.218

### Patch Changes

- effect-app@4.0.0-beta.218

## 4.0.0-beta.217

### Patch Changes

- Updated dependencies [0e824ef]
  - effect-app@4.0.0-beta.217

## 4.0.0-beta.216

### Patch Changes

- effect-app@4.0.0-beta.216

## 4.0.0-beta.215

### Patch Changes

- effect-app@4.0.0-beta.215

## 4.0.0-beta.214

### Patch Changes

- effect-app@4.0.0-beta.214

## 4.0.0-beta.213

### Patch Changes

- effect-app@4.0.0-beta.213

## 4.0.0-beta.212

### Patch Changes

- Updated dependencies [8792221]
  - effect-app@4.0.0-beta.212

## 4.0.0-beta.211

### Patch Changes

- effect-app@4.0.0-beta.211

## 4.0.0-beta.210

### Patch Changes

- effect-app@4.0.0-beta.210

## 4.0.0-beta.209

### Patch Changes

- c991be1: update packages
- Updated dependencies [c991be1]
- Updated dependencies [3bae238]
  - effect-app@4.0.0-beta.209

## 4.0.0-beta.208

### Minor Changes

- 0d7d197: Add optional `groupId` and `requestId` to toast options.

  - `ToastOpts` / `ToastOptsInternal` now accept `groupId?: string` and `requestId?: string`; values pass through the toast wrapper unchanged.
  - `WithToast` / `withToast` accept `groupId` and auto-derive `requestId` once per invocation (current Effect span `traceId`, fallback `S.StringId.make()`); both are attached to every emitted toast (waiting/success/warning/error).
  - `Command.withDefaultToast` and `Command.withDefaultToastStream` set `groupId: cc.id` automatically; the stream variant also computes `requestId` once and threads it through progress, success, and failure toasts.

### Patch Changes

- effect-app@4.0.0-beta.208

## 4.0.0-beta.207

### Patch Changes

- Updated dependencies [8fffc3c]
  - effect-app@4.0.0-beta.207

## 4.0.0-beta.206

### Patch Changes

- Updated dependencies [54bfc59]
  - effect-app@4.0.0-beta.206

## 4.0.0-beta.205

### Patch Changes

- Updated dependencies [f313973]
  - effect-app@4.0.0-beta.205

## 4.0.0-beta.204

### Patch Changes

- Updated dependencies [0a0030f]
  - effect-app@4.0.0-beta.204

## 4.0.0-beta.203

### Patch Changes

- Updated dependencies [992d9fa]
  - effect-app@4.0.0-beta.203

## 4.0.0-beta.202

### Patch Changes

- Updated dependencies [1186b09]
  - effect-app@4.0.0-beta.202

## 4.0.0-beta.201

### Patch Changes

- Updated dependencies [d67d17a]
  - effect-app@4.0.0-beta.201

## 4.0.0-beta.200

### Patch Changes

- Updated dependencies [8f1cf6a]
- Updated dependencies [0cff7c1]
  - effect-app@4.0.0-beta.200

## 4.0.0-beta.199

### Patch Changes

- effect-app@4.0.0-beta.199

## 4.0.0-beta.198

### Patch Changes

- dd73a4a: fix fn on stream semantics
- Updated dependencies [32dbc54]
  - effect-app@4.0.0-beta.198

## 4.0.0-beta.197

### Minor Changes

- 3dc0d2a: Add streaming as a `stream: true` config option on `Query` / `Command` instead of a separate request type.

  `TaggedRequestFor` now exposes only `Query` and `Command` factories — the standalone `Stream` factory is removed. To produce a Stream of `success` values, pass `stream: true` in the request config. The request `type` field stays `"command" | "query"`; a new `stream: boolean` field carries the streaming flag (stripped from the stored handler config).

  ```ts
  // Query that streams results
  Req.Query<T>()("Tag", {}, { stream: true, success: ... })

  // Command that streams results
  Req.Command<T>()("Tag", {}, { stream: true, success: ... })
  ```

  Vue client mapping (per-handler properties mirror the non-stream API — `.query`, `.fn`, `.mutate`):

  - `query` + `stream: true` → exposes `.query` (read-only streaming, tracked Vue Query). Helper map key: `${name}Query`.
  - `command` + `stream: true` → exposes `.fn` and `.mutate` (mutating streaming).
  - Plain `query` / `command` unchanged.

  Server routing dispatches via the new `stream` flag (`makeStreamRpc` for streaming commands/queries, `makeCommandRpc` / `Rpc.make` otherwise).

  Also lifts the `Struct` / `TaggedStruct` and `Opaque` definitions in `effect-app/Schema` to use `S.Bottom` / `S.Opaque` directly, exposing `fields`, `mapFields`, and a `MakeIn` that allows `void` when all fields are optional. `TaggedRequestFor` request classes now use `Opaque(TaggedStruct(...))` instead of `TaggedClass`, and decoding/encoding services are derived from `success` / `error` rather than stored on the request.

  **Migration**: replace `Req.Stream` with `Req.Query` or `Req.Command` and add `stream: true` to the config — `Query` for read-only streams, `Command` for mutating streams.

### Patch Changes

- Updated dependencies [3dc0d2a]
  - effect-app@4.0.0-beta.197

## 4.0.0-beta.196

### Patch Changes

- c7fbd58: `handle`, `mutate`, and `request` are now always functions, never a raw Effect or Stream. For no-input handlers the first argument is omitted (`handle()`, `request()`, `mutate()`).
  - effect-app@4.0.0-beta.196

## 4.0.0-beta.195

### Patch Changes

- Updated dependencies [774a9b3]
  - effect-app@4.0.0-beta.195

## 4.0.0-beta.194

### Patch Changes

- refactor(vue): remove 1s waiting toast delay in withDefaultToastStream
  - effect-app@4.0.0-beta.194

## 4.0.0-beta.193

### Patch Changes

- effect-app@4.0.0-beta.193

## 4.0.0-beta.192

### Patch Changes

- effect-app@4.0.0-beta.192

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
  - effect-app@4.0.0-beta.191

## 4.0.0-beta.190

### Patch Changes

- 985176b: Align request handler input typing with the request's `make` signature. Handlers are now classified as no-input only when the request schema declares no payload fields; any payload (even fully-optional) yields a function handler whose input matches `make`'s first parameter. Adds `HandlerInput<I>` and threads it through `CommandFromRequest`.
- Updated dependencies [985176b]
  - effect-app@4.0.0-beta.190

## 4.0.0-beta.189

### Patch Changes

- d23e3f6: Delay the in-progress (waiting) toast by 1 second in `withToast` and `withDefaultToastStream`. Fast operations that produce a success/failure (or, for streams, a progress event or terminal state) within the delay window never show a waiting toast at all. Any subsequent waiting/progress/success/failure toast aborts the pending delayed toast so it never flashes after the terminal state.
- f44800c: In-progress toasts (`withToast` waiting toast and `withDefaultToastStream` waiting/progress toasts) now persist indefinitely (`timeout: Infinity`) until replaced by the success/failure toast or dismissed. Previously they used the underlying toast adapter's default duration and could disappear before the operation finished.
- Updated dependencies [ea32222]
  - effect-app@4.0.0-beta.189

## 4.0.0-beta.188

### Minor Changes

- f16e766: Remove legacy `mutateToResult` stream mutation factory, `wrapStream` command builder, and standard command progress reporting (`running`/`progress` from the old stream factory path). Keep only the `mutate` path for use with `streamFn` combinators. Remove obsolete types (`StreamMutationWithExtensions`, `StreamCommandWithExtensions`, `StreamFnExtension`, `MutateStreamCallOptions`) and the internal `makeStreamMutation` function. Rename `mutate.wrapStream` shorthand to `mutate.wrap` to match the non-stream convention.

### Patch Changes

- ed1b8a9: `mutate.wrap` on stream handlers now works the same as on command/query handlers: it can be called without arguments or with only combinators, with the underlying stream handler pre-baked in.
- b2e438f: Remove Operations service and repo
- Updated dependencies [b2e438f]
  - effect-app@4.0.0-beta.188

## 4.0.0-beta.187

### Patch Changes

- 0d4e0b8: Fix `isGeneratorFunction` using `isObject` instead of `isFunction`: generator functions have `typeof === "function"`, not `"object"`, so the check always returned `false`. This caused `Command.streamFn` generator-form handlers to silently pass a raw `Generator` object rather than an `Effect<Stream>`, meaning the mutation was never executed.
- Updated dependencies [0d4e0b8]
  - effect-app@4.0.0-beta.187

## 4.0.0-beta.186

### Patch Changes

- 89b7d2f: `Command.withDefaultToastStream`: add `progress` option to update the waiting toast with progress text on each stream element
  - effect-app@4.0.0-beta.186

## 4.0.0-beta.185

### Patch Changes

- ddd9505: Rename stream mutation helpers: `mutateStream` → `mutateToResult`, `mutateStream2` → `mutate`.
  - effect-app@4.0.0-beta.185

## 4.0.0-beta.184

### Minor Changes

- d4bf24a: Add `Command.withDefaultToastStream` — a stream-aware combinator for `streamFn` that properly handles the full stream lifecycle (waiting/success/failure toasts). Unlike `withDefaultToast`, it waits for the stream to drain before showing the success toast and correctly handles stream errors.

  Strongly type `CommandBase` with `RA`/`RE` type params for `result`, and update `CommandButton`'s `mapProgress` prop to be typed as `(result: AsyncResult<RA, RE>) => Progress | undefined`.

### Patch Changes

- effect-app@4.0.0-beta.184

## 4.0.0-beta.183

### Minor Changes

- 8ff0bf9: Add `Command.streamFn` — a stream-backed variant of `Command.fn`.

  The body generator (or plain function) returns a `Stream` instead of an `Effect`. The command's `waiting` state stays `true` while the stream is running and updates the reactive `result` ref for every emitted value.

  Three handler shapes are accepted:

  1. **Generator returning a Stream** (primary):
     ```ts
     Command.streamFn("exportData")(function* (arg, ctx) {
       const token = yield* getAuthToken;
       return Stream.fromEffect(startExport(token, arg.id)).pipe(
         Stream.flatMap((job) => pollProgress(job.id))
       );
     });
     ```
  2. Function returning a `Stream` directly.
  3. Function returning `Effect<Stream>` (unwrapped automatically).

- 8ff0bf9: - `CommandButton`: add optional `:map-progress` prop to compute progress from `command.result` via a custom mapper function
  - `CommandBase`: add optional `result` field exposing reactive `AsyncResult` state
  - Export `Progress` type from `@effect-app/vue`
  - `streamFn`: pipe operators now receive the initial `Effect<Stream>` (or `Stream`) value unchanged; `Stream.unwrap` is deferred until after all combinators, enabling use of `withDefaultToast` and other Effect-level combinators
  - Add `makeStreamMutation2`: like `makeStreamMutation` but returns `Effect<Stream>` per invocation (with invalidation via `Stream.ensuring`), for use with `streamFn` combinators
  - Expose `streamFn` on `XClient.Y` stream handlers and on the `Command` object
  - Expose `mutateStream2` on `XClient.Y` stream handlers, with a `wrapStream` helper that calls `streamFn` with the handler and provided combinators
- fc98fb7: Add `streamQuery` support for stream-type Rpc handlers. When an Rpc is of type `"stream"`, the client now exposes a `.streamQuery` property (and `...StreamQuery` in helpers) that uses `streamedQuery` from `@tanstack/query-core` to accumulate chunks reactively as an `AsyncResult<A[], E>`.

### Patch Changes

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

- effect-app@4.0.0-beta.182

## 4.0.0-beta.181

### Minor Changes

- 4bbeb19: Add `wrapStream` support to `Command` with separate `result` and `running` props.

  **Key design:**

  - `result` is always the command's own execution outcome (from `asResult`)
  - `running` holds the stream's live `AsyncResult` ref for progress tracking

  **New behaviour:**

  - `CommanderImpl.wrapStream(mutation)` returns a callable like `wrap` — `wrapStream(mutation)()` gives `CommandOut`.
  - Accepts either `{ id, mutateStream: [...] }` or the augmented tuple directly (when `.id` is attached).
  - `Command.wrap` now accepts `{ mutateStream, id }` and the augmented tuple — both delegate to `wrapStream`.
  - `FnOptions.progress` — pass a `ComputedRef<AsyncResult>` to any `fn`-created command; surfaces as `running`.
  - `StreamMutationWithExtensions` now includes `.id` on the tuple.
  - Stream client entries expose `wrapStream` (callable), `fn`, and `mutateStream` (with `.id`).
  - Stream mutation helpers also carry `.fn` and `.id`.

  ```ts
  // Via client entry:
  const exportCmd = Command.wrapStream(client.myExport)();
  // exportCmd.result = own execution result; exportCmd.running = live stream AsyncResult

  // Via mutateStream tuple (id is attached):
  const exportCmd = Command.wrapStream(client.myExport.mutateStream)();

  // wrap also accepts the tuple:
  const exportCmd = Command.wrap(client.myExport.mutateStream)();

  // fn with external progress:
  const cmd = Command.fn({
    id: "myExport",
    progress: client.myExport.mutateStream[0],
  })(function* (arg) {
    yield* client.myExport.mutateStream[1](arg);
  });
  // cmd.running === the stream AsyncResult ref
  ```

### Patch Changes

- 583393f: Default the stream `mutateStream` execute resolved value to the request's success type when no `final` schema is declared.

  Previously the type defaulted to `void`, but the runtime already resolves with the last emitted value. Types now match runtime behaviour: `execute` returns `Final` if a `final` schema is set, otherwise the success type.

- Updated dependencies [583393f]
  - effect-app@4.0.0-beta.181

## 4.0.0-beta.180

### Minor Changes

- 7fa3045: V1/V2/V3: stream and command requests carry invalidation metadata

  **V1** – stream final response includes metadata

  - `Invalidation.StreamResponseChunk` wraps each stream item as `{ _tag: "value", value }` and appends `{ _tag: "done", metadata }` at the end carrying all accumulated invalidation keys.

  **V2** – invalidation keys included in failures

  - `Invalidation.CommandFailureWithMetaData` and `Invalidation.StreamFailureChunk` carry keys accumulated up to the point of failure, so clients can invalidate queries even when a command or stream errors.
  - `InvalidationMiddlewareLive` wraps command failures; `routing.ts` wraps stream failures.
  - `apiClientFactory.ts` unwraps both on the client side, forwarding keys before re-failing with the original error.

  **V3** – mid-stream metadata chunks

  - `Invalidation.StreamResponseChunk` now also includes `{ _tag: "metadata", metadata }` for mid-stream invalidation.
  - After each emitted value, the server drains accumulated keys and emits a "metadata" chunk if any keys were collected since the last drain (bucket reset via `InvalidationSet.drain`).
  - `apiClientFactory.ts` processes "metadata" chunks the same as "done" chunks, forwarding keys to `InvalidationKeysFromServer` immediately.
  - `makeInvalidationKeysService` accepts an optional `onAdded` callback that fires after each key addition, enabling `mutate.ts` to trigger query invalidation mid-stream without waiting for the stream to complete.

### Patch Changes

- Updated dependencies [7fa3045]
  - effect-app@4.0.0-beta.180

## 4.0.0-beta.179

### Minor Changes

- 828d264: Stream requests now support an optional `final` schema that models the final success type of the stream. When declared, `mutateStream`'s execute effect resolves with the last emitted value typed as `Final` instead of `void`.

  ```ts
  class MyStream extends SomethingStream<MyStream>()(
    "MyStream",
    { id: S.String },
    {
      success: S.Union([OperationProgress, ExportComplete]),
      final: ExportComplete, // execute now resolves with ExportComplete
    }
  ) {}
  ```

### Patch Changes

- Updated dependencies [828d264]
  - effect-app@4.0.0-beta.179

## 4.0.0-beta.178

### Minor Changes

- 07dd7b9: Add `asStreamResult` utility and stream-based mutation example.

  `asStreamResult` mirrors `asResult` but accepts a `Stream<A, E, R>` (or a factory function that returns one). The reactive ref is updated with each emitted value (`waiting: true`) and finalised once the stream ends (`waiting: false`). Errors surface as `AsyncResult.failure`.

  The included example (`examples/streamMutation.ts`) shows how to model a long-running export operation that streams `OperationProgress | ExportComplete` events into a readonly Vue ref.

### Patch Changes

- effect-app@4.0.0-beta.178

## 4.0.0-beta.177

### Patch Changes

- Updated dependencies [89d8b3a]
  - effect-app@4.0.0-beta.177

## 4.0.0-beta.176

### Patch Changes

- pass options
- Updated dependencies
  - effect-app@4.0.0-beta.176

## 4.0.0-beta.175

### Minor Changes

- 28777c1: Add `select` option to `MutationOptionsBase` for a second cache invalidation after long-running operations.

  When `select` is provided, cache invalidation fires twice:

  1. Immediately when the mutation completes (existing behaviour).
  2. Again after the `select` effect finishes — useful for polling or waiting for a background job before refreshing data.

  ```ts
  useMutation(startExportCommand, {
    select: (result) => pollUntilDone(result.jobId),
  });
  ```

### Patch Changes

- 37089ea: Consolidate multiple `invalidateQueries` calls into a single call per group using a `predicate`, reducing the number of TanStack Query invalidation calls in the common case from N to 1.
  - effect-app@4.0.0-beta.175

## 4.0.0-beta.174

### Minor Changes

- 821468d: Add server-driven cache invalidation via RPC response headers.

  - `effect-app/rpc`: new `Invalidation` module with `InvalidationKey` / `InvalidationKeys` schemas, `Invalidates` annotation (for declaring static invalidation on Rpc definitions), `InvalidationSet` reference (request-scoped accumulator), and `makeInvalidationSet` helper.
  - `effect-app/middleware`: new `InvalidationMiddleware` RPC middleware tag; included in `DefaultGenericMiddlewares`.
  - `effect-app/client`: new `InvalidationKeys` module with `InvalidationKeysFromServer` reference and `makeInvalidationKeysService` helper; `apiClientFactory` now taps HTTP responses to read the `x-invalidate` header and forward keys to `InvalidationKeysFromServer`.
  - `@effect-app/infra`: new `InvalidationMiddlewareLive` RPC middleware implementation that owns the full lifecycle — creates a request-scoped `InvalidationSet` (backed by a `Ref`), pre-populates it from the `Invalidates` annotation, provides it to the handler, and after the handler completes registers an HTTP pre-response handler (via `appendPreResponseHandlerUnsafe`) to write the accumulated keys as an `x-invalidate` response header. No separate HTTP middleware is needed.
  - `@effect-app/vue`: `invalidateQueries` / `useMutation` now reads server-provided invalidation keys from `InvalidationKeysFromServer` after each mutation and applies them alongside the client-side invalidation.

### Patch Changes

- 1b38043: Fix lint: use typescript ~6.0.3 instead of native-preview for ESLint compatibility; keep tsgo for compilation
- b241ae5: Merge client and server-driven cache invalidation keys into a single `Effect.forEach` pass so server keys always run regardless of whether client targets are empty or custom invalidation options are used.
- Updated dependencies [821468d]
  - effect-app@4.0.0-beta.174

## 4.0.0-beta.173

### Patch Changes

- 4149577: fix queryresources
  - effect-app@4.0.0-beta.173

## 4.0.0-beta.172

### Patch Changes

- effect-app@4.0.0-beta.172

## 4.0.0-beta.171

### Patch Changes

- d71d976: fix
- Updated dependencies [d71d976]
  - effect-app@4.0.0-beta.171

## 4.0.0-beta.170

### Patch Changes

- 8f09f77: fix
- Updated dependencies [8f09f77]
  - effect-app@4.0.0-beta.170

## 4.0.0-beta.169

### Patch Changes

- 8ae8b53: input mess
- Updated dependencies [8ae8b53]
  - effect-app@4.0.0-beta.169

## 4.0.0-beta.168

### Patch Changes

- Updated dependencies [178480a]
  - effect-app@4.0.0-beta.168

## 4.0.0-beta.167

### Patch Changes

- 140e192: Relax invalidation resource value constraints to allow arbitrary values while preserving query-only filtering in invalidation handling.
- Updated dependencies [140e192]
  - effect-app@4.0.0-beta.167

## 4.0.0-beta.166

### Patch Changes

- dbcc53b: Refactor command invalidation typing: declare resources via `Command<Self, Resources>()`, pass `invalidatesQueries` as the optional 4th argument, and enforce exact `clientFor` invalidation resources when required.
- Updated dependencies [dbcc53b]
  - effect-app@4.0.0-beta.166

## 4.0.0-beta.165

### Patch Changes

- f88ea34: Move `makeQueryKey` into `effect-app/client` and update Vue source and tests to import it from the shared client module. Vue still re-exports `makeQueryKey` from `src/lib` for compatibility.
- 66fd718: Require `clientFor` invalidation resources when any command in the client configures them.
- Updated dependencies [f88ea34]
  - effect-app@4.0.0-beta.165

## 4.0.0-beta.164

### Minor Changes

- 8cb3de4: Add command invalidation helpers that preserve query-only resource types and pass mutation input and `Exit` results into invalidation callbacks. Update Vue `clientFor` to merge request-level invalidation config with call-site invalidation and require matching invalidation resources.

### Patch Changes

- Updated dependencies [8cb3de4]
  - effect-app@4.0.0-beta.164

## 4.0.0-beta.163

### Patch Changes

- b952f19: bye cruft
- Updated dependencies [b952f19]
  - effect-app@4.0.0-beta.163

## 4.0.0-beta.162

### Patch Changes

- Updated dependencies [b52b424]
  - effect-app@4.0.0-beta.162

## 4.0.0-beta.161

### Patch Changes

- aa5ef5c: Improve `deepToRaw` to support any root input type, correctly unwrap refs/computed values, and preserve collection/date shapes (`Array`, `Map`, `Set`, `Date`) while deeply removing Vue reactivity wrappers.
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

## 4.0.0-beta.159

### Patch Changes

- c1e73de:
- Updated dependencies [c1e73de]
  - effect-app@4.0.0-beta.159

## 4.0.0-beta.158

### Patch Changes

- Updated dependencies [3c1f52d]
- Updated dependencies [6ae3050]
  - effect-app@4.0.0-beta.158

## 4.0.0-beta.157

### Patch Changes

- Updated dependencies [6fff09c]
  - effect-app@4.0.0-beta.157

## 4.0.0-beta.156

### Patch Changes

- 4bc4a27: Constrain `project` schema to require matching `Encoded` type with original success schema
  - effect-app@4.0.0-beta.156

## 4.0.0-beta.155

### Patch Changes

- 2e4c018: feat: add client projection
- Updated dependencies [c215db8]
  - effect-app@4.0.0-beta.155

## 4.0.0-beta.154

### Patch Changes

- 3200fa8: apply the remaining formatting and autofix cleanup across the vue packages
  - effect-app@4.0.0-beta.154

## 4.0.0-beta.153

### Patch Changes

- effect-app@4.0.0-beta.153

## 4.0.0-beta.152

### Patch Changes

- effect-app@4.0.0-beta.152

## 4.0.0-beta.151

### Patch Changes

- effect-app@4.0.0-beta.151

## 4.0.0-beta.150

### Patch Changes

- Updated dependencies [85a8275]
  - effect-app@4.0.0-beta.150

## 4.0.0-beta.149

### Patch Changes

- Updated dependencies [f317c5e]
  - effect-app@4.0.0-beta.149

## 4.0.0-beta.148

### Patch Changes

- Updated dependencies [199e9a5]
  - effect-app@4.0.0-beta.148

## 4.0.0-beta.147

### Patch Changes

- Updated dependencies [47e3742]
  - effect-app@4.0.0-beta.147

## 4.0.0-beta.146

### Patch Changes

- Updated dependencies [a4dff57]
  - effect-app@4.0.0-beta.146

## 4.0.0-beta.145

### Patch Changes

- Updated dependencies [12abb55]
  - effect-app@4.0.0-beta.145

## 4.0.0-beta.144

### Patch Changes

- 11422f8: Update request helper typing and runtime invocation to rely on schema `.make` instead of class constructors, avoiding `new`-based assumptions for request schemas.
- Updated dependencies [11422f8]
- Updated dependencies [d31253f]
  - effect-app@4.0.0-beta.144

## 4.0.0-beta.143

### Patch Changes

- Updated dependencies [79eb019]
  - effect-app@4.0.0-beta.143

## 4.0.0-beta.142

### Patch Changes

- Updated dependencies [3436d44]
- Updated dependencies [025de47]
  - effect-app@4.0.0-beta.142

## 4.0.0-beta.141

### Patch Changes

- Updated dependencies [7c25dbb]
  - effect-app@4.0.0-beta.141

## 4.0.0-beta.140

### Patch Changes

- effect-app@4.0.0-beta.140

## 4.0.0-beta.139

### Patch Changes

- ba61aad: raw dog
  - effect-app@4.0.0-beta.139

## 4.0.0-beta.138

### Patch Changes

- 9be71e1: fix: double guard
  - effect-app@4.0.0-beta.138

## 4.0.0-beta.137

### Patch Changes

- effect-app@4.0.0-beta.137

## 4.0.0-beta.136

### Patch Changes

- effect-app@4.0.0-beta.136

## 4.0.0-beta.135

### Patch Changes

- Updated dependencies [c7bbc41]
  - effect-app@4.0.0-beta.135

## 4.0.0-beta.134

### Patch Changes

- Updated dependencies [9d3495e]
- Updated dependencies [f353d48]
  - effect-app@4.0.0-beta.134

## 4.0.0-beta.133

### Patch Changes

- 99a2e9b: Use warning toasts for expected commander failures, while keeping unexpected errors as error toasts.
- c3299f7: update packages
- Updated dependencies [c3299f7]
  - effect-app@4.0.0-beta.133

## 4.0.0-beta.132

### Patch Changes

- 8753c52: render
  - effect-app@4.0.0-beta.132

## 4.0.0-beta.131

### Patch Changes

- 1b57aa4: Add a `Commander` error-renderer registry via `Context.Reference` and apply registered guarded renderers before default error formatting.
  - effect-app@4.0.0-beta.131

## 4.0.0-beta.130

### Patch Changes

- fc41dcf: add trace id and span id to toasts
- Updated dependencies [ea1bd46]
  - effect-app@4.0.0-beta.130

## 4.0.0-beta.129

### Patch Changes

- 34f6a97: fix missing fn
  - effect-app@4.0.0-beta.129

## 4.0.0-beta.128

### Patch Changes

- 57db551: Split `TaggedRequestFor` into `Query` and `Command` factories, and mark generated request classes with `type: "query" | "command"`.

  Vue client helpers now expose query-only helpers (`query`, `suspense`, `fetch`) for query requests and mutation-only helpers (`mutate`, `fetch`) for command requests.

- Updated dependencies [57db551]
  - effect-app@4.0.0-beta.128

## 4.0.0-beta.127

### Minor Changes

- 6a3d364: Client entries are now plain objects; use `.request` to invoke the request.

  `client.Xxx` no longer is callable or an `Effect` itself. Call `client.Xxx.request(input)` (or `client.Xxx.request` for input-less requests) instead. `.mutate`, `.query`, `.suspense`, `.wrap`, and `.fn` are unchanged.

### Patch Changes

- effect-app@4.0.0-beta.127

## 4.0.0-beta.126

### Patch Changes

- Updated dependencies [458bb1b]
  - effect-app@4.0.0-beta.126

## 4.0.0-beta.125

### Patch Changes

- effect-app@4.0.0-beta.125

## 4.0.0-beta.124

### Patch Changes

- 256ae85: cleanup
- Updated dependencies [256ae85]
  - effect-app@4.0.0-beta.124

## 4.0.0-beta.123

### Patch Changes

- Updated dependencies [14aba14]
  - effect-app@4.0.0-beta.123

## 4.0.0-beta.122

### Patch Changes

- 07a57b6: Limit `client.method.mutate` extensions to only expose the mutation call and `wrap`.
- f052d38: Replace `(...) => Effect.gen` with `Effect.fnUntraced` in commander `withDefaultToast`.
- Updated dependencies [f052d38]
  - effect-app@4.0.0-beta.122

## 4.0.0-beta.121

### Patch Changes

- Updated dependencies [5ac46cb]
  - effect-app@4.0.0-beta.121

## 4.0.0-beta.120

### Patch Changes

- Updated dependencies [f21190c]
  - effect-app@4.0.0-beta.120

## 4.0.0-beta.119

### Patch Changes

- effect-app@4.0.0-beta.119

## 4.0.0-beta.118

### Patch Changes

- Update effect packages to 4.0.0-beta.52
- Updated dependencies [bd26832]
- Updated dependencies [08d2e70]
- Updated dependencies
  - effect-app@4.0.0-beta.118

## 4.0.0-beta.117

### Patch Changes

- effect-app@4.0.0-beta.117

## 4.0.0-beta.116

### Patch Changes

- effect-app@4.0.0-beta.116

## 4.0.0-beta.115

### Patch Changes

- effect-app@4.0.0-beta.115

## 4.0.0-beta.114

### Patch Changes

- effect-app@4.0.0-beta.114

## 4.0.0-beta.113

### Patch Changes

- effect-app@4.0.0-beta.113

## 4.0.0-beta.112

### Patch Changes

- effect-app@4.0.0-beta.112

## 4.0.0-beta.111

### Patch Changes

- Updated dependencies [ca94edf]
  - effect-app@4.0.0-beta.111

## 4.0.0-beta.110

### Patch Changes

- effect-app@4.0.0-beta.110

## 4.0.0-beta.109

### Patch Changes

- effect-app@4.0.0-beta.109

## 4.0.0-beta.108

### Patch Changes

- Updated dependencies [3e46e7b]
  - effect-app@4.0.0-beta.108

## 4.0.0-beta.107

### Patch Changes

- effect-app@4.0.0-beta.107

## 4.0.0-beta.106

### Patch Changes

- effect-app@4.0.0-beta.106

## 4.0.0-beta.105

### Patch Changes

- effect-app@4.0.0-beta.105

## 4.0.0-beta.104

### Patch Changes

- Updated dependencies [e944bca]
  - effect-app@4.0.0-beta.104

## 4.0.0-beta.103

### Patch Changes

- Updated dependencies [7119320]
  - effect-app@4.0.0-beta.103

## 4.0.0-beta.102

### Patch Changes

- effect-app@4.0.0-beta.102

## 4.0.0-beta.101

### Patch Changes

- effect-app@4.0.0-beta.101

## 4.0.0-beta.100

### Patch Changes

- effect-app@4.0.0-beta.100

## 4.0.0-beta.99

### Patch Changes

- effect-app@4.0.0-beta.99

## 4.0.0-beta.98

### Patch Changes

- effect-app@4.0.0-beta.98

## 4.0.0-beta.97

### Patch Changes

- effect-app@4.0.0-beta.97

## 4.0.0-beta.96

### Patch Changes

- Updated dependencies [5615e47]
  - effect-app@4.0.0-beta.96

## 4.0.0-beta.95

### Patch Changes

- Updated dependencies [88838fb]
  - effect-app@4.0.0-beta.95

## 4.0.0-beta.94

### Patch Changes

- effect-app@4.0.0-beta.94

## 4.0.0-beta.93

### Patch Changes

- effect-app@4.0.0-beta.93

## 4.0.0-beta.92

### Patch Changes

- effect-app@4.0.0-beta.92

## 4.0.0-beta.91

### Patch Changes

- Updated dependencies [738b482]
  - effect-app@4.0.0-beta.91

## 4.0.0-beta.90

### Patch Changes

- effect-app@4.0.0-beta.90

## 4.0.0-beta.89

### Patch Changes

- effect-app@4.0.0-beta.89

## 4.0.0-beta.88

### Patch Changes

- effect-app@4.0.0-beta.88

## 4.0.0-beta.87

### Patch Changes

- effect-app@4.0.0-beta.87

## 4.0.0-beta.86

### Patch Changes

- effect-app@4.0.0-beta.86

## 4.0.0-beta.85

### Patch Changes

- effect-app@4.0.0-beta.85

## 4.0.0-beta.84

### Patch Changes

- effect-app@4.0.0-beta.84

## 4.0.0-beta.83

### Patch Changes

- effect-app@4.0.0-beta.83

## 4.0.0-beta.82

### Patch Changes

- effect-app@4.0.0-beta.82

## 4.0.0-beta.81

### Patch Changes

- effect-app@4.0.0-beta.81

## 4.0.0-beta.80

### Patch Changes

- effect-app@4.0.0-beta.80

## 4.0.0-beta.79

### Patch Changes

- d16845e: Remove `TaggedRequest` from `makeRpcClient`, now only `TaggedRequestFor` is returned. Remove all legacy `meta.moduleName` support — `id` and `moduleName` are now required on `Req` type. Remove `makeRpcGroup` (use `makeRpcGroupFromRequestsAndModuleName` instead).
- Updated dependencies [d16845e]
  - effect-app@4.0.0-beta.79

## 4.0.0-beta.78

### Patch Changes

- effect-app@4.0.0-beta.78

## 4.0.0-beta.77

### Patch Changes

- Updated dependencies [3613e87]
  - effect-app@4.0.0-beta.77

## 4.0.0-beta.76

### Patch Changes

- 08d30af: Fix Commander combinator type inference for void Arg and withDefaultToast callbacks

  - Use `ArgForCombinator` helper to properly resolve `void` args to `undefined` in combinator positions, enabling correct type inference for `withDefaultToast` and other curried combinators
  - Use explicit positional params in `withDefaultToast` options callbacks instead of rest spread, allowing users to omit trailing parameters

- fac725d: update effect to latest beta
- Updated dependencies [a5248a9]
- Updated dependencies [fac725d]
  - effect-app@4.0.0-beta.76

## 4.0.0-beta.75

### Patch Changes

- Updated dependencies [24f0a5a]
  - effect-app@4.0.0-beta.75

## 4.0.0-beta.74

### Patch Changes

- Updated dependencies [54ec1ef]
  - effect-app@4.0.0-beta.74

## 4.0.0-beta.73

### Patch Changes

- effect-app@4.0.0-beta.73

## 4.0.0-beta.72

### Patch Changes

- Updated dependencies [0541f0d]
  - effect-app@4.0.0-beta.72

## 4.0.0-beta.71

### Patch Changes

- Updated dependencies [beae3a0]
  - effect-app@4.0.0-beta.71

## 4.0.0-beta.70

### Patch Changes

- effect-app@4.0.0-beta.70

## 4.0.0-beta.69

### Patch Changes

- dc465e3: update to latest effect beta
- Updated dependencies [dc465e3]
  - effect-app@4.0.0-beta.69

## 4.0.0-beta.68

### Patch Changes

- Updated dependencies [e6f2341]
  - effect-app@4.0.0-beta.68

## 4.0.0-beta.67

### Patch Changes

- effect-app@4.0.0-beta.67

## 4.0.0-beta.66

### Patch Changes

- Updated dependencies [edc52e4]
  - effect-app@4.0.0-beta.66

## 4.0.0-beta.65

### Minor Changes

- 1f103b2: Replace `proxify` with explicit service accessor helpers: `accessFn`, `accessEffectFn`, `accessCn`, `accessEffectCn`.

### Patch Changes

- Updated dependencies [31739d7]
- Updated dependencies [1f103b2]
  - effect-app@4.0.0-beta.65

## 4.0.0-beta.64

### Patch Changes

- Updated dependencies [c1a6fdc]
  - effect-app@4.0.0-beta.64

## 4.0.0-beta.63

### Minor Changes

- b3ed68a: Remove `legacy` from `makeClient` return and clean up `LegacyMutation`, `LegacyMutationImpl`, and related types.

### Patch Changes

- effect-app@4.0.0-beta.63

## 4.0.0-beta.62

### Patch Changes

- Updated dependencies [0b21a02]
  - effect-app@4.0.0-beta.62

## 4.0.0-beta.61

### Patch Changes

- effect-app@4.0.0-beta.61

## 4.0.0-beta.60

### Patch Changes

- effect-app@4.0.0-beta.60

## 4.0.0-beta.59

### Patch Changes

- cec026d: update packages
- Updated dependencies [cec026d]
  - effect-app@4.0.0-beta.59

## 4.0.0-beta.58

### Patch Changes

- 7fd35e4: update tanstack/query
  - effect-app@4.0.0-beta.58

## 4.0.0-beta.57

### Patch Changes

- effect-app@4.0.0-beta.57

## 4.0.0-beta.56

### Patch Changes

- effect-app@4.0.0-beta.56

## 4.0.0-beta.55

### Patch Changes

- eceb3a3: align CauseException
  - effect-app@4.0.0-beta.55

## 4.0.0-beta.54

### Patch Changes

- d867272: the return of `Context`
- Updated dependencies [d867272]
  - effect-app@4.0.0-beta.54

## 4.0.0-beta.53

### Patch Changes

- Updated dependencies [ee9694e]
  - effect-app@4.0.0-beta.53

## 4.0.0-beta.52

### Patch Changes

- Updated dependencies [6252808]
  - effect-app@4.0.0-beta.52

## 4.0.0-beta.51

### Patch Changes

- effect-app@4.0.0-beta.51

## 4.0.0-beta.50

### Patch Changes

- effect-app@4.0.0-beta.50

## 4.0.0-beta.49

### Patch Changes

- Updated dependencies [e585c9c]
  - effect-app@4.0.0-beta.49

## 4.0.0-beta.48

### Patch Changes

- Updated dependencies [0c88f78]
  - effect-app@4.0.0-beta.48

## 4.0.0-beta.47

### Patch Changes

- Updated dependencies [3365758]
  - effect-app@4.0.0-beta.47

## 4.0.0-beta.46

### Patch Changes

- 28a0b29: expose Input
- 0c42d67: move out Commander and friends from experimental
  - effect-app@4.0.0-beta.46

## 4.0.0-beta.45

### Patch Changes

- 10b55ff: update packages
- Updated dependencies [10b55ff]
  - effect-app@4.0.0-beta.45

## 4.0.0-beta.44

### Patch Changes

- a37aa38: Update to effect beta 43
- Updated dependencies [a37aa38]
  - effect-app@4.0.0-beta.44

## 4.0.0-beta.43

### Patch Changes

- effect-app@4.0.0-beta.43

## 4.0.0-beta.42

### Patch Changes

- d195003: Fix numeric field type detection in `getMetadataFromSchema` for Effect v4 JSON schema output. `S.Number` now emits `anyOf` instead of a top-level `type: "number"`, causing fields to fall back to `"text"`. Detection now recurses through `anyOf`/`oneOf`/`allOf` to find the underlying numeric type.
  - effect-app@4.0.0-beta.42

## 4.0.0-beta.41

### Patch Changes

- 702d51c: also make runSync version available\
  - effect-app@4.0.0-beta.41

## 4.0.0-beta.40

### Patch Changes

- 18fd1df: unify runPromise
  - effect-app@4.0.0-beta.40

## 4.0.0-beta.39

### Patch Changes

- Updated dependencies [10e90d5]
  - effect-app@4.0.0-beta.39

## 4.0.0-beta.38

### Patch Changes

- Updated dependencies [0b3e00e]
  - effect-app@4.0.0-beta.38

## 4.0.0-beta.37

### Patch Changes

- 04fc985: Fixes error handling
- Updated dependencies [947fe20]
  - effect-app@4.0.0-beta.37

## 4.0.0-beta.36

### Patch Changes

- effect-app@4.0.0-beta.36

## 4.0.0-beta.35

### Patch Changes

- effect-app@4.0.0-beta.35

## 4.0.0-beta.34

### Patch Changes

- 8c645d5: update to latest effect
- Updated dependencies [8c645d5]
  - effect-app@4.0.0-beta.34

## 4.0.0-beta.33

### Patch Changes

- 4b95009: use Finite instead of Number
- 7328c76: add deprecation notices
- Updated dependencies [4b95009]
  - effect-app@4.0.0-beta.33

## 4.0.0-beta.32

### Patch Changes

- Updated dependencies [01d862a]
  - effect-app@4.0.0-beta.32

## 4.0.0-beta.31

### Patch Changes

- Updated dependencies [6b6d601]
  - effect-app@4.0.0-beta.31

## 4.0.0-beta.30

### Patch Changes

- Updated dependencies [5ec1f45]
  - effect-app@4.0.0-beta.30

## 4.0.0-beta.29

### Patch Changes

- Updated dependencies [a899d46]
  - effect-app@4.0.0-beta.29

## 4.0.0-beta.28

### Patch Changes

- Updated dependencies [0099208]
  - effect-app@4.0.0-beta.28

## 4.0.0-beta.27

### Patch Changes

- 601a1ff: update effect to 4.0.0-beta.37 and drop the Schema Class disableValidation workaround now that the patched effect schema covers it
- Updated dependencies [601a1ff]
  - effect-app@4.0.0-beta.27

## 4.0.0-beta.26

### Patch Changes

- Updated dependencies [4da28e2]
  - effect-app@4.0.0-beta.26

## 4.0.0-beta.25

### Patch Changes

- Updated dependencies [6282d4b]
  - effect-app@4.0.0-beta.25

## 4.0.0-beta.24

### Patch Changes

- Updated dependencies [32f71bf]
  - effect-app@4.0.0-beta.24

## 4.0.0-beta.23

### Patch Changes

- Updated dependencies [ea08a79]
  - effect-app@4.0.0-beta.23

## 4.0.0-beta.22

### Patch Changes

- effect-app@4.0.0-beta.22

## 4.0.0-beta.21

### Patch Changes

- 75c72ee: update effect to 4.0.0-beta.36, adapt to Option<A> revert from A | undefined
- Updated dependencies [0d349e7]
- Updated dependencies [75c72ee]
  - effect-app@4.0.0-beta.21

## 4.0.0-beta.20

### Patch Changes

- Updated dependencies [aa921db]
  - effect-app@4.0.0-beta.20

## 4.0.0-beta.19

### Patch Changes

- Updated dependencies [ffc10a4]
  - effect-app@4.0.0-beta.19

## 4.0.0-beta.18

### Patch Changes

- Updated dependencies [e9dbbdd]
  - effect-app@4.0.0-beta.18

## 4.0.0-beta.17

### Patch Changes

- Updated dependencies [c8a6a3f]
  - effect-app@4.0.0-beta.17

## 4.0.0-beta.16

### Patch Changes

- Updated dependencies [56db2c4]
  - effect-app@4.0.0-beta.16

## 4.0.0-beta.15

### Patch Changes

- Updated dependencies [20186b6]
  - effect-app@4.0.0-beta.15

## 4.0.0-beta.14

### Patch Changes

- effect-app@4.0.0-beta.14

## 4.0.0-beta.13

### Patch Changes

- 1c3c541: Update Effect dependencies to 4.0.0-beta.31 across workspace packages.
- de2359d: Update Effect dependencies to 4.0.0-beta.28 across workspace packages.
- 0d72f34: Update Effect dependencies to 4.0.0-beta.29 across workspace packages.
- Updated dependencies [16de88c]
- Updated dependencies [1c3c541]
- Updated dependencies [de2359d]
- Updated dependencies [0d72f34]
  - effect-app@4.0.0-beta.13

## 4.0.0-beta.12

### Patch Changes

- 622d54a: Configure Changesets fixed versioning for public packages.
- Updated dependencies [622d54a]
  - effect-app@4.0.0-beta.12

## 4.0.0-beta.10

### Patch Changes

- Updated dependencies [01c70d0]
  - effect-app@4.0.0-beta.10

## 4.0.0-beta.9

### Patch Changes

- Updated dependencies [5727372]
  - effect-app@4.0.0-beta.9

## 4.0.0-beta.8

### Patch Changes

- Updated dependencies [1f336bc]
  - effect-app@4.0.0-beta.8

## 4.0.0-beta.7

### Patch Changes

- Updated dependencies [62b4989]
  - effect-app@4.0.0-beta.7

## 4.0.0-beta.6

### Patch Changes

- Updated dependencies [df75041]
  - effect-app@4.0.0-beta.6

## 4.0.0-beta.5

### Patch Changes

- 016c5a3: adapt isObject change
- Updated dependencies [016c5a3]
  - effect-app@4.0.0-beta.5

## 4.0.0-beta.4

### Patch Changes

- Updated dependencies [88b90c3]
  - effect-app@4.0.0-beta.4

## 4.0.0-beta.3

### Patch Changes

- Updated dependencies [3a7abae]
  - effect-app@4.0.0-beta.3

## 4.0.0-beta.2

### Major Changes

- 3887256: Fix Schema->Codec

### Patch Changes

- Updated dependencies [3887256]
  - effect-app@4.0.0-beta.2

## 4.0.0-beta.1

### Patch Changes

- 64786af: Beta25
- 02f27bd: fix atom references
- Updated dependencies [64786af]
  - effect-app@4.0.0-beta.1

## 4.0.0-beta.0

### Major Changes

- 880df28: Effect v4 beta

### Patch Changes

- Updated dependencies [880df28]
  - effect-app@4.0.0-beta.0

## 2.94.1

### Patch Changes

- 0a667ad: fix: tanstack query throwing error via watcher

## 2.94.0

### Minor Changes

- 1a102e2: update packages

### Patch Changes

- Updated dependencies [1a102e2]
  - effect-app@3.16.0

## 2.93.8

### Patch Changes

- ed020e1: fix convertOutInt to account for floats, add test

## 2.93.7

### Patch Changes

- 4d79921: support translation for expected numbers and integers

## 2.93.6

### Patch Changes

- Updated dependencies [049b54a]
  - effect-app@3.15.1

## 2.93.5

### Patch Changes

- c9989e4: fix: missing toast proxy

## 2.93.4

### Patch Changes

- Updated dependencies [ecbd35f]
  - effect-app@3.15.0

## 2.93.3

### Patch Changes

- Updated dependencies [faf7e9d]
  - effect-app@3.14.2

## 2.93.2

### Patch Changes

- Updated dependencies [c5a2bd5]
  - effect-app@3.14.1

## 2.93.1

### Patch Changes

- 358782e: update packages
- Updated dependencies [9316017]
- Updated dependencies [358782e]
  - effect-app@3.14.0

## 2.93.0

### Minor Changes

- 07f1de5: update packages and tsconfigs

### Patch Changes

- Updated dependencies [07f1de5]
  - effect-app@3.13.0

## 2.92.2

### Patch Changes

- d840b90: fix: RTHooks missing

## 2.92.1

### Patch Changes

- 7784354: fix mutation ext types

## 2.92.0

### Minor Changes

- e9ff52f: fix: hook context should be created on each Command creation.

## 2.91.2

### Patch Changes

- 257e0e1: fix type

## 2.91.1

### Patch Changes

- e01cd05: support arg maker

## 2.91.0

### Minor Changes

- 23ba90f: improve: compare deep structurally

### Patch Changes

- Updated dependencies [23ba90f]
  - effect-app@3.12.0

## 2.90.0

### Minor Changes

- 7735ca3: feat: add `family` to Command

## 2.89.0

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

## 2.88.3

### Patch Changes

- 5b99dee: fix types

## 2.88.2

### Patch Changes

- dc13916: fup

## 2.88.1

### Patch Changes

- 05525fe: fix: placeholderData support

## 2.88.0

### Minor Changes

- 19e712e: feat: add accessArgs

## 2.87.4

### Patch Changes

- cdaaebe: fup

## 2.87.3

### Patch Changes

- bbb7e0f: fup

## 2.87.2

### Patch Changes

- 97fcf6d: fup

## 2.87.1

### Patch Changes

- ce4040d: fup

## 2.87.0

### Minor Changes

- 6236431: fup: update Command interfaces accordingly

## 2.86.0

### Minor Changes

- 371b1ba: Change Commander to be unary and pass Context as second arg.

## 2.85.0

### Minor Changes

- 519ca08: feat: add stable toast id support

## 2.84.5

### Patch Changes

- 6b0a097: fix: query fallback should only occur on undefined value, not null.

## 2.84.4

### Patch Changes

- Updated dependencies [9697a93]
  - effect-app@3.11.0

## 2.84.3

### Patch Changes

- Updated dependencies [fdf1781]
  - effect-app@3.10.2

## 2.84.2

### Patch Changes

- Updated dependencies [fe49192]
  - effect-app@3.10.1

## 2.84.1

### Patch Changes

- Updated dependencies [51ded8d]
  - effect-app@3.10.0

## 2.84.0

### Minor Changes

- c41a876: feat: shared wait state based on id.

## 2.83.0

### Minor Changes

- 1ba73e9: expose state computedref

## 2.82.0

### Minor Changes

- b8f5e30: update packages

### Patch Changes

- Updated dependencies [b8f5e30]
  - effect-app@3.9.0

## 2.81.0

### Minor Changes

- eeb0ca8: cleanup obsolete command overloads

## 2.80.3

### Patch Changes

- 493fbb8: $ apparently not allowed
- 493fbb8: revert vite plugin
- 493fbb8: add label: string and $isLabel boolean to Commands
- 493fbb8: fix and align client extensions
- 493fbb8: feat: add form.Input Vite plugin [Davide]
- 493fbb8: fup
- 493fbb8: fix: wrapping mutation without arguments.
- 493fbb8: fix missing val
- 493fbb8: fup
- Updated dependencies [493fbb8]
  - effect-app@3.8.1

## 2.80.3-next.9

### Patch Changes

- Updated dependencies
  - effect-app@3.8.1-next.0

## 2.80.3-next.8

### Patch Changes

- 644bfe9: fix and align client extensions

## 2.80.3-next.7

### Patch Changes

- 02f5ecf: revert vite plugin

## 2.80.3-next.6

### Patch Changes

- 1e3e826: feat: add form.Input Vite plugin [Davide]

## 2.80.3-next.5

### Patch Changes

- 72292b2: fup

## 2.80.3-next.4

### Patch Changes

- 54b79d5: fup

## 2.80.3-next.3

### Patch Changes

- 69032f1: fix: wrapping mutation without arguments.

## 2.80.3-next.2

### Patch Changes

- 1b2a645: $ apparently not allowed

## 2.80.3-next.1

### Patch Changes

- 959647d: fix missing val

## 2.80.3-next.0

### Patch Changes

- c1d2798: add label: string and $isLabel boolean to Commands

## 2.80.2

### Patch Changes

- a861b88: fix RT generic

## 2.80.1

### Patch Changes

- 75d3a8a: fix: don't allow running when runtime does not provide required dependencies

## 2.80.0

### Minor Changes

- 3cb4c4a: simplify requests/client, drop raw for now, fix missing schema context in request handlers

### Patch Changes

- Updated dependencies [3cb4c4a]
  - effect-app@3.8.0

## 2.79.2

### Patch Changes

- fix

## 2.79.1

### Patch Changes

- 4da7f79: cleanup helpers namespace
- Updated dependencies [4da7f79]
  - effect-app@3.7.1

## 2.79.0

### Minor Changes

- 5e39d08: replace client.X with non mutate/query request, move mutation to .mutate

## 2.78.1

### Patch Changes

- 29557ba: hopefully fix updated vue state to be available after fetch

## 2.78.0

### Minor Changes

- 6d8c512: update packages

### Patch Changes

- Updated dependencies [6d8c512]
  - effect-app@3.7.0

## 2.77.16

### Patch Changes

- Updated dependencies [d38a50a]
  - effect-app@3.6.1

## 2.77.15

### Patch Changes

- 3943a58: fix missing shape

## 2.77.14

### Patch Changes

- 47b7bb7: improve mutation doc

## 2.77.13

### Patch Changes

- enhance query jsdocs

## 2.77.12

### Patch Changes

- d9f2132: fix input

## 2.77.11

### Patch Changes

- fix typo

## 2.77.10

### Patch Changes

- fix R

## 2.77.9

### Patch Changes

- ff77370: improve jsdoc of client mutations

## 2.77.8

### Patch Changes

- 9b7e9d8: improve doc

## 2.77.7

### Patch Changes

- overload jsdoc

## 2.77.6

### Patch Changes

- 46daca3: preserve jsdoc

## 2.77.5

### Patch Changes

- 62b4d08: fix rt

## 2.77.4

### Patch Changes

- 1db9eee: jsdoc hunt continues

## 2.77.3

### Patch Changes

- f6cd23d: fix commander jsdoc

## 2.77.2

### Patch Changes

- fde6f9a: improve jsdoc preservation

## 2.77.1

### Patch Changes

- dc9fad7: try to preserve jsdoc

## 2.77.0

### Minor Changes

- 44b3c85: doc: add Toast info.

### Patch Changes

- b052411: improve: add span attributes to commands.

## 2.76.0

### Minor Changes

- bf8bcae: improve Command/Toast i18n

## 2.75.6

### Patch Changes

- 5e95031: fix missing helpers

## 2.75.5

### Patch Changes

- 9e2331d: const state

## 2.75.4

### Patch Changes

- 35cfd75: cleanup

## 2.75.3

### Patch Changes

- 655d69e: play with state tag

## 2.75.2

### Patch Changes

- b805ed3: improve api

## 2.75.1

### Patch Changes

- improve api

## 2.75.0

### Minor Changes

- 9855837: add dynamic values for i18n

## 2.74.2

### Patch Changes

- fix

## 2.74.1

### Patch Changes

- fix

## 2.74.0

### Minor Changes

- a125927: cleanup global setup

## 2.73.2

### Patch Changes

- fix helpers

## 2.73.1

### Patch Changes

- eb082c1: fix locale input

## 2.73.0

### Minor Changes

- form intl provider should be providing a composable

### Patch Changes

- 6272279: expand inject helpers

## 2.72.4

### Patch Changes

- f5929b7: integrate delayed clientFor

## 2.72.3

### Patch Changes

- add missing i18n key

## 2.72.2

### Patch Changes

- b26833d: improve inputs

## 2.72.1

### Patch Changes

- 76a1b35: fix: namespace

## 2.72.0

### Minor Changes

- a380576: feat: add support for passing the current client to query invalidation

## 2.71.0

### Minor Changes

- f9b5fcd: allow overriding the i18nkey

## 2.70.1

### Patch Changes

- 03935b8: fix: mutation query invalidation options

## 2.70.0

### Minor Changes

- 3d49d81: update packages

### Patch Changes

- Updated dependencies [3d49d81]
  - effect-app@3.6.0

## 2.69.2

### Patch Changes

- fix missing

## 2.69.1

### Patch Changes

- 08ecb10: expose "Command"

## 2.69.0

### Minor Changes

- b104088: add new helpers and move old to legacy

## 2.68.0

### Minor Changes

- a0b1ba3: separate static commander so that we can access these outside vue context

## 2.67.7

### Patch Changes

- fix type

## 2.67.6

### Patch Changes

- fix types

## 2.67.5

### Patch Changes

- 255d541: fix

## 2.67.4

### Patch Changes

- 9c37e48: fix vue query select

## 2.67.3

### Patch Changes

- 4665145: add missing

## 2.67.2

### Patch Changes

- 189219b: context, context, context

## 2.67.1

### Patch Changes

- 68135fb: carry id

## 2.67.0

### Minor Changes

- 68e91c9: rename `name` to `id`
- 68e91c9: support also effect function with id

### Patch Changes

- Updated dependencies [68e91c9]
  - effect-app@3.5.0

## 2.66.0

### Minor Changes

- 923f0d8: improve defaultFailureMessageHandler

### Patch Changes

- Updated dependencies [923f0d8]
  - effect-app@3.4.0

## 2.65.0

### Minor Changes

- 6c1d4ae: improve: try to adjust the Form onSubmit props so that they are more ergonomic to bind to

### Patch Changes

- effect-app@3.3.7

## 2.64.2

### Patch Changes

- ceedc93: fix typos

## 2.64.1

### Patch Changes

- 87bbd76: nongen

## 2.64.0

### Minor Changes

- 8d5a320: add alt2 for testing

## 2.63.1

### Patch Changes

- 7a20d60: enable cls

## 2.63.0

### Minor Changes

- 2dcfc4b: enhance Command with id/namespace/namespaced

## 2.62.1

### Patch Changes

- 30f967e: expose defaultFailureMessageHandler

## 2.62.0

### Minor Changes

- f2b00e9: improve CommandContext

## 2.61.4

### Patch Changes

- a8b7074: fix WithToast.handle

## 2.61.3

### Patch Changes

- 1fc3d2c: expand withToast with effect support

## 2.61.2

### Patch Changes

- 2c48e28: enable updating command name
- 2c48e28: override action name

## 2.61.1

### Patch Changes

- f42d895: pass action to toast too

## 2.61.0

### Minor Changes

- 83f3df4: pass args to Commmand.withDefaultToast

## 2.60.10

### Patch Changes

- dedf2e6: say my name

## 2.60.9

### Patch Changes

- Updated dependencies [4000c95]
  - effect-app@3.3.7

## 2.60.8

### Patch Changes

- 41fcc23: add experimental wrap
- 84f8ec7: make name a const and available on Command out

## 2.60.7

### Patch Changes

- mm

## 2.60.6

### Patch Changes

- c81662b: bs

## 2.60.5

### Patch Changes

- f

## 2.60.4

### Patch Changes

- toast

## 2.60.3

### Patch Changes

- 6a7e256: dbg log

## 2.60.2

### Patch Changes

- fcdc19f: weird interruption issue

## 2.60.1

### Patch Changes

- 515992c: fix toast interruption hopefully.

## 2.60.0

### Minor Changes

- 83207fc: improve nuxt use

## 2.59.8

### Patch Changes

- 48e4c52: remove type aware rule

## 2.59.7

### Patch Changes

- f443974: simpler

## 2.59.6

### Patch Changes

- 310747d: expose

## 2.59.5

### Patch Changes

- 5951e0a: expose runtime

## 2.59.4

### Patch Changes

- 75327b5: fix overloads

## 2.59.3

### Patch Changes

- 9038ca5: fix query types

## 2.59.2

### Patch Changes

- 8096576: new eslint shared config package
- Updated dependencies [8096576]
  - effect-app@3.3.6

## 2.59.1

### Patch Changes

- d731abf: fix: Promise return

## 2.59.0

### Minor Changes

- 52f9ef9: curry query api

## 2.58.2

### Patch Changes

- Updated dependencies [47e83ca]
  - effect-app@3.3.5

## 2.58.1

### Patch Changes

- fix typo

## 2.58.0

### Minor Changes

- 338ba96: use query

## 2.57.0

### Minor Changes

- 4462bb1: cleanup toast and mapHandler legacy

## 2.56.4

### Patch Changes

- fix typo

## 2.56.3

### Patch Changes

- 5b383d9: implement dispose interfaces

## 2.56.2

### Patch Changes

- 8b2fe5f: fup

## 2.56.1

### Patch Changes

- adbb1fa: workaround

## 2.56.0

### Minor Changes

- ebab424: unify composable api
- 1ed35c9: move useUnsafeMutation

### Patch Changes

- 3a6c0cb: handle deprecations

## 2.55.10

### Patch Changes

- 042746b: read cc action dynamically

## 2.55.9

### Patch Changes

- cf3ebe0: update packages

## 2.55.8

### Patch Changes

- 5e4a12b: fix

## 2.55.7

### Patch Changes

- 716909c: experiment

## 2.55.6

### Patch Changes

- 18546b5: compose test

## 2.55.5

### Patch Changes

- Updated dependencies [f9aee77]
  - effect-app@3.3.4

## 2.55.4

### Patch Changes

- f6a3328: export base eslint files so that we import them in projects
- Updated dependencies [f6a3328]
  - effect-app@3.3.3

## 2.55.3

### Patch Changes

- f5da9d0: update packages
- Updated dependencies [f5da9d0]
  - effect-app@3.3.2

## 2.55.2

### Patch Changes

- Updated dependencies [d670d5a]
  - effect-app@3.3.1

## 2.55.1

### Patch Changes

- 1dae3ab: fix: use Exit so we don't blow up in native event handlers when extracting a Promise.

## 2.55.0

### Minor Changes

- 5330e82: cleanup Command.

## 2.54.5

### Patch Changes

- Updated dependencies [d50dfe6]
  - effect-app@3.3.0

## 2.54.4

### Patch Changes

- a73193a: fix toast

## 2.54.3

### Patch Changes

- fix type

## 2.54.2

### Patch Changes

- 667a106: enable override

## 2.54.1

### Patch Changes

- 52cd239: fix type

## 2.54.0

### Minor Changes

- 60e4105: enhance toasts.

## 2.53.4

### Patch Changes

- 8cb893c: dprint rules the world
- Updated dependencies [8cb893c]
  - effect-app@3.2.4

## 2.53.3

### Patch Changes

- 714a4e8: support non-gen

## 2.53.2

### Patch Changes

- 503f333: fix: missing R support for withDefaultToast

## 2.53.1

### Patch Changes

- b74ec82: enable formatMessage accessor

## 2.53.0

### Minor Changes

- 0bacecb: cleanup naming

## 2.52.9

### Patch Changes

- 58a2740: add missing confirm

## 2.52.8

### Patch Changes

- 24554d1: cleanup

## 2.52.7

### Patch Changes

- ae9e363: cleanup Commander and add helper for form submit

## 2.52.6

### Patch Changes

- 9d16aa4: use reactive and introduce handle and handleSubmit

## 2.52.5

### Patch Changes

- 02a2cd3: improve command implementation

## 2.52.4

### Patch Changes

- a02c7db: fix arg access

## 2.52.3

### Patch Changes

- 85c7b34: fix: unary

## 2.52.2

### Patch Changes

- ff81b46: fix typo

## 2.52.1

### Patch Changes

- 5157716: improve experimental, fix span stack, add alt implementation for useCommand.

## 2.52.0

### Minor Changes

- 6f64811: add experimental Command helper

## 2.51.18

### Patch Changes

- fix void in asResult R.

## 2.51.17

### Patch Changes

- f101ef0: upgrade ea
- Updated dependencies [f101ef0]
  - effect-app@3.2.3

## 2.51.16

### Patch Changes

- 33f100d: finalize new cli
- Updated dependencies [33f100d]
  - effect-app@3.2.2

## 2.51.15

### Patch Changes

- c12a49b: effect app cli to effect cli
- Updated dependencies [c12a49b]
  - effect-app@3.2.1

## 2.51.14

### Patch Changes

- Updated dependencies [bd12e89]
  - effect-app@3.2.0

## 2.51.13

### Patch Changes

- bump

## 2.51.12

### Patch Changes

- 41352d8: refactor: remove internal usage of namespace/type collission.
- Updated dependencies [1e4de39]
- Updated dependencies [41352d8]
  - effect-app@3.1.0

## 2.51.11

### Patch Changes

- Updated dependencies [ce91007]
  - effect-app@3.0.10

## 2.51.10

### Patch Changes

- 46f614a: feat: add useUpdateQuery

## 2.51.9

### Patch Changes

- Updated dependencies [ea6380f]
  - effect-app@3.0.9

## 2.51.8

### Patch Changes

- Updated dependencies [3543bfb]
  - effect-app@3.0.8

## 2.51.7

### Patch Changes

- 4643ee7: Simplify return type

## 2.51.6

### Patch Changes

- ac58cfb: chore update
- 48efb4d: Fixes return type of useSafeQuery

## 2.51.5

### Patch Changes

- Updated dependencies [d42afe6]
  - effect-app@3.0.7

## 2.51.4

### Patch Changes

- Updated dependencies [868eab6]
  - effect-app@3.0.6

## 2.51.3

### Patch Changes

- Updated dependencies [182ca78]
  - effect-app@3.0.5

## 2.51.2

### Patch Changes

- Updated dependencies [bc68d9f]
  - effect-app@3.0.4

## 2.51.1

### Patch Changes

- fix

## 2.50.7

### Patch Changes

- 715dd12: fix: missing span for useUnsafeMutation
- Updated dependencies [c31423a]
  - effect-app@3.0.3

## 2.50.6

### Patch Changes

- 4995794: fix query.ts enabled options

## 2.50.5

### Patch Changes

- Updated dependencies [88bb989]
  - effect-app@3.0.2

## 2.50.4

### Patch Changes

- Updated dependencies [74c28d1]
  - effect-app@3.0.1

## 2.50.3

### Patch Changes

- Updated dependencies [3e4c45d]
  - effect-app@3.0.0

## 2.50.2

### Patch Changes

- Updated dependencies [db2b575]
  - effect-app@2.56.0

## 2.50.1

### Patch Changes

- Updated dependencies [37eb29a]
  - effect-app@2.55.0

## 2.50.0

### Minor Changes

- fup

## 2.49.1

### Patch Changes

- Updated dependencies [dd30471]
  - effect-app@2.54.3

## 2.49.0

### Minor Changes

- 1960261: switch to @effect-atom from rx.

## 2.48.0

### Minor Changes

- f88f046: sentry 10

## 2.47.2

### Patch Changes

- Updated dependencies [79ffd88]
  - effect-app@2.54.2

## 2.47.1

### Patch Changes

- Updated dependencies [9f90266]
  - effect-app@2.54.1

## 2.47.0

### Minor Changes

- 0f2b2cf: update packages

### Patch Changes

- Updated dependencies [0f2b2cf]
  - effect-app@2.54.0

## 2.46.8

### Patch Changes

- Updated dependencies [fa2c8d0]
  - effect-app@2.53.1

## 2.46.7

### Patch Changes

- Updated dependencies [5c51597]
  - effect-app@2.53.0

## 2.46.6

### Patch Changes

- Updated dependencies [244f84d]
  - effect-app@2.52.1

## 2.46.5

### Patch Changes

- Updated dependencies [99cf15f]
  - effect-app@2.52.0

## 2.46.4

### Patch Changes

- Updated dependencies [54dd59a]
  - effect-app@2.51.0

## 2.46.3

### Patch Changes

- bb142a1: something about options and enabled that's behind a () => now

## 2.46.2

### Patch Changes

- Updated dependencies [0d33085]
  - effect-app@2.50.2

## 2.46.1

### Patch Changes

- build fix
- Updated dependencies
  - effect-app@2.50.1

## 2.46.0

### Minor Changes

- 0a82e7f: update packages

### Patch Changes

- Updated dependencies [0a82e7f]
  - effect-app@2.50.0

## 2.45.4

### Patch Changes

- Updated dependencies [a36ceed]
  - effect-app@2.49.0

## 2.45.3

### Patch Changes

- Updated dependencies [8bb246b]
  - effect-app@2.48.0

## 2.45.2

### Patch Changes

- Updated dependencies
  - effect-app@2.47.2

## 2.45.1

### Patch Changes

- Updated dependencies
  - effect-app@2.47.1

## 2.45.0

### Minor Changes

- d29cb1b: refactor: drop optional identifier for Schema classes.

### Patch Changes

- 4ae597d: update packages
- Updated dependencies [d29cb1b]
  - effect-app@2.47.0

## 2.44.2

### Patch Changes

- b095bb5: tscp
- Updated dependencies [b095bb5]
  - effect-app@2.46.1

## 2.44.1

### Patch Changes

- Updated dependencies [ba4ad65]
  - effect-app@2.46.0

## 2.44.0

### Minor Changes

- 2c217ce: update packages

### Patch Changes

- Updated dependencies [2c217ce]
  - effect-app@2.45.0

## 2.43.4

### Patch Changes

- Updated dependencies [55da9e7]
  - effect-app@2.44.0

## 2.43.3

### Patch Changes

- b771967: update packages
- Updated dependencies [b771967]
  - effect-app@2.43.3

## 2.43.2

### Patch Changes

- Updated dependencies [aec6960]
  - effect-app@2.43.2

## 2.43.1

### Patch Changes

- Updated dependencies [a2e1e1e]
  - effect-app@2.43.1

## 2.43.0

### Minor Changes

- eac9c67: update packages

### Patch Changes

- Updated dependencies [eac9c67]
  - effect-app@2.43.0

## 2.42.2

### Patch Changes

- 49d93a5: update packages
- Updated dependencies [49d93a5]
  - effect-app@2.42.1

## 2.42.1

### Patch Changes

- Updated dependencies [ba96171]
  - effect-app@2.42.0

## 2.42.0

### Minor Changes

- b1d4af4: housekeeping: update packages

### Patch Changes

- Updated dependencies [b1d4af4]
  - effect-app@2.41.0

## 2.41.2

### Patch Changes

- fd4985d: update rx

## 2.41.1

### Patch Changes

- Updated dependencies [0230385]
  - effect-app@2.40.1

## 2.41.0

### Minor Changes

- 8cb33d5: update packages

### Patch Changes

- Updated dependencies [8cb33d5]
  - effect-app@2.40.0

## 2.40.1

### Patch Changes

- d3b05cb: update packages
- 1e1f32b: housekeeping: update packages
- Updated dependencies [d3b05cb]
- Updated dependencies [4627c7b]
- Updated dependencies [1e1f32b]
  - effect-app@2.39.1

## 2.40.0

### Minor Changes

- bdc9d5c: feat: add support for skippable namespaces in query keys

### Patch Changes

- Updated dependencies [bdc9d5c]
  - effect-app@2.39.0

## 2.39.9

### Patch Changes

- 8b7fdbe: update packages
- Updated dependencies [8b7fdbe]
  - effect-app@2.38.5

## 2.39.8

### Patch Changes

- Updated dependencies
  - effect-app@2.38.4

## 2.39.7

### Patch Changes

- update packages
- Updated dependencies
  - effect-app@2.38.3

## 2.39.6

### Patch Changes

- 0fcab38: update packages
- Updated dependencies [c0ed28a]
- Updated dependencies [0fcab38]
  - effect-app@2.38.2

## 2.39.5

### Patch Changes

- Updated dependencies [cd15a8e]
  - effect-app@2.38.1

## 2.39.4

### Patch Changes

- Updated dependencies [81479bf]
  - effect-app@2.38.0

## 2.39.3

### Patch Changes

- 7bedb13: updates
- Updated dependencies [7bedb13]
  - effect-app@2.37.1

## 2.39.2

### Patch Changes

- ccd8b39: improve fail message

## 2.39.1

### Patch Changes

- 8416042: more error filter

## 2.39.0

### Minor Changes

- 14ea804: housekeeping: update packages

### Patch Changes

- Updated dependencies [14ea804]
  - effect-app@2.37.0

## 2.38.1

### Patch Changes

- 4c8dfb4: update packages
- Updated dependencies [4c8dfb4]
  - effect-app@2.36.1

## 2.38.0

### Minor Changes

- 7fa3182: feat: enable passing of span through meta for queries. use it to set parentspan for invalidate and refetch queries.
- f76ff02: update packages

## 2.37.0

### Minor Changes

- e42d5fb: update to effect 3.14 with native rpc2

### Patch Changes

- Updated dependencies [e42d5fb]
  - effect-app@2.36.0

## 2.36.5

### Patch Changes

- fc94f82: fix: catch FiberFailure and unwrap.

## 2.36.4

### Patch Changes

- 92e02a0: improve: add error logging details

## 2.36.3

### Patch Changes

- 0918da6: fix suspense

## 2.36.2

### Patch Changes

- Updated dependencies [f30b57e]
- Updated dependencies [f38e31f]
  - effect-app@2.35.0

## 2.36.1

### Patch Changes

- 771ac45: update packages
- Updated dependencies [771ac45]
- Updated dependencies [64d3a54]
  - effect-app@2.34.0

## 2.36.0

### Minor Changes

- f5eeccb: feat: add useSafeSuspenseQuery

## 2.35.0

### Minor Changes

- 72b92d9: form: add Refinement support

## 2.34.2

### Patch Changes

- a4a73e3: change typeerror failed to fetch level to info

## 2.34.1

### Patch Changes

- 0e27176: Change AbortError level to info
- 36996ed: housekeeping: update packages
- Updated dependencies [36996ed]
  - effect-app@2.33.1

## 2.34.0

### Minor Changes

- 1e88a86: improve error handled marking

### Patch Changes

- Updated dependencies [1e88a86]
  - effect-app@2.33.0

## 2.33.0

### Minor Changes

- e6f75b6: cleanup mutation helpers

### Patch Changes

- 63e966a: update packages
- Updated dependencies [63e966a]
  - effect-app@2.32.3

## 2.32.0

### Minor Changes

- revert number locale change

## 2.31.0

### Minor Changes

- e1d35ed: improve: prepare number strings from german locale for parse as int/float

## 2.30.6

### Patch Changes

- Updated dependencies [96158a1]
  - effect-app@2.32.2

## 2.30.5

### Patch Changes

- Updated dependencies [a42d5a6]
  - effect-app@2.32.1

## 2.30.4

### Patch Changes

- Updated dependencies [bca03c7]
  - effect-app@2.32.0

## 2.30.3

### Patch Changes

- Updated dependencies [24417c7]
  - effect-app@2.31.1

## 2.30.2

### Patch Changes

- 5824b33: move error level handling to app

## 2.30.1

### Patch Changes

- Updated dependencies [9ebae95]
  - effect-app@2.31.0

## 2.30.0

### Minor Changes

- 8be2984: housekeeping: update packages

### Patch Changes

- Updated dependencies [10a8adf]
- Updated dependencies [8be2984]
  - effect-app@2.30.0

## 2.29.0

### Minor Changes

- 7a4d393: report errors anyway to Sentry but with lower severity. add log namespace annotations.

### Patch Changes

- Updated dependencies [7a4d393]
  - effect-app@2.29.0

## 2.28.1

### Patch Changes

- 3220637: cleanup

## 2.28.0

### Minor Changes

- 32730a4: improve error reporting

### Patch Changes

- Updated dependencies [32730a4]
  - effect-app@2.28.0

## 2.27.1

### Patch Changes

- 19ebea5: bs

## 2.27.0

### Minor Changes

- bs

## 2.26.0

### Minor Changes

- a661857: who catches the error catcher?

## 2.25.0

### Minor Changes

- 9b2e385: update packages

### Patch Changes

- Updated dependencies [9b2e385]
  - effect-app@2.27.0

## 2.24.3

### Patch Changes

- Updated dependencies [02c4141]
  - effect-app@2.26.3

## 2.24.2

### Patch Changes

- Updated dependencies [411c3d5]
  - effect-app@2.26.2

## 2.24.1

### Patch Changes

- Updated dependencies [709c9cc]
  - effect-app@2.26.1

## 2.24.0

### Minor Changes

- 2d0ad81: update packages

### Patch Changes

- Updated dependencies [2d0ad81]
  - effect-app@2.26.0

## 2.23.2

### Patch Changes

- Updated dependencies [f597755]
  - effect-app@2.25.0

## 2.23.1

### Patch Changes

- 9d11dfb: housekeeping: update packages
- Updated dependencies [9d11dfb]
  - effect-app@2.24.3

## 2.23.0

### Minor Changes

- 9185c11: add "asResult"

## 2.22.0

### Minor Changes

- e0855e9: Added `useAndHandleMutationResult` that returns the Result unwrapped instead of `useAndHandleMutation` simplified version

## 2.21.1

### Patch Changes

- 709203d: fix: initial mutation state

## 2.21.0

### Minor Changes

- e4153cd: replace "MutationResult" with "Result"

## 2.20.1

### Patch Changes

- Updated dependencies [42e6776]
  - effect-app@2.24.2

## 2.20.0

### Minor Changes

- 936b25e: fix: missing isLoading state for form, to block while validating, and submitting.

### Patch Changes

- ab9d1ea: housekeeping: update packages
- Updated dependencies [469f28d]
- Updated dependencies [ab9d1ea]
  - effect-app@2.24.1

## 2.19.4

### Patch Changes

- Updated dependencies [3fa0eda]
  - effect-app@2.24.0

## 2.19.3

### Patch Changes

- fix missing exports

## 2.19.2

### Patch Changes

- Updated dependencies [1c3af52]
  - effect-app@2.23.2

## 2.19.1

### Patch Changes

- Updated dependencies [93e88c2]
  - effect-app@2.23.1

## 2.19.0

### Minor Changes

- c8ebfb4: update packages

### Patch Changes

- Updated dependencies [c8ebfb4]
  - effect-app@2.23.0

## 2.18.0

### Minor Changes

- 67023f8: kill \_cjs

### Patch Changes

- Updated dependencies [67023f8]
  - effect-app@2.22.0

## 2.17.4

### Patch Changes

- Updated dependencies [b1396c9]
  - effect-app@2.21.0

## 2.17.3

### Patch Changes

- 9f504c6: update packages
- Updated dependencies [9f504c6]
- Updated dependencies [3388736]
  - effect-app@2.20.0

## 2.17.2

### Patch Changes

- 62add86: fix

## 2.17.1

### Patch Changes

- 094eb02: workaround: fall back to existing data

## 2.17.0

### Minor Changes

- 3d3f270: fix: useSafeQuery should have optional value if no initialData.

### Patch Changes

- Updated dependencies [47eb94e]
  - effect-app@2.19.5

## 2.16.3

### Patch Changes

- Updated dependencies
  - effect-app@2.19.4

## 2.16.2

### Patch Changes

- 750b46a: update packages
- Updated dependencies [750b46a]
  - effect-app@2.19.3

## 2.16.1

### Patch Changes

- 1bfc3d8: update packages
- Updated dependencies [1bfc3d8]
  - effect-app@2.19.2

## 2.16.0

### Minor Changes

- 4a211b6: improve: add mapHandler to useSafeMutation options.

### Patch Changes

- 465ec78: fix: invalidate cache should also happen on invalidation

## 2.15.2

### Patch Changes

- 331b3b5: fix missing exports

## 2.15.1

### Patch Changes

- e1f3850: fix typos

## 2.15.0

### Minor Changes

- fc11754: remove obsolete onSuccess
- 31574cc: drop client1
- 73af8be: Cleanup legacy
- adef1a5: add: useAndHandleMutationSilently and useAndHandleMutationCustom

### Patch Changes

- 5ef6481: update packages
- Updated dependencies [5ef6481]
  - effect-app@2.19.1

## 2.14.0

### Minor Changes

- 29a1a65: update packages

### Patch Changes

- Updated dependencies [29a1a65]
  - effect-app@2.19.0

## 2.13.1

### Patch Changes

- Updated dependencies [fe7783b]
  - effect-app@2.18.0

## 2.13.0

### Minor Changes

- d84aef7: update packages

### Patch Changes

- Updated dependencies [47a543b]
- Updated dependencies [d84aef7]
  - effect-app@2.17.0

## 2.12.0

### Minor Changes

- fix: input-less action is just an effect.

## 2.11.0

### Minor Changes

- cc2c43e: update packages

### Patch Changes

- Updated dependencies [cc2c43e]
  - effect-app@2.16.0

## 2.10.0

### Minor Changes

- 22d32f6: remove useless thunk

## 2.9.1

### Patch Changes

- Updated dependencies
  - effect-app@2.15.0

## 2.9.0

### Minor Changes

- a30da33: improve: cleanup client legacy

### Patch Changes

- Updated dependencies [a30da33]
- Updated dependencies [9301abb]
  - effect-app@2.14.0

## 2.8.0

### Minor Changes

- 31030a7: improve: invalidate cache also on mutation error.

## 2.7.3

### Patch Changes

- 125e2ea: update packages
- Updated dependencies [125e2ea]
  - effect-app@2.13.3

## 2.7.2

### Patch Changes

- Updated dependencies [54f700f]
  - effect-app@2.13.2

## 2.7.1

### Patch Changes

- 0feb32c: update packages
- Updated dependencies [0feb32c]
  - effect-app@2.13.1

## 2.7.0

### Minor Changes

- bump

### Patch Changes

- Updated dependencies
  - effect-app@2.13.0

## 2.6.3

### Patch Changes

- Updated dependencies [82363f6]
  - effect-app@2.12.0
- c7c76b4: update packages
- Updated dependencies [c7c76b4]
  - effect-app@2.11.2

## 2.6.2

### Patch Changes

- c971d73: update packages
- Updated dependencies [c971d73]
  - effect-app@2.11.1

## 2.6.1

### Patch Changes

- 4941599: fix: don't silence interrupts when not only interrupted

## 2.6.0

### Minor Changes

- update

### Patch Changes

- Updated dependencies
  - effect-app@2.11.0

## 2.5.0

### Minor Changes

- f19762b: update packages

### Patch Changes

- Updated dependencies [f19762b]
  - effect-app@2.10.0

## 2.4.7

### Patch Changes

- Updated dependencies [565d678]
  - effect-app@2.9.0

## 2.4.6

### Patch Changes

- Updated dependencies [c2fa0ed]
  - effect-app@2.8.2

## 2.4.5

### Patch Changes

- Updated dependencies [1e83e5c]
  - effect-app@2.8.1

## 2.4.4

### Patch Changes

- 412cb3d: update packages
- Updated dependencies [ba1c7fc]
- Updated dependencies [412cb3d]
  - effect-app@2.8.0

## 2.4.3

### Patch Changes

- 4026520: fix

## 2.4.2

### Patch Changes

- 198f668: fix

## 2.4.1

### Patch Changes

- m

## 2.4.0

### Minor Changes

- 590e5bf: update packages

### Patch Changes

- Updated dependencies [590e5bf]
  - effect-app@2.7.0
  - @effect-app/vue@2.4.0

## 2.3.1

### Patch Changes

- ac2cd3a: improve: support initialData so that the latest value is not a union with undefined
- Updated dependencies [ac2cd3a]
  - @effect-app/vue@2.3.1

## 2.3.0

### Minor Changes

- d4ab73f: update packages

### Patch Changes

- Updated dependencies [d4ab73f]
  - effect-app@2.6.0
  - @effect-app/vue@2.3.0

## 2.2.6

### Patch Changes

- c0635d2: restore onSuccess but marked as deprecated
- Updated dependencies [c0635d2]
  - @effect-app/vue@2.2.6

## 2.2.5

### Patch Changes

- f76dbde: suppress to impress
- Updated dependencies [f76dbde]
  - @effect-app/vue@2.2.5

## 2.2.4

### Patch Changes

- 903eb96: fix: suppressSuccessToast
- Updated dependencies [903eb96]
  - @effect-app/vue@2.2.4

## 2.2.3

### Patch Changes

- 19ea035: update packages
- Updated dependencies [19ea035]
  - effect-app@2.5.2
  - @effect-app/vue@2.2.3

## 2.2.2

### Patch Changes

- 724a1a8: error bs
- Updated dependencies [724a1a8]
  - effect-app@2.5.1
  - @effect-app/vue@2.2.2

## 2.2.1

### Patch Changes

- Updated dependencies [e95cab7]
  - effect-app@2.5.0
  - @effect-app/vue@2.2.1

## 2.2.0

### Minor Changes

- d5623a6: update packages

### Patch Changes

- Updated dependencies [d5623a6]
  - effect-app@2.4.0
  - @effect-app/vue@2.2.0

## 2.1.0

### Minor Changes

- 9ef18f6: adapt Prelude workaround

### Patch Changes

- Updated dependencies [9ef18f6]
- Updated dependencies [9ef18f6]
  - effect-app@2.3.0
  - @effect-app/vue@2.1.0

## 2.0.6

### Patch Changes

- f68dbd2: update packages
- Updated dependencies [f68dbd2]
  - effect-app@2.2.1
  - @effect-app/vue@2.0.6

## 2.0.5

### Patch Changes

- Updated dependencies [02c3f55]
  - effect-app@2.2.0
  - @effect-app/vue@2.0.5

## 2.0.4

### Patch Changes

- Updated dependencies
  - effect-app@2.1.1
  - @effect-app/vue@2.0.4

## 2.0.3

### Patch Changes

- Updated dependencies [a34ba2a]
  - effect-app@2.1.0
  - @effect-app/vue@2.0.3

## 2.0.2

### Patch Changes

- Updated dependencies [25b154d]
  - effect-app@2.0.2
  - @effect-app/vue@2.0.2

## 2.0.1

### Patch Changes

- Updated dependencies [39e4f3d]
  - effect-app@2.0.1
  - @effect-app/vue@2.0.1

## 2.0.0

### Major Changes

- 13abe12: refactor: merge core into prelude

### Patch Changes

- Updated dependencies [13abe12]
  - effect-app@2.0.0
  - @effect-app/vue@2.0.0

## 1.29.0

### Minor Changes

- d0471b1: refactor: merge @effect-app/schema into core

### Patch Changes

- Updated dependencies [d0471b1]
  - effect-app@1.32.0
  - @effect-app/core@1.19.0
  - @effect-app/vue@1.29.0

## 1.28.0

### Minor Changes

- 3872061: migrate to effect/Schema

### Patch Changes

- Updated dependencies [3872061]
  - effect-app@1.31.0
  - @effect-app/schema@1.20.0
  - @effect-app/core@1.18.0
  - @effect-app/vue@1.28.0

## 1.27.2

### Patch Changes

- 9392073: fix legacy client Operation error handling
- Updated dependencies [9392073]
  - @effect-app/vue@1.27.2

## 1.27.1

### Patch Changes

- ff78ff4: cleanup
- Updated dependencies [ff78ff4]
  - @effect-app/vue@1.27.1

## 1.27.0

### Minor Changes

- 7117b61: improve form integration for client2

### Patch Changes

- Updated dependencies [7117b61]
  - @effect-app/vue@1.27.0

## 1.26.17

### Patch Changes

- fix
- Updated dependencies
  - @effect-app/vue@1.26.17

## 1.26.16

### Patch Changes

- e836dcc: cleanup
- Updated dependencies [e836dcc]
  - effect-app@1.30.5
  - @effect-app/vue@1.26.16

## 1.26.15

### Patch Changes

- fix
- Updated dependencies
  - @effect-app/vue@1.26.15

## 1.26.14

### Patch Changes

- cleanup
- Updated dependencies
  - @effect-app/vue@1.26.14

## 1.26.13

### Patch Changes

- 0eac9da: improve: Operation error handling
- Updated dependencies [0eac9da]
  - effect-app@1.30.4
  - @effect-app/vue@1.26.13

## 1.26.12

### Patch Changes

- proper handle exit
- Updated dependencies
  - @effect-app/vue@1.26.12

## 1.26.11

### Patch Changes

- fix type
- Updated dependencies
  - @effect-app/vue@1.26.11

## 1.26.10

### Patch Changes

- 25f1228: fix type
- Updated dependencies [25f1228]
  - @effect-app/vue@1.26.10

## 1.26.9

### Patch Changes

- 4a814f5: improve error report
- Updated dependencies [4a814f5]
  - effect-app@1.30.3
  - @effect-app/vue@1.26.9

## 1.26.8

### Patch Changes

- cda1477: update packages
- Updated dependencies [cda1477]
  - effect-app@1.30.2
  - @effect-app/schema@1.19.1
  - @effect-app/core@1.17.1
  - @effect-app/vue@1.26.8

## 1.26.7

### Patch Changes

- 4e91ed0: use ShallowRef
- Updated dependencies [4e91ed0]
  - @effect-app/vue@1.26.7

## 1.26.6

### Patch Changes

- 021c4ea: fix Runtime issue - no tracing, etc
- Updated dependencies [021c4ea]
  - @effect-app/vue@1.26.6

## 1.26.5

### Patch Changes

- fix
- Updated dependencies
  - @effect-app/vue@1.26.5

## 1.26.4

### Patch Changes

- fix
- Updated dependencies
  - @effect-app/vue@1.26.4

## 1.26.3

### Patch Changes

- simplify
- Updated dependencies
  - @effect-app/vue@1.26.3

## 1.26.2

### Patch Changes

- cleanup
- Updated dependencies
  - effect-app@1.30.1
  - @effect-app/vue@1.26.2

## 1.26.1

### Patch Changes

- fix mutation api
- Updated dependencies
  - @effect-app/vue@1.26.1

## 1.26.0

### Minor Changes

- a4c0f16: play with effect helpers

### Patch Changes

- Updated dependencies [a4c0f16]
  - @effect-app/vue@1.26.0

## 1.25.2

### Patch Changes

- Updated dependencies [c069b8e]
  - effect-app@1.30.0
  - @effect-app/vue@1.25.2

## 1.25.1

### Patch Changes

- Updated dependencies [3d4e45a]
  - effect-app@1.29.0
  - @effect-app/vue@1.25.1

## 1.25.0

### Minor Changes

- update packages

### Patch Changes

- Updated dependencies
  - effect-app@1.28.0
  - @effect-app/schema@1.19.0
  - @effect-app/core@1.17.0
  - @effect-app/vue@1.25.0

## 1.24.0

### Minor Changes

- 9ddb31b: update packages

### Patch Changes

- Updated dependencies [9ddb31b]
  - effect-app@1.27.0
  - @effect-app/schema@1.18.0
  - @effect-app/core@1.16.0
  - @effect-app/vue@1.24.0

## 1.23.2

### Patch Changes

- accept ref
- Updated dependencies
  - @effect-app/vue@1.23.2

## 1.23.1

### Patch Changes

- fix order
- Updated dependencies
  - @effect-app/vue@1.23.1

## 1.23.0

### Minor Changes

- 826d1df: refactor: remove global runtime

### Patch Changes

- Updated dependencies [826d1df]
  - @effect-app/vue@1.23.0

## 1.22.5

### Patch Changes

- d9e027a: update packages
- Updated dependencies [d9e027a]
  - @effect-app/vue@1.22.5

## 1.22.4

### Patch Changes

- export
- Updated dependencies
  - @effect-app/vue@1.22.4

## 1.22.3

### Patch Changes

- port
- Updated dependencies
  - @effect-app/vue@1.22.3

## 1.22.2

### Patch Changes

- port enhancements
- Updated dependencies
  - @effect-app/vue@1.22.2

## 1.22.1

### Patch Changes

- mm
- Updated dependencies
  - @effect-app/vue@1.22.1

## 1.22.0

### Minor Changes

- add messages

### Patch Changes

- Updated dependencies
  - @effect-app/vue@1.22.0

## 1.21.4

### Patch Changes

- fix
- Updated dependencies
  - @effect-app/vue@1.21.4

## 1.21.3

### Patch Changes

- fix
- Updated dependencies
  - @effect-app/vue@1.21.3

## 1.21.2

### Patch Changes

- fix
- Updated dependencies
  - @effect-app/vue@1.21.2

## 1.21.1

### Patch Changes

- fup
- Updated dependencies
  - @effect-app/vue@1.21.1

## 1.21.0

### Minor Changes

- f8e0f0f: extract client from boilerplate into libs.

### Patch Changes

- Updated dependencies [f8e0f0f]
  - @effect-app/vue@1.21.0

## 1.20.8

### Patch Changes

- Updated dependencies [0ea3023]
  - effect-app@1.26.8
  - @effect-app/core@1.15.8
  - @effect-app/vue@1.20.8
  - @effect-app/schema@1.17.8

## 1.20.7

### Patch Changes

- Updated dependencies
  - @effect-app/core@1.15.7
  - effect-app@1.26.7
  - @effect-app/schema@1.17.7
  - @effect-app/vue@1.20.7

## 1.20.6

### Patch Changes

- Updated dependencies [c57fd1b]
  - @effect-app/core@1.15.6
  - effect-app@1.26.6
  - @effect-app/schema@1.17.6
  - @effect-app/vue@1.20.6

## 1.20.5

### Patch Changes

- Updated dependencies
  - @effect-app/core@1.15.5
  - effect-app@1.26.5
  - @effect-app/schema@1.17.5
  - @effect-app/vue@1.20.5

## 1.20.4

### Patch Changes

- Updated dependencies
  - @effect-app/core@1.15.4
  - effect-app@1.26.4
  - @effect-app/schema@1.17.4
  - @effect-app/vue@1.20.4

## 1.20.3

### Patch Changes

- Updated dependencies
  - @effect-app/core@1.15.3
  - effect-app@1.26.3
  - @effect-app/schema@1.17.3
  - @effect-app/vue@1.20.3

## 1.20.2

### Patch Changes

- Updated dependencies [56b764d]
  - @effect-app/core@1.15.2
  - effect-app@1.26.2
  - @effect-app/schema@1.17.2
  - @effect-app/vue@1.20.2

## 1.20.1

### Patch Changes

- Updated dependencies [56df0f3]
  - @effect-app/core@1.15.1
  - effect-app@1.26.1
  - @effect-app/schema@1.17.1
  - @effect-app/vue@1.20.1

## 1.20.0

### Minor Changes

- 0effd97: update packages

### Patch Changes

- Updated dependencies [0effd97]
  - effect-app@1.26.0
  - @effect-app/schema@1.17.0
  - @effect-app/core@1.15.0
  - @effect-app/vue@1.20.0

## 1.19.2

### Patch Changes

- Updated dependencies [a2ac359]
  - effect-app@1.25.0
  - @effect-app/core@1.14.0
  - @effect-app/vue@1.19.2
  - @effect-app/schema@1.16.2

## 1.19.1

### Patch Changes

- Updated dependencies [61eb517]
  - @effect-app/core@1.13.1
  - effect-app@1.24.1
  - @effect-app/schema@1.16.1
  - @effect-app/vue@1.19.1

## 1.19.0

### Minor Changes

- b9b64b8: housekeeping: update packages

### Patch Changes

- Updated dependencies [b9b64b8]
  - effect-app@1.24.0
  - @effect-app/schema@1.16.0
  - @effect-app/core@1.13.0
  - @effect-app/vue@1.19.0

## 1.18.3

### Patch Changes

- Updated dependencies [16bc3b2]
  - effect-app@1.23.1
  - @effect-app/vue@1.18.3

## 1.18.2

### Patch Changes

- Updated dependencies [67a202a]
  - effect-app@1.23.0
  - @effect-app/vue@1.18.2

## 1.18.1

### Patch Changes

- Updated dependencies
  - effect-app@1.22.1
  - @effect-app/vue@1.18.1

## 1.18.0

### Minor Changes

- c2487d4: remove legacy FetchResponse

### Patch Changes

- Updated dependencies [c2487d4]
  - effect-app@1.22.0
  - @effect-app/vue@1.18.0

## 1.17.1

### Patch Changes

- Updated dependencies [66086f3]
  - effect-app@1.21.1
  - @effect-app/vue@1.17.1

## 1.17.0

### Minor Changes

- cleanup all legacy router cruft

### Patch Changes

- Updated dependencies
  - effect-app@1.21.0
  - @effect-app/schema@1.15.0
  - @effect-app/vue@1.17.0

## 1.16.1

### Patch Changes

- 2af4523: support req
- Updated dependencies [2af4523]
  - @effect-app/vue@1.16.1

## 1.16.0

### Minor Changes

- 65dcc73: update packages

### Patch Changes

- Updated dependencies [65dcc73]
  - effect-app@1.20.0
  - @effect-app/schema@1.14.0
  - @effect-app/core@1.12.0
  - @effect-app/vue@1.16.0

## 1.15.3

### Patch Changes

- bs
- Updated dependencies
  - @effect-app/vue@1.15.3

## 1.15.2

### Patch Changes

- query-key bs
- Updated dependencies
  - @effect-app/vue@1.15.2

## 1.15.1

### Patch Changes

- Updated dependencies
  - effect-app@1.19.1
  - @effect-app/vue@1.15.1

## 1.15.0

### Minor Changes

- 4d2b804: housekeeping: update packages

### Patch Changes

- Updated dependencies [4d2b804]
  - effect-app@1.19.0
  - @effect-app/schema@1.13.0
  - @effect-app/core@1.11.0
  - @effect-app/vue@1.15.0

## 1.14.6

### Patch Changes

- Updated dependencies [b670052]
  - effect-app@1.18.0
  - @effect-app/vue@1.14.6

## 1.14.5

### Patch Changes

- Updated dependencies [447cba4]
  - effect-app@1.17.5
  - @effect-app/vue@1.14.5

## 1.14.4

### Patch Changes

- Updated dependencies [550ba43]
  - effect-app@1.17.4
  - @effect-app/core@1.10.2
  - @effect-app/vue@1.14.4
  - @effect-app/schema@1.12.2

## 1.14.3

### Patch Changes

- Updated dependencies [6a3e66a]
  - effect-app@1.17.3
  - @effect-app/vue@1.14.3

## 1.14.2

### Patch Changes

- fa5ffe3: update packages
- Updated dependencies [fa5ffe3]
- Updated dependencies [13b7aa1]
  - @effect-app/vue@1.14.2
  - effect-app@1.17.2

## 1.14.1

### Patch Changes

- Updated dependencies [38c0e65]
  - effect-app@1.17.1
  - @effect-app/vue@1.14.1

## 1.14.0

### Minor Changes

- 190b139: update packages

### Patch Changes

- Updated dependencies [190b139]
  - effect-app@1.17.0
  - @effect-app/vue@1.14.0

## 1.13.1

### Patch Changes

- c710953: update packagesy
- Updated dependencies [3de8bfb]
- Updated dependencies [c710953]
  - @effect-app/core@1.10.1
  - effect-app@1.16.1
  - @effect-app/vue@1.13.1
  - @effect-app/schema@1.12.1

## 1.13.0

### Minor Changes

- 4bc6e99: update packages
- 1018e58: update packages

### Patch Changes

- Updated dependencies [4bc6e99]
- Updated dependencies [1018e58]
  - effect-app@1.16.0
  - @effect-app/schema@1.12.0
  - @effect-app/core@1.10.0
  - @effect-app/vue@1.13.0

## 1.12.6

### Patch Changes

- Updated dependencies [d9fd446]
  - effect-app@1.15.5
  - @effect-app/vue@1.12.6

## 1.12.5

### Patch Changes

- Updated dependencies [70c6222]
  - effect-app@1.15.4
  - @effect-app/vue@1.12.5

## 1.12.4

### Patch Changes

- Updated dependencies [97a0bf8]
  - effect-app@1.15.3
  - @effect-app/vue@1.12.4

## 1.12.3

### Patch Changes

- Updated dependencies [fb62f02]
  - effect-app@1.15.2
  - @effect-app/vue@1.12.3

## 1.12.2

### Patch Changes

- Updated dependencies [2b56d7e]
- Updated dependencies [73d5e0a]
  - effect-app@1.15.1
  - @effect-app/vue@1.12.2

## 1.12.1

### Patch Changes

- Updated dependencies
  - effect-app@1.15.0
  - @effect-app/vue@1.12.1

## 1.12.0

### Minor Changes

- b3d9a3e: update packages

### Patch Changes

- Updated dependencies [b3d9a3e]
  - effect-app@1.14.0
  - @effect-app/schema@1.11.0
  - @effect-app/core@1.9.0
  - @effect-app/vue@1.12.0

## 1.11.4

### Patch Changes

- d08286c: update packages
- Updated dependencies [d08286c]
  - effect-app@1.13.4
  - @effect-app/schema@1.10.1
  - @effect-app/core@1.8.1
  - @effect-app/vue@1.11.4

## 1.11.3

### Patch Changes

- 6c81e3c: improve: remove framework stacktrace location
- Updated dependencies [6c81e3c]
  - effect-app@1.13.3
  - @effect-app/vue@1.11.3

## 1.11.2

### Patch Changes

- Updated dependencies [a64695e]
  - effect-app@1.13.2
  - @effect-app/vue@1.11.2

## 1.11.1

### Patch Changes

- e5fc429: fix types
- Updated dependencies [e5fc429]
  - effect-app@1.13.1
  - @effect-app/vue@1.11.1

## 1.11.0

### Minor Changes

- c5f5223: update packages

### Patch Changes

- Updated dependencies [c5f5223]
  - effect-app@1.13.0
  - @effect-app/schema@1.10.0
  - @effect-app/core@1.8.0
  - @effect-app/vue@1.11.0

## 1.10.9

### Patch Changes

- Updated dependencies [5cb4b35]
  - @effect-app/schema@1.9.5
  - effect-app@1.12.5
  - @effect-app/vue@1.10.9

## 1.10.8

### Patch Changes

- Updated dependencies [0151436]
  - @effect-app/schema@1.9.4
  - effect-app@1.12.4
  - @effect-app/vue@1.10.8

## 1.10.7

### Patch Changes

- update packages
- Updated dependencies
  - effect-app@1.12.3
  - @effect-app/schema@1.9.3
  - @effect-app/core@1.7.5
  - @effect-app/vue@1.10.7

## 1.10.6

### Patch Changes

- e6eecd2: update packages
- Updated dependencies [e6eecd2]
  - effect-app@1.12.2
  - @effect-app/schema@1.9.2
  - @effect-app/core@1.7.4
  - @effect-app/vue@1.10.6

## 1.10.5

### Patch Changes

- ff
- Updated dependencies
  - @effect-app/core@1.7.3
  - effect-app@1.12.1
  - @effect-app/schema@1.9.1
  - @effect-app/vue@1.10.5

## 1.10.4

### Patch Changes

- Updated dependencies [056f293]
  - effect-app@1.12.0
  - @effect-app/schema@1.9.0
  - @effect-app/vue@1.10.4

## 1.10.3

### Patch Changes

- fix
- Updated dependencies
  - @effect-app/core@1.7.2
  - effect-app@1.11.3
  - @effect-app/schema@1.8.1
  - @effect-app/vue@1.10.3

## 1.10.2

### Patch Changes

- Updated dependencies [65135b2]
  - effect-app@1.11.2
  - @effect-app/vue@1.10.2

## 1.10.1

### Patch Changes

- Updated dependencies [c229a73]
  - effect-app@1.11.1
  - @effect-app/vue@1.10.1

## 1.10.0

### Minor Changes

- 24f0c0f: feat: allow custom errors per endpoint.

### Patch Changes

- Updated dependencies [24f0c0f]
  - effect-app@1.11.0
  - @effect-app/schema@1.8.0
  - @effect-app/vue@1.10.0

## 1.9.5

### Patch Changes

- eca5b49: fix retrycount
- Updated dependencies [eca5b49]
  - @effect-app/vue@1.9.5

## 1.9.4

### Patch Changes

- d907a23: improve: do not retry dead ends
- Updated dependencies [d907a23]
  - @effect-app/vue@1.9.4

## 1.9.3

### Patch Changes

- a359cee: fix browser logger
- Updated dependencies [a359cee]
  - @effect-app/vue@1.9.3

## 1.9.2

### Patch Changes

- 0b399ce: update packages
- Updated dependencies [1ac74ec]
- Updated dependencies [0b399ce]
  - effect-app@1.10.2
  - @effect-app/schema@1.7.1
  - @effect-app/core@1.7.1
  - @effect-app/vue@1.9.2

## 1.9.1

### Patch Changes

- Updated dependencies [9fbf129]
  - effect-app@1.10.1
  - @effect-app/vue@1.9.1

## 1.9.0

### Minor Changes

- 2143dd9: update packages

### Patch Changes

- Updated dependencies [2143dd9]
  - effect-app@1.10.0
  - @effect-app/schema@1.7.0
  - @effect-app/core@1.7.0
  - @effect-app/vue@1.9.0

## 1.8.2

### Patch Changes

- e120966: update packages
- f6066ac: update packages
- Updated dependencies [e120966]
- Updated dependencies [f6066ac]
  - effect-app@1.9.2
  - @effect-app/schema@1.6.1
  - @effect-app/core@1.6.1
  - @effect-app/vue@1.8.2

## 1.8.1

### Patch Changes

- Updated dependencies [26551ce]
  - effect-app@1.9.1
  - @effect-app/vue@1.8.1

## 1.8.0

### Minor Changes

- 79f58af: update packages

### Patch Changes

- Updated dependencies [79f58af]
  - effect-app@1.9.0
  - @effect-app/schema@1.6.0
  - @effect-app/core@1.6.0
  - @effect-app/vue@1.8.0

## 1.7.3

### Patch Changes

- b3ebc41: update packages
- Updated dependencies [b3ebc41]
  - effect-app@1.8.2
  - @effect-app/schema@1.5.2
  - @effect-app/core@1.5.2
  - @effect-app/vue@1.7.3

## 1.7.2

### Patch Changes

- f569681: update packages
- Updated dependencies [f569681]
  - effect-app@1.8.1
  - @effect-app/schema@1.5.1
  - @effect-app/core@1.5.1
  - @effect-app/vue@1.7.2

## 1.7.1

### Patch Changes

- Updated dependencies [d12fc1a]
  - effect-app@1.8.0
  - @effect-app/vue@1.7.1

## 1.7.0

### Minor Changes

- 613c148: update packages

### Patch Changes

- Updated dependencies [613c148]
  - effect-app@1.7.0
  - @effect-app/schema@1.5.0
  - @effect-app/core@1.5.0
  - @effect-app/vue@1.7.0

## 1.6.0

### Minor Changes

- 8d0c511: update packages

### Patch Changes

- Updated dependencies [8d0c511]
  - effect-app@1.6.0
  - @effect-app/schema@1.4.0
  - @effect-app/core@1.4.0
  - @effect-app/vue@1.6.0

## 1.5.3

### Patch Changes

- 0e93dfc: fix namespace cache invalidate
- Updated dependencies [0e93dfc]
  - @effect-app/vue@1.5.3

## 1.5.2

### Patch Changes

- Updated dependencies [b48c630]
  - @effect-app/schema@1.3.1
  - effect-app@1.5.2
  - @effect-app/vue@1.5.2

## 1.5.1

### Patch Changes

- Updated dependencies [8438eed]
  - effect-app@1.5.1
  - @effect-app/vue@1.5.1

## 1.5.0

### Minor Changes

- 9cc6f86: update packages

### Patch Changes

- Updated dependencies [9cc6f86]
  - effect-app@1.5.0
  - @effect-app/schema@1.3.0
  - @effect-app/core@1.3.0
  - @effect-app/vue@1.5.0

## 1.4.14

### Patch Changes

- c10097e: clear namespace not root
- Updated dependencies [c10097e]
  - @effect-app/vue@1.4.14

## 1.4.13

### Patch Changes

- improve query/mutation spans and handling
- Updated dependencies
  - @effect-app/vue@1.4.13

## 1.4.12

### Patch Changes

- 349c421: Update packages
- Updated dependencies [fe2754a]
- Updated dependencies [349c421]
  - effect-app@1.4.8
  - @effect-app/schema@1.2.8
  - @effect-app/core@1.2.3
  - @effect-app/vue@1.4.12

## 1.4.11

### Patch Changes

- feat: add disableQueryInvalidation
- Updated dependencies
  - @effect-app/vue@1.4.11

## 1.4.10

### Patch Changes

- Updated dependencies [744cf0f]
  - effect-app@1.4.7
  - @effect-app/vue@1.4.10

## 1.4.9

### Patch Changes

- 9d944a1: update packages
- Updated dependencies [9d944a1]
  - effect-app@1.4.6
  - @effect-app/schema@1.2.7
  - @effect-app/core@1.2.2
  - @effect-app/vue@1.4.9

## 1.4.8

### Patch Changes

- Updated dependencies [a67d115]
  - effect-app@1.4.5
  - @effect-app/vue@1.4.8

## 1.4.7

### Patch Changes

- Updated dependencies
  - @effect-app/schema@1.2.6
  - effect-app@1.4.4
  - @effect-app/vue@1.4.7

## 1.4.6

### Patch Changes

- Updated dependencies [24c3fe9]
  - effect-app@1.4.3
  - @effect-app/schema@1.2.5
  - @effect-app/vue@1.4.6

## 1.4.5

### Patch Changes

- Updated dependencies
  - @effect-app/schema@1.2.4
  - effect-app@1.4.2
  - @effect-app/vue@1.4.5

## 1.4.4

### Patch Changes

- Updated dependencies
  - @effect-app/schema@1.2.3
  - effect-app@1.4.1
  - @effect-app/vue@1.4.4

## 1.4.3

### Patch Changes

- 9db9cb5: downgrade vue sentry
- Updated dependencies [9db9cb5]
  - @effect-app/vue@1.4.3

## 1.4.2

### Patch Changes

- 2c661c1: update packages
- Updated dependencies [2c661c1]
- Updated dependencies [c10818c]
  - effect-app@1.4.0
  - @effect-app/schema@1.2.2
  - @effect-app/core@1.2.1
  - @effect-app/vue@1.4.2

## 1.4.1

### Patch Changes

- Updated dependencies [92f303f]
  - @effect-app/schema@1.2.1
  - effect-app@1.3.1
  - @effect-app/vue@1.4.1

## 1.4.0

### Minor Changes

- 9ac9416: update packages

### Patch Changes

- Updated dependencies [9ac9416]
  - effect-app@1.3.0
  - @effect-app/schema@1.2.0
  - @effect-app/core@1.2.0
  - @effect-app/vue@1.4.0

## 1.3.6

### Patch Changes

- Updated dependencies
  - effect-app@1.2.5
  - @effect-app/vue@1.3.6

## 1.3.5

### Patch Changes

- Updated dependencies [6335139]
  - effect-app@1.2.4
  - @effect-app/vue@1.3.5

## 1.3.4

### Patch Changes

- 3411e78: update packages
- Updated dependencies [3411e78]
  - effect-app@1.2.3
  - @effect-app/schema@1.1.3
  - @effect-app/core@1.1.3
  - @effect-app/vue@1.3.4

## 1.3.3

### Patch Changes

- 128f636: update packages
- Updated dependencies [128f636]
  - effect-app@1.2.2
  - @effect-app/schema@1.1.2
  - @effect-app/core@1.1.2
  - @effect-app/vue@1.3.3

## 1.3.2

### Patch Changes

- 6c18162: include spans with logs
- Updated dependencies [6c18162]
  - @effect-app/vue@1.3.2

## 1.3.1

### Patch Changes

- Updated dependencies [132bbc4]
  - @effect-app/core@1.1.1
  - effect-app@1.2.1
  - @effect-app/schema@1.1.1
  - @effect-app/vue@1.3.1

## 1.3.0

### Minor Changes

- 2e29520: update packages

### Patch Changes

- Updated dependencies [2e29520]
  - effect-app@1.2.0
  - @effect-app/schema@1.1.0
  - @effect-app/core@1.1.0
  - @effect-app/vue@1.3.0

## 1.2.1

### Patch Changes

- 4dba4a5: add annotateSpanWithError
- Updated dependencies [4dba4a5]
  - effect-app@1.1.1
  - @effect-app/vue@1.2.1

## 1.2.0

### Minor Changes

- b8b729e: adopt @effect-rx

### Patch Changes

- Updated dependencies [b8b729e]
  - effect-app@1.1.0
  - @effect-app/vue@1.2.0

## 1.1.0

### Minor Changes

- m

### Patch Changes

- Updated dependencies
  - @effect-app/vue@1.1.0

## 1.0.14

### Patch Changes

- 37be3bb: remove intermediate error handler
- Updated dependencies [37be3bb]
  - @effect-app/vue@1.0.14

## 1.0.13

### Patch Changes

- c99cdbb: update packages
- Updated dependencies [c99cdbb]
  - effect-app@1.0.12
  - @effect-app/schema@1.0.10
  - @effect-app/core@1.0.6
  - @effect-app/vue@1.0.13

## 1.0.12

### Patch Changes

- feat: improve error reported state.
- Updated dependencies
  - effect-app@1.0.11
  - @effect-app/vue@1.0.12

## 1.0.11

### Patch Changes

- Updated dependencies [f202812]
  - @effect-app/schema@1.0.9
  - effect-app@1.0.10
  - @effect-app/vue@1.0.11

## 1.0.10

### Patch Changes

- Updated dependencies [83f19e1]
  - effect-app@1.0.9
  - @effect-app/schema@1.0.8
  - @effect-app/vue@1.0.10

## 1.0.9

### Patch Changes

- 86d33e8: add error reporter for vue
- Updated dependencies [86d33e8]
  - effect-app@1.0.8
  - @effect-app/vue@1.0.9

## 1.0.8

### Patch Changes

- c4dbb6c: update packages
- Updated dependencies [c4dbb6c]
  - effect-app@1.0.7
  - @effect-app/schema@1.0.7
  - @effect-app/core@1.0.5
  - @effect-app/vue@1.0.8

## 1.0.7

### Patch Changes

- caa40e4: update packagesy
- Updated dependencies [caa40e4]
  - @effect-app/vue@1.0.7

## 1.0.6

### Patch Changes

- 93f53d4: update packages
- Updated dependencies [93f53d4]
  - effect-app@1.0.6
  - @effect-app/schema@1.0.6
  - @effect-app/core@1.0.4
  - @effect-app/vue@1.0.6

## 1.0.5

### Patch Changes

- Updated dependencies [9c69b5b]
  - @effect-app/core@1.0.3
  - effect-app@1.0.5
  - @effect-app/schema@1.0.5
  - @effect-app/vue@1.0.5

## 1.0.4

### Patch Changes

- Updated dependencies [6363ff5]
  - @effect-app/core@1.0.2
  - effect-app@1.0.4
  - @effect-app/schema@1.0.4
  - @effect-app/vue@1.0.4

## 1.0.3

### Patch Changes

- bf702ba: update packages
- Updated dependencies [bf702ba]
  - effect-app@1.0.3
  - @effect-app/schema@1.0.3
  - @effect-app/core@1.0.1
  - @effect-app/vue@1.0.3

## 1.0.2

### Patch Changes

- Updated dependencies [156664e]
  - @effect-app/schema@1.0.2
  - effect-app@1.0.2
  - @effect-app/vue@1.0.2

## 1.0.1

### Patch Changes

- Updated dependencies
  - @effect-app/schema@1.0.1
  - effect-app@1.0.1
  - @effect-app/vue@1.0.1

## 1.0.0

### Major Changes

- 4e9992f: effect 3.0!

### Patch Changes

- Updated dependencies [4e9992f]
  - effect-app@1.0.0
  - @effect-app/schema@1.0.0
  - @effect-app/core@1.0.0
  - @effect-app/vue@1.0.0

## 0.166.2

### Patch Changes

- Updated dependencies
  - effect-app@0.204.0
  - @effect-app/vue@0.166.2

## 0.166.1

### Patch Changes

- Updated dependencies [ff5d466]
  - effect-app@0.203.1
  - @effect-app/schema@0.221.1
  - @effect-app/vue@0.166.1

## 0.166.0

### Minor Changes

- 0d1b378: update to latest schema

### Patch Changes

- Updated dependencies [0d1b378]
  - effect-app@0.203.0
  - @effect-app/schema@0.221.0
  - @effect-app/core@0.170.0
  - @effect-app/vue@0.166.0

## 0.165.9

### Patch Changes

- Updated dependencies [45770ea]
  - effect-app@0.202.1
  - @effect-app/vue@0.165.9

## 0.165.8

### Patch Changes

- Updated dependencies [c0a2bb1]
  - effect-app@0.202.0
  - @effect-app/vue@0.165.8

## 0.165.7

### Patch Changes

- Updated dependencies [4a242e9]
  - effect-app@0.201.6
  - @effect-app/vue@0.165.7

## 0.165.6

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.169.1
  - effect-app@0.201.5
  - @effect-app/schema@0.220.4
  - @effect-app/vue@0.165.6

## 0.165.5

### Patch Changes

- Updated dependencies [36fb254]
  - effect-app@0.201.4
  - @effect-app/vue@0.165.5

## 0.165.4

### Patch Changes

- Updated dependencies [0ad9ea9]
  - @effect-app/schema@0.220.3
  - effect-app@0.201.3
  - @effect-app/vue@0.165.4

## 0.165.3

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.220.2
  - effect-app@0.201.2
  - @effect-app/vue@0.165.3

## 0.165.2

### Patch Changes

- 8f88923: set default browser logger to structured
- Updated dependencies [8f88923]
  - @effect-app/vue@0.165.2

## 0.165.1

### Patch Changes

- Updated dependencies [89bdcf0]
  - @effect-app/schema@0.220.1
  - effect-app@0.201.1
  - @effect-app/vue@0.165.1

## 0.165.0

### Minor Changes

- 290a709: update packages

### Patch Changes

- Updated dependencies [290a709]
  - effect-app@0.201.0
  - @effect-app/schema@0.220.0
  - @effect-app/core@0.169.0
  - @effect-app/vue@0.165.0

## 0.164.1

### Patch Changes

- Updated dependencies [564a95c]
  - effect-app@0.200.0
  - @effect-app/schema@0.219.0
  - @effect-app/vue@0.164.1

## 0.164.0

### Minor Changes

- ecb05f6: update packages

### Patch Changes

- Updated dependencies [ecb05f6]
- Updated dependencies [fbfa538]
  - effect-app@0.199.0
  - @effect-app/schema@0.218.0
  - @effect-app/core@0.168.0
  - @effect-app/vue@0.164.0

## 0.163.1

### Patch Changes

- a67ecf4: keep original signature
- Updated dependencies [a67ecf4]
  - @effect-app/vue@0.163.1

## 0.163.0

### Minor Changes

- 7b1ff1c: enhance field info generation

### Patch Changes

- Updated dependencies [7b1ff1c]
  - @effect-app/core@0.167.0
  - @effect-app/vue@0.163.0
  - effect-app@0.198.2
  - @effect-app/schema@0.217.2

## 0.162.2

### Patch Changes

- Updated dependencies [e165c07]
  - @effect-app/schema@0.217.1
  - effect-app@0.198.1
  - @effect-app/vue@0.162.2

## 0.162.1

### Patch Changes

- Updated dependencies [01f8283]
  - effect-app@0.198.0
  - @effect-app/schema@0.217.0
  - @effect-app/vue@0.162.1

## 0.162.0

### Minor Changes

- revert form changes

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.166.0
  - effect-app@0.197.0
  - @effect-app/schema@0.216.0
  - @effect-app/vue@0.162.0

## 0.161.0

### Minor Changes

- 2044733: form updates

### Patch Changes

- Updated dependencies [2044733]
  - @effect-app/vue@0.161.0
  - @effect-app/core@0.165.0
  - effect-app@0.196.2
  - @effect-app/schema@0.215.2

## 0.160.1

### Patch Changes

- Updated dependencies [a9a81a1]
  - @effect-app/core@0.164.0
  - effect-app@0.196.1
  - @effect-app/schema@0.215.1
  - @effect-app/vue@0.160.1

## 0.160.0

### Minor Changes

- 7a3f05c: update packages

### Patch Changes

- Updated dependencies [7a3f05c]
  - @effect-app/core@0.163.0
  - effect-app@0.196.0
  - @effect-app/schema@0.215.0
  - @effect-app/vue@0.160.0

## 0.159.0

### Minor Changes

- bbaa558: bs

### Patch Changes

- Updated dependencies [bbaa558]
  - @effect-app/core@0.162.0
  - effect-app@0.195.0
  - @effect-app/schema@0.214.0
  - @effect-app/vue@0.159.0

## 0.158.2

### Patch Changes

- Updated dependencies [ac37ff7]
  - @effect-app/fluent-extensions@0.155.1
  - @effect-app/core@0.161.1
  - effect-app@0.194.1
  - @effect-app/vue@0.158.2
  - @effect-app/schema@0.213.1

## 0.158.1

### Patch Changes

- 9234597: fix fieldinfo for branded
- Updated dependencies [9234597]
  - @effect-app/vue@0.158.1

## 0.158.0

### Minor Changes

- 05f76a0: support nested field infos

### Patch Changes

- Updated dependencies [05f76a0]
  - @effect-app/vue@0.158.0

## 0.157.0

### Minor Changes

- e5b0d8e: update packages
- 2e2fa98: update packages
- 44ef913: update packages

### Patch Changes

- Updated dependencies [e5b0d8e]
- Updated dependencies [2e2fa98]
- Updated dependencies [44ef913]
  - @effect-app/fluent-extensions@0.155.0
  - effect-app@0.194.0
  - @effect-app/schema@0.213.0
  - @effect-app/core@0.161.0
  - @effect-app/vue@0.157.0

## 0.156.0

### Minor Changes

- 494842c: update packages

### Patch Changes

- Updated dependencies [494842c]
  - @effect-app/fluent-extensions@0.154.0
  - effect-app@0.193.0
  - @effect-app/schema@0.212.0
  - @effect-app/core@0.160.0
  - @effect-app/vue@0.156.0

## 0.155.4

### Patch Changes

- Updated dependencies [413bdee]
  - @effect-app/core@0.159.1
  - effect-app@0.192.1
  - @effect-app/schema@0.211.2
  - @effect-app/vue@0.155.4

## 0.155.3

### Patch Changes

- Updated dependencies [215071f]
- Updated dependencies [af56c32]
  - effect-app@0.192.0
  - @effect-app/core@0.159.0
  - @effect-app/vue@0.155.3
  - @effect-app/schema@0.211.1

## 0.155.2

### Patch Changes

- Updated dependencies [cb84068]
  - @effect-app/fluent-extensions@0.153.0
  - effect-app@0.191.0
  - @effect-app/schema@0.211.0
  - @effect-app/core@0.158.0
  - @effect-app/vue@0.155.2

## 0.155.1

### Patch Changes

- Updated dependencies [790bfc2]
  - @effect-app/fluent-extensions@0.152.0
  - effect-app@0.190.0
  - @effect-app/core@0.157.0
  - @effect-app/vue@0.155.1
  - @effect-app/schema@0.210.2

## 0.155.0

### Minor Changes

- b9f35eb: add missing abort signal support

### Patch Changes

- 0334285: update packages
- Updated dependencies [0334285]
- Updated dependencies [b9f35eb]
  - @effect-app/fluent-extensions@0.151.0
  - effect-app@0.189.1
  - @effect-app/schema@0.210.1
  - @effect-app/core@0.156.1
  - @effect-app/vue@0.155.0

## 0.154.0

### Minor Changes

- 498deb0: update packages

### Patch Changes

- Updated dependencies [498deb0]
  - @effect-app/fluent-extensions@0.150.0
  - effect-app@0.189.0
  - @effect-app/schema@0.210.0
  - @effect-app/core@0.156.0
  - @effect-app/vue@0.154.0

## 0.153.0

### Minor Changes

- fd8f019: update packages

### Patch Changes

- Updated dependencies [fd8f019]
  - @effect-app/fluent-extensions@0.149.0
  - effect-app@0.188.0
  - @effect-app/schema@0.209.0
  - @effect-app/core@0.155.0
  - @effect-app/vue@0.153.0

## 0.152.1

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.208.1
  - effect-app@0.187.1
  - @effect-app/vue@0.152.1

## 0.152.0

### Minor Changes

- 51253a2: update packages

### Patch Changes

- Updated dependencies [51253a2]
  - @effect-app/fluent-extensions@0.148.0
  - effect-app@0.187.0
  - @effect-app/schema@0.208.0
  - @effect-app/core@0.154.0
  - @effect-app/vue@0.152.0

## 0.151.2

### Patch Changes

- Updated dependencies [0a0b8e9]
  - effect-app@0.186.2
  - @effect-app/vue@0.151.2

## 0.151.1

### Patch Changes

- Updated dependencies [df2a290]
  - @effect-app/schema@0.207.1
  - effect-app@0.186.1
  - @effect-app/vue@0.151.1

## 0.151.0

### Minor Changes

- f2c3553: update packages

### Patch Changes

- Updated dependencies [f2c3553]
  - @effect-app/fluent-extensions@0.147.0
  - effect-app@0.186.0
  - @effect-app/schema@0.207.0
  - @effect-app/core@0.153.0
  - @effect-app/vue@0.151.0

## 0.150.8

### Patch Changes

- Updated dependencies [2b53680]
  - @effect-app/schema@0.206.7
  - effect-app@0.185.8
  - @effect-app/vue@0.150.8

## 0.150.7

### Patch Changes

- Updated dependencies [2794b0a]
  - @effect-app/schema@0.206.6
  - effect-app@0.185.7
  - @effect-app/vue@0.150.7

## 0.150.6

### Patch Changes

- Updated dependencies [41bec85]
  - @effect-app/schema@0.206.5
  - effect-app@0.185.6
  - @effect-app/vue@0.150.6

## 0.150.5

### Patch Changes

- Updated dependencies [511d81b]
  - @effect-app/schema@0.206.4
  - effect-app@0.185.5
  - @effect-app/vue@0.150.5

## 0.150.4

### Patch Changes

- Updated dependencies [df3a550]
  - effect-app@0.185.4
  - @effect-app/vue@0.150.4

## 0.150.3

### Patch Changes

- f385129: fix legacy struct use
- Updated dependencies [f385129]
  - effect-app@0.185.3
  - @effect-app/schema@0.206.3
  - @effect-app/vue@0.150.3

## 0.150.2

### Patch Changes

- Updated dependencies [fe910fe]
  - @effect-app/schema@0.206.2
  - effect-app@0.185.2
  - @effect-app/vue@0.150.2

## 0.150.1

### Patch Changes

- Updated dependencies [dbc7c83]
  - @effect-app/schema@0.206.1
  - effect-app@0.185.1
  - @effect-app/vue@0.150.1

## 0.150.0

### Minor Changes

- update packages

### Patch Changes

- Updated dependencies
  - @effect-app/fluent-extensions@0.146.0
  - effect-app@0.185.0
  - @effect-app/schema@0.206.0
  - @effect-app/vue@0.150.0
  - @effect-app/core@0.152.1

## 0.149.0

### Minor Changes

- 5178025: update packages

### Patch Changes

- Updated dependencies [5178025]
  - @effect-app/fluent-extensions@0.145.0
  - effect-app@0.184.0
  - @effect-app/schema@0.205.0
  - @effect-app/core@0.152.0
  - @effect-app/vue@0.149.0

## 0.148.4

### Patch Changes

- Updated dependencies [c7b8007]
  - effect-app@0.183.2
  - @effect-app/vue@0.148.4

## 0.148.3

### Patch Changes

- Updated dependencies [58233dd]
  - @effect-app/core@0.151.1
  - effect-app@0.183.1
  - @effect-app/schema@0.204.1
  - @effect-app/vue@0.148.3

## 0.148.2

### Patch Changes

- Updated dependencies [77366cc]
  - effect-app@0.183.0
  - @effect-app/vue@0.148.2

## 0.148.1

### Patch Changes

- Updated dependencies [f188543]
  - effect-app@0.182.1
  - @effect-app/vue@0.148.1

## 0.148.0

### Minor Changes

- d0a1774: update ts to 5.4.1-rc

### Patch Changes

- Updated dependencies [d0a1774]
  - @effect-app/fluent-extensions@0.144.0
  - effect-app@0.182.0
  - @effect-app/schema@0.204.0
  - @effect-app/core@0.151.0
  - @effect-app/vue@0.148.0

## 0.147.19

### Patch Changes

- Updated dependencies [ce64bc5]
  - @effect-app/schema@0.203.4
  - effect-app@0.181.8
  - @effect-app/vue@0.147.19

## 0.147.18

### Patch Changes

- Updated dependencies [bbf24a6]
  - @effect-app/schema@0.203.3
  - effect-app@0.181.7
  - @effect-app/vue@0.147.18

## 0.147.17

### Patch Changes

- Updated dependencies [e12b4f8]
  - @effect-app/schema@0.203.2
  - effect-app@0.181.6
  - @effect-app/vue@0.147.17

## 0.147.16

### Patch Changes

- Updated dependencies [09bc0d5]
  - @effect-app/schema@0.203.1
  - effect-app@0.181.5
  - @effect-app/vue@0.147.16

## 0.147.15

### Patch Changes

- Updated dependencies [e355a45]
  - @effect-app/schema@0.203.0
  - effect-app@0.181.4
  - @effect-app/vue@0.147.15

## 0.147.14

### Patch Changes

- Updated dependencies [f4bea89]
  - @effect-app/fluent-extensions@0.143.4
  - @effect-app/core@0.150.5
  - effect-app@0.181.3
  - @effect-app/vue@0.147.14
  - @effect-app/schema@0.202.5

## 0.147.13

### Patch Changes

- Updated dependencies [ea3dd75]
  - @effect-app/fluent-extensions@0.143.3
  - @effect-app/core@0.150.4
  - effect-app@0.181.2
  - @effect-app/vue@0.147.13
  - @effect-app/schema@0.202.4

## 0.147.12

### Patch Changes

- Updated dependencies [579f42d]
  - effect-app@0.181.1
  - @effect-app/vue@0.147.12

## 0.147.11

### Patch Changes

- Updated dependencies [752958a]
  - effect-app@0.181.0
  - @effect-app/vue@0.147.11

## 0.147.10

### Patch Changes

- Updated dependencies [abb5332]
  - effect-app@0.180.10
  - @effect-app/vue@0.147.10

## 0.147.9

### Patch Changes

- Updated dependencies [cef7a30]
  - @effect-app/fluent-extensions@0.143.2
  - @effect-app/core@0.150.3
  - effect-app@0.180.9
  - @effect-app/vue@0.147.9
  - @effect-app/schema@0.202.3

## 0.147.8

### Patch Changes

- Updated dependencies [190415c]
  - effect-app@0.180.8
  - @effect-app/vue@0.147.8

## 0.147.7

### Patch Changes

- Updated dependencies [6ece717]
  - effect-app@0.180.7
  - @effect-app/vue@0.147.7

## 0.147.6

### Patch Changes

- Updated dependencies [dba2711]
  - effect-app@0.180.6
  - @effect-app/vue@0.147.6

## 0.147.5

### Patch Changes

- Updated dependencies [e470bd5]
  - effect-app@0.180.5
  - @effect-app/vue@0.147.5

## 0.147.4

### Patch Changes

- Updated dependencies [81f152f]
  - @effect-app/core@0.150.2
  - effect-app@0.180.4
  - @effect-app/schema@0.202.2
  - @effect-app/vue@0.147.4

## 0.147.3

### Patch Changes

- Updated dependencies
  - effect-app@0.180.3
  - @effect-app/vue@0.147.3

## 0.147.2

### Patch Changes

- Updated dependencies [ef4b0ba]
  - @effect-app/fluent-extensions@0.143.1
  - @effect-app/core@0.150.1
  - effect-app@0.180.2
  - @effect-app/vue@0.147.2
  - @effect-app/schema@0.202.1

## 0.147.1

### Patch Changes

- Updated dependencies [f2eea61]
  - effect-app@0.180.1
  - @effect-app/vue@0.147.1

## 0.147.0

### Minor Changes

- 7346691: update packages

### Patch Changes

- Updated dependencies [7346691]
  - @effect-app/fluent-extensions@0.143.0
  - effect-app@0.180.0
  - @effect-app/schema@0.202.0
  - @effect-app/core@0.150.0
  - @effect-app/vue@0.147.0

## 0.146.7

### Patch Changes

- Updated dependencies
  - effect-app@0.179.0
  - @effect-app/vue@0.146.7

## 0.146.6

### Patch Changes

- Updated dependencies
  - effect-app@0.178.1
  - @effect-app/vue@0.146.6

## 0.146.5

### Patch Changes

- Updated dependencies [0354650]
  - effect-app@0.178.0
  - @effect-app/vue@0.146.5

## 0.146.4

### Patch Changes

- Updated dependencies [32f852e]
  - effect-app@0.177.0
  - @effect-app/vue@0.146.4

## 0.146.3

### Patch Changes

- Updated dependencies [d1e4f1b]
  - @effect-app/schema@0.201.2
  - effect-app@0.176.2
  - @effect-app/vue@0.146.3

## 0.146.2

### Patch Changes

- Updated dependencies [0b514ad]
  - @effect-app/schema@0.201.1
  - effect-app@0.176.1
  - @effect-app/vue@0.146.2

## 0.146.1

### Patch Changes

- fix
- Updated dependencies
  - @effect-app/vue@0.146.1

## 0.146.0

### Minor Changes

- e8e8ee2: update packages

### Patch Changes

- Updated dependencies [e8e8ee2]
  - @effect-app/fluent-extensions@0.142.0
  - effect-app@0.176.0
  - @effect-app/schema@0.201.0
  - @effect-app/core@0.149.0
  - @effect-app/vue@0.146.0

## 0.145.0

### Minor Changes

- ee00776: improve identifier use

### Patch Changes

- Updated dependencies [ee00776]
  - @effect-app/schema@0.200.0
  - @effect-app/vue@0.145.0
  - effect-app@0.175.1

## 0.144.1

### Patch Changes

- 548c259: fix for undefined
- Updated dependencies [548c259]
  - @effect-app/vue@0.144.1

## 0.144.0

### Minor Changes

- 117be64: bump

### Patch Changes

- Updated dependencies [117be64]
  - @effect-app/core@0.148.0
  - @effect-app/fluent-extensions@0.141.0
  - effect-app@0.175.0
  - @effect-app/schema@0.199.0
  - @effect-app/vue@0.144.0

## 0.143.1

### Patch Changes

- Updated dependencies [4008eb1]
  - effect-app@0.174.1
  - @effect-app/vue@0.143.1

## 0.143.0

### Minor Changes

- A new day
- 78b3c9e: reduce tspuse

### Patch Changes

- Updated dependencies
- Updated dependencies [78b3c9e]
  - @effect-app/core@0.147.0
  - @effect-app/fluent-extensions@0.140.0
  - effect-app@0.174.0
  - @effect-app/schema@0.198.0
  - @effect-app/vue@0.143.0

## 0.142.4

### Patch Changes

- Updated dependencies [9577608]
  - effect-app@0.173.4
  - @effect-app/vue@0.142.4

## 0.142.3

### Patch Changes

- Updated dependencies [4d9b13c]
  - effect-app@0.173.3
  - @effect-app/vue@0.142.3

## 0.142.2

### Patch Changes

- Updated dependencies [3170396]
  - @effect-app/core@0.146.1
  - effect-app@0.173.2
  - @effect-app/schema@0.197.1
  - @effect-app/vue@0.142.2

## 0.142.1

### Patch Changes

- Updated dependencies [ac8e9aa]
  - effect-app@0.173.1
  - @effect-app/vue@0.142.1

## 0.142.0

### Minor Changes

- c070e0d: update effect

### Patch Changes

- Updated dependencies [c070e0d]
- Updated dependencies [dd0cf42]
  - @effect-app/fluent-extensions@0.139.0
  - effect-app@0.173.0
  - @effect-app/schema@0.197.0
  - @effect-app/core@0.146.0
  - @effect-app/vue@0.142.0

## 0.141.0

### Minor Changes

- 57fcfef: update packages

### Patch Changes

- Updated dependencies [739e742]
- Updated dependencies [57fcfef]
  - effect-app@0.172.0
  - @effect-app/fluent-extensions@0.138.0
  - @effect-app/schema@0.196.0
  - @effect-app/core@0.145.0
  - @effect-app/vue@0.141.0

## 0.140.3

### Patch Changes

- Updated dependencies [b5543d4]
  - @effect-app/core@0.144.3
  - effect-app@0.171.4
  - @effect-app/schema@0.195.3
  - @effect-app/vue@0.140.3

## 0.140.2

### Patch Changes

- Updated dependencies [39beb09]
  - @effect-app/core@0.144.2
  - effect-app@0.171.3
  - @effect-app/schema@0.195.2
  - @effect-app/vue@0.140.2

## 0.140.1

### Patch Changes

- Updated dependencies [0fd4175]
  - effect-app@0.171.2
  - @effect-app/vue@0.140.1

## 0.140.0

### Minor Changes

- 4abe087: fix namespace invalidation

### Patch Changes

- 73c3e1b: update packages
- Updated dependencies [4abe087]
- Updated dependencies [73c3e1b]
  - @effect-app/vue@0.140.0
  - @effect-app/fluent-extensions@0.137.1
  - effect-app@0.171.1
  - @effect-app/core@0.144.1
  - @effect-app/schema@0.195.1

## 0.139.2

### Patch Changes

- Updated dependencies [49fb62c]
  - effect-app@0.171.0
  - @effect-app/vue@0.139.2

## 0.139.1

### Patch Changes

- a9fed16: update
- Updated dependencies [76ea9ae]
- Updated dependencies [a9fed16]
  - effect-app@0.170.0
  - @effect-app/vue@0.139.1

## 0.139.0

### Minor Changes

- 7079fc8: connection reset by peer

### Patch Changes

- Updated dependencies [7079fc8]
  - @effect-app/fluent-extensions@0.137.0
  - effect-app@0.169.0
  - @effect-app/schema@0.195.0
  - @effect-app/core@0.144.0
  - @effect-app/vue@0.139.0

## 0.138.3

### Patch Changes

- Updated dependencies
  - effect-app@0.168.0
  - @effect-app/vue@0.138.3

## 0.138.2

### Patch Changes

- Updated dependencies
  - @effect-app/fluent-extensions@0.136.1
  - @effect-app/core@0.143.1
  - effect-app@0.167.2
  - @effect-app/vue@0.138.2
  - @effect-app/schema@0.194.2

## 0.138.1

### Patch Changes

- Updated dependencies [c4ac357]
  - @effect-app/core@0.143.0
  - effect-app@0.167.1
  - @effect-app/schema@0.194.1
  - @effect-app/vue@0.138.1

## 0.138.0

### Minor Changes

- 8374f61: update packages

### Patch Changes

- Updated dependencies [8374f61]
  - @effect-app/fluent-extensions@0.136.0
  - effect-app@0.167.0
  - @effect-app/schema@0.194.0
  - @effect-app/core@0.142.0
  - @effect-app/vue@0.138.0

## 0.137.1

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.141.1
  - effect-app@0.166.1
  - @effect-app/schema@0.193.1
  - @effect-app/vue@0.137.1

## 0.137.0

### Minor Changes

- de336f6: src

### Patch Changes

- Updated dependencies [de336f6]
  - @effect-app/fluent-extensions@0.135.0
  - effect-app@0.166.0
  - @effect-app/schema@0.193.0
  - @effect-app/core@0.141.0
  - @effect-app/vue@0.137.0

## 0.136.4

### Patch Changes

- ba06aae: fix options
- Updated dependencies [ba06aae]
  - @effect-app/vue@0.136.4

## 0.136.3

### Patch Changes

- Updated dependencies [dbbd0da]
  - effect-app@0.165.2
  - @effect-app/vue@0.136.3

## 0.136.2

### Patch Changes

- f10e630: update packages
- Updated dependencies [7715b74]
- Updated dependencies [f10e630]
  - effect-app@0.165.1
  - @effect-app/fluent-extensions@0.134.1
  - @effect-app/schema@0.192.1
  - @effect-app/core@0.140.1
  - @effect-app/vue@0.136.2

## 0.136.1

### Patch Changes

- Updated dependencies [47f46f0]
  - effect-app@0.165.0
  - @effect-app/vue@0.136.1

## 0.136.0

### Minor Changes

- 5f52e06: update packages

### Patch Changes

- Updated dependencies [5f52e06]
  - @effect-app/fluent-extensions@0.134.0
  - effect-app@0.164.0
  - @effect-app/schema@0.192.0
  - @effect-app/core@0.140.0
  - @effect-app/vue@0.136.0

## 0.135.1

### Patch Changes

- 2859e8c: ret qry
- Updated dependencies [2859e8c]
  - @effect-app/vue@0.135.1

## 0.135.0

### Minor Changes

- m

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.139.0
  - @effect-app/fluent-extensions@0.133.0
  - effect-app@0.163.0
  - @effect-app/schema@0.191.0
  - @effect-app/vue@0.135.0

## 0.134.3

### Patch Changes

- 5b30ea1: cleanup
- Updated dependencies [5b30ea1]
  - effect-app@0.162.3
  - @effect-app/vue@0.134.3

## 0.134.2

### Patch Changes

- Updated dependencies
  - effect-app@0.162.2
  - @effect-app/vue@0.134.2

## 0.134.1

### Patch Changes

- Updated dependencies
  - effect-app@0.162.1
  - @effect-app/vue@0.134.1

## 0.134.0

### Minor Changes

- bs

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.138.0
  - @effect-app/fluent-extensions@0.132.0
  - effect-app@0.162.0
  - @effect-app/schema@0.190.0
  - @effect-app/vue@0.134.0

## 0.133.0

### Minor Changes

- 8794c23: bs

### Patch Changes

- Updated dependencies [8794c23]
  - effect-app@0.161.0
  - @effect-app/vue@0.133.0

## 0.132.0

### Minor Changes

- 797056c: update packages

### Patch Changes

- Updated dependencies [797056c]
  - @effect-app/fluent-extensions@0.131.0
  - effect-app@0.160.0
  - @effect-app/core@0.137.0
  - @effect-app/vue@0.132.0
  - @effect-app/schema@0.189.1

## 0.131.0

### Minor Changes

- 6145788: switch to tanstack-query

### Patch Changes

- Updated dependencies [6145788]
  - effect-app@0.159.0
  - @effect-app/vue@0.131.0

## 0.130.1

### Patch Changes

- 4019a89: add opts
- Updated dependencies [4019a89]
  - @effect-app/vue@0.130.1

## 0.130.0

### Minor Changes

- 3428493: add tanstack-query

### Patch Changes

- Updated dependencies [3428493]
  - @effect-app/vue@0.130.0

## 0.129.5

### Patch Changes

- Updated dependencies [b4ee7e7]
  - effect-app@0.158.5
  - @effect-app/vue@0.129.5

## 0.129.4

### Patch Changes

- Updated dependencies
  - effect-app@0.158.4
  - @effect-app/vue@0.129.4

## 0.129.3

### Patch Changes

- Updated dependencies [c31e783]
  - @effect-app/fluent-extensions@0.130.3
  - effect-app@0.158.3
  - @effect-app/vue@0.129.3

## 0.129.2

### Patch Changes

- 4848bc6: bump
- Updated dependencies [4848bc6]
  - @effect-app/fluent-extensions@0.130.2
  - effect-app@0.158.2
  - @effect-app/vue@0.129.2

## 0.129.1

### Patch Changes

- Updated dependencies [67571c9]
  - @effect-app/fluent-extensions@0.130.1
  - effect-app@0.158.1
  - @effect-app/vue@0.129.1

## 0.129.0

### Minor Changes

- 12eb7f7: update packages

### Patch Changes

- Updated dependencies [12eb7f7]
  - @effect-app/fluent-extensions@0.130.0
  - effect-app@0.158.0
  - @effect-app/schema@0.189.0
  - @effect-app/core@0.136.0
  - @effect-app/vue@0.129.0

## 0.128.4

### Patch Changes

- Updated dependencies [b525b4f]
  - @effect-app/fluent-extensions@0.129.3
  - effect-app@0.157.4
  - @effect-app/vue@0.128.4

## 0.128.3

### Patch Changes

- Updated dependencies [aed6cd9]
  - @effect-app/fluent-extensions@0.129.2
  - effect-app@0.157.3
  - @effect-app/vue@0.128.3

## 0.128.2

### Patch Changes

- Updated dependencies [37c167f]
  - @effect-app/fluent-extensions@0.129.1
  - effect-app@0.157.2
  - @effect-app/vue@0.128.2

## 0.128.1

### Patch Changes

- Updated dependencies [28feba6]
  - effect-app@0.157.1
  - @effect-app/vue@0.128.1

## 0.128.0

### Minor Changes

- 17cfe0f: update packages

### Patch Changes

- Updated dependencies [17cfe0f]
  - @effect-app/fluent-extensions@0.129.0
  - effect-app@0.157.0
  - @effect-app/schema@0.188.0
  - @effect-app/core@0.135.0
  - @effect-app/vue@0.128.0

## 0.127.5

### Patch Changes

- Updated dependencies [3c1cb25]
  - @effect-app/core@0.134.1
  - @effect-app/fluent-extensions@0.128.5
  - effect-app@0.156.5
  - @effect-app/schema@0.187.5
  - @effect-app/vue@0.127.5

## 0.127.4

### Patch Changes

- Updated dependencies [eddbf3c]
  - @effect-app/core@0.134.0
  - @effect-app/fluent-extensions@0.128.4
  - effect-app@0.156.4
  - @effect-app/schema@0.187.4
  - @effect-app/vue@0.127.4

## 0.127.3

### Patch Changes

- 7c28686: update packages
- Updated dependencies [7c28686]
  - @effect-app/fluent-extensions@0.128.3
  - effect-app@0.156.3
  - @effect-app/schema@0.187.3
  - @effect-app/core@0.133.3
  - @effect-app/vue@0.127.3

## 0.127.2

### Patch Changes

- Updated dependencies [963b8d0]
  - @effect-app/core@0.133.2
  - @effect-app/fluent-extensions@0.128.2
  - effect-app@0.156.2
  - @effect-app/schema@0.187.2
  - @effect-app/vue@0.127.2

## 0.127.1

### Patch Changes

- Updated dependencies [b9e1e73]
  - effect-app@0.156.1
  - @effect-app/core@0.133.1
  - @effect-app/vue@0.127.1
  - @effect-app/fluent-extensions@0.128.1
  - @effect-app/schema@0.187.1

## 0.127.0

### Minor Changes

- 9b67f67: update packages

### Patch Changes

- Updated dependencies [9b67f67]
  - @effect-app/fluent-extensions@0.128.0
  - effect-app@0.156.0
  - @effect-app/schema@0.187.0
  - @effect-app/core@0.133.0
  - @effect-app/vue@0.127.0

## 0.126.2

### Patch Changes

- Updated dependencies [b3e095c]
  - effect-app@0.155.2
  - @effect-app/vue@0.126.2

## 0.126.1

### Patch Changes

- Updated dependencies
  - effect-app@0.155.1
  - @effect-app/vue@0.126.1

## 0.126.0

### Minor Changes

- 71dbfc3: update packages

### Patch Changes

- Updated dependencies [71dbfc3]
- Updated dependencies [1cc7ee7]
  - @effect-app/fluent-extensions@0.127.0
  - effect-app@0.155.0
  - @effect-app/schema@0.186.0
  - @effect-app/core@0.132.0
  - @effect-app/vue@0.126.0

## 0.125.11

### Patch Changes

- Updated dependencies [8577c90]
  - @effect-app/core@0.131.9
  - @effect-app/fluent-extensions@0.126.10
  - effect-app@0.154.3
  - @effect-app/schema@0.185.2
  - @effect-app/vue@0.125.11

## 0.125.10

### Patch Changes

- Updated dependencies [7db0be1]
  - effect-app@0.154.2
  - @effect-app/core@0.131.8
  - @effect-app/vue@0.125.10
  - @effect-app/fluent-extensions@0.126.9
  - @effect-app/schema@0.185.1

## 0.125.9

### Patch Changes

- Updated dependencies [ac55751]
  - @effect-app/schema@0.185.0
  - @effect-app/fluent-extensions@0.126.8
  - effect-app@0.154.1
  - @effect-app/vue@0.125.9

## 0.125.8

### Patch Changes

- Updated dependencies [83091eb]
  - effect-app@0.154.0
  - @effect-app/vue@0.125.8

## 0.125.7

### Patch Changes

- Updated dependencies [dc45062]
  - @effect-app/core@0.131.7
  - @effect-app/fluent-extensions@0.126.7
  - effect-app@0.153.7
  - @effect-app/schema@0.184.7
  - @effect-app/vue@0.125.7

## 0.125.6

### Patch Changes

- Updated dependencies [fc86a75]
  - @effect-app/core@0.131.6
  - @effect-app/fluent-extensions@0.126.6
  - effect-app@0.153.6
  - @effect-app/schema@0.184.6
  - @effect-app/vue@0.125.6

## 0.125.5

### Patch Changes

- Updated dependencies [e47df05]
  - @effect-app/core@0.131.5
  - @effect-app/fluent-extensions@0.126.5
  - effect-app@0.153.5
  - @effect-app/schema@0.184.5
  - @effect-app/vue@0.125.5

## 0.125.4

### Patch Changes

- Updated dependencies [3db43d9]
  - @effect-app/core@0.131.4
  - @effect-app/fluent-extensions@0.126.4
  - effect-app@0.153.4
  - @effect-app/schema@0.184.4
  - @effect-app/vue@0.125.4

## 0.125.3

### Patch Changes

- Updated dependencies [8dd650f]
  - @effect-app/core@0.131.3
  - @effect-app/fluent-extensions@0.126.3
  - effect-app@0.153.3
  - @effect-app/schema@0.184.3
  - @effect-app/vue@0.125.3

## 0.125.2

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.131.2
  - @effect-app/fluent-extensions@0.126.2
  - effect-app@0.153.2
  - @effect-app/schema@0.184.2
  - @effect-app/vue@0.125.2

## 0.125.1

### Patch Changes

- Updated dependencies [27e6867]
  - @effect-app/core@0.131.1
  - @effect-app/fluent-extensions@0.126.1
  - effect-app@0.153.1
  - @effect-app/schema@0.184.1
  - @effect-app/vue@0.125.1

## 0.125.0

### Minor Changes

- c8a07bc: fix path

### Patch Changes

- Updated dependencies [c8a07bc]
  - @effect-app/core@0.131.0
  - @effect-app/fluent-extensions@0.126.0
  - effect-app@0.153.0
  - @effect-app/schema@0.184.0
  - @effect-app/vue@0.125.0

## 0.124.0

### Minor Changes

- 525237e: rename @effect-app/prelude to effect-app

### Patch Changes

- Updated dependencies [525237e]
  - effect-app@0.152.0
  - @effect-app/core@0.130.0
  - @effect-app/vue@0.124.0
  - @effect-app/fluent-extensions@0.125.9
  - @effect-app/schema@0.183.14

## 0.123.7

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.129.3
  - @effect-app/fluent-extensions@0.125.8
  - @effect-app/prelude@0.151.3
  - @effect-app/schema@0.183.13
  - @effect-app/vue@0.123.7

## 0.123.6

### Patch Changes

- Updated dependencies [0d02cbd]
  - @effect-app/core@0.129.2
  - @effect-app/fluent-extensions@0.125.7
  - @effect-app/prelude@0.151.2
  - @effect-app/schema@0.183.12
  - @effect-app/vue@0.123.6

## 0.123.5

### Patch Changes

- Updated dependencies [b01fd1e]
  - @effect-app/core@0.129.1
  - @effect-app/fluent-extensions@0.125.6
  - @effect-app/prelude@0.151.1
  - @effect-app/schema@0.183.11
  - @effect-app/vue@0.123.5

## 0.123.4

### Patch Changes

- Updated dependencies [b2d3e53]
  - @effect-app/prelude@0.151.0
  - @effect-app/core@0.129.0
  - @effect-app/vue@0.123.4
  - @effect-app/fluent-extensions@0.125.5
  - @effect-app/schema@0.183.10

## 0.123.3

### Patch Changes

- Updated dependencies [200a840]
  - @effect-app/prelude@0.150.3
  - @effect-app/core@0.128.2
  - @effect-app/vue@0.123.3
  - @effect-app/fluent-extensions@0.125.4
  - @effect-app/schema@0.183.9

## 0.123.2

### Patch Changes

- Updated dependencies [0c57301]
  - @effect-app/core@0.128.1
  - @effect-app/fluent-extensions@0.125.3
  - @effect-app/prelude@0.150.2
  - @effect-app/schema@0.183.8
  - @effect-app/vue@0.123.2

## 0.123.1

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.128.0
  - @effect-app/fluent-extensions@0.125.2
  - @effect-app/prelude@0.150.1
  - @effect-app/schema@0.183.7
  - @effect-app/vue@0.123.1

## 0.123.0

### Minor Changes

- 83b5bb6: fix option

### Patch Changes

- Updated dependencies [83b5bb6]
- Updated dependencies [87753e4]
  - @effect-app/prelude@0.150.0
  - @effect-app/core@0.127.0
  - @effect-app/vue@0.123.0
  - @effect-app/fluent-extensions@0.125.1
  - @effect-app/schema@0.183.6

## 0.122.7

### Patch Changes

- 988ed1d: update packages
- Updated dependencies [38bff6b]
- Updated dependencies [988ed1d]
  - @effect-app/fluent-extensions@0.125.0
  - @effect-app/prelude@0.149.6
  - @effect-app/core@0.126.1
  - @effect-app/vue@0.122.7
  - @effect-app/schema@0.183.5

## 0.122.6

### Patch Changes

- 92601a5: add runtime ext
- Updated dependencies [92601a5]
  - @effect-app/vue@0.122.6

## 0.122.5

### Patch Changes

- Updated dependencies [c497ff3]
  - @effect-app/schema@0.183.4
  - @effect-app/fluent-extensions@0.124.4
  - @effect-app/prelude@0.149.5
  - @effect-app/vue@0.122.5

## 0.122.4

### Patch Changes

- Updated dependencies [3c4251e]
  - @effect-app/prelude@0.149.4
  - @effect-app/vue@0.122.4

## 0.122.3

### Patch Changes

- Updated dependencies [65f8b7b]
  - @effect-app/schema@0.183.3
  - @effect-app/fluent-extensions@0.124.3
  - @effect-app/prelude@0.149.3
  - @effect-app/vue@0.122.3

## 0.122.2

### Patch Changes

- Updated dependencies [8290a87]
  - @effect-app/schema@0.183.2
  - @effect-app/fluent-extensions@0.124.2
  - @effect-app/prelude@0.149.2
  - @effect-app/vue@0.122.2

## 0.122.1

### Patch Changes

- Updated dependencies [d17dc32]
  - @effect-app/schema@0.183.1
  - @effect-app/fluent-extensions@0.124.1
  - @effect-app/prelude@0.149.1
  - @effect-app/vue@0.122.1

## 0.122.0

### Minor Changes

- e5cdd42: update packages

### Patch Changes

- Updated dependencies [e5cdd42]
  - @effect-app/fluent-extensions@0.124.0
  - @effect-app/prelude@0.149.0
  - @effect-app/schema@0.183.0
  - @effect-app/core@0.126.0
  - @effect-app/vue@0.122.0

## 0.121.0

### Minor Changes

- update to latest Effect "minor"

### Patch Changes

- Updated dependencies
  - @effect-app/fluent-extensions@0.123.0
  - @effect-app/prelude@0.148.0
  - @effect-app/schema@0.182.0
  - @effect-app/core@0.125.0
  - @effect-app/vue@0.121.0

## 0.120.0

### Minor Changes

- c29b6ff: bump

### Patch Changes

- Updated dependencies [c29b6ff]
  - @effect-app/core@0.124.0
  - @effect-app/fluent-extensions@0.122.0
  - @effect-app/prelude@0.147.0
  - @effect-app/schema@0.181.0
  - @effect-app/vue@0.120.0

## 0.118.4

### Patch Changes

- Updated dependencies [6e9f253]
  - @effect-app/prelude@0.145.3
  - @effect-app/vue@0.118.4

## 0.119.0

### Minor Changes

- 0c47b83: update packages

### Patch Changes

- Updated dependencies [0c47b83]
  - @effect-app/fluent-extensions@0.121.0
  - @effect-app/prelude@0.146.0
  - @effect-app/schema@0.180.0
  - @effect-app/core@0.123.0
  - @effect-app/vue@0.119.0

## 0.118.3

### Patch Changes

- 9bfb380: disable console warn
- Updated dependencies [9bfb380]
  - @effect-app/vue@0.118.3

## 0.118.2

### Patch Changes

- Updated dependencies [9d31709]
  - @effect-app/fluent-extensions@0.120.0
  - @effect-app/prelude@0.145.2
  - @effect-app/vue@0.118.2

## 0.118.1

### Patch Changes

- Updated dependencies [871cccf]
  - @effect-app/prelude@0.145.1
  - @effect-app/vue@0.118.1

## 0.118.0

### Minor Changes

- bump

### Patch Changes

- Updated dependencies
  - @effect-app/fluent-extensions@0.119.0
  - @effect-app/schema@0.179.0
  - @effect-app/vue@0.118.0
  - @effect-app/core@0.122.0
  - @effect-app/prelude@0.145.0

## 0.117.0

### Minor Changes

- d740bf6: use schema as patch instead

### Patch Changes

- Updated dependencies [d740bf6]
  - @effect-app/prelude@0.144.0
  - @effect-app/schema@0.178.0
  - @effect-app/vue@0.117.0
  - @effect-app/fluent-extensions@0.118.1

## 0.116.15

### Patch Changes

- Updated dependencies [028af99]
  - @effect-app/fluent-extensions@0.118.0
  - @effect-app/prelude@0.143.11
  - @effect-app/vue@0.116.15

## 0.116.14

### Patch Changes

- Updated dependencies [8217bcd]
  - @effect-app/fluent-extensions@0.117.4
  - @effect-app/prelude@0.143.10
  - @effect-app/vue@0.116.14

## 0.116.13

### Patch Changes

- Updated dependencies
  - @effect-app/fluent-extensions@0.117.3
  - @effect-app/prelude@0.143.9
  - @effect-app/vue@0.116.13

## 0.116.12

### Patch Changes

- Updated dependencies
  - @effect-app/fluent-extensions@0.116.6
  - @effect-app/prelude@0.143.8
  - @effect-app/vue@0.116.12

## 0.116.11

### Patch Changes

- Updated dependencies [e1c9d4c]
  - @effect-app/fluent-extensions@0.117.0
  - @effect-app/prelude@0.143.7
  - @effect-app/vue@0.116.11

## 0.116.10

### Patch Changes

- Updated dependencies [cf3080b]
  - @effect-app/fluent-extensions@0.116.6
  - @effect-app/prelude@0.143.6
  - @effect-app/vue@0.116.10

## 0.116.9

### Patch Changes

- Updated dependencies [e279f74]
  - @effect-app/fluent-extensions@0.116.5
  - @effect-app/prelude@0.143.5
  - @effect-app/vue@0.116.9

## 0.116.8

### Patch Changes

- Updated dependencies [fb25eb5]
  - @effect-app/fluent-extensions@0.116.4
  - @effect-app/prelude@0.143.4
  - @effect-app/vue@0.116.8

## 0.116.7

### Patch Changes

- Updated dependencies [34b8449]
  - @effect-app/fluent-extensions@0.116.3
  - @effect-app/prelude@0.143.3
  - @effect-app/vue@0.116.7

## 0.116.6

### Patch Changes

- Updated dependencies [67d4ec9]
  - @effect-app/fluent-extensions@0.116.2
  - @effect-app/prelude@0.143.2
  - @effect-app/vue@0.116.6

## 0.116.5

### Patch Changes

- Updated dependencies [bc98aeb]
  - @effect-app/schema@0.177.5
  - @effect-app/fluent-extensions@0.116.1
  - @effect-app/prelude@0.143.1
  - @effect-app/vue@0.116.5

## 0.116.4

### Patch Changes

- Updated dependencies [e6c8452]
  - @effect-app/fluent-extensions@0.116.0
  - @effect-app/prelude@0.143.0
  - @effect-app/core@0.121.0
  - @effect-app/vue@0.116.4
  - @effect-app/schema@0.177.4

## 0.116.3

### Patch Changes

- Updated dependencies [acbbe35]
  - @effect-app/schema@0.177.3
  - @effect-app/fluent-extensions@0.115.2
  - @effect-app/prelude@0.142.3
  - @effect-app/vue@0.116.3

## 0.116.2

### Patch Changes

- Updated dependencies [39cc9b0]
  - @effect-app/fluent-extensions@0.115.1
  - @effect-app/prelude@0.142.2
  - @effect-app/vue@0.116.2

## 0.116.1

### Patch Changes

- Updated dependencies [78de0f5]
  - @effect-app/prelude@0.142.1
  - @effect-app/vue@0.116.1

## 0.116.0

### Minor Changes

- b51e7b3: ext

### Patch Changes

- Updated dependencies [b51e7b3]
  - @effect-app/fluent-extensions@0.115.0
  - @effect-app/prelude@0.142.0
  - @effect-app/vue@0.116.0

## 0.115.3

### Patch Changes

- Updated dependencies [6806433]
  - @effect-app/fluent-extensions@0.114.3
  - @effect-app/prelude@0.141.3
  - @effect-app/vue@0.115.3

## 0.115.2

### Patch Changes

- Updated dependencies [f28cec3]
  - @effect-app/fluent-extensions@0.114.2
  - @effect-app/prelude@0.141.2
  - @effect-app/vue@0.115.2

## 0.115.1

### Patch Changes

- Updated dependencies [6de437e]
  - @effect-app/fluent-extensions@0.114.1
  - @effect-app/prelude@0.141.1
  - @effect-app/vue@0.115.1

## 0.115.0

### Minor Changes

- 72e0db6: package updates

### Patch Changes

- Updated dependencies [72e0db6]
  - @effect-app/fluent-extensions@0.114.0
  - @effect-app/prelude@0.141.0
  - @effect-app/core@0.120.0
  - @effect-app/vue@0.115.0
  - @effect-app/schema@0.177.2

## 0.114.8

### Patch Changes

- Updated dependencies [e66dbfc]
  - @effect-app/fluent-extensions@0.113.13
  - @effect-app/prelude@0.140.8
  - @effect-app/vue@0.114.8

## 0.114.7

### Patch Changes

- Updated dependencies [6677889]
  - @effect-app/fluent-extensions@0.113.12
  - @effect-app/schema@0.177.1
  - @effect-app/prelude@0.140.7
  - @effect-app/vue@0.114.7

## 0.114.6

### Patch Changes

- Updated dependencies [78982c7]
  - @effect-app/fluent-extensions@0.113.11
  - @effect-app/prelude@0.140.6
  - @effect-app/vue@0.114.6

## 0.114.5

### Patch Changes

- Updated dependencies [928dfc8]
  - @effect-app/fluent-extensions@0.113.10
  - @effect-app/prelude@0.140.5
  - @effect-app/vue@0.114.5

## 0.114.4

### Patch Changes

- Updated dependencies [2ab1f78]
  - @effect-app/fluent-extensions@0.113.9
  - @effect-app/prelude@0.140.4
  - @effect-app/vue@0.114.4

## 0.114.3

### Patch Changes

- Updated dependencies [287c4e6]
  - @effect-app/schema@0.177.0
  - @effect-app/fluent-extensions@0.113.8
  - @effect-app/prelude@0.140.3
  - @effect-app/vue@0.114.3

## 0.114.2

### Patch Changes

- Updated dependencies [bff7d58]
  - @effect-app/schema@0.176.2
  - @effect-app/fluent-extensions@0.113.7
  - @effect-app/prelude@0.140.2
  - @effect-app/vue@0.114.2

## 0.114.1

### Patch Changes

- Updated dependencies [f7da591]
  - @effect-app/schema@0.176.1
  - @effect-app/fluent-extensions@0.113.6
  - @effect-app/prelude@0.140.1
  - @effect-app/vue@0.114.1

## 0.114.0

### Minor Changes

- 76c89b8: cleanup exts

### Patch Changes

- Updated dependencies [76c89b8]
- Updated dependencies [76c89b8]
  - @effect-app/schema@0.176.0
  - @effect-app/prelude@0.140.0
  - @effect-app/core@0.119.0
  - @effect-app/vue@0.114.0
  - @effect-app/fluent-extensions@0.113.5

## 0.113.0

### Minor Changes

- 40d51e4: improve schema

### Patch Changes

- Updated dependencies [ad46a20]
- Updated dependencies [40d51e4]
- Updated dependencies [2ccca0f]
  - @effect-app/schema@0.175.0
  - @effect-app/vue@0.113.0
  - @effect-app/prelude@0.139.0

## 0.112.1

### Patch Changes

- Updated dependencies [b487764]
  - @effect-app/prelude@0.138.0
  - @effect-app/vue@0.112.1

## 0.112.0

### Minor Changes

- 465afb5: fix: Schema functions should use ParseError variants

### Patch Changes

- Updated dependencies [465afb5]
  - @effect-app/core@0.118.0
  - @effect-app/vue@0.112.0
  - @effect-app/prelude@0.137.0
  - @effect-app/schema@0.174.0

## 0.111.0

### Minor Changes

- f01680a: update packages
- 349d358: improve support for schemas with R.

### Patch Changes

- ebcd0dc: update packages
- Updated dependencies [ebcd0dc]
- Updated dependencies [f01680a]
- Updated dependencies [349d358]
  - @effect-app/prelude@0.136.0
  - @effect-app/schema@0.173.0
  - @effect-app/vue@0.111.0

## 0.110.1

### Patch Changes

- 0a898f8: update packages
- Updated dependencies [0a898f8]
- Updated dependencies [744e5fc]
  - @effect-app/prelude@0.135.0
  - @effect-app/schema@0.172.1
  - @effect-app/vue@0.110.1

## 0.110.0

### Minor Changes

- 449b343: update packages

### Patch Changes

- Updated dependencies [449b343]
- Updated dependencies [d103a32]
  - @effect-app/prelude@0.134.0
  - @effect-app/schema@0.172.0
  - @effect-app/vue@0.110.0

## 0.109.0

### Minor Changes

- 2fd03d3: update packages

### Patch Changes

- Updated dependencies [2fd03d3]
  - @effect-app/prelude@0.133.0
  - @effect-app/schema@0.171.0
  - @effect-app/core@0.117.0
  - @effect-app/vue@0.109.0

## 0.108.1

### Patch Changes

- Updated dependencies [c80a6bb]
  - @effect-app/prelude@0.132.1
  - @effect-app/vue@0.108.1

## 0.108.0

### Minor Changes

- 99f79ab: update packages

### Patch Changes

- Updated dependencies [99f79ab]
- Updated dependencies [cd25b5f]
  - @effect-app/prelude@0.132.0
  - @effect-app/schema@0.170.0
  - @effect-app/core@0.116.0
  - @effect-app/vue@0.108.0

## 0.107.2

### Patch Changes

- 07c3c2d: fix
- Updated dependencies [07c3c2d]
  - @effect-app/vue@0.107.2

## 0.107.1

### Patch Changes

- update hooks
- Updated dependencies
  - @effect-app/vue@0.107.1

## 0.107.0

### Minor Changes

- 352d57c: cleanup query/mutations.

### Patch Changes

- Updated dependencies [352d57c]
  - @effect-app/prelude@0.131.0
  - @effect-app/vue@0.107.0

## 0.106.12

### Patch Changes

- Updated dependencies [17dbbff]
  - @effect-app/schema@0.169.3
  - @effect-app/prelude@0.130.5
  - @effect-app/vue@0.106.12

## 0.106.11

### Patch Changes

- Updated dependencies [578e25c]
  - @effect-app/prelude@0.130.4
  - @effect-app/schema@0.169.2
  - @effect-app/vue@0.106.11

## 0.106.10

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.130.3
  - @effect-app/vue@0.106.10

## 0.106.9

### Patch Changes

- Updated dependencies [f5d1644]
  - @effect-app/prelude@0.130.2
  - @effect-app/vue@0.106.9

## 0.106.8

### Patch Changes

- Updated dependencies [cb62aaa]
  - @effect-app/schema@0.169.1
  - @effect-app/prelude@0.130.1
  - @effect-app/vue@0.106.8

## 0.106.7

### Patch Changes

- Updated dependencies [1832f49]
  - @effect-app/prelude@0.130.0
  - @effect-app/schema@0.169.0
  - @effect-app/vue@0.106.7

## 0.106.6

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.129.0
  - @effect-app/schema@0.168.0
  - @effect-app/vue@0.106.6

## 0.106.5

### Patch Changes

- Updated dependencies [7db2745]
  - @effect-app/prelude@0.128.2
  - @effect-app/vue@0.106.5

## 0.106.4

### Patch Changes

- Updated dependencies [f725d15]
  - @effect-app/prelude@0.128.1
  - @effect-app/vue@0.106.4

## 0.106.3

### Patch Changes

- Updated dependencies [5786fb6]
  - @effect-app/prelude@0.128.0
  - @effect-app/vue@0.106.3

## 0.106.2

### Patch Changes

- Updated dependencies [690624e]
  - @effect-app/schema@0.167.0
  - @effect-app/prelude@0.127.2
  - @effect-app/vue@0.106.2

## 0.106.1

### Patch Changes

- Updated dependencies [9780ef0]
  - @effect-app/prelude@0.127.1
  - @effect-app/vue@0.106.1

## 0.106.0

### Minor Changes

- a30db88: update packages

### Patch Changes

- Updated dependencies [a30db88]
- Updated dependencies [b454cd7]
  - @effect-app/prelude@0.127.0
  - @effect-app/schema@0.166.0
  - @effect-app/core@0.115.0
  - @effect-app/vue@0.106.0

## 0.105.0

### Minor Changes

- ed813b4: update packages

### Patch Changes

- Updated dependencies [ed813b4]
  - @effect-app/prelude@0.126.0
  - @effect-app/schema@0.165.0
  - @effect-app/vue@0.105.0

## 0.104.0

### Minor Changes

- 3eb4057: update packages

### Patch Changes

- Updated dependencies [3eb4057]
  - @effect-app/prelude@0.125.0
  - @effect-app/schema@0.164.0
  - @effect-app/core@0.114.0
  - @effect-app/vue@0.104.0

## 0.103.0

### Minor Changes

- 051bad7: override reasonable Email/PhoneNumber

### Patch Changes

- Updated dependencies [051bad7]
  - @effect-app/prelude@0.124.0
  - @effect-app/core@0.113.0
  - @effect-app/vue@0.103.0
  - @effect-app/schema@0.163.1

## 0.102.0

### Minor Changes

- 4c915ea: update packages

### Patch Changes

- Updated dependencies [4c915ea]
  - @effect-app/prelude@0.123.0
  - @effect-app/schema@0.163.0
  - @effect-app/core@0.112.0
  - @effect-app/vue@0.102.0

## 0.101.1

### Patch Changes

- Updated dependencies [e356144]
  - @effect-app/schema@0.162.1
  - @effect-app/prelude@0.122.1
  - @effect-app/vue@0.101.1

## 0.101.0

### Minor Changes

- fix exts

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.111.0
  - @effect-app/prelude@0.122.0
  - @effect-app/schema@0.162.0
  - @effect-app/vue@0.101.0

## 0.100.0

### Minor Changes

- e2b5df8: revert workaround

### Patch Changes

- Updated dependencies [e2b5df8]
  - @effect-app/prelude@0.121.0
  - @effect-app/schema@0.161.0
  - @effect-app/core@0.110.0
  - @effect-app/vue@0.100.0

## 0.99.0

### Minor Changes

- efa846c: improve: class workaround

### Patch Changes

- Updated dependencies [efa846c]
  - @effect-app/prelude@0.120.0
  - @effect-app/schema@0.160.0
  - @effect-app/core@0.109.0
  - @effect-app/vue@0.99.0

## 0.98.3

### Patch Changes

- fix
- Updated dependencies
  - @effect-app/vue@0.98.3

## 0.98.2

### Patch Changes

- Updated dependencies [d3bc95b]
  - @effect-app/prelude@0.119.2
  - @effect-app/vue@0.98.2

## 0.98.1

### Patch Changes

- Updated dependencies [3936865]
  - @effect-app/schema@0.159.1
  - @effect-app/prelude@0.119.1
  - @effect-app/vue@0.98.1

## 0.98.0

### Minor Changes

- 4aaa360: update packages
- a64728d: update to latest Schema

### Patch Changes

- Updated dependencies [4aaa360]
- Updated dependencies [a64728d]
  - @effect-app/prelude@0.119.0
  - @effect-app/schema@0.159.0
  - @effect-app/core@0.108.0
  - @effect-app/vue@0.98.0

## 0.97.0

### Minor Changes

- 3ee1505: refactor: remove \_\_call extensions

### Patch Changes

- Updated dependencies [3ee1505]
  - @effect-app/prelude@0.118.0
  - @effect-app/core@0.107.0
  - @effect-app/vue@0.97.0
  - @effect-app/schema@0.158.1

## 0.96.0

### Minor Changes

- 33dcf2e: update packages

### Patch Changes

- Updated dependencies [33dcf2e]
  - @effect-app/prelude@0.117.0
  - @effect-app/schema@0.158.0
  - @effect-app/core@0.106.0
  - @effect-app/vue@0.96.0

## 0.95.2

### Patch Changes

- Updated dependencies [5fe664e]
- Updated dependencies [fd233aa]
- Updated dependencies [afa98cf]
  - @effect-app/core@0.105.0
  - @effect-app/prelude@0.116.1
  - @effect-app/schema@0.157.1
  - @effect-app/vue@0.95.2

## 0.95.1

### Patch Changes

- 342e95d: fix cause hook
- Updated dependencies [342e95d]
  - @effect-app/vue@0.95.1

## 0.95.0

### Minor Changes

- f7d6826: fix: query and mutation error unwrapping

### Patch Changes

- Updated dependencies [f7d6826]
  - @effect-app/vue@0.95.0

## 0.94.0

### Minor Changes

- e535d05: update packages

### Patch Changes

- Updated dependencies [e535d05]
  - @effect-app/prelude@0.116.0
  - @effect-app/schema@0.157.0
  - @effect-app/core@0.104.0
  - @effect-app/vue@0.94.0

## 0.93.1

### Patch Changes

- Updated dependencies [9049ccd]
  - @effect-app/prelude@0.115.0
  - @effect-app/core@0.103.0
  - @effect-app/vue@0.93.1
  - @effect-app/schema@0.156.1

## 0.93.0

### Minor Changes

- a894a63: update packages

### Patch Changes

- Updated dependencies [a894a63]
  - @effect-app/prelude@0.114.0
  - @effect-app/schema@0.156.0
  - @effect-app/core@0.102.0
  - @effect-app/vue@0.93.0

## 0.92.2

### Patch Changes

- Updated dependencies [4e2e01b]
  - @effect-app/prelude@0.113.0
  - @effect-app/vue@0.92.2

## 0.92.1

### Patch Changes

- Updated dependencies [59077e8]
  - @effect-app/prelude@0.112.1
  - @effect-app/vue@0.92.1

## 0.92.0

### Minor Changes

- 7945f38: update packages

### Patch Changes

- Updated dependencies [7945f38]
- Updated dependencies [bc5f735]
  - @effect-app/prelude@0.112.0
  - @effect-app/schema@0.155.0
  - @effect-app/core@0.101.0
  - @effect-app/vue@0.92.0

## 0.91.0

### Minor Changes

- 067274a: Update packages

### Patch Changes

- Updated dependencies [067274a]
  - @effect-app/prelude@0.111.0
  - @effect-app/schema@0.154.0
  - @effect-app/vue@0.91.0

## 0.90.0

### Minor Changes

- 63425a7: update packages

### Patch Changes

- Updated dependencies [63425a7]
  - @effect-app/prelude@0.110.0
  - @effect-app/schema@0.153.0
  - @effect-app/core@0.100.0
  - @effect-app/vue@0.90.0

## 0.89.3

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.109.3
  - @effect-app/vue@0.89.3

## 0.89.2

### Patch Changes

- Updated dependencies [4464df4]
  - @effect-app/prelude@0.109.2
  - @effect-app/vue@0.89.2

## 0.89.1

### Patch Changes

- Updated dependencies [fd85bed]
  - @effect-app/schema@0.152.1
  - @effect-app/prelude@0.109.1
  - @effect-app/vue@0.89.1

## 0.89.0

### Minor Changes

- 82f0f0d: update packages

### Patch Changes

- Updated dependencies [82f0f0d]
  - @effect-app/prelude@0.109.0
  - @effect-app/schema@0.152.0
  - @effect-app/core@0.99.0
  - @effect-app/vue@0.89.0

## 0.88.5

### Patch Changes

- Updated dependencies [153a19f]
  - @effect-app/core@0.98.1
  - @effect-app/prelude@0.108.3
  - @effect-app/schema@0.151.2
  - @effect-app/vue@0.88.5

## 0.88.4

### Patch Changes

- add7110: bump vue
- Updated dependencies [add7110]
  - @effect-app/vue@0.88.4

## 0.88.3

### Patch Changes

- Updated dependencies [c8e7d1d]
  - @effect-app/prelude@0.108.2
  - @effect-app/vue@0.88.3

## 0.88.2

### Patch Changes

- d8ae415: fix form
- Updated dependencies [d8ae415]
  - @effect-app/vue@0.88.2

## 0.88.1

### Patch Changes

- Updated dependencies [26e8e9f]
- Updated dependencies [0f8297a]
  - @effect-app/prelude@0.108.1
  - @effect-app/schema@0.151.1
  - @effect-app/vue@0.88.1

## 0.88.0

### Minor Changes

- 2ea1e3c: update packages

### Patch Changes

- Updated dependencies [2ea1e3c]
  - @effect-app/prelude@0.108.0
  - @effect-app/schema@0.151.0
  - @effect-app/core@0.98.0
  - @effect-app/vue@0.88.0

## 0.87.12

### Patch Changes

- cf69a10: update for schema
- Updated dependencies [cf69a10]
  - @effect-app/schema@0.150.10
  - @effect-app/vue@0.87.12
  - @effect-app/prelude@0.107.11

## 0.87.11

### Patch Changes

- 5564b85: update packages
- Updated dependencies [5564b85]
  - @effect-app/prelude@0.107.10
  - @effect-app/schema@0.150.9
  - @effect-app/core@0.97.3
  - @effect-app/vue@0.87.11

## 0.87.10

### Patch Changes

- Updated dependencies [f8b45b9]
  - @effect-app/prelude@0.107.9
  - @effect-app/schema@0.150.8
  - @effect-app/vue@0.87.10

## 0.87.9

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.150.7
  - @effect-app/prelude@0.107.8
  - @effect-app/vue@0.87.9

## 0.87.8

### Patch Changes

- d8be46c: fix form type
- Updated dependencies [d8be46c]
  - @effect-app/vue@0.87.8

## 0.87.7

### Patch Changes

- Updated dependencies [a72f796]
  - @effect-app/schema@0.150.6
  - @effect-app/prelude@0.107.7
  - @effect-app/vue@0.87.7

## 0.87.6

### Patch Changes

- c615f35: update packages
- Updated dependencies [c615f35]
  - @effect-app/prelude@0.107.6
  - @effect-app/core@0.97.2
  - @effect-app/vue@0.87.6
  - @effect-app/schema@0.150.5

## 0.87.5

### Patch Changes

- Updated dependencies [d9034fe]
  - @effect-app/schema@0.150.4
  - @effect-app/prelude@0.107.5
  - @effect-app/vue@0.87.5

## 0.87.4

### Patch Changes

- Updated dependencies [38f3367]
  - @effect-app/prelude@0.107.4
  - @effect-app/vue@0.87.4

## 0.87.3

### Patch Changes

- Updated dependencies [6a5591a]
  - @effect-app/schema@0.150.3
  - @effect-app/prelude@0.107.3
  - @effect-app/vue@0.87.3

## 0.87.2

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.97.1
  - @effect-app/prelude@0.107.2
  - @effect-app/schema@0.150.2
  - @effect-app/vue@0.87.2

## 0.87.1

### Patch Changes

- Updated dependencies [fd520f7]
  - @effect-app/prelude@0.107.1
  - @effect-app/schema@0.150.1
  - @effect-app/vue@0.87.1

## 0.87.0

### Minor Changes

- 640d24a: reference schema2
- 640d24a: update packages

### Patch Changes

- 640d24a: fix exclusive min/max
- 640d24a: update
- 640d24a: cleanup schema ext
- 640d24a: updates
- 640d24a: update vue
- 640d24a: f
- 640d24a: fix error message
- 640d24a: S
- 640d24a: mini form
- 640d24a: update schema
- 640d24a: improve error
- 640d24a: form and client fixes
- 640d24a: update packages
- 640d24a: reimplement vue form
- 640d24a: upd
- 640d24a: use schema fork
- 640d24a: update packages
- 640d24a: cleanup errors and use decodeSyc over parseSync
- 640d24a: d
- 640d24a: update packages
- 640d24a: update packages
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
- Updated dependencies [640d24a]
  - @effect-app/schema@0.150.0
  - @effect-app/vue@0.87.0
  - @effect-app/prelude@0.107.0
  - @effect-app/core@0.97.0

## 0.87.0-next.52

### Patch Changes

- d2bc3ac: update schema
- Updated dependencies [d2bc3ac]
  - @effect-app/prelude@0.107.0-next.45
  - @effect-app/schema@0.150.0-next.30
  - @effect-app/vue@0.87.0-next.52

## 0.87.0-next.51

### Patch Changes

- update packages
- Updated dependencies
  - @effect-app/prelude@0.107.0-next.44
  - @effect-app/schema@0.150.0-next.29
  - @effect-app/core@0.97.0-next.8
  - @effect-app/vue@0.87.0-next.51

## 0.87.0-next.50

### Patch Changes

- Updated dependencies [19dc3b1]
  - @effect-app/prelude@0.107.0-next.43
  - @effect-app/schema@0.150.0-next.28
  - @effect-app/vue@0.87.0-next.50

## 0.87.0-next.49

### Patch Changes

- Updated dependencies [09ed839]
  - @effect-app/prelude@0.107.0-next.42
  - @effect-app/vue@0.87.0-next.49

## 0.87.0-next.48

### Patch Changes

- b6d4272: update packages
- Updated dependencies [0bc4207]
- Updated dependencies [b6d4272]
  - @effect-app/schema@0.150.0-next.27
  - @effect-app/prelude@0.107.0-next.41
  - @effect-app/core@0.97.0-next.7
  - @effect-app/vue@0.87.0-next.48

## 0.87.0-next.47

### Patch Changes

- 8a75cac: update vue
- Updated dependencies [8a75cac]
  - @effect-app/vue@0.87.0-next.47

## 0.87.0-next.46

### Patch Changes

- 14b33a9: cleanup errors and use decodeSyc over parseSync
- Updated dependencies [14b33a9]
  - @effect-app/prelude@0.107.0-next.40
  - @effect-app/schema@0.150.0-next.26
  - @effect-app/vue@0.87.0-next.46

## 0.87.0-next.45

### Patch Changes

- Updated dependencies [aa1b654]
  - @effect-app/schema@0.150.0-next.25
  - @effect-app/prelude@0.107.0-next.39
  - @effect-app/vue@0.87.0-next.45

## 0.87.0-next.44

### Patch Changes

- Updated dependencies [64793a8]
  - @effect-app/prelude@0.107.0-next.38
  - @effect-app/vue@0.87.0-next.44

## 0.87.0-next.43

### Patch Changes

- 9e151ed: update packages
- Updated dependencies [9e151ed]
  - @effect-app/prelude@0.107.0-next.37
  - @effect-app/schema@0.150.0-next.24
  - @effect-app/core@0.97.0-next.6
  - @effect-app/vue@0.87.0-next.43

## 0.87.0-next.42

### Patch Changes

- Updated dependencies [6b89c27]
  - @effect-app/core@0.97.0-next.5
  - @effect-app/prelude@0.107.0-next.36
  - @effect-app/schema@0.150.0-next.23
  - @effect-app/vue@0.87.0-next.42

## 0.87.0-next.41

### Patch Changes

- Updated dependencies [169c159]
  - @effect-app/prelude@0.107.0-next.35
  - @effect-app/schema@0.150.0-next.22
  - @effect-app/vue@0.87.0-next.41

## 0.87.0-next.40

### Patch Changes

- Updated dependencies [b46e30d]
  - @effect-app/prelude@0.107.0-next.34
  - @effect-app/vue@0.87.0-next.40

## 0.87.0-next.39

### Patch Changes

- Updated dependencies [c57bb66]
  - @effect-app/schema@0.150.0-next.21
  - @effect-app/prelude@0.107.0-next.33
  - @effect-app/vue@0.87.0-next.39

## 0.87.0-next.38

### Patch Changes

- ce46673: update packages
- Updated dependencies [735dea9]
- Updated dependencies [ce46673]
  - @effect-app/prelude@0.107.0-next.32
  - @effect-app/vue@0.87.0-next.38

## 0.87.0-next.37

### Patch Changes

- Updated dependencies [21482c6]
  - @effect-app/prelude@0.107.0-next.31
  - @effect-app/vue@0.87.0-next.37

## 0.87.0-next.36

### Patch Changes

- Updated dependencies [eab24be]
  - @effect-app/prelude@0.107.0-next.30
  - @effect-app/vue@0.87.0-next.36

## 0.87.0-next.35

### Patch Changes

- Updated dependencies [def06a7]
  - @effect-app/prelude@0.107.0-next.29
  - @effect-app/vue@0.87.0-next.35

## 0.87.0-next.34

### Patch Changes

- Updated dependencies [eb31797]
  - @effect-app/prelude@0.107.0-next.28
  - @effect-app/vue@0.87.0-next.34

## 0.87.0-next.33

### Patch Changes

- Updated dependencies [65696a6]
  - @effect-app/prelude@0.107.0-next.27
  - @effect-app/vue@0.87.0-next.33

## 0.87.0-next.32

### Patch Changes

- Updated dependencies [777162f]
  - @effect-app/prelude@0.107.0-next.26
  - @effect-app/schema@0.150.0-next.20
  - @effect-app/vue@0.87.0-next.32

## 0.87.0-next.31

### Patch Changes

- Updated dependencies [0776693]
  - @effect-app/prelude@0.107.0-next.25
  - @effect-app/vue@0.87.0-next.31

## 0.87.0-next.30

### Patch Changes

- c96bc2f: f
- Updated dependencies [c96bc2f]
  - @effect-app/vue@0.87.0-next.30

## 0.87.0-next.29

### Patch Changes

- 68eaf52: form and client fixes
- Updated dependencies [68eaf52]
  - @effect-app/prelude@0.107.0-next.24
  - @effect-app/vue@0.87.0-next.29

## 0.87.0-next.28

### Patch Changes

- Updated dependencies [ca927a5]
  - @effect-app/schema@0.150.0-next.19
  - @effect-app/prelude@0.107.0-next.23
  - @effect-app/vue@0.87.0-next.28

## 0.87.0-next.27

### Patch Changes

- Updated dependencies [5f62f5a]
  - @effect-app/prelude@0.107.0-next.22
  - @effect-app/schema@0.150.0-next.18
  - @effect-app/vue@0.87.0-next.27

## 0.87.0-next.26

### Patch Changes

- Updated dependencies [53d4b3e]
  - @effect-app/schema@0.150.0-next.17
  - @effect-app/prelude@0.107.0-next.21
  - @effect-app/vue@0.87.0-next.26

## 0.87.0-next.25

### Patch Changes

- Updated dependencies [63d4549]
  - @effect-app/schema@0.150.0-next.16
  - @effect-app/prelude@0.107.0-next.20
  - @effect-app/vue@0.87.0-next.25

## 0.87.0-next.24

### Patch Changes

- b19ce70: S
- Updated dependencies [b19ce70]
  - @effect-app/prelude@0.107.0-next.19
  - @effect-app/vue@0.87.0-next.24

## 0.87.0-next.23

### Patch Changes

- Updated dependencies [92ff6b9]
  - @effect-app/prelude@0.107.0-next.18
  - @effect-app/schema@0.150.0-next.15
  - @effect-app/vue@0.87.0-next.23

## 0.87.0-next.22

### Patch Changes

- 15e7b7a: d
- Updated dependencies [15e7b7a]
  - @effect-app/vue@0.87.0-next.22

## 0.87.0-next.21

### Patch Changes

- Updated dependencies [c234016]
  - @effect-app/schema@0.150.0-next.14
  - @effect-app/prelude@0.107.0-next.17
  - @effect-app/vue@0.87.0-next.21

## 0.87.0-next.20

### Patch Changes

- 5d53b26: fix exclusive min/max
- Updated dependencies [5d53b26]
  - @effect-app/schema@0.150.0-next.13
  - @effect-app/vue@0.87.0-next.20
  - @effect-app/prelude@0.107.0-next.16

## 0.87.0-next.19

### Patch Changes

- fd785c2: improve error
- Updated dependencies [fd785c2]
  - @effect-app/vue@0.87.0-next.19

## 0.87.0-next.18

### Patch Changes

- 99310c3: fix error message
- Updated dependencies [99310c3]
  - @effect-app/vue@0.87.0-next.18

## 0.87.0-next.17

### Patch Changes

- Updated dependencies [147bc14]
  - @effect-app/schema@0.150.0-next.12
  - @effect-app/prelude@0.107.0-next.15
  - @effect-app/vue@0.87.0-next.17

## 0.87.0-next.16

### Patch Changes

- 660d57a: upd
- Updated dependencies [660d57a]
  - @effect-app/schema@0.150.0-next.11
  - @effect-app/vue@0.87.0-next.16
  - @effect-app/prelude@0.107.0-next.14

## 0.87.0-next.15

### Patch Changes

- 5f76678: reimplement vue form
- Updated dependencies [5f76678]
  - @effect-app/vue@0.87.0-next.15

## 0.87.0-next.14

### Patch Changes

- 20076e0: update
- Updated dependencies [20076e0]
  - @effect-app/prelude@0.107.0-next.13
  - @effect-app/schema@0.150.0-next.10
  - @effect-app/vue@0.87.0-next.14

## 0.87.0-next.13

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.97.0-next.4
  - @effect-app/prelude@0.107.0-next.12
  - @effect-app/schema@0.150.0-next.9
  - @effect-app/vue@0.87.0-next.13

## 0.87.0-next.12

### Patch Changes

- ac35466: use schema fork
- Updated dependencies [ac35466]
  - @effect-app/prelude@0.107.0-next.11
  - @effect-app/schema@0.150.0-next.8
  - @effect-app/vue@0.87.0-next.12

## 0.87.0-next.11

### Patch Changes

- Updated dependencies [4f8ade3]
  - @effect-app/core@0.97.0-next.3
  - @effect-app/prelude@0.107.0-next.10
  - @effect-app/schema@0.150.0-next.7
  - @effect-app/vue@0.87.0-next.11

## 0.87.0-next.10

### Patch Changes

- Updated dependencies [8897586]
  - @effect-app/schema@0.150.0-next.6
  - @effect-app/prelude@0.107.0-next.9
  - @effect-app/vue@0.87.0-next.10

## 0.87.0-next.9

### Patch Changes

- c550ee5: updates
- Updated dependencies [c550ee5]
  - @effect-app/prelude@0.107.0-next.8
  - @effect-app/schema@0.150.0-next.5
  - @effect-app/core@0.97.0-next.2
  - @effect-app/vue@0.87.0-next.9

## 0.87.0-next.8

### Patch Changes

- Updated dependencies [82b3ca0]
  - @effect-app/prelude@0.107.0-next.7
  - @effect-app/vue@0.87.0-next.8

## 0.87.0-next.7

### Patch Changes

- Updated dependencies [ace7afb]
  - @effect-app/schema@0.150.0-next.4
  - @effect-app/prelude@0.107.0-next.6
  - @effect-app/vue@0.87.0-next.7

## 0.87.0-next.6

### Patch Changes

- 3320864: cleanup schema ext
- Updated dependencies [3320864]
  - @effect-app/prelude@0.107.0-next.5
  - @effect-app/schema@0.150.0-next.3
  - @effect-app/vue@0.87.0-next.6

## 0.87.0-next.5

### Patch Changes

- 52da734: mini form
- Updated dependencies [52da734]
  - @effect-app/vue@0.87.0-next.5

## 0.87.0-next.4

### Patch Changes

- Updated dependencies [fde3e90]
  - @effect-app/schema@0.150.0-next.2
  - @effect-app/core@0.97.0-next.1
  - @effect-app/prelude@0.107.0-next.4
  - @effect-app/vue@0.87.0-next.4

## 0.87.0-next.3

### Patch Changes

- Updated dependencies [3d9e1ab]
- Updated dependencies [47d0151]
  - @effect-app/prelude@0.107.0-next.3
  - @effect-app/vue@0.87.0-next.3

## 0.87.0-next.2

### Patch Changes

- Updated dependencies [c3de47e]
  - @effect-app/prelude@0.107.0-next.2
  - @effect-app/vue@0.87.0-next.2

## 0.87.0-next.1

### Patch Changes

- Updated dependencies [bd2130b]
  - @effect-app/prelude@0.107.0-next.1
  - @effect-app/schema@0.150.0-next.1
  - @effect-app/vue@0.87.0-next.1

## 0.87.0-next.0

### Minor Changes

- 87a6ac2: update packages

### Patch Changes

- Updated dependencies [87a6ac2]
  - @effect-app/prelude@0.107.0-next.0
  - @effect-app/schema2@0.1.0-next.0
  - @effect-app/core@0.97.0-next.0
  - @effect-app/vue@0.87.0-next.0

## 0.86.2

### Patch Changes

- efb854a: update packages
- Updated dependencies [efb854a]
  - @effect-app/prelude@0.106.1
  - @effect-app/schema@0.90.1
  - @effect-app/core@0.96.1
  - @effect-app/vue@0.86.2

## 0.86.1

### Patch Changes

- Updated dependencies [4330242]
  - @effect-app/prelude@0.106.0
  - @effect-app/vue@0.86.1

## 0.86.0

### Minor Changes

- c6efdeb: update packages

### Patch Changes

- Updated dependencies [c6efdeb]
  - @effect-app/prelude@0.105.0
  - @effect-app/schema@0.90.0
  - @effect-app/core@0.96.0
  - @effect-app/vue@0.86.0

## 0.85.1

### Patch Changes

- 1fe14dc: add locale to log
- cf6ae3c: update packages
- Updated dependencies [1fe14dc]
- Updated dependencies [cf6ae3c]
  - @effect-app/vue@0.85.1
  - @effect-app/prelude@0.104.1
  - @effect-app/schema@0.89.1
  - @effect-app/core@0.95.1

## 0.85.0

### Minor Changes

- 46bd7be: update packages

### Patch Changes

- Updated dependencies [46bd7be]
  - @effect-app/prelude@0.104.0
  - @effect-app/schema@0.89.0
  - @effect-app/core@0.95.0
  - @effect-app/vue@0.85.0

## 0.84.2

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.94.2
  - @effect-app/prelude@0.103.2
  - @effect-app/schema@0.88.3
  - @effect-app/vue@0.84.2

## 0.84.1

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.94.1
  - @effect-app/prelude@0.103.1
  - @effect-app/schema@0.88.2
  - @effect-app/vue@0.84.1

## 0.84.0

### Minor Changes

- 92d7e37: update packages

### Patch Changes

- Updated dependencies [92d7e37]
- Updated dependencies
  - @effect-app/prelude@0.103.0
  - @effect-app/core@0.94.0
  - @effect-app/vue@0.84.0
  - @effect-app/schema@0.88.1

## 0.83.0

### Minor Changes

- bump

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.93.0
  - @effect-app/prelude@0.102.0
  - @effect-app/schema@0.88.0
  - @effect-app/vue@0.83.0

## 0.82.1

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.87.10
  - @effect-app/prelude@0.101.1
  - @effect-app/vue@0.82.1

## 0.82.0

### Minor Changes

- 67eb741: update packages

### Patch Changes

- Updated dependencies [67eb741]
  - @effect-app/prelude@0.101.0
  - @effect-app/core@0.92.0
  - @effect-app/vue@0.82.0
  - @effect-app/schema@0.87.9

## 0.81.1

### Patch Changes

- 7f447d3: update packages
- Updated dependencies [7f447d3]
  - @effect-app/prelude@0.100.1
  - @effect-app/core@0.91.1
  - @effect-app/vue@0.81.1
  - @effect-app/schema@0.87.8

## 0.81.0

### Minor Changes

- ad8154a: update packages

### Patch Changes

- Updated dependencies [ad8154a]
  - @effect-app/prelude@0.100.0
  - @effect-app/core@0.91.0
  - @effect-app/vue@0.81.0
  - @effect-app/schema@0.87.7

## 0.80.1

### Patch Changes

- Updated dependencies [f33d0a1]
  - @effect-app/prelude@0.99.1
  - @effect-app/schema@0.87.6
  - @effect-app/vue@0.80.1

## 0.80.0

### Minor Changes

- f20991e: update packages

### Patch Changes

- Updated dependencies [f20991e]
  - @effect-app/prelude@0.99.0
  - @effect-app/core@0.90.0
  - @effect-app/vue@0.80.0
  - @effect-app/schema@0.87.5

## 0.79.3

### Patch Changes

- Updated dependencies [687c313]
  - @effect-app/schema@0.87.4
  - @effect-app/prelude@0.98.3
  - @effect-app/vue@0.79.3

## 0.79.2

### Patch Changes

- Updated dependencies [fcfea25]
  - @effect-app/schema@0.87.3
  - @effect-app/prelude@0.98.2
  - @effect-app/vue@0.79.2

## 0.79.1

### Patch Changes

- Updated dependencies [e468bd0]
  - @effect-app/schema@0.87.2
  - @effect-app/prelude@0.98.1
  - @effect-app/vue@0.79.1

## 0.79.0

### Minor Changes

- 98fbdb3: update packages

### Patch Changes

- Updated dependencies [98fbdb3]
  - @effect-app/prelude@0.98.0
  - @effect-app/core@0.89.0
  - @effect-app/vue@0.79.0
  - @effect-app/schema@0.87.1

## 0.78.4

### Patch Changes

- Updated dependencies [8b90f25]
  - @effect-app/prelude@0.97.0
  - @effect-app/schema@0.87.0
  - @effect-app/vue@0.78.4

## 0.78.3

### Patch Changes

- Updated dependencies [c3c5877]
  - @effect-app/prelude@0.96.2
  - @effect-app/vue@0.78.3

## 0.78.2

### Patch Changes

- Updated dependencies [a5b77fc]
  - @effect-app/prelude@0.96.1
  - @effect-app/vue@0.78.2

## 0.78.1

### Patch Changes

- Updated dependencies [60ecffb]
  - @effect-app/prelude@0.96.0
  - @effect-app/schema@0.86.0
  - @effect-app/vue@0.78.1

## 0.78.0

### Minor Changes

- fb332b4: update packages

### Patch Changes

- Updated dependencies [fb332b4]
  - @effect-app/prelude@0.95.0
  - @effect-app/schema@0.85.0
  - @effect-app/core@0.88.0
  - @effect-app/vue@0.78.0

## 0.77.0

### Minor Changes

- 0069d09: Cleanup layers

### Patch Changes

- Updated dependencies [0069d09]
  - @effect-app/prelude@0.94.0
  - @effect-app/vue@0.77.0

## 0.76.0

### Minor Changes

- a681ab6: update packages

### Patch Changes

- Updated dependencies [a681ab6]
  - @effect-app/prelude@0.93.0
  - @effect-app/schema@0.84.0
  - @effect-app/core@0.87.0
  - @effect-app/vue@0.76.0

## 0.75.0

### Minor Changes

- a9e8b8f: update packages

### Patch Changes

- Updated dependencies [169ccb0]
- Updated dependencies [a9e8b8f]
  - @effect-app/core@0.86.0
  - @effect-app/prelude@0.92.0
  - @effect-app/schema@0.83.0
  - @effect-app/vue@0.75.0

## 0.74.2

### Patch Changes

- Updated dependencies [3cf98d6]
  - @effect-app/schema@0.82.2
  - @effect-app/prelude@0.91.1
  - @effect-app/vue@0.74.2

## 0.74.1

### Patch Changes

- Updated dependencies [e0b2e24]
  - @effect-app/prelude@0.91.0
  - @effect-app/core@0.85.0
  - @effect-app/vue@0.74.1
  - @effect-app/schema@0.82.1

## 0.74.0

### Minor Changes

- ac36723: update dependencies

### Patch Changes

- Updated dependencies [ac36723]
  - @effect-app/prelude@0.90.0
  - @effect-app/schema@0.82.0
  - @effect-app/core@0.84.0
  - @effect-app/vue@0.74.0

## 0.73.11

### Patch Changes

- Updated dependencies [da80c66]
  - @effect-app/prelude@0.89.0
  - @effect-app/schema@0.81.0
  - @effect-app/vue@0.73.11

## 0.73.10

### Patch Changes

- Updated dependencies [8235a1a]
  - @effect-app/core@0.83.3
  - @effect-app/prelude@0.88.9
  - @effect-app/schema@0.80.6
  - @effect-app/vue@0.73.10

## 0.73.9

### Patch Changes

- Updated dependencies [f6e1e15]
  - @effect-app/schema@0.80.5
  - @effect-app/prelude@0.88.8
  - @effect-app/vue@0.73.9

## 0.73.8

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.83.2
  - @effect-app/prelude@0.88.7
  - @effect-app/schema@0.80.4
  - @effect-app/vue@0.73.8

## 0.73.7

### Patch Changes

- Updated dependencies [8a81a8f]
  - @effect-app/core@0.83.1
  - @effect-app/prelude@0.88.6
  - @effect-app/schema@0.80.3
  - @effect-app/vue@0.73.7

## 0.73.6

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.83.0
  - @effect-app/prelude@0.88.5
  - @effect-app/schema@0.80.2
  - @effect-app/vue@0.73.6

## 0.73.5

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.82.1
  - @effect-app/prelude@0.88.4
  - @effect-app/schema@0.80.1
  - @effect-app/vue@0.73.5

## 0.73.4

### Patch Changes

- Updated dependencies [4012f97]
  - @effect-app/schema@0.80.0
  - @effect-app/core@0.82.0
  - @effect-app/prelude@0.88.3
  - @effect-app/vue@0.73.4

## 0.73.3

### Patch Changes

- Updated dependencies [7f946cb]
  - @effect-app/prelude@0.88.2
  - @effect-app/core@0.81.1
  - @effect-app/vue@0.73.3
  - @effect-app/schema@0.79.1

## 0.73.2

### Patch Changes

- Updated dependencies [65886f2]
  - @effect-app/prelude@0.88.1
  - @effect-app/vue@0.73.2

## 0.73.1

### Patch Changes

- Updated dependencies [16ffb5e]
  - @effect-app/prelude@0.88.0
  - @effect-app/vue@0.73.1

## 0.73.0

### Minor Changes

- align v

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.81.0
  - @effect-app/prelude@0.87.0
  - @effect-app/schema@0.79.0
  - @effect-app/vue@0.73.0

## 0.72.0

### Minor Changes

- align v

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.80.0
  - @effect-app/prelude@0.86.0
  - @effect-app/schema@0.78.0
  - @effect-app/vue@0.72.0

## 0.71.16

### Patch Changes

- Updated dependencies [4627526]
  - @effect-app/prelude@0.85.5
  - @effect-app/vue@0.71.16

## 0.71.15

### Patch Changes

- Updated dependencies [081418b]
  - @effect-app/schema@0.77.1
  - @effect-app/prelude@0.85.4
  - @effect-app/vue@0.71.15

## 0.71.14

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.85.3
  - @effect-app/vue@0.71.14

## 0.71.13

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.85.2
  - @effect-app/vue@0.71.13

## 0.71.12

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.85.1
  - @effect-app/vue@0.71.12

## 0.71.11

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.85.0
  - @effect-app/schema@0.77.0
  - @effect-app/vue@0.71.11

## 0.71.10

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.84.0
  - @effect-app/schema@0.76.0
  - @effect-app/vue@0.71.10

## 0.71.9

### Patch Changes

- Updated dependencies [fa908e8]
  - @effect-app/prelude@0.83.0
  - @effect-app/vue@0.71.9

## 0.71.8

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.75.3
  - @effect-app/prelude@0.82.3
  - @effect-app/vue@0.71.8

## 0.71.7

### Patch Changes

- Updated dependencies [086c2b1]
  - @effect-app/schema@0.75.2
  - @effect-app/prelude@0.82.2
  - @effect-app/vue@0.71.7

## 0.71.6

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.75.1
  - @effect-app/prelude@0.82.1
  - @effect-app/vue@0.71.6

## 0.71.5

### Patch Changes

- Updated dependencies [68359de]
  - @effect-app/prelude@0.82.0
  - @effect-app/schema@0.75.0
  - @effect-app/vue@0.71.5

## 0.71.4

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.74.2
  - @effect-app/prelude@0.81.2
  - @effect-app/vue@0.71.4

## 0.71.3

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.74.1
  - @effect-app/prelude@0.81.1
  - @effect-app/vue@0.71.3

## 0.71.2

### Patch Changes

- Updated dependencies [771d7e6]
  - @effect-app/prelude@0.81.0
  - @effect-app/schema@0.74.0
  - @effect-app/vue@0.71.2

## 0.71.1

### Patch Changes

- Updated dependencies [af19954]
  - @effect-app/core@0.79.1
  - @effect-app/prelude@0.80.1
  - @effect-app/schema@0.73.1
  - @effect-app/vue@0.71.1

## 0.71.0

### Minor Changes

- 1f6b9a1: update packages

### Patch Changes

- Updated dependencies [1f6b9a1]
  - @effect-app/prelude@0.80.0
  - @effect-app/schema@0.73.0
  - @effect-app/core@0.79.0
  - @effect-app/vue@0.71.0

## 0.70.0

### Minor Changes

- c528c33: initial alignment of Schema with effect/schema

### Patch Changes

- Updated dependencies [c528c33]
  - @effect-app/prelude@0.79.0
  - @effect-app/schema@0.72.0
  - @effect-app/core@0.78.0
  - @effect-app/vue@0.70.0

## 0.69.3

### Patch Changes

- Updated dependencies [d4a6be2]
  - @effect-app/prelude@0.78.2
  - @effect-app/vue@0.69.3

## 0.69.2

### Patch Changes

- Updated dependencies [4c9e60a]
  - @effect-app/prelude@0.78.1
  - @effect-app/vue@0.69.2

## 0.69.1

### Patch Changes

- ab7eddc: update packages
- Updated dependencies [ab7eddc]
- Updated dependencies [da85f48]
  - @effect-app/prelude@0.78.0
  - @effect-app/core@0.77.0
  - @effect-app/vue@0.69.1
  - @effect-app/schema@0.71.0

## 0.69.0

### Minor Changes

- d462c64: rename `apply` to `pipe` to align with Effect

### Patch Changes

- Updated dependencies [d462c64]
  - @effect-app/schema@0.70.0
  - @effect-app/core@0.76.0
  - @effect-app/vue@0.69.0
  - @effect-app/prelude@0.77.3

## 0.68.6

### Patch Changes

- Updated dependencies [26a3bc8]
  - @effect-app/schema@0.69.2
  - @effect-app/prelude@0.77.2
  - @effect-app/vue@0.68.6

## 0.68.5

### Patch Changes

- 3430378d: update packages
- Updated dependencies [9efeed84]
- Updated dependencies [3430378d]
  - @effect-app/core@0.75.1
  - @effect-app/vue@0.68.5
  - @effect-app/prelude@0.77.1
  - @effect-app/schema@0.69.1

## 0.68.4

### Patch Changes

- Updated dependencies [88f5695c]
  - @effect-app/prelude@0.77.0
  - @effect-app/schema@0.69.0
  - @effect-app/core@0.75.0
  - @effect-app/vue@0.68.4

## 0.68.3

### Patch Changes

- Updated dependencies [46719cec]
  - @effect-app/prelude@0.76.0
  - @effect-app/schema@0.68.0
  - @effect-app/core@0.74.0
  - @effect-app/vue@0.68.3

## 0.68.2

### Patch Changes

- Updated dependencies [5813c6b2]
  - @effect-app/core@0.73.1
  - @effect-app/prelude@0.75.2
  - @effect-app/schema@0.67.2
  - @effect-app/vue@0.68.2

## 0.68.1

### Patch Changes

- Updated dependencies [a644e7b5]
  - @effect-app/prelude@0.75.1
  - @effect-app/schema@0.67.1
  - @effect-app/vue@0.68.1

## 0.68.0

### Minor Changes

- 6c180253: cleanup

### Patch Changes

- Updated dependencies [6c180253]
  - @effect-app/prelude@0.75.0
  - @effect-app/schema@0.67.0
  - @effect-app/core@0.73.0
  - @effect-app/vue@0.68.0

## 0.67.4

### Patch Changes

- Updated dependencies [f436ce54]
  - @effect-app/schema@0.66.0
  - @effect-app/prelude@0.74.4
  - @effect-app/vue@0.67.4

## 0.67.3

### Patch Changes

- 7ff1f6f9: update packages
- 04f6bafa: update packages
- Updated dependencies [7ff1f6f9]
- Updated dependencies [04f6bafa]
  - @effect-app/prelude@0.74.3
  - @effect-app/core@0.72.1
  - @effect-app/vue@0.67.3
  - @effect-app/schema@0.65.3

## 0.67.2

### Patch Changes

- Updated dependencies [07c0dbfc]
  - @effect-app/schema@0.65.2
  - @effect-app/prelude@0.74.2
  - @effect-app/vue@0.67.2

## 0.67.1

### Patch Changes

- Updated dependencies [a7a9f51f]
  - @effect-app/schema@0.65.1
  - @effect-app/prelude@0.74.1
  - @effect-app/vue@0.67.1

## 0.67.0

### Minor Changes

- 0a4bfbc7: update packages

### Patch Changes

- Updated dependencies [0a4bfbc7]
  - @effect-app/prelude@0.74.0
  - @effect-app/schema@0.65.0
  - @effect-app/core@0.72.0
  - @effect-app/vue@0.67.0

## 0.66.5

### Patch Changes

- Updated dependencies [baf5a2b7]
- Updated dependencies [56583d9b]
  - @effect-app/core@0.71.5
  - @effect-app/prelude@0.73.5
  - @effect-app/schema@0.64.5
  - @effect-app/vue@0.66.5

## 0.66.4

### Patch Changes

- update packages
- Updated dependencies
  - @effect-app/prelude@0.73.4
  - @effect-app/core@0.71.4
  - @effect-app/schema@0.64.4
  - @effect-app/vue@0.66.4

## 0.66.3

### Patch Changes

- Updated dependencies [99205b44]
  - @effect-app/core@0.71.3
  - @effect-app/prelude@0.73.3
  - @effect-app/schema@0.64.3
  - @effect-app/vue@0.66.3

## 0.66.2

### Patch Changes

- 002cdb31: update packages
- Updated dependencies [002cdb31]
  - @effect-app/prelude@0.73.2
  - @effect-app/core@0.71.2
  - @effect-app/vue@0.66.2
  - @effect-app/schema@0.64.2

## 0.66.1

### Patch Changes

- Updated dependencies [868919c8]
  - @effect-app/schema@0.64.1
  - @effect-app/core@0.71.1
  - @effect-app/prelude@0.73.1
  - @effect-app/vue@0.66.1

## 0.66.0

### Minor Changes

- 90af6a41: update packages

### Patch Changes

- Updated dependencies [90af6a41]
  - @effect-app/prelude@0.73.0
  - @effect-app/schema@0.64.0
  - @effect-app/core@0.71.0
  - @effect-app/vue@0.66.0

## 0.65.9

### Patch Changes

- Updated dependencies [de419614]
  - @effect-app/prelude@0.72.9
  - @effect-app/vue@0.65.9

## 0.65.8

### Patch Changes

- Updated dependencies [ed346253]
  - @effect-app/prelude@0.72.8
  - @effect-app/vue@0.65.8

## 0.65.7

### Patch Changes

- ff54e102: update packages
- Updated dependencies [ff54e102]
  - @effect-app/prelude@0.72.7
  - @effect-app/core@0.70.2
  - @effect-app/vue@0.65.7
  - @effect-app/schema@0.63.2

## 0.65.6

### Patch Changes

- Updated dependencies [ef626697]
  - @effect-app/prelude@0.72.6
  - @effect-app/vue@0.65.6

## 0.65.5

### Patch Changes

- Updated dependencies [60615760]
  - @effect-app/prelude@0.72.5
  - @effect-app/vue@0.65.5

## 0.65.4

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.72.4
  - @effect-app/vue@0.65.4

## 0.65.3

### Patch Changes

- Updated dependencies [f03b6b48]
  - @effect-app/prelude@0.72.3
  - @effect-app/vue@0.65.3

## 0.65.2

### Patch Changes

- Updated dependencies [3f0dba21]
  - @effect-app/core@0.70.1
  - @effect-app/prelude@0.72.2
  - @effect-app/schema@0.63.1
  - @effect-app/vue@0.65.2

## 0.65.1

### Patch Changes

- Updated dependencies [8b0e01b4]
  - @effect-app/prelude@0.72.1
  - @effect-app/vue@0.65.1

## 0.65.0

### Minor Changes

- 283ebbe7: update packages

### Patch Changes

- Updated dependencies [283ebbe7]
  - @effect-app/prelude@0.72.0
  - @effect-app/schema@0.63.0
  - @effect-app/core@0.70.0
  - @effect-app/vue@0.65.0

## 0.64.1

### Patch Changes

- Updated dependencies [d1a6193b]
  - @effect-app/prelude@0.71.1
  - @effect-app/core@0.69.1
  - @effect-app/vue@0.64.1
  - @effect-app/schema@0.62.5

## 0.64.0

### Minor Changes

- 40a6c3b6: update packages

### Patch Changes

- Updated dependencies [40a6c3b6]
  - @effect-app/prelude@0.71.0
  - @effect-app/core@0.69.0
  - @effect-app/vue@0.64.0
  - @effect-app/schema@0.62.4

## 0.63.4

### Patch Changes

- housekeeping: update packages
- Updated dependencies
  - @effect-app/prelude@0.70.4
  - @effect-app/core@0.68.3
  - @effect-app/vue@0.63.4
  - @effect-app/schema@0.62.3

## 0.63.3

### Patch Changes

- Updated dependencies [e4185126]
  - @effect-app/prelude@0.70.3
  - @effect-app/vue@0.63.3

## 0.63.2

### Patch Changes

- 263a56b9: update packages
- Updated dependencies [263a56b9]
  - @effect-app/prelude@0.70.2
  - @effect-app/core@0.68.2
  - @effect-app/vue@0.63.2
  - @effect-app/schema@0.62.2

## 0.63.1

### Patch Changes

- aa3c98d1: update packages
- Updated dependencies [aa3c98d1]
  - @effect-app/prelude@0.70.1
  - @effect-app/schema@0.62.1
  - @effect-app/core@0.68.1
  - @effect-app/vue@0.63.1

## 0.63.0

### Minor Changes

- update packages

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.68.0
  - @effect-app/prelude@0.70.0
  - @effect-app/schema@0.62.0
  - @effect-app/vue@0.63.0

## 0.62.10

### Patch Changes

- Updated dependencies [9c347b64]
  - @effect-app/schema@0.61.1
  - @effect-app/prelude@0.69.10
  - @effect-app/vue@0.62.10

## 0.62.9

### Patch Changes

- Updated dependencies [fdd19b0b]
  - @effect-app/schema@0.61.0
  - @effect-app/prelude@0.69.9
  - @effect-app/vue@0.62.9

## 0.62.8

### Patch Changes

- d7dd36d4: update packages
- Updated dependencies [d7dd36d4]
  - @effect-app/prelude@0.69.8
  - @effect-app/schema@0.60.5
  - @effect-app/core@0.67.5
  - @effect-app/vue@0.62.8

## 0.62.7

### Patch Changes

- 780a6718: update packages
- Updated dependencies [780a6718]
  - @effect-app/prelude@0.69.7
  - @effect-app/core@0.67.4
  - @effect-app/vue@0.62.7
  - @effect-app/schema@0.60.4

## 0.62.6

### Patch Changes

- Updated dependencies [57f506e7]
  - @effect-app/prelude@0.69.6
  - @effect-app/vue@0.62.6

## 0.62.5

### Patch Changes

- Updated dependencies [8c0b8270]
  - @effect-app/prelude@0.69.5
  - @effect-app/vue@0.62.5

## 0.62.4

### Patch Changes

- da7a7627: add vue form buildFormFromSchema
- 84e54d54: Update packages
- Updated dependencies [da7a7627]
- Updated dependencies [84e54d54]
  - @effect-app/vue@0.62.4
  - @effect-app/prelude@0.69.4
  - @effect-app/core@0.67.3
  - @effect-app/schema@0.60.3

## 0.62.3

### Patch Changes

- 696a525e: update packages
- Updated dependencies [696a525e]
  - @effect-app/prelude@0.69.3
  - @effect-app/schema@0.60.2
  - @effect-app/core@0.67.2
  - @effect-app/vue@0.62.3

## 0.62.2

### Patch Changes

- Updated dependencies [f8cb0efd]
  - @effect-app/prelude@0.69.2
  - @effect-app/vue@0.62.2

## 0.62.1

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.67.1
  - @effect-app/prelude@0.69.1
  - @effect-app/schema@0.60.1
  - @effect-app/vue@0.62.1

## 0.62.0

### Minor Changes

- housekeeping: update packages

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.69.0
  - @effect-app/schema@0.60.0
  - @effect-app/core@0.67.0
  - @effect-app/vue@0.62.0

## 0.61.15

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.68.3
  - @effect-app/vue@0.61.15

## 0.61.14

### Patch Changes

- Updated dependencies [7118bf61]
  - @effect-app/prelude@0.68.2
  - @effect-app/vue@0.61.14

## 0.61.13

### Patch Changes

- Updated dependencies [56a4418f]
  - @effect-app/schema@0.59.0
  - @effect-app/prelude@0.68.1
  - @effect-app/vue@0.61.13

## 0.61.12

### Patch Changes

- Updated dependencies [271e2c7a]
  - @effect-app/prelude@0.68.0
  - @effect-app/schema@0.58.0
  - @effect-app/core@0.66.0
  - @effect-app/vue@0.61.12

## 0.61.11

### Patch Changes

- Updated dependencies [89bae16e]
  - @effect-app/core@0.65.5
  - @effect-app/prelude@0.67.10
  - @effect-app/schema@0.57.10
  - @effect-app/vue@0.61.11

## 0.61.10

### Patch Changes

- 838eeb10: update packages
- Updated dependencies [838eeb10]
  - @effect-app/prelude@0.67.9
  - @effect-app/schema@0.57.9
  - @effect-app/vue@0.61.10

## 0.61.9

### Patch Changes

- Updated dependencies [0b279a80]
  - @effect-app/core@0.65.4
  - @effect-app/prelude@0.67.8
  - @effect-app/schema@0.57.8
  - @effect-app/vue@0.61.9

## 0.61.8

### Patch Changes

- Updated dependencies [50c7fe31]
  - @effect-app/prelude@0.67.7
  - @effect-app/vue@0.61.8

## 0.61.7

### Patch Changes

- Updated dependencies [7fc3cfbe]
  - @effect-app/prelude@0.67.6
  - @effect-app/vue@0.61.7

## 0.61.6

### Patch Changes

- Updated dependencies [26087368]
  - @effect-app/prelude@0.67.5
  - @effect-app/core@0.65.3
  - @effect-app/vue@0.61.6
  - @effect-app/schema@0.57.7

## 0.61.5

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.65.2
  - @effect-app/prelude@0.67.4
  - @effect-app/schema@0.57.6
  - @effect-app/vue@0.61.5

## 0.61.4

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.65.1
  - @effect-app/prelude@0.67.3
  - @effect-app/schema@0.57.5
  - @effect-app/vue@0.61.4

## 0.61.3

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.67.2
  - @effect-app/vue@0.61.3

## 0.61.2

### Patch Changes

- fix types
- Updated dependencies
  - @effect-app/vue@0.61.2

## 0.61.1

### Patch Changes

- Updated dependencies [924817d9]
  - @effect-app/prelude@0.67.1
  - @effect-app/vue@0.61.1

## 0.61.0

### Minor Changes

- 51b546c5: feat: Convert clientFor to use @effect/platform HttpClient

### Patch Changes

- Updated dependencies [51b546c5]
  - @effect-app/prelude@0.67.0
  - @effect-app/core@0.65.0
  - @effect-app/vue@0.61.0
  - @effect-app/schema@0.57.4

## 0.60.3

### Patch Changes

- 32c91f95: update packages
- Updated dependencies [32c91f95]
- Updated dependencies [5f3ae060]
  - @effect-app/vue@0.60.3
  - @effect-app/prelude@0.66.0
  - @effect-app/core@0.64.0
  - @effect-app/schema@0.57.3

## 0.60.2

### Patch Changes

- 87e29b7d: export httpclient
- Updated dependencies [87e29b7d]
  - @effect-app/prelude@0.65.2
  - @effect-app/core@0.63.2
  - @effect-app/vue@0.60.2
  - @effect-app/schema@0.57.2

## 0.60.1

### Patch Changes

- fix tsplus.config for pnpm
- Updated dependencies
  - @effect-app/core@0.63.1
  - @effect-app/prelude@0.65.1
  - @effect-app/schema@0.57.1
  - @effect-app/vue@0.60.1

## 0.60.0

### Minor Changes

- update packages

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.65.0
  - @effect-app/schema@0.57.0
  - @effect-app/core@0.63.0
  - @effect-app/vue@0.60.0

## 0.59.0

### Minor Changes

- update packages, improve error reporting

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.62.0
  - @effect-app/prelude@0.64.0
  - @effect-app/schema@0.56.0
  - @effect-app/vue@0.59.0

## 0.58.1

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.63.1
  - @effect-app/vue@0.58.1

## 0.58.0

### Minor Changes

- add match and update packages

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.63.0
  - @effect-app/schema@0.55.0
  - @effect-app/core@0.61.0
  - @effect-app/vue@0.58.0

## 0.57.0

### Minor Changes

- update packages

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.62.0
  - @effect-app/schema@0.54.0
  - @effect-app/core@0.60.0
  - @effect-app/vue@0.57.0

## 0.56.0

### Minor Changes

- housekeeping: update packages

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.61.0
  - @effect-app/schema@0.53.0
  - @effect-app/core@0.59.0
  - @effect-app/vue@0.56.0

## 0.55.4

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.58.4
  - @effect-app/prelude@0.60.4
  - @effect-app/schema@0.52.4
  - @effect-app/vue@0.55.4

## 0.55.3

### Patch Changes

- Updated dependencies [6b002041]
- Updated dependencies
  - @effect-app/core@0.58.3
  - @effect-app/prelude@0.60.3
  - @effect-app/schema@0.52.3
  - @effect-app/vue@0.55.3

## 0.55.2

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.58.2
  - @effect-app/prelude@0.60.2
  - @effect-app/schema@0.52.2
  - @effect-app/vue@0.55.2

## 0.55.1

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.60.1
  - @effect-app/core@0.58.1
  - @effect-app/vue@0.55.1
  - @effect-app/schema@0.52.1

## 0.55.0

### Minor Changes

- 4d2e68df: Switch to effect meta package

### Patch Changes

- Updated dependencies [4d2e68df]
  - @effect-app/prelude@0.60.0
  - @effect-app/schema@0.52.0
  - @effect-app/core@0.58.0
  - @effect-app/vue@0.55.0

## 0.54.7

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.59.7
  - @effect-app/vue@0.54.7

## 0.54.6

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.59.6
  - @effect-app/vue@0.54.6

## 0.54.5

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.57.5
  - @effect-app/prelude@0.59.5
  - @effect-app/schema@0.51.5
  - @effect-app/vue@0.54.5

## 0.54.4

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.57.4
  - @effect-app/prelude@0.59.4
  - @effect-app/schema@0.51.4
  - @effect-app/vue@0.54.4

## 0.54.3

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.57.3
  - @effect-app/prelude@0.59.3
  - @effect-app/schema@0.51.3
  - @effect-app/vue@0.54.3

## 0.54.2

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.57.2
  - @effect-app/prelude@0.59.2
  - @effect-app/schema@0.51.2
  - @effect-app/vue@0.54.2

## 0.54.1

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.57.1
  - @effect-app/prelude@0.59.1
  - @effect-app/schema@0.51.1
  - @effect-app/vue@0.54.1

## 0.54.0

### Minor Changes

- c80b9e7a: Updated to latest Effect

### Patch Changes

- Updated dependencies [c80b9e7a]
  - @effect-app/prelude@0.59.0
  - @effect-app/schema@0.51.0
  - @effect-app/core@0.57.0
  - @effect-app/vue@0.54.0

## 0.53.2

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.58.2
  - @effect-app/vue@0.53.2

## 0.53.1

### Patch Changes

- update packages
- Updated dependencies
  - @effect-app/core@0.56.1
  - @effect-app/prelude@0.58.1
  - @effect-app/schema@0.50.1
  - @effect-app/vue@0.53.1

## 0.53.0

### Minor Changes

- 7f4754d2: fix maximum number rule generation

### Patch Changes

- Updated dependencies [7f4754d2]
  - @effect-app/vue@0.53.0

## 0.52.0

### Minor Changes

- housekeeping: update packages

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.58.0
  - @effect-app/schema@0.50.0
  - @effect-app/core@0.56.0
  - @effect-app/vue@0.52.0

## 0.51.2

### Patch Changes

- Updated dependencies [aa9c3126]
  - @effect-app/prelude@0.57.0
  - @effect-app/vue@0.51.2

## 0.51.1

### Patch Changes

- Updated dependencies [e4609777]
  - @effect-app/prelude@0.56.1
  - @effect-app/vue@0.51.1

## 0.51.0

### Minor Changes

- update packages

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.55.0
  - @effect-app/prelude@0.56.0
  - @effect-app/schema@0.49.0
  - @effect-app/vue@0.51.0

## 0.50.2

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.55.2
  - @effect-app/vue@0.50.2

## 0.50.1

### Patch Changes

- Update packages
- Updated dependencies
  - @effect-app/prelude@0.55.1
  - @effect-app/schema@0.48.1
  - @effect-app/core@0.54.1
  - @effect-app/vue@0.50.1

## 0.50.0

### Minor Changes

- update packages

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.54.0
  - @effect-app/prelude@0.55.0
  - @effect-app/schema@0.48.0
  - @effect-app/vue@0.50.0

## 0.49.0

### Minor Changes

- b7edf05e: change name of prop value to data in MutationSuccess

### Patch Changes

- Updated dependencies [b7edf05e]
  - @effect-app/vue@0.49.0

## 0.48.0

### Minor Changes

- a756a82d: Use ADT for MutationResult and return as single reactive value.

### Patch Changes

- Updated dependencies [a756a82d]
  - @effect-app/vue@0.48.0

## 0.47.1

### Patch Changes

- d72db1f1: Revert vue bump
- Updated dependencies [d72db1f1]
  - @effect-app/vue@0.47.1

## 0.47.0

### Minor Changes

- 4269bbd8: value -> success prop renaming, unpacking fo returned computed ref

### Patch Changes

- Updated dependencies [4269bbd8]
  - @effect-app/vue@0.47.0

## 0.46.3

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.54.0
  - @effect-app/vue@0.46.3

## 0.46.2

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.53.2
  - @effect-app/vue@0.46.2

## 0.46.1

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.53.1
  - @effect-app/prelude@0.53.1
  - @effect-app/schema@0.47.1
  - @effect-app/vue@0.46.1

## 0.46.0

### Minor Changes

- Update packages

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.53.0
  - @effect-app/prelude@0.53.0
  - @effect-app/schema@0.47.0
  - @effect-app/vue@0.46.0

## 0.45.2

### Patch Changes

- Enhance validation
- Updated dependencies
  - @effect-app/vue@0.45.2

## 0.45.1

### Patch Changes

- Improve validation
- Updated dependencies
  - @effect-app/vue@0.45.1

## 0.45.0

### Minor Changes

- Add validation message customization

### Patch Changes

- Updated dependencies
  - @effect-app/vue@0.45.0

## 0.44.0

### Minor Changes

- Update packages

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.52.0
  - @effect-app/prelude@0.52.0
  - @effect-app/schema@0.46.0
  - @effect-app/vue@0.44.0

## 0.43.0

### Minor Changes

- Update packages

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.51.0
  - @effect-app/schema@0.45.0
  - @effect-app/core@0.51.0
  - @effect-app/vue@0.43.0

## 0.42.3

### Patch Changes

- Updated dependencies [c78a54ff]
  - @effect-app/prelude@0.50.1
  - @effect-app/vue@0.42.3

## 0.42.2

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.50.0
  - @effect-app/vue@0.42.2

## 0.42.1

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.49.1
  - @effect-app/vue@0.42.1

## 0.42.0

### Minor Changes

- a

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @effect-app/prelude@0.49.0
  - @effect-app/schema@0.44.0
  - @effect-app/core@0.50.0
  - @effect-app/vue@0.42.0

## 0.41.3

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.49.1
  - @effect-app/prelude@0.48.3
  - @effect-app/schema@0.43.3
  - @effect-app/vue@0.41.3

## 0.41.2

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.43.2
  - @effect-app/prelude@0.48.2
  - @effect-app/vue@0.41.2

## 0.41.1

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.43.1
  - @effect-app/prelude@0.48.1
  - @effect-app/vue@0.41.1

## 0.41.0

### Minor Changes

- Compiler test

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.49.0
  - @effect-app/prelude@0.48.0
  - @effect-app/schema@0.43.0
  - @effect-app/vue@0.41.0

## 0.40.0

### Minor Changes

- Update depdendencies

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.47.0
  - @effect-app/schema@0.42.0
  - @effect-app/core@0.48.0
  - @effect-app/vue@0.40.0

## 0.39.16

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.41.2
  - @effect-app/prelude@0.46.2
  - @effect-app/vue@0.39.16

## 0.39.15

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.41.1
  - @effect-app/prelude@0.46.1
  - @effect-app/vue@0.39.15

## 0.39.14

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.46.0
  - @effect-app/schema@0.41.0
  - @effect-app/vue@0.39.14

## 0.39.13

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.45.0
  - @effect-app/schema@0.40.0
  - @effect-app/vue@0.39.13

## 0.39.12

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.44.12
  - @effect-app/schema@0.39.12
  - @effect-app/vue@0.39.12

## 0.39.11

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.39.11
  - @effect-app/prelude@0.44.11
  - @effect-app/vue@0.39.11

## 0.39.10

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.39.10
  - @effect-app/prelude@0.44.10
  - @effect-app/vue@0.39.10

## 0.39.9

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.44.9
  - @effect-app/schema@0.39.9
  - @effect-app/vue@0.39.9

## 0.39.8

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.39.8
  - @effect-app/prelude@0.44.8
  - @effect-app/vue@0.39.8

## 0.39.7

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.39.7
  - @effect-app/prelude@0.44.7
  - @effect-app/vue@0.39.7

## 0.39.6

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.39.6
  - @effect-app/prelude@0.44.6
  - @effect-app/vue@0.39.6

## 0.39.5

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.44.5
  - @effect-app/schema@0.39.5
  - @effect-app/vue@0.39.5

## 0.39.4

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.44.4
  - @effect-app/core@0.47.1
  - @effect-app/vue@0.39.4
  - @effect-app/schema@0.39.4

## 0.39.3

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.44.3
  - @effect-app/schema@0.39.3
  - @effect-app/vue@0.39.3

## 0.39.2

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.44.2
  - @effect-app/schema@0.39.2
  - @effect-app/vue@0.39.2

## 0.39.1

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.44.1
  - @effect-app/schema@0.39.1
  - @effect-app/vue@0.39.1

## 0.39.0

### Minor Changes

- update dependencies

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.44.0
  - @effect-app/schema@0.39.0
  - @effect-app/core@0.47.0
  - @effect-app/vue@0.39.0

## 0.38.1

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.43.0
  - @effect-app/vue@0.38.1

## 0.38.0

### Minor Changes

- update dependencies

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.46.0
  - @effect-app/prelude@0.42.0
  - @effect-app/schema@0.38.0
  - @effect-app/vue@0.38.0

## 0.37.0

### Minor Changes

- Update dependencies

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.41.0
  - @effect-app/schema@0.37.0
  - @effect-app/core@0.45.0
  - @effect-app/vue@0.37.0

## 0.36.2

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.44.0
  - @effect-app/prelude@0.40.1
  - @effect-app/schema@0.36.1
  - @effect-app/vue@0.36.2

## 0.36.1

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.40.0
  - @effect-app/schema@0.36.0
  - @effect-app/vue@0.36.1

## 0.36.0

### Minor Changes

- update packages

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.39.0
  - @effect-app/schema@0.35.0
  - @effect-app/core@0.43.0
  - @effect-app/vue@0.36.0

## 0.35.0

### Minor Changes

- update packages and cleanup

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.38.0
  - @effect-app/schema@0.34.0
  - @effect-app/core@0.42.0
  - @effect-app/vue@0.35.0

## 0.34.1

### Patch Changes

- Fix optional number parsing
- Updated dependencies
  - @effect-app/vue@0.34.1

## 0.34.0

### Minor Changes

- Update packages

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.37.0
  - @effect-app/schema@0.33.0
  - @effect-app/core@0.41.0
  - @effect-app/vue@0.34.0

## 0.33.2

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.36.1
  - @effect-app/vue@0.33.2

## 0.33.1

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.36.0
  - @effect-app/vue@0.33.1

## 0.33.0

### Minor Changes

- update dependencies

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.40.0
  - @effect-app/prelude@0.35.0
  - @effect-app/schema@0.32.0
  - @effect-app/vue@0.33.0

## 0.32.1

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.39.1
  - @effect-app/prelude@0.34.1
  - @effect-app/schema@0.31.1
  - @effect-app/vue@0.32.1

## 0.32.0

### Minor Changes

- update packages

### Patch Changes

- Updated dependencies
- Updated dependencies [ba4849c9]
  - @effect-app/prelude@0.34.0
  - @effect-app/schema@0.31.0
  - @effect-app/core@0.39.0
  - @effect-app/vue@0.32.0

## 0.31.6

### Patch Changes

- Update packages
- Updated dependencies
  - @effect-app/prelude@0.33.4
  - @effect-app/schema@0.30.2
  - @effect-app/core@0.38.1
  - @effect-app/vue@0.31.6

## 0.31.5

### Patch Changes

- fup
- Updated dependencies
  - @effect-app/prelude@0.33.3
  - @effect-app/vue@0.31.5

## 0.31.4

### Patch Changes

- fup
- Updated dependencies
  - @effect-app/vue@0.31.4

## 0.31.3

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.30.1
  - @effect-app/prelude@0.33.2
  - @effect-app/vue@0.31.3

## 0.31.2

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.33.1
  - @effect-app/vue@0.31.2

## 0.31.1

### Patch Changes

- fup
- Updated dependencies
  - @effect-app/vue@0.31.1

## 0.31.0

### Minor Changes

- improve min/max/range for numbers.

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.33.0
  - @effect-app/schema@0.30.0
  - @effect-app/vue@0.31.0

## 0.30.2

### Patch Changes

- FUP
- Updated dependencies
  - @effect-app/vue@0.30.2

## 0.30.1

### Patch Changes

- fup
- Updated dependencies
  - @effect-app/vue@0.30.1

## 0.30.0

### Minor Changes

- Properly identify number schemas

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.32.0
  - @effect-app/vue@0.30.0

## 0.29.0

### Minor Changes

- Update packages
- feat(form): number vs string

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @effect-app/prelude@0.31.0
  - @effect-app/schema@0.29.0
  - @effect-app/core@0.38.0
  - @effect-app/vue@0.29.0

## 0.28.2

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.30.2
  - @effect-app/vue@0.28.2

## 0.28.1

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.30.1
  - @effect-app/vue@0.28.1

## 0.28.0

### Minor Changes

- Update to latest effect

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.30.0
  - @effect-app/schema@0.28.0
  - @effect-app/core@0.37.0
  - @effect-app/vue@0.28.0

## 0.27.2

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.36.1
  - @effect-app/prelude@0.29.2
  - @effect-app/schema@0.27.1
  - @effect-app/vue@0.27.2

## 0.27.1

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.29.1
  - @effect-app/vue@0.27.1

## 0.27.0

### Minor Changes

- update packages

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.29.0
  - @effect-app/schema@0.27.0
  - @effect-app/core@0.36.0
  - @effect-app/vue@0.27.0

## 0.26.0

### Minor Changes

- Update packages

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.28.0
  - @effect-app/schema@0.26.0
  - @effect-app/core@0.35.0
  - @effect-app/vue@0.26.0

## 0.25.1

### Patch Changes

- fix dep
- Updated dependencies
  - @effect-app/prelude@0.27.1
  - @effect-app/schema@0.25.1
  - @effect-app/vue@0.25.1

## 0.25.0

### Minor Changes

- update packages

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.27.0
  - @effect-app/schema@0.25.0
  - @effect-app/core@0.34.0
  - @effect-app/vue@0.25.0

## 0.24.2

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.26.2
  - @effect-app/vue@0.24.2

## 0.24.1

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.26.1
  - @effect-app/vue@0.24.1

## 0.24.0

### Minor Changes

- Update packages, add support for class features to schema and optic

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.33.0
  - @effect-app/prelude@0.26.0
  - @effect-app/schema@0.24.0
  - @effect-app/vue@0.24.0

## 0.23.6

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.32.3
  - @effect-app/prelude@0.25.3
  - @effect-app/schema@0.23.3
  - @effect-app/vue@0.23.6

## 0.23.5

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.32.2
  - @effect-app/prelude@0.25.2
  - @effect-app/schema@0.23.2
  - @effect-app/vue@0.23.5

## 0.23.4

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.25.1
  - @effect-app/vue@0.23.4

## 0.23.3

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.25.0
  - @effect-app/vue@0.23.3

## 0.23.2

### Patch Changes

- Fix compilation
- Updated dependencies
  - @effect-app/core@0.32.1
  - @effect-app/prelude@0.24.2
  - @effect-app/schema@0.23.1
  - @effect-app/vue@0.23.2

## 0.23.1

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.24.1
  - @effect-app/vue@0.23.1

## 0.23.0

### Minor Changes

- Update tsplus with companion instance extensions

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.24.0
  - @effect-app/schema@0.23.0
  - @effect-app/core@0.32.0
  - @effect-app/vue@0.23.0

## 0.22.7

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.31.0
  - @effect-app/prelude@0.23.7
  - @effect-app/schema@0.22.4
  - @effect-app/vue@0.22.7

## 0.22.6

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.30.3
  - @effect-app/prelude@0.23.6
  - @effect-app/schema@0.22.3
  - @effect-app/vue@0.22.6

## 0.22.5

### Patch Changes

- fix service tag
- Updated dependencies
  - @effect-app/core@0.30.2
  - @effect-app/prelude@0.23.5
  - @effect-app/schema@0.22.2
  - @effect-app/vue@0.22.5

## 0.22.4

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.23.4
  - @effect-app/vue@0.22.4

## 0.22.3

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.23.3
  - @effect-app/vue@0.22.3

## 0.22.2

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.23.2
  - @effect-app/core@0.30.1
  - @effect-app/vue@0.22.2
  - @effect-app/schema@0.22.1

## 0.22.1

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.23.1
  - @effect-app/vue@0.22.1

## 0.22.0

### Minor Changes

- Update Effect

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.30.0
  - @effect-app/prelude@0.23.0
  - @effect-app/schema@0.22.0
  - @effect-app/vue@0.22.0

## 0.21.1

### Patch Changes

- fix form out on null
- Updated dependencies
  - @effect-app/vue@0.21.1

## 0.21.0

### Minor Changes

- d01ada27: Improve validation error display

### Patch Changes

- Updated dependencies [00d34a69]
- Updated dependencies [d01ada27]
  - @effect-app/schema@0.21.0
  - @effect-app/vue@0.21.0
  - @effect-app/prelude@0.22.5

## 0.20.4

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.22.4
  - @effect-app/vue@0.20.4

## 0.20.3

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.22.3
  - @effect-app/vue@0.20.3

## 0.20.2

### Patch Changes

- Update packages
- Updated dependencies
  - @effect-app/prelude@0.22.2
  - @effect-app/schema@0.20.1
  - @effect-app/core@0.29.1
  - @effect-app/vue@0.20.2

## 0.20.1

### Patch Changes

- Updated dependencies [d89f88cb]
  - @effect-app/prelude@0.22.1
  - @effect-app/vue@0.20.1

## 0.20.0

### Minor Changes

- b967055c: Replace fp-ts/core with effect/data

### Patch Changes

- Updated dependencies [b967055c]
  - @effect-app/prelude@0.22.0
  - @effect-app/schema@0.20.0
  - @effect-app/core@0.29.0
  - @effect-app/vue@0.20.0

## 0.19.5

### Patch Changes

- Updated dependencies [28d5530b]
  - @effect-app/prelude@0.21.14
  - @effect-app/vue@0.19.5

## 0.19.4

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.28.0
  - @effect-app/prelude@0.21.13
  - @effect-app/schema@0.19.4
  - @effect-app/vue@0.19.4

## 0.19.3

### Patch Changes

- Updated dependencies [39da5db8]
  - @effect-app/core@0.27.0
  - @effect-app/prelude@0.21.12
  - @effect-app/schema@0.19.3
  - @effect-app/vue@0.19.3

## 0.19.2

### Patch Changes

- Updated dependencies [4679321f]
  - @effect-app/core@0.26.0
  - @effect-app/prelude@0.21.11
  - @effect-app/schema@0.19.2
  - @effect-app/vue@0.19.2

## 0.19.1

### Patch Changes

- Updated dependencies [d66406c9]
  - @effect-app/core@0.25.1
  - @effect-app/prelude@0.21.10
  - @effect-app/schema@0.19.1
  - @effect-app/vue@0.19.1

## 0.19.0

### Minor Changes

- b385e928: Update packages

### Patch Changes

- Updated dependencies [b385e928]
  - @effect-app/schema@0.19.0
  - @effect-app/core@0.25.0
  - @effect-app/vue@0.19.0
  - @effect-app/prelude@0.21.9

## 0.18.8

### Patch Changes

- Updated dependencies [c4b4a20a]
  - @effect-app/core@0.24.1
  - @effect-app/prelude@0.21.8
  - @effect-app/schema@0.18.7
  - @effect-app/vue@0.18.8

## 0.18.7

### Patch Changes

- Updated dependencies [3d49bb4a]
  - @effect-app/schema@0.18.6
  - @effect-app/prelude@0.21.7
  - @effect-app/vue@0.18.7

## 0.18.6

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.24.0
  - @effect-app/prelude@0.21.6
  - @effect-app/schema@0.18.5
  - @effect-app/vue@0.18.6

## 0.18.5

### Patch Changes

- Updated dependencies [8da4c8fc]
  - @effect-app/core@0.23.1
  - @effect-app/prelude@0.21.5
  - @effect-app/schema@0.18.4
  - @effect-app/vue@0.18.5

## 0.18.4

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.23.0
  - @effect-app/prelude@0.21.4
  - @effect-app/schema@0.18.3
  - @effect-app/vue@0.18.4

## 0.18.3

### Patch Changes

- Updated dependencies [c29ab9fa]
  - @effect-app/prelude@0.21.3
  - @effect-app/vue@0.18.3

## 0.18.2

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.22.2
  - @effect-app/prelude@0.21.2
  - @effect-app/schema@0.18.2
  - @effect-app/vue@0.18.2

## 0.18.1

### Patch Changes

- Updated dependencies [df13134f]
  - @effect-app/core@0.22.1
  - @effect-app/prelude@0.21.1
  - @effect-app/schema@0.18.1
  - @effect-app/vue@0.18.1

## 0.18.0

### Minor Changes

- Update annotations, drop Aspects for now

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.22.0
  - @effect-app/prelude@0.21.0
  - @effect-app/schema@0.18.0
  - @effect-app/vue@0.18.0

## 0.17.3

### Patch Changes

- Updated dependencies [e3e768a5]
  - @effect-app/core@0.21.3
  - @effect-app/prelude@0.20.3
  - @effect-app/schema@0.17.3
  - @effect-app/vue@0.17.3

## 0.17.2

### Patch Changes

- Updated dependencies [d9751183]
  - @effect-app/core@0.21.2
  - @effect-app/prelude@0.20.2
  - @effect-app/schema@0.17.2
  - @effect-app/vue@0.17.2

## 0.17.1

### Patch Changes

- Updated dependencies [46d8b7e1]
  - @effect-app/core@0.21.1
  - @effect-app/prelude@0.20.1
  - @effect-app/schema@0.17.1
  - @effect-app/vue@0.17.1

## 0.17.0

### Minor Changes

- 338f1f19: Update packages

### Patch Changes

- Updated dependencies [338f1f19]
  - @effect-app/prelude@0.20.0
  - @effect-app/schema@0.17.0
  - @effect-app/core@0.21.0
  - @effect-app/vue@0.17.0

## 0.16.3

### Patch Changes

- Updated dependencies [00ac8993]
  - @effect-app/core@0.20.2
  - @effect-app/prelude@0.19.3
  - @effect-app/schema@0.16.3
  - @effect-app/vue@0.16.3

## 0.16.2

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.20.1
  - @effect-app/prelude@0.19.2
  - @effect-app/schema@0.16.2
  - @effect-app/vue@0.16.2

## 0.16.1

### Patch Changes

- Updated dependencies [02997e8f]
  - @effect-app/prelude@0.19.1
  - @effect-app/schema@0.16.1
  - @effect-app/vue@0.16.1

## 0.16.0

### Minor Changes

- 4d49f303: Upgrade to @effect/data

### Patch Changes

- Updated dependencies [4d49f303]
  - @effect-app/prelude@0.19.0
  - @effect-app/schema@0.16.0
  - @effect-app/core@0.20.0
  - @effect-app/vue@0.16.0

## 0.15.2

### Patch Changes

- Updated dependencies [ca8b9a4e]
  - @effect-app/prelude@0.18.2
  - @effect-app/vue@0.15.2

## 0.15.1

### Patch Changes

- Updated dependencies [f8d8e4ec]
  - @effect-app/core@0.19.0
  - @effect-app/prelude@0.18.1
  - @effect-app/schema@0.15.6
  - @effect-app/vue@0.15.1

## 0.15.0

### Minor Changes

- Update annotations and leverage ForceLazy on Effect \_\_call

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.18.0
  - @effect-app/core@0.18.0
  - @effect-app/vue@0.15.0
  - @effect-app/schema@0.15.5

## 0.14.5

### Patch Changes

- 912ba66c: Update packages
- Updated dependencies [912ba66c]
  - @effect-app/prelude@0.17.5
  - @effect-app/schema@0.15.4
  - @effect-app/core@0.17.4
  - @effect-app/vue@0.14.5

## 0.14.4

### Patch Changes

- Updated dependencies [407cc13e]
  - @effect-app/core@0.17.3
  - @effect-app/prelude@0.17.4
  - @effect-app/schema@0.15.3
  - @effect-app/vue@0.14.4

## 0.14.3

### Patch Changes

- e9e498ee: Update packages
- Updated dependencies [e9e498ee]
  - @effect-app/prelude@0.17.3
  - @effect-app/schema@0.15.2
  - @effect-app/core@0.17.2
  - @effect-app/vue@0.14.3

## 0.14.2

### Patch Changes

- Updated dependencies [33d2a60f]
  - @effect-app/prelude@0.17.2
  - @effect-app/vue@0.14.2

## 0.14.1

### Patch Changes

- Updated dependencies [8b10e403]
  - @effect-app/core@0.17.1
  - @effect-app/prelude@0.17.1
  - @effect-app/schema@0.15.1
  - @effect-app/vue@0.14.1

## 0.14.0

### Minor Changes

- 9f9b2d32: Update effect and fp-ts

### Patch Changes

- Updated dependencies [9f9b2d32]
  - @effect-app/prelude@0.17.0
  - @effect-app/schema@0.15.0
  - @effect-app/core@0.17.0
  - @effect-app/vue@0.14.0

## 0.13.1

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.16.1
  - @effect-app/prelude@0.16.1
  - @effect-app/schema@0.14.1
  - @effect-app/vue@0.13.1

## 0.13.0

### Minor Changes

- 67716050: Update to TS5 beta

### Patch Changes

- Updated dependencies [67716050]
  - @effect-app/prelude@0.16.0
  - @effect-app/schema@0.14.0
  - @effect-app/core@0.16.0
  - @effect-app/vue@0.13.0

## 0.12.1

### Patch Changes

- Updated dependencies [5a69e08a]
  - @effect-app/prelude@0.15.1
  - @effect-app/core@0.15.1
  - @effect-app/vue@0.12.1
  - @effect-app/schema@0.13.1

## 0.12.0

### Minor Changes

- 25ec7aff: Reclaim the Option

### Patch Changes

- Updated dependencies [25ec7aff]
  - @effect-app/prelude@0.15.0
  - @effect-app/schema@0.13.0
  - @effect-app/core@0.15.0
  - @effect-app/vue@0.12.0

## 0.11.9

### Patch Changes

- Updated dependencies [90d6e600]
  - @effect-app/core@0.14.2
  - @effect-app/prelude@0.14.2
  - @effect-app/schema@0.12.9
  - @effect-app/vue@0.11.9

## 0.11.8

### Patch Changes

- Updated dependencies [8f97d979]
  - @effect-app/core@0.14.1
  - @effect-app/prelude@0.14.1
  - @effect-app/schema@0.12.8
  - @effect-app/vue@0.11.8

## 0.11.7

### Patch Changes

- Updated dependencies [e4730778]
  - @effect-app/prelude@0.14.0
  - @effect-app/core@0.14.0
  - @effect-app/vue@0.11.7
  - @effect-app/schema@0.12.7

## 0.11.6

### Patch Changes

- Updated dependencies [e7b4a0b9]
  - @effect-app/prelude@0.13.0
  - @effect-app/core@0.13.0
  - @effect-app/vue@0.11.6
  - @effect-app/schema@0.12.6

## 0.11.5

### Patch Changes

- Updated dependencies [a1bbd31f]
  - @effect-app/schema@0.12.5
  - @effect-app/prelude@0.12.5
  - @effect-app/vue@0.11.5

## 0.11.4

### Patch Changes

- Updated dependencies [ffd11b1c]
  - @effect-app/schema@0.12.4
  - @effect-app/core@0.12.4
  - @effect-app/prelude@0.12.4
  - @effect-app/vue@0.11.4

## 0.11.3

### Patch Changes

- 602ffbce: Update packages
- Updated dependencies [602ffbce]
  - @effect-app/prelude@0.12.3
  - @effect-app/schema@0.12.3
  - @effect-app/core@0.12.3
  - @effect-app/vue@0.11.3

## 0.11.2

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.12.2
  - @effect-app/prelude@0.12.2
  - @effect-app/schema@0.12.2
  - @effect-app/vue@0.11.2

## 0.11.1

### Patch Changes

- Disable trace
- Updated dependencies
  - @effect-app/prelude@0.12.1
  - @effect-app/schema@0.12.1
  - @effect-app/core@0.12.1
  - @effect-app/vue@0.11.1

## 0.11.0

### Minor Changes

- Update to effect and fp-ts 0.1 line

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.12.0
  - @effect-app/schema@0.12.0
  - @effect-app/core@0.12.0
  - @effect-app/vue@0.11.0

## 0.10.6

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.11.6
  - @effect-app/vue@0.10.6

## 0.10.5

### Patch Changes

- Updated dependencies [e9a667fe]
  - @effect-app/prelude@0.11.5
  - @effect-app/vue@0.10.5

## 0.10.4

### Patch Changes

- Updated dependencies [387dea6e]
  - @effect-app/prelude@0.11.4
  - @effect-app/vue@0.10.4

## 0.10.3

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.11.3
  - @effect-app/prelude@0.11.3
  - @effect-app/schema@0.11.3
  - @effect-app/vue@0.10.3

## 0.10.2

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.11.2
  - @effect-app/prelude@0.11.2
  - @effect-app/schema@0.11.2
  - @effect-app/vue@0.10.2

## 0.10.1

### Patch Changes

- Updated dependencies [5ee19e1e]
  - @effect-app/prelude@0.11.1
  - @effect-app/core@0.11.1
  - @effect-app/vue@0.10.1
  - @effect-app/schema@0.11.1

## 0.10.0

### Minor Changes

- Remove @effect-ts/\* and replace monocle with fp-ts/optic

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.11.0
  - @effect-app/prelude@0.11.0
  - @effect-app/schema@0.11.0
  - @effect-app/vue@0.10.0

## 0.9.2

### Patch Changes

- Updated dependencies [cc4b37ea]
  - @effect-app/core@0.10.2
  - @effect-app/prelude@0.10.2
  - @effect-app/schema@0.10.2
  - @effect-app/vue@0.9.2

## 0.9.1

### Patch Changes

- Updated dependencies [c4b95c0d]
  - @effect-app/core@0.10.1
  - @effect-app/prelude@0.10.1
  - @effect-app/schema@0.10.1
  - @effect-app/vue@0.9.1

## 0.9.0

### Minor Changes

- Removed more of @effect-ts/core legacy

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.10.0
  - @effect-app/prelude@0.10.0
  - @effect-app/schema@0.10.0
  - @effect-app/vue@0.9.0

## 0.8.1

### Patch Changes

- Updated dependencies [7d445f3e]
  - @effect-app/prelude@0.9.0
  - @effect-app/schema@0.9.0
  - @effect-app/core@0.9.0
  - @effect-app/vue@0.8.1

## 0.8.0

### Minor Changes

- bba14672: Update to latest @effect/io and @effect/data

### Patch Changes

- Updated dependencies [bba14672]
  - @effect-app/prelude@0.8.0
  - @effect-app/schema@0.8.0
  - @effect-app/core@0.8.0
  - @effect-app/vue@0.8.0

## 0.7.1

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.7.1
  - @effect-app/vue@0.7.1
