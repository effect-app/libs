# @effect-app/infra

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

### Minor Changes

- 17ec58d: Drop `fast-check` (and `pure-rand` from `@effect-app/infra`). Schema generation uses Effect's native `effect/Arbitrary`.

  Removed legacy `fast-check` exports:

  - `effect-app/Schema/FastCheck` and `Schema.Arbitrary`
  - `fakerArb` and `fakerToArb` from `effect-app/faker` (`setFaker` and `getFaker` remain)
  - `generate` and `generateFromArbitrary` from `@effect-app/infra/arbs` / `@effect-app/infra/test` (`generateFromSchema` remains)

### Patch Changes

- 85fc987: Remove eager `@faker-js/faker` import and module-load `setFaker(faker)` side effect from `@effect-app/infra/arbs` (dropping `@faker-js/faker` from `@effect-app/infra` runtime dependencies), and deprecate `setFaker` / `getFaker` in `effect-app/faker`.
- Updated dependencies [17ec58d]
- Updated dependencies [85fc987]
  - effect-app@4.2.0

## 4.1.2

### Patch Changes

- Updated dependencies [41d7f91]
  - effect-app@4.1.2

## 4.1.1

### Patch Changes

- 924ae2f: Switch typechecking and type-aware linting to `tsrs` (`7.1.0-beta.tsrs4`), `oxlint` (`1.94.0`), and `@effect/tsgo` (`0.73.4`) (`effect-tsgo oxlint`), removing `@typescript/native-preview` and `oxlint-tsgolint`.
- 64ffded: Upgrade `effect` and `@effect/*` packages to `4.1.5`.
- Updated dependencies [64ffded]
  - effect-app@4.1.1

## 4.1.0

### Patch Changes

- Updated dependencies [b1668a6]
  - effect-app@4.1.0

## 4.0.6

### Patch Changes

- effect-app@4.0.6

## 4.0.5

### Patch Changes

- Updated dependencies [385600d]
  - effect-app@4.0.5

## 4.0.4

### Patch Changes

- bf6a79e: Update Effect dependencies to 4.0.6.
- bf6a79e: Adopt effect's `Rpc.ParseOptions` for RPC encode and decode concurrency, and drop the per-schema `parseOptions` concurrency annotations.

  Effect 4 ignores `parseOptions` annotations on schemas. Client and server RPC groups now carry `DefaultParseOptions` (unbounded unless `SCHEMA_CONCURRENCY` is set) via `annotateRpcParseOptions`, applied after prefix and middleware. `decodeEffectConcurrently` is unchanged for call sites that pass parse options themselves.

  Dependencies are on `effect@4.0.6`, which includes `Rpc.ParseOptions`. Peers require `effect@^4.0.6`.

- Updated dependencies [bf6a79e]
- Updated dependencies [bf6a79e]
  - effect-app@4.0.4

## 4.0.3

### Patch Changes

- Updated dependencies [6317235]
  - effect-app@4.0.3

## 4.0.2

### Patch Changes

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

- ba789a2: Move core service contracts and runtime-agnostic modules into `effect-app`, keep `infra` and `vue` focused on adapters, and drop the temporary `infra` compatibility re-export paths in favor of the new canonical imports.

  `@effect-app/infra` no longer re-exports moved core modules such as `./Model`, `./Emailer/service`, `./QueueMaker/service`, `./Store/service`, `./adapters/*`, or `./api/*` entrypoints.

- 52b0b01: Fix Schema->Codec
- 52b0b01: Effect v4 beta

### Minor Changes

- 6884a32: Add Azure Service Bus topic notifications for persisted cluster storage polling.
- fb93244: Extend computed projections with additional relation operators:

  - `relation(path).every(op)` — boolean, all elements match the filter (compiled as `NOT EXISTS(... WHERE NOT (filter))`).
  - `relation(path).distinctCount(field, op?)` — distinct count of values at `field` within the relation.
  - `relation(path).sum(field, op?)` — numeric sum over a relation field.
  - `relation(path).collect(field, op?)` / `collectDistinct(field, op?)` — collect values into an array (with optional dedup).

  All operators compile to native subqueries on SQL (sqlite/pg) and Cosmos, and to in-memory equivalents on the Memory store.

- aac6308: Add computed projections for repository queries with adapter-level compilation for memory, SQL, and Cosmos stores.
- fd67f0b: Add `withRequestResolverCache` to scope RequestResolver cache to the ContextMap (request-scoped). Add `getOrCreateStore` to ContextMap for generic scoped storage.
- ab289d4: Add opt-in `autoscaleMaxThroughput` for Cosmos containers created on demand (`StorageConfig`, `ClusterCosmosConfig`, `WorkflowEngineCosmosConfig`). When set, a missing container is created with autoscale at that max RU/s, unless its database has shared throughput (then it keeps sharing the database pool). Existing containers are untouched; unset keeps the Cosmos default of manual 400 RU/s per container.
- 48f1457: Add storage namespace support to CosmosDB adapter via partition key prefixing. When `allowNamespace` is configured, the namespace from `storeId` is prepended to partition key values (e.g., `test-ns::primary`), isolating data per namespace within the same container.
- 0520dd4: Add Cosmos DB backed `WorkflowEngine` adapter (`layerCosmos` in `WorkflowEngineCosmos.ts`). Persists workflow state in a single container partitioned by `executionId` so per-execution writes share a partition key (TransactionalBatch-eligible). Optimistic concurrency via `_etag` + `IfMatch` on Replace; first-writer-wins via create-only batch ops for activity results and durable-deferred completions; a persisted _suspended_ activity is overwritten via upsert on resume. Values crossing the storage boundary round-trip through `Schema` codecs (`S.fromJsonString(S.toCodecJson(...))`) using the workflow's own `payloadSchema` / `successSchema` / `errorSchema` for typed values, and the cluster engine's opaque `AnyOrVoid` codec for activity / deferred payloads. Includes time-bound lease + heartbeat fiber, scope-bound recovery poller for crashed-driver takeover, and cross-partition clock poller for restart-survivable durable timers.
- 2ebf8ae: `jitM` runs at the store boundary as JSON → JSON, before the `toCodecJson(toEncoded(schema))` decode; repositories decode the Encoded shape only.

  `jitM` used to be applied by the repository _after_ the store had already decoded the document, and was typed `(pm: Encoded) => Encoded` - a lie, since jitMs are written against the stored JSON and `Encoded` holds native `Date`/`Map`/`Set` values.

  The read pipeline is now: raw JSON document → merge `defaultValues` (unchanged: they only fill _absent_ keys, so an explicitly stored `null` reaches `jitM`) → `jitM` (JSON → JSON) → decode `Schema.toCodecJson(Schema.toEncoded(schema))` → Encoded. The repository then decodes Encoded → the domain type with `schema` and no longer applies `jitM` at all. Because `jitM` now runs before any schema decode sees the document, it can repair legacy shapes including explicit `null`s.

  - `StoreConfig.jitM?: (json: JsonRecord) => JsonRecord` is new, where `JsonRecord` (exported from `effect-app/Store`) is `{ readonly [key: string]: Schema.Json }`. It is not applied on the write/encode path, and never receives `_etag`.
  - `RepositoryOptions.jitM` changes type from `(pm: Encoded) => Encoded` to `(json: JsonRecord) => JsonRecord` and is forwarded into the store config.
  - **Migrating a jitM:** it now receives and must return JSON. A `Date` field arrives as an ISO string (return a string, not a `Date`), a `ReadonlySet` as an array, a `ReadonlyMap` as an array of `[key, value]` pairs. Field access is index-signature based (`json["x"]`) rather than typed property access.
  - The JSON→Encoded decode stays strict: a document `jitM` does not repair fails at the store boundary instead of being read back half-decoded.
  - `ValidationError.jitMResult` is deprecated: `validateSample` only ever sees the store's output, so it is identical to `rawData`.

- 186de3a: Stop forcing Date/Map/Set Encoded shapes to JSON.

  `Schema.Date` / `ReadonlySet` / `ReadonlyMap` now keep native Encoded types (`Date`, `Set`, `Map`). Use `DateFromString`, `ReadonlySetFromArray`, and `ReadonlyMapFromArray` when the Encoded form must be JSON. The query DSL accepts those native values, including array ops (`includes` / `in` / `includes-any`) on `Date[]` and `ReadonlySet` fields. Memory, Disk, SQL, and Cosmos convert Encoded Date/Map/Set through `Schema.toCodecJson` on write/read; query parameters and defaults lower the same way from the store schema. App types such as DateOnly stay native Encoded and JSON-lower via that schema — not a type registry.

- 3a588e4: Standardize span attributes on OpenTelemetry semantic conventions.

  All Store adapters (Cosmos, PostgreSQL, SQLite, Memory, Disk) and Queue adapters
  (Service Bus, SQL, Memory) now emit OTel-compliant span names and attributes via
  the new `@effect-app/infra/otel` helper module.

  Span name convention: `<operation> <collection|destination>` (low cardinality).

  Attribute key migration:

  | Old                                                 | New                                                                               |
  | --------------------------------------------------- | --------------------------------------------------------------------------------- |
  | `repository.table_name` / `repository.container_id` | `db.collection.name`                                                              |
  | `repository.namespace`                              | `db.namespace`                                                                    |
  | `repository.model_name` / `itemType`                | `app.entity`                                                                      |
  | `id` / `itemId` (entity span attr)                  | `app.entity.id`                                                                   |
  | `itemIds`                                           | `app.entity.ids`                                                                  |
  | `db.cosmos.request_charge`                          | `azure.cosmosdb.operation.request_charge`                                         |
  | `db.cosmos.resource_count`                          | `db.response.returned_rows`                                                       |
  | `db.cosmos.response_bytes`                          | `db.response.body.size`                                                           |
  | `disk.file` / `disk.file_size`                      | `disk.file.path` / `disk.file.size`                                               |
  | `queue.name`                                        | `messaging.destination.name`                                                      |
  | `queue.sessionId`                                   | `messaging.message.conversation_id`                                               |
  | `queue.type`                                        | `messaging.system`                                                                |
  | `queue.input` (full body)                           | `messaging.message.body` (+ `messaging.message.id`, `messaging.message.type`)     |
  | `message_tags`                                      | `messaging.message.types` + `messaging.batch.message_count`                       |
  | `request.name`                                      | `code.function.name` (from `spanAttributes`) / `rpc.method` (middleware)          |
  | `request.locale`                                    | `app.locale`                                                                      |
  | `request.namespace`                                 | `app.tenant.id`                                                                   |
  | `request.source.id`                                 | `client.id`                                                                       |
  | `request.user.sub` / `.roles`                       | `user.id` / `user.roles`                                                          |
  | `requestInput`                                      | `rpc.request.payload`                                                             |
  | `connectionId`                                      | `network.connection.id`                                                           |
  | Span `Request.<module>.<method>`                    | Span `<module>/<method>` + `rpc.system`/`rpc.service`/`rpc.method` (kind: server) |
  | `<spanPrefix>.<op>` (SQL/Model)                     | OTel db span via `withDbSpan`, with `dbSystem?` option                            |

  New attributes added:

  - `db.system.name` — e.g. `postgresql`, `sqlite`, `cosmosdb`, `memory`, `disk`
  - `db.operation.name` — e.g. `find`, `all`, `filter`, `set`
  - `db.query.text` — sanitized / parameterized SQL or Cosmos query (no bound values)
  - `messaging.operation.name` — `publish`, `process`, `receive`

  Breaking: dashboards/alerts keying on the previous attribute names must be
  updated. Queue consumer spans no longer log raw message bodies — use
  `messaging.message.id` and `messaging.message.type` instead.

- 1cee480: Add aggregate query support: `Q.aggregate(schema, aggregateMap)` performs GROUP BY + aggregate functions at the database level (Memory, SQL, Cosmos).

  - New `agg` DSL namespace: `agg.field(path)` (group-by), `agg.count()`, `agg.countWhen(op)`, `agg.sum(field)`, `agg.min(field)`, `agg.max(field)`
  - New `aggregate(schema, aggregateMap)` query operator replaces in-memory grouping with a single DB-level query
  - Memory store: pure JS group-by + aggregation
  - SQL store: `GROUP BY` + `COUNT(CASE WHEN ...)` / `SUM` / `MIN` / `MAX`
  - Cosmos store: `GROUP BY` + `SUM(IIF(...))` for conditional counts

- 186de3a: Query maps as JSON arrays of `[key, value]` tuples.

  `where("meta", "hasKey" | "hasValue" | "hasKeyValue", ...)` (and `not*` / `*-any` / `*-all` variants) filter `ReadonlyMap` fields. Memory, Disk, SQLite, Postgres, and Cosmos compile those ops against the encoded tuple array.

- 95995d5: Add `collectFields`/`collectDistinctFields` to `relation()` DSL for collecting values from multiple fields of relation items into a single flattened array.

  Example: given `T = { a: boolean, items: { x: string, y: string, z: number }[] }[]`, you can now collect all distinct `x` and `y` values into a single `string[]`:

  ```ts
  relation("items").collectDistinctFields(["x", "y"]);
  ```

- 0054611: Derive query invalidation from repository read/write dependencies and propagate dependency metadata through RPC clients.
- ddc5492: Add RepositoryRegistry service that tracks all repositories by modelName, with `seedNamespace` to seed all registered repos in parallel and `entries` to inspect the registry.

  Make non-primary namespace seeding explicit: Store and Repository now expose `seedNamespace` instead of auto-seeding on access. Primary namespace is still seeded eagerly on initialization.

  SQL stores: table creation (`CREATE TABLE IF NOT EXISTS`) is now part of `seedNamespace` instead of running eagerly at store construction, ensuring tables for non-primary namespaces are only created when explicitly seeded.

- 3d732b1: Rewrite `withRequestResolverCache` to use official `RequestResolver.withCache`, creating a cached resolver per ContextMap via `getOrCreateStoreEffect` with semaphore-guarded initialization.
- 818e047: Router `matchFor` no longer requires `meta` property on resource when requests carry `moduleName` from `TaggedRequestFor`
- 89d8b3a: Add Effect RPC `Stream` support to the wrapper.

  - New `Stream` request constructor on `TaggedRequestFor` parallel to `Query`/`Command`. Emits resources with `type: "stream"`.
  - Server router (`@effect-app/infra` `routing.ts`) accepts stream resources whose handlers return a `Stream.Stream<A, E, R>` (or a function from input to one). Forwards `stream: true` to `Rpc.make` so `RpcSchema.Stream` wrapping is applied. Streams bypass `applyRequestTypeInterruptibility` and the `Effect.withSpan` wrapping (the RPC server adds its own span).
  - Client (`apiClientFactory.ts`) detects stream resources, forwards `stream: true` when constructing `RpcGroup`, and exposes the per-request `handler` as a `Stream.Stream` (via `Stream.unwrap` over the `ManagedRuntime` context) instead of an `Effect`. `Invalidation.CommandResponseWithMetaData` continues to apply only to commands.
  - New `RequestStreamHandler` / `RequestStreamHandlerWithInput` shapes in `clientFor.ts`; `RequestHandlers` dispatches on `type: "stream"`.

- 821468d: Add server-driven cache invalidation via RPC response headers.

  - `effect-app/rpc`: new `Invalidation` module with `InvalidationKey` / `InvalidationKeys` schemas, `Invalidates` annotation (for declaring static invalidation on Rpc definitions), `InvalidationSet` reference (request-scoped accumulator), and `makeInvalidationSet` helper.
  - `effect-app/middleware`: new `InvalidationMiddleware` RPC middleware tag; included in `DefaultGenericMiddlewares`.
  - `effect-app/client`: new `InvalidationKeys` module with `InvalidationKeysFromServer` reference and `makeInvalidationKeysService` helper; `apiClientFactory` now taps HTTP responses to read the `x-invalidate` header and forward keys to `InvalidationKeysFromServer`.
  - `@effect-app/infra`: new `InvalidationMiddlewareLive` RPC middleware implementation that owns the full lifecycle — creates a request-scoped `InvalidationSet` (backed by a `Ref`), pre-populates it from the `Invalidates` annotation, provides it to the handler, and after the handler completes registers an HTTP pre-response handler (via `appendPreResponseHandlerUnsafe`) to write the accumulated keys as an `x-invalidate` response header. No separate HTTP middleware is needed.
  - `@effect-app/vue`: `invalidateQueries` / `useMutation` now reads server-provided invalidation keys from `InvalidationKeysFromServer` after each mutation and applies them alongside the client-side invalidation.

- 48f1457: Add storage namespace support to SQL adapters (SQLite and Postgres) via a `_namespace` column. When `allowNamespace` is configured, a `_namespace` column with composite primary key `(id, _namespace)` isolates data per namespace within the same table. New tables get the schema automatically; existing tables require manual migration.
- 48f1457: Add SQL Store adapter for Effect SQL (SQLite + PostgreSQL). Table-per-repo with id/etag/data JSON columns, query DSL translation to SQL WHERE clauses, optimistic concurrency via etag.
- 48f1457: Make `withSqlTransaction` in `setupRequest` configurable via `withTransaction` option (defaults to `false`). Add `requiresTransactionConfig` and `makeSqlTransactionMiddleware` for per-RPC transaction control as a dynamic middleware that requires `SqlClient` directly. Transactions are disabled by default; opt in with `withTransaction: true` or `requiresTransaction: true`.
- c313c07: Add per-namespace in-memory SQLite adapter via LayerMap. When `makeSqlClientLayer` option is provided to `SQLiteStoreLayer`, each namespace gets its own SQLite database instance managed by a `LayerMap`. Introduces `WithNsTransaction` service for namespace-aware SQL transactions, used by `makeSqlTransactionMiddleware`.
- 0ddda6f: Add SQLite backed `WorkflowEngine` adapter (`layerSqlite` in `WorkflowEngineSqlite.ts`). Persists workflow state across `workflow_exec` / `workflow_activity` / `workflow_deferred` / `workflow_clock` tables via `SqlClient`. Uses `sql.withTransaction` for atomicity, etag-based optimistic concurrency (`UPDATE ... WHERE etag = ? RETURNING etag`), and `INSERT ... ON CONFLICT DO NOTHING RETURNING` for first-writer-wins on activity / deferred / clock writes. Values crossing the storage boundary round-trip through `Schema` codecs (`S.fromJsonString(S.toCodecJson(...))`) using the workflow's own `payloadSchema` / `successSchema` / `errorSchema` for typed values, and the cluster engine's opaque `AnyOrVoid` codec for activity / deferred payloads. Includes time-bound lease + heartbeat fiber, scope-bound recovery poller for crashed-driver takeover, and cross-partition clock poller for restart-survivable durable timers.
- 3a8c710: Store document decode fails as a typed `SchemaError` instead of a defect; repositories keep their public error channels by dying at the boundary; `validateSample` reports documents that fail at the store boundary.
- 186de3a: JSON stores lower native Encoded values (Date, Map, Set, and app types such as DateOnly) through the store's document schema.

  `makeRepo` already passes that schema. Adapters encode documents, query parameters, and defaults with `Schema.toCodecJson(toEncoded(schema))` at the field path. No type registry. Schemaless stores still lower Date/Map/Set structurally.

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

- 23a7167: Add a typed, serializable `DatabaseError { message, transient, cause }` for store adapter failures.

  Store adapters wrapped DB calls in bare `Effect.promise` / `.orDie`, so a transient infra failure (request timeout, throttle, 5xx, dropped socket) became a raw-`Error` defect — which `Effect.retry` can't retry and which breaks JSON encoding of a workflow exit cause ("Expected JSON value, got Error"). `DatabaseError` is now exposed on all `Store` and `Repository` method error channels (writes: `OptimisticConcurrencyException | DatabaseError`) and added to `SupportedErrors` so the api/client/FE treat it as a 500-class error. Each adapter wraps its db-call failures into `DatabaseError` with a `transient` flag (timeout/throttle/5xx ⇒ retryable); the `cause` serializes via `Schema.Defect`. Construction/seed/DDL paths stay `orDie`.

### Patch Changes

- 439cbeb: Adopt module system from effect-smol: replace barrel imports with specific submodule imports (`import * as X from "effect-app/X"` / `import * as X from "effect/X"`).
- b2df3fa: Align `Schema.Void` with TypeScript `void` return-value semantics (effect-smol PR #2475 / `b7d46ab`).

  `S.Void` now accepts **any present value** at runtime and discards it to `undefined`, while keeping the decoded/encoded type as `void` — matching a `void` return whose result callers never observe. This is implemented as an override of the AST node in a new `effect-app/SchemaAST` module (`export * from "effect/SchemaAST"` plus a `Void` subclass whose parser mirrors the PR's `fromAnyToConst(undefined)`), so there is a single canonical `Void` used everywhere, including RPC success schemas.

  - New `effect-app/SchemaAST` module; internal `SchemaAST` imports across the libs now route through it.
  - Removed `ForceVoid` from `effect-app/client/makeClient` — use `S.Void` directly, which now carries this behaviour.
  - `S.Void_` remains available as effect's original (`undefined`-only) Void.

- abb9c99: Batch Cosmos ack message processing updates.
- 71a0719: Merge `batchPar` into `batch`, expose `concurrency` via an optional `BatchOptions` argument, and make `batch` dual (data-first + data-last).
- aa436d3: fix bs span
- 52b0b01: fix lock
- eaf0115: enforce local
- f4b58cd: Add `cachedPerRequest` helper to `ContextMapContainer`. Runs a given Effect at most once per ContextMap (i.e. per request) and stores the result in the ContextMap under a fresh symbol, using the ContextMap's shared semaphore for safe single initialization. Use as a building block for any per-request memoized value (request resolver caches, per-request `Cache.make` instances, etc.).
- 33b0544: Replace repository codec child spans with parent-span timing attributes and bounded metrics, and record database operation timing for instrumented stores.
- 6821fc5: Add Cosmos DB backed storage layers for Effect Cluster message and runner state.
- 38289e0: Break the circular dependency between the memory store and code filter modules.
- 1f9d7da: fix missing toCodecJson usages
- d1fc90a: Strip `_etag` and `id` from the `data` JSON column in SQL store adapters (SQLite + PostgreSQL). These fields are already stored as dedicated columns and were redundantly duplicated inside the JSON blob. On read, `parseRow` now re-injects `id` from the row column. Backward compatible: existing rows with `_etag`/`id` in `data` continue to work as the column values take precedence.
- 32f05c8: Remove unused dependency declarations from package manifests.
- 6cfd83d: update effect to latest beta
- 1c858d3: fix request scope problems
- 52b0b01: fix bs
- 82f66f1: use uninterruptiple
- 505bfa9: Add concurrent decode helper APIs and migrate decode callsites to use them.

  - Add `withDefaultParseOptions` and keep `DefaultParseOptions` centralized.
  - Export `decodeEffectConcurrently` and `decodeUnknownEffectConcurrently` from Schema and SchemaParser modules.
  - Update repository, queue, client, form, and CLI decode paths to use concurrent decode helpers.
  - Keep schema constructors free of hardcoded parse concurrency overrides.

- c31c673: Tighten Cosmos cluster OCC handling for concurrent node polling.
- bac9f1a: Fix Cosmos `projectComputed` parameter index shift when `relation(...).every(...)` is present. The shared filter `print` was invoked twice per `relation-every` (once eagerly for the `where` variable, again inside the `NOT EXISTS(... WHERE NOT (...))` branch), bumping the outer `@v` counter beyond the bound parameter array and producing SQL that referenced unbound placeholders — queries returned 0 rows on Cosmos while SQLite/Memory adapters were unaffected.
- 3eb66e9: Fix CosmosDB store `filter` to trigger namespace seeding on first access. Previously, if `filter` was the first operation called on a namespace, seed data was never created.
- 5aed2e3: Add span to Cosmos `batchRemove` and include `namespace` attribute on all Cosmos store spans.
- de9fb83: Annotate Cosmos read spans with response size, resource count, and request charge.

  `Cosmos.queryRaw`, `Cosmos.all`, `Cosmos.filter`, and `Cosmos.find` now set `db.cosmos.request_charge`, `db.cosmos.response_bytes`, and (where applicable) `db.cosmos.resource_count` on the active span. Bytes are sourced from `diagnostics.clientSideRequestStatistics.totalResponsePayloadLengthInBytes` — no payload stringification.

- 13c2fd9: doc span
- 52b0b01: Beta25
- fdb9cb3: cleanup
- c5e348f: Fix `provideOnRequestScope` leaking a single `ContextMap` across concurrent requests.

  `Layer.buildWithScope(layer, requestScope)` resolves its `MemoMap` from the
  ambient fiber context, which lives on the HTTP server fiber and is therefore
  shared by every request that server handles. With the resulting memoization,
  the first request to land on a freshly-started server built
  `ContextMapContainer.layer` once; every subsequent overlapping request received
  the same `ContextMap` instance — etags written by one request were observed
  (or overwritten) by another, and the finalizer was anchored to the first
  request's scope.

  `provideOnRequestScope` now allocates a fresh `MemoMap` per call via
  `Layer.makeMemoMap` and builds with `Layer.buildWithMemoMap(layer, memoMap,
requestScope)`. Each request gets its own `ContextMap`, the request-scope
  binding from the earlier SSE fix is preserved, and the finalizer still only
  fires once the response body has fully drained.

  Adds regression coverage in `rpc-context-map-streaming.test.ts` for three
  properties: mid-stream survival of ContextMap state, a fresh map on each
  succeeding request, and isolation between overlapping concurrent requests.

- 8eb6737: Wrap `CUPS` exec failures in tagged `CUPSError` instead of `UnknownException`.

  Retains `command`, `message`, exit `code`, `signal`, `killed`, `stdout`,
  `stderr`, and original `cause` from the underlying `child_process.exec`
  rejection so callers can branch on real failure detail.

- 4a7d95a: Use request-type RPC annotations to drive interruptibility and retry behavior, apply command uninterruptibility through the router wrapper path, and add an in-memory E2E test covering command vs query interruption behavior.
- 27bf9b6: Fix `Repository.query` environment typing to exclude schema context provided through `makeRepo` options.
- 32dbc54: fix stream type when no success specified
- 6613f3d: Document `Q.project` modes (`transform` / `project` / `collect`): how `select` is derived from the schema AST, the PM reverse-mapping behaviour per mode, and which decode errors surface vs `orDie`.
- 10b55ff: update packages
- 52b0b01: fix SSE event stream merge in pipe usage
- 3cf0c42: Fix `ContextMap` memory leak: tie its lifecycle to the request scope.

  `ContextMapContainer.layer` provides a fresh `ContextMap` per request via `Layer.effect`, but the inner `etags` and `store` maps were never released. Cached `RequestResolver` entries (and anything they closed over) stayed reachable as long as any fiber held a reference to the map, even after the request scope closed.

  `ContextMap` is now built with `Effect.acquireRelease`, and `makeContextMap` exposes a `clear()` finalizer that empties both maps when the request scope closes. `Layer.effect` strips the `Scope` requirement automatically in Effect v4.

- b6cb25b: Fix Cosmos cluster workflow resume after durable deferred completion.
- fce6ee9: Fix machine-id allocation in the Cosmos cluster `RunnerStorage`. It derived the machine id from a 31-multiplier string hash of the runner address, so two distinct runners could hash to the same value mod 1024 — and since the machine id feeds the Snowflake generator mod 1024, those runners would emit colliding Snowflake ids (corrupting request/reply identity across the cluster).

  Machine ids are now allocated from a single counter document via an atomic server-side `incr`, mirroring SQL's auto-increment `machine_id` primary key: unique across distinct runners and stable per address (a re-registering runner reuses its persisted id). Verified against a live Cosmos account.

- 65835a6: Create missing Cosmos containers without throughput when the account is serverless (offer read/replace returns 400). Provisioned databases still get autoscale when configured.
- be3300d: Fix correctness bugs in the Cosmos `WorkflowEngine`, found by running the adapter against a real Cosmos account. The Cosmos workflow engine now passes the same conformance suite as the in-memory and SQLite engines.

  - **OCC conflicts were fatal.** `replaceExec` used `Effect.promise` + a `statusCode` check, but single-item Cosmos `replace` _throws_ on 409/412/404 (only `read` and batch ops surface the code), so every conflict became an unrecoverable defect and the `OptimisticConcurrencyException` catch was dead code. It now uses `Effect.tryPromise` and matches the thrown error (mirrors `ClusterCosmos`), so lease claims, completions, and interrupts lose gracefully under contention.
  - **Illegal resource ids.** Activity/deferred/clock doc ids embedded workflow/deferred names containing `/`, which Cosmos rejects. Ids are now URI-encoded via `cosmosId` (mirrors `ClusterCosmos`).
  - **Interrupt could be lost under Cosmos latency.** A concurrent `interrupt` racing a suspending driver's `onComplete` could have its `interrupted` flag swallowed (OCC) or downgraded, leaving the re-drive unable to collapse the suspension. `interrupt`/`interruptUnsafe` now persist the flag with OCC retry (`markInterrupted`), and `onComplete` never downgrades a persisted `interrupted: true`.
  - **`execute` now drives unconditionally** (matching SQLite), letting `drive`'s own guard short-circuit a running/completed fiber and re-drive a suspended one, instead of skipping re-drive when a stale local entry existed.

- eed57c6: Fix `R` inference in `OneDSL`, `OneDSLExt.modify` and `OneDSLExt.update`. The callback's effect type was annotated as `Effect<…, E, FixEnv<R, Evt, S1, S2>>`, which deadlocked inference of `R` (TS6 fell back to `never`, tsgo to `unknown`, leaking `unknown` into yielded effects in generator handlers). Now matches the existing `AllDSLExt` pattern: bare `R` in the callback, `FixEnv<R, …>` only in the return type.
- 1015582: Fix `Q.project` field selection with `Schema.encodeKeys` by deriving selected fields from the encoded schema shape.
- ebffba8: Stop re-encoding store `defaultValues` in Cosmos and SQL query builders.

  Stores already JSON-lower `defaultValues` at construction. A second schema encode of an ISO `Date` string throws `Expected a valid Date`, which failed `filter({ select: [id] })` even when the select path never decoded a document.

- 29c39d2: Fix repository `find` with transformed id fields in tagged union schemas
- fbf47b8: Fix repository `find` with transformed id fields (e.g. composite ids using `decodeTo`)
- 47e53f5: Fix `withRequestResolverCache` causing "RequestResolver did not complete request" errors by using the `preCheck` hook instead of handling cache in `runAll`. Cache hits for in-flight or completed requests are now handled before entries enter the batch, preventing uncompleted entries.
- 70f1f27: Fix store seeding: break circular dependency where bulkSet re-entered seedNamespace, and add explicit seed markers to SQL/Pg stores using a dedicated `__seed__` namespace.
- d786b91: Fix SQL `whereSome`/`whereEvery` array relation queries using `EXISTS` with `json_each` (SQLite) / `jsonb_array_elements` (Pg).
- dfd5562: Fix SQL `IN`/`NOT IN` with null values to use `IS NULL`/`IS NOT NULL` instead of `IN (NULL, ...)`.
- 2d85646: fix SQL includes-any/all double-quoting values for SQLite (JSON.stringify only needed for Postgres jsonb)
- 2f862a4: Apply `toCodecJson` in `SQLModel.JsonFromString` so SQL JSON string fields use the proper JSON-safe codec at the encode/decode boundary (aligns with queue, event, and gist call sites).
- c80e781: Fix SQLite store namespace parameter ordering in filter queries. The `_namespace` placeholder was prepended to the WHERE clause but its value was appended to the end of the positional params array, causing it to bind to the wrong placeholder. PostgreSQL was unaffected (uses indexed `$N` placeholders).
- fe2caba: SQL and Pg stores: use separate `_migrations` table for seed tracking instead of inserting a marker row into the data table, preventing it from appearing in `all`/`filter` queries.
- 9a9e46c: Fix SQL select queries to read `_etag` from column instead of JSON data, preventing INSERT on update.
- 5a709d1: Fix SQLite select query type coercion using `json_quote` and apply defaultValues in SQL WHERE clauses via `COALESCE`.
- b4ffee0: fix SQL whereEvery double-negation bug causing wrong query when operators like notIn are used (especially with empty arrays)
- 1ab3cf7: SQLite per-namespace adapter: use separate `_migrations` table for seed tracking instead of inserting a marker row into the data table, preventing it from appearing in `all`/`filter` queries.
- 3053760: fix: restore context map container behavior
- f28fce5: fix sqlite
- c9e0c44: cleanup auth
- 55c6572: update packages
- dd239fa: fix atom invalidation
- c991be1: update packages
- d738811: remove double prefix
- 4b95009: use Finite instead of Number
- e02a258: Add optional batching overloads for repository `save` and `remove` helpers.
- f7290aa: Add `relation(...).length()` computed projection — emits `ARRAY_LENGTH` on Cosmos / `arrayLength` on SQL / native `.length` on Memory. Cheaper than `relation.count()` for unconditional array sizing (no subquery scan, just metadata read).

  ```ts
  projectComputed(
    S.Struct({ id: S.String, packageCount: S.NonNegativeInt }),
    computed({ packageCount: relation<OrderEnc>("packages").length() })
  );
  ```

- 2871841: RequestContextMiddleware: set request name to `HTTP <method> <path>` (strip query string) for clearer span/trace names.
- dc465e3: update to latest effect beta
- b4d5f55: fix DatabaseError typing
- a0075b8: `generateFromSchema` advances its seed on every call, so successive samples differ (deterministic across runs) instead of always returning the same value.
- f052d38: Replace `(...) => Effect.gen` with `Effect.fnUntraced` and convert select multi-step `pipe` chains to `Effect.gen` across infra.
- 186de3a: Declare `@sentry/node` as a runtime dependency of `@effect-app/infra`. `errorReporter.ts` imports it statically, so `pnpm install --prod` of linked source (Docker) must install it next to the package, not only as a peer of the app.
- 8c645d5: update to latest effect
- 52b0b01: adapt isObject change
- a37aa38: Update to effect beta 43
- c1e73de:
- d867272: the return of `Context`
- 24f5dd0: fix memory computation
- 774a9b3: `MiddlewareMaker.makeMiddlewareBasic` now derives each middleware's effective error from both the static `error` field on the tag AND the `rcm` config entry referenced by `dynamic.key`, rather than relying on the static field alone.

  Middlewares declared with `dynamic: RequestContextMap.get("foo")` (instead of an explicit static `error: ...`) end up with `tag.error = Schema.Never` at runtime — `RpcMiddleware.Tag` defaults the static error to `Never` when not provided. The composite `MiddlewareMaker.Tag(...).middleware(...)` walked `make[*].error` to build its own error union, collapsing to `Union<Never, ...> ≡ Never`.

  `Rpc.exitSchema` walks `rpc.middlewares[*].error` when building the wire-level failure union for every rpc kind. Empty-union meant middleware-thrown errors (`NotLoggedInError`, `UnauthorizedError`, etc.) never reached the wire schema. Query/command happened to work because their wire `errorSchema = resource.error` already covered the merge from `makeRpcClient`. Stream rpcs have `errorSchema` force-set to `Schema.Never` by effect-rpc, so the resource-level merge never reached the wire — middleware errors decoded as "Expected never, got X".

  Per middleware, the new logic pushes both the static `_.error` (if non-`Never`) and `rcm[_.dynamic.key].error` (if non-`Never`) into the composite's failure union.

- d67d17a: Source middleware errors exclusively from the rpc middleware tag, and move command/stream invalidation wrap/unwrap entirely into the routing layer (server) and `apiClientFactory` (client). `InvalidationMiddleware` and `InvalidationMiddlewareLive` are removed.

  ### Resource error schemas

  Three sites that used to fold `RequestContextMap[*].error` into a request's own error schema now stop doing so:

  - `makeRpcClient` / `makeRequestClass` — `failureSchema` is just `config.error` (still merged with the optional `generalErrors` parameter, which is the only remaining error mix on both type and runtime levels).
  - `MiddlewareMaker.rpc()` — `error: options.error` only; the previous union with `rcm.config[*].error` is gone.
  - Routing and `apiClientFactory.makeRpcGroupFromRequestsAndModuleName` — `Invalidation.makeCommandRpc` is called with `error: resource.error` (no widening with the composite middleware error union).

  Middleware errors reach the client through the rpc's `middlewares[*].error` failure-union channel of `Rpc.exitSchema`, exposed by attaching the middleware tag to the rpc on both sides:

  - **Server**: `makeRouter(middleware)` attaches the live composite tag (existing behavior).
  - **Client**: new `middleware` option on `ClientForOptions` / `ApiClientFactory.makeFor(layer, { middleware })` attaches the same tag schema-only (no Live invoked). Threaded through `makeRpcGroupFromRequestsAndModuleName` to `RpcGroup.middleware(tag)`. Without it, stream rpcs (whose top-level `errorSchema` is forced to `Never` by effect-rpc) hit `SchemaError: Expected never | { _tag: "error", ... }` decoding middleware-thrown errors that bypass the in-stream `Stream.catch` wrap.

  **Migration**: handlers that yield errors previously sourced from rcm (e.g. `yield* new UnauthorizedError()`) now require those errors to be declared explicitly on the resource — `Req.Query<T>()("...", fields, { success, error: UnauthorizedError })`. The handler error type no longer auto-includes the rcm union.

  ### Invalidation wrap/unwrap

  - `routing.ts` (server) provides a per-request `InvalidationSet` for commands, wraps the success value as `CommandResponseWithMetaData`, and converts handler-thrown failures into `CommandFailureWithMetaData` so accumulated invalidation keys reach the client on either path. Stream wrap (per-chunk envelope + final `done` chunk) was already in routing and is unchanged.
  - `apiClientFactory.ts` (client) `unwrapCommand` strips both envelopes and forwards keys to `InvalidationKeysFromServer`.
  - `InvalidationMiddleware` (the tag) and `InvalidationMiddlewareLive` (the layer) are **removed**. The middleware was the previous home of the wrap; with the wrap moved to routing/apiClientFactory, the middleware became a thin pass-through and is no longer needed. `DefaultGenericMiddlewares` and `DefaultGenericMiddlewaresLive` shrink accordingly — no migration needed for callers that used the defaults; callers that referenced `InvalidationMiddleware` / `InvalidationMiddlewareLive` directly should drop those imports.

  Middleware-thrown errors are never wrapped: by definition the handler never ran, so there is nothing to invalidate. They flow raw on the Cause and the client decodes them via the middleware-tag failure-union channel described above.

- 50ce7e6: Replace typescript-eslint with oxlint-tsgolint for type-aware lint. Drop ESLint entirely from non-vue packages (cli, effect-app, infra) — they now use only `oxlint --type-aware`. Vue packages keep ESLint to run `@effect-app/no-await-effect` (no tsgolint equivalent) via `@typescript-eslint/parser` + `vue-eslint-parser`.
- e3ceaba: Add computed projection expression sums with grouped and normalized variants for projectComputed relation aggregations.
- 52b0b01: Update Effect dependencies to 4.0.0-beta.31 across workspace packages.
- 6fff09c: unify encoded function for when you use encodedKeys
- dab6992: no need for .lock.lock
- eb28ea5: bogus
- 7d5cefc: SQL and Pg stores now scope seed migration records by namespace and table name in shared databases to avoid cross-namespace seed collisions.
- 848d26d: Capture more of the rpc request payload in the `rpc.request.payload` span
  attribute.

  The summarizer was one level deep: top-level scalars were kept, but any nested
  object collapsed to `Object[N]` and any array to `Array[N]`, hiding useful
  inputs (carrier, packageType, dimensions, ids, per-item amounts, …).

  It now recurses into nested objects up to `PAYLOAD_MAX_DEPTH` (4) and samples
  arrays to their first `PAYLOAD_ARRAY_HEAD` (20) elements, appending a `…N more`
  marker when longer — so item arrays stay diagnosable without dumping the whole
  tail on high-frequency commands. Long strings are still snipped at 256 chars,
  and `password`/`secret`/`token` keys are redacted at any depth (previously only
  a top-level `password`).

- db285e9: Add per-namespace seeding to SQL (SQLite/PostgreSQL) and CosmosDB store adapters. Previously only the `primary` namespace was seeded at initialization; now each namespace is lazily seeded on first access using `Effect.cached` to guarantee at-most-once execution. Primary namespace continues to seed eagerly on initialization. CosmosDB uses namespace-specific marker documents for backward compatibility.
- ca94edf: fix typo
- 0fe925d: Tag-aware `ProjectableFromDomain` for `projectComputed`: projection Encoded fields must exist on the matching domain tagged state (or be computed). Prevents Overview.List SchemaErrors when cancel states omit workflow lock fields like `activeRequest`.
- 40585ca: Keep tag-aware `ProjectableFromDomain` for `projectComputed` only; restore loose key-presence guard for `project()` so view DTOs with reshaped fields keep typechecking.
- a354345: Move release tsconfig flattening from publish to pack lifecycle so package configs are restored before registry upload/auth can fail.
- 48d9f36: Memory, SQLite, and Postgres `Store.queryRaw` now run over stored JSON documents, not Encoded rows. `Repository.queryRaw` already applies `toCodecJson` to the projector output, so native Encoded `Date` / `Map` / `Set` values no longer fail `Expected JSON value`. Cosmos was already JSON and is unchanged.

  Memory projectors that assumed native Encoded `Date` / `Map` / `Set` values now see the stored JSON form (ISO strings, arrays).

- 52b0b01: Update Effect dependencies to 4.0.0-beta.28 across workspace packages.
- d31253f: Refactor eligible schema classes and tagged classes to Opaque schemas, and migrate constructor call sites to use `.make` for those models.
- cec026d: update packages
- 902ca1b: fix
- 925214b: update packages
- 7191fc1: `removeById` now takes `id | NonEmptyReadonlyArray<id>` instead of a variadic rest, and the extended repo's `removeById` accepts a `batch` option to chunk large deletes — consistent with `save` and `remove`.
- 88838fb: Remove pick/omit customizations from Class/TaggedClass/Struct/TaggedStruct. Use `Struct.pick(X.fields, [...])` from `effect-app` instead.
- b2e438f: Remove Operations service and repo
- f150cf9: Remove obsolete queue machinery left unused after the move to cluster entities: the SB/SQLite/mem `QueueMaker` implementations (`QueueMaker/{SQLQueue,memQueue,sbqueue}.ts`), their `ServiceBus.ts`/`memQueue.ts` transports, and `RequestFiberSet.ts` (its `setRootParentSpan` helper is inlined into `MainFiberSet`). `effect-app/QueueMaker` keeps only `QueueMeta`; the `QueueBase` interface and empty `QueueMaker` ops object are dropped.
- d16845e: Remove `TaggedRequest` from `makeRpcClient`, now only `TaggedRequestFor` is returned. Remove all legacy `meta.moduleName` support — `id` and `moduleName` are now required on `Req` type. Remove `makeRpcGroup` (use `makeRpcGroupFromRequestsAndModuleName` instead).
- beae3a0: Remove `withDefaultConstructor` wrapper, use `S.withConstructorDefault` directly with `Effect.succeed`/`Effect.sync`.
- 4bc3d05: Repository `save`, `remove`, and `removeById` now accept plain `ReadonlyArray` instead of `NonEmptyReadonlyArray`. Callers no longer need to narrow or guard for non-emptiness before invoking — empty inputs short-circuit to a no-op, making it ergonomic to pass through query results directly.
- ebbb799: Repository owns OTel span topology; store adapters annotate db._ semconv attrs on the current span instead of opening their own child spans. Eliminates 1-1 nested span chains (e.g. `Repository.query` → `Cosmos.filter`). Adds `annotateDb` helper alongside `withDbSpan` in `otel.ts`. Repo public ops (`find`, `all`, `query`, `queryRaw`, `mapped._`) get explicit `Repository.<op>` spans; internal codec steps (`encodeMany`, `parseMany`, `parseMany2`) keep bare names. `validateSample`opens per-iteration sub-spans to prevent attribute clobber. Adds WeakMap decoder cache for`parseMany2` schemas.
- 5773159: Add `itemType` annotation to all repository spans
- 7bd8234: Use set-backed data dependencies and provide request-scoped dependency services through a shared root-checked helper.
- 54bfc59: Require middleware to flow through `makeRpcClient` and the live layer through `makeRouter`.

  ### `makeRpcClient(middleware, generalErrors?)`

  Signature drops the `rcs` (request-context map wrapper) parameter. `rcs` was only load-bearing on the type side for `RequestConfig` inference; that information is now derived from `middleware.requestContextMap`. `middleware` is required — the previous "rcs + optional middleware" overload is gone.

  **Migration**:

  ```diff
  -makeRpcClient(RequestContextMap, undefined, AppMiddleware)
  +makeRpcClient(AppMiddleware)
  ```

  For tests/clients without a real middleware, build a minimal stub (`{ requestContextMap, requestContext }`) or pass any value satisfying `ClientMiddleware<RCM>`.

  ### `makeRouter(middlewareLive)`

  `makeRouter()` no longer infers the live middleware layer from `meta.middleware.Default`. The Live layer is now passed explicitly to `makeRouter`, and the request classes only carry the middleware tag (schema-only). This decouples the router from any assumption that the middleware tag exposes a `Default` static.

  **Migration**:

  ```diff
  -export const { Router, matchAll } = makeRouter()
  +export const { Router, matchAll } = makeRouter(AppMiddleware.Default)
  ```

- ad0ede6: Keep tag-aware `ProjectableGuard` on both `project()` and `projectComputed` (no loose key-only paper-over).

  Hardening:

  - single-literal tags allow dual same-tag domain variants (KeysOfUnion of matched members)
  - multi-tag / string tags still require keys on every matched member
  - optional projection/domain keys checked by key presence only (not optional-assignability)

  Call sites must project domain-owned fields per tagged state.

- 1576688: Add configurable `fakeMailAddress` to `SendgridConfig`. Supports `{i}` placeholder for unique addresses, e.g. `"test+{i}@example.com"`.
- e33f1eb: Drop OTel spans from ServiceBus client/sender/receiver/subscription lifecycle wrappers; keep `withLogSpan` + info logs only. Removes high-cardinality `sessionId` from log span names; promotes it to `messaging.session.id` log attribute via `Effect.annotateLogs`.
- 0cff7c1: workaround middleware error issue
- 62627e9: Fix boolean handling in SQL SELECT and WHERE
- eb06b32: improve root union select
- 52b0b01: Update Effect dependencies to 4.0.0-beta.29 across workspace packages.
- 52b0b01: switch to NdJson
- 8a4a6d2: fup
- dba5779: namespaces
- acfdc9e: Point development package exports at TypeScript sources while keeping published exports on compiled dist files.
- bb3f51d: Fix ContextMap finalizer running mid-stream on SSE responses. SSE handler now binds ContextMapContainer to the request scope via a shared `provideOnRequestScope` helper (also used by `RequestContextMiddleware`), so finalizers only run after the response body is fully drained. Adds `setupStreamingRequestContextFromCurrent` for use by streaming HTTP handlers.
- db7ba34: Filter SSE events stream by storeId namespace
- a69da09: Publish from generated staging directories so release-only files are created outside the source package tree.
- f22a026: Use `Effect.cached` in `getOrCreateStoreEffect` for proper memoization of the resolver effect.
- 1d85785: Wrap store seed effects with `Effect.uninterruptible` to prevent interruption during seeding
- 0054611: Stream RPC: drain read/write data-dependencies per emitted value chunk instead of sending the
  cumulative set on every metadata chunk. Each metadata chunk now carries only the delta recorded
  since the last chunk, the bucket is cleared for the next segment, and the terminal "done"/"error"
  chunks drain the remainder. The emit condition also broadens to include non-empty reads, so stream
  queries forward their read-dependencies mid-stream too. The client already accumulates deltas into
  its per-call recorder, so no FE change is required.
- 9569911: Stream resources accept `Effect.fail(...)` (and `Effect<Stream>`) from controller handlers — previously only `Stream.fail(...)` / a returned `Stream` worked. The router now lifts an Effect result to a Stream via `Stream.unwrap`, so failures from an `Effect` propagate as a failing Stream on the client, matching `Stream.fail(...)` behavior. Also removes the need for manual `.pipe(Stream.unwrap)` on generator handlers that return a `Stream`.
- b0db40f: Router handlers are now discriminated by `Resource[K]["stream"]`:

  - Stream resources (`stream: true`) accept only `(req) => Stream<...>` handlers.
  - Non-stream resources accept only `(req) => Effect<...>` (or generator yielding `Yieldable`).

  Mixing — e.g. returning `Effect.fail(...)` or `Effect<Stream<...>>` from a stream handler — no longer type-checks.

  The runtime `Stream.unwrap` branch that lifted `Effect`/`Effect<Stream>` returns into a `Stream` is removed; handlers for stream resources must return a `Stream` directly. Migrate `Effect.gen(...).pipe(Stream.unwrap)` patterns by returning the `Stream` directly, and convert `Effect.fail(err)` in stream handlers to `Stream.fail(err)`.

- 459697f: Restore native Arbitrary for the schemas that lost custom fast-check `toArbitrary`. `StringId` uses `toCodecArbitrary` (the native replacement): generate a 210-byte `Uint8Array` and run `customRandom(urlAlphabet, 21, …)` — same as the old `StringIdArb`. JSON stays a branded string via `toCodec`. `Url` is `https://…`. `RequestId` samples unique nanoid-shaped ids. `Finite` generation is capped at ±1e6. `generateFromSchema` jumps its master seed per call so successive `count: 1` draws do not collide on attempt-0 edge strings.
- b53c59e: fix signature
- b8b9080: update packages
- ffbff5d: improve sentry
- b63f10f: fix: nasty request scope bug
- 52b0b01: Configure Changesets fixed versioning for public packages.
- 6a0e008: remove artificial Cosmos bulkSet delays
- 9992e70: pass options
- 43611c7: enable cosmosdb large partition key hashes
- 256ae85: cleanup
- 1587bfc: Batch more Cosmos cluster storage updates.
- 8bd9a11: Support ID-scoped signal dependencies and additive repository dependencies derived from previous and current entities.
- 52b0b01: update effect to 4.0.0-beta.37 and drop the Schema Class disableValidation workaround now that the patched effect schema covers it
- fac725d: update effect to latest beta
- 52b0b01: Fix `TaggedRequest` no-config error type inference so requests without a third argument infer the same default error schema as requests with explicit success config.
- 2a86a17: improve tsgo compat: avoid deferred `Schema.Type`/`Codec.Encoded`/`Codec.DecodingServices`/`Codec.EncodingServices` conditional helpers in generic positions where the type parameter is already constrained to `Schema.Top`. Index the property directly (`X["Type"]`, `X["Encoded"]`, `X["DecodingServices"]`, …) so tsgo doesn't leak `unknown` into `Effect` channels (notably `R`).

  Sites: `client/clientFor.ts` (`RequestHandlerFor`, `FinalTypeOf`, `ExtractResponse`, `ExtractEResponse`), `client/makeClient.ts` (`InputFromPayload`, `OutputFromSuccess`, `InvalidationConfigForCommand`, `TaggedRequestWithMeta` overloads), `rpc/MiddlewareMaker.ts` (`Errors`), `rpc/RpcMiddleware.ts` (`Failure`, `FailureContext`), `Schema/ext.ts` (`ReadonlySetFromArray`, `ReadonlyMapFromArray`), `infra/routing.ts` (`GetSuccessShape`, handlers, route matcher), `vue/makeClient.ts` (`MutationExt.project`, `MutationWithExtensions`, `QueryProjection`), `vue/routeParams.ts` (`parseRouteParams*`).

- c3299f7: update packages
- 8062ad3: Unify Emailer `sendMail` spans across implementations. `Fake.sendMail` and `Sendgrid.sendMail` now both emit as `Emailer.sendMail` with OTel-standard `messaging.system` attribute (`"fake"` / `"sendgrid"`).
- 39996f7: Unify `parseMany` span variants under a single span name. The four prior spans (`parseMany`, `parseMany2`, `parseManyProject`, `parseManyCollect`) now all emit as `parseMany` with `app.entity` and `app.query.mode` attributes (`"transform" | "project" | "collect"`). Reuses the same attribute key already set on the parent `Repository.query` span for consistency. `parseManyProject`/`parseManyCollect` previously lacked `app.entity` — now included.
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
- ea32222: Update to effect 4.0.0-beta.60 and use native `Rpc.custom` constructors (`makeCommandRpc`, `makeStreamRpc`) for metadata-wrapped RPC schemas instead of manually wrapping/unwrapping schemas inline.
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

- 724da29: replace useless span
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

- 65835a6: Create missing Cosmos containers without throughput when the account is serverless (offer read/replace returns 400). Provisioned databases still get autoscale when configured.
  - effect-app@4.0.0-beta.331

## 4.0.0-beta.330

### Patch Changes

- 48d9f36: Memory, SQLite, and Postgres `Store.queryRaw` now run over stored JSON documents, not Encoded rows. `Repository.queryRaw` already applies `toCodecJson` to the projector output, so native Encoded `Date` / `Map` / `Set` values no longer fail `Expected JSON value`. Cosmos was already JSON and is unchanged.

  Memory projectors that assumed native Encoded `Date` / `Map` / `Set` values now see the stored JSON form (ISO strings, arrays).

- Updated dependencies [48d9f36]
  - effect-app@4.0.0-beta.330

## 4.0.0-beta.329

### Patch Changes

- 459697f: Restore native Arbitrary for the schemas that lost custom fast-check `toArbitrary`. `StringId` uses `toCodecArbitrary` (the native replacement): generate a 210-byte `Uint8Array` and run `customRandom(urlAlphabet, 21, …)` — same as the old `StringIdArb`. JSON stays a branded string via `toCodec`. `Url` is `https://…`. `RequestId` samples unique nanoid-shaped ids. `Finite` generation is capped at ±1e6. `generateFromSchema` jumps its master seed per call so successive `count: 1` draws do not collide on attempt-0 edge strings.
- Updated dependencies [459697f]
  - effect-app@4.0.0-beta.329

## 4.0.0-beta.328

### Minor Changes

- 3a8c710: Store document decode fails as a typed `SchemaError` instead of a defect; repositories keep their public error channels by dying at the boundary; `validateSample` reports documents that fail at the store boundary.

### Patch Changes

- Updated dependencies [3a8c710]
  - effect-app@4.0.0-beta.328

## 4.0.0-beta.327

### Patch Changes

- ebffba8: Stop re-encoding store `defaultValues` in Cosmos and SQL query builders.

  Stores already JSON-lower `defaultValues` at construction. A second schema encode of an ISO `Date` string throws `Expected a valid Date`, which failed `filter({ select: [id] })` even when the select path never decoded a document.

  - effect-app@4.0.0-beta.327

## 4.0.0-beta.326

### Minor Changes

- 2ebf8ae: `jitM` runs at the store boundary as JSON → JSON, before the `toCodecJson(toEncoded(schema))` decode; repositories decode the Encoded shape only.

  `jitM` used to be applied by the repository _after_ the store had already decoded the document, and was typed `(pm: Encoded) => Encoded` - a lie, since jitMs are written against the stored JSON and `Encoded` holds native `Date`/`Map`/`Set` values.

  The read pipeline is now: raw JSON document → merge `defaultValues` (unchanged: they only fill _absent_ keys, so an explicitly stored `null` reaches `jitM`) → `jitM` (JSON → JSON) → decode `Schema.toCodecJson(Schema.toEncoded(schema))` → Encoded. The repository then decodes Encoded → the domain type with `schema` and no longer applies `jitM` at all. Because `jitM` now runs before any schema decode sees the document, it can repair legacy shapes including explicit `null`s.

  - `StoreConfig.jitM?: (json: JsonRecord) => JsonRecord` is new, where `JsonRecord` (exported from `effect-app/Store`) is `{ readonly [key: string]: Schema.Json }`. It is not applied on the write/encode path, and never receives `_etag`.
  - `RepositoryOptions.jitM` changes type from `(pm: Encoded) => Encoded` to `(json: JsonRecord) => JsonRecord` and is forwarded into the store config.
  - **Migrating a jitM:** it now receives and must return JSON. A `Date` field arrives as an ISO string (return a string, not a `Date`), a `ReadonlySet` as an array, a `ReadonlyMap` as an array of `[key, value]` pairs. Field access is index-signature based (`json["x"]`) rather than typed property access.
  - The JSON→Encoded decode stays strict: a document `jitM` does not repair fails at the store boundary instead of being read back half-decoded.
  - `ValidationError.jitMResult` is deprecated: `validateSample` only ever sees the store's output, so it is identical to `rawData`.

### Patch Changes

- Updated dependencies [2ebf8ae]
  - effect-app@4.0.0-beta.326

## 4.0.0-beta.325

### Patch Changes

- Updated dependencies [f233f3d]
  - effect-app@4.0.0-beta.325

## 4.0.0-beta.324

### Patch Changes

- a0075b8: `generateFromSchema` advances its seed on every call, so successive samples differ (deterministic across runs) instead of always returning the same value.
- Updated dependencies [a0075b8]
  - effect-app@4.0.0-beta.324

## 4.0.0-beta.323

### Minor Changes

- ab289d4: Add opt-in `autoscaleMaxThroughput` for Cosmos containers created on demand (`StorageConfig`, `ClusterCosmosConfig`, `WorkflowEngineCosmosConfig`). When set, a missing container is created with autoscale at that max RU/s, unless its database has shared throughput (then it keeps sharing the database pool). Existing containers are untouched; unset keeps the Cosmos default of manual 400 RU/s per container.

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

### Minor Changes

- 186de3a: Stop forcing Date/Map/Set Encoded shapes to JSON.

  `Schema.Date` / `ReadonlySet` / `ReadonlyMap` now keep native Encoded types (`Date`, `Set`, `Map`). Use `DateFromString`, `ReadonlySetFromArray`, and `ReadonlyMapFromArray` when the Encoded form must be JSON. The query DSL accepts those native values, including array ops (`includes` / `in` / `includes-any`) on `Date[]` and `ReadonlySet` fields. Memory, Disk, SQL, and Cosmos convert Encoded Date/Map/Set through `Schema.toCodecJson` on write/read; query parameters and defaults lower the same way from the store schema. App types such as DateOnly stay native Encoded and JSON-lower via that schema — not a type registry.

- 186de3a: Query maps as JSON arrays of `[key, value]` tuples.

  `where("meta", "hasKey" | "hasValue" | "hasKeyValue", ...)` (and `not*` / `*-any` / `*-all` variants) filter `ReadonlyMap` fields. Memory, Disk, SQLite, Postgres, and Cosmos compile those ops against the encoded tuple array.

- 186de3a: JSON stores lower native Encoded values (Date, Map, Set, and app types such as DateOnly) through the store's document schema.

  `makeRepo` already passes that schema. Adapters encode documents, query parameters, and defaults with `Schema.toCodecJson(toEncoded(schema))` at the field path. No type registry. Schemaless stores still lower Date/Map/Set structurally.

### Patch Changes

- 186de3a: Declare `@sentry/node` as a runtime dependency of `@effect-app/infra`. `errorReporter.ts` imports it statically, so `pnpm install --prod` of linked source (Docker) must install it next to the package, not only as a peer of the app.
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

- effect-app@4.0.0-beta.314

## 4.0.0-beta.313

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

- effect-app@4.0.0-beta.310

## 4.0.0-beta.309

### Patch Changes

- Updated dependencies [99c43c4]
  - effect-app@4.0.0-beta.309

## 4.0.0-beta.308

### Patch Changes

- b4d5f55: fix DatabaseError typing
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

- 8bd9a11: Support ID-scoped signal dependencies and additive repository dependencies derived from previous and current entities.
- Updated dependencies [8bd9a11]
  - effect-app@4.0.0-beta.305

## 4.0.0-beta.304

### Patch Changes

- Updated dependencies [412f08b]
  - effect-app@4.0.0-beta.304

## 4.0.0-beta.303

### Patch Changes

- 33b0544: Replace repository codec child spans with parent-span timing attributes and bounded metrics, and record database operation timing for instrumented stores.
- Updated dependencies [33b0544]
  - effect-app@4.0.0-beta.303

## 4.0.0-beta.302

### Patch Changes

- Updated dependencies [c0e5a1b]
  - effect-app@4.0.0-beta.302

## 4.0.0-beta.301

### Patch Changes

- effect-app@4.0.0-beta.301

## 4.0.0-beta.300

### Patch Changes

- effect-app@4.0.0-beta.300

## 4.0.0-beta.299

### Patch Changes

- effect-app@4.0.0-beta.299

## 4.0.0-beta.298

### Patch Changes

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

- eb06b32: improve root union select
- Updated dependencies [eb06b32]
  - effect-app@4.0.0-beta.295

## 4.0.0-beta.294

### Patch Changes

- Updated dependencies [a211c12]
  - effect-app@4.0.0-beta.294

## 4.0.0-beta.293

### Patch Changes

- Updated dependencies [d1c15d3]
  - effect-app@4.0.0-beta.293

## 4.0.0-beta.292

### Patch Changes

- effect-app@4.0.0-beta.292

## 4.0.0-beta.291

### Patch Changes

- 848d26d: Capture more of the rpc request payload in the `rpc.request.payload` span
  attribute.

  The summarizer was one level deep: top-level scalars were kept, but any nested
  object collapsed to `Object[N]` and any array to `Array[N]`, hiding useful
  inputs (carrier, packageType, dimensions, ids, per-item amounts, …).

  It now recurses into nested objects up to `PAYLOAD_MAX_DEPTH` (4) and samples
  arrays to their first `PAYLOAD_ARRAY_HEAD` (20) elements, appending a `…N more`
  marker when longer — so item arrays stay diagnosable without dumping the whole
  tail on high-frequency commands. Long strings are still snipped at 256 chars,
  and `password`/`secret`/`token` keys are redacted at any depth (previously only
  a top-level `password`).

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

### Patch Changes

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

- 0054611: Stream RPC: drain read/write data-dependencies per emitted value chunk instead of sending the
  cumulative set on every metadata chunk. Each metadata chunk now carries only the delta recorded
  since the last chunk, the bucket is cleared for the next segment, and the terminal "done"/"error"
  chunks drain the remainder. The emit condition also broadens to include non-empty reads, so stream
  queries forward their read-dependencies mid-stream too. The client already accumulates deltas into
  its per-call recorder, so no FE change is required.
- Updated dependencies [0054611]
- Updated dependencies [0054611]
  - effect-app@4.0.0-beta.283

## 4.0.0-beta.282

### Patch Changes

- b2df3fa: Align `Schema.Void` with TypeScript `void` return-value semantics (effect-smol PR #2475 / `b7d46ab`).

  `S.Void` now accepts **any present value** at runtime and discards it to `undefined`, while keeping the decoded/encoded type as `void` — matching a `void` return whose result callers never observe. This is implemented as an override of the AST node in a new `effect-app/SchemaAST` module (`export * from "effect/SchemaAST"` plus a `Void` subclass whose parser mirrors the PR's `fromAnyToConst(undefined)`), so there is a single canonical `Void` used everywhere, including RPC success schemas.

  - New `effect-app/SchemaAST` module; internal `SchemaAST` imports across the libs now route through it.
  - Removed `ForceVoid` from `effect-app/client/makeClient` — use `S.Void` directly, which now carries this behaviour.
  - `S.Void_` remains available as effect's original (`undefined`-only) Void.

- f150cf9: Remove obsolete queue machinery left unused after the move to cluster entities: the SB/SQLite/mem `QueueMaker` implementations (`QueueMaker/{SQLQueue,memQueue,sbqueue}.ts`), their `ServiceBus.ts`/`memQueue.ts` transports, and `RequestFiberSet.ts` (its `setRootParentSpan` helper is inlined into `MainFiberSet`). `effect-app/QueueMaker` keeps only `QueueMeta`; the `QueueBase` interface and empty `QueueMaker` ops object are dropped.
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
- Updated dependencies [a354345]
- Updated dependencies [a69da09]
  - effect-app@4.0.0-beta.278

## 4.0.0-beta.277

### Patch Changes

- effect-app@4.0.0-beta.277

## 4.0.0-beta.276

### Patch Changes

- 32f05c8: Remove unused dependency declarations from package manifests.
- Updated dependencies [32f05c8]
  - effect-app@4.0.0-beta.276

## 4.0.0-beta.275

### Patch Changes

- effect-app@4.0.0-beta.275

## 4.0.0-beta.274

### Patch Changes

- effect-app@4.0.0-beta.274

## 4.0.0-beta.273

### Patch Changes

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

- 38289e0: Break the circular dependency between the memory store and code filter modules.
- acfdc9e: Point development package exports at TypeScript sources while keeping published exports on compiled dist files.
- Updated dependencies [acfdc9e]
  - effect-app@4.0.0-beta.268

## 4.0.0-beta.267

### Minor Changes

- 23a7167: Add a typed, serializable `DatabaseError { message, transient, cause }` for store adapter failures.

  Store adapters wrapped DB calls in bare `Effect.promise` / `.orDie`, so a transient infra failure (request timeout, throttle, 5xx, dropped socket) became a raw-`Error` defect — which `Effect.retry` can't retry and which breaks JSON encoding of a workflow exit cause ("Expected JSON value, got Error"). `DatabaseError` is now exposed on all `Store` and `Repository` method error channels (writes: `OptimisticConcurrencyException | DatabaseError`) and added to `SupportedErrors` so the api/client/FE treat it as a 500-class error. Each adapter wraps its db-call failures into `DatabaseError` with a `transient` flag (timeout/throttle/5xx ⇒ retryable); the `cause` serializes via `Schema.Defect`. Construction/seed/DDL paths stay `orDie`.

### Patch Changes

- Updated dependencies [23a7167]
  - effect-app@4.0.0-beta.267

## 4.0.0-beta.266

### Patch Changes

- Updated dependencies [bbaa67e]
  - effect-app@4.0.0-beta.266

## 4.0.0-beta.265

### Patch Changes

- fce6ee9: Fix machine-id allocation in the Cosmos cluster `RunnerStorage`. It derived the machine id from a 31-multiplier string hash of the runner address, so two distinct runners could hash to the same value mod 1024 — and since the machine id feeds the Snowflake generator mod 1024, those runners would emit colliding Snowflake ids (corrupting request/reply identity across the cluster).

  Machine ids are now allocated from a single counter document via an atomic server-side `incr`, mirroring SQL's auto-increment `machine_id` primary key: unique across distinct runners and stable per address (a re-registering runner reuses its persisted id). Verified against a live Cosmos account.

- be3300d: Fix correctness bugs in the Cosmos `WorkflowEngine`, found by running the adapter against a real Cosmos account. The Cosmos workflow engine now passes the same conformance suite as the in-memory and SQLite engines.

  - **OCC conflicts were fatal.** `replaceExec` used `Effect.promise` + a `statusCode` check, but single-item Cosmos `replace` _throws_ on 409/412/404 (only `read` and batch ops surface the code), so every conflict became an unrecoverable defect and the `OptimisticConcurrencyException` catch was dead code. It now uses `Effect.tryPromise` and matches the thrown error (mirrors `ClusterCosmos`), so lease claims, completions, and interrupts lose gracefully under contention.
  - **Illegal resource ids.** Activity/deferred/clock doc ids embedded workflow/deferred names containing `/`, which Cosmos rejects. Ids are now URI-encoded via `cosmosId` (mirrors `ClusterCosmos`).
  - **Interrupt could be lost under Cosmos latency.** A concurrent `interrupt` racing a suspending driver's `onComplete` could have its `interrupted` flag swallowed (OCC) or downgraded, leaving the re-drive unable to collapse the suspension. `interrupt`/`interruptUnsafe` now persist the flag with OCC retry (`markInterrupted`), and `onComplete` never downgrades a persisted `interrupted: true`.
  - **`execute` now drives unconditionally** (matching SQLite), letting `drive`'s own guard short-circuit a running/completed fiber and re-drive a suspended one, instead of skipping re-drive when a stale local entry existed.

- 3e855bc: Update Effect packages to `4.0.0-beta.83` (from `beta.74`): `effect`, `@effect/platform-node`, `@effect/platform-browser`, `@effect/sql-sqlite-node`, `@effect/atom-vue`, `@effect/vitest`.

  Adapt the infra workflow engines to beta.83 API changes:

  - `Schema.Defect` is now a constructor function — use `S.Defect()` when building the deferred-exit codec (the bare constant no longer produces a usable schema and crashed `toType`).
  - `Workflow` exposes its name as `_tag` instead of `name`. `WorkflowEngineSqlite`/`WorkflowEngineCosmos` now key the registry, codec caches, and persisted `workflow_name` off `workflow._tag`, fixing crash-recovery (stale-lease re-drive previously registered under an `undefined` key and never matched).

- Updated dependencies [3e855bc]
  - effect-app@4.0.0-beta.265

## 4.0.0-beta.264

### Patch Changes

- 1587bfc: Batch more Cosmos cluster storage updates.
  - effect-app@4.0.0-beta.264

## 4.0.0-beta.263

### Patch Changes

- abb9c99: Batch Cosmos ack message processing updates.
  - effect-app@4.0.0-beta.263

## 4.0.0-beta.262

### Patch Changes

- 55c6572: update packages
- Updated dependencies [55c6572]
  - effect-app@4.0.0-beta.262

## 4.0.0-beta.261

### Patch Changes

- c31c673: Tighten Cosmos cluster OCC handling for concurrent node polling.
  - effect-app@4.0.0-beta.261

## 4.0.0-beta.260

### Patch Changes

- bogus
- Updated dependencies
  - effect-app@4.0.0-beta.260

## 4.0.0-beta.259

### Minor Changes

- 6884a32: Add Azure Service Bus topic notifications for persisted cluster storage polling.

### Patch Changes

- 6821fc5: Add Cosmos DB backed storage layers for Effect Cluster message and runner state.
- b6cb25b: Fix Cosmos cluster workflow resume after durable deferred completion.
  - effect-app@4.0.0-beta.259

## 4.0.0-beta.258

### Minor Changes

- 0520dd4: Add Cosmos DB backed `WorkflowEngine` adapter (`layerCosmos` in `WorkflowEngineCosmos.ts`). Persists workflow state in a single container partitioned by `executionId` so per-execution writes share a partition key (TransactionalBatch-eligible). Optimistic concurrency via `_etag` + `IfMatch` on Replace; first-writer-wins via create-only batch ops for activity results and durable-deferred completions; a persisted _suspended_ activity is overwritten via upsert on resume. Values crossing the storage boundary round-trip through `Schema` codecs (`S.fromJsonString(S.toCodecJson(...))`) using the workflow's own `payloadSchema` / `successSchema` / `errorSchema` for typed values, and the cluster engine's opaque `AnyOrVoid` codec for activity / deferred payloads. Includes time-bound lease + heartbeat fiber, scope-bound recovery poller for crashed-driver takeover, and cross-partition clock poller for restart-survivable durable timers.
- 0ddda6f: Add SQLite backed `WorkflowEngine` adapter (`layerSqlite` in `WorkflowEngineSqlite.ts`). Persists workflow state across `workflow_exec` / `workflow_activity` / `workflow_deferred` / `workflow_clock` tables via `SqlClient`. Uses `sql.withTransaction` for atomicity, etag-based optimistic concurrency (`UPDATE ... WHERE etag = ? RETURNING etag`), and `INSERT ... ON CONFLICT DO NOTHING RETURNING` for first-writer-wins on activity / deferred / clock writes. Values crossing the storage boundary round-trip through `Schema` codecs (`S.fromJsonString(S.toCodecJson(...))`) using the workflow's own `payloadSchema` / `successSchema` / `errorSchema` for typed values, and the cluster engine's opaque `AnyOrVoid` codec for activity / deferred payloads. Includes time-bound lease + heartbeat fiber, scope-bound recovery poller for crashed-driver takeover, and cross-partition clock poller for restart-survivable durable timers.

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

- 1c858d3: fix request scope problems
- Updated dependencies [1c858d3]
  - effect-app@4.0.0-beta.251

## 4.0.0-beta.250

### Patch Changes

- 3053760: fix: restore context map container behavior
- Updated dependencies [3053760]
  - effect-app@4.0.0-beta.250

## 4.0.0-beta.249

### Major Changes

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

- Updated dependencies [01bab22]
  - effect-app@4.0.0-beta.247

## 4.0.0-beta.246

### Patch Changes

- f4b58cd: Add `cachedPerRequest` helper to `ContextMapContainer`. Runs a given Effect at most once per ContextMap (i.e. per request) and stores the result in the ContextMap under a fresh symbol, using the ContextMap's shared semaphore for safe single initialization. Use as a building block for any per-request memoized value (request resolver caches, per-request `Cache.make` instances, etc.).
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

- 8eb6737: Wrap `CUPS` exec failures in tagged `CUPSError` instead of `UnknownException`.

  Retains `command`, `message`, exit `code`, `signal`, `killed`, `stdout`,
  `stderr`, and original `cause` from the underlying `child_process.exec`
  rejection so callers can branch on real failure detail.

  - effect-app@4.0.0-beta.243

## 4.0.0-beta.242

### Patch Changes

- Updated dependencies [da83c1f]
- Updated dependencies [21017d5]
- Updated dependencies [2495ace]
  - effect-app@4.0.0-beta.242

## 4.0.0-beta.241

### Patch Changes

- Updated dependencies [b035b1c]
  - effect-app@4.0.0-beta.241

## 4.0.0-beta.240

### Patch Changes

- c5e348f: Fix `provideOnRequestScope` leaking a single `ContextMap` across concurrent requests.

  `Layer.buildWithScope(layer, requestScope)` resolves its `MemoMap` from the
  ambient fiber context, which lives on the HTTP server fiber and is therefore
  shared by every request that server handles. With the resulting memoization,
  the first request to land on a freshly-started server built
  `ContextMapContainer.layer` once; every subsequent overlapping request received
  the same `ContextMap` instance — etags written by one request were observed
  (or overwritten) by another, and the finalizer was anchored to the first
  request's scope.

  `provideOnRequestScope` now allocates a fresh `MemoMap` per call via
  `Layer.makeMemoMap` and builds with `Layer.buildWithMemoMap(layer, memoMap,
requestScope)`. Each request gets its own `ContextMap`, the request-scope
  binding from the earlier SSE fix is preserved, and the finalizer still only
  fires once the response body has fully drained.

  Adds regression coverage in `rpc-context-map-streaming.test.ts` for three
  properties: mid-stream survival of ContextMap state, a fresh map on each
  succeeding request, and isolation between overlapping concurrent requests.

  - effect-app@4.0.0-beta.240

## 4.0.0-beta.239

### Patch Changes

- bb3f51d: Fix ContextMap finalizer running mid-stream on SSE responses. SSE handler now binds ContextMapContainer to the request scope via a shared `provideOnRequestScope` helper (also used by `RequestContextMiddleware`), so finalizers only run after the response body is fully drained. Adds `setupStreamingRequestContextFromCurrent` for use by streaming HTTP handlers.
  - effect-app@4.0.0-beta.239

## 4.0.0-beta.238

### Patch Changes

- b63f10f: fix: nasty request scope bug
  - effect-app@4.0.0-beta.238

## 4.0.0-beta.237

### Patch Changes

- 3cf0c42: Fix `ContextMap` memory leak: tie its lifecycle to the request scope.

  `ContextMapContainer.layer` provides a fresh `ContextMap` per request via `Layer.effect`, but the inner `etags` and `store` maps were never released. Cached `RequestResolver` entries (and anything they closed over) stayed reachable as long as any fiber held a reference to the map, even after the request scope closed.

  `ContextMap` is now built with `Effect.acquireRelease`, and `makeContextMap` exposes a `clear()` finalizer that empties both maps when the request scope closes. `Layer.effect` strips the `Scope` requirement automatically in Effect v4.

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

### Minor Changes

- 1cee480: Add aggregate query support: `Q.aggregate(schema, aggregateMap)` performs GROUP BY + aggregate functions at the database level (Memory, SQL, Cosmos).

  - New `agg` DSL namespace: `agg.field(path)` (group-by), `agg.count()`, `agg.countWhen(op)`, `agg.sum(field)`, `agg.min(field)`, `agg.max(field)`
  - New `aggregate(schema, aggregateMap)` query operator replaces in-memory grouping with a single DB-level query
  - Memory store: pure JS group-by + aggregation
  - SQL store: `GROUP BY` + `COUNT(CASE WHEN ...)` / `SUM` / `MIN` / `MAX`
  - Cosmos store: `GROUP BY` + `SUM(IIF(...))` for conditional counts

### Patch Changes

- effect-app@4.0.0-beta.230

## 4.0.0-beta.229

### Patch Changes

- effect-app@4.0.0-beta.229

## 4.0.0-beta.228

### Patch Changes

- effect-app@4.0.0-beta.228

## 4.0.0-beta.227

### Patch Changes

- bac9f1a: Fix Cosmos `projectComputed` parameter index shift when `relation(...).every(...)` is present. The shared filter `print` was invoked twice per `relation-every` (once eagerly for the `where` variable, again inside the `NOT EXISTS(... WHERE NOT (...))` branch), bumping the outer `@v` counter beyond the bound parameter array and producing SQL that referenced unbound placeholders — queries returned 0 rows on Cosmos while SQLite/Memory adapters were unaffected.
  - effect-app@4.0.0-beta.227

## 4.0.0-beta.226

### Patch Changes

- f7290aa: Add `relation(...).length()` computed projection — emits `ARRAY_LENGTH` on Cosmos / `arrayLength` on SQL / native `.length` on Memory. Cheaper than `relation.count()` for unconditional array sizing (no subquery scan, just metadata read).

  ```ts
  projectComputed(
    S.Struct({ id: S.String, packageCount: S.NonNegativeInt }),
    computed({ packageCount: relation<OrderEnc>("packages").length() })
  );
  ```

- 8062ad3: Unify Emailer `sendMail` spans across implementations. `Fake.sendMail` and `Sendgrid.sendMail` now both emit as `Emailer.sendMail` with OTel-standard `messaging.system` attribute (`"fake"` / `"sendgrid"`).
  - effect-app@4.0.0-beta.226

## 4.0.0-beta.225

### Patch Changes

- 39996f7: Unify `parseMany` span variants under a single span name. The four prior spans (`parseMany`, `parseMany2`, `parseManyProject`, `parseManyCollect`) now all emit as `parseMany` with `app.entity` and `app.query.mode` attributes (`"transform" | "project" | "collect"`). Reuses the same attribute key already set on the parent `Repository.query` span for consistency. `parseManyProject`/`parseManyCollect` previously lacked `app.entity` — now included.
  - effect-app@4.0.0-beta.225

## 4.0.0-beta.224

### Patch Changes

- effect-app@4.0.0-beta.224

## 4.0.0-beta.223

### Patch Changes

- 2871841: RequestContextMiddleware: set request name to `HTTP <method> <path>` (strip query string) for clearer span/trace names.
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

- aa436d3: fix bs span
  - effect-app@4.0.0-beta.220

## 4.0.0-beta.219

### Patch Changes

- 13c2fd9: doc span
- d738811: remove double prefix
- 724da29: replace useless span
- Updated dependencies [d738811]
  - effect-app@4.0.0-beta.219

## 4.0.0-beta.218

### Minor Changes

- 95995d5: Add `collectFields`/`collectDistinctFields` to `relation()` DSL for collecting values from multiple fields of relation items into a single flattened array.

  Example: given `T = { a: boolean, items: { x: string, y: string, z: number }[] }[]`, you can now collect all distinct `x` and `y` values into a single `string[]`:

  ```ts
  relation("items").collectDistinctFields(["x", "y"]);
  ```

### Patch Changes

- effect-app@4.0.0-beta.218

## 4.0.0-beta.217

### Patch Changes

- e3ceaba: Add computed projection expression sums with grouped and normalized variants for projectComputed relation aggregations.
- Updated dependencies [0e824ef]
  - effect-app@4.0.0-beta.217

## 4.0.0-beta.216

### Patch Changes

- f28fce5: fix sqlite
  - effect-app@4.0.0-beta.216

## 4.0.0-beta.215

### Patch Changes

- 24f5dd0: fix memory computation
  - effect-app@4.0.0-beta.215

## 4.0.0-beta.214

### Minor Changes

- fb93244: Extend computed projections with additional relation operators:

  - `relation(path).every(op)` — boolean, all elements match the filter (compiled as `NOT EXISTS(... WHERE NOT (filter))`).
  - `relation(path).distinctCount(field, op?)` — distinct count of values at `field` within the relation.
  - `relation(path).sum(field, op?)` — numeric sum over a relation field.
  - `relation(path).collect(field, op?)` / `collectDistinct(field, op?)` — collect values into an array (with optional dedup).

  All operators compile to native subqueries on SQL (sqlite/pg) and Cosmos, and to in-memory equivalents on the Memory store.

### Patch Changes

- effect-app@4.0.0-beta.214

## 4.0.0-beta.213

### Minor Changes

- aac6308: Add computed projections for repository queries with adapter-level compilation for memory, SQL, and Cosmos stores.

### Patch Changes

- 6613f3d: Document `Q.project` modes (`transform` / `project` / `collect`): how `select` is derived from the schema AST, the PM reverse-mapping behaviour per mode, and which decode errors surface vs `orDie`.
  - effect-app@4.0.0-beta.213

## 4.0.0-beta.212

### Patch Changes

- Updated dependencies [8792221]
  - effect-app@4.0.0-beta.212

## 4.0.0-beta.211

### Patch Changes

- ebbb799: Repository owns OTel span topology; store adapters annotate db._ semconv attrs on the current span instead of opening their own child spans. Eliminates 1-1 nested span chains (e.g. `Repository.query` → `Cosmos.filter`). Adds `annotateDb` helper alongside `withDbSpan` in `otel.ts`. Repo public ops (`find`, `all`, `query`, `queryRaw`, `mapped._`) get explicit `Repository.<op>` spans; internal codec steps (`encodeMany`, `parseMany`, `parseMany2`) keep bare names. `validateSample`opens per-iteration sub-spans to prevent attribute clobber. Adds WeakMap decoder cache for`parseMany2` schemas.
- e33f1eb: Drop OTel spans from ServiceBus client/sender/receiver/subscription lifecycle wrappers; keep `withLogSpan` + info logs only. Removes high-cardinality `sessionId` from log span names; promotes it to `messaging.session.id` log attribute via `Effect.annotateLogs`.
  - effect-app@4.0.0-beta.211

## 4.0.0-beta.210

### Minor Changes

- 3a588e4: Standardize span attributes on OpenTelemetry semantic conventions.

  All Store adapters (Cosmos, PostgreSQL, SQLite, Memory, Disk) and Queue adapters
  (Service Bus, SQL, Memory) now emit OTel-compliant span names and attributes via
  the new `@effect-app/infra/otel` helper module.

  Span name convention: `<operation> <collection|destination>` (low cardinality).

  Attribute key migration:

  | Old                                                 | New                                                                               |
  | --------------------------------------------------- | --------------------------------------------------------------------------------- |
  | `repository.table_name` / `repository.container_id` | `db.collection.name`                                                              |
  | `repository.namespace`                              | `db.namespace`                                                                    |
  | `repository.model_name` / `itemType`                | `app.entity`                                                                      |
  | `id` / `itemId` (entity span attr)                  | `app.entity.id`                                                                   |
  | `itemIds`                                           | `app.entity.ids`                                                                  |
  | `db.cosmos.request_charge`                          | `azure.cosmosdb.operation.request_charge`                                         |
  | `db.cosmos.resource_count`                          | `db.response.returned_rows`                                                       |
  | `db.cosmos.response_bytes`                          | `db.response.body.size`                                                           |
  | `disk.file` / `disk.file_size`                      | `disk.file.path` / `disk.file.size`                                               |
  | `queue.name`                                        | `messaging.destination.name`                                                      |
  | `queue.sessionId`                                   | `messaging.message.conversation_id`                                               |
  | `queue.type`                                        | `messaging.system`                                                                |
  | `queue.input` (full body)                           | `messaging.message.body` (+ `messaging.message.id`, `messaging.message.type`)     |
  | `message_tags`                                      | `messaging.message.types` + `messaging.batch.message_count`                       |
  | `request.name`                                      | `code.function.name` (from `spanAttributes`) / `rpc.method` (middleware)          |
  | `request.locale`                                    | `app.locale`                                                                      |
  | `request.namespace`                                 | `app.tenant.id`                                                                   |
  | `request.source.id`                                 | `client.id`                                                                       |
  | `request.user.sub` / `.roles`                       | `user.id` / `user.roles`                                                          |
  | `requestInput`                                      | `rpc.request.payload`                                                             |
  | `connectionId`                                      | `network.connection.id`                                                           |
  | Span `Request.<module>.<method>`                    | Span `<module>/<method>` + `rpc.system`/`rpc.service`/`rpc.method` (kind: server) |
  | `<spanPrefix>.<op>` (SQL/Model)                     | OTel db span via `withDbSpan`, with `dbSystem?` option                            |

  New attributes added:

  - `db.system.name` — e.g. `postgresql`, `sqlite`, `cosmosdb`, `memory`, `disk`
  - `db.operation.name` — e.g. `find`, `all`, `filter`, `set`
  - `db.query.text` — sanitized / parameterized SQL or Cosmos query (no bound values)
  - `messaging.operation.name` — `publish`, `process`, `receive`

  Breaking: dashboards/alerts keying on the previous attribute names must be
  updated. Queue consumer spans no longer log raw message bodies — use
  `messaging.message.id` and `messaging.message.type` instead.

### Patch Changes

- effect-app@4.0.0-beta.210

## 4.0.0-beta.209

### Patch Changes

- c991be1: update packages
- Updated dependencies [c991be1]
- Updated dependencies [3bae238]
  - effect-app@4.0.0-beta.209

## 4.0.0-beta.208

### Patch Changes

- effect-app@4.0.0-beta.208

## 4.0.0-beta.207

### Patch Changes

- b0db40f: Router handlers are now discriminated by `Resource[K]["stream"]`:

  - Stream resources (`stream: true`) accept only `(req) => Stream<...>` handlers.
  - Non-stream resources accept only `(req) => Effect<...>` (or generator yielding `Yieldable`).

  Mixing — e.g. returning `Effect.fail(...)` or `Effect<Stream<...>>` from a stream handler — no longer type-checks.

  The runtime `Stream.unwrap` branch that lifted `Effect`/`Effect<Stream>` returns into a `Stream` is removed; handlers for stream resources must return a `Stream` directly. Migrate `Effect.gen(...).pipe(Stream.unwrap)` patterns by returning the `Stream` directly, and convert `Effect.fail(err)` in stream handlers to `Stream.fail(err)`.

- Updated dependencies [8fffc3c]
  - effect-app@4.0.0-beta.207

## 4.0.0-beta.206

### Patch Changes

- 54bfc59: Require middleware to flow through `makeRpcClient` and the live layer through `makeRouter`.

  ### `makeRpcClient(middleware, generalErrors?)`

  Signature drops the `rcs` (request-context map wrapper) parameter. `rcs` was only load-bearing on the type side for `RequestConfig` inference; that information is now derived from `middleware.requestContextMap`. `middleware` is required — the previous "rcs + optional middleware" overload is gone.

  **Migration**:

  ```diff
  -makeRpcClient(RequestContextMap, undefined, AppMiddleware)
  +makeRpcClient(AppMiddleware)
  ```

  For tests/clients without a real middleware, build a minimal stub (`{ requestContextMap, requestContext }`) or pass any value satisfying `ClientMiddleware<RCM>`.

  ### `makeRouter(middlewareLive)`

  `makeRouter()` no longer infers the live middleware layer from `meta.middleware.Default`. The Live layer is now passed explicitly to `makeRouter`, and the request classes only carry the middleware tag (schema-only). This decouples the router from any assumption that the middleware tag exposes a `Default` static.

  **Migration**:

  ```diff
  -export const { Router, matchAll } = makeRouter()
  +export const { Router, matchAll } = makeRouter(AppMiddleware.Default)
  ```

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

- d67d17a: Source middleware errors exclusively from the rpc middleware tag, and move command/stream invalidation wrap/unwrap entirely into the routing layer (server) and `apiClientFactory` (client). `InvalidationMiddleware` and `InvalidationMiddlewareLive` are removed.

  ### Resource error schemas

  Three sites that used to fold `RequestContextMap[*].error` into a request's own error schema now stop doing so:

  - `makeRpcClient` / `makeRequestClass` — `failureSchema` is just `config.error` (still merged with the optional `generalErrors` parameter, which is the only remaining error mix on both type and runtime levels).
  - `MiddlewareMaker.rpc()` — `error: options.error` only; the previous union with `rcm.config[*].error` is gone.
  - Routing and `apiClientFactory.makeRpcGroupFromRequestsAndModuleName` — `Invalidation.makeCommandRpc` is called with `error: resource.error` (no widening with the composite middleware error union).

  Middleware errors reach the client through the rpc's `middlewares[*].error` failure-union channel of `Rpc.exitSchema`, exposed by attaching the middleware tag to the rpc on both sides:

  - **Server**: `makeRouter(middleware)` attaches the live composite tag (existing behavior).
  - **Client**: new `middleware` option on `ClientForOptions` / `ApiClientFactory.makeFor(layer, { middleware })` attaches the same tag schema-only (no Live invoked). Threaded through `makeRpcGroupFromRequestsAndModuleName` to `RpcGroup.middleware(tag)`. Without it, stream rpcs (whose top-level `errorSchema` is forced to `Never` by effect-rpc) hit `SchemaError: Expected never | { _tag: "error", ... }` decoding middleware-thrown errors that bypass the in-stream `Stream.catch` wrap.

  **Migration**: handlers that yield errors previously sourced from rcm (e.g. `yield* new UnauthorizedError()`) now require those errors to be declared explicitly on the resource — `Req.Query<T>()("...", fields, { success, error: UnauthorizedError })`. The handler error type no longer auto-includes the rcm union.

  ### Invalidation wrap/unwrap

  - `routing.ts` (server) provides a per-request `InvalidationSet` for commands, wraps the success value as `CommandResponseWithMetaData`, and converts handler-thrown failures into `CommandFailureWithMetaData` so accumulated invalidation keys reach the client on either path. Stream wrap (per-chunk envelope + final `done` chunk) was already in routing and is unchanged.
  - `apiClientFactory.ts` (client) `unwrapCommand` strips both envelopes and forwards keys to `InvalidationKeysFromServer`.
  - `InvalidationMiddleware` (the tag) and `InvalidationMiddlewareLive` (the layer) are **removed**. The middleware was the previous home of the wrap; with the wrap moved to routing/apiClientFactory, the middleware became a thin pass-through and is no longer needed. `DefaultGenericMiddlewares` and `DefaultGenericMiddlewaresLive` shrink accordingly — no migration needed for callers that used the defaults; callers that referenced `InvalidationMiddleware` / `InvalidationMiddlewareLive` directly should drop those imports.

  Middleware-thrown errors are never wrapped: by definition the handler never ran, so there is nothing to invalidate. They flow raw on the Cause and the client decodes them via the middleware-tag failure-union channel described above.

- Updated dependencies [d67d17a]
  - effect-app@4.0.0-beta.201

## 4.0.0-beta.200

### Patch Changes

- 0cff7c1: workaround middleware error issue
- Updated dependencies [8f1cf6a]
- Updated dependencies [0cff7c1]
  - effect-app@4.0.0-beta.200

## 4.0.0-beta.199

### Patch Changes

- de9fb83: Annotate Cosmos read spans with response size, resource count, and request charge.

  `Cosmos.queryRaw`, `Cosmos.all`, `Cosmos.filter`, and `Cosmos.find` now set `db.cosmos.request_charge`, `db.cosmos.response_bytes`, and (where applicable) `db.cosmos.resource_count` on the active span. Bytes are sourced from `diagnostics.clientSideRequestStatistics.totalResponsePayloadLengthInBytes` — no payload stringification.

  - effect-app@4.0.0-beta.199

## 4.0.0-beta.198

### Patch Changes

- 32dbc54: fix stream type when no success specified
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

- effect-app@4.0.0-beta.196

## 4.0.0-beta.195

### Patch Changes

- 774a9b3: `MiddlewareMaker.makeMiddlewareBasic` now derives each middleware's effective error from both the static `error` field on the tag AND the `rcm` config entry referenced by `dynamic.key`, rather than relying on the static field alone.

  Middlewares declared with `dynamic: RequestContextMap.get("foo")` (instead of an explicit static `error: ...`) end up with `tag.error = Schema.Never` at runtime — `RpcMiddleware.Tag` defaults the static error to `Never` when not provided. The composite `MiddlewareMaker.Tag(...).middleware(...)` walked `make[*].error` to build its own error union, collapsing to `Union<Never, ...> ≡ Never`.

  `Rpc.exitSchema` walks `rpc.middlewares[*].error` when building the wire-level failure union for every rpc kind. Empty-union meant middleware-thrown errors (`NotLoggedInError`, `UnauthorizedError`, etc.) never reached the wire schema. Query/command happened to work because their wire `errorSchema = resource.error` already covered the merge from `makeRpcClient`. Stream rpcs have `errorSchema` force-set to `Schema.Never` by effect-rpc, so the resource-level merge never reached the wire — middleware errors decoded as "Expected never, got X".

  Per middleware, the new logic pushes both the static `_.error` (if non-`Never`) and `rcm[_.dynamic.key].error` (if non-`Never`) into the composite's failure union.

- Updated dependencies [774a9b3]
  - effect-app@4.0.0-beta.195

## 4.0.0-beta.194

### Patch Changes

- effect-app@4.0.0-beta.194

## 4.0.0-beta.193

### Patch Changes

- 9569911: Stream resources accept `Effect.fail(...)` (and `Effect<Stream>`) from controller handlers — previously only `Stream.fail(...)` / a returned `Stream` worked. The router now lifts an Effect result to a Stream via `Stream.unwrap`, so failures from an `Effect` propagate as a failing Stream on the client, matching `Stream.fail(...)` behavior. Also removes the need for manual `.pipe(Stream.unwrap)` on generator handlers that return a `Stream`.
  - effect-app@4.0.0-beta.193

## 4.0.0-beta.192

### Patch Changes

- dba5779: namespaces
  - effect-app@4.0.0-beta.192

## 4.0.0-beta.191

### Patch Changes

- 50ce7e6: Replace typescript-eslint with oxlint-tsgolint for type-aware lint. Drop ESLint entirely from non-vue packages (cli, effect-app, infra) — they now use only `oxlint --type-aware`. Vue packages keep ESLint to run `@effect-app/no-await-effect` (no tsgolint equivalent) via `@typescript-eslint/parser` + `vue-eslint-parser`.
- Updated dependencies [50ce7e6]
  - effect-app@4.0.0-beta.191

## 4.0.0-beta.190

### Patch Changes

- Updated dependencies [985176b]
  - effect-app@4.0.0-beta.190

## 4.0.0-beta.189

### Patch Changes

- ea32222: Update to effect 4.0.0-beta.60 and use native `Rpc.custom` constructors (`makeCommandRpc`, `makeStreamRpc`) for metadata-wrapped RPC schemas instead of manually wrapping/unwrapping schemas inline.
- Updated dependencies [ea32222]
  - effect-app@4.0.0-beta.189

## 4.0.0-beta.188

### Patch Changes

- b2e438f: Remove Operations service and repo
- Updated dependencies [b2e438f]
  - effect-app@4.0.0-beta.188

## 4.0.0-beta.187

### Patch Changes

- Updated dependencies [0d4e0b8]
  - effect-app@4.0.0-beta.187

## 4.0.0-beta.186

### Patch Changes

- effect-app@4.0.0-beta.186

## 4.0.0-beta.185

### Patch Changes

- effect-app@4.0.0-beta.185

## 4.0.0-beta.184

### Patch Changes

- effect-app@4.0.0-beta.184

## 4.0.0-beta.183

### Patch Changes

- effect-app@4.0.0-beta.183

## 4.0.0-beta.182

### Patch Changes

- effect-app@4.0.0-beta.182

## 4.0.0-beta.181

### Patch Changes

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

### Patch Changes

- Updated dependencies [828d264]
  - effect-app@4.0.0-beta.179

## 4.0.0-beta.178

### Patch Changes

- effect-app@4.0.0-beta.178

## 4.0.0-beta.177

### Minor Changes

- 89d8b3a: Add Effect RPC `Stream` support to the wrapper.

  - New `Stream` request constructor on `TaggedRequestFor` parallel to `Query`/`Command`. Emits resources with `type: "stream"`.
  - Server router (`@effect-app/infra` `routing.ts`) accepts stream resources whose handlers return a `Stream.Stream<A, E, R>` (or a function from input to one). Forwards `stream: true` to `Rpc.make` so `RpcSchema.Stream` wrapping is applied. Streams bypass `applyRequestTypeInterruptibility` and the `Effect.withSpan` wrapping (the RPC server adds its own span).
  - Client (`apiClientFactory.ts`) detects stream resources, forwards `stream: true` when constructing `RpcGroup`, and exposes the per-request `handler` as a `Stream.Stream` (via `Stream.unwrap` over the `ManagedRuntime` context) instead of an `Effect`. `Invalidation.CommandResponseWithMetaData` continues to apply only to commands.
  - New `RequestStreamHandler` / `RequestStreamHandlerWithInput` shapes in `clientFor.ts`; `RequestHandlers` dispatches on `type: "stream"`.

### Patch Changes

- Updated dependencies [89d8b3a]
  - effect-app@4.0.0-beta.177

## 4.0.0-beta.176

### Patch Changes

- pass options
- Updated dependencies
  - effect-app@4.0.0-beta.176

## 4.0.0-beta.175

### Patch Changes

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

- Updated dependencies [821468d]
  - effect-app@4.0.0-beta.174

## 4.0.0-beta.173

### Patch Changes

- effect-app@4.0.0-beta.173

## 4.0.0-beta.172

### Patch Changes

- improve sentry
  - effect-app@4.0.0-beta.172

## 4.0.0-beta.171

### Patch Changes

- Updated dependencies [d71d976]
  - effect-app@4.0.0-beta.171

## 4.0.0-beta.170

### Patch Changes

- Updated dependencies [8f09f77]
  - effect-app@4.0.0-beta.170

## 4.0.0-beta.169

### Patch Changes

- Updated dependencies [8ae8b53]
  - effect-app@4.0.0-beta.169

## 4.0.0-beta.168

### Patch Changes

- Updated dependencies [178480a]
  - effect-app@4.0.0-beta.168

## 4.0.0-beta.167

### Patch Changes

- Updated dependencies [140e192]
  - effect-app@4.0.0-beta.167

## 4.0.0-beta.166

### Patch Changes

- Updated dependencies [dbcc53b]
  - effect-app@4.0.0-beta.166

## 4.0.0-beta.165

### Patch Changes

- Updated dependencies [f88ea34]
  - effect-app@4.0.0-beta.165

## 4.0.0-beta.164

### Patch Changes

- Updated dependencies [8cb3de4]
  - effect-app@4.0.0-beta.164

## 4.0.0-beta.163

### Patch Changes

- Updated dependencies [b952f19]
  - effect-app@4.0.0-beta.163

## 4.0.0-beta.162

### Patch Changes

- Updated dependencies [b52b424]
  - effect-app@4.0.0-beta.162

## 4.0.0-beta.161

### Patch Changes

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

- 6fff09c: unify encoded function for when you use encodedKeys
- Updated dependencies [6fff09c]
  - effect-app@4.0.0-beta.157

## 4.0.0-beta.156

### Patch Changes

- effect-app@4.0.0-beta.156

## 4.0.0-beta.155

### Patch Changes

- Updated dependencies [c215db8]
  - effect-app@4.0.0-beta.155

## 4.0.0-beta.154

### Patch Changes

- effect-app@4.0.0-beta.154

## 4.0.0-beta.153

### Patch Changes

- effect-app@4.0.0-beta.153

## 4.0.0-beta.152

### Patch Changes

- effect-app@4.0.0-beta.152

## 4.0.0-beta.151

### Patch Changes

- 925214b: update packages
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

- d31253f: Refactor eligible schema classes and tagged classes to Opaque schemas, and migrate constructor call sites to use `.make` for those models.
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

- 1576688: Add configurable `fakeMailAddress` to `SendgridConfig`. Supports `{i}` placeholder for unique addresses, e.g. `"test+{i}@example.com"`.
  - effect-app@4.0.0-beta.140

## 4.0.0-beta.139

### Patch Changes

- effect-app@4.0.0-beta.139

## 4.0.0-beta.138

### Patch Changes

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

- eed57c6: Fix `R` inference in `OneDSL`, `OneDSLExt.modify` and `OneDSLExt.update`. The callback's effect type was annotated as `Effect<…, E, FixEnv<R, Evt, S1, S2>>`, which deadlocked inference of `R` (TS6 fell back to `never`, tsgo to `unknown`, leaking `unknown` into yielded effects in generator handlers). Now matches the existing `AllDSLExt` pattern: bare `R` in the callback, `FixEnv<R, …>` only in the return type.
- Updated dependencies [9d3495e]
- Updated dependencies [f353d48]
  - effect-app@4.0.0-beta.134

## 4.0.0-beta.133

### Patch Changes

- 2f862a4: Apply `toCodecJson` in `SQLModel.JsonFromString` so SQL JSON string fields use the proper JSON-safe codec at the encode/decode boundary (aligns with queue, event, and gist call sites).
- c3299f7: update packages
- Updated dependencies [c3299f7]
  - effect-app@4.0.0-beta.133

## 4.0.0-beta.132

### Patch Changes

- effect-app@4.0.0-beta.132

## 4.0.0-beta.131

### Patch Changes

- 4a7d95a: Use request-type RPC annotations to drive interruptibility and retry behavior, apply command uninterruptibility through the router wrapper path, and add an in-memory E2E test covering command vs query interruption behavior.
  - effect-app@4.0.0-beta.131

## 4.0.0-beta.130

### Patch Changes

- Updated dependencies [ea1bd46]
  - effect-app@4.0.0-beta.130

## 4.0.0-beta.129

### Patch Changes

- effect-app@4.0.0-beta.129

## 4.0.0-beta.128

### Patch Changes

- Updated dependencies [57db551]
  - effect-app@4.0.0-beta.128

## 4.0.0-beta.127

### Patch Changes

- 71a0719: Merge `batchPar` into `batch`, expose `concurrency` via an optional `BatchOptions` argument, and make `batch` dual (data-first + data-last).
- 4bc3d05: Repository `save`, `remove`, and `removeById` now accept plain `ReadonlyArray` instead of `NonEmptyReadonlyArray`. Callers no longer need to narrow or guard for non-emptiness before invoking — empty inputs short-circuit to a no-op, making it ergonomic to pass through query results directly.
  - effect-app@4.0.0-beta.127

## 4.0.0-beta.126

### Patch Changes

- Updated dependencies [458bb1b]
  - effect-app@4.0.0-beta.126

## 4.0.0-beta.125

### Patch Changes

- 7191fc1: `removeById` now takes `id | NonEmptyReadonlyArray<id>` instead of a variadic rest, and the extended repo's `removeById` accepts a `batch` option to chunk large deletes — consistent with `save` and `remove`.
  - effect-app@4.0.0-beta.125

## 4.0.0-beta.124

### Patch Changes

- c9e0c44: cleanup auth
- 256ae85: cleanup
- Updated dependencies [256ae85]
  - effect-app@4.0.0-beta.124

## 4.0.0-beta.123

### Patch Changes

- Updated dependencies [14aba14]
  - effect-app@4.0.0-beta.123

## 4.0.0-beta.122

### Patch Changes

- 27bf9b6: Fix `Repository.query` environment typing to exclude schema context provided through `makeRepo` options.
- e02a258: Add optional batching overloads for repository `save` and `remove` helpers.
- f052d38: Replace `(...) => Effect.gen` with `Effect.fnUntraced` and convert select multi-step `pipe` chains to `Effect.gen` across infra.
- Updated dependencies [f052d38]
  - effect-app@4.0.0-beta.122

## 4.0.0-beta.121

### Patch Changes

- 1015582: Fix `Q.project` field selection with `Schema.encodeKeys` by deriving selected fields from the encoded schema shape.
- Updated dependencies [5ac46cb]
  - effect-app@4.0.0-beta.121

## 4.0.0-beta.120

### Patch Changes

- Updated dependencies [f21190c]
  - effect-app@4.0.0-beta.120

## 4.0.0-beta.119

### Patch Changes

- db7ba34: Filter SSE events stream by storeId namespace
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

- 1d85785: Wrap store seed effects with `Effect.uninterruptible` to prevent interruption during seeding
  - effect-app@4.0.0-beta.117

## 4.0.0-beta.116

### Patch Changes

- 7d5cefc: SQL and Pg stores now scope seed migration records by namespace and table name in shared databases to avoid cross-namespace seed collisions.
  - effect-app@4.0.0-beta.116

## 4.0.0-beta.115

### Patch Changes

- fe2caba: SQL and Pg stores: use separate `_migrations` table for seed tracking instead of inserting a marker row into the data table, preventing it from appearing in `all`/`filter` queries.
  - effect-app@4.0.0-beta.115

## 4.0.0-beta.114

### Patch Changes

- 1ab3cf7: SQLite per-namespace adapter: use separate `_migrations` table for seed tracking instead of inserting a marker row into the data table, preventing it from appearing in `all`/`filter` queries.
  - effect-app@4.0.0-beta.114

## 4.0.0-beta.113

### Minor Changes

- ddc5492: Add RepositoryRegistry service that tracks all repositories by modelName, with `seedNamespace` to seed all registered repos in parallel and `entries` to inspect the registry.

  Make non-primary namespace seeding explicit: Store and Repository now expose `seedNamespace` instead of auto-seeding on access. Primary namespace is still seeded eagerly on initialization.

  SQL stores: table creation (`CREATE TABLE IF NOT EXISTS`) is now part of `seedNamespace` instead of running eagerly at store construction, ensuring tables for non-primary namespaces are only created when explicitly seeded.

### Patch Changes

- effect-app@4.0.0-beta.113

## 4.0.0-beta.112

### Patch Changes

- 8a4a6d2: fup
  - effect-app@4.0.0-beta.112

## 4.0.0-beta.111

### Patch Changes

- ca94edf: fix typo
- Updated dependencies [ca94edf]
  - effect-app@4.0.0-beta.111

## 4.0.0-beta.110

### Minor Changes

- c313c07: Add per-namespace in-memory SQLite adapter via LayerMap. When `makeSqlClientLayer` option is provided to `SQLiteStoreLayer`, each namespace gets its own SQLite database instance managed by a `LayerMap`. Introduces `WithNsTransaction` service for namespace-aware SQL transactions, used by `makeSqlTransactionMiddleware`.

### Patch Changes

- effect-app@4.0.0-beta.110

## 4.0.0-beta.109

### Patch Changes

- 82f66f1: use uninterruptiple
  - effect-app@4.0.0-beta.109

## 4.0.0-beta.108

### Patch Changes

- Updated dependencies [3e46e7b]
  - effect-app@4.0.0-beta.108

## 4.0.0-beta.107

### Patch Changes

- 902ca1b: fix
  - effect-app@4.0.0-beta.107

## 4.0.0-beta.106

### Patch Changes

- f22a026: Use `Effect.cached` in `getOrCreateStoreEffect` for proper memoization of the resolver effect.
  - effect-app@4.0.0-beta.106

## 4.0.0-beta.105

### Minor Changes

- 3d732b1: Rewrite `withRequestResolverCache` to use official `RequestResolver.withCache`, creating a cached resolver per ContextMap via `getOrCreateStoreEffect` with semaphore-guarded initialization.

### Patch Changes

- 47e53f5: Fix `withRequestResolverCache` causing "RequestResolver did not complete request" errors by using the `preCheck` hook instead of handling cache in `runAll`. Cache hits for in-flight or completed requests are now handled before entries enter the batch, preventing uncompleted entries.
- 5773159: Add `itemType` annotation to all repository spans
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

- 62627e9: Fix boolean handling in SQL SELECT and WHERE
  - effect-app@4.0.0-beta.102

## 4.0.0-beta.101

### Patch Changes

- effect-app@4.0.0-beta.101

## 4.0.0-beta.100

### Patch Changes

- 43611c7: enable cosmosdb large partition key hashes
  - effect-app@4.0.0-beta.100

## 4.0.0-beta.99

### Patch Changes

- 6a0e008: remove artificial Cosmos bulkSet delays
  - effect-app@4.0.0-beta.99

## 4.0.0-beta.98

### Patch Changes

- 5aed2e3: Add span to Cosmos `batchRemove` and include `namespace` attribute on all Cosmos store spans.
  - effect-app@4.0.0-beta.98

## 4.0.0-beta.97

### Patch Changes

- 3eb66e9: Fix CosmosDB store `filter` to trigger namespace seeding on first access. Previously, if `filter` was the first operation called on a namespace, seed data was never created.
  - effect-app@4.0.0-beta.97

## 4.0.0-beta.96

### Patch Changes

- Updated dependencies [5615e47]
  - effect-app@4.0.0-beta.96

## 4.0.0-beta.95

### Patch Changes

- 88838fb: Remove pick/omit customizations from Class/TaggedClass/Struct/TaggedStruct. Use `Struct.pick(X.fields, [...])` from `effect-app` instead.
- Updated dependencies [88838fb]
  - effect-app@4.0.0-beta.95

## 4.0.0-beta.94

### Patch Changes

- effect-app@4.0.0-beta.94

## 4.0.0-beta.93

### Patch Changes

- 2d85646: fix SQL includes-any/all double-quoting values for SQLite (JSON.stringify only needed for Postgres jsonb)
  - effect-app@4.0.0-beta.93

## 4.0.0-beta.92

### Patch Changes

- b4ffee0: fix SQL whereEvery double-negation bug causing wrong query when operators like notIn are used (especially with empty arrays)
  - effect-app@4.0.0-beta.92

## 4.0.0-beta.91

### Patch Changes

- Updated dependencies [738b482]
  - effect-app@4.0.0-beta.91

## 4.0.0-beta.90

### Patch Changes

- d786b91: Fix SQL `whereSome`/`whereEvery` array relation queries using `EXISTS` with `json_each` (SQLite) / `jsonb_array_elements` (Pg).
  - effect-app@4.0.0-beta.90

## 4.0.0-beta.89

### Patch Changes

- 9a9e46c: Fix SQL select queries to read `_etag` from column instead of JSON data, preventing INSERT on update.
  - effect-app@4.0.0-beta.89

## 4.0.0-beta.88

### Patch Changes

- dfd5562: Fix SQL `IN`/`NOT IN` with null values to use `IS NULL`/`IS NOT NULL` instead of `IN (NULL, ...)`.
  - effect-app@4.0.0-beta.88

## 4.0.0-beta.87

### Patch Changes

- 5a709d1: Fix SQLite select query type coercion using `json_quote` and apply defaultValues in SQL WHERE clauses via `COALESCE`.
  - effect-app@4.0.0-beta.87

## 4.0.0-beta.86

### Patch Changes

- 70f1f27: Fix store seeding: break circular dependency where bulkSet re-entered seedNamespace, and add explicit seed markers to SQL/Pg stores using a dedicated `__seed__` namespace.
  - effect-app@4.0.0-beta.86

## 4.0.0-beta.85

### Patch Changes

- db285e9: Add per-namespace seeding to SQL (SQLite/PostgreSQL) and CosmosDB store adapters. Previously only the `primary` namespace was seeded at initialization; now each namespace is lazily seeded on first access using `Effect.cached` to guarantee at-most-once execution. Primary namespace continues to seed eagerly on initialization. CosmosDB uses namespace-specific marker documents for backward compatibility.
  - effect-app@4.0.0-beta.85

## 4.0.0-beta.84

### Patch Changes

- c80e781: Fix SQLite store namespace parameter ordering in filter queries. The `_namespace` placeholder was prepended to the WHERE clause but its value was appended to the end of the positional params array, causing it to bind to the wrong placeholder. PostgreSQL was unaffected (uses indexed `$N` placeholders).
  - effect-app@4.0.0-beta.84

## 4.0.0-beta.83

### Patch Changes

- d1fc90a: Strip `_etag` and `id` from the `data` JSON column in SQL store adapters (SQLite + PostgreSQL). These fields are already stored as dedicated columns and were redundantly duplicated inside the JSON blob. On read, `parseRow` now re-injects `id` from the row column. Backward compatible: existing rows with `_etag`/`id` in `data` continue to work as the column values take precedence.
  - effect-app@4.0.0-beta.83

## 4.0.0-beta.82

### Minor Changes

- 48f1457: Add storage namespace support to CosmosDB adapter via partition key prefixing. When `allowNamespace` is configured, the namespace from `storeId` is prepended to partition key values (e.g., `test-ns::primary`), isolating data per namespace within the same container.
- 48f1457: Add storage namespace support to SQL adapters (SQLite and Postgres) via a `_namespace` column. When `allowNamespace` is configured, a `_namespace` column with composite primary key `(id, _namespace)` isolates data per namespace within the same table. New tables get the schema automatically; existing tables require manual migration.
- 48f1457: Add SQL Store adapter for Effect SQL (SQLite + PostgreSQL). Table-per-repo with id/etag/data JSON columns, query DSL translation to SQL WHERE clauses, optimistic concurrency via etag.
- 48f1457: Make `withSqlTransaction` in `setupRequest` configurable via `withTransaction` option (defaults to `false`). Add `requiresTransactionConfig` and `makeSqlTransactionMiddleware` for per-RPC transaction control as a dynamic middleware that requires `SqlClient` directly. Transactions are disabled by default; opt in with `withTransaction: true` or `requiresTransaction: true`.

### Patch Changes

- effect-app@4.0.0-beta.82

## 4.0.0-beta.81

### Minor Changes

- fd67f0b: Add `withRequestResolverCache` to scope RequestResolver cache to the ContextMap (request-scoped). Add `getOrCreateStore` to ContextMap for generic scoped storage.

### Patch Changes

- effect-app@4.0.0-beta.81

## 4.0.0-beta.80

### Patch Changes

- eaf0115: enforce local
  - effect-app@4.0.0-beta.80

## 4.0.0-beta.79

### Patch Changes

- d16845e: Remove `TaggedRequest` from `makeRpcClient`, now only `TaggedRequestFor` is returned. Remove all legacy `meta.moduleName` support — `id` and `moduleName` are now required on `Req` type. Remove `makeRpcGroup` (use `makeRpcGroupFromRequestsAndModuleName` instead).
- Updated dependencies [d16845e]
  - effect-app@4.0.0-beta.79

## 4.0.0-beta.78

### Minor Changes

- 818e047: Router `matchFor` no longer requires `meta` property on resource when requests carry `moduleName` from `TaggedRequestFor`

### Patch Changes

- effect-app@4.0.0-beta.78

## 4.0.0-beta.77

### Patch Changes

- Updated dependencies [3613e87]
  - effect-app@4.0.0-beta.77

## 4.0.0-beta.76

### Patch Changes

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

- b53c59e: fix signature
  - effect-app@4.0.0-beta.73

## 4.0.0-beta.72

### Patch Changes

- Updated dependencies [0541f0d]
  - effect-app@4.0.0-beta.72

## 4.0.0-beta.71

### Patch Changes

- beae3a0: Remove `withDefaultConstructor` wrapper, use `S.withConstructorDefault` directly with `Effect.succeed`/`Effect.sync`.
- Updated dependencies [beae3a0]
  - effect-app@4.0.0-beta.71

## 4.0.0-beta.70

### Patch Changes

- fdb9cb3: cleanup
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

### Patch Changes

- Updated dependencies [31739d7]
- Updated dependencies [1f103b2]
  - effect-app@4.0.0-beta.65

## 4.0.0-beta.64

### Patch Changes

- Updated dependencies [c1a6fdc]
  - effect-app@4.0.0-beta.64

## 4.0.0-beta.63

### Patch Changes

- 1f9d7da: fix missing toCodecJson usages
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

- 29c39d2: Fix repository `find` with transformed id fields in tagged union schemas
  - effect-app@4.0.0-beta.60

## 4.0.0-beta.59

### Patch Changes

- cec026d: update packages
- Updated dependencies [cec026d]
  - effect-app@4.0.0-beta.59

## 4.0.0-beta.58

### Patch Changes

- effect-app@4.0.0-beta.58

## 4.0.0-beta.57

### Patch Changes

- fbf47b8: Fix repository `find` with transformed id fields (e.g. composite ids using `decodeTo`)
  - effect-app@4.0.0-beta.57

## 4.0.0-beta.56

### Patch Changes

- effect-app@4.0.0-beta.56

## 4.0.0-beta.55

### Patch Changes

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

- dab6992: no need for .lock.lock
  - effect-app@4.0.0-beta.43

## 4.0.0-beta.42

### Patch Changes

- effect-app@4.0.0-beta.42

## 4.0.0-beta.41

### Patch Changes

- effect-app@4.0.0-beta.41

## 4.0.0-beta.40

### Patch Changes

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

- aa921db: Fix `TaggedRequest` no-config error type inference so requests without a third argument infer the same default error schema as requests with explicit success config.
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

- a3c9cc8: fix SSE event stream merge in pipe usage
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

## 4.0.0-beta.11

### Patch Changes

- Updated dependencies [01c70d0]
  - effect-app@4.0.0-beta.10

## 4.0.0-beta.10

### Patch Changes

- 5727372: switch to NdJson
- Updated dependencies [5727372]
  - effect-app@4.0.0-beta.9

## 4.0.0-beta.9

### Patch Changes

- Updated dependencies [1f336bc]
  - effect-app@4.0.0-beta.8

## 4.0.0-beta.8

### Patch Changes

- Updated dependencies [62b4989]
  - effect-app@4.0.0-beta.7

## 4.0.0-beta.7

### Patch Changes

- 418b80e: fix lock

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

- 3a7abae: fix bs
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
- Updated dependencies [64786af]
  - effect-app@4.0.0-beta.1

## 4.0.0-beta.0

### Major Changes

- 880df28: Effect v4 beta

### Patch Changes

- Updated dependencies [880df28]
  - effect-app@4.0.0-beta.0

## 3.10.0

### Minor Changes

- 1a102e2: update packages

### Patch Changes

- Updated dependencies [1a102e2]
  - effect-app@3.16.0

## 3.9.0

### Minor Changes

- 5777431: add validateSample method to Repository for schema validation testing

## 3.8.1

### Patch Changes

- Updated dependencies [049b54a]
  - effect-app@3.15.1

## 3.8.0

### Minor Changes

- ecbd35f: drop default proxy

### Patch Changes

- Updated dependencies [ecbd35f]
  - effect-app@3.15.0

## 3.7.3

### Patch Changes

- Updated dependencies [faf7e9d]
  - effect-app@3.14.2

## 3.7.2

### Patch Changes

- Updated dependencies [c5a2bd5]
  - effect-app@3.14.1

## 3.7.1

### Patch Changes

- 358782e: update packages
- Updated dependencies [9316017]
- Updated dependencies [358782e]
  - effect-app@3.14.0

## 3.7.0

### Minor Changes

- 07f1de5: update packages and tsconfigs

### Patch Changes

- Updated dependencies [07f1de5]
  - effect-app@3.13.0

## 3.6.2

### Patch Changes

- 7a6c269: fix: removeById should support 0..n

## 3.6.1

### Patch Changes

- Updated dependencies [23ba90f]
  - effect-app@3.12.0

## 3.6.0

### Minor Changes

- 0a739f8: improve: use batch remove also for removeAndPublish. include itemIds in span for batch remove.

## 3.5.5

### Patch Changes

- 051eacf: improve: don't write on DiskDB startup unless seeded.
- Updated dependencies [9697a93]
  - effect-app@3.11.0

## 3.5.4

### Patch Changes

- aa431c1: support multi-worker in memory repo initialization with file lock

## 3.5.3

### Patch Changes

- 64ea854: test like a pro

## 3.5.2

### Patch Changes

- 11d21b0: fix: use the proper id

## 3.5.1

### Patch Changes

- dc61f25: fix: obsolete `removeById` shadow

## 3.5.0

### Minor Changes

- a71bbd9: feat: add repo removeById (multi)

## 3.4.3

### Patch Changes

- Updated dependencies [fdf1781]
  - effect-app@3.10.2

## 3.4.2

### Patch Changes

- Updated dependencies [fe49192]
  - effect-app@3.10.1

## 3.4.1

### Patch Changes

- Updated dependencies [51ded8d]
  - effect-app@3.10.0

## 3.4.0

### Minor Changes

- b8f5e30: update packages

### Patch Changes

- Updated dependencies [b8f5e30]
  - effect-app@3.9.0

## 3.3.1

### Patch Changes

- ec28c99: die on check error instead.

## 3.3.0

### Minor Changes

- 3ebbece: add ability to skip router based on some condition

## 3.2.3

### Patch Changes

- Updated dependencies [493fbb8]
  - effect-app@3.8.1

## 3.2.3-next.0

### Patch Changes

- Updated dependencies
  - effect-app@3.8.1-next.0

## 3.2.2

### Patch Changes

- Updated dependencies [3cb4c4a]
  - effect-app@3.8.0

## 3.2.1

### Patch Changes

- Updated dependencies [4da7f79]
  - effect-app@3.7.1

## 3.2.0

### Minor Changes

- 6d8c512: update packages

### Patch Changes

- Updated dependencies [6d8c512]
  - effect-app@3.7.0

## 3.1.1

### Patch Changes

- Updated dependencies [d38a50a]
  - effect-app@3.6.1

## 3.1.0

### Minor Changes

- 3d49d81: update packages

### Patch Changes

- Updated dependencies [3d49d81]
  - effect-app@3.6.0

## 3.0.32

### Patch Changes

- Updated dependencies [68e91c9]
  - effect-app@3.5.0

## 3.0.31

### Patch Changes

- Updated dependencies [923f0d8]
  - effect-app@3.4.0

## 3.0.30

### Patch Changes

- 5f4a178: fix provide devmode

## 3.0.29

### Patch Changes

- 4000c95: track const action name
- Updated dependencies [4000c95]
  - effect-app@3.3.7

## 3.0.28

### Patch Changes

- 8096576: new eslint shared config package
- Updated dependencies [8096576]
  - effect-app@3.3.6

## 3.0.27

### Patch Changes

- Updated dependencies [47e83ca]
  - effect-app@3.3.5

## 3.0.26

### Patch Changes

- Updated dependencies [f9aee77]
  - effect-app@3.3.4

## 3.0.25

### Patch Changes

- f6a3328: export base eslint files so that we import them in projects
- Updated dependencies [f6a3328]
  - effect-app@3.3.3

## 3.0.24

### Patch Changes

- f5da9d0: update packages
- Updated dependencies [f5da9d0]
  - effect-app@3.3.2

## 3.0.23

### Patch Changes

- Updated dependencies [d670d5a]
  - effect-app@3.3.1

## 3.0.22

### Patch Changes

- Updated dependencies [d50dfe6]
  - effect-app@3.3.0

## 3.0.21

### Patch Changes

- 269202c: fix jwt issue

## 3.0.20

### Patch Changes

- 8cb893c: dprint rules the world
- Updated dependencies [8cb893c]
  - effect-app@3.2.4

## 3.0.19

### Patch Changes

- f101ef0: upgrade ea
- Updated dependencies [f101ef0]
  - effect-app@3.2.3

## 3.0.18

### Patch Changes

- 33f100d: finalize new cli
- Updated dependencies [33f100d]
  - effect-app@3.2.2

## 3.0.17

### Patch Changes

- c12a49b: effect app cli to effect cli
- Updated dependencies [c12a49b]
  - effect-app@3.2.1

## 3.0.16

### Patch Changes

- Updated dependencies [bd12e89]
  - effect-app@3.2.0

## 3.0.15

### Patch Changes

- Updated dependencies [1e4de39]
- Updated dependencies [41352d8]
  - effect-app@3.1.0

## 3.0.14

### Patch Changes

- Updated dependencies [ce91007]
  - effect-app@3.0.10

## 3.0.13

### Patch Changes

- ea6380f: cleanup RpcContextMap
- Updated dependencies [ea6380f]
  - effect-app@3.0.9

## 3.0.12

### Patch Changes

- sync

## 3.0.11

### Patch Changes

- 3543bfb: cleanup dev-mode
- Updated dependencies [3543bfb]
  - effect-app@3.0.8

## 3.0.10

### Patch Changes

- 5d6a589: fix

## 3.0.9

### Patch Changes

- d42afe6: cleanup
- Updated dependencies [d42afe6]
  - effect-app@3.0.7

## 3.0.8

### Patch Changes

- 868eab6: cleanup
- Updated dependencies [868eab6]
  - effect-app@3.0.6

## 3.0.7

### Patch Changes

- 182ca78: improve: MiddlewareMaker is a Tag with Self so we can extend it from class.
- Updated dependencies [182ca78]
  - effect-app@3.0.5

## 3.0.6

### Patch Changes

- bc68d9f: feat: introduce Layer.make as alternative to Context.ProvideService
- Updated dependencies [bc68d9f]
  - effect-app@3.0.4

## 3.0.5

### Patch Changes

- c31423a: cleanup rpc
- 715dd12: fix: missing span for useUnsafeMutation
- Updated dependencies [c31423a]
  - effect-app@3.0.3

## 3.0.4

### Patch Changes

- 0d114ad: cleanup

## 3.0.3

### Patch Changes

- 88bb989: align dynamic/global middleware with V4
- Updated dependencies [88bb989]
  - effect-app@3.0.2

## 3.0.2

### Patch Changes

- 64745d0: just layers

## 3.0.1

### Patch Changes

- 74c28d1: move common rpc out of infra
- Updated dependencies [74c28d1]
  - effect-app@3.0.1

## 3.0.0

### Major Changes

- 3e4c45d: feat: Add new @effect/rpc Dynamic and Global Middleware, based on effect-app Router

### Patch Changes

- Updated dependencies [3e4c45d]
  - effect-app@3.0.0

## 2.94.0

### Minor Changes

- db2b575: switch to new HttpLayerRouter

### Patch Changes

- Updated dependencies [db2b575]
  - effect-app@2.56.0

## 2.93.0

### Minor Changes

- 37eb29a: improve ServiceBus api

### Patch Changes

- Updated dependencies [37eb29a]
  - effect-app@2.55.0

## 2.92.3

### Patch Changes

- 8653771: add more useful logging

## 2.92.2

### Patch Changes

- 74dd551: fix Request span name

## 2.92.1

### Patch Changes

- Updated dependencies [dd30471]
  - effect-app@2.54.3

## 2.92.0

### Minor Changes

- f88f046: sentry 10

## 2.91.3

### Patch Changes

- 79ffd88: updates
- Updated dependencies [79ffd88]
  - effect-app@2.54.2

## 2.91.2

### Patch Changes

- 60ed182: one way

## 2.91.1

### Patch Changes

- 920840a: try to reduce union complexity

## 2.91.0

### Minor Changes

- a660b08: cleanup legacy. move interruption/retryability to middleware

## 2.90.1

### Patch Changes

- Updated dependencies [9f90266]
  - effect-app@2.54.1

## 2.90.0

### Minor Changes

- 0f2b2cf: update packages

### Patch Changes

- Updated dependencies [0f2b2cf]
  - effect-app@2.54.0

## 2.89.3

### Patch Changes

- Updated dependencies [fa2c8d0]
  - effect-app@2.53.1

## 2.89.2

### Patch Changes

- d2776fb: fix dumb layer issues

## 2.89.1

### Patch Changes

- 85c5d7b: you should always be able to control middleware order, even if everything required has been provided

## 2.89.0

### Minor Changes

- 5c51597: refactor Middleware to run as RPC middleware

### Patch Changes

- Updated dependencies [5c51597]
  - effect-app@2.53.0

## 2.88.0

### Minor Changes

- bda3435: add sideways elimination when building middlewares

### Patch Changes

- 244f84d: various improvements, documentation
- Updated dependencies [244f84d]
  - effect-app@2.52.1

## 2.87.2

### Patch Changes

- 6d43e93: fix Router empty dependencies support

## 2.87.1

### Patch Changes

- remove debug

## 2.87.0

### Minor Changes

- 99cf15f: unify middleware api

### Patch Changes

- Updated dependencies [99cf15f]
  - effect-app@2.52.0

## 2.86.0

### Minor Changes

- f30dfe3: support middleware `requires` and simplified api

## 2.85.0

### Minor Changes

- 00bf1b7: allow multiple dynamic middleware at once

## 2.84.0

### Minor Changes

- d4e66ee: drop make requirement

## 2.83.1

### Patch Changes

- Updated dependencies [54dd59a]
  - effect-app@2.51.0

## 2.83.0

### Minor Changes

- use NERA instead of fake ContextRepr

## 2.82.0

### Minor Changes

- c375351: fix: dependsOn for dynamicMiddleware.
- 6e20474: feat: add provides: Context support

## 2.81.1

### Patch Changes

- a33dd24: cleanupy

## 2.81.0

### Minor Changes

- e9ce960: improve: make dynamic middleware with the same RpcMiddleware.tag api.
  added experimental `makeNewMiddleware` with fluent api.
  remove HttpServerRequest requirement from checkJWTI

## 2.80.0

### Minor Changes

- 8cc79f2: remove http details from rpc api

## 2.79.0

### Minor Changes

- f4b6d3d: improve: Align our Middleware with RPC Middleware. combine genericMiddleware with contextProvider.

## 2.78.8

### Patch Changes

- 0e0f558: support for generators in context providers

## 2.78.7

### Patch Changes

- minor api improvements

## 2.78.6

### Patch Changes

- 8c62716: make contextProvider optional

## 2.78.5

### Patch Changes

- fix type

## 2.78.4

### Patch Changes

- fix typesafety

## 2.78.3

### Patch Changes

- cab6fad: fix dependencies

## 2.78.2

### Patch Changes

- Updated dependencies [0d33085]
  - effect-app@2.50.2

## 2.78.1

### Patch Changes

- build fix
- Updated dependencies
  - effect-app@2.50.1

## 2.78.0

### Minor Changes

- 40e4383: rely on rpc http protocol injecting http headers.

## 2.77.0

### Minor Changes

- 0a82e7f: update packages
- 214afcc: align middleware more with rpc middleware

### Patch Changes

- Updated dependencies [0a82e7f]
  - effect-app@2.50.0

## 2.76.0

### Minor Changes

- d3a7a32: cleanup middleware

## 2.75.0

### Minor Changes

- 6490adf: add "generic middleware"
- 0fc2abc: extract ConfigureInterruptibilityMiddleware

### Patch Changes

- make execute/dependencies optional

## 2.74.0

### Minor Changes

- a36ceed: feat: composable dynamic middleware

### Patch Changes

- Updated dependencies [a36ceed]
  - effect-app@2.49.0

## 2.73.4

### Patch Changes

- 6996ba3: fix MergedContextProvider

## 2.73.3

### Patch Changes

- 981c4ed: set proper upperbounds for contexts, add MergedContextProvider, remove MiddlewareR from makeMiddleware

## 2.73.2

### Patch Changes

- fup

## 2.73.1

### Patch Changes

- 4c93aae: fix: ContextProvider R

## 2.73.0

### Minor Changes

- f260706: simplify middleware
- 063b79f: further simplify ContextProvider
- 063b79f: improve ContextProvider

## 2.72.0

### Minor Changes

- 96c51df: replace execute with executeContextual

### Patch Changes

- 96c51df: add support for error

## 2.71.0

### Minor Changes

- 8bb246b: cleanup and document router/middleware

### Patch Changes

- 8bb246b: better middlewares creation
- Updated dependencies [8bb246b]
  - effect-app@2.48.0

## 2.70.2

### Patch Changes

- fup
- Updated dependencies
  - effect-app@2.47.2

## 2.70.1

### Patch Changes

- Updated dependencies
  - effect-app@2.47.1

## 2.70.0

### Minor Changes

- d29cb1b: refactor: drop optional identifier for Schema classes.

### Patch Changes

- 4ae597d: update packages
- Updated dependencies [d29cb1b]
  - effect-app@2.47.0

## 2.69.1

### Patch Changes

- b095bb5: tscp
- Updated dependencies [b095bb5]
  - effect-app@2.46.1

## 2.69.0

### Minor Changes

- ba4ad65: update packages; drop ServiceStrict in favour of language-service

### Patch Changes

- Updated dependencies [ba4ad65]
  - effect-app@2.46.0

## 2.68.1

### Patch Changes

- c53fb64: add contextMaker

## 2.68.0

### Minor Changes

- 940f9a0: flat ContextMaker again

## 2.67.2

### Patch Changes

- f5724bf: support scope

## 2.67.1

### Patch Changes

- 6e8123a: fup

## 2.67.0

### Minor Changes

- e65a694: improve ContextMaker

## 2.66.0

### Minor Changes

- 2c217ce: update packages

### Patch Changes

- Updated dependencies [2c217ce]
  - effect-app@2.45.0

## 2.65.0

### Minor Changes

- 55da9e7: improve: Router supports contextProvider through middleware, replacing flawed requestLayers

### Patch Changes

- Updated dependencies [55da9e7]
  - effect-app@2.44.0

## 2.64.6

### Patch Changes

- 0e0c962: router: fix missing R retrieval in generators

## 2.64.5

### Patch Changes

- b771967: update packages
- Updated dependencies [b771967]
  - effect-app@2.43.3

## 2.64.4

### Patch Changes

- Updated dependencies [aec6960]
  - effect-app@2.43.2

## 2.64.3

### Patch Changes

- Updated dependencies [a2e1e1e]
  - effect-app@2.43.1

## 2.64.2

### Patch Changes

- 492915e: add more overloads for whereSome and whereEvery (DX)

## 2.64.1

### Patch Changes

- 95e6e0f: cleanup

## 2.64.0

### Minor Changes

- feat: better every some queries: remove the need of flow wrapper

## 2.63.0

### Minor Changes

- e8bb979: feat: every/some dsl

## 2.62.0

### Minor Changes

- feat: support "every" semantic in the relationship query instead of only "some"

## 2.61.8

### Patch Changes

- fix: proper dotted access path conversion

## 2.61.7

### Patch Changes

- fix

## 2.61.6

### Patch Changes

- d56da4e: fix

## 2.61.5

### Patch Changes

- 17a78df: fix non relation

## 2.61.4

### Patch Changes

- 50b470c: optimise

## 2.61.3

### Patch Changes

- 136e178: fix distinct for join

## 2.61.2

### Patch Changes

- 43dbb4d: support nested in memory

## 2.61.1

### Patch Changes

- 18ebe56: fix rel

## 2.61.0

### Minor Changes

- 71a6ba8: feat: add proper relationship query grouping

## 2.60.1

### Patch Changes

- fix: don't array select non selectable types

## 2.60.0

### Minor Changes

- a085319: feat: support first-level array field selection

### Patch Changes

- eea664d: fix: support for reserved keywords in cosmos queries.

## 2.59.1

### Patch Changes

- 1c86c6a: remove obsolete :error workaround

## 2.59.0

### Minor Changes

- d88598d: feat: add `queryRaw` support for experimentation

## 2.58.0

### Minor Changes

- eac9c67: update packages

### Patch Changes

- Updated dependencies [eac9c67]
  - effect-app@2.43.0

## 2.57.8

### Patch Changes

- log error

## 2.57.7

### Patch Changes

- 9b3717d: fix stream end on error

## 2.57.6

### Patch Changes

- cfe1601: fix: eventstream termination

## 2.57.5

### Patch Changes

- e02a908: bun workaround

## 2.57.4

### Patch Changes

- 7d7a286: peer

## 2.57.3

### Patch Changes

- 50bd7c1: peer

## 2.57.2

### Patch Changes

- 49d93a5: update packages
- Updated dependencies [49d93a5]
  - effect-app@2.42.1

## 2.57.1

### Patch Changes

- 18c15ef: chore: change queue incoming message log level to debug

## 2.57.0

### Minor Changes

- ba96171: improve Cosmos errors

### Patch Changes

- Updated dependencies [ba96171]
  - effect-app@2.42.0

## 2.56.3

### Patch Changes

- db3dafc: improve: SSE logs

## 2.56.2

### Patch Changes

- 90670bb: fix bigint serialisation error

## 2.56.1

### Patch Changes

- cd0f564: improve: add connection id logging for SSE

## 2.56.0

### Minor Changes

- b1d4af4: housekeeping: update packages

### Patch Changes

- Updated dependencies [b1d4af4]
  - effect-app@2.41.0

## 2.55.2

### Patch Changes

- fix: raw

## 2.55.1

### Patch Changes

- 25daee6: fix bs

## 2.55.0

### Minor Changes

- ad8c310: feat: enable plain generator functions for Router effect and handlers

## 2.54.5

### Patch Changes

- ff31fcc: improve ServiceBus span/log

## 2.54.4

### Patch Changes

- a5ad0b5: improve ServiceBus span/log

## 2.54.3

### Patch Changes

- de7a5ce: add some servicebus spans

## 2.54.2

### Patch Changes

- 0230385: improve: rpc spans

  - fewer duplicate spans
  - improve name

- Updated dependencies [0230385]
  - effect-app@2.40.1

## 2.54.1

### Patch Changes

- 4fd0b08: fix: error processing queue messages should return message to the queue

## 2.54.0

### Minor Changes

- 8cb33d5: update packages

### Patch Changes

- Updated dependencies [8cb33d5]
  - effect-app@2.40.0

## 2.53.12

### Patch Changes

- 52c5fb4: improve queue span handling

## 2.53.11

### Patch Changes

- 955a38b: fix dx

## 2.53.10

### Patch Changes

- fd8446e: recursively apply nonnullable for nested refinements

## 2.53.9

### Patch Changes

- d8014f5: support undefined in queries refinement for pointed values

## 2.53.8

### Patch Changes

- 5cbf67c: fix in query refinement
- 5cbf67c: support in refinements with literals

## 2.53.7

### Patch Changes

- 6a001a4: support in refinements with literals

## 2.53.6

### Patch Changes

- 57717ce: support in refinements with literals

## 2.53.5

### Patch Changes

- ce235cb: fix: ParseError should Die

## 2.53.4

### Patch Changes

- d3b05cb: update packages
- 1e1f32b: housekeeping: update packages
- Updated dependencies [d3b05cb]
- Updated dependencies [4627c7b]
- Updated dependencies [1e1f32b]
  - effect-app@2.39.1

## 2.53.3

### Patch Changes

- Updated dependencies [bdc9d5c]
  - effect-app@2.39.0

## 2.53.2

### Patch Changes

- 8b7fdbe: update packages
- fd226c3: improve email spans
- Updated dependencies [8b7fdbe]
  - effect-app@2.38.5

## 2.53.1

### Patch Changes

- Updated dependencies
  - effect-app@2.38.4

## 2.53.0

### Minor Changes

- ff09d8e: change: use custom Router for Rpc.

## 2.52.4

### Patch Changes

- update packages
- Updated dependencies
  - effect-app@2.38.3

## 2.52.3

### Patch Changes

- 0fcab38: update packages
- 461c43d: remove builtin rpc prefix
- Updated dependencies [c0ed28a]
- Updated dependencies [0fcab38]
  - effect-app@2.38.2

## 2.52.2

### Patch Changes

- Updated dependencies [cd15a8e]
  - effect-app@2.38.1

## 2.52.1

### Patch Changes

- Updated dependencies [81479bf]
  - effect-app@2.38.0

## 2.52.0

### Minor Changes

- e4e89a2: add support for nested refinements in queries

## 2.51.0

### Minor Changes

- 7b6ca2f: make StoreMakerLayer effectfuly

### Patch Changes

- 7bedb13: updates
- da663bc: improve repo def
- Updated dependencies [7bedb13]
  - effect-app@2.37.1

## 2.50.0

### Minor Changes

- 14ea804: housekeeping: update packages

### Patch Changes

- Updated dependencies [14ea804]
  - effect-app@2.37.0

## 2.49.1

### Patch Changes

- c03d1ce: exclusiveness support for primitives live count, one, etc.

## 2.49.0

### Minor Changes

- c30b89b: add exclusive queries

### Patch Changes

- 4c8dfb4: update packages
- Updated dependencies [4c8dfb4]
  - effect-app@2.36.1

## 2.48.0

### Minor Changes

- f76ff02: update packages

## 2.47.0

### Minor Changes

- e25091f: add support for list.length in queries

## 2.46.0

### Minor Changes

- e42d5fb: update to effect 3.14 with native rpc2

### Patch Changes

- Updated dependencies [e42d5fb]
  - effect-app@2.36.0

## 2.45.3

### Patch Changes

- 4f67f34: improve: do not attach requestfiberset to the root span of the current fiber.

## 2.45.2

### Patch Changes

- 5269eda: fix missing locale and storeId services

## 2.45.1

### Patch Changes

- Updated dependencies [f30b57e]
- Updated dependencies [f38e31f]
  - effect-app@2.35.0

## 2.45.0

### Minor Changes

- 64d3a54: refactor: replace custom FiberRefs with Context.Reference in preparation of Effect v4

### Patch Changes

- 771ac45: update packages
- Updated dependencies [771ac45]
- Updated dependencies [64d3a54]
  - effect-app@2.34.0

## 2.44.2

### Patch Changes

- 36996ed: housekeeping: update packages
- Updated dependencies [36996ed]
  - effect-app@2.33.1

## 2.44.1

### Patch Changes

- eed6358: more local imports

## 2.44.0

### Minor Changes

- 1e88a86: improve error handled marking

### Patch Changes

- Updated dependencies [1e88a86]
  - effect-app@2.33.0

## 2.43.6

### Patch Changes

- 63e966a: update packages
- Updated dependencies [63e966a]
  - effect-app@2.32.3

## 2.43.5

### Patch Changes

- Updated dependencies [96158a1]
  - effect-app@2.32.2

## 2.43.4

### Patch Changes

- Updated dependencies [a42d5a6]
  - effect-app@2.32.1

## 2.43.3

### Patch Changes

- Updated dependencies [bca03c7]
  - effect-app@2.32.0

## 2.43.2

### Patch Changes

- Updated dependencies [24417c7]
  - effect-app@2.31.1

## 2.43.1

### Patch Changes

- Updated dependencies [9ebae95]
  - effect-app@2.31.0

## 2.43.0

### Minor Changes

- 10a8adf: improve: lock rpc responses to 418/422/200, report otherwise as response error! helping with bad proxies in between.
- 8be2984: housekeeping: update packages

### Patch Changes

- Updated dependencies [10a8adf]
- Updated dependencies [8be2984]
  - effect-app@2.30.0

## 2.42.0

### Minor Changes

- 7a4d393: report errors anyway to Sentry but with lower severity. add log namespace annotations.

### Patch Changes

- Updated dependencies [7a4d393]
  - effect-app@2.29.0

## 2.41.0

### Minor Changes

- 32730a4: improve error reporting

### Patch Changes

- Updated dependencies [32730a4]
  - effect-app@2.28.0

## 2.40.1

### Patch Changes

- 19ebea5: bs

## 2.40.0

### Minor Changes

- bs

## 2.39.0

### Minor Changes

- a661857: who catches the error catcher?

## 2.38.0

### Minor Changes

- 9b2e385: update packages

### Patch Changes

- Updated dependencies [9b2e385]
  - effect-app@2.27.0

## 2.37.3

### Patch Changes

- Updated dependencies [02c4141]
  - effect-app@2.26.3

## 2.37.2

### Patch Changes

- Updated dependencies [411c3d5]
  - effect-app@2.26.2

## 2.37.1

### Patch Changes

- Updated dependencies [709c9cc]
  - effect-app@2.26.1

## 2.37.0

### Minor Changes

- 2d0ad81: update packages

### Patch Changes

- Updated dependencies [2d0ad81]
  - effect-app@2.26.0

## 2.36.0

### Minor Changes

- f597755: feat: remove void check and force void conversion at runtime.
- 31642f7: drop deprecated router.legacy

### Patch Changes

- Updated dependencies [f597755]
  - effect-app@2.25.0

## 2.35.4

### Patch Changes

- 9d11dfb: housekeeping: update packages
- Updated dependencies [9d11dfb]
  - effect-app@2.24.3

## 2.35.3

### Patch Changes

- 28c81ff: fix: don't break on empty routes

## 2.35.2

### Patch Changes

- Updated dependencies [42e6776]
  - effect-app@2.24.2

## 2.35.1

### Patch Changes

- ab9d1ea: housekeeping: update packages
- Updated dependencies [469f28d]
- Updated dependencies [ab9d1ea]
  - effect-app@2.24.1

## 2.35.0

### Minor Changes

- 3fa0eda: fix: stream error, change to nostream

### Patch Changes

- Updated dependencies [3fa0eda]
  - effect-app@2.24.0

## 2.34.2

### Patch Changes

- Updated dependencies [1c3af52]
  - effect-app@2.23.2

## 2.34.1

### Patch Changes

- Updated dependencies [93e88c2]
  - effect-app@2.23.1

## 2.34.0

### Minor Changes

- c8ebfb4: update packages

### Patch Changes

- Updated dependencies [c8ebfb4]
  - effect-app@2.23.0

## 2.33.0

### Minor Changes

- 67023f8: kill \_cjs

### Patch Changes

- Updated dependencies [67023f8]
  - effect-app@2.22.0

## 2.32.2

### Patch Changes

- Updated dependencies [b1396c9]
  - effect-app@2.21.0

## 2.32.1

### Patch Changes

- 9f504c6: update packages
- Updated dependencies [9f504c6]
- Updated dependencies [3388736]
  - effect-app@2.20.0

## 2.32.0

### Minor Changes

- f727eab: fix: Wrap Error in Emailer

### Patch Changes

- 47eb94e: cleanup legacy annotations
- Updated dependencies [47eb94e]
  - effect-app@2.19.5

## 2.31.2

### Patch Changes

- Updated dependencies
  - effect-app@2.19.4

## 2.31.1

### Patch Changes

- 750b46a: update packages
- e599644: fix: repeat SSE keep-alive
- Updated dependencies [750b46a]
  - effect-app@2.19.3

## 2.31.0

### Minor Changes

- 2b39183: improve: Tighten Sendgrid types and enable isMultiple by default

### Patch Changes

- 1bfc3d8: update packages
- Updated dependencies [1bfc3d8]
  - effect-app@2.19.2

## 2.30.4

### Patch Changes

- fix: only listen for post routes.

## 2.30.3

### Patch Changes

- d846db3: fix query proper

## 2.30.2

### Patch Changes

- 671a2a0: fix ARRAY_CONTAINS

## 2.30.1

### Patch Changes

- 5ef6481: update packages
- Updated dependencies [5ef6481]
  - effect-app@2.19.1

## 2.30.0

### Minor Changes

- 29a1a65: update packages

### Patch Changes

- Updated dependencies [29a1a65]
  - effect-app@2.19.0

## 2.29.1

### Patch Changes

- Updated dependencies [fe7783b]
  - effect-app@2.18.0

## 2.29.0

### Minor Changes

- d84aef7: update packages

### Patch Changes

- Updated dependencies [47a543b]
- Updated dependencies [d84aef7]
  - effect-app@2.17.0

## 2.28.0

### Minor Changes

- cc2c43e: update packages

### Patch Changes

- Updated dependencies [cc2c43e]
  - effect-app@2.16.0

## 2.27.2

### Patch Changes

- Updated dependencies
  - effect-app@2.15.0

## 2.27.1

### Patch Changes

- Updated dependencies [a30da33]
- Updated dependencies [9301abb]
  - effect-app@2.14.0

## 2.27.0

### Minor Changes

- 5d3278c: make routing7 the default

### Patch Changes

- 125e2ea: update packages
- Updated dependencies [125e2ea]
  - effect-app@2.13.3

## 2.26.1

### Patch Changes

- 9c58471: fix bs

## 2.26.0

### Minor Changes

- 8868118: restore retry and interruptibility

### Patch Changes

- Updated dependencies [54f700f]
  - effect-app@2.13.2

## 2.25.0

### Minor Changes

- 499b242: improve makeSSE api

## 2.24.2

### Patch Changes

- 0fcef42: fix literals

## 2.24.1

### Patch Changes

- 8b2dca4: but why

## 2.24.0

### Minor Changes

- 5767ba8: add support for "raw" in route handlers

## 2.23.2

### Patch Changes

- edd7572: fix, improve

## 2.23.1

### Patch Changes

- 0feb32c: update packages
- Updated dependencies [0feb32c]
  - effect-app@2.13.1

## 2.23.0

### Minor Changes

- 1f6ae44: improve void catch

## 2.22.4

### Patch Changes

- 0f7e3e4: fix refinement

## 2.22.3

### Patch Changes

- Updated dependencies [82363f6]
  - effect-app@2.12.0

## 2.22.2

### Patch Changes

- 6e894eb: fix type

## 2.22.1

### Patch Changes

- fe019f1: fix context

## 2.22.0

### Minor Changes

- 8d9977f: feat: routing7

## 2.21.5

### Patch Changes

- 9453ae0: fix missing

## 2.21.4

### Patch Changes

- 175cfb5: improve display when route missing

## 2.21.3

### Patch Changes

- 229c75e: fix filter

## 2.21.2

### Patch Changes

- fix HandleVoid

## 2.21.1

### Patch Changes

- c971d73: update packages
- f86ebc5: fix E/R
- Updated dependencies [c971d73]
  - effect-app@2.11.1

## 2.21.0

### Minor Changes

- 67f43cc: feat: add routing6

## 2.20.1

### Patch Changes

- 8a7c30d: fix

## 2.20.0

### Minor Changes

- feat: add experimental fluent router support

## 2.19.2

### Patch Changes

- 4941599: fix: don't silence interrupts when not only interrupted

## 2.19.1

### Patch Changes

- 4a52411: add overrides for repo

## 2.19.0

### Minor Changes

- update

### Patch Changes

- Updated dependencies
  - effect-app@2.11.0

## 2.18.0

### Minor Changes

- 8aec22b: make routing5 the default
- f19762b: update packages

### Patch Changes

- Updated dependencies [f19762b]
  - effect-app@2.10.0

## 2.17.0

### Minor Changes

- 01f531e: add routing5

## 2.16.8

### Patch Changes

- 457bb07: improve overload

## 2.16.7

### Patch Changes

- 3607853: more refinements for queries

## 2.16.6

### Patch Changes

- 882702c: fix type

## 2.16.5

### Patch Changes

- 07cebf6: fix types

## 2.16.4

### Patch Changes

- 2d31b4b: fix type

## 2.16.3

### Patch Changes

- be3845d: fix type

## 2.16.2

### Patch Changes

- 673850c: fix routing

## 2.16.1

### Patch Changes

- 4678c24: fix bs

## 2.16.0

### Minor Changes

- 565d678: improve: strict dependencies for routing and services.

### Patch Changes

- Updated dependencies [565d678]
  - effect-app@2.9.0

## 2.15.4

### Patch Changes

- Updated dependencies [c2fa0ed]
  - effect-app@2.8.2

## 2.15.3

### Patch Changes

- Updated dependencies [1e83e5c]
  - effect-app@2.8.1

## 2.15.2

### Patch Changes

- 412cb3d: update packages
- Updated dependencies [ba1c7fc]
- Updated dependencies [412cb3d]
  - effect-app@2.8.0

## 2.15.1

### Patch Changes

- a7ed628: refactoring

## 2.15.0

### Minor Changes

- 707d135: rename routing / legacy
- 590e5bf: update packages

### Patch Changes

- Updated dependencies [590e5bf]
  - effect-app@2.7.0

## 2.14.0

### Minor Changes

- d4ab73f: update packages

### Patch Changes

- Updated dependencies [d4ab73f]
  - effect-app@2.6.0

## 2.13.2

### Patch Changes

- 19ea035: update packages
- Updated dependencies [19ea035]
  - effect-app@2.5.2

## 2.13.1

### Patch Changes

- 724a1a8: error bs
- Updated dependencies [724a1a8]
  - effect-app@2.5.1

## 2.13.0

### Minor Changes

- e95cab7: improve: also treat cosmos 409 error as OptimisticConcurrencyException

### Patch Changes

- Updated dependencies [e95cab7]
  - effect-app@2.5.0

## 2.12.1

### Patch Changes

- 90aa31c: fix: typo

## 2.12.0

### Minor Changes

- 23c8ca5: pushed idKey mapping down to the driver instead of the repo

## 2.11.0

### Minor Changes

- 90244e1: chore: remove legacy RepositoryBase and move others internally.

## 2.10.0

### Minor Changes

- d5623a6: update packages
- 1720c6c: replace Secret with Redacted

### Patch Changes

- Updated dependencies [d5623a6]
  - effect-app@2.4.0

## 2.9.5

### Patch Changes

- f230cd4: doc: add documentation to makeRepo

## 2.9.4

### Patch Changes

- 006a397: fix id issue

## 2.9.3

### Patch Changes

- c1c7e01: clean

## 2.9.2

### Patch Changes

- experiment

## 2.9.1

### Patch Changes

- 48aac87: switch to hashing the json

## 2.9.0

### Minor Changes

- 9ef18f6: adapt Prelude workaround

### Patch Changes

- 9ef18f6: adapt Prelude workaround
- Updated dependencies [9ef18f6]
- Updated dependencies [9ef18f6]
  - effect-app@2.3.0

## 2.8.2

### Patch Changes

- b95cdf6: get rid of wrapping flow

## 2.8.1

### Patch Changes

- f68dbd2: update packages
- Updated dependencies [f68dbd2]
  - effect-app@2.2.1

## 2.8.0

### Minor Changes

- 02c3f55: refactor: restructure infra
- c56c6ca: properly propagate R

### Patch Changes

- 0dfffcc: fix hidden error
- Updated dependencies [02c3f55]
  - effect-app@2.2.0

## 2.7.1

### Patch Changes

- 2905c02: fix hidden error

## 2.7.0

### Minor Changes

- feat: add support for refining types through queries

## 2.6.1

### Patch Changes

- aba6aab: restore legacy functionality for now

## 2.6.0

### Minor Changes

- 7b2cc36: support schemaContext for repository creation

## 2.5.2

### Patch Changes

- Updated dependencies
  - effect-app@2.1.1

## 2.5.1

### Patch Changes

- Updated dependencies [a34ba2a]
  - effect-app@2.1.0

## 2.5.0

### Minor Changes

- 0c52792: change: require the context of Schema to be eliminated beforehand, or trickle down

## 2.4.1

### Patch Changes

- fix missing ext

## 2.4.0

### Minor Changes

- 759b1cd: drop repo legacy

## 2.3.5

### Patch Changes

- c6ea36f: simpler

## 2.3.4

### Patch Changes

- c379c87: prepare Model module

## 2.3.3

### Patch Changes

- 25b154d: fix circular
- Updated dependencies [25b154d]
  - effect-app@2.0.2

## 2.3.2

### Patch Changes

- fix

## 2.3.1

### Patch Changes

- 77a27ec: simpler middleware

## 2.3.0

### Minor Changes

- d907123: add middleware dependencies []

## 2.2.0

### Minor Changes

- c0fd2c2: rename routing3 to routing
- 2e24efe: make middleware execute a constructor

## 2.1.2

### Patch Changes

- a66651b: fix missing overall context

## 2.1.1

### Patch Changes

- 9c81959: export config

## 2.1.0

### Minor Changes

- 964b0d2: refactor: merge adapters into infra

## 2.0.2

### Patch Changes

- c2d2d9a: fix: make sure the span in RequestContext is filtered for serialization

## 2.0.1

### Patch Changes

- Updated dependencies [39e4f3d]
  - effect-app@2.0.1
  - @effect-app/infra-adapters@2.0.1

## 2.0.0

### Major Changes

- 13abe12: refactor: merge core into prelude

### Patch Changes

- Updated dependencies [13abe12]
  - @effect-app/infra-adapters@2.0.0
  - effect-app@2.0.0

## 1.49.0

### Minor Changes

- d0471b1: refactor: merge @effect-app/schema into core

### Patch Changes

- Updated dependencies [d0471b1]
  - @effect-app/infra-adapters@1.23.0
  - effect-app@1.32.0
  - @effect-app/core@1.19.0

## 1.48.0

### Minor Changes

- 3872061: migrate to effect/Schema

### Patch Changes

- Updated dependencies [3872061]
  - @effect-app/infra-adapters@1.22.0
  - effect-app@1.31.0
  - @effect-app/schema@1.20.0
  - @effect-app/core@1.18.0

## 1.47.3

### Patch Changes

- faea871: improve repo identifiers

## 1.47.2

### Patch Changes

- 557e38d: fix: makeInitial context

## 1.47.1

### Patch Changes

- fix Operations Cleanup

## 1.47.0

### Minor Changes

- f193f39: refactor: remove ContextMapContainer

## 1.46.3

### Patch Changes

- 5646c57: fix

## 1.46.2

### Patch Changes

- cleanup

## 1.46.1

### Patch Changes

- 6e3d31b: fix

## 1.46.0

### Minor Changes

- b49cd25: refactor: remove RequestContextContainer

### Patch Changes

- Updated dependencies [b49cd25]
  - @effect-app/infra-adapters@1.21.0

## 1.45.1

### Patch Changes

- fix

## 1.45.0

### Minor Changes

- 1717216: feat: add support for custom T id key

## 1.44.6

### Patch Changes

- m

## 1.44.5

### Patch Changes

- fix bs

## 1.44.4

### Patch Changes

- fix

## 1.44.3

### Patch Changes

- enable to extend

## 1.44.2

### Patch Changes

- 3834195: add DefaultWithoutDependencies

## 1.44.1

### Patch Changes

- 60b0352: fix

## 1.44.0

### Minor Changes

- 274e188: simpler Repository

### Patch Changes

- ff78ff4: cleanup

## 1.43.6

### Patch Changes

- Updated dependencies [e836dcc]
  - effect-app@1.30.5
  - @effect-app/infra-adapters@1.20.6

## 1.43.5

### Patch Changes

- 0eac9da: improve: Operation error handling
- Updated dependencies [0eac9da]
  - effect-app@1.30.4
  - @effect-app/infra-adapters@1.20.5

## 1.43.4

### Patch Changes

- 4a814f5: improve error report
- Updated dependencies [4a814f5]
  - @effect-app/infra-adapters@1.20.4
  - effect-app@1.30.3

## 1.43.3

### Patch Changes

- cda1477: update packages
- Updated dependencies [cda1477]
  - @effect-app/infra-adapters@1.20.3
  - effect-app@1.30.2
  - @effect-app/schema@1.19.1
  - @effect-app/core@1.17.1

## 1.43.2

### Patch Changes

- Updated dependencies
  - effect-app@1.30.1
  - @effect-app/infra-adapters@1.20.2

## 1.43.1

### Patch Changes

- improve types

## 1.43.0

### Minor Changes

- b8723a2: improve Raw api

## 1.42.1

### Patch Changes

- remove legacy from r3

## 1.42.0

### Minor Changes

- ae059ac: add routing3

## 1.41.6

### Patch Changes

- Updated dependencies [c069b8e]
  - effect-app@1.30.0
  - @effect-app/infra-adapters@1.20.1

## 1.41.5

### Patch Changes

- eae233b: fix select

## 1.41.4

### Patch Changes

- fix accessors

## 1.41.3

### Patch Changes

- fix accessor

## 1.41.2

### Patch Changes

- b2e5391: fixup accessors

## 1.41.1

### Patch Changes

- 2b3bccc: fix up accessors

## 1.41.0

### Minor Changes

- 3d4e45a: cleanup FiberSets

### Patch Changes

- Updated dependencies [3d4e45a]
  - @effect-app/infra-adapters@1.20.0
  - effect-app@1.29.0

## 1.40.0

### Minor Changes

- 6cf87c8: move ops requiring Operations to the service

## 1.39.0

### Minor Changes

- 3d37a85: improve: moduleName as const
- 2629d43: add routing2's effectful route construction

## 1.38.0

### Minor Changes

- update packages

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@1.19.0
  - effect-app@1.28.0
  - @effect-app/schema@1.19.0
  - @effect-app/core@1.17.0

## 1.37.0

### Minor Changes

- 2998f25: feat: add query dsl for includes/notIncludes, and any/all variations

## 1.36.1

### Patch Changes

- b8fcde2: fix in memory etag tracking when projecting

## 1.36.0

### Minor Changes

- 9ddb31b: update packages

### Patch Changes

- Updated dependencies [9ddb31b]
  - @effect-app/infra-adapters@1.18.0
  - effect-app@1.27.0
  - @effect-app/schema@1.18.0
  - @effect-app/core@1.16.0

## 1.35.2

### Patch Changes

- 5b19b4c: add exports

## 1.35.1

### Patch Changes

- 1c6f9dc: fix context of services
- Updated dependencies [6a8ca2f]
  - @effect-app/infra-adapters@1.17.9

## 1.35.0

### Minor Changes

- 0fb8b93: improve: constructor vs request dependencies

## 1.34.0

### Minor Changes

- c63f8d4: Play with Layer based http routes

## 1.33.8

### Patch Changes

- Updated dependencies [0ea3023]
  - effect-app@1.26.8
  - @effect-app/core@1.15.8
  - @effect-app/infra-adapters@1.17.8
  - @effect-app/schema@1.17.8

## 1.33.7

### Patch Changes

- Updated dependencies
  - @effect-app/core@1.15.7
  - @effect-app/infra-adapters@1.17.7
  - effect-app@1.26.7
  - @effect-app/schema@1.17.7

## 1.33.6

### Patch Changes

- Updated dependencies [c57fd1b]
  - @effect-app/core@1.15.6
  - @effect-app/infra-adapters@1.17.6
  - effect-app@1.26.6
  - @effect-app/schema@1.17.6

## 1.33.5

### Patch Changes

- Updated dependencies
  - @effect-app/core@1.15.5
  - @effect-app/infra-adapters@1.17.5
  - effect-app@1.26.5
  - @effect-app/schema@1.17.5

## 1.33.4

### Patch Changes

- Updated dependencies
  - @effect-app/core@1.15.4
  - @effect-app/infra-adapters@1.17.4
  - effect-app@1.26.4
  - @effect-app/schema@1.17.4

## 1.33.3

### Patch Changes

- Updated dependencies
  - @effect-app/core@1.15.3
  - @effect-app/infra-adapters@1.17.3
  - effect-app@1.26.3
  - @effect-app/schema@1.17.3

## 1.33.2

### Patch Changes

- Updated dependencies [56b764d]
  - @effect-app/core@1.15.2
  - @effect-app/infra-adapters@1.17.2
  - effect-app@1.26.2
  - @effect-app/schema@1.17.2

## 1.33.1

### Patch Changes

- Updated dependencies [56df0f3]
  - @effect-app/core@1.15.1
  - @effect-app/infra-adapters@1.17.1
  - effect-app@1.26.1
  - @effect-app/schema@1.17.1

## 1.33.0

### Minor Changes

- 0effd97: update packages

### Patch Changes

- Updated dependencies [0effd97]
  - @effect-app/infra-adapters@1.17.0
  - effect-app@1.26.0
  - @effect-app/schema@1.17.0
  - @effect-app/core@1.15.0

## 1.32.4

### Patch Changes

- Updated dependencies [a2ac359]
  - effect-app@1.25.0
  - @effect-app/core@1.14.0
  - @effect-app/infra-adapters@1.16.2
  - @effect-app/schema@1.16.2

## 1.32.3

### Patch Changes

- 5e10712: revert root queue span

## 1.32.2

### Patch Changes

- bf7d8df: improve: silence sql tracing for drain

## 1.32.1

### Patch Changes

- Updated dependencies [61eb517]
  - @effect-app/core@1.13.1
  - @effect-app/infra-adapters@1.16.1
  - effect-app@1.24.1
  - @effect-app/schema@1.16.1

## 1.32.0

### Minor Changes

- 9c75cf1: Improve RPC Request status, error logging and reporting.

### Patch Changes

- 23132b5: improve Queue drain span

## 1.31.0

### Minor Changes

- b9b64b8: housekeeping: update packages

### Patch Changes

- Updated dependencies [b9b64b8]
  - @effect-app/infra-adapters@1.16.0
  - effect-app@1.24.0
  - @effect-app/schema@1.16.0
  - @effect-app/core@1.13.0

## 1.30.2

### Patch Changes

- 3d0aca0: fix

## 1.30.1

### Patch Changes

- 16bc3b2: fix typo
- Updated dependencies [16bc3b2]
  - effect-app@1.23.1
  - @effect-app/infra-adapters@1.15.5

## 1.30.0

### Minor Changes

- 67a202a: fix location

### Patch Changes

- Updated dependencies [67a202a]
  - effect-app@1.23.0
  - @effect-app/infra-adapters@1.15.4

## 1.29.7

### Patch Changes

- 9a02e95: revert toHttp change

## 1.29.6

### Patch Changes

- 14ab56e: fix custom error types

## 1.29.5

### Patch Changes

- set prefix

## 1.29.4

### Patch Changes

- Updated dependencies
  - effect-app@1.22.1
  - @effect-app/infra-adapters@1.15.3

## 1.29.3

### Patch Changes

- Updated dependencies [c2487d4]
  - effect-app@1.22.0
  - @effect-app/infra-adapters@1.15.2

## 1.29.2

### Patch Changes

- Updated dependencies [66086f3]
  - effect-app@1.21.1
  - @effect-app/infra-adapters@1.15.1

## 1.29.1

### Patch Changes

- dd23d45: add missing JWTError

## 1.29.0

### Minor Changes

- cleanup all legacy router cruft

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@1.15.0
  - effect-app@1.21.0
  - @effect-app/schema@1.15.0

## 1.28.4

### Patch Changes

- ec6f91e: fix failure merge

## 1.28.3

### Patch Changes

- m

## 1.28.2

### Patch Changes

- eb68f79: plain jane json

## 1.28.1

### Patch Changes

- c9a4ad4: fix version

## 1.28.0

### Minor Changes

- 65dcc73: update packages

### Patch Changes

- Updated dependencies [65dcc73]
  - @effect-app/infra-adapters@1.14.0
  - effect-app@1.20.0
  - @effect-app/schema@1.14.0
  - @effect-app/core@1.12.0

## 1.27.3

### Patch Changes

- fm

## 1.27.2

### Patch Changes

- m

## 1.27.1

### Patch Changes

- m

## 1.27.0

### Minor Changes

- f2f034e: more lenient for error handling

## 1.26.3

### Patch Changes

- 0f47696: reintroduce routecontext

## 1.26.2

### Patch Changes

- 942d159: cleanup

## 1.26.1

### Patch Changes

- Updated dependencies
  - effect-app@1.19.1
  - @effect-app/infra-adapters@1.13.1

## 1.26.0

### Minor Changes

- 4d2b804: housekeeping: update packages

### Patch Changes

- Updated dependencies [4d2b804]
  - @effect-app/infra-adapters@1.13.0
  - effect-app@1.19.0
  - @effect-app/schema@1.13.0
  - @effect-app/core@1.11.0

## 1.25.1

### Patch Changes

- Updated dependencies [b670052]
  - effect-app@1.18.0
  - @effect-app/infra-adapters@1.12.2

## 1.25.0

### Minor Changes

- 0fa59b0: feat: add routing2 based on @effect/rpc

## 1.24.2

### Patch Changes

- fix

## 1.24.1

### Patch Changes

- bd2da9c: fix
- Updated dependencies [bd2da9c]
  - @effect-app/infra-adapters@1.12.1

## 1.24.0

### Minor Changes

- bs

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@1.12.0

## 1.23.5

### Patch Changes

- 6ffe991: add optimistic concurrency

## 1.23.4

### Patch Changes

- 447cba4: fix paths
- Updated dependencies [447cba4]
  - effect-app@1.17.5
  - @effect-app/infra-adapters@1.11.7

## 1.23.3

### Patch Changes

- 550ba43: control log levels
- Updated dependencies [550ba43]
  - @effect-app/infra-adapters@1.11.6
  - effect-app@1.17.4
  - @effect-app/core@1.10.2
  - @effect-app/schema@1.12.2

## 1.23.2

### Patch Changes

- Updated dependencies [6a3e66a]
  - effect-app@1.17.3
  - @effect-app/infra-adapters@1.11.5

## 1.23.1

### Patch Changes

- Updated dependencies [13b7aa1]
  - effect-app@1.17.2
  - @effect-app/infra-adapters@1.11.4

## 1.23.0

### Minor Changes

- feat: add SQLQueue

## 1.22.0

### Minor Changes

- be4ff0e: port auth

## 1.21.0

### Minor Changes

- f15d26f: port more middleware

## 1.20.1

### Patch Changes

- 4ea1323: support schema R

## 1.20.0

### Minor Changes

- 71cef1a: add SSE middleware

## 1.19.0

### Minor Changes

- a40d2bf: port middlewares

## 1.18.3

### Patch Changes

- 38c0e65: cleanup
- Updated dependencies [38c0e65]
  - effect-app@1.17.1
  - @effect-app/infra-adapters@1.11.3

## 1.18.2

### Patch Changes

- fix import

## 1.18.1

### Patch Changes

- 183705b: fix export

## 1.18.0

### Minor Changes

- 8b3b2be: dx: add test/vitest
- 190b139: update packages

### Patch Changes

- Updated dependencies [190b139]
  - effect-app@1.17.0
  - @effect-app/infra-adapters@1.11.2

## 1.17.1

### Patch Changes

- c710953: update packagesy
- Updated dependencies [3de8bfb]
- Updated dependencies [c710953]
  - @effect-app/core@1.10.1
  - @effect-app/infra-adapters@1.11.1
  - effect-app@1.16.1
  - @effect-app/schema@1.12.1

## 1.17.0

### Minor Changes

- 4bc6e99: update packages
- 1018e58: update packages

### Patch Changes

- Updated dependencies [4bc6e99]
- Updated dependencies [1018e58]
  - @effect-app/infra-adapters@1.11.0
  - effect-app@1.16.0
  - @effect-app/schema@1.12.0
  - @effect-app/core@1.10.0

## 1.16.11

### Patch Changes

- Updated dependencies [d9fd446]
  - effect-app@1.15.5
  - @effect-app/infra-adapters@1.10.6

## 1.16.10

### Patch Changes

- 780b0cc: fix type error in router

## 1.16.9

### Patch Changes

- 70c6222: improve doc
- Updated dependencies [70c6222]
  - effect-app@1.15.4
  - @effect-app/infra-adapters@1.10.5

## 1.16.8

### Patch Changes

- d252cfd: improve doc

## 1.16.7

### Patch Changes

- 096ef33: add helpers

## 1.16.6

### Patch Changes

- 76bee11: support inverted

## 1.16.5

### Patch Changes

- Updated dependencies [97a0bf8]
  - effect-app@1.15.3
  - @effect-app/infra-adapters@1.10.4

## 1.16.4

### Patch Changes

- Updated dependencies [fb62f02]
  - effect-app@1.15.2
  - @effect-app/infra-adapters@1.10.3

## 1.16.3

### Patch Changes

- 88f56d4: verify
- 2b56d7e: cleanup routing
- 73d5e0a: cleanup routing
- Updated dependencies [2b56d7e]
- Updated dependencies [73d5e0a]
  - effect-app@1.15.1
  - @effect-app/infra-adapters@1.10.2

## 1.16.2

### Patch Changes

- ad7f47c: fix type

## 1.16.1

### Patch Changes

- fup

## 1.16.0

### Minor Changes

- feat: add new router support

### Patch Changes

- Updated dependencies
  - effect-app@1.15.0
  - @effect-app/infra-adapters@1.10.1

## 1.15.0

### Minor Changes

- b3d9a3e: update packages

### Patch Changes

- Updated dependencies [b3d9a3e]
  - @effect-app/infra-adapters@1.10.0
  - effect-app@1.14.0
  - @effect-app/schema@1.11.0
  - @effect-app/core@1.9.0

## 1.14.4

### Patch Changes

- d08286c: update packages
- Updated dependencies [d08286c]
  - @effect-app/infra-adapters@1.9.4
  - effect-app@1.13.4
  - @effect-app/schema@1.10.1
  - @effect-app/core@1.8.1

## 1.14.3

### Patch Changes

- 6c81e3c: improve: remove framework stacktrace location
- Updated dependencies [6c81e3c]
  - effect-app@1.13.3
  - @effect-app/infra-adapters@1.9.3

## 1.14.2

### Patch Changes

- Updated dependencies [a64695e]
  - effect-app@1.13.2
  - @effect-app/infra-adapters@1.9.2

## 1.14.1

### Patch Changes

- Updated dependencies [e5fc429]
  - effect-app@1.13.1
  - @effect-app/infra-adapters@1.9.1

## 1.14.0

### Minor Changes

- c5f5223: update packages

### Patch Changes

- Updated dependencies [c5f5223]
  - @effect-app/infra-adapters@1.9.0
  - effect-app@1.13.0
  - @effect-app/schema@1.10.0
  - @effect-app/core@1.8.0

## 1.13.10

### Patch Changes

- Updated dependencies [5cb4b35]
  - @effect-app/schema@1.9.5
  - @effect-app/infra-adapters@1.8.12
  - effect-app@1.12.5

## 1.13.9

### Patch Changes

- Updated dependencies [0151436]
  - @effect-app/schema@1.9.4
  - @effect-app/infra-adapters@1.8.11
  - effect-app@1.12.4

## 1.13.8

### Patch Changes

- update packages
- Updated dependencies
  - @effect-app/infra-adapters@1.8.10
  - effect-app@1.12.3
  - @effect-app/schema@1.9.3
  - @effect-app/core@1.7.5

## 1.13.7

### Patch Changes

- e6eecd2: update packages
- Updated dependencies [e6eecd2]
  - @effect-app/infra-adapters@1.8.9
  - effect-app@1.12.2
  - @effect-app/schema@1.9.2
  - @effect-app/core@1.7.4

## 1.13.6

### Patch Changes

- ff
- Updated dependencies
  - @effect-app/core@1.7.3
  - @effect-app/infra-adapters@1.8.8
  - effect-app@1.12.1
  - @effect-app/schema@1.9.1

## 1.13.5

### Patch Changes

- Updated dependencies [056f293]
  - effect-app@1.12.0
  - @effect-app/schema@1.9.0
  - @effect-app/infra-adapters@1.8.7

## 1.13.4

### Patch Changes

- fix
- Updated dependencies
  - @effect-app/core@1.7.2
  - @effect-app/infra-adapters@1.8.6
  - effect-app@1.11.3
  - @effect-app/schema@1.8.1

## 1.13.3

### Patch Changes

- 133af5b: bs
- Updated dependencies [65135b2]
  - effect-app@1.11.2
  - @effect-app/infra-adapters@1.8.5

## 1.13.1

### Patch Changes

- 594fba1: improve: include full body in trace
- Updated dependencies [c229a73]
  - effect-app@1.11.1
  - @effect-app/infra-adapters@1.8.4

## 1.13.0

### Minor Changes

- 24f0c0f: feat: allow custom errors per endpoint.

### Patch Changes

- Updated dependencies [24f0c0f]
  - effect-app@1.11.0
  - @effect-app/schema@1.8.0
  - @effect-app/infra-adapters@1.8.3

## 1.12.2

### Patch Changes

- 0b399ce: update packages
- Updated dependencies [1ac74ec]
- Updated dependencies [0b399ce]
  - effect-app@1.10.2
  - @effect-app/infra-adapters@1.8.2
  - @effect-app/schema@1.7.1
  - @effect-app/core@1.7.1

## 1.12.1

### Patch Changes

- Updated dependencies [9fbf129]
  - effect-app@1.10.1
  - @effect-app/infra-adapters@1.8.1

## 1.12.0

### Minor Changes

- 2143dd9: update packages

### Patch Changes

- Updated dependencies [2143dd9]
  - @effect-app/infra-adapters@1.8.0
  - effect-app@1.10.0
  - @effect-app/schema@1.7.0
  - @effect-app/core@1.7.0

## 1.11.4

### Patch Changes

- 963a9e9: fix eval

## 1.11.3

### Patch Changes

- 143e3d6: fix: code filter should also delay scope evaluation.

## 1.11.2

### Patch Changes

- 87d8393: fix mapped
- e120966: update packages
- f6066ac: update packages
- Updated dependencies [e120966]
- Updated dependencies [f6066ac]
  - @effect-app/infra-adapters@1.7.2
  - effect-app@1.9.2
  - @effect-app/schema@1.6.1
  - @effect-app/core@1.6.1

## 1.11.1

### Patch Changes

- Updated dependencies [26551ce]
  - effect-app@1.9.1
  - @effect-app/infra-adapters@1.7.1

## 1.11.0

### Minor Changes

- 79f58af: update packages

### Patch Changes

- Updated dependencies [79f58af]
  - @effect-app/infra-adapters@1.7.0
  - effect-app@1.9.0
  - @effect-app/schema@1.6.0
  - @effect-app/core@1.6.0

## 1.10.4

### Patch Changes

- b3ebc41: update packages
- Updated dependencies [b3ebc41]
  - @effect-app/infra-adapters@1.6.2
  - effect-app@1.8.2
  - @effect-app/schema@1.5.2
  - @effect-app/core@1.5.2

## 1.10.3

### Patch Changes

- f569681: update packages
- Updated dependencies [f569681]
  - @effect-app/infra-adapters@1.6.1
  - effect-app@1.8.1
  - @effect-app/schema@1.5.1
  - @effect-app/core@1.5.1

## 1.10.2

### Patch Changes

- Updated dependencies [d12fc1a]
  - @effect-app/infra-adapters@1.6.0
  - effect-app@1.8.0

## 1.10.1

### Patch Changes

- improve: forkDaemonReport\* should run it's content uninterruptible
  improve: one should wait for the RequestFiberSet to become empty.
- Updated dependencies
  - @effect-app/infra-adapters@1.5.1

## 1.10.0

### Minor Changes

- 613c148: update packages

### Patch Changes

- Updated dependencies [613c148]
  - @effect-app/infra-adapters@1.5.0
  - effect-app@1.7.0
  - @effect-app/schema@1.5.0
  - @effect-app/core@1.5.0

## 1.9.1

### Patch Changes

- m

## 1.9.0

### Minor Changes

- d7a4881: Add persistent Operations

## 1.8.0

### Minor Changes

- 8d0c511: update packages

### Patch Changes

- Updated dependencies [8d0c511]
  - @effect-app/infra-adapters@1.4.0
  - effect-app@1.6.0
  - @effect-app/schema@1.4.0
  - @effect-app/core@1.4.0

## 1.7.3

### Patch Changes

- 5a840c6: fix failing error report

## 1.7.2

### Patch Changes

- Updated dependencies [b48c630]
  - @effect-app/schema@1.3.1
  - @effect-app/infra-adapters@1.3.2
  - effect-app@1.5.2

## 1.7.1

### Patch Changes

- Updated dependencies [8438eed]
  - effect-app@1.5.1
  - @effect-app/infra-adapters@1.3.1

## 1.7.0

### Minor Changes

- 9cc6f86: update packages

### Patch Changes

- Updated dependencies [9cc6f86]
  - @effect-app/infra-adapters@1.3.0
  - effect-app@1.5.0
  - @effect-app/schema@1.3.0
  - @effect-app/core@1.3.0

## 1.6.9

### Patch Changes

- ed065df: improve: failec error reporting handling

## 1.6.8

### Patch Changes

- 349c421: Update packages
- Updated dependencies [fe2754a]
- Updated dependencies [349c421]
  - effect-app@1.4.8
  - @effect-app/infra-adapters@1.2.10
  - @effect-app/schema@1.2.8
  - @effect-app/core@1.2.3

## 1.6.7

### Patch Changes

- Updated dependencies [744cf0f]
  - effect-app@1.4.7
  - @effect-app/infra-adapters@1.2.9

## 1.6.6

### Patch Changes

- 9d944a1: update packages
- Updated dependencies [9d944a1]
  - @effect-app/infra-adapters@1.2.8
  - effect-app@1.4.6
  - @effect-app/schema@1.2.7
  - @effect-app/core@1.2.2

## 1.6.5

### Patch Changes

- Updated dependencies [a67d115]
  - effect-app@1.4.5
  - @effect-app/infra-adapters@1.2.7

## 1.6.4

### Patch Changes

- Updated dependencies
  - @effect-app/schema@1.2.6
  - @effect-app/infra-adapters@1.2.6
  - effect-app@1.4.4

## 1.6.3

### Patch Changes

- Updated dependencies [24c3fe9]
  - effect-app@1.4.3
  - @effect-app/schema@1.2.5
  - @effect-app/infra-adapters@1.2.5

## 1.6.2

### Patch Changes

- Updated dependencies
  - @effect-app/schema@1.2.4
  - @effect-app/infra-adapters@1.2.4
  - effect-app@1.4.2

## 1.6.1

### Patch Changes

- Updated dependencies
  - @effect-app/schema@1.2.3
  - @effect-app/infra-adapters@1.2.3
  - effect-app@1.4.1

## 1.6.0

### Minor Changes

- c10818c: improve forking

### Patch Changes

- 2c661c1: update packages
- Updated dependencies [2c661c1]
- Updated dependencies [c10818c]
  - @effect-app/infra-adapters@1.2.2
  - effect-app@1.4.0
  - @effect-app/schema@1.2.2
  - @effect-app/core@1.2.1

## 1.5.1

### Patch Changes

- Updated dependencies [92f303f]
  - @effect-app/schema@1.2.1
  - @effect-app/infra-adapters@1.2.1
  - effect-app@1.3.1

## 1.5.0

### Minor Changes

- 9ac9416: update packages

### Patch Changes

- Updated dependencies [9ac9416]
  - @effect-app/infra-adapters@1.2.0
  - effect-app@1.3.0
  - @effect-app/schema@1.2.0
  - @effect-app/core@1.2.0

## 1.4.2

### Patch Changes

- Updated dependencies
  - effect-app@1.2.5
  - @effect-app/infra-adapters@1.1.5

## 1.4.1

### Patch Changes

- Updated dependencies [6335139]
  - effect-app@1.2.4
  - @effect-app/infra-adapters@1.1.4

## 1.4.0

### Minor Changes

- 8202af7: Operations also return the Fiber.

### Patch Changes

- c7988e3: update interruptibility

## 1.3.7

### Patch Changes

- 3411e78: update packages
- Updated dependencies [3411e78]
  - @effect-app/infra-adapters@1.1.3
  - effect-app@1.2.3
  - @effect-app/schema@1.1.3
  - @effect-app/core@1.1.3

## 1.3.6

### Patch Changes

- 128f636: update packages
- Updated dependencies [128f636]
  - @effect-app/infra-adapters@1.1.2
  - effect-app@1.2.2
  - @effect-app/schema@1.1.2
  - @effect-app/core@1.1.2

## 1.3.5

### Patch Changes

- 6c18162: include spans with logs

## 1.3.4

### Patch Changes

- Updated dependencies [132bbc4]
  - @effect-app/core@1.1.1
  - @effect-app/infra-adapters@1.1.1
  - effect-app@1.2.1
  - @effect-app/schema@1.1.1

## 1.3.3

### Patch Changes

- fix zero length filter cosmos

## 1.3.2

### Patch Changes

- 6dc1258: remove deferred

## 1.3.1

### Patch Changes

- 4f8177a: better fatalqueue error report

## 1.3.0

### Minor Changes

- 2e29520: update packages

### Patch Changes

- Updated dependencies [2e29520]
  - @effect-app/infra-adapters@1.1.0
  - effect-app@1.2.0
  - @effect-app/schema@1.1.0
  - @effect-app/core@1.1.0

## 1.2.4

### Patch Changes

- 4dba4a5: add annotateSpanWithError
- Updated dependencies [4dba4a5]
  - effect-app@1.1.1
  - @effect-app/infra-adapters@1.0.18

## 1.2.3

### Patch Changes

- Updated dependencies [b8b729e]
  - effect-app@1.1.0
  - @effect-app/infra-adapters@1.0.17

## 1.2.2

### Patch Changes

- 2339df9: revert forkDaemonReportQueue use root span

## 1.2.1

### Patch Changes

- 172bb7f: m

## 1.2.0

### Minor Changes

- m

## 1.1.15

### Patch Changes

- c99cdbb: update packages
- Updated dependencies [c99cdbb]
  - @effect-app/infra-adapters@1.0.16
  - effect-app@1.0.12
  - @effect-app/schema@1.0.10
  - @effect-app/core@1.0.6

## 1.1.14

### Patch Changes

- 9d4f168: disable setParent for queue fork

## 1.1.13

### Patch Changes

- feat: improve error reported state.
- Updated dependencies
  - effect-app@1.0.11
  - @effect-app/infra-adapters@1.0.15

## 1.1.12

### Patch Changes

- Updated dependencies [f202812]
  - @effect-app/schema@1.0.9
  - @effect-app/infra-adapters@1.0.14
  - effect-app@1.0.10

## 1.1.11

### Patch Changes

- Updated dependencies [83f19e1]
  - effect-app@1.0.9
  - @effect-app/schema@1.0.8
  - @effect-app/infra-adapters@1.0.13

## 1.1.10

### Patch Changes

- 86d33e8: add error reporter for vue
- Updated dependencies [86d33e8]
  - effect-app@1.0.8
  - @effect-app/infra-adapters@1.0.12

## 1.1.9

### Patch Changes

- c4dbb6c: update packages
- Updated dependencies [c4dbb6c]
  - @effect-app/infra-adapters@1.0.11
  - effect-app@1.0.7
  - @effect-app/schema@1.0.7
  - @effect-app/core@1.0.5

## 1.1.8

### Patch Changes

- m
- Updated dependencies
  - @effect-app/infra-adapters@1.0.10

## 1.1.7

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@1.0.9

## 1.1.6

### Patch Changes

- f

## 1.1.5

### Patch Changes

- 372c2c0: move RequestFiberSet usage to forkDaemonReportRequest

## 1.1.4

### Patch Changes

- caa40e4: update packagesy

## 1.1.3

### Patch Changes

- a93ccb1: improve tracing

## 1.1.2

### Patch Changes

- 8bfa69f: improve tracing

## 1.1.1

### Patch Changes

- 93f53d4: update packages
- Updated dependencies [93f53d4]
  - @effect-app/infra-adapters@1.0.8
  - effect-app@1.0.6
  - @effect-app/schema@1.0.6
  - @effect-app/core@1.0.4

## 1.1.0

### Minor Changes

- dd1f45f: feat: build RequestFiberSet usage into forkOperation

## 1.0.11

### Patch Changes

- Updated dependencies [9c69b5b]
  - @effect-app/core@1.0.3
  - @effect-app/infra-adapters@1.0.7
  - effect-app@1.0.5
  - @effect-app/schema@1.0.5

## 1.0.10

### Patch Changes

- Updated dependencies [6363ff5]
  - @effect-app/core@1.0.2
  - @effect-app/infra-adapters@1.0.6
  - effect-app@1.0.4
  - @effect-app/schema@1.0.4

## 1.0.9

### Patch Changes

- bf702ba: update packages
- Updated dependencies [bf702ba]
  - @effect-app/infra-adapters@1.0.5
  - effect-app@1.0.3
  - @effect-app/schema@1.0.3
  - @effect-app/core@1.0.1

## 1.0.8

### Patch Changes

- Updated dependencies [7986bb3]
  - @effect-app/infra-adapters@1.0.4

## 1.0.7

### Patch Changes

- Updated dependencies [9ce85b2]
  - @effect-app/infra-adapters@1.0.3

## 1.0.6

### Patch Changes

- Updated dependencies [156664e]
  - @effect-app/schema@1.0.2
  - @effect-app/infra-adapters@1.0.2
  - effect-app@1.0.2

## 1.0.5

### Patch Changes

- 9c1763c: fix: exit drain when a network error occurs.

## 1.0.4

### Patch Changes

- d0d4fd7: reduce logging noise

## 1.0.3

### Patch Changes

- 3b88705: fix dual

## 1.0.2

### Patch Changes

- Updated dependencies
  - @effect-app/schema@1.0.1
  - @effect-app/infra-adapters@1.0.1
  - effect-app@1.0.1

## 1.0.1

### Patch Changes

- add missing

## 1.0.0

### Major Changes

- 4e9992f: effect 3.0!

### Patch Changes

- Updated dependencies [4e9992f]
  - @effect-app/infra-adapters@1.0.0
  - effect-app@1.0.0
  - @effect-app/schema@1.0.0
  - @effect-app/core@1.0.0

## 0.235.2

### Patch Changes

- Updated dependencies
  - effect-app@0.204.0
  - @effect-app/infra-adapters@0.155.2

## 0.235.1

### Patch Changes

- ff5d466: cleanup Struct type
- Updated dependencies [ff5d466]
  - effect-app@0.203.1
  - @effect-app/schema@0.221.1
  - @effect-app/infra-adapters@0.155.1

## 0.235.0

### Minor Changes

- 0d1b378: update to latest schema

### Patch Changes

- Updated dependencies [0d1b378]
- Updated dependencies [256a4d1]
  - @effect-app/infra-adapters@0.155.0
  - effect-app@0.203.0
  - @effect-app/schema@0.221.0
  - @effect-app/core@0.170.0

## 0.234.7

### Patch Changes

- 60ba891: fork ops dual

## 0.234.6

### Patch Changes

- bf01de2: fix type

## 0.234.5

### Patch Changes

- 3a97c81: add RequestFiberSet
- Updated dependencies [3a97c81]
  - @effect-app/infra-adapters@0.154.9

## 0.234.4

### Patch Changes

- Updated dependencies [8f59a5f]
  - @effect-app/infra-adapters@0.154.8

## 0.234.3

### Patch Changes

- 6fd8d12: improve: http handler should be uninterruptible except for the user's handler.

## 0.234.2

### Patch Changes

- 790f0bc: daemon the fork, not the children!

## 0.234.1

### Patch Changes

- Updated dependencies [45770ea]
  - effect-app@0.202.1
  - @effect-app/infra-adapters@0.154.7

## 0.234.0

### Minor Changes

- c0a2bb1: rename FiberBag to MainFiberSet

### Patch Changes

- 15f228c: cleanup
- Updated dependencies [c0a2bb1]
  - effect-app@0.202.0
  - @effect-app/infra-adapters@0.154.6

## 0.233.11

### Patch Changes

- f4b0deb: wait until outstanding responses are done.
- Updated dependencies [f4b0deb]
  - @effect-app/infra-adapters@0.154.5

## 0.233.10

### Patch Changes

- Updated dependencies [9397724]
  - @effect-app/infra-adapters@0.154.4

## 0.233.9

### Patch Changes

- Updated dependencies [4a242e9]
  - effect-app@0.201.6
  - @effect-app/infra-adapters@0.154.3

## 0.233.8

### Patch Changes

- fix opt
- Updated dependencies
  - @effect-app/core@0.169.1
  - @effect-app/infra-adapters@0.154.2
  - effect-app@0.201.5
  - @effect-app/schema@0.220.4

## 0.233.7

### Patch Changes

- Updated dependencies [36fb254]
  - effect-app@0.201.4
  - @effect-app/infra-adapters@0.154.1

## 0.233.6

### Patch Changes

- source.id

## 0.233.5

### Patch Changes

- ac89979: fix typo

## 0.233.4

### Patch Changes

- 4b4e40a: fix: recording updated requestcontext attributes

## 0.233.3

### Patch Changes

- 9a20c41: improve query trace

## 0.233.2

### Patch Changes

- bcacc01: log incoming messages to info

## 0.233.1

### Patch Changes

- 8bb7624: improve: add queue.input to span

## 0.233.0

### Minor Changes

- feat: queue sessionId (service bus)

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@0.154.0

## 0.232.10

### Patch Changes

- 44ab467: include quename at drain request name

## 0.232.9

### Patch Changes

- c6942f1: improve parent span queue handling

## 0.232.8

### Patch Changes

- Updated dependencies [c152282]
  - @effect-app/infra-adapters@0.153.4

## 0.232.7

### Patch Changes

- Updated dependencies [0ad9ea9]
  - @effect-app/schema@0.220.3
  - @effect-app/infra-adapters@0.153.3
  - effect-app@0.201.3

## 0.232.6

### Patch Changes

- f80c0f0: add saveAndPublish span

## 0.232.5

### Patch Changes

- aa081df: fix render for null/undefined

## 0.232.4

### Patch Changes

- c37ad01: indeed

## 0.232.3

### Patch Changes

- 3b5e18f: add basic requestInput to Span

## 0.232.2

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.220.2
  - @effect-app/infra-adapters@0.153.2
  - effect-app@0.201.2

## 0.232.1

### Patch Changes

- Updated dependencies [89bdcf0]
  - @effect-app/schema@0.220.1
  - @effect-app/infra-adapters@0.153.1
  - effect-app@0.201.1

## 0.232.0

### Minor Changes

- 290a709: update packages

### Patch Changes

- Updated dependencies [290a709]
  - @effect-app/infra-adapters@0.153.0
  - effect-app@0.201.0
  - @effect-app/schema@0.220.0
  - @effect-app/core@0.169.0

## 0.231.1

### Patch Changes

- Updated dependencies [564a95c]
  - effect-app@0.200.0
  - @effect-app/schema@0.219.0
  - @effect-app/infra-adapters@0.152.1

## 0.231.0

### Minor Changes

- ecb05f6: update packages
- fbfa538: add title to Operations and expose all

### Patch Changes

- Updated dependencies [ecb05f6]
- Updated dependencies [fbfa538]
  - @effect-app/infra-adapters@0.152.0
  - effect-app@0.199.0
  - @effect-app/schema@0.218.0
  - @effect-app/core@0.168.0

## 0.230.3

### Patch Changes

- Updated dependencies [7b1ff1c]
  - @effect-app/core@0.167.0
  - @effect-app/infra-adapters@0.151.3
  - effect-app@0.198.2
  - @effect-app/schema@0.217.2

## 0.230.2

### Patch Changes

- Updated dependencies [e165c07]
  - @effect-app/schema@0.217.1
  - @effect-app/infra-adapters@0.151.2
  - effect-app@0.198.1

## 0.230.1

### Patch Changes

- Updated dependencies [01f8283]
  - effect-app@0.198.0
  - @effect-app/schema@0.217.0
  - @effect-app/infra-adapters@0.151.1

## 0.230.0

### Minor Changes

- revert form changes

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.166.0
  - @effect-app/infra-adapters@0.151.0
  - effect-app@0.197.0
  - @effect-app/schema@0.216.0

## 0.229.2

### Patch Changes

- Updated dependencies [2044733]
  - @effect-app/core@0.165.0
  - @effect-app/infra-adapters@0.150.2
  - effect-app@0.196.2
  - @effect-app/schema@0.215.2

## 0.229.1

### Patch Changes

- Updated dependencies [a9a81a1]
  - @effect-app/core@0.164.0
  - @effect-app/infra-adapters@0.150.1
  - effect-app@0.196.1
  - @effect-app/schema@0.215.1

## 0.229.0

### Minor Changes

- 7a3f05c: update packages

### Patch Changes

- Updated dependencies [7a3f05c]
  - @effect-app/core@0.163.0
  - @effect-app/infra-adapters@0.150.0
  - effect-app@0.196.0
  - @effect-app/schema@0.215.0

## 0.228.0

### Minor Changes

- bbaa558: bs

### Patch Changes

- Updated dependencies [bbaa558]
  - @effect-app/infra-adapters@0.149.0
  - @effect-app/core@0.162.0
  - effect-app@0.195.0
  - @effect-app/schema@0.214.0

## 0.227.1

### Patch Changes

- Updated dependencies [ac37ff7]
  - @effect-app/fluent-extensions@0.155.1
  - @effect-app/core@0.161.1
  - @effect-app/infra-adapters@0.148.1
  - effect-app@0.194.1
  - @effect-app/schema@0.213.1

## 0.227.0

### Minor Changes

- e5b0d8e: update packages
- 2e2fa98: update packages
- 44ef913: update packages

### Patch Changes

- Updated dependencies [e5b0d8e]
- Updated dependencies [2e2fa98]
- Updated dependencies [44ef913]
  - @effect-app/fluent-extensions@0.155.0
  - @effect-app/infra-adapters@0.148.0
  - effect-app@0.194.0
  - @effect-app/schema@0.213.0
  - @effect-app/core@0.161.0

## 0.226.0

### Minor Changes

- 494842c: update packages

### Patch Changes

- Updated dependencies [494842c]
  - @effect-app/fluent-extensions@0.154.0
  - @effect-app/infra-adapters@0.147.0
  - effect-app@0.193.0
  - @effect-app/schema@0.212.0
  - @effect-app/core@0.160.0

## 0.225.3

### Patch Changes

- 08afd99: add makeRequest

## 0.225.2

### Patch Changes

- c1624b7: add repo metadata

## 0.225.1

### Patch Changes

- Updated dependencies [413bdee]
  - @effect-app/core@0.159.1
  - @effect-app/infra-adapters@0.146.1
  - effect-app@0.192.1
  - @effect-app/schema@0.211.2

## 0.225.0

### Minor Changes

- 215071f: cleanup TagClass
- af56c32: Integrate Service in Context

### Patch Changes

- Updated dependencies [215071f]
- Updated dependencies [af56c32]
  - @effect-app/infra-adapters@0.146.0
  - effect-app@0.192.0
  - @effect-app/core@0.159.0
  - @effect-app/schema@0.211.1

## 0.224.0

### Minor Changes

- cb84068: replace lodash with builtin and cleanup

### Patch Changes

- Updated dependencies [cb84068]
  - @effect-app/fluent-extensions@0.153.0
  - effect-app@0.191.0
  - @effect-app/schema@0.211.0
  - @effect-app/core@0.158.0
  - @effect-app/infra-adapters@0.145.1

## 0.223.2

### Patch Changes

- Updated dependencies [790bfc2]
  - @effect-app/fluent-extensions@0.152.0
  - @effect-app/infra-adapters@0.145.0
  - effect-app@0.190.0
  - @effect-app/core@0.157.0
  - @effect-app/schema@0.210.2

## 0.223.1

### Patch Changes

- a6d2e02: cf
- 0334285: update packages
- Updated dependencies [0334285]
- Updated dependencies [b9f35eb]
  - @effect-app/fluent-extensions@0.151.0
  - @effect-app/infra-adapters@0.144.1
  - effect-app@0.189.1
  - @effect-app/schema@0.210.1
  - @effect-app/core@0.156.1

## 0.223.0

### Minor Changes

- 02777cf: cleanup PersistenceModel type param

## 0.222.0

### Minor Changes

- 498deb0: update packages

### Patch Changes

- Updated dependencies [498deb0]
  - @effect-app/fluent-extensions@0.150.0
  - @effect-app/infra-adapters@0.144.0
  - effect-app@0.189.0
  - @effect-app/schema@0.210.0
  - @effect-app/core@0.156.0

## 0.221.0

### Minor Changes

- fd8f019: update packages

### Patch Changes

- Updated dependencies [fd8f019]
  - @effect-app/fluent-extensions@0.149.0
  - @effect-app/infra-adapters@0.143.0
  - effect-app@0.188.0
  - @effect-app/schema@0.209.0
  - @effect-app/core@0.155.0

## 0.220.1

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.208.1
  - @effect-app/infra-adapters@0.142.1
  - effect-app@0.187.1

## 0.220.0

### Minor Changes

- 51253a2: update packages

### Patch Changes

- Updated dependencies [51253a2]
  - @effect-app/fluent-extensions@0.148.0
  - @effect-app/infra-adapters@0.142.0
  - effect-app@0.187.0
  - @effect-app/schema@0.208.0
  - @effect-app/core@0.154.0

## 0.219.2

### Patch Changes

- 0a0b8e9: add ServiceUnavailableError
- Updated dependencies [0a0b8e9]
  - effect-app@0.186.2
  - @effect-app/infra-adapters@0.141.2

## 0.219.1

### Patch Changes

- Updated dependencies [df2a290]
  - @effect-app/schema@0.207.1
  - @effect-app/infra-adapters@0.141.1
  - effect-app@0.186.1

## 0.219.0

### Minor Changes

- f2c3553: update packages

### Patch Changes

- Updated dependencies [f2c3553]
  - @effect-app/fluent-extensions@0.147.0
  - @effect-app/infra-adapters@0.141.0
  - effect-app@0.186.0
  - @effect-app/schema@0.207.0
  - @effect-app/core@0.153.0

## 0.218.8

### Patch Changes

- Updated dependencies [2b53680]
  - @effect-app/schema@0.206.7
  - @effect-app/infra-adapters@0.140.8
  - effect-app@0.185.8

## 0.218.7

### Patch Changes

- Updated dependencies [2794b0a]
  - @effect-app/schema@0.206.6
  - @effect-app/infra-adapters@0.140.7
  - effect-app@0.185.7

## 0.218.6

### Patch Changes

- Updated dependencies [41bec85]
  - @effect-app/schema@0.206.5
  - @effect-app/infra-adapters@0.140.6
  - effect-app@0.185.6

## 0.218.5

### Patch Changes

- Updated dependencies [511d81b]
  - @effect-app/schema@0.206.4
  - @effect-app/infra-adapters@0.140.5
  - effect-app@0.185.5

## 0.218.4

### Patch Changes

- Updated dependencies [df3a550]
  - effect-app@0.185.4
  - @effect-app/infra-adapters@0.140.4

## 0.218.3

### Patch Changes

- f385129: fix legacy struct use
- Updated dependencies [f385129]
  - effect-app@0.185.3
  - @effect-app/schema@0.206.3
  - @effect-app/infra-adapters@0.140.3

## 0.218.2

### Patch Changes

- Updated dependencies [fe910fe]
  - @effect-app/schema@0.206.2
  - @effect-app/infra-adapters@0.140.2
  - effect-app@0.185.2

## 0.218.1

### Patch Changes

- Updated dependencies [dbc7c83]
  - @effect-app/schema@0.206.1
  - @effect-app/infra-adapters@0.140.1
  - effect-app@0.185.1

## 0.218.0

### Minor Changes

- update packages

### Patch Changes

- Updated dependencies
  - @effect-app/fluent-extensions@0.146.0
  - @effect-app/infra-adapters@0.140.0
  - effect-app@0.185.0
  - @effect-app/schema@0.206.0
  - @effect-app/core@0.152.1

## 0.217.1

### Patch Changes

- c75dc69: cleanup

## 0.217.0

### Minor Changes

- 5178025: update packages

### Patch Changes

- Updated dependencies [5178025]
  - @effect-app/fluent-extensions@0.145.0
  - @effect-app/infra-adapters@0.139.0
  - effect-app@0.184.0
  - @effect-app/schema@0.205.0
  - @effect-app/core@0.152.0

## 0.216.1

### Patch Changes

- c7b8007: bag it
- Updated dependencies [c7b8007]
  - effect-app@0.183.2
  - @effect-app/infra-adapters@0.138.4

## 0.216.0

### Minor Changes

- 5f9bb34: improve Operations service definition

## 0.215.1

### Patch Changes

- update cleanup timer

## 0.215.0

### Minor Changes

- eae0701: replace "raw" with "project" (must manually call .from when interested)

## 0.214.0

### Minor Changes

- ead74a0: add "collect" option to query project

### Patch Changes

- b019def: fix service stack
- Updated dependencies [58233dd]
  - @effect-app/core@0.151.1
  - @effect-app/infra-adapters@0.138.3
  - effect-app@0.183.1
  - @effect-app/schema@0.204.1

## 0.213.0

### Minor Changes

- 77366cc: don't go through service constructor

### Patch Changes

- Updated dependencies [77366cc]
  - effect-app@0.183.0
  - @effect-app/infra-adapters@0.138.2

## 0.212.1

### Patch Changes

- Updated dependencies [f188543]
  - effect-app@0.182.1
  - @effect-app/infra-adapters@0.138.1

## 0.212.0

### Minor Changes

- d0a1774: update ts to 5.4.1-rc

### Patch Changes

- Updated dependencies [d0a1774]
  - @effect-app/fluent-extensions@0.144.0
  - @effect-app/infra-adapters@0.138.0
  - effect-app@0.182.0
  - @effect-app/schema@0.204.0
  - @effect-app/core@0.151.0

## 0.211.6

### Patch Changes

- fix

## 0.211.5

### Patch Changes

- c7f1283: improve captureMessage

## 0.211.4

### Patch Changes

- fup

## 0.211.3

### Patch Changes

- a83f445: fix batch

## 0.211.2

### Patch Changes

- cleanup legacy

## 0.211.1

### Patch Changes

- 3e88dd7: fix missing use

## 0.211.0

### Minor Changes

- a34b4d2: remove legacy queries
- b4ee211: drop legacy Where.

## 0.210.12

### Patch Changes

- 8cabf7a: set ttl -1 for markers

## 0.210.11

### Patch Changes

- 8438d6c: decode From on raw

## 0.210.10

### Patch Changes

- d88f982: remove "pick up batching from containing schema" as batching is enabled by default for iterables atm

## 0.210.9

### Patch Changes

- Updated dependencies [ce64bc5]
  - @effect-app/schema@0.203.4
  - @effect-app/infra-adapters@0.137.19
  - effect-app@0.181.8

## 0.210.8

### Patch Changes

- Updated dependencies [bbf24a6]
  - @effect-app/schema@0.203.3
  - @effect-app/infra-adapters@0.137.18
  - effect-app@0.181.7

## 0.210.7

### Patch Changes

- Updated dependencies [e12b4f8]
  - @effect-app/schema@0.203.2
  - @effect-app/infra-adapters@0.137.17
  - effect-app@0.181.6

## 0.210.6

### Patch Changes

- Updated dependencies [09bc0d5]
  - @effect-app/schema@0.203.1
  - @effect-app/infra-adapters@0.137.16
  - effect-app@0.181.5

## 0.210.5

### Patch Changes

- Updated dependencies [e355a45]
  - @effect-app/schema@0.203.0
  - @effect-app/infra-adapters@0.137.15
  - effect-app@0.181.4

## 0.210.4

### Patch Changes

- Updated dependencies [f4bea89]
  - @effect-app/fluent-extensions@0.143.4
  - @effect-app/core@0.150.5
  - @effect-app/infra-adapters@0.137.14
  - effect-app@0.181.3
  - @effect-app/schema@0.202.5

## 0.210.3

### Patch Changes

- Updated dependencies [ea3dd75]
  - @effect-app/fluent-extensions@0.143.3
  - @effect-app/core@0.150.4
  - @effect-app/infra-adapters@0.137.13
  - effect-app@0.181.2
  - @effect-app/schema@0.202.4

## 0.210.2

### Patch Changes

- 90ac9d6: add use

## 0.210.1

### Patch Changes

- Updated dependencies [579f42d]
  - effect-app@0.181.1
  - @effect-app/infra-adapters@0.137.12

## 0.210.0

### Minor Changes

- 752958a: awesome tag

### Patch Changes

- Updated dependencies [752958a]
  - effect-app@0.181.0
  - @effect-app/infra-adapters@0.137.11

## 0.209.10

### Patch Changes

- Updated dependencies [abb5332]
  - effect-app@0.180.10
  - @effect-app/infra-adapters@0.137.10

## 0.209.9

### Patch Changes

- Updated dependencies [cef7a30]
  - @effect-app/fluent-extensions@0.143.2
  - @effect-app/core@0.150.3
  - @effect-app/infra-adapters@0.137.9
  - effect-app@0.180.9
  - @effect-app/schema@0.202.3

## 0.209.8

### Patch Changes

- Updated dependencies [190415c]
  - effect-app@0.180.8
  - @effect-app/infra-adapters@0.137.8

## 0.209.7

### Patch Changes

- Updated dependencies [6ece717]
  - effect-app@0.180.7
  - @effect-app/infra-adapters@0.137.7

## 0.209.6

### Patch Changes

- Updated dependencies [dba2711]
  - effect-app@0.180.6
  - @effect-app/infra-adapters@0.137.6

## 0.209.5

### Patch Changes

- Updated dependencies [e470bd5]
  - effect-app@0.180.5
  - @effect-app/infra-adapters@0.137.5

## 0.209.4

### Patch Changes

- 268795f: remove RT

## 0.209.3

### Patch Changes

- a0b2072: type

## 0.209.2

### Patch Changes

- Updated dependencies [81f152f]
  - @effect-app/core@0.150.2
  - @effect-app/infra-adapters@0.137.4
  - effect-app@0.180.4
  - @effect-app/schema@0.202.2

## 0.209.1

### Patch Changes

- Updated dependencies
  - effect-app@0.180.3
  - @effect-app/infra-adapters@0.137.3

## 0.209.0

### Minor Changes

- e2c61c2: rename

## 0.208.1

### Patch Changes

- 894517c: cleanup service
- 3864988: remove baked in run as fiber

## 0.208.0

### Minor Changes

- 1a78368: inherit batch mode from schema

## 0.207.0

### Minor Changes

- a7b68ec: add batch support

## 0.206.2

### Patch Changes

- Updated dependencies [ef4b0ba]
  - @effect-app/fluent-extensions@0.143.1
  - @effect-app/core@0.150.1
  - @effect-app/infra-adapters@0.137.2
  - effect-app@0.180.2
  - @effect-app/schema@0.202.1

## 0.206.1

### Patch Changes

- Updated dependencies [f2eea61]
  - effect-app@0.180.1
  - @effect-app/infra-adapters@0.137.1

## 0.206.0

### Minor Changes

- 7346691: update packages

### Patch Changes

- Updated dependencies [7346691]
  - @effect-app/fluent-extensions@0.143.0
  - @effect-app/infra-adapters@0.137.0
  - effect-app@0.180.0
  - @effect-app/schema@0.202.0
  - @effect-app/core@0.150.0

## 0.205.0

### Minor Changes

- add AcessTag support

### Patch Changes

- Updated dependencies
  - effect-app@0.179.0
  - @effect-app/infra-adapters@0.136.6

## 0.204.3

### Patch Changes

- fix

## 0.204.2

### Patch Changes

- Updated dependencies
  - effect-app@0.178.1
  - @effect-app/infra-adapters@0.136.5

## 0.204.1

### Patch Changes

- Updated dependencies [0354650]
  - effect-app@0.178.0
  - @effect-app/infra-adapters@0.136.4

## 0.204.0

### Minor Changes

- 32f852e: add requestname to span
- 89cbf41: add support for raw responses, From.

### Patch Changes

- Updated dependencies [32f852e]
  - effect-app@0.177.0
  - @effect-app/infra-adapters@0.136.3

## 0.203.2

### Patch Changes

- 24fb85f: potential optimisation for decode/encode many

## 0.203.1

### Patch Changes

- 6dc8b92: improve api

## 0.203.0

### Minor Changes

- ea80202: cleanup and consolidate api

## 0.202.3

### Patch Changes

- Updated dependencies [d1e4f1b]
  - @effect-app/schema@0.201.2
  - @effect-app/infra-adapters@0.136.2
  - effect-app@0.176.2

## 0.202.2

### Patch Changes

- 03b9b6d: drop most legacy query stuff

## 0.202.1

### Patch Changes

- Updated dependencies [0b514ad]
  - @effect-app/schema@0.201.1
  - @effect-app/infra-adapters@0.136.1
  - effect-app@0.176.1

## 0.202.0

### Minor Changes

- e8e8ee2: update packages

### Patch Changes

- Updated dependencies [e8e8ee2]
  - @effect-app/fluent-extensions@0.142.0
  - @effect-app/infra-adapters@0.136.0
  - effect-app@0.176.0
  - @effect-app/schema@0.201.0
  - @effect-app/core@0.149.0

## 0.201.13

### Patch Changes

- bc965fc: support raw query mode

## 0.201.12

### Patch Changes

- doh

## 0.201.11

### Patch Changes

- 5565c72: fix missing Q2 instance

## 0.201.10

### Patch Changes

- fix error type

## 0.201.9

### Patch Changes

- fix

## 0.201.8

### Patch Changes

- 5b4c0de: add count

## 0.201.7

### Patch Changes

- a742e36: fix

## 0.201.6

### Patch Changes

- c759b1c: consolidate q2andsave

## 0.201.5

### Patch Changes

- e119e82: fix

## 0.201.4

### Patch Changes

- 42eb237: improve types

## 0.201.3

### Patch Changes

- 578a333: support 1 vs many

## 0.201.2

### Patch Changes

- fix sig

## 0.201.1

### Patch Changes

- Updated dependencies [ee00776]
  - @effect-app/schema@0.200.0
  - @effect-app/infra-adapters@0.135.1
  - effect-app@0.175.1

## 0.201.0

### Minor Changes

- f37bb93: improve filter

### Patch Changes

- 0a312c3: update packages

## 0.200.3

### Patch Changes

- cleanup

## 0.200.2

### Patch Changes

- fix sig

## 0.200.1

### Patch Changes

- 0429cd2: fix query dsl

## 0.200.0

### Minor Changes

- 117be64: bump

### Patch Changes

- Updated dependencies [117be64]
  - @effect-app/core@0.148.0
  - @effect-app/fluent-extensions@0.141.0
  - @effect-app/infra-adapters@0.135.0
  - effect-app@0.175.0
  - @effect-app/schema@0.199.0

## 0.199.2

### Patch Changes

- 3ba1e49: expand query

## 0.199.1

### Patch Changes

- 4008eb1: cleanup and add byIdAndSaveWithPure
- Updated dependencies [4008eb1]
  - effect-app@0.174.1
  - @effect-app/infra-adapters@0.134.1

## 0.199.0

### Minor Changes

- A new day
- 78b3c9e: reduce tspuse

### Patch Changes

- Updated dependencies
- Updated dependencies [78b3c9e]
  - @effect-app/core@0.147.0
  - @effect-app/fluent-extensions@0.140.0
  - @effect-app/infra-adapters@0.134.0
  - effect-app@0.174.0
  - @effect-app/schema@0.198.0

## 0.198.2

### Patch Changes

- 9577608: cleanup
- Updated dependencies [9577608]
  - effect-app@0.173.4
  - @effect-app/infra-adapters@0.133.4

## 0.198.1

### Patch Changes

- f51afb5: fix api

## 0.198.0

### Minor Changes

- 32b21bf: lazy codeFilter3 statements

## 0.197.0

### Minor Changes

- 278ec37: order support

## 0.196.6

### Patch Changes

- ext

## 0.196.5

### Patch Changes

- b56fd55: add q2

## 0.196.4

### Patch Changes

- Updated dependencies [4d9b13c]
  - effect-app@0.173.3
  - @effect-app/infra-adapters@0.133.3

## 0.196.3

### Patch Changes

- 2f6dc7f: add

## 0.196.2

### Patch Changes

- Updated dependencies [3170396]
  - @effect-app/core@0.146.1
  - @effect-app/infra-adapters@0.133.2
  - effect-app@0.173.2
  - @effect-app/schema@0.197.1

## 0.196.1

### Patch Changes

- Updated dependencies [ac8e9aa]
  - effect-app@0.173.1
  - @effect-app/infra-adapters@0.133.1

## 0.196.0

### Minor Changes

- c070e0d: update effect

### Patch Changes

- Updated dependencies [c070e0d]
- Updated dependencies [dd0cf42]
  - @effect-app/fluent-extensions@0.139.0
  - @effect-app/infra-adapters@0.133.0
  - effect-app@0.173.0
  - @effect-app/schema@0.197.0
  - @effect-app/core@0.146.0

## 0.195.0

### Minor Changes

- 7f6de42: fix http context elimination

## 0.194.0

### Minor Changes

- 57fcfef: update packages

### Patch Changes

- Updated dependencies [739e742]
- Updated dependencies [57fcfef]
  - effect-app@0.172.0
  - @effect-app/fluent-extensions@0.138.0
  - @effect-app/infra-adapters@0.132.0
  - @effect-app/schema@0.196.0
  - @effect-app/core@0.145.0

## 0.193.7

### Patch Changes

- 9e6e8c0: dual method

## 0.193.6

### Patch Changes

- 36818ff: fix

## 0.193.5

### Patch Changes

- ea6839f: fix puredsl types

## 0.193.4

### Patch Changes

- Updated dependencies [b5543d4]
  - @effect-app/core@0.144.3
  - @effect-app/infra-adapters@0.131.4
  - effect-app@0.171.4
  - @effect-app/schema@0.195.3

## 0.193.3

### Patch Changes

- Updated dependencies [39beb09]
  - @effect-app/core@0.144.2
  - @effect-app/infra-adapters@0.131.3
  - effect-app@0.171.3
  - @effect-app/schema@0.195.2

## 0.193.2

### Patch Changes

- Updated dependencies [0fd4175]
  - effect-app@0.171.2
  - @effect-app/infra-adapters@0.131.2

## 0.193.1

### Patch Changes

- 73c3e1b: update packages
- Updated dependencies [73c3e1b]
  - @effect-app/fluent-extensions@0.137.1
  - @effect-app/infra-adapters@0.131.1
  - effect-app@0.171.1
  - @effect-app/core@0.144.1
  - @effect-app/schema@0.195.1

## 0.193.0

### Minor Changes

- 49fb62c: align Tag arg order.

### Patch Changes

- Updated dependencies [49fb62c]
  - @effect-app/infra-adapters@0.131.0
  - effect-app@0.171.0

## 0.192.1

### Patch Changes

- Updated dependencies [76ea9ae]
  - effect-app@0.170.0
  - @effect-app/infra-adapters@0.130.1

## 0.192.0

### Minor Changes

- 7079fc8: connection reset by peer

### Patch Changes

- Updated dependencies [7079fc8]
  - @effect-app/fluent-extensions@0.137.0
  - @effect-app/infra-adapters@0.130.0
  - effect-app@0.169.0
  - @effect-app/schema@0.195.0
  - @effect-app/core@0.144.0

## 0.191.2

### Patch Changes

- Updated dependencies
  - effect-app@0.168.0
  - @effect-app/infra-adapters@0.129.3

## 0.191.1

### Patch Changes

- Updated dependencies
  - @effect-app/fluent-extensions@0.136.1
  - @effect-app/core@0.143.1
  - @effect-app/infra-adapters@0.129.2
  - effect-app@0.167.2
  - @effect-app/schema@0.194.2

## 0.191.0

### Minor Changes

- c4ac357: use dedupe with

### Patch Changes

- Updated dependencies [c4ac357]
  - @effect-app/core@0.143.0
  - @effect-app/infra-adapters@0.129.1
  - effect-app@0.167.1
  - @effect-app/schema@0.194.1

## 0.190.2

### Patch Changes

- 51ef4ca: fix sig

## 0.190.1

### Patch Changes

- 6e42fbf: fix bug

## 0.190.0

### Minor Changes

- 8374f61: update packages

### Patch Changes

- Updated dependencies [8374f61]
  - @effect-app/fluent-extensions@0.136.0
  - @effect-app/infra-adapters@0.129.0
  - effect-app@0.167.0
  - @effect-app/schema@0.194.0
  - @effect-app/core@0.142.0

## 0.189.0

### Minor Changes

- 768e059: add Repo.mapped

## 0.188.2

### Patch Changes

- fix t

## 0.188.1

### Patch Changes

- 04f8736: fix

## 0.188.0

### Minor Changes

- new query

## 0.187.1

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.141.1
  - @effect-app/infra-adapters@0.128.1
  - effect-app@0.166.1
  - @effect-app/schema@0.193.1

## 0.187.0

### Minor Changes

- de336f6: src

### Patch Changes

- Updated dependencies [de336f6]
  - @effect-app/fluent-extensions@0.135.0
  - @effect-app/infra-adapters@0.128.0
  - effect-app@0.166.0
  - @effect-app/schema@0.193.0
  - @effect-app/core@0.141.0

## 0.186.3

### Patch Changes

- Updated dependencies [dbbd0da]
  - effect-app@0.165.2
  - @effect-app/infra-adapters@0.127.3

## 0.186.2

### Patch Changes

- f10e630: update packages
- Updated dependencies [7715b74]
- Updated dependencies [f10e630]
  - effect-app@0.165.1
  - @effect-app/fluent-extensions@0.134.1
  - @effect-app/schema@0.192.1
  - @effect-app/core@0.140.1
  - @effect-app/infra-adapters@0.127.2

## 0.186.1

### Patch Changes

- Updated dependencies [47f46f0]
  - effect-app@0.165.0
  - @effect-app/infra-adapters@0.127.1

## 0.186.0

### Minor Changes

- 5f52e06: update packages

### Patch Changes

- Updated dependencies [5f52e06]
  - @effect-app/fluent-extensions@0.134.0
  - @effect-app/infra-adapters@0.127.0
  - effect-app@0.164.0
  - @effect-app/schema@0.192.0
  - @effect-app/core@0.140.0

## 0.185.0

### Minor Changes

- m

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.139.0
  - @effect-app/fluent-extensions@0.133.0
  - @effect-app/infra-adapters@0.126.0
  - effect-app@0.163.0
  - @effect-app/schema@0.191.0

## 0.184.3

### Patch Changes

- 5b30ea1: cleanup
- Updated dependencies [5b30ea1]
  - effect-app@0.162.3
  - @effect-app/infra-adapters@0.125.3

## 0.184.2

### Patch Changes

- Updated dependencies
  - effect-app@0.162.2
  - @effect-app/infra-adapters@0.125.2

## 0.184.1

### Patch Changes

- Updated dependencies
  - effect-app@0.162.1
  - @effect-app/infra-adapters@0.125.1

## 0.184.0

### Minor Changes

- bs

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.138.0
  - @effect-app/fluent-extensions@0.132.0
  - @effect-app/infra-adapters@0.125.0
  - effect-app@0.162.0
  - @effect-app/schema@0.190.0

## 0.183.1

### Patch Changes

- Updated dependencies [8794c23]
  - effect-app@0.161.0
  - @effect-app/infra-adapters@0.124.1

## 0.183.0

### Minor Changes

- 797056c: update packages

### Patch Changes

- Updated dependencies [797056c]
  - @effect-app/fluent-extensions@0.131.0
  - @effect-app/infra-adapters@0.124.0
  - effect-app@0.160.0
  - @effect-app/core@0.137.0
  - @effect-app/schema@0.189.1

## 0.182.6

### Patch Changes

- Updated dependencies [6145788]
  - effect-app@0.159.0
  - @effect-app/infra-adapters@0.123.6

## 0.182.5

### Patch Changes

- Updated dependencies [b4ee7e7]
  - effect-app@0.158.5
  - @effect-app/infra-adapters@0.123.5

## 0.182.4

### Patch Changes

- Updated dependencies
  - effect-app@0.158.4
  - @effect-app/infra-adapters@0.123.4

## 0.182.3

### Patch Changes

- Updated dependencies [c31e783]
  - @effect-app/fluent-extensions@0.130.3
  - @effect-app/infra-adapters@0.123.3
  - effect-app@0.158.3

## 0.182.2

### Patch Changes

- 4848bc6: bump
- Updated dependencies [4848bc6]
  - @effect-app/fluent-extensions@0.130.2
  - @effect-app/infra-adapters@0.123.2
  - effect-app@0.158.2

## 0.182.1

### Patch Changes

- Updated dependencies [67571c9]
  - @effect-app/fluent-extensions@0.130.1
  - @effect-app/infra-adapters@0.123.1
  - effect-app@0.158.1

## 0.182.0

### Minor Changes

- 12eb7f7: update packages

### Patch Changes

- Updated dependencies [12eb7f7]
  - @effect-app/fluent-extensions@0.130.0
  - @effect-app/infra-adapters@0.123.0
  - effect-app@0.158.0
  - @effect-app/schema@0.189.0
  - @effect-app/core@0.136.0

## 0.181.4

### Patch Changes

- Updated dependencies [b525b4f]
  - @effect-app/fluent-extensions@0.129.3
  - @effect-app/infra-adapters@0.122.4
  - effect-app@0.157.4

## 0.181.3

### Patch Changes

- Updated dependencies [aed6cd9]
  - @effect-app/fluent-extensions@0.129.2
  - @effect-app/infra-adapters@0.122.3
  - effect-app@0.157.3

## 0.181.2

### Patch Changes

- Updated dependencies [37c167f]
  - @effect-app/fluent-extensions@0.129.1
  - @effect-app/infra-adapters@0.122.2
  - effect-app@0.157.2

## 0.181.1

### Patch Changes

- Updated dependencies [28feba6]
  - effect-app@0.157.1
  - @effect-app/infra-adapters@0.122.1

## 0.181.0

### Minor Changes

- 17cfe0f: update packages

### Patch Changes

- Updated dependencies [17cfe0f]
  - @effect-app/fluent-extensions@0.129.0
  - @effect-app/infra-adapters@0.122.0
  - effect-app@0.157.0
  - @effect-app/schema@0.188.0
  - @effect-app/core@0.135.0

## 0.180.1

### Patch Changes

- Updated dependencies [3c1cb25]
  - @effect-app/core@0.134.1
  - @effect-app/fluent-extensions@0.128.5
  - @effect-app/infra-adapters@0.121.5
  - effect-app@0.156.5
  - @effect-app/schema@0.187.5

## 0.180.0

### Minor Changes

- eddbf3c: cleanup ext

### Patch Changes

- Updated dependencies [eddbf3c]
  - @effect-app/core@0.134.0
  - @effect-app/fluent-extensions@0.128.4
  - @effect-app/infra-adapters@0.121.4
  - effect-app@0.156.4
  - @effect-app/schema@0.187.4

## 0.179.3

### Patch Changes

- 7c28686: update packages
- Updated dependencies [7c28686]
  - @effect-app/fluent-extensions@0.128.3
  - @effect-app/infra-adapters@0.121.3
  - effect-app@0.156.3
  - @effect-app/schema@0.187.3
  - @effect-app/core@0.133.3

## 0.179.2

### Patch Changes

- Updated dependencies [963b8d0]
  - @effect-app/core@0.133.2
  - @effect-app/fluent-extensions@0.128.2
  - @effect-app/infra-adapters@0.121.2
  - effect-app@0.156.2
  - @effect-app/schema@0.187.2

## 0.179.1

### Patch Changes

- Updated dependencies [b9e1e73]
  - effect-app@0.156.1
  - @effect-app/core@0.133.1
  - @effect-app/infra-adapters@0.121.1
  - @effect-app/fluent-extensions@0.128.1
  - @effect-app/schema@0.187.1

## 0.179.0

### Minor Changes

- 9b67f67: update packages

### Patch Changes

- Updated dependencies [9b67f67]
  - @effect-app/fluent-extensions@0.128.0
  - @effect-app/infra-adapters@0.121.0
  - effect-app@0.156.0
  - @effect-app/schema@0.187.0
  - @effect-app/core@0.133.0

## 0.178.2

### Patch Changes

- Updated dependencies [b3e095c]
  - effect-app@0.155.2
  - @effect-app/infra-adapters@0.120.2

## 0.178.1

### Patch Changes

- Updated dependencies
  - effect-app@0.155.1
  - @effect-app/infra-adapters@0.120.1

## 0.178.0

### Minor Changes

- 71dbfc3: update packages
- 1cc7ee7: cleanup service tags

### Patch Changes

- Updated dependencies [71dbfc3]
- Updated dependencies [1cc7ee7]
  - @effect-app/fluent-extensions@0.127.0
  - @effect-app/infra-adapters@0.120.0
  - effect-app@0.155.0
  - @effect-app/schema@0.186.0
  - @effect-app/core@0.132.0

## 0.177.8

### Patch Changes

- Updated dependencies [8577c90]
  - @effect-app/core@0.131.9
  - @effect-app/fluent-extensions@0.126.10
  - @effect-app/infra-adapters@0.119.11
  - effect-app@0.154.3
  - @effect-app/schema@0.185.2

## 0.177.7

### Patch Changes

- Updated dependencies [7db0be1]
  - effect-app@0.154.2
  - @effect-app/core@0.131.8
  - @effect-app/infra-adapters@0.119.10
  - @effect-app/fluent-extensions@0.126.9
  - @effect-app/schema@0.185.1

## 0.177.6

### Patch Changes

- Updated dependencies [ac55751]
  - @effect-app/schema@0.185.0
  - @effect-app/fluent-extensions@0.126.8
  - @effect-app/infra-adapters@0.119.9
  - effect-app@0.154.1

## 0.177.5

### Patch Changes

- 7f51d0c: fix

## 0.177.4

### Patch Changes

- 5e87b14: ext

## 0.177.3

### Patch Changes

- c7e7703: ext

## 0.177.2

### Patch Changes

- 29fc8b3: zzz

## 0.177.1

### Patch Changes

- a9bcc1f: zzz

## 0.177.0

### Minor Changes

- 83091eb: cleanup

### Patch Changes

- Updated dependencies [83091eb]
  - effect-app@0.154.0
  - @effect-app/infra-adapters@0.119.8

## 0.176.1

### Patch Changes

- da428e2: fix

## 0.176.0

### Minor Changes

- 56a7f2a: add Repo exts

## 0.175.0

### Minor Changes

- 7c0536d: back to service functions

## 0.174.7

### Patch Changes

- Updated dependencies [dc45062]
  - @effect-app/core@0.131.7
  - @effect-app/fluent-extensions@0.126.7
  - @effect-app/infra-adapters@0.119.7
  - effect-app@0.153.7
  - @effect-app/schema@0.184.7

## 0.174.6

### Patch Changes

- Updated dependencies [fc86a75]
  - @effect-app/core@0.131.6
  - @effect-app/fluent-extensions@0.126.6
  - @effect-app/infra-adapters@0.119.6
  - effect-app@0.153.6
  - @effect-app/schema@0.184.6

## 0.174.5

### Patch Changes

- Updated dependencies [e47df05]
  - @effect-app/core@0.131.5
  - @effect-app/fluent-extensions@0.126.5
  - @effect-app/infra-adapters@0.119.5
  - effect-app@0.153.5
  - @effect-app/schema@0.184.5

## 0.174.4

### Patch Changes

- Updated dependencies [3db43d9]
  - @effect-app/core@0.131.4
  - @effect-app/fluent-extensions@0.126.4
  - @effect-app/infra-adapters@0.119.4
  - effect-app@0.153.4
  - @effect-app/schema@0.184.4

## 0.174.3

### Patch Changes

- Updated dependencies [8dd650f]
  - @effect-app/core@0.131.3
  - @effect-app/fluent-extensions@0.126.3
  - @effect-app/infra-adapters@0.119.3
  - effect-app@0.153.3
  - @effect-app/schema@0.184.3

## 0.174.2

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.131.2
  - @effect-app/fluent-extensions@0.126.2
  - @effect-app/infra-adapters@0.119.2
  - effect-app@0.153.2
  - @effect-app/schema@0.184.2

## 0.174.1

### Patch Changes

- Updated dependencies [27e6867]
  - @effect-app/core@0.131.1
  - @effect-app/fluent-extensions@0.126.1
  - @effect-app/infra-adapters@0.119.1
  - effect-app@0.153.1
  - @effect-app/schema@0.184.1

## 0.174.0

### Minor Changes

- c8a07bc: fix path

### Patch Changes

- Updated dependencies [c8a07bc]
  - @effect-app/core@0.131.0
  - @effect-app/fluent-extensions@0.126.0
  - @effect-app/infra-adapters@0.119.0
  - effect-app@0.153.0
  - @effect-app/schema@0.184.0

## 0.173.0

### Minor Changes

- 525237e: rename @effect-app/prelude to effect-app

### Patch Changes

- Updated dependencies [525237e]
  - @effect-app/infra-adapters@0.118.0
  - effect-app@0.152.0
  - @effect-app/core@0.130.0
  - @effect-app/fluent-extensions@0.125.9
  - @effect-app/schema@0.183.14

## 0.172.7

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.129.3
  - @effect-app/fluent-extensions@0.125.8
  - @effect-app/infra-adapters@0.117.14
  - @effect-app/prelude@0.151.3
  - @effect-app/schema@0.183.13

## 0.172.6

### Patch Changes

- Updated dependencies [0d02cbd]
  - @effect-app/core@0.129.2
  - @effect-app/fluent-extensions@0.125.7
  - @effect-app/infra-adapters@0.117.13
  - @effect-app/prelude@0.151.2
  - @effect-app/schema@0.183.12

## 0.172.5

### Patch Changes

- Updated dependencies [b01fd1e]
  - @effect-app/core@0.129.1
  - @effect-app/fluent-extensions@0.125.6
  - @effect-app/infra-adapters@0.117.12
  - @effect-app/prelude@0.151.1
  - @effect-app/schema@0.183.11

## 0.172.4

### Patch Changes

- Updated dependencies [b2d3e53]
  - @effect-app/prelude@0.151.0
  - @effect-app/core@0.129.0
  - @effect-app/infra-adapters@0.117.11
  - @effect-app/fluent-extensions@0.125.5
  - @effect-app/schema@0.183.10

## 0.172.3

### Patch Changes

- Updated dependencies [200a840]
  - @effect-app/prelude@0.150.3
  - @effect-app/core@0.128.2
  - @effect-app/infra-adapters@0.117.10
  - @effect-app/fluent-extensions@0.125.4
  - @effect-app/schema@0.183.9

## 0.172.2

### Patch Changes

- Updated dependencies [0c57301]
  - @effect-app/core@0.128.1
  - @effect-app/fluent-extensions@0.125.3
  - @effect-app/infra-adapters@0.117.9
  - @effect-app/prelude@0.150.2
  - @effect-app/schema@0.183.8

## 0.172.1

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.128.0
  - @effect-app/fluent-extensions@0.125.2
  - @effect-app/infra-adapters@0.117.8
  - @effect-app/prelude@0.150.1
  - @effect-app/schema@0.183.7

## 0.172.0

### Minor Changes

- 83b5bb6: fix option
- 87753e4: improve prelude export

### Patch Changes

- Updated dependencies [83b5bb6]
- Updated dependencies [87753e4]
  - @effect-app/prelude@0.150.0
  - @effect-app/core@0.127.0
  - @effect-app/infra-adapters@0.117.7
  - @effect-app/fluent-extensions@0.125.1
  - @effect-app/schema@0.183.6

## 0.171.0

### Minor Changes

- 38bff6b: refactor: enable repo exts on Repo class.

### Patch Changes

- 988ed1d: update packages
- Updated dependencies [38bff6b]
- Updated dependencies [988ed1d]
  - @effect-app/fluent-extensions@0.125.0
  - @effect-app/infra-adapters@0.117.6
  - @effect-app/prelude@0.149.6
  - @effect-app/core@0.126.1
  - @effect-app/schema@0.183.5

## 0.170.6

### Patch Changes

- e90cab0: untsp

## 0.170.5

### Patch Changes

- Updated dependencies [c497ff3]
  - @effect-app/schema@0.183.4
  - @effect-app/fluent-extensions@0.124.4
  - @effect-app/infra-adapters@0.117.5
  - @effect-app/prelude@0.149.5

## 0.170.4

### Patch Changes

- Updated dependencies [3c4251e]
  - @effect-app/prelude@0.149.4
  - @effect-app/infra-adapters@0.117.4

## 0.170.3

### Patch Changes

- Updated dependencies [65f8b7b]
  - @effect-app/schema@0.183.3
  - @effect-app/fluent-extensions@0.124.3
  - @effect-app/infra-adapters@0.117.3
  - @effect-app/prelude@0.149.3

## 0.170.2

### Patch Changes

- Updated dependencies [8290a87]
  - @effect-app/schema@0.183.2
  - @effect-app/fluent-extensions@0.124.2
  - @effect-app/infra-adapters@0.117.2
  - @effect-app/prelude@0.149.2

## 0.170.1

### Patch Changes

- Updated dependencies [d17dc32]
  - @effect-app/schema@0.183.1
  - @effect-app/fluent-extensions@0.124.1
  - @effect-app/infra-adapters@0.117.1
  - @effect-app/prelude@0.149.1

## 0.170.0

### Minor Changes

- e5cdd42: update packages

### Patch Changes

- Updated dependencies [e5cdd42]
  - @effect-app/fluent-extensions@0.124.0
  - @effect-app/infra-adapters@0.117.0
  - @effect-app/prelude@0.149.0
  - @effect-app/schema@0.183.0
  - @effect-app/core@0.126.0

## 0.169.0

### Minor Changes

- update to latest Effect "minor"

### Patch Changes

- Updated dependencies
  - @effect-app/fluent-extensions@0.123.0
  - @effect-app/infra-adapters@0.116.0
  - @effect-app/prelude@0.148.0
  - @effect-app/schema@0.182.0
  - @effect-app/core@0.125.0

## 0.168.0

### Minor Changes

- c29b6ff: bump

### Patch Changes

- Updated dependencies [c29b6ff]
  - @effect-app/core@0.124.0
  - @effect-app/fluent-extensions@0.122.0
  - @effect-app/infra-adapters@0.115.0
  - @effect-app/prelude@0.147.0
  - @effect-app/schema@0.181.0

## 0.166.3

### Patch Changes

- Updated dependencies [6e9f253]
  - @effect-app/prelude@0.145.3
  - @effect-app/infra-adapters@0.113.3

## 0.167.0

### Minor Changes

- 0c47b83: update packages

### Patch Changes

- Updated dependencies [0c47b83]
  - @effect-app/fluent-extensions@0.121.0
  - @effect-app/infra-adapters@0.114.0
  - @effect-app/prelude@0.146.0
  - @effect-app/schema@0.180.0
  - @effect-app/core@0.123.0

## 0.166.2

### Patch Changes

- Updated dependencies [9d31709]
  - @effect-app/fluent-extensions@0.120.0
  - @effect-app/infra-adapters@0.113.2
  - @effect-app/prelude@0.145.2

## 0.166.1

### Patch Changes

- Updated dependencies [871cccf]
  - @effect-app/prelude@0.145.1
  - @effect-app/infra-adapters@0.113.1

## 0.166.0

### Minor Changes

- bump

### Patch Changes

- Updated dependencies
  - @effect-app/fluent-extensions@0.119.0
  - @effect-app/schema@0.179.0
  - @effect-app/core@0.122.0
  - @effect-app/infra-adapters@0.113.0
  - @effect-app/prelude@0.145.0

## 0.165.0

### Minor Changes

- d740bf6: use schema as patch instead

### Patch Changes

- Updated dependencies [d740bf6]
  - @effect-app/infra-adapters@0.112.0
  - @effect-app/prelude@0.144.0
  - @effect-app/schema@0.178.0
  - @effect-app/fluent-extensions@0.118.1

## 0.164.19

### Patch Changes

- Updated dependencies [028af99]
  - @effect-app/fluent-extensions@0.118.0
  - @effect-app/infra-adapters@0.111.19
  - @effect-app/prelude@0.143.11

## 0.164.18

### Patch Changes

- Updated dependencies [8217bcd]
  - @effect-app/fluent-extensions@0.117.4
  - @effect-app/infra-adapters@0.111.18
  - @effect-app/prelude@0.143.10

## 0.164.17

### Patch Changes

- Updated dependencies
  - @effect-app/fluent-extensions@0.117.3
  - @effect-app/infra-adapters@0.111.17
  - @effect-app/prelude@0.143.9

## 0.164.16

### Patch Changes

- Updated dependencies
  - @effect-app/fluent-extensions@0.116.6
  - @effect-app/infra-adapters@0.111.16
  - @effect-app/prelude@0.143.8

## 0.164.15

### Patch Changes

- Updated dependencies [e1c9d4c]
  - @effect-app/fluent-extensions@0.117.0
  - @effect-app/infra-adapters@0.111.15
  - @effect-app/prelude@0.143.7

## 0.164.14

### Patch Changes

- Updated dependencies [cf3080b]
  - @effect-app/fluent-extensions@0.116.6
  - @effect-app/infra-adapters@0.111.14
  - @effect-app/prelude@0.143.6

## 0.164.13

### Patch Changes

- Updated dependencies [e279f74]
  - @effect-app/fluent-extensions@0.116.5
  - @effect-app/infra-adapters@0.111.13
  - @effect-app/prelude@0.143.5

## 0.164.12

### Patch Changes

- Updated dependencies [fb25eb5]
  - @effect-app/fluent-extensions@0.116.4
  - @effect-app/infra-adapters@0.111.12
  - @effect-app/prelude@0.143.4

## 0.164.11

### Patch Changes

- Updated dependencies [34b8449]
  - @effect-app/fluent-extensions@0.116.3
  - @effect-app/infra-adapters@0.111.11
  - @effect-app/prelude@0.143.3

## 0.164.10

### Patch Changes

- Updated dependencies [67d4ec9]
  - @effect-app/fluent-extensions@0.116.2
  - @effect-app/infra-adapters@0.111.10
  - @effect-app/prelude@0.143.2

## 0.164.9

### Patch Changes

- Updated dependencies [bc98aeb]
  - @effect-app/schema@0.177.5
  - @effect-app/fluent-extensions@0.116.1
  - @effect-app/infra-adapters@0.111.9
  - @effect-app/prelude@0.143.1

## 0.164.8

### Patch Changes

- Updated dependencies [e6c8452]
  - @effect-app/fluent-extensions@0.116.0
  - @effect-app/prelude@0.143.0
  - @effect-app/core@0.121.0
  - @effect-app/infra-adapters@0.111.8
  - @effect-app/schema@0.177.4

## 0.164.7

### Patch Changes

- Updated dependencies [acbbe35]
  - @effect-app/schema@0.177.3
  - @effect-app/fluent-extensions@0.115.2
  - @effect-app/infra-adapters@0.111.7
  - @effect-app/prelude@0.142.3

## 0.164.6

### Patch Changes

- Updated dependencies [39cc9b0]
  - @effect-app/fluent-extensions@0.115.1
  - @effect-app/infra-adapters@0.111.6
  - @effect-app/prelude@0.142.2

## 0.164.5

### Patch Changes

- Updated dependencies [78de0f5]
  - @effect-app/prelude@0.142.1
  - @effect-app/infra-adapters@0.111.5

## 0.164.4

### Patch Changes

- Updated dependencies [b51e7b3]
  - @effect-app/fluent-extensions@0.115.0
  - @effect-app/prelude@0.142.0
  - @effect-app/infra-adapters@0.111.4

## 0.164.3

### Patch Changes

- Updated dependencies [6806433]
  - @effect-app/fluent-extensions@0.114.3
  - @effect-app/infra-adapters@0.111.3
  - @effect-app/prelude@0.141.3

## 0.164.2

### Patch Changes

- Updated dependencies [f28cec3]
  - @effect-app/fluent-extensions@0.114.2
  - @effect-app/infra-adapters@0.111.2
  - @effect-app/prelude@0.141.2

## 0.164.1

### Patch Changes

- Updated dependencies [6de437e]
  - @effect-app/fluent-extensions@0.114.1
  - @effect-app/infra-adapters@0.111.1
  - @effect-app/prelude@0.141.1

## 0.164.0

### Minor Changes

- 72e0db6: package updates

### Patch Changes

- Updated dependencies [72e0db6]
  - @effect-app/fluent-extensions@0.114.0
  - @effect-app/infra-adapters@0.111.0
  - @effect-app/prelude@0.141.0
  - @effect-app/core@0.120.0
  - @effect-app/schema@0.177.2

## 0.163.5

### Patch Changes

- Updated dependencies [e66dbfc]
  - @effect-app/fluent-extensions@0.113.13
  - @effect-app/infra-adapters@0.110.8
  - @effect-app/prelude@0.140.8

## 0.163.4

### Patch Changes

- Updated dependencies [6677889]
  - @effect-app/fluent-extensions@0.113.12
  - @effect-app/schema@0.177.1
  - @effect-app/infra-adapters@0.110.7
  - @effect-app/prelude@0.140.7

## 0.163.3

### Patch Changes

- Updated dependencies [78982c7]
  - @effect-app/fluent-extensions@0.113.11
  - @effect-app/infra-adapters@0.110.6
  - @effect-app/prelude@0.140.6

## 0.163.2

### Patch Changes

- Updated dependencies [928dfc8]
  - @effect-app/fluent-extensions@0.113.10
  - @effect-app/infra-adapters@0.110.5
  - @effect-app/prelude@0.140.5

## 0.163.1

### Patch Changes

- Updated dependencies [2ab1f78]
  - @effect-app/fluent-extensions@0.113.9
  - @effect-app/infra-adapters@0.110.4
  - @effect-app/prelude@0.140.4

## 0.163.0

### Minor Changes

- 287c4e6: feat: include omit/pick on class.

### Patch Changes

- Updated dependencies [287c4e6]
  - @effect-app/schema@0.177.0
  - @effect-app/fluent-extensions@0.113.8
  - @effect-app/infra-adapters@0.110.3
  - @effect-app/prelude@0.140.3

## 0.162.2

### Patch Changes

- Updated dependencies [bff7d58]
  - @effect-app/schema@0.176.2
  - @effect-app/fluent-extensions@0.113.7
  - @effect-app/infra-adapters@0.110.2
  - @effect-app/prelude@0.140.2

## 0.162.1

### Patch Changes

- Updated dependencies [f7da591]
  - @effect-app/schema@0.176.1
  - @effect-app/fluent-extensions@0.113.6
  - @effect-app/infra-adapters@0.110.1
  - @effect-app/prelude@0.140.1

## 0.162.0

### Minor Changes

- 76c89b8: cleanup exts

### Patch Changes

- Updated dependencies [76c89b8]
- Updated dependencies [76c89b8]
  - @effect-app/schema@0.176.0
  - @effect-app/infra-adapters@0.110.0
  - @effect-app/prelude@0.140.0
  - @effect-app/core@0.119.0
  - @effect-app/fluent-extensions@0.113.5

## 0.161.0

### Minor Changes

- 2ccca0f: update exts

### Patch Changes

- Updated dependencies [ad46a20]
- Updated dependencies [40d51e4]
- Updated dependencies [2ccca0f]
  - @effect-app/schema@0.175.0
  - @effect-app/prelude@0.139.0
  - @effect-app/infra-adapters@0.109.2

## 0.160.1

### Patch Changes

- Updated dependencies [b487764]
  - @effect-app/prelude@0.138.0
  - @effect-app/infra-adapters@0.109.1

## 0.160.0

### Minor Changes

- 465afb5: fix: Schema functions should use ParseError variants

### Patch Changes

- Updated dependencies [465afb5]
  - @effect-app/core@0.118.0
  - @effect-app/infra-adapters@0.109.0
  - @effect-app/prelude@0.137.0
  - @effect-app/schema@0.174.0

## 0.159.0

### Minor Changes

- f01680a: update packages
- 349d358: improve support for schemas with R.

### Patch Changes

- ebcd0dc: update packages
- Updated dependencies [ebcd0dc]
- Updated dependencies [f01680a]
- Updated dependencies [349d358]
  - @effect-app/infra-adapters@0.108.0
  - @effect-app/prelude@0.136.0
  - @effect-app/schema@0.173.0

## 0.158.1

### Patch Changes

- 0a898f8: update packages
- Updated dependencies [0a898f8]
- Updated dependencies [744e5fc]
  - @effect-app/infra-adapters@0.107.1
  - @effect-app/prelude@0.135.0
  - @effect-app/schema@0.172.1

## 0.158.0

### Minor Changes

- 449b343: update packages

### Patch Changes

- Updated dependencies [449b343]
- Updated dependencies [d103a32]
  - @effect-app/infra-adapters@0.107.0
  - @effect-app/prelude@0.134.0
  - @effect-app/schema@0.172.0

## 0.157.2

### Patch Changes

- 86d4995: enable concurrency

## 0.157.1

### Patch Changes

- e6c78d1: fix

## 0.157.0

### Minor Changes

- e087ee5: feat: allow schemas with R in Repositories, when context provided at creation.

## 0.156.0

### Minor Changes

- 2fd03d3: update packages

### Patch Changes

- Updated dependencies [2fd03d3]
  - @effect-app/infra-adapters@0.106.0
  - @effect-app/prelude@0.133.0
  - @effect-app/schema@0.171.0
  - @effect-app/core@0.117.0

## 0.155.1

### Patch Changes

- Updated dependencies [c80a6bb]
  - @effect-app/prelude@0.132.1
  - @effect-app/infra-adapters@0.105.1

## 0.155.0

### Minor Changes

- 99f79ab: update packages
- cd25b5f: improve: typed error handling

### Patch Changes

- Updated dependencies [99f79ab]
- Updated dependencies [cd25b5f]
  - @effect-app/infra-adapters@0.105.0
  - @effect-app/prelude@0.132.0
  - @effect-app/schema@0.170.0
  - @effect-app/core@0.116.0

## 0.154.7

### Patch Changes

- 2161203: fix union id encode

## 0.154.6

### Patch Changes

- Updated dependencies [352d57c]
  - @effect-app/prelude@0.131.0
  - @effect-app/infra-adapters@0.104.13

## 0.154.5

### Patch Changes

- Updated dependencies [17dbbff]
  - @effect-app/schema@0.169.3
  - @effect-app/infra-adapters@0.104.12
  - @effect-app/prelude@0.130.5

## 0.154.4

### Patch Changes

- Updated dependencies [578e25c]
  - @effect-app/prelude@0.130.4
  - @effect-app/schema@0.169.2
  - @effect-app/infra-adapters@0.104.11

## 0.154.3

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.130.3
  - @effect-app/infra-adapters@0.104.10

## 0.154.2

### Patch Changes

- Updated dependencies [f5d1644]
  - @effect-app/prelude@0.130.2
  - @effect-app/infra-adapters@0.104.9

## 0.154.1

### Patch Changes

- Updated dependencies [cb62aaa]
  - @effect-app/schema@0.169.1
  - @effect-app/infra-adapters@0.104.8
  - @effect-app/prelude@0.130.1

## 0.154.0

### Minor Changes

- 1832f49: add auto method support

### Patch Changes

- Updated dependencies [1832f49]
  - @effect-app/prelude@0.130.0
  - @effect-app/schema@0.169.0
  - @effect-app/infra-adapters@0.104.7

## 0.153.6

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.129.0
  - @effect-app/schema@0.168.0
  - @effect-app/infra-adapters@0.104.6

## 0.153.5

### Patch Changes

- Updated dependencies [7db2745]
  - @effect-app/prelude@0.128.2
  - @effect-app/infra-adapters@0.104.5

## 0.153.4

### Patch Changes

- Updated dependencies [f725d15]
  - @effect-app/prelude@0.128.1
  - @effect-app/infra-adapters@0.104.4

## 0.153.3

### Patch Changes

- Updated dependencies [5786fb6]
  - @effect-app/prelude@0.128.0
  - @effect-app/infra-adapters@0.104.3

## 0.153.2

### Patch Changes

- Updated dependencies [690624e]
  - @effect-app/schema@0.167.0
  - @effect-app/infra-adapters@0.104.2
  - @effect-app/prelude@0.127.2

## 0.153.1

### Patch Changes

- Updated dependencies [9780ef0]
  - @effect-app/prelude@0.127.1
  - @effect-app/infra-adapters@0.104.1

## 0.153.0

### Minor Changes

- a30db88: update packages

### Patch Changes

- Updated dependencies [a30db88]
- Updated dependencies [b454cd7]
  - @effect-app/infra-adapters@0.104.0
  - @effect-app/prelude@0.127.0
  - @effect-app/schema@0.166.0
  - @effect-app/core@0.115.0

## 0.152.0

### Minor Changes

- ed813b4: update packages

### Patch Changes

- Updated dependencies [ed813b4]
  - @effect-app/infra-adapters@0.103.0
  - @effect-app/prelude@0.126.0
  - @effect-app/schema@0.165.0

## 0.151.0

### Minor Changes

- 3eb4057: update packages

### Patch Changes

- Updated dependencies [3eb4057]
  - @effect-app/infra-adapters@0.102.0
  - @effect-app/prelude@0.125.0
  - @effect-app/schema@0.164.0
  - @effect-app/core@0.114.0

## 0.150.0

### Minor Changes

- 051bad7: override reasonable Email/PhoneNumber

### Patch Changes

- Updated dependencies [051bad7]
  - @effect-app/infra-adapters@0.101.0
  - @effect-app/prelude@0.124.0
  - @effect-app/core@0.113.0
  - @effect-app/schema@0.163.1

## 0.149.0

### Minor Changes

- 4c915ea: update packages

### Patch Changes

- Updated dependencies [4c915ea]
  - @effect-app/infra-adapters@0.100.0
  - @effect-app/prelude@0.123.0
  - @effect-app/schema@0.163.0
  - @effect-app/core@0.112.0

## 0.148.2

### Patch Changes

- 2d255ca: fix Operations

## 0.148.1

### Patch Changes

- Updated dependencies [e356144]
  - @effect-app/schema@0.162.1
  - @effect-app/infra-adapters@0.99.1
  - @effect-app/prelude@0.122.1

## 0.148.0

### Minor Changes

- b3ef760: improve jwt

### Patch Changes

- 8614727: parseJwt

## 0.147.0

### Minor Changes

- fix exts

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.111.0
  - @effect-app/infra-adapters@0.99.0
  - @effect-app/prelude@0.122.0
  - @effect-app/schema@0.162.0

## 0.146.0

### Minor Changes

- e2b5df8: revert workaround

### Patch Changes

- Updated dependencies [e2b5df8]
  - @effect-app/infra-adapters@0.98.0
  - @effect-app/prelude@0.121.0
  - @effect-app/schema@0.161.0
  - @effect-app/core@0.110.0

## 0.145.0

### Minor Changes

- efa846c: improve: class workaround

### Patch Changes

- Updated dependencies [efa846c]
  - @effect-app/infra-adapters@0.97.0
  - @effect-app/prelude@0.120.0
  - @effect-app/schema@0.160.0
  - @effect-app/core@0.109.0

## 0.144.3

### Patch Changes

- fix id

## 0.144.2

### Patch Changes

- Updated dependencies [d3bc95b]
  - @effect-app/prelude@0.119.2
  - @effect-app/infra-adapters@0.96.2

## 0.144.1

### Patch Changes

- Updated dependencies [3936865]
  - @effect-app/schema@0.159.1
  - @effect-app/infra-adapters@0.96.1
  - @effect-app/prelude@0.119.1

## 0.144.0

### Minor Changes

- 4aaa360: update packages
- a64728d: update to latest Schema

### Patch Changes

- Updated dependencies [4aaa360]
- Updated dependencies [a64728d]
  - @effect-app/infra-adapters@0.96.0
  - @effect-app/prelude@0.119.0
  - @effect-app/schema@0.159.0
  - @effect-app/core@0.108.0

## 0.143.0

### Minor Changes

- 3ee1505: refactor: remove \_\_call extensions

### Patch Changes

- 6a4cd9b: update packages
- Updated dependencies [3ee1505]
  - @effect-app/infra-adapters@0.95.0
  - @effect-app/prelude@0.118.0
  - @effect-app/core@0.107.0
  - @effect-app/schema@0.158.1

## 0.142.1

### Patch Changes

- f09ee62: fix: namespace context map, to prevent overlapping ids to collide.

## 0.142.0

### Minor Changes

- 33dcf2e: update packages

### Patch Changes

- Updated dependencies [33dcf2e]
  - @effect-app/infra-adapters@0.94.0
  - @effect-app/prelude@0.117.0
  - @effect-app/schema@0.158.0
  - @effect-app/core@0.106.0

## 0.141.0

### Minor Changes

- 5fe664e: remove: tsplus operators

### Patch Changes

- Updated dependencies [5fe664e]
- Updated dependencies [fd233aa]
- Updated dependencies [afa98cf]
  - @effect-app/infra-adapters@0.93.0
  - @effect-app/core@0.105.0
  - @effect-app/prelude@0.116.1
  - @effect-app/schema@0.157.1

## 0.140.0

### Minor Changes

- e535d05: update packages

### Patch Changes

- Updated dependencies [e535d05]
  - @effect-app/infra-adapters@0.92.0
  - @effect-app/prelude@0.116.0
  - @effect-app/schema@0.157.0
  - @effect-app/core@0.104.0

## 0.139.1

### Patch Changes

- Updated dependencies [9049ccd]
  - @effect-app/prelude@0.115.0
  - @effect-app/core@0.103.0
  - @effect-app/infra-adapters@0.91.1
  - @effect-app/schema@0.156.1

## 0.139.0

### Minor Changes

- a894a63: update packages

### Patch Changes

- Updated dependencies [a894a63]
  - @effect-app/infra-adapters@0.91.0
  - @effect-app/prelude@0.114.0
  - @effect-app/schema@0.156.0
  - @effect-app/core@0.102.0

## 0.138.3

### Patch Changes

- d9ef5c7: fix wrong res ref

## 0.138.2

### Patch Changes

- Updated dependencies [4e2e01b]
  - @effect-app/prelude@0.113.0
  - @effect-app/infra-adapters@0.90.2

## 0.138.1

### Patch Changes

- Updated dependencies [59077e8]
  - @effect-app/prelude@0.112.1
  - @effect-app/infra-adapters@0.90.1

## 0.138.0

### Minor Changes

- 7945f38: update packages

### Patch Changes

- Updated dependencies [7945f38]
- Updated dependencies [bc5f735]
  - @effect-app/infra-adapters@0.90.0
  - @effect-app/prelude@0.112.0
  - @effect-app/schema@0.155.0
  - @effect-app/core@0.101.0

## 0.137.0

### Minor Changes

- 067274a: Update packages

### Patch Changes

- Updated dependencies [067274a]
  - @effect-app/infra-adapters@0.89.0
  - @effect-app/prelude@0.111.0
  - @effect-app/schema@0.154.0

## 0.136.0

### Minor Changes

- 63425a7: update packages

### Patch Changes

- Updated dependencies [63425a7]
  - @effect-app/infra-adapters@0.88.0
  - @effect-app/prelude@0.110.0
  - @effect-app/schema@0.153.0
  - @effect-app/core@0.100.0

## 0.135.7

### Patch Changes

- 5149791: fix ext

## 0.135.6

### Patch Changes

- bf41677: fix ext

## 0.135.5

### Patch Changes

- fix Positive->NonNegative
- Updated dependencies
  - @effect-app/prelude@0.109.3
  - @effect-app/infra-adapters@0.87.3

## 0.135.4

### Patch Changes

- dad447b: more union id

## 0.135.3

### Patch Changes

- 028d0ea: pick id from first union type

## 0.135.2

### Patch Changes

- Updated dependencies [4464df4]
  - @effect-app/prelude@0.109.2
  - @effect-app/infra-adapters@0.87.2

## 0.135.1

### Patch Changes

- Updated dependencies [fd85bed]
  - @effect-app/schema@0.152.1
  - @effect-app/infra-adapters@0.87.1
  - @effect-app/prelude@0.109.1

## 0.135.0

### Minor Changes

- 82f0f0d: update packages

### Patch Changes

- 285a889: fix drain schema type
- Updated dependencies [82f0f0d]
  - @effect-app/infra-adapters@0.87.0
  - @effect-app/prelude@0.109.0
  - @effect-app/schema@0.152.0
  - @effect-app/core@0.99.0

## 0.134.4

### Patch Changes

- Updated dependencies [153a19f]
  - @effect-app/core@0.98.1
  - @effect-app/infra-adapters@0.86.3
  - @effect-app/prelude@0.108.3
  - @effect-app/schema@0.151.2

## 0.134.3

### Patch Changes

- Updated dependencies [c8e7d1d]
  - @effect-app/prelude@0.108.2
  - @effect-app/infra-adapters@0.86.2

## 0.134.2

### Patch Changes

- 2d93be2: update infra

## 0.134.1

### Patch Changes

- 26e8e9f: improve: use meta info for request name
- Updated dependencies [26e8e9f]
- Updated dependencies [0f8297a]
  - @effect-app/prelude@0.108.1
  - @effect-app/schema@0.151.1
  - @effect-app/infra-adapters@0.86.1

## 0.134.0

### Minor Changes

- 2ea1e3c: update packages

### Patch Changes

- Updated dependencies [2ea1e3c]
  - @effect-app/infra-adapters@0.86.0
  - @effect-app/prelude@0.108.0
  - @effect-app/schema@0.151.0
  - @effect-app/core@0.98.0

## 0.133.12

### Patch Changes

- cf69a10: update for schema
- Updated dependencies [cf69a10]
  - @effect-app/schema@0.150.10
  - @effect-app/infra-adapters@0.85.11
  - @effect-app/prelude@0.107.11

## 0.133.11

### Patch Changes

- 5564b85: update packages
- Updated dependencies [5564b85]
  - @effect-app/infra-adapters@0.85.10
  - @effect-app/prelude@0.107.10
  - @effect-app/schema@0.150.9
  - @effect-app/core@0.97.3

## 0.133.10

### Patch Changes

- aaf2203: fix: jwt can fail

## 0.133.9

### Patch Changes

- Updated dependencies [f8b45b9]
  - @effect-app/prelude@0.107.9
  - @effect-app/schema@0.150.8
  - @effect-app/infra-adapters@0.85.9

## 0.133.8

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.150.7
  - @effect-app/infra-adapters@0.85.8
  - @effect-app/prelude@0.107.8

## 0.133.7

### Patch Changes

- Updated dependencies [a72f796]
  - @effect-app/schema@0.150.6
  - @effect-app/infra-adapters@0.85.7
  - @effect-app/prelude@0.107.7

## 0.133.6

### Patch Changes

- c615f35: update packages
- Updated dependencies [c615f35]
  - @effect-app/infra-adapters@0.85.6
  - @effect-app/prelude@0.107.6
  - @effect-app/core@0.97.2
  - @effect-app/schema@0.150.5

## 0.133.5

### Patch Changes

- Updated dependencies [d9034fe]
  - @effect-app/schema@0.150.4
  - @effect-app/infra-adapters@0.85.5
  - @effect-app/prelude@0.107.5

## 0.133.4

### Patch Changes

- Updated dependencies [38f3367]
  - @effect-app/prelude@0.107.4
  - @effect-app/infra-adapters@0.85.4

## 0.133.3

### Patch Changes

- Updated dependencies [6a5591a]
  - @effect-app/schema@0.150.3
  - @effect-app/infra-adapters@0.85.3
  - @effect-app/prelude@0.107.3

## 0.133.2

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.97.1
  - @effect-app/infra-adapters@0.85.2
  - @effect-app/prelude@0.107.2
  - @effect-app/schema@0.150.2

## 0.133.1

### Patch Changes

- Updated dependencies [fd520f7]
  - @effect-app/prelude@0.107.1
  - @effect-app/schema@0.150.1
  - @effect-app/infra-adapters@0.85.1

## 0.133.0

### Minor Changes

- 640d24a: re-add basic routing
- 640d24a: update packages

### Patch Changes

- 640d24a: mm
- 640d24a: clean
- 640d24a: cleanup
- 640d24a: fix type
- 640d24a: update
- 640d24a: cleanup schema ext
- 640d24a: improve: use equals in getFirstById, in case Id is a complex type.
- 640d24a: updates
- 640d24a: S
- 640d24a: re-add routing
- 640d24a: arb gen
- 640d24a: err
- 640d24a: improve
- 640d24a: update schema
- 640d24a: cl
- 640d24a: update packages
- 640d24a: ext
- 640d24a: improve rc
- 640d24a: typo
- 640d24a: arbs
- 640d24a: use schema fork
- 640d24a: cleanup errors and use decodeSyc over parseSync
- 640d24a: update packages
- 640d24a: typo
- 640d24a: unconstrain T["id"] from string
- 640d24a: update packages
- 640d24a: fix struct schema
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
  - @effect-app/infra-adapters@0.85.0
  - @effect-app/schema@0.150.0
  - @effect-app/prelude@0.107.0
  - @effect-app/core@0.97.0

## 0.133.0-next.54

### Patch Changes

- d2bc3ac: update schema
- Updated dependencies [d2bc3ac]
  - @effect-app/infra-adapters@0.85.0-next.45
  - @effect-app/prelude@0.107.0-next.45
  - @effect-app/schema@0.150.0-next.30

## 0.133.0-next.53

### Patch Changes

- update packages
- Updated dependencies
  - @effect-app/infra-adapters@0.85.0-next.44
  - @effect-app/prelude@0.107.0-next.44
  - @effect-app/schema@0.150.0-next.29
  - @effect-app/core@0.97.0-next.8

## 0.133.0-next.52

### Patch Changes

- 19dc3b1: ext
- Updated dependencies [19dc3b1]
  - @effect-app/prelude@0.107.0-next.43
  - @effect-app/schema@0.150.0-next.28
  - @effect-app/infra-adapters@0.85.0-next.43

## 0.133.0-next.51

### Patch Changes

- 6208553: re-add routing

## 0.133.0-next.50

### Patch Changes

- Updated dependencies [09ed839]
  - @effect-app/prelude@0.107.0-next.42
  - @effect-app/infra-adapters@0.85.0-next.42

## 0.133.0-next.49

### Patch Changes

- b64df74: typo

## 0.133.0-next.48

### Patch Changes

- 2234388: typo

## 0.133.0-next.47

### Patch Changes

- 0bc4207: arb gen
- b6d4272: update packages
- Updated dependencies [0bc4207]
- Updated dependencies [b6d4272]
  - @effect-app/schema@0.150.0-next.27
  - @effect-app/infra-adapters@0.85.0-next.41
  - @effect-app/prelude@0.107.0-next.41
  - @effect-app/core@0.97.0-next.7

## 0.133.0-next.46

### Patch Changes

- d2027ce: err

## 0.133.0-next.45

### Patch Changes

- 2d4313e: fix type

## 0.133.0-next.44

### Patch Changes

- 14b33a9: cleanup errors and use decodeSyc over parseSync
- Updated dependencies [14b33a9]
  - @effect-app/prelude@0.107.0-next.40
  - @effect-app/schema@0.150.0-next.26
  - @effect-app/infra-adapters@0.85.0-next.40

## 0.133.0-next.43

### Patch Changes

- Updated dependencies [aa1b654]
  - @effect-app/schema@0.150.0-next.25
  - @effect-app/infra-adapters@0.85.0-next.39
  - @effect-app/prelude@0.107.0-next.39

## 0.133.0-next.42

### Patch Changes

- Updated dependencies [64793a8]
  - @effect-app/prelude@0.107.0-next.38
  - @effect-app/infra-adapters@0.85.0-next.38

## 0.133.0-next.41

### Patch Changes

- bdda76c: fix struct schema

## 0.133.0-next.40

### Patch Changes

- c51842b: improve: use equals in getFirstById, in case Id is a complex type.
- 9e151ed: update packages
- Updated dependencies [9e151ed]
  - @effect-app/infra-adapters@0.85.0-next.37
  - @effect-app/prelude@0.107.0-next.37
  - @effect-app/schema@0.150.0-next.24
  - @effect-app/core@0.97.0-next.6

## 0.133.0-next.39

### Patch Changes

- 96bb18f: unconstrain T["id"] from string

## 0.133.0-next.38

### Patch Changes

- Updated dependencies [6b89c27]
  - @effect-app/core@0.97.0-next.5
  - @effect-app/infra-adapters@0.85.0-next.36
  - @effect-app/prelude@0.107.0-next.36
  - @effect-app/schema@0.150.0-next.23

## 0.133.0-next.37

### Patch Changes

- Updated dependencies [169c159]
  - @effect-app/prelude@0.107.0-next.35
  - @effect-app/schema@0.150.0-next.22
  - @effect-app/infra-adapters@0.85.0-next.35

## 0.133.0-next.36

### Patch Changes

- Updated dependencies [b46e30d]
  - @effect-app/prelude@0.107.0-next.34
  - @effect-app/infra-adapters@0.85.0-next.34

## 0.133.0-next.35

### Patch Changes

- Updated dependencies [c57bb66]
  - @effect-app/schema@0.150.0-next.21
  - @effect-app/infra-adapters@0.85.0-next.33
  - @effect-app/prelude@0.107.0-next.33

## 0.133.0-next.34

### Patch Changes

- 735dea9: improve rc
- Updated dependencies [735dea9]
  - @effect-app/prelude@0.107.0-next.32
  - @effect-app/infra-adapters@0.85.0-next.32

## 0.133.0-next.33

### Patch Changes

- 21482c6: cl
- Updated dependencies [21482c6]
  - @effect-app/prelude@0.107.0-next.31
  - @effect-app/infra-adapters@0.85.0-next.31

## 0.133.0-next.32

### Patch Changes

- Updated dependencies [eab24be]
  - @effect-app/prelude@0.107.0-next.30
  - @effect-app/infra-adapters@0.85.0-next.30

## 0.133.0-next.31

### Patch Changes

- Updated dependencies [def06a7]
  - @effect-app/prelude@0.107.0-next.29
  - @effect-app/infra-adapters@0.85.0-next.29

## 0.133.0-next.30

### Patch Changes

- Updated dependencies [eb31797]
  - @effect-app/prelude@0.107.0-next.28
  - @effect-app/infra-adapters@0.85.0-next.28

## 0.133.0-next.29

### Patch Changes

- Updated dependencies [65696a6]
  - @effect-app/prelude@0.107.0-next.27
  - @effect-app/infra-adapters@0.85.0-next.27

## 0.133.0-next.28

### Patch Changes

- 777162f: improve
- Updated dependencies [777162f]
  - @effect-app/prelude@0.107.0-next.26
  - @effect-app/schema@0.150.0-next.20
  - @effect-app/infra-adapters@0.85.0-next.26

## 0.133.0-next.27

### Patch Changes

- Updated dependencies [0776693]
  - @effect-app/prelude@0.107.0-next.25
  - @effect-app/infra-adapters@0.85.0-next.25

## 0.133.0-next.26

### Patch Changes

- Updated dependencies [68eaf52]
  - @effect-app/prelude@0.107.0-next.24
  - @effect-app/infra-adapters@0.85.0-next.24

## 0.133.0-next.25

### Patch Changes

- Updated dependencies [ca927a5]
  - @effect-app/schema@0.150.0-next.19
  - @effect-app/infra-adapters@0.85.0-next.23
  - @effect-app/prelude@0.107.0-next.23

## 0.133.0-next.24

### Patch Changes

- Updated dependencies [5f62f5a]
  - @effect-app/prelude@0.107.0-next.22
  - @effect-app/schema@0.150.0-next.18
  - @effect-app/infra-adapters@0.85.0-next.22

## 0.133.0-next.23

### Patch Changes

- Updated dependencies [53d4b3e]
  - @effect-app/schema@0.150.0-next.17
  - @effect-app/infra-adapters@0.85.0-next.21
  - @effect-app/prelude@0.107.0-next.21

## 0.133.0-next.22

### Patch Changes

- Updated dependencies [63d4549]
  - @effect-app/schema@0.150.0-next.16
  - @effect-app/infra-adapters@0.85.0-next.20
  - @effect-app/prelude@0.107.0-next.20

## 0.133.0-next.21

### Patch Changes

- b19ce70: S
- Updated dependencies [b19ce70]
  - @effect-app/prelude@0.107.0-next.19
  - @effect-app/infra-adapters@0.85.0-next.19

## 0.133.0-next.20

### Patch Changes

- Updated dependencies [92ff6b9]
  - @effect-app/prelude@0.107.0-next.18
  - @effect-app/schema@0.150.0-next.15
  - @effect-app/infra-adapters@0.85.0-next.18

## 0.133.0-next.19

### Patch Changes

- Updated dependencies [c234016]
  - @effect-app/schema@0.150.0-next.14
  - @effect-app/infra-adapters@0.85.0-next.17
  - @effect-app/prelude@0.107.0-next.17

## 0.133.0-next.18

### Patch Changes

- Updated dependencies [5d53b26]
  - @effect-app/infra-adapters@0.85.0-next.16
  - @effect-app/schema@0.150.0-next.13
  - @effect-app/prelude@0.107.0-next.16

## 0.133.0-next.17

### Patch Changes

- Updated dependencies [147bc14]
  - @effect-app/schema@0.150.0-next.12
  - @effect-app/infra-adapters@0.85.0-next.15
  - @effect-app/prelude@0.107.0-next.15

## 0.133.0-next.16

### Patch Changes

- Updated dependencies [660d57a]
  - @effect-app/schema@0.150.0-next.11
  - @effect-app/infra-adapters@0.85.0-next.14
  - @effect-app/prelude@0.107.0-next.14

## 0.133.0-next.15

### Patch Changes

- 20076e0: update
- Updated dependencies [20076e0]
  - @effect-app/infra-adapters@0.85.0-next.13
  - @effect-app/prelude@0.107.0-next.13
  - @effect-app/schema@0.150.0-next.10

## 0.133.0-next.14

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.97.0-next.4
  - @effect-app/infra-adapters@0.85.0-next.12
  - @effect-app/prelude@0.107.0-next.12
  - @effect-app/schema@0.150.0-next.9

## 0.133.0-next.13

### Patch Changes

- ac35466: use schema fork
- Updated dependencies [ac35466]
  - @effect-app/infra-adapters@0.85.0-next.11
  - @effect-app/prelude@0.107.0-next.11
  - @effect-app/schema@0.150.0-next.8

## 0.133.0-next.12

### Patch Changes

- Updated dependencies [4f8ade3]
  - @effect-app/core@0.97.0-next.3
  - @effect-app/infra-adapters@0.85.0-next.10
  - @effect-app/prelude@0.107.0-next.10
  - @effect-app/schema@0.150.0-next.7

## 0.133.0-next.11

### Patch Changes

- Updated dependencies [8897586]
  - @effect-app/schema@0.150.0-next.6
  - @effect-app/infra-adapters@0.85.0-next.9
  - @effect-app/prelude@0.107.0-next.9

## 0.133.0-next.10

### Patch Changes

- c550ee5: updates
- Updated dependencies [c550ee5]
  - @effect-app/infra-adapters@0.85.0-next.8
  - @effect-app/prelude@0.107.0-next.8
  - @effect-app/schema@0.150.0-next.5
  - @effect-app/core@0.97.0-next.2

## 0.133.0-next.9

### Patch Changes

- 82b3ca0: mm
- Updated dependencies [82b3ca0]
  - @effect-app/prelude@0.107.0-next.7
  - @effect-app/infra-adapters@0.85.0-next.7

## 0.133.0-next.8

### Patch Changes

- Updated dependencies [ace7afb]
  - @effect-app/schema@0.150.0-next.4
  - @effect-app/infra-adapters@0.85.0-next.6
  - @effect-app/prelude@0.107.0-next.6

## 0.133.0-next.7

### Patch Changes

- 1e8ce37: arbs

## 0.133.0-next.6

### Patch Changes

- 3320864: cleanup schema ext
- Updated dependencies [3320864]
  - @effect-app/infra-adapters@0.85.0-next.5
  - @effect-app/prelude@0.107.0-next.5
  - @effect-app/schema@0.150.0-next.3

## 0.133.0-next.5

### Patch Changes

- Updated dependencies [fde3e90]
  - @effect-app/schema@0.150.0-next.2
  - @effect-app/core@0.97.0-next.1
  - @effect-app/infra-adapters@0.85.0-next.4
  - @effect-app/prelude@0.107.0-next.4

## 0.133.0-next.4

### Minor Changes

- eb3bbc2: re-add basic routing

## 0.133.0-next.3

### Patch Changes

- 3d9e1ab: clean
- Updated dependencies [3d9e1ab]
- Updated dependencies [47d0151]
  - @effect-app/prelude@0.107.0-next.3
  - @effect-app/infra-adapters@0.85.0-next.3

## 0.133.0-next.2

### Patch Changes

- Updated dependencies [c3de47e]
  - @effect-app/prelude@0.107.0-next.2
  - @effect-app/infra-adapters@0.85.0-next.2

## 0.133.0-next.1

### Patch Changes

- bd2130b: cleanup
- Updated dependencies [bd2130b]
  - @effect-app/infra-adapters@0.85.0-next.1
  - @effect-app/prelude@0.107.0-next.1
  - @effect-app/schema@0.150.0-next.1

## 0.133.0-next.0

### Minor Changes

- 87a6ac2: update packages

### Patch Changes

- Updated dependencies [87a6ac2]
  - @effect-app/infra-adapters@0.85.0-next.0
  - @effect-app/prelude@0.107.0-next.0
  - @effect-app/schema2@0.1.0-next.0
  - @effect-app/core@0.97.0-next.0

## 0.132.2

### Patch Changes

- 1d3a339: fix scope

## 0.132.1

### Patch Changes

- efb854a: update packages
- Updated dependencies [efb854a]
  - @effect-app/infra-adapters@0.84.1
  - @effect-app/prelude@0.106.1
  - @effect-app/schema@0.90.1
  - @effect-app/core@0.96.1

## 0.132.0

### Minor Changes

- 4330242: improve: TagClass

### Patch Changes

- Updated dependencies [4330242]
  - @effect-app/infra-adapters@0.84.0
  - @effect-app/prelude@0.106.0

## 0.131.0

### Minor Changes

- c6efdeb: update packages

### Patch Changes

- Updated dependencies [c6efdeb]
  - @effect-app/infra-adapters@0.83.0
  - @effect-app/prelude@0.105.0
  - @effect-app/schema@0.90.0
  - @effect-app/core@0.96.0

## 0.130.1

### Patch Changes

- cf6ae3c: update packages
- Updated dependencies [cf6ae3c]
  - @effect-app/prelude@0.104.1
  - @effect-app/schema@0.89.1
  - @effect-app/core@0.95.1
  - @effect-app/infra-adapters@0.82.1

## 0.130.0

### Minor Changes

- 46bd7be: update packages

### Patch Changes

- Updated dependencies [46bd7be]
  - @effect-app/infra-adapters@0.82.0
  - @effect-app/prelude@0.104.0
  - @effect-app/schema@0.89.0
  - @effect-app/core@0.95.0

## 0.129.3

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.94.2
  - @effect-app/infra-adapters@0.81.2
  - @effect-app/prelude@0.103.2
  - @effect-app/schema@0.88.3

## 0.129.2

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.94.1
  - @effect-app/infra-adapters@0.81.1
  - @effect-app/prelude@0.103.1
  - @effect-app/schema@0.88.2

## 0.129.1

### Patch Changes

- Updated dependencies [92d7e37]
- Updated dependencies
  - @effect-app/infra-adapters@0.81.0
  - @effect-app/prelude@0.103.0
  - @effect-app/core@0.94.0
  - @effect-app/schema@0.88.1

## 0.129.0

### Minor Changes

- bump

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.93.0
  - @effect-app/infra-adapters@0.80.0
  - @effect-app/prelude@0.102.0
  - @effect-app/schema@0.88.0

## 0.128.5

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.87.10
  - @effect-app/infra-adapters@0.79.1
  - @effect-app/prelude@0.101.1

## 0.128.4

### Patch Changes

- Updated dependencies [67eb741]
  - @effect-app/infra-adapters@0.79.0
  - @effect-app/prelude@0.101.0
  - @effect-app/core@0.92.0
  - @effect-app/schema@0.87.9

## 0.128.3

### Patch Changes

- fd0efc3: fup

## 0.128.2

### Patch Changes

- 4b35d59: query one fix

## 0.128.1

### Patch Changes

- Updated dependencies [7f447d3]
  - @effect-app/infra-adapters@0.78.1
  - @effect-app/prelude@0.100.1
  - @effect-app/core@0.91.1
  - @effect-app/schema@0.87.8

## 0.128.0

### Minor Changes

- a9e594b: improve: Memory Store will limit items to max 100 to mimic Cosmos.

## 0.127.0

### Minor Changes

- ad8154a: update packages

### Patch Changes

- Updated dependencies [ad8154a]
  - @effect-app/infra-adapters@0.78.0
  - @effect-app/prelude@0.100.0
  - @effect-app/core@0.91.0
  - @effect-app/schema@0.87.7

## 0.126.3

### Patch Changes

- fix typo

## 0.126.2

### Patch Changes

- 7f06f72: chore: use namespace as sub-directory

## 0.126.1

### Patch Changes

- f33d0a1: feat: change request path to extends from `/${string}` for platform alignment
- Updated dependencies [f33d0a1]
  - @effect-app/prelude@0.99.1
  - @effect-app/schema@0.87.6
  - @effect-app/infra-adapters@0.77.1

## 0.126.0

### Minor Changes

- 67017cb: feat: add support for basic default values

## 0.125.0

### Minor Changes

- f20991e: update packages

### Patch Changes

- Updated dependencies [f20991e]
  - @effect-app/infra-adapters@0.77.0
  - @effect-app/prelude@0.99.0
  - @effect-app/core@0.90.0
  - @effect-app/schema@0.87.5

## 0.124.0

### Minor Changes

- 93b0fbc: feat: remove case insensitivity from all ops except `contains`, `ends-with`, `starts-with` and `not-` variants.

## 0.123.2

### Patch Changes

- Updated dependencies [687c313]
  - @effect-app/schema@0.87.4
  - @effect-app/infra-adapters@0.76.3
  - @effect-app/prelude@0.98.3

## 0.123.1

### Patch Changes

- Updated dependencies [fcfea25]
  - @effect-app/schema@0.87.3
  - @effect-app/infra-adapters@0.76.2
  - @effect-app/prelude@0.98.2

## 0.123.0

### Minor Changes

- 7e17126: feat: add queryAndSaveOnePure

## 0.122.10

### Patch Changes

- Updated dependencies [e468bd0]
  - @effect-app/schema@0.87.2
  - @effect-app/infra-adapters@0.76.1
  - @effect-app/prelude@0.98.1

## 0.122.9

### Patch Changes

- Updated dependencies [98fbdb3]
  - @effect-app/infra-adapters@0.76.0
  - @effect-app/prelude@0.98.0
  - @effect-app/core@0.89.0
  - @effect-app/schema@0.87.1

## 0.122.8

### Patch Changes

- Updated dependencies [8b90f25]
  - @effect-app/prelude@0.97.0
  - @effect-app/schema@0.87.0
  - @effect-app/infra-adapters@0.75.4

## 0.122.7

### Patch Changes

- Updated dependencies [c3c5877]
  - @effect-app/prelude@0.96.2
  - @effect-app/infra-adapters@0.75.3

## 0.122.6

### Patch Changes

- Updated dependencies [a5b77fc]
  - @effect-app/prelude@0.96.1
  - @effect-app/infra-adapters@0.75.2

## 0.122.5

### Patch Changes

- Updated dependencies [60ecffb]
  - @effect-app/prelude@0.96.0
  - @effect-app/schema@0.86.0
  - @effect-app/infra-adapters@0.75.1

## 0.122.4

### Patch Changes

- a4f9589: fup

## 0.122.3

### Patch Changes

- bump

## 0.122.2

### Patch Changes

- 93f51f3: fix memory query log

## 0.122.1

### Patch Changes

- Updated dependencies [fb332b4]
  - @effect-app/infra-adapters@0.75.0
  - @effect-app/prelude@0.95.0
  - @effect-app/schema@0.85.0
  - @effect-app/core@0.88.0

## 0.122.0

### Minor Changes

- 0069d09: Cleanup layers

### Patch Changes

- Updated dependencies [0069d09]
  - @effect-app/infra-adapters@0.74.0
  - @effect-app/prelude@0.94.0

## 0.121.2

### Patch Changes

- 7953122: fix cosmos typo and log

## 0.121.1

### Patch Changes

- e0a9587: fix: cosmos select query when using join

## 0.121.0

### Minor Changes

- e0bd51b: improve: lock select to QueryBuilder filter.

## 0.120.0

### Minor Changes

- a681ab6: update packages

### Patch Changes

- Updated dependencies [a681ab6]
  - @effect-app/infra-adapters@0.73.0
  - @effect-app/prelude@0.93.0
  - @effect-app/schema@0.84.0
  - @effect-app/core@0.87.0

## 0.119.0

### Minor Changes

- d70d1a5: feat: support more complex where queries with free AND/OR groups, as well as basic root level select projection

## 0.118.0

### Minor Changes

- ff34c5b: refactor: remove $ prefix from Filters members

## 0.117.0

### Minor Changes

- af6b7ee: remove: primitive filter extensions

### Patch Changes

- 59de181: feat: support not- starts-with, contains and ends-with

## 0.116.1

### Patch Changes

- b79b9ae: fix: support union

## 0.116.0

### Minor Changes

- 51fbe7d: refactor: simplify repository setup as most of the time we may just want jitM
- a9e8b8f: update packages

### Patch Changes

- Updated dependencies [169ccb0]
- Updated dependencies [a9e8b8f]
  - @effect-app/infra-adapters@0.72.0
  - @effect-app/core@0.86.0
  - @effect-app/prelude@0.92.0
  - @effect-app/schema@0.83.0

## 0.115.1

### Patch Changes

- Updated dependencies [3cf98d6]
  - @effect-app/schema@0.82.2
  - @effect-app/infra-adapters@0.71.2
  - @effect-app/prelude@0.91.1

## 0.115.0

### Minor Changes

- e0b2e24: fix: update for Secret

### Patch Changes

- Updated dependencies [e0b2e24]
  - @effect-app/prelude@0.91.0
  - @effect-app/core@0.85.0
  - @effect-app/infra-adapters@0.71.1
  - @effect-app/schema@0.82.1

## 0.114.0

### Minor Changes

- ac36723: update dependencies

### Patch Changes

- Updated dependencies [ac36723]
  - @effect-app/infra-adapters@0.71.0
  - @effect-app/prelude@0.90.0
  - @effect-app/schema@0.82.0
  - @effect-app/core@0.84.0

## 0.113.10

### Patch Changes

- Updated dependencies [da80c66]
  - @effect-app/prelude@0.89.0
  - @effect-app/schema@0.81.0
  - @effect-app/infra-adapters@0.70.11

## 0.113.9

### Patch Changes

- Updated dependencies [8235a1a]
  - @effect-app/core@0.83.3
  - @effect-app/infra-adapters@0.70.10
  - @effect-app/prelude@0.88.9
  - @effect-app/schema@0.80.6

## 0.113.8

### Patch Changes

- Updated dependencies [f6e1e15]
  - @effect-app/schema@0.80.5
  - @effect-app/infra-adapters@0.70.9
  - @effect-app/prelude@0.88.8

## 0.113.7

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.83.2
  - @effect-app/infra-adapters@0.70.8
  - @effect-app/prelude@0.88.7
  - @effect-app/schema@0.80.4

## 0.113.6

### Patch Changes

- Updated dependencies [8a81a8f]
  - @effect-app/core@0.83.1
  - @effect-app/infra-adapters@0.70.7
  - @effect-app/prelude@0.88.6
  - @effect-app/schema@0.80.3

## 0.113.5

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.83.0
  - @effect-app/infra-adapters@0.70.6
  - @effect-app/prelude@0.88.5
  - @effect-app/schema@0.80.2

## 0.113.4

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.82.1
  - @effect-app/infra-adapters@0.70.5
  - @effect-app/prelude@0.88.4
  - @effect-app/schema@0.80.1

## 0.113.3

### Patch Changes

- Updated dependencies [4012f97]
  - @effect-app/schema@0.80.0
  - @effect-app/core@0.82.0
  - @effect-app/infra-adapters@0.70.4
  - @effect-app/prelude@0.88.3

## 0.113.2

### Patch Changes

- 7f946cb: remove obsolete helpers
- Updated dependencies [7f946cb]
  - @effect-app/prelude@0.88.2
  - @effect-app/core@0.81.1
  - @effect-app/infra-adapters@0.70.3
  - @effect-app/schema@0.79.1

## 0.113.1

### Patch Changes

- 65886f2: fix type sigs
- Updated dependencies [65886f2]
  - @effect-app/prelude@0.88.1
  - @effect-app/infra-adapters@0.70.2

## 0.113.0

### Minor Changes

- 16ffb5e: class service/repo support andThen, drop flatMap

### Patch Changes

- Updated dependencies [16ffb5e]
  - @effect-app/prelude@0.88.0
  - @effect-app/infra-adapters@0.70.1

## 0.112.0

### Minor Changes

- align v

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.81.0
  - @effect-app/infra-adapters@0.70.0
  - @effect-app/prelude@0.87.0
  - @effect-app/schema@0.79.0

## 0.111.0

### Minor Changes

- align v

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.80.0
  - @effect-app/infra-adapters@0.69.0
  - @effect-app/prelude@0.86.0
  - @effect-app/schema@0.78.0

## 0.110.0

### Minor Changes

- 9309a1f: queue maker has drain constructor instead of drain function

### Patch Changes

- Updated dependencies [4627526]
  - @effect-app/prelude@0.85.5
  - @effect-app/infra-adapters@0.68.6

## 0.109.6

### Patch Changes

- bc8aa57: feat: Repo poor mans count

## 0.109.5

### Patch Changes

- Updated dependencies [081418b]
  - @effect-app/schema@0.77.1
  - @effect-app/infra-adapters@0.68.5
  - @effect-app/prelude@0.85.4

## 0.109.4

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.85.3
  - @effect-app/infra-adapters@0.68.4

## 0.109.3

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.85.2
  - @effect-app/infra-adapters@0.68.3

## 0.109.2

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.85.1
  - @effect-app/infra-adapters@0.68.2

## 0.109.1

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.85.0
  - @effect-app/schema@0.77.0
  - @effect-app/infra-adapters@0.68.1

## 0.109.0

### Minor Changes

- improve String schemas

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@0.68.0
  - @effect-app/prelude@0.84.0
  - @effect-app/schema@0.76.0

## 0.108.4

### Patch Changes

- Updated dependencies [fa908e8]
  - @effect-app/prelude@0.83.0
  - @effect-app/infra-adapters@0.67.9

## 0.108.3

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.75.3
  - @effect-app/infra-adapters@0.67.8
  - @effect-app/prelude@0.82.3

## 0.108.2

### Patch Changes

- Updated dependencies [086c2b1]
  - @effect-app/schema@0.75.2
  - @effect-app/infra-adapters@0.67.7
  - @effect-app/prelude@0.82.2

## 0.108.1

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.75.1
  - @effect-app/infra-adapters@0.67.6
  - @effect-app/prelude@0.82.1

## 0.108.0

### Minor Changes

- 68359de: more schema alignment

### Patch Changes

- Updated dependencies [68359de]
  - @effect-app/prelude@0.82.0
  - @effect-app/schema@0.75.0
  - @effect-app/infra-adapters@0.67.5

## 0.107.2

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.74.2
  - @effect-app/infra-adapters@0.67.4
  - @effect-app/prelude@0.81.2

## 0.107.1

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.74.1
  - @effect-app/infra-adapters@0.67.3
  - @effect-app/prelude@0.81.1

## 0.107.0

### Minor Changes

- 771d7e6: Fix model name

### Patch Changes

- Updated dependencies [771d7e6]
  - @effect-app/prelude@0.81.0
  - @effect-app/schema@0.74.0
  - @effect-app/infra-adapters@0.67.2

## 0.106.2

### Patch Changes

- fix infra

## 0.106.1

### Patch Changes

- af19954:
- Updated dependencies [af19954]
  - @effect-app/core@0.79.1
  - @effect-app/infra-adapters@0.67.1
  - @effect-app/prelude@0.80.1
  - @effect-app/schema@0.73.1

## 0.106.0

### Minor Changes

- 1f6b9a1: update packages

### Patch Changes

- Updated dependencies [1f6b9a1]
  - @effect-app/infra-adapters@0.67.0
  - @effect-app/prelude@0.80.0
  - @effect-app/schema@0.73.0
  - @effect-app/core@0.79.0

## 0.105.0

### Minor Changes

- c528c33: initial alignment of Schema with effect/schema

### Patch Changes

- Updated dependencies [c528c33]
  - @effect-app/infra-adapters@0.66.0
  - @effect-app/prelude@0.79.0
  - @effect-app/schema@0.72.0
  - @effect-app/core@0.78.0

## 0.104.4

### Patch Changes

- e0cde00: fix openapi typo

## 0.104.3

### Patch Changes

- Updated dependencies [d4a6be2]
  - @effect-app/prelude@0.78.2
  - @effect-app/infra-adapters@0.65.2

## 0.104.2

### Patch Changes

- Updated dependencies [4c9e60a]
  - @effect-app/prelude@0.78.1
  - @effect-app/infra-adapters@0.65.1

## 0.104.1

### Patch Changes

- 01dfa9d: add openapi bearer auth to spec

## 0.104.0

### Minor Changes

- da85f48: cleanup operators. add nonEmpty map variant

### Patch Changes

- Updated dependencies [7cdaf9d]
- Updated dependencies [ab7eddc]
- Updated dependencies [da85f48]
  - @effect-app/infra-adapters@0.65.0
  - @effect-app/prelude@0.78.0
  - @effect-app/core@0.77.0
  - @effect-app/schema@0.71.0

## 0.103.0

### Minor Changes

- d462c64: rename `apply` to `pipe` to align with Effect

### Patch Changes

- Updated dependencies [d462c64]
  - @effect-app/schema@0.70.0
  - @effect-app/core@0.76.0
  - @effect-app/infra-adapters@0.64.7
  - @effect-app/prelude@0.77.3

## 0.102.5

### Patch Changes

- Updated dependencies [26a3bc8]
  - @effect-app/schema@0.69.2
  - @effect-app/infra-adapters@0.64.6
  - @effect-app/prelude@0.77.2

## 0.102.4

### Patch Changes

- a4c0d552: add tel attr

## 0.102.3

### Patch Changes

- 5e32c256: improve request attribute logging

## 0.102.2

### Patch Changes

- a37810fc: fix: dont access CM on repo request

## 0.102.1

### Patch Changes

- Updated dependencies [9efeed84]
  - @effect-app/core@0.75.1
  - @effect-app/infra-adapters@0.64.5
  - @effect-app/prelude@0.77.1
  - @effect-app/schema@0.69.1

## 0.102.0

### Minor Changes

- 88f5695c: revert schema classes double as tag

### Patch Changes

- Updated dependencies [88f5695c]
  - @effect-app/prelude@0.77.0
  - @effect-app/schema@0.69.0
  - @effect-app/core@0.75.0
  - @effect-app/infra-adapters@0.64.4

## 0.101.0

### Minor Changes

- 46719cec: feat: schema classes double as Tag

### Patch Changes

- Updated dependencies [46719cec]
  - @effect-app/prelude@0.76.0
  - @effect-app/schema@0.68.0
  - @effect-app/core@0.74.0
  - @effect-app/infra-adapters@0.64.3

## 0.100.2

### Patch Changes

- Updated dependencies [5813c6b2]
  - @effect-app/core@0.73.1
  - @effect-app/infra-adapters@0.64.2
  - @effect-app/prelude@0.75.2
  - @effect-app/schema@0.67.2

## 0.100.1

### Patch Changes

- a644e7b5: fix methods exports
- Updated dependencies [a644e7b5]
  - @effect-app/prelude@0.75.1
  - @effect-app/schema@0.67.1
  - @effect-app/infra-adapters@0.64.1

## 0.100.0

### Minor Changes

- 6c180253: cleanup

### Patch Changes

- Updated dependencies [6c180253]
  - @effect-app/infra-adapters@0.64.0
  - @effect-app/prelude@0.75.0
  - @effect-app/schema@0.67.0
  - @effect-app/core@0.73.0

## 0.99.5

### Patch Changes

- Updated dependencies [f436ce54]
  - @effect-app/schema@0.66.0
  - @effect-app/infra-adapters@0.63.4
  - @effect-app/prelude@0.74.4

## 0.99.4

### Patch Changes

- 7ff1f6f9: update packages
- 04f6bafa: update packages
- Updated dependencies [7ff1f6f9]
- Updated dependencies [04f6bafa]
  - @effect-app/infra-adapters@0.63.3
  - @effect-app/prelude@0.74.3
  - @effect-app/core@0.72.1
  - @effect-app/schema@0.65.3

## 0.99.3

### Patch Changes

- Updated dependencies [07c0dbfc]
  - @effect-app/schema@0.65.2
  - @effect-app/infra-adapters@0.63.2
  - @effect-app/prelude@0.74.2

## 0.99.2

### Patch Changes

- add M

## 0.99.1

### Patch Changes

- Updated dependencies [a7a9f51f]
  - @effect-app/schema@0.65.1
  - @effect-app/infra-adapters@0.63.1
  - @effect-app/prelude@0.74.1

## 0.99.0

### Minor Changes

- 0a4bfbc7: update packages

### Patch Changes

- Updated dependencies [0a4bfbc7]
  - @effect-app/infra-adapters@0.63.0
  - @effect-app/prelude@0.74.0
  - @effect-app/schema@0.65.0
  - @effect-app/core@0.72.0

## 0.98.4

### Patch Changes

- 56583d9b: align span names
- Updated dependencies [baf5a2b7]
- Updated dependencies [56583d9b]
  - @effect-app/core@0.71.5
  - @effect-app/prelude@0.73.5
  - @effect-app/infra-adapters@0.62.3
  - @effect-app/schema@0.64.5

## 0.98.3

### Patch Changes

- update packages
- Updated dependencies
  - @effect-app/prelude@0.73.4
  - @effect-app/core@0.71.4
  - @effect-app/infra-adapters@0.62.2
  - @effect-app/schema@0.64.4

## 0.98.2

### Patch Changes

- 67dd115d: tag error types

## 0.98.1

### Patch Changes

- 99205b44: enhance platform
- Updated dependencies [99205b44]
  - @effect-app/infra-adapters@0.62.1
  - @effect-app/core@0.71.3
  - @effect-app/prelude@0.73.3
  - @effect-app/schema@0.64.3

## 0.98.0

### Minor Changes

- prepare for express cleanup

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@0.62.0

## 0.97.6

### Patch Changes

- 92bbcedd: fix typo

## 0.97.5

### Patch Changes

- fix type

## 0.97.4

### Patch Changes

- type

## 0.97.3

### Patch Changes

- 2155f02c: add type utility

## 0.97.2

### Patch Changes

- add helper

## 0.97.1

### Patch Changes

- fix type

## 0.97.0

### Minor Changes

- e9628e75: Cleanup Repository mess

### Patch Changes

- e9628e75: fix repository class type

## 0.96.1

### Patch Changes

- Updated dependencies [002cdb31]
  - @effect-app/infra-adapters@0.61.2
  - @effect-app/prelude@0.73.2
  - @effect-app/core@0.71.2
  - @effect-app/schema@0.64.2

## 0.96.0

### Minor Changes

- 54c5d3cb: feat: add changeFeed to Repository

### Patch Changes

- 868919c8: cleanup
- Updated dependencies [868919c8]
  - @effect-app/schema@0.64.1
  - @effect-app/core@0.71.1
  - @effect-app/infra-adapters@0.61.1
  - @effect-app/prelude@0.73.1

## 0.95.0

### Minor Changes

- 90af6a41: update packages

### Patch Changes

- Updated dependencies [90af6a41]
  - @effect-app/infra-adapters@0.61.0
  - @effect-app/prelude@0.73.0
  - @effect-app/schema@0.64.0
  - @effect-app/core@0.71.0

## 0.94.15

### Patch Changes

- de419614: enhance errors
- Updated dependencies [de419614]
  - @effect-app/prelude@0.72.9
  - @effect-app/infra-adapters@0.60.11

## 0.94.14

### Patch Changes

- ed346253: Improve NotLoggedInError
- Updated dependencies [ed346253]
- Updated dependencies [9003d920]
  - @effect-app/prelude@0.72.8
  - @effect-app/infra-adapters@0.60.10

## 0.94.13

### Patch Changes

- reduce span noise

## 0.94.12

### Patch Changes

- improve span

## 0.94.11

### Patch Changes

- Updated dependencies [ff54e102]
  - @effect-app/infra-adapters@0.60.9
  - @effect-app/prelude@0.72.7
  - @effect-app/core@0.70.2
  - @effect-app/schema@0.63.2

## 0.94.10

### Patch Changes

- Updated dependencies [ef626697]
  - @effect-app/prelude@0.72.6
  - @effect-app/infra-adapters@0.60.8

## 0.94.9

### Patch Changes

- 3b33ecee: enable span update on rc update

## 0.94.8

### Patch Changes

- 60615760: cleanup
- Updated dependencies [60615760]
  - @effect-app/prelude@0.72.5
  - @effect-app/infra-adapters@0.60.7

## 0.94.7

### Patch Changes

- 2c791991: improve spans

## 0.94.6

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.72.4
  - @effect-app/infra-adapters@0.60.6

## 0.94.5

### Patch Changes

- f03b6b48: fix
- Updated dependencies [f03b6b48]
  - @effect-app/prelude@0.72.3
  - @effect-app/infra-adapters@0.60.5

## 0.94.4

### Patch Changes

- Updated dependencies [3f0dba21]
  - @effect-app/infra-adapters@0.60.4
  - @effect-app/core@0.70.1
  - @effect-app/prelude@0.72.2
  - @effect-app/schema@0.63.1

## 0.94.3

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@0.60.3

## 0.94.2

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@0.60.2

## 0.94.1

### Patch Changes

- Updated dependencies [8b0e01b4]
  - @effect-app/prelude@0.72.1
  - @effect-app/infra-adapters@0.60.1

## 0.94.0

### Minor Changes

- 283ebbe7: update packages

### Patch Changes

- Updated dependencies [283ebbe7]
  - @effect-app/infra-adapters@0.60.0
  - @effect-app/prelude@0.72.0
  - @effect-app/schema@0.63.0
  - @effect-app/core@0.70.0

## 0.93.7

### Patch Changes

- 69b7e8a6: include span across queue call
- d1a6193b: feat: support span across client and api
- Updated dependencies [d1a6193b]
  - @effect-app/infra-adapters@0.59.6
  - @effect-app/prelude@0.71.1
  - @effect-app/core@0.69.1
  - @effect-app/schema@0.62.5

## 0.93.6

### Patch Changes

- ec723ef6: fix recalc

## 0.93.5

### Patch Changes

- improve trace

## 0.93.4

### Patch Changes

- 070bf27d: fix logger filter

## 0.93.3

### Patch Changes

- c7301d6e: improve tracing

## 0.93.2

### Patch Changes

- ed0ecae7: improve trace

## 0.93.1

### Patch Changes

- abcee0ac: cleanup

## 0.93.0

### Minor Changes

- 40a6c3b6: update packages

### Patch Changes

- Updated dependencies [40a6c3b6]
  - @effect-app/prelude@0.71.0
  - @effect-app/core@0.69.0
  - @effect-app/infra-adapters@0.59.5
  - @effect-app/schema@0.62.4

## 0.92.6

### Patch Changes

- a29f57f2: improve tracing

## 0.92.5

### Patch Changes

- 00913a25: improve tracing

## 0.92.4

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.70.4
  - @effect-app/core@0.68.3
  - @effect-app/infra-adapters@0.59.4
  - @effect-app/schema@0.62.3

## 0.92.3

### Patch Changes

- edfd9237: improve error

## 0.92.2

### Patch Changes

- improve error

## 0.92.1

### Patch Changes

- 9719df41: improve sentry error

## 0.92.0

### Minor Changes

- 9e5f6d69: cleanup error mess

## 0.91.4

### Patch Changes

- fd45c85a: span trial

## 0.91.3

### Patch Changes

- Updated dependencies [e4185126]
  - @effect-app/prelude@0.70.3
  - @effect-app/infra-adapters@0.59.3

## 0.91.2

### Patch Changes

- Updated dependencies [263a56b9]
  - @effect-app/prelude@0.70.2
  - @effect-app/core@0.68.2
  - @effect-app/infra-adapters@0.59.2
  - @effect-app/schema@0.62.2

## 0.91.1

### Patch Changes

- a11be216: fix types

## 0.91.0

### Minor Changes

- 6f44f892: improve queue constructor

## 0.90.1

### Patch Changes

- f293e9fa: fix type

## 0.90.0

### Minor Changes

- a95c8eb9: improve context setup

## 0.89.3

### Patch Changes

- 7c09ea89: fix type

## 0.89.2

### Patch Changes

- revert id change

## 0.89.1

### Patch Changes

- 4c3daca4: add ids

## 0.89.0

### Minor Changes

- ee322d46: Cleanup Queue

## 0.88.0

### Minor Changes

- 8d312e3d: updater queue for updated requestcontext

## 0.87.5

### Patch Changes

- aa3c98d1: update packages
- Updated dependencies [aa3c98d1]
  - @effect-app/infra-adapters@0.59.1
  - @effect-app/prelude@0.70.1
  - @effect-app/schema@0.62.1
  - @effect-app/core@0.68.1

## 0.87.4

### Patch Changes

- 0f316ea7: fix type

## 0.87.3

### Patch Changes

- 2a2343cb: fix type

## 0.87.2

### Patch Changes

- d32d2f95: fix type

## 0.87.1

### Patch Changes

- 0ab1eada: fix type

## 0.87.0

### Minor Changes

- 27510f37: impro repo types

### Patch Changes

- c7d558fd: fix acess

## 0.86.1

### Patch Changes

- 387cb734: fix

## 0.86.0

### Minor Changes

- e32dfd57: context map container

## 0.85.7

### Patch Changes

- 548c9c7f: improve rcc live

## 0.85.6

### Patch Changes

- be616fda: allow deps in makeInitial

## 0.85.5

### Patch Changes

- 319a8836: fix rc access

## 0.85.4

### Patch Changes

- de410f52: fix log

## 0.85.3

### Patch Changes

- 0d56c09a: fix

## 0.85.2

### Patch Changes

- dcf87bc4: fix type

## 0.85.1

### Patch Changes

- 1c039885: fix req

## 0.85.0

### Minor Changes

- refactor: drop routing from infra, just leave schema related

## 0.84.0

### Minor Changes

- update packages

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.68.0
  - @effect-app/infra-adapters@0.59.0
  - @effect-app/prelude@0.70.0
  - @effect-app/schema@0.62.0

## 0.83.12

### Patch Changes

- Updated dependencies [9c347b64]
  - @effect-app/schema@0.61.1
  - @effect-app/infra-adapters@0.58.10
  - @effect-app/prelude@0.69.10

## 0.83.11

### Patch Changes

- Updated dependencies [fdd19b0b]
  - @effect-app/schema@0.61.0
  - @effect-app/infra-adapters@0.58.9
  - @effect-app/prelude@0.69.9

## 0.83.10

### Patch Changes

- d7dd36d4: update packages
- Updated dependencies [d7dd36d4]
  - @effect-app/infra-adapters@0.58.8
  - @effect-app/prelude@0.69.8
  - @effect-app/schema@0.60.5
  - @effect-app/core@0.67.5

## 0.83.9

### Patch Changes

- d442aa04: improve: error logging should include toJSON

## 0.83.8

### Patch Changes

- 780a6718: update packages
- Updated dependencies [780a6718]
  - @effect-app/prelude@0.69.7
  - @effect-app/core@0.67.4
  - @effect-app/infra-adapters@0.58.7
  - @effect-app/schema@0.60.4

## 0.83.7

### Patch Changes

- Updated dependencies [57f506e7]
  - @effect-app/prelude@0.69.6
  - @effect-app/infra-adapters@0.58.6

## 0.83.6

### Patch Changes

- 6933b76e: package updates
- Updated dependencies [8c0b8270]
  - @effect-app/prelude@0.69.5
  - @effect-app/infra-adapters@0.58.5

## 0.83.5

### Patch Changes

- 3cc74a42: fix jwt

## 0.83.4

### Patch Changes

- Updated dependencies [84e54d54]
  - @effect-app/prelude@0.69.4
  - @effect-app/core@0.67.3
  - @effect-app/infra-adapters@0.58.4
  - @effect-app/schema@0.60.3

## 0.83.3

### Patch Changes

- Updated dependencies [696a525e]
  - @effect-app/infra-adapters@0.58.3
  - @effect-app/prelude@0.69.3
  - @effect-app/schema@0.60.2
  - @effect-app/core@0.67.2

## 0.83.2

### Patch Changes

- Updated dependencies [f8cb0efd]
  - @effect-app/prelude@0.69.2
  - @effect-app/infra-adapters@0.58.2

## 0.83.1

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.67.1
  - @effect-app/infra-adapters@0.58.1
  - @effect-app/prelude@0.69.1
  - @effect-app/schema@0.60.1

## 0.83.0

### Minor Changes

- housekeeping: update packages

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@0.58.0
  - @effect-app/prelude@0.69.0
  - @effect-app/schema@0.60.0
  - @effect-app/core@0.67.0

## 0.82.4

### Patch Changes

- fix request log span name

## 0.82.3

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.68.3
  - @effect-app/infra-adapters@0.57.3

## 0.82.2

### Patch Changes

- 7118bf61: fix error type
- Updated dependencies [7118bf61]
  - @effect-app/prelude@0.68.2
  - @effect-app/infra-adapters@0.57.2

## 0.82.1

### Patch Changes

- a5e15b44: fix missing

## 0.82.0

### Minor Changes

- 56a4418f: improve error ergo

### Patch Changes

- Updated dependencies [56a4418f]
  - @effect-app/schema@0.59.0
  - @effect-app/infra-adapters@0.57.1
  - @effect-app/prelude@0.68.1

## 0.81.0

### Minor Changes

- 271e2c7a: yieldable errors

### Patch Changes

- Updated dependencies [271e2c7a]
  - @effect-app/infra-adapters@0.57.0
  - @effect-app/prelude@0.68.0
  - @effect-app/schema@0.58.0
  - @effect-app/core@0.66.0

## 0.80.15

### Patch Changes

- Updated dependencies [89bae16e]
  - @effect-app/core@0.65.5
  - @effect-app/infra-adapters@0.56.14
  - @effect-app/prelude@0.67.10
  - @effect-app/schema@0.57.10

## 0.80.14

### Patch Changes

- 838eeb10: update packages
- Updated dependencies [838eeb10]
  - @effect-app/prelude@0.67.9
  - @effect-app/schema@0.57.9
  - @effect-app/infra-adapters@0.56.13

## 0.80.13

### Patch Changes

- Updated dependencies [0b279a80]
  - @effect-app/core@0.65.4
  - @effect-app/infra-adapters@0.56.12
  - @effect-app/prelude@0.67.8
  - @effect-app/schema@0.57.8

## 0.80.12

### Patch Changes

- Updated dependencies [50c7fe31]
  - @effect-app/prelude@0.67.7
  - @effect-app/infra-adapters@0.56.11

## 0.80.11

### Patch Changes

- Updated dependencies [7fc3cfbe]
  - @effect-app/prelude@0.67.6
  - @effect-app/infra-adapters@0.56.10

## 0.80.10

### Patch Changes

- Updated dependencies [26087368]
  - @effect-app/prelude@0.67.5
  - @effect-app/core@0.65.3
  - @effect-app/infra-adapters@0.56.9
  - @effect-app/schema@0.57.7

## 0.80.9

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.65.2
  - @effect-app/infra-adapters@0.56.8
  - @effect-app/prelude@0.67.4
  - @effect-app/schema@0.57.6

## 0.80.8

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.65.1
  - @effect-app/infra-adapters@0.56.7
  - @effect-app/prelude@0.67.3
  - @effect-app/schema@0.57.5

## 0.80.7

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.67.2
  - @effect-app/infra-adapters@0.56.6

## 0.80.6

### Patch Changes

- Updated dependencies [924817d9]
  - @effect-app/prelude@0.67.1
  - @effect-app/infra-adapters@0.56.5

## 0.80.5

### Patch Changes

- Updated dependencies [51b546c5]
  - @effect-app/prelude@0.67.0
  - @effect-app/core@0.65.0
  - @effect-app/infra-adapters@0.56.4
  - @effect-app/schema@0.57.4

## 0.80.4

### Patch Changes

- 32c91f95: update packages
- Updated dependencies [32c91f95]
- Updated dependencies [5f3ae060]
  - @effect-app/infra-adapters@0.56.3
  - @effect-app/prelude@0.66.0
  - @effect-app/core@0.64.0
  - @effect-app/schema@0.57.3

## 0.80.3

### Patch Changes

- a85c80d7: trace and log span
- Updated dependencies [87e29b7d]
  - @effect-app/prelude@0.65.2
  - @effect-app/core@0.63.2
  - @effect-app/infra-adapters@0.56.2
  - @effect-app/schema@0.57.2

## 0.80.2

### Patch Changes

- fix tsplus.config for pnpm
- Updated dependencies
  - @effect-app/core@0.63.1
  - @effect-app/infra-adapters@0.56.1
  - @effect-app/prelude@0.65.1
  - @effect-app/schema@0.57.1

## 0.80.1

### Patch Changes

- improve: add request id to span

## 0.80.0

### Minor Changes

- update packages

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@0.56.0
  - @effect-app/prelude@0.65.0
  - @effect-app/schema@0.57.0
  - @effect-app/core@0.63.0

## 0.79.1

### Patch Changes

- 55eccedb: improve request span name

## 0.79.0

### Minor Changes

- update packages, improve error reporting

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.62.0
  - @effect-app/infra-adapters@0.55.0
  - @effect-app/prelude@0.64.0
  - @effect-app/schema@0.56.0

## 0.78.1

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.63.1
  - @effect-app/infra-adapters@0.54.1

## 0.78.0

### Minor Changes

- add match and update packages

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@0.54.0
  - @effect-app/prelude@0.63.0
  - @effect-app/schema@0.55.0
  - @effect-app/core@0.61.0

## 0.77.0

### Minor Changes

- update packages

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@0.53.0
  - @effect-app/prelude@0.62.0
  - @effect-app/schema@0.54.0
  - @effect-app/core@0.60.0

## 0.76.0

### Minor Changes

- housekeeping: update packages

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@0.52.0
  - @effect-app/prelude@0.61.0
  - @effect-app/schema@0.53.0
  - @effect-app/core@0.59.0

## 0.75.4

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.58.4
  - @effect-app/infra-adapters@0.51.4
  - @effect-app/prelude@0.60.4
  - @effect-app/schema@0.52.4

## 0.75.3

### Patch Changes

- Updated dependencies [6b002041]
- Updated dependencies
  - @effect-app/core@0.58.3
  - @effect-app/infra-adapters@0.51.3
  - @effect-app/prelude@0.60.3
  - @effect-app/schema@0.52.3

## 0.75.2

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.58.2
  - @effect-app/infra-adapters@0.51.2
  - @effect-app/prelude@0.60.2
  - @effect-app/schema@0.52.2

## 0.75.1

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.60.1
  - @effect-app/core@0.58.1
  - @effect-app/infra-adapters@0.51.1
  - @effect-app/schema@0.52.1

## 0.75.0

### Minor Changes

- 4d2e68df: Switch to effect meta package

### Patch Changes

- Updated dependencies [4d2e68df]
  - @effect-app/infra-adapters@0.51.0
  - @effect-app/prelude@0.60.0
  - @effect-app/schema@0.52.0
  - @effect-app/core@0.58.0

## 0.74.7

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.59.7
  - @effect-app/infra-adapters@0.50.7

## 0.74.6

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.59.6
  - @effect-app/infra-adapters@0.50.6

## 0.74.5

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.57.5
  - @effect-app/infra-adapters@0.50.5
  - @effect-app/prelude@0.59.5
  - @effect-app/schema@0.51.5

## 0.74.4

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.57.4
  - @effect-app/infra-adapters@0.50.4
  - @effect-app/prelude@0.59.4
  - @effect-app/schema@0.51.4

## 0.74.3

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.57.3
  - @effect-app/infra-adapters@0.50.3
  - @effect-app/prelude@0.59.3
  - @effect-app/schema@0.51.3

## 0.74.2

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.57.2
  - @effect-app/infra-adapters@0.50.2
  - @effect-app/prelude@0.59.2
  - @effect-app/schema@0.51.2

## 0.74.1

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.57.1
  - @effect-app/infra-adapters@0.50.1
  - @effect-app/prelude@0.59.1
  - @effect-app/schema@0.51.1

## 0.74.0

### Minor Changes

- c80b9e7a: Updated to latest Effect

### Patch Changes

- Updated dependencies [c80b9e7a]
  - @effect-app/infra-adapters@0.50.0
  - @effect-app/prelude@0.59.0
  - @effect-app/schema@0.51.0
  - @effect-app/core@0.57.0

## 0.73.1

### Patch Changes

- 3a8dc970: fix: include contextmap provided in publish

## 0.73.0

### Minor Changes

- dec879f7: Replace remove with removeAndPublish

## 0.72.1

### Patch Changes

- 13942e1b: disable shadowing bekause it is broken as \*\*\*\*

## 0.72.0

### Minor Changes

- b6af4d2f: enhance shadowing paths check

## 0.71.2

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.58.2
  - @effect-app/infra-adapters@0.49.2

## 0.71.1

### Patch Changes

- update packages
- Updated dependencies
  - @effect-app/core@0.56.1
  - @effect-app/infra-adapters@0.49.1
  - @effect-app/prelude@0.58.1
  - @effect-app/schema@0.50.1

## 0.71.0

### Minor Changes

- housekeeping: update packages
- 109595b4: add includes and notIncludes filters.

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@0.49.0
  - @effect-app/prelude@0.58.0
  - @effect-app/schema@0.50.0
  - @effect-app/core@0.56.0

## 0.70.0

### Minor Changes

- aa9c3126: using the new faker-js package instead of the old cursed one

### Patch Changes

- Updated dependencies [aa9c3126]
  - @effect-app/prelude@0.57.0
  - @effect-app/infra-adapters@0.48.2

## 0.69.1

### Patch Changes

- Updated dependencies [e4609777]
  - @effect-app/prelude@0.56.1
  - @effect-app/infra-adapters@0.48.1

## 0.69.0

### Minor Changes

- update packages

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.55.0
  - @effect-app/infra-adapters@0.48.0
  - @effect-app/prelude@0.56.0
  - @effect-app/schema@0.49.0

## 0.68.3

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.55.2
  - @effect-app/infra-adapters@0.47.2

## 0.68.2

### Patch Changes

- Update packages
- Updated dependencies
  - @effect-app/infra-adapters@0.47.1
  - @effect-app/prelude@0.55.1
  - @effect-app/schema@0.48.1
  - @effect-app/core@0.54.1

## 0.68.1

### Patch Changes

- Flush should be uninterruptible

## 0.68.0

### Minor Changes

- 4856c46c: add duplicated paths detection
- update packages

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.54.0
  - @effect-app/infra-adapters@0.47.0
  - @effect-app/prelude@0.55.0
  - @effect-app/schema@0.48.0

## 0.67.0

### Minor Changes

- Add reportMainError

## 0.66.3

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.54.0
  - @effect-app/infra-adapters@0.46.3

## 0.66.2

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.53.2
  - @effect-app/infra-adapters@0.46.2

## 0.66.1

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.53.1
  - @effect-app/prelude@0.53.1
  - @effect-app/infra-adapters@0.46.1
  - @effect-app/schema@0.47.1

## 0.66.0

### Minor Changes

- Update packages

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.53.0
  - @effect-app/infra-adapters@0.46.0
  - @effect-app/prelude@0.53.0
  - @effect-app/schema@0.47.0

## 0.65.0

### Minor Changes

- Update filters

## 0.64.0

### Minor Changes

- Update packages

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.52.0
  - @effect-app/infra-adapters@0.45.0
  - @effect-app/prelude@0.52.0
  - @effect-app/schema@0.46.0

## 0.63.1

### Patch Changes

- acd8ef1a: Cleanup error report

## 0.63.0

### Minor Changes

- Improve Request setup

### Patch Changes

- d52191c5: Add loggers

## 0.62.0

### Minor Changes

- Update packages

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@0.44.0
  - @effect-app/prelude@0.51.0
  - @effect-app/schema@0.45.0
  - @effect-app/core@0.51.0

## 0.61.1

### Patch Changes

- c78a54ff: Enhance TagClass
- Updated dependencies [c78a54ff]
  - @effect-app/prelude@0.50.1
  - @effect-app/infra-adapters@0.43.3

## 0.61.0

### Minor Changes

- update ids

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.50.0
  - @effect-app/infra-adapters@0.43.2

## 0.60.0

### Minor Changes

- Explicit ids

## 0.59.1

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.49.1
  - @effect-app/infra-adapters@0.43.1

## 0.59.0

### Minor Changes

- a

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @effect-app/infra-adapters@0.43.0
  - @effect-app/prelude@0.49.0
  - @effect-app/schema@0.44.0
  - @effect-app/core@0.50.0

## 0.58.4

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.49.1
  - @effect-app/infra-adapters@0.42.3
  - @effect-app/prelude@0.48.3
  - @effect-app/schema@0.43.3

## 0.58.3

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.43.2
  - @effect-app/infra-adapters@0.42.2
  - @effect-app/prelude@0.48.2

## 0.58.2

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.43.1
  - @effect-app/infra-adapters@0.42.1
  - @effect-app/prelude@0.48.1

## 0.58.1

### Patch Changes

- fix

## 0.58.0

### Minor Changes

- Compiler test

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.49.0
  - @effect-app/infra-adapters@0.42.0
  - @effect-app/prelude@0.48.0
  - @effect-app/schema@0.43.0

## 0.57.0

### Minor Changes

- Update depdendencies

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@0.41.0
  - @effect-app/prelude@0.47.0
  - @effect-app/schema@0.42.0
  - @effect-app/core@0.48.0

## 0.56.2

### Patch Changes

- Cleanup
- Updated dependencies
  - @effect-app/schema@0.41.2
  - @effect-app/infra-adapters@0.40.16
  - @effect-app/prelude@0.46.2

## 0.56.1

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.41.1
  - @effect-app/infra-adapters@0.40.15
  - @effect-app/prelude@0.46.1

## 0.56.0

### Minor Changes

- Cleanup schema ext location

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.46.0
  - @effect-app/schema@0.41.0
  - @effect-app/infra-adapters@0.40.14

## 0.55.0

### Minor Changes

- Improve codegen

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.45.0
  - @effect-app/schema@0.40.0
  - @effect-app/infra-adapters@0.40.13

## 0.54.12

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.44.12
  - @effect-app/schema@0.39.12
  - @effect-app/infra-adapters@0.40.12

## 0.54.11

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.39.11
  - @effect-app/infra-adapters@0.40.11
  - @effect-app/prelude@0.44.11

## 0.54.10

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.39.10
  - @effect-app/infra-adapters@0.40.10
  - @effect-app/prelude@0.44.10

## 0.54.9

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.44.9
  - @effect-app/schema@0.39.9
  - @effect-app/infra-adapters@0.40.9

## 0.54.8

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.39.8
  - @effect-app/infra-adapters@0.40.8
  - @effect-app/prelude@0.44.8

## 0.54.7

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.39.7
  - @effect-app/infra-adapters@0.40.7
  - @effect-app/prelude@0.44.7

## 0.54.6

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.39.6
  - @effect-app/infra-adapters@0.40.6
  - @effect-app/prelude@0.44.6

## 0.54.5

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.44.5
  - @effect-app/schema@0.39.5
  - @effect-app/infra-adapters@0.40.5

## 0.54.4

### Patch Changes

- fix global
- Updated dependencies
  - @effect-app/prelude@0.44.4
  - @effect-app/core@0.47.1
  - @effect-app/infra-adapters@0.40.4
  - @effect-app/schema@0.39.4

## 0.54.3

### Patch Changes

- Improve schema prop api
- Updated dependencies
  - @effect-app/prelude@0.44.3
  - @effect-app/schema@0.39.3
  - @effect-app/infra-adapters@0.40.3

## 0.54.2

### Patch Changes

- Improve withDefadult
- Updated dependencies
  - @effect-app/prelude@0.44.2
  - @effect-app/schema@0.39.2
  - @effect-app/infra-adapters@0.40.2

## 0.54.1

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.44.1
  - @effect-app/schema@0.39.1
  - @effect-app/infra-adapters@0.40.1

## 0.54.0

### Minor Changes

- update dependencies

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@0.40.0
  - @effect-app/prelude@0.44.0
  - @effect-app/schema@0.39.0
  - @effect-app/core@0.47.0

## 0.53.1

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.43.0
  - @effect-app/infra-adapters@0.39.1

## 0.53.0

### Minor Changes

- update dependencies

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.46.0
  - @effect-app/infra-adapters@0.39.0
  - @effect-app/prelude@0.42.0
  - @effect-app/schema@0.38.0

## 0.52.0

### Minor Changes

- Update dependencies

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@0.38.0
  - @effect-app/prelude@0.41.0
  - @effect-app/schema@0.37.0
  - @effect-app/core@0.45.0

## 0.51.4

### Patch Changes

- fix: Should create a new RequestContext on each invocation.

## 0.51.3

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.44.0
  - @effect-app/infra-adapters@0.37.2
  - @effect-app/prelude@0.40.1
  - @effect-app/schema@0.36.1

## 0.51.2

### Patch Changes

- Improve sentry error info

## 0.51.1

### Patch Changes

- Fix error

## 0.51.0

### Minor Changes

- support optional constructors for schema with none or only optional input.

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.40.0
  - @effect-app/schema@0.36.0
  - @effect-app/infra-adapters@0.37.1

## 0.50.1

### Patch Changes

- Cleanup error report

## 0.50.0

### Minor Changes

- update packages

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@0.37.0
  - @effect-app/prelude@0.39.0
  - @effect-app/schema@0.35.0
  - @effect-app/core@0.43.0

## 0.49.2

### Patch Changes

- Improve sentry error report

## 0.49.1

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@0.36.1

## 0.49.0

### Minor Changes

- update packages and cleanup

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@0.36.0
  - @effect-app/prelude@0.38.0
  - @effect-app/schema@0.34.0
  - @effect-app/core@0.42.0

## 0.48.0

### Minor Changes

- Update packages

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@0.35.0
  - @effect-app/prelude@0.37.0
  - @effect-app/schema@0.33.0
  - @effect-app/core@0.41.0

## 0.47.2

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.36.1
  - @effect-app/infra-adapters@0.34.2

## 0.47.1

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.36.0
  - @effect-app/infra-adapters@0.34.1

## 0.47.0

### Minor Changes

- update dependencies

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.40.0
  - @effect-app/infra-adapters@0.34.0
  - @effect-app/prelude@0.35.0
  - @effect-app/schema@0.32.0

## 0.46.0

### Minor Changes

- c592181f: fix: not finding a record while expecting one must lead to OptimisticConcurrencyException.

## 0.45.2

### Patch Changes

- change comparison to be loose

## 0.45.1

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.39.1
  - @effect-app/infra-adapters@0.33.1
  - @effect-app/prelude@0.34.1
  - @effect-app/schema@0.31.1

## 0.45.0

### Minor Changes

- update packages

### Patch Changes

- Updated dependencies
- Updated dependencies [ba4849c9]
  - @effect-app/infra-adapters@0.33.0
  - @effect-app/prelude@0.34.0
  - @effect-app/schema@0.31.0
  - @effect-app/core@0.39.0

## 0.44.5

### Patch Changes

- Update packages
- Updated dependencies
  - @effect-app/infra-adapters@0.32.4
  - @effect-app/prelude@0.33.4
  - @effect-app/schema@0.30.2
  - @effect-app/core@0.38.1

## 0.44.4

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.33.3
  - @effect-app/infra-adapters@0.32.3

## 0.44.3

### Patch Changes

- Updated dependencies
  - @effect-app/schema@0.30.1
  - @effect-app/infra-adapters@0.32.2
  - @effect-app/prelude@0.33.2

## 0.44.2

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.33.1
  - @effect-app/infra-adapters@0.32.1

## 0.44.1

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@0.32.0
  - @effect-app/prelude@0.33.0
  - @effect-app/schema@0.30.0

## 0.44.0

### Minor Changes

- Add new RepositoryBase impl

## 0.43.1

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@0.31.0
  - @effect-app/prelude@0.32.0

## 0.43.0

### Minor Changes

- Update packages

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @effect-app/prelude@0.31.0
  - @effect-app/schema@0.29.0
  - @effect-app/core@0.38.0
  - @effect-app/infra-adapters@0.30.3

## 0.42.2

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.30.2
  - @effect-app/infra-adapters@0.30.2

## 0.42.1

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.30.1
  - @effect-app/infra-adapters@0.30.1

## 0.42.0

### Minor Changes

- Update to latest effect

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@0.30.0
  - @effect-app/prelude@0.30.0
  - @effect-app/schema@0.28.0
  - @effect-app/core@0.37.0

## 0.41.2

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.36.1
  - @effect-app/infra-adapters@0.29.2
  - @effect-app/prelude@0.29.2
  - @effect-app/schema@0.27.1

## 0.41.1

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.29.1
  - @effect-app/infra-adapters@0.29.1

## 0.41.0

### Minor Changes

- update packages

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@0.29.0
  - @effect-app/prelude@0.29.0
  - @effect-app/schema@0.27.0
  - @effect-app/core@0.36.0

## 0.40.0

### Minor Changes

- Update packages

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@0.28.0
  - @effect-app/prelude@0.28.0
  - @effect-app/schema@0.26.0
  - @effect-app/core@0.35.0

## 0.39.3

### Patch Changes

- Revert change excl

## 0.39.2

### Patch Changes

- fix type

## 0.39.1

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@0.27.1
  - @effect-app/prelude@0.27.1
  - @effect-app/schema@0.25.1

## 0.39.0

### Minor Changes

- update packages

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@0.27.0
  - @effect-app/prelude@0.27.0
  - @effect-app/schema@0.25.0
  - @effect-app/core@0.34.0

## 0.38.1

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.26.2
  - @effect-app/infra-adapters@0.26.2

## 0.38.0

### Minor Changes

- Improve RequestContext user

## 0.37.7

### Patch Changes

- Use StringId for userId

## 0.37.6

### Patch Changes

- Improve error stack

## 0.37.5

### Patch Changes

- Improve error reporting

## 0.37.4

### Patch Changes

- improve req log ctx

## 0.37.3

### Patch Changes

- fix type

## 0.37.2

### Patch Changes

- Fix type

## 0.37.1

### Patch Changes

- Fix type

## 0.37.0

### Minor Changes

- 98e14613: Move RequestContext to Container ref that can be updated

## 0.36.2

### Patch Changes

- Sendgrid: add support for defaultReplyTo

## 0.36.1

### Patch Changes

- fix type

## 0.36.0

### Minor Changes

- repo: Add `remove`

## 0.35.3

### Patch Changes

- Improve Repository id type

## 0.35.2

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.26.1
  - @effect-app/infra-adapters@0.26.1

## 0.35.1

### Patch Changes

-

## 0.35.0

### Minor Changes

- Update packages, add support for class features to schema and optic

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.33.0
  - @effect-app/infra-adapters@0.26.0
  - @effect-app/prelude@0.26.0
  - @effect-app/schema@0.24.0

## 0.34.6

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.32.3
  - @effect-app/infra-adapters@0.25.3
  - @effect-app/prelude@0.25.3
  - @effect-app/schema@0.23.3

## 0.34.5

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.32.2
  - @effect-app/infra-adapters@0.25.2
  - @effect-app/prelude@0.25.2
  - @effect-app/schema@0.23.2

## 0.34.4

### Patch Changes

- Proper disk location

## 0.34.3

### Patch Changes

- fix diskdb message

## 0.34.2

### Patch Changes

- fix db namespace timing

## 0.34.1

### Patch Changes

- Fix req

## 0.34.0

### Minor Changes

- Change rc

## 0.33.0

### Minor Changes

- Add optional `userId` to `RequestContext`

## 0.32.2

### Patch Changes

- Cleanup
- Remove unsupported Date
- Updated dependencies
  - @effect-app/prelude@0.25.1
  - @effect-app/infra-adapters@0.25.1

## 0.32.1

### Patch Changes

- fix and comparison

## 0.32.0

### Minor Changes

- Store: support lt, lte, gt, gte.

## 0.31.1

### Patch Changes

- Fix

## 0.31.0

### Minor Changes

- Improve Encoded codegen

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@0.25.0
  - @effect-app/prelude@0.25.0

## 0.30.2

### Patch Changes

- Fix compilation
- Updated dependencies
  - @effect-app/core@0.32.1
  - @effect-app/infra-adapters@0.24.2
  - @effect-app/prelude@0.24.2
  - @effect-app/schema@0.23.1

## 0.30.1

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.24.1
  - @effect-app/infra-adapters@0.24.1

## 0.30.0

### Minor Changes

- Update tsplus with companion instance extensions

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@0.24.0
  - @effect-app/prelude@0.24.0
  - @effect-app/schema@0.23.0
  - @effect-app/core@0.32.0

## 0.29.7

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.31.0
  - @effect-app/infra-adapters@0.23.7
  - @effect-app/prelude@0.23.7
  - @effect-app/schema@0.22.4

## 0.29.6

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.30.3
  - @effect-app/infra-adapters@0.23.6
  - @effect-app/prelude@0.23.6
  - @effect-app/schema@0.22.3

## 0.29.5

### Patch Changes

- fix service tag
- Updated dependencies
  - @effect-app/core@0.30.2
  - @effect-app/infra-adapters@0.23.5
  - @effect-app/prelude@0.23.5
  - @effect-app/schema@0.22.2

## 0.29.4

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.23.4
  - @effect-app/infra-adapters@0.23.4

## 0.29.3

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.23.3
  - @effect-app/infra-adapters@0.23.3

## 0.29.2

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.23.2
  - @effect-app/core@0.30.1
  - @effect-app/infra-adapters@0.23.2
  - @effect-app/schema@0.22.1

## 0.29.1

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.23.1
  - @effect-app/infra-adapters@0.23.1

## 0.29.0

### Minor Changes

- Update Effect

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.30.0
  - @effect-app/infra-adapters@0.23.0
  - @effect-app/prelude@0.23.0
  - @effect-app/schema@0.22.0

## 0.28.5

### Patch Changes

- Updated dependencies [00d34a69]
  - @effect-app/schema@0.21.0
  - @effect-app/infra-adapters@0.22.2
  - @effect-app/prelude@0.22.5

## 0.28.4

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.22.4

## 0.28.3

### Patch Changes

- Updated dependencies
  - @effect-app/prelude@0.22.3

## 0.28.2

### Patch Changes

- Update packages
- Updated dependencies
  - @effect-app/infra-adapters@0.22.1
  - @effect-app/prelude@0.22.2
  - @effect-app/schema@0.20.1
  - @effect-app/core@0.29.1

## 0.28.1

### Patch Changes

- Updated dependencies [d89f88cb]
  - @effect-app/prelude@0.22.1

## 0.28.0

### Minor Changes

- b967055c: Replace fp-ts/core with effect/data

### Patch Changes

- Updated dependencies [b967055c]
  - @effect-app/infra-adapters@0.22.0
  - @effect-app/prelude@0.22.0
  - @effect-app/schema@0.20.0
  - @effect-app/core@0.29.0

## 0.27.5

### Patch Changes

- Updated dependencies [28d5530b]
  - @effect-app/prelude@0.21.14

## 0.27.4

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.28.0
  - @effect-app/infra-adapters@0.21.4
  - @effect-app/prelude@0.21.13
  - @effect-app/schema@0.19.4

## 0.27.3

### Patch Changes

- Updated dependencies [39da5db8]
  - @effect-app/core@0.27.0
  - @effect-app/infra-adapters@0.21.3
  - @effect-app/prelude@0.21.12
  - @effect-app/schema@0.19.3

## 0.27.2

### Patch Changes

- Updated dependencies [4679321f]
  - @effect-app/core@0.26.0
  - @effect-app/infra-adapters@0.21.2
  - @effect-app/prelude@0.21.11
  - @effect-app/schema@0.19.2

## 0.27.1

### Patch Changes

- Updated dependencies [d66406c9]
  - @effect-app/core@0.25.1
  - @effect-app/infra-adapters@0.21.1
  - @effect-app/prelude@0.21.10
  - @effect-app/schema@0.19.1

## 0.27.0

### Minor Changes

- b385e928: Update packages

### Patch Changes

- Updated dependencies [b385e928]
  - @effect-app/infra-adapters@0.21.0
  - @effect-app/schema@0.19.0
  - @effect-app/core@0.25.0
  - @effect-app/prelude@0.21.9

## 0.26.3

### Patch Changes

- Updated dependencies [c4b4a20a]
  - @effect-app/core@0.24.1
  - @effect-app/infra-adapters@0.20.8
  - @effect-app/prelude@0.21.8
  - @effect-app/schema@0.18.7

## 0.26.2

### Patch Changes

- Updated dependencies [3d49bb4a]
  - @effect-app/schema@0.18.6
  - @effect-app/infra-adapters@0.20.7
  - @effect-app/prelude@0.21.7

## 0.26.1

### Patch Changes

- Improve set namespace

## 0.26.0

### Minor Changes

- Improve store-id

### Patch Changes

- d69d6ead: fix typo
- Updated dependencies
  - @effect-app/core@0.24.0
  - @effect-app/infra-adapters@0.20.6
  - @effect-app/prelude@0.21.6
  - @effect-app/schema@0.18.5

## 0.25.9

### Patch Changes

- 8da4c8fc: Add match and improve error handling
- Updated dependencies [8da4c8fc]
  - @effect-app/core@0.23.1
  - @effect-app/infra-adapters@0.20.5
  - @effect-app/prelude@0.21.5
  - @effect-app/schema@0.18.4

## 0.25.8

### Patch Changes

- ba26d2fc: Fix Queue error reporting and request semantics

## 0.25.7

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.23.0
  - @effect-app/infra-adapters@0.20.4
  - @effect-app/prelude@0.21.4
  - @effect-app/schema@0.18.3

## 0.25.6

### Patch Changes

- b90a3b20: Fix mem queue open span

## 0.25.5

### Patch Changes

- Updated dependencies [c29ab9fa]
  - @effect-app/prelude@0.21.3

## 0.25.4

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.22.2
  - @effect-app/infra-adapters@0.20.3
  - @effect-app/prelude@0.21.2
  - @effect-app/schema@0.18.2

## 0.25.3

### Patch Changes

- Updated dependencies [df13134f]
  - @effect-app/core@0.22.1
  - @effect-app/infra-adapters@0.20.2
  - @effect-app/prelude@0.21.1
  - @effect-app/schema@0.18.1

## 0.25.2

### Patch Changes

- Updated dependencies [c507165c]
  - @effect-app/infra-adapters@0.20.1

## 0.25.1

### Patch Changes

- a6d7d551: Fix error cause inference

## 0.25.0

### Minor Changes

- Update annotations, drop Aspects for now

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.22.0
  - @effect-app/infra-adapters@0.20.0
  - @effect-app/prelude@0.21.0
  - @effect-app/schema@0.18.0

## 0.24.3

### Patch Changes

- 398d0069: Fix seed

## 0.24.2

### Patch Changes

- 4a0f8ce2: Fix typo

## 0.24.1

### Patch Changes

- 075b117f: Add namespace support for Disk

## 0.24.0

### Minor Changes

- 2bf6e3ec: More flexible namespaces

## 0.23.0

### Minor Changes

- Add support for storage namepaces (for testing)

## 0.22.3

### Patch Changes

- Updated dependencies [e3e768a5]
  - @effect-app/core@0.21.3
  - @effect-app/infra-adapters@0.19.3
  - @effect-app/prelude@0.20.3
  - @effect-app/schema@0.17.3

## 0.22.2

### Patch Changes

- Updated dependencies [d9751183]
  - @effect-app/core@0.21.2
  - @effect-app/infra-adapters@0.19.2
  - @effect-app/prelude@0.20.2
  - @effect-app/schema@0.17.2

## 0.22.1

### Patch Changes

- Updated dependencies [46d8b7e1]
  - @effect-app/core@0.21.1
  - @effect-app/infra-adapters@0.19.1
  - @effect-app/prelude@0.20.1
  - @effect-app/schema@0.17.1

## 0.22.0

### Minor Changes

- 338f1f19: Update packages

### Patch Changes

- Updated dependencies [338f1f19]
  - @effect-app/infra-adapters@0.19.0
  - @effect-app/prelude@0.20.0
  - @effect-app/schema@0.17.0
  - @effect-app/core@0.21.0

## 0.21.7

### Patch Changes

- Updated dependencies [00ac8993]
  - @effect-app/core@0.20.2
  - @effect-app/infra-adapters@0.18.3
  - @effect-app/prelude@0.19.3
  - @effect-app/schema@0.16.3

## 0.21.6

### Patch Changes

- 145ec1fe: Add batching

## 0.21.5

### Patch Changes

- 2872c623: fix

## 0.21.4

### Patch Changes

- 54624179: fix

## 0.21.3

### Patch Changes

- b8f7fb23: make collect optional in repo queries

## 0.21.2

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.20.1
  - @effect-app/infra-adapters@0.18.2
  - @effect-app/prelude@0.19.2
  - @effect-app/schema@0.16.2

## 0.21.1

### Patch Changes

- 02997e8f: FUP
- Updated dependencies [02997e8f]
  - @effect-app/infra-adapters@0.18.1
  - @effect-app/prelude@0.19.1
  - @effect-app/schema@0.16.1

## 0.21.0

### Minor Changes

- 4d49f303: Upgrade to @effect/data

### Patch Changes

- Updated dependencies [4d49f303]
  - @effect-app/infra-adapters@0.18.0
  - @effect-app/prelude@0.19.0
  - @effect-app/schema@0.16.0
  - @effect-app/core@0.20.0

## 0.20.3

### Patch Changes

- Updated dependencies [ca8b9a4e]
  - @effect-app/prelude@0.18.2

## 0.20.2

### Patch Changes

- 5efae7a5: Add ContextMap to Repository utils.filter and all

## 0.20.1

### Patch Changes

- Updated dependencies [f8d8e4ec]
  - @effect-app/infra-adapters@0.17.0
  - @effect-app/core@0.19.0
  - @effect-app/prelude@0.18.1
  - @effect-app/schema@0.15.6

## 0.20.0

### Minor Changes

- Update annotations and leverage ForceLazy on Effect \_\_call

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@0.16.0
  - @effect-app/prelude@0.18.0
  - @effect-app/core@0.18.0
  - @effect-app/schema@0.15.5

## 0.19.1

### Patch Changes

- 912ba66c: Update packages
- Updated dependencies [912ba66c]
  - @effect-app/infra-adapters@0.15.6
  - @effect-app/prelude@0.17.5
  - @effect-app/schema@0.15.4
  - @effect-app/core@0.17.4

## 0.19.0

### Minor Changes

- c6db9ba7: Lock S2 to Chunk

## 0.18.6

### Patch Changes

- Updated dependencies [407cc13e]
  - @effect-app/core@0.17.3
  - @effect-app/infra-adapters@0.15.5
  - @effect-app/prelude@0.17.4
  - @effect-app/schema@0.15.3

## 0.18.5

### Patch Changes

- 1639239d: Update batch
- e9e498ee: Update packages
- Updated dependencies [e9e498ee]
  - @effect-app/infra-adapters@0.15.4
  - @effect-app/prelude@0.17.3
  - @effect-app/schema@0.15.2
  - @effect-app/core@0.17.2

## 0.18.4

### Patch Changes

- Updated dependencies [33d2a60f]
  - @effect-app/prelude@0.17.2

## 0.18.3

### Patch Changes

- ed2aa2d7: Improve tracing
- Updated dependencies [ed2aa2d7]
  - @effect-app/infra-adapters@0.15.3

## 0.18.2

### Patch Changes

- Untrace routing and express
- Updated dependencies
  - @effect-app/infra-adapters@0.15.2

## 0.18.1

### Patch Changes

- 8b10e403: Sprinkle some Debug.untraced
- Updated dependencies [8b10e403]
  - @effect-app/core@0.17.1
  - @effect-app/infra-adapters@0.15.1
  - @effect-app/prelude@0.17.1
  - @effect-app/schema@0.15.1

## 0.18.0

### Minor Changes

- 9f9b2d32: Update effect and fp-ts

### Patch Changes

- Updated dependencies [9f9b2d32]
  - @effect-app/infra-adapters@0.15.0
  - @effect-app/prelude@0.17.0
  - @effect-app/schema@0.15.0
  - @effect-app/core@0.17.0

## 0.17.8

### Patch Changes

- Updated dependencies [26c5251f]
  - @effect-app/infra-adapters@0.14.2

## 0.17.7

### Patch Changes

- d3024081: Fix "NOT ARRAY_CONTAINS"

## 0.17.6

### Patch Changes

- 838face9: y

## 0.17.5

### Patch Changes

- 2390b678: Add batch support to saveManyWithPure

## 0.17.4

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.16.1
  - @effect-app/infra-adapters@0.14.1
  - @effect-app/prelude@0.16.1
  - @effect-app/schema@0.14.1

## 0.17.3

### Patch Changes

- fc656d37: Fix finished request message

## 0.17.2

### Patch Changes

- e5e7a7c9: Reduce log-noise of express routing by default

## 0.17.1

### Patch Changes

- e5c6a5fb: Add QueueMaker

## 0.17.0

### Minor Changes

- 67716050: Update to TS5 beta

### Patch Changes

- Updated dependencies [67716050]
  - @effect-app/infra-adapters@0.14.0
  - @effect-app/prelude@0.16.0
  - @effect-app/schema@0.14.0
  - @effect-app/core@0.16.0

## 0.16.1

### Patch Changes

- 5a69e08a: Reclaim Duration
- Updated dependencies [5a69e08a]
  - @effect-app/prelude@0.15.1
  - @effect-app/core@0.15.1
  - @effect-app/infra-adapters@0.13.1
  - @effect-app/schema@0.13.1

## 0.16.0

### Minor Changes

- 25ec7aff: Reclaim the Option

### Patch Changes

- Updated dependencies [25ec7aff]
  - @effect-app/infra-adapters@0.13.0
  - @effect-app/prelude@0.15.0
  - @effect-app/schema@0.13.0
  - @effect-app/core@0.15.0

## 0.15.3

### Patch Changes

- Updated dependencies [90d6e600]
  - @effect-app/core@0.14.2
  - @effect-app/infra-adapters@0.12.9
  - @effect-app/prelude@0.14.2
  - @effect-app/schema@0.12.9

## 0.15.2

### Patch Changes

- Updated dependencies [8f97d979]
  - @effect-app/core@0.14.1
  - @effect-app/infra-adapters@0.12.8
  - @effect-app/prelude@0.14.1
  - @effect-app/schema@0.12.8

## 0.15.1

### Patch Changes

- Updated dependencies [e4730778]
  - @effect-app/prelude@0.14.0
  - @effect-app/core@0.14.0
  - @effect-app/infra-adapters@0.12.7
  - @effect-app/schema@0.12.7

## 0.15.0

### Minor Changes

- e7b4a0b9: Cleanup extensions

### Patch Changes

- Updated dependencies [e7b4a0b9]
  - @effect-app/prelude@0.13.0
  - @effect-app/core@0.13.0
  - @effect-app/infra-adapters@0.12.6
  - @effect-app/schema@0.12.6

## 0.14.5

### Patch Changes

- Updated dependencies [a1bbd31f]
  - @effect-app/schema@0.12.5
  - @effect-app/infra-adapters@0.12.5
  - @effect-app/prelude@0.12.5

## 0.14.4

### Patch Changes

- Updated dependencies [ffd11b1c]
  - @effect-app/schema@0.12.4
  - @effect-app/core@0.12.4
  - @effect-app/infra-adapters@0.12.4
  - @effect-app/prelude@0.12.4

## 0.14.3

### Patch Changes

- 602ffbce: Update packages
- Updated dependencies [602ffbce]
  - @effect-app/infra-adapters@0.12.3
  - @effect-app/prelude@0.12.3
  - @effect-app/schema@0.12.3
  - @effect-app/core@0.12.3

## 0.14.2

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.12.2
  - @effect-app/infra-adapters@0.12.2
  - @effect-app/prelude@0.12.2
  - @effect-app/schema@0.12.2

## 0.14.1

### Patch Changes

- Disable trace
- Updated dependencies
  - @effect-app/infra-adapters@0.12.1
  - @effect-app/prelude@0.12.1
  - @effect-app/schema@0.12.1
  - @effect-app/core@0.12.1

## 0.14.0

### Minor Changes

- Update to effect and fp-ts 0.1 line

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@0.12.0
  - @effect-app/prelude@0.12.0
  - @effect-app/schema@0.12.0
  - @effect-app/core@0.12.0

## 0.13.0

### Minor Changes

- 56f31708: Improve Repo save

## 0.12.6

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@0.11.4
  - @effect-app/prelude@0.11.6

## 0.12.5

### Patch Changes

- e9a667fe: Add Operations
- Updated dependencies [e9a667fe]
  - @effect-app/prelude@0.11.5

## 0.12.4

### Patch Changes

- Updated dependencies [387dea6e]
  - @effect-app/prelude@0.11.4

## 0.12.3

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.11.3
  - @effect-app/infra-adapters@0.11.3
  - @effect-app/prelude@0.11.3
  - @effect-app/schema@0.11.3

## 0.12.2

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.11.2
  - @effect-app/infra-adapters@0.11.2
  - @effect-app/prelude@0.11.2
  - @effect-app/schema@0.11.2

## 0.12.1

### Patch Changes

- Updated dependencies [5ee19e1e]
  - @effect-app/prelude@0.11.1
  - @effect-app/core@0.11.1
  - @effect-app/infra-adapters@0.11.1
  - @effect-app/schema@0.11.1

## 0.12.0

### Minor Changes

- Remove @effect-ts/\* and replace monocle with fp-ts/optic

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.11.0
  - @effect-app/infra-adapters@0.11.0
  - @effect-app/prelude@0.11.0
  - @effect-app/schema@0.11.0

## 0.11.2

### Patch Changes

- Updated dependencies [cc4b37ea]
  - @effect-app/core@0.10.2
  - @effect-app/infra-adapters@0.10.2
  - @effect-app/prelude@0.10.2
  - @effect-app/schema@0.10.2

## 0.11.1

### Patch Changes

- Updated dependencies [c4b95c0d]
  - @effect-app/core@0.10.1
  - @effect-app/infra-adapters@0.10.1
  - @effect-app/prelude@0.10.1
  - @effect-app/schema@0.10.1

## 0.11.0

### Minor Changes

- Removed more of @effect-ts/core legacy

### Patch Changes

- Updated dependencies
  - @effect-app/core@0.10.0
  - @effect-app/infra-adapters@0.10.0
  - @effect-app/prelude@0.10.0
  - @effect-app/schema@0.10.0

## 0.10.0

### Minor Changes

- 7d445f3e: Adopt Equivalence and Equal from @effect/data

### Patch Changes

- Updated dependencies [7d445f3e]
  - @effect-app/prelude@0.9.0
  - @effect-app/schema@0.9.0
  - @effect-app/core@0.9.0
  - @effect-app/infra-adapters@0.9.1

## 0.9.0

### Minor Changes

- bba14672: Update to latest @effect/io and @effect/data

### Patch Changes

- Updated dependencies [bba14672]
  - @effect-app/infra-adapters@0.9.0
  - @effect-app/prelude@0.8.0
  - @effect-app/schema@0.8.0
  - @effect-app/core@0.8.0

## 0.8.2

### Patch Changes

- Cleanup infra
- Updated dependencies
  - @effect-app/infra-adapters@0.8.1

## 0.8.1

### Patch Changes

- Cleanup

## 0.8.0

### Minor Changes

- Cleanup infra packages

### Patch Changes

- Updated dependencies
  - @effect-app/infra-adapters@0.8.0
  - @effect-app/prelude@0.7.1
