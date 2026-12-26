# @effect-app/cli

## 2.1.5

### Patch Changes

- 780ba25: Bundlers now drop what is unused: built modules mark the calls in their initializers as pure, `@effect-app/vue-components` declares its side effects, and the two command line programs declare theirs.

## 2.1.4

### Patch Changes

- 64ffded: Upgrade `effect` and `@effect/*` packages to `4.1.5`.

## 2.1.3

### Patch Changes

- bf6a79e: Update Effect dependencies to 4.0.6.

## 2.1.2

### Patch Changes

- 6317235: Upgrade Effect packages to npm `4.0.5`. `TaggedUnion` and `ExtendTaggedUnion` reject duplicate `_tag` values at compile time, matching `Schema.toTaggedUnion`. JSON Schema for `PositiveInt` and `NonNegativeInt` now includes `Schema.Int`'s safe-integer maximum.

## 2.1.1

### Patch Changes

- 7a99d1b: Upgrade Effect packages to npm `4.0.2`.

## 2.1.0

### Minor Changes

- 07dcd75: Add `effa sync` / `effa sync-diff` / `effa sync-push` subcommands for syncing content (architecture docs, e2e helpers, ts-plugins) from `effect-app/shared` into consuming projects per a project-side `.shared.json` lockfile.

  - `effa sync` — clone/checkout the shared repo at the pinned ref into `~/.cache/effa/shared/<slug>`, then copy the artifact map's files into the project (honoring `exclude`).
  - `effa sync-diff` — sha256 compare each tracked file against the cache copy; reports `M` (modified locally), `D` (missing from project), `E` (excluded).
  - `effa sync-push [--pr] [-m msg] [--branch name]` — branch in the cache off the pinned ref, copy modified project files in, commit, push. Optional `--pr` opens a PR via `gh pr create`.

  Lockfile shape:

  ```json
  {
    "repo": "github.com/effect-app/shared",
    "ref": "<sha>",
    "artifacts": { "<src-in-shared>": "<dest-in-project>" },
    "exclude": ["<src-path>"]
  }
  ```

- 97207c0: Add `sync-effect` CLI command to sync the Effect git subtree to the version pinned in package.json manifests.

### Patch Changes

- 1f9d7da: fix missing toCodecJson usages
- 32f05c8: Remove unused dependency declarations from package manifests.
- 6cfd83d: update effect to latest beta
- 8434b5f: preserve trailing newline when writing package.json files
- b9312df: Prevent subtree sync commands from importing upstream git tags.
- 68f1b39: Make `effa ue` update Effect and Effect App packages to the highest versions allowed by their existing semver ranges, including compatible prerelease updates.
- 505bfa9: Add concurrent decode helper APIs and migrate decode callsites to use them.

  - Add `withDefaultParseOptions` and keep `DefaultParseOptions` centralized.
  - Export `decodeEffectConcurrently` and `decodeUnknownEffectConcurrently` from Schema and SchemaParser modules.
  - Update repository, queue, client, form, and CLI decode paths to use concurrent decode helpers.
  - Keep schema constructors free of hardcoded parse concurrency overrides.

- 52b0b01: Beta25
- 10b55ff: update packages
- 7b28548: Add `effa sync --update [--ref <branch|tag|sha>]` to bump the pinned `ref` in `.shared.json` to the latest sha before syncing. Without `--ref` it resolves the shared repo's default branch HEAD; with `--ref` it resolves that ref (branches resolved against `origin/` so you get the latest remote commit). The resolved sha is written back to the lockfile. Omitting `--update` keeps the existing pin-and-sync behaviour.
- 18bae5b: Upgrade Effect packages to `4.0.0-rc.114` (core `effect` via pkg.pr.new at `cdb3ac91` until npm publishes that version). Also bump independently versioned `@effect/language-service` to `0.87.2` and `@effect/tsgo` to `0.45.0` (requires `oxlint` `1.82.0`).

  Breaking API updates from this RC:

  - PascalCase Config/CLI constructors (`Config.String`, `Flag.File`, `Config.NonEmptyString`, `Config.Redacted`, `Config.Literal`)
  - `Config.Record` now returns a Config
  - Schema `toArbitrary` (fast-check) replaced by native `effect/unstable/arbitrary`
  - `SchemaTransformation.transformOrFail` renamed to `transformEffect`
  - `Fiber.currentSpan` moved to `fiber.cache.span`
  - HTTP server addresses are `InetAddressV4`/`InetAddressV6` instead of `TcpAddress`
  - Object JSON Schema now emits `additionalProperties: true`
  - Schema `Union` AST stores matching as `options.mode` instead of `mode`

- e2c9ebd: Require an explicit `EFFA_GIST_CACHE_ID`, remove cache Gist discovery and automatic creation, and initialize missing company pointer files once.
- 55c6572: update packages
- c991be1: update packages
- 8c645d5: update to latest effect
- a37aa38: Update to effect beta 43
- c1e73de:
- d867272: the return of `Context`
- 50ce7e6: Replace typescript-eslint with oxlint-tsgolint for type-aware lint. Drop ESLint entirely from non-vue packages (cli, effect-app, infra) — they now use only `oxlint --type-aware`. Vue packages keep ESLint to run `@effect-app/no-await-effect` (no tsgolint equivalent) via `@typescript-eslint/parser` + `vue-eslint-parser`.
- 52b0b01: Update Effect dependencies to 4.0.0-beta.31 across workspace packages.
- eb28ea5: bogus
- a354345: Move release tsconfig flattening from publish to pack lifecycle so package configs are restored before registry upload/auth can fail.
- 52b0b01: Update Effect dependencies to 4.0.0-beta.28 across workspace packages.
- d31253f: Refactor eligible schema classes and tagged classes to Opaque schemas, and migrate constructor call sites to use `.make` for those models.
- cec026d: update packages
- 8267e7d: update to latest effect
- 52b0b01: Update Effect dependencies to 4.0.0-beta.29 across workspace packages.
- a69da09: Publish from generated staging directories so release-only files are created outside the source package tree.
- b8b9080: update packages
- e7ad78c: Add `sync-effect-app` to sync vendored Effect App libs by pinned package version.
  The command prefers package-version git tags and supports `--ref latest` for main.
- e7ad78c: Sync Effect subtrees from a repository URL without requiring a local git remote.
- 6138bc7: `effa sync-push`: propagate locally-deleted synced files. Previously, files removed from the consuming project were silently skipped (the loop bailed when `destAbs` didn't exist). Now they're recorded as deletions, `git rm`'d in the cache branch, and listed in the PR body alongside modifications.
- 52b0b01: update effect to 4.0.0-beta.37 and drop the Schema Class disableValidation workaround now that the patched effect schema covers it
- fac725d: update effect to latest beta
- 52b0b01: update all teh tings
- c3299f7: update packages
- 6b57330: Upgrade Effect packages to npm `4.0.0`.
- e2d00b5: Upgrade Effect packages to npm `4.0.1`.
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

- 2231ef8: Upgrade Effect packages to npm `4.0.0-rc.115`. Drop the pkg.pr.new pin used while `effect@4.0.0-rc.114` was unpublished.

## 2.1.0-beta.45

### Patch Changes

- e2d00b5: Upgrade Effect packages to npm `4.0.1`.

## 2.1.0-beta.44

### Patch Changes

- 6b57330: Upgrade Effect packages to npm `4.0.0`.

## 2.1.0-beta.43

### Patch Changes

- 2231ef8: Upgrade Effect packages to npm `4.0.0-rc.115`. Drop the pkg.pr.new pin used while `effect@4.0.0-rc.114` was unpublished.

## 2.1.0-beta.42

### Patch Changes

- 18bae5b: Upgrade Effect packages to `4.0.0-rc.114` (core `effect` via pkg.pr.new at `cdb3ac91` until npm publishes that version). Also bump independently versioned `@effect/language-service` to `0.87.2` and `@effect/tsgo` to `0.45.0` (requires `oxlint` `1.82.0`).

  Breaking API updates from this RC:

  - PascalCase Config/CLI constructors (`Config.String`, `Flag.File`, `Config.NonEmptyString`, `Config.Redacted`, `Config.Literal`)
  - `Config.Record` now returns a Config
  - Schema `toArbitrary` (fast-check) replaced by native `effect/unstable/arbitrary`
  - `SchemaTransformation.transformOrFail` renamed to `transformEffect`
  - `Fiber.currentSpan` moved to `fiber.cache.span`
  - HTTP server addresses are `InetAddressV4`/`InetAddressV6` instead of `TcpAddress`
  - Object JSON Schema now emits `additionalProperties: true`
  - Schema `Union` AST stores matching as `options.mode` instead of `mode`

## 2.1.0-beta.41

### Patch Changes

- 8bd5bfe: Update effect packages to `4.0.0-rc.112` (from `beta.107`): `effect`, `@effect/platform-node`, `@effect/platform-browser`, `@effect/atom-vue`, `@effect/sql-sqlite-node`, `@effect/vitest`. Sync `repos/effect` subtree from `Effect-TS/effect` at `effect@4.0.0-rc.112`.

  API adaptations for rc.112:

  - cluster encoded driver `resetAddress` → batched `resetAddresses`
  - Cosmos `unprocessedMessages` honors optional `limit` / `addresses` (only claimed rows are returned)
  - Service Bus `Runners.make` supplies `codecFor` for schema-aware RPC serialization
  - `pnpm subtree:effect` passes `--url https://github.com/Effect-TS/effect.git` (published CLI still defaults to effect-smol)
  - JSON Schema check constraints are compacted onto the parent (`minLength`/`maxLength` instead of `allOf`)

## 2.1.0-beta.40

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

## 2.1.0-beta.39

### Patch Changes

- 68f1b39: Make `effa ue` update Effect and Effect App packages to the highest versions allowed by their existing semver ranges, including compatible prerelease updates.

## 2.1.0-beta.38

### Patch Changes

- e2c9ebd: Require an explicit `EFFA_GIST_CACHE_ID`, remove cache Gist discovery and automatic creation, and initialize missing company pointer files once.

## 2.1.0-beta.37

### Patch Changes

- b6dda09: Update effect packages to `4.0.0-beta.90` (from `beta.88`): `effect`, `@effect/platform-node`, `@effect/platform-browser`, `@effect/atom-vue`, `@effect/sql-sqlite-node`, `@effect/vitest`. No source changes required — typecheck and tests pass unchanged.

## 2.1.0-beta.36

### Patch Changes

- e8842aa: Update effect packages to `4.0.0-beta.88` (from `beta.86`): `effect`, `@effect/platform-node`, `@effect/platform-browser`, `@effect/atom-vue`, `@effect/sql-sqlite-node`, `@effect/vitest`. Also bump `@effect-app/cli` to `2.1.0-beta.35`. No source changes required — typecheck and tests pass unchanged.

## 2.1.0-beta.35

### Patch Changes

- ffd140f: Update effect packages to `4.0.0-beta.86` (from `beta.84`): `effect`, `@effect/platform-node`, `@effect/platform-browser`, `@effect/atom-vue`, `@effect/sql-sqlite-node`, `@effect/vitest`. No source changes required — typecheck and tests pass unchanged.

## 2.1.0-beta.34

### Patch Changes

- a354345: Move release tsconfig flattening from publish to pack lifecycle so package configs are restored before registry upload/auth can fail.
- a69da09: Publish from generated staging directories so release-only files are created outside the source package tree.

## 2.1.0-beta.33

### Patch Changes

- 32f05c8: Remove unused dependency declarations from package manifests.

## 2.1.0-beta.32

### Patch Changes

- b9312df: Prevent subtree sync commands from importing upstream git tags.

## 2.1.0-beta.31

### Patch Changes

- e7ad78c: Add `sync-effect-app` to sync vendored Effect App libs by pinned package version.
  The command prefers package-version git tags and supports `--ref latest` for main.
- e7ad78c: Sync Effect subtrees from a repository URL without requiring a local git remote.

## 2.1.0-beta.30

### Patch Changes

- 78d076a: Update effect packages to `4.0.0-beta.84` (`effect`, `@effect/platform-node`, `@effect/platform-browser`, `@effect/atom-vue`, `@effect/sql-sqlite-node`, `@effect/vitest`).

## 2.1.0-beta.29

### Patch Changes

- 3e855bc: Update Effect packages to `4.0.0-beta.83` (from `beta.74`): `effect`, `@effect/platform-node`, `@effect/platform-browser`, `@effect/sql-sqlite-node`, `@effect/atom-vue`, `@effect/vitest`.

  Adapt the infra workflow engines to beta.83 API changes:

  - `Schema.Defect` is now a constructor function — use `S.Defect()` when building the deferred-exit codec (the bare constant no longer produces a usable schema and crashed `toType`).
  - `Workflow` exposes its name as `_tag` instead of `name`. `WorkflowEngineSqlite`/`WorkflowEngineCosmos` now key the registry, codec caches, and persisted `workflow_name` off `workflow._tag`, fixing crash-recovery (stale-lease re-drive previously registered under an `undefined` key and never matched).

## 2.1.0-beta.28

### Patch Changes

- 55c6572: update packages

## 2.1.0-beta.27

### Patch Changes

- 7b28548: Add `effa sync --update [--ref <branch|tag|sha>]` to bump the pinned `ref` in `.shared.json` to the latest sha before syncing. Without `--ref` it resolves the shared repo's default branch HEAD; with `--ref` it resolves that ref (branches resolved against `origin/` so you get the latest remote commit). The resolved sha is written back to the lockfile. Omitting `--update` keeps the existing pin-and-sync behaviour.

## 2.1.0-beta.26

### Patch Changes

- bogus

## 2.1.0-beta.25

### Patch Changes

- 6138bc7: `effa sync-push`: propagate locally-deleted synced files. Previously, files removed from the consuming project were silently skipped (the loop bailed when `destAbs` didn't exist). Now they're recorded as deletions, `git rm`'d in the cache branch, and listed in the PR body alongside modifications.

## 2.1.0-beta.24

### Minor Changes

- 07dcd75: Add `effa sync` / `effa sync-diff` / `effa sync-push` subcommands for syncing content (architecture docs, e2e helpers, ts-plugins) from `effect-app/shared` into consuming projects per a project-side `.shared.json` lockfile.

  - `effa sync` — clone/checkout the shared repo at the pinned ref into `~/.cache/effa/shared/<slug>`, then copy the artifact map's files into the project (honoring `exclude`).
  - `effa sync-diff` — sha256 compare each tracked file against the cache copy; reports `M` (modified locally), `D` (missing from project), `E` (excluded).
  - `effa sync-push [--pr] [-m msg] [--branch name]` — branch in the cache off the pinned ref, copy modified project files in, commit, push. Optional `--pr` opens a PR via `gh pr create`.

  Lockfile shape:

  ```json
  {
    "repo": "github.com/effect-app/shared",
    "ref": "<sha>",
    "artifacts": { "<src-in-shared>": "<dest-in-project>" },
    "exclude": ["<src-path>"]
  }
  ```

## 2.1.0-beta.23

### Patch Changes

- b8b9080: update packages

## 2.1.0-beta.22

### Patch Changes

- 6cfd83d: update effect to latest beta

## 2.1.0-beta.21

### Patch Changes

- c991be1: update packages

## 2.1.0-beta.20

### Patch Changes

- 50ce7e6: Replace typescript-eslint with oxlint-tsgolint for type-aware lint. Drop ESLint entirely from non-vue packages (cli, effect-app, infra) — they now use only `oxlint --type-aware`. Vue packages keep ESLint to run `@effect-app/no-await-effect` (no tsgolint equivalent) via `@typescript-eslint/parser` + `vue-eslint-parser`.

## 2.1.0-beta.19

### Patch Changes

- 505bfa9: Add concurrent decode helper APIs and migrate decode callsites to use them.

  - Add `withDefaultParseOptions` and keep `DefaultParseOptions` centralized.
  - Export `decodeEffectConcurrently` and `decodeUnknownEffectConcurrently` from Schema and SchemaParser modules.
  - Update repository, queue, client, form, and CLI decode paths to use concurrent decode helpers.
  - Keep schema constructors free of hardcoded parse concurrency overrides.

## 2.1.0-beta.18

### Patch Changes

- c1e73de:

## 2.1.0-beta.17

### Patch Changes

- 8434b5f: preserve trailing newline when writing package.json files

## 2.1.0-beta.16

### Patch Changes

- d31253f: Refactor eligible schema classes and tagged classes to Opaque schemas, and migrate constructor call sites to use `.make` for those models.

## 2.1.0-beta.15

### Patch Changes

- c3299f7: update packages

## 2.1.0-beta.14

### Patch Changes

- Update effect packages to 4.0.0-beta.52

## 2.1.0-beta.13

### Minor Changes

- 97207c0: Add `sync-effect` CLI command to sync the Effect git subtree to the version pinned in package.json manifests.

## 2.0.1-beta.12

### Patch Changes

- fac725d: update effect to latest beta

## 2.0.1-beta.11

### Patch Changes

- 8267e7d: update to latest effect

## 2.0.1-beta.10

### Patch Changes

- 1f9d7da: fix missing toCodecJson usages

## 2.0.1-beta.9

### Patch Changes

- cec026d: update packages

## 2.0.1-beta.8

### Patch Changes

- d867272: the return of `Context`

## 2.0.1-beta.7

### Patch Changes

- 10b55ff: update packages

## 2.0.1-beta.6

### Patch Changes

- a37aa38: Update to effect beta 43

## 2.0.1-beta.5

### Patch Changes

- 8c645d5: update to latest effect

## 2.0.1-beta.4

### Patch Changes

- 601a1ff: update effect to 4.0.0-beta.37 and drop the Schema Class disableValidation workaround now that the patched effect schema covers it

## 2.0.1-beta.3

### Patch Changes

- 75c72ee: update effect to 4.0.0-beta.36, adapt to Option<A> revert from A | undefined

## 2.0.1-beta.2

### Patch Changes

- 1c3c541: Update Effect dependencies to 4.0.0-beta.31 across workspace packages.
- de2359d: Update Effect dependencies to 4.0.0-beta.28 across workspace packages.
- 0d72f34: Update Effect dependencies to 4.0.0-beta.29 across workspace packages.

## 2.0.1-beta.1

### Patch Changes

- 01c70d0: update all teh tings

## 2.0.1-beta.0

### Patch Changes

- 64786af: Beta25

## 2.0.0

### Major Changes

- 7e9e02b: Update to Effect v4

## 1.29.2

### Patch Changes

- 5880020: bootstrap

## 1.29.1

### Patch Changes

- 5d043d3: propagate exit code

## 1.29.0

### Minor Changes

- 1a102e2: update packages

## 1.28.1

### Patch Changes

- 358782e: update packages

## 1.28.0

### Minor Changes

- 07f1de5: update packages and tsconfigs

## 1.27.0

### Minor Changes

- b8f5e30: update packages

## 1.26.5

### Patch Changes

- 7da965e: better multi-tenant handling (multi env, different caches)

## 1.26.4

### Patch Changes

- 36aba87: move gh presence check when logging in because of freakin' services initializations

## 1.26.3

### Patch Changes

- 25d353c: proper login

## 1.26.2

### Patch Changes

- 73288cc: move GH check

## 1.26.1

### Patch Changes

- d1a6901: check gh presence

## 1.26.0

### Minor Changes

- 2bcc323: add cli gist command to work with github gist files

## 1.25.0

### Minor Changes

- 6d8c512: update packages

## 1.24.0

### Minor Changes

- 3d49d81: update packages

## 1.23.25

### Patch Changes

- e31d54f: remove out of date wiki commands

## 1.23.24

### Patch Changes

- f35da3c: porting more to eslint shared config package

## 1.23.23

### Patch Changes

- 8096576: new eslint shared config package

## 1.23.22

### Patch Changes

- a3ac3bb: fix export (?)

## 1.23.21

### Patch Changes

- f9aee77: some fixes

## 1.23.20

### Patch Changes

- f6a3328: export base eslint files so that we import them in projects

## 1.23.19

### Patch Changes

- 539e2f2: minor wiki command enhancements

## 1.23.18

### Patch Changes

- 84be367: add command to update all but effect/effect-app packages

## 1.23.17

### Patch Changes

- d1dd883: other fml fixes

## 1.23.16

### Patch Changes

- ccbf803: fml

## 1.23.15

### Patch Changes

- 8994599: fix some wiki commands

## 1.23.14

### Patch Changes

- 2cad28a: some fixes to wiki commands

## 1.23.13

### Patch Changes

- d9280c7: fix init wiki

## 1.23.12

### Patch Changes

- 9ff7964: add wiki-init

## 1.23.11

### Patch Changes

- 7c2e428: pnpm effa wiki update

## 1.23.10

### Patch Changes

- 8133014: cli doc always fetch remote to not miss any update (like github wiki interface ones)

## 1.23.9

### Patch Changes

- 35f8488: fix sync cli command

## 1.23.8

### Patch Changes

- 5576081: cli command for interacting with wiki (v1)

## 1.23.7

### Patch Changes

- 8cb893c: dprint rules the world

## 1.23.6

### Patch Changes

- e81f093: remove watch add nuke

## 1.23.5

### Patch Changes

- de35a0f: add monitors for packagejson
- 8e1543e: add wrapping of child commands

## 1.23.4

### Patch Changes

- ca792d7: add some debug prints

## 1.23.3

### Patch Changes

- 62b36b0: fix monitors blocking next commands by forking them

## 1.23.2

### Patch Changes

- c12a49b: effect app cli to effect cli

## 1.23.1

### Patch Changes

- 20293b1: add ncu:effect and ncu:effect-app commands

## 1.23.0

### Minor Changes

- 0f2b2cf: update packages

## 1.22.1

### Patch Changes

- b095bb5: tscp

## 1.22.0

### Minor Changes

- 2c217ce: update packages

## 1.21.1

### Patch Changes

- b771967: update packages

## 1.21.0

### Minor Changes

- eac9c67: update packages

## 1.20.1

### Patch Changes

- 49d93a5: update packages

## 1.20.0

### Minor Changes

- b1d4af4: housekeeping: update packages

## 1.19.0

### Minor Changes

- 8cb33d5: update packages

## 1.18.5

### Patch Changes

- 1e1f32b: housekeeping: update packages

## 1.18.4

### Patch Changes

- update packages

## 1.18.3

### Patch Changes

- 0fcab38: update packages

## 1.18.2

### Patch Changes

- ae71bd9: add missing link for vue-componentsy

## 1.18.1

### Patch Changes

- fdb1107: filter dir

## 1.18.0

### Minor Changes

- 14ea804: housekeeping: update packages

## 1.17.1

### Patch Changes

- 4c8dfb4: update packages

## 1.17.0

### Minor Changes

- e42d5fb: update to effect 3.14 with native rpc2

## 1.16.2

### Patch Changes

- 36996ed: housekeeping: update packages

## 1.16.1

### Patch Changes

- 63e966a: update packages

## 1.16.0

### Minor Changes

- 8be2984: housekeeping: update packages

## 1.15.0

### Minor Changes

- 1721761: improve: only update nearest controllers/routes.ts

## 1.14.0

### Minor Changes

- 9b2e385: update packages

## 1.13.2

### Patch Changes

- 9d11dfb: housekeeping: update packages

## 1.13.1

### Patch Changes

- ab9d1ea: housekeeping: update packages

## 1.13.0

### Minor Changes

- c8ebfb4: update packages

## 1.12.0

### Minor Changes

- 67023f8: kill \_cjs

## 1.11.4

### Patch Changes

- 9f504c6: update packages

## 1.11.3

### Patch Changes

- 750b46a: update packages

## 1.11.2

### Patch Changes

- 1bfc3d8: update packages

## 1.11.1

### Patch Changes

- 5ef6481: update packages

## 1.11.0

### Minor Changes

- 29a1a65: update packages

## 1.10.0

### Minor Changes

- d84aef7: update packages

## 1.9.0

### Minor Changes

- cc2c43e: update packages

## 1.8.0

### Minor Changes

- bump

## 1.7.1

### Patch Changes

- c971d73: update packages

## 1.7.0

### Minor Changes

- update

## 1.6.0

### Minor Changes

- f19762b: update packages

## 1.5.1

### Patch Changes

- 31c79d7: exit

## 1.5.0

### Minor Changes

- 4728346: add 'sync' command

## 1.4.1

### Patch Changes

- 412cb3d: update packages

## 1.4.0

### Minor Changes

- 590e5bf: update packages

## 1.3.0

### Minor Changes

- d4ab73f: update packages

## 1.2.1

### Patch Changes

- 19ea035: update packages

## 1.2.0

### Minor Changes

- d5623a6: update packages

## 1.1.2

### Patch Changes

- f68dbd2: update packages

## 1.1.1

### Patch Changes

- a66651b: m

## 1.1.0

### Minor Changes

- 964b0d2: refactor: merge adapters into infra

## 1.0.0

### Major Changes

- 13abe12: refactor: merge core into prelude

## 0.90.0

### Minor Changes

- d0471b1: refactor: merge @effect-app/schema into core

## 0.89.0

### Minor Changes

- 3872061: migrate to effect/Schema

## 0.88.0

### Minor Changes

- 480f0ef: add new controller setup support

## 0.87.1

### Patch Changes

- cda1477: update packages

## 0.87.0

### Minor Changes

- update packages

## 0.86.0

### Minor Changes

- c56949e: drop fluent extensions

## 0.85.0

### Minor Changes

- b9b64b8: housekeeping: update packages

## 0.84.0

### Minor Changes

- 65dcc73: update packages

## 0.83.0

### Minor Changes

- 4d2b804: housekeeping: update packages

## 0.82.0

### Minor Changes

- 190b139: update packages

## 0.81.1

### Patch Changes

- c710953: update packagesy

## 0.81.0

### Minor Changes

- 1018e58: update packages

## 0.80.1

### Patch Changes

- 11982eb: fix cli

## 0.80.0

### Minor Changes

- c5f5223: update packages

## 0.79.3

### Patch Changes

- e6eecd2: update packages

## 0.79.2

### Patch Changes

- ff

## 0.79.1

### Patch Changes

- fix

## 0.79.0

### Minor Changes

- 2143dd9: update packages

## 0.78.1

### Patch Changes

- f6066ac: update packages

## 0.78.0

### Minor Changes

- 79f58af: update packages

## 0.77.2

### Patch Changes

- b3ebc41: update packages

## 0.77.1

### Patch Changes

- f569681: update packages

## 0.77.0

### Minor Changes

- 613c148: update packages

## 0.76.0

### Minor Changes

- 8d0c511: update packages

## 0.75.0

### Minor Changes

- 9cc6f86: update packages

## 0.74.1

### Patch Changes

- 2c661c1: update packages

## 0.74.0

### Minor Changes

- 9ac9416: update packages

## 0.73.2

### Patch Changes

- 3411e78: update packages

## 0.73.1

### Patch Changes

- 128f636: update packages

## 0.73.0

### Minor Changes

- 2e29520: update packages

## 0.72.1

### Patch Changes

- c4dbb6c: update packages

## 0.72.0

### Minor Changes

- 0d1b378: update to latest schema

## 0.71.0

### Minor Changes

- 290a709: update packages

## 0.70.0

### Minor Changes

- ecb05f6: update packages

## 0.69.0

### Minor Changes

- revert form changes

## 0.68.0

### Minor Changes

- a9a81a1: cleanup ext

## 0.67.2

### Patch Changes

- fix

## 0.67.1

### Patch Changes

- 8dc2b62: improve link

## 0.67.0

### Minor Changes

- 7a3f05c: update packages

## 0.66.0

### Minor Changes

- bbaa558: bs

## 0.65.0

### Minor Changes

- e5b0d8e: update packages
- 2e2fa98: update packages

## 0.64.0

### Minor Changes

- 494842c: update packages

## 0.63.1

### Patch Changes

- 0334285: update packages

## 0.63.0

### Minor Changes

- 51253a2: update packages

## 0.62.0

### Minor Changes

- update packages

## 0.61.0

### Minor Changes

- d0a1774: update ts to 5.4.1-rc

## 0.60.0

### Minor Changes

- 7346691: update packages

## 0.59.0

### Minor Changes

- e8e8ee2: update packages

## 0.58.0

### Minor Changes

- 117be64: bump

## 0.57.0

### Minor Changes

- A new day

## 0.56.0

### Minor Changes

- c070e0d: update effect

## 0.55.1

### Patch Changes

- b7daa54: improve supported commands prompt

## 0.55.0

### Minor Changes

- db67c43: update bins

## 0.54.0

### Minor Changes

- 57fcfef: update packages

## 0.53.2

### Patch Changes

- 1168eb4: add link/unlink

## 0.53.1

### Patch Changes

- c550140: fix

## 0.53.0

### Minor Changes

- 25123dc: improve cli frontend

## 0.52.0

### Minor Changes

- 6e5c606: cl

## 0.51.0

### Minor Changes

- de336f6: src

## 0.50.1

### Patch Changes

- f10e630: update packages

## 0.50.0

### Minor Changes

- 47f46f0: use actual action name casing so that editor go to works.

## 0.49.1

### Patch Changes

- 7b40fa7: use full path

## 0.49.0

### Minor Changes

- m

## 0.48.0

### Minor Changes

- bs

## 0.47.0

### Minor Changes

- c8a07bc: fix path

## 0.46.0

### Minor Changes

- e5cdd42: update packages

## 0.45.0

### Minor Changes

- update to latest Effect "minor"

## 0.44.0

### Minor Changes

- c29b6ff: bump

## 0.43.0

### Minor Changes

- bump

## 0.42.1

### Patch Changes

- 0a898f8: update packages

## 0.42.0

### Minor Changes

- 449b343: update packages

## 0.41.0

### Minor Changes

- 2fd03d3: update packages

## 0.40.0

### Minor Changes

- a30db88: update packages

## 0.39.0

### Minor Changes

- 3eb4057: update packages

## 0.38.0

### Minor Changes

- 4c915ea: update packages

## 0.37.0

### Minor Changes

- a894a63: update packages

## 0.36.0

### Minor Changes

- 7945f38: update packages

## 0.35.0

### Minor Changes

- 63425a7: update packages

## 0.34.0

### Minor Changes

- 82f0f0d: update packages

## 0.33.1

### Patch Changes

- cf6ae3c: update packages

## 0.33.0

### Minor Changes

- 46bd7be: update packages

## 0.32.0

### Minor Changes

- a681ab6: update packages

## 0.31.0

### Minor Changes

- a9e8b8f: update packages

## 0.30.0

### Minor Changes

- align v

## 0.29.0

### Minor Changes

- align v

## 0.28.0

### Minor Changes

- 1f6b9a1: update packages

## 0.27.0

### Minor Changes

- c528c33: initial alignment of Schema with effect/schema

## 0.26.0

### Minor Changes

- 6c180253: cleanup

## 0.25.1

### Patch Changes

- 7ff1f6f9: update packages

## 0.25.0

### Minor Changes

- 0a4bfbc7: update packages

## 0.24.0

### Minor Changes

- 90af6a41: update packages

## 0.23.1

### Patch Changes

- aa3c98d1: update packages

## 0.23.0

### Minor Changes

- update packages

## 0.22.1

### Patch Changes

- 780a6718: update packages

## 0.22.0

### Minor Changes

- housekeeping: update packages

## 0.21.2

### Patch Changes

- 838eeb10: update packages

## 0.21.1

### Patch Changes

- fix tsplus.config for pnpm

## 0.21.0

### Minor Changes

- update packages

## 0.20.0

### Minor Changes

- add match and update packages

## 0.19.0

### Minor Changes

- update packages

## 0.18.0

### Minor Changes

- housekeeping: update packages

## 0.17.0

### Minor Changes

- c80b9e7a: Updated to latest Effect

## 0.16.0

### Minor Changes

- housekeeping: update packages

## 0.15.0

### Minor Changes

- Update packages

## 0.14.0

### Minor Changes

- Update depdendencies

## 0.13.0

### Minor Changes

- update dependencies

## 0.12.0

### Minor Changes

- Update dependencies

## 0.11.0

### Minor Changes

- Update packages

## 0.10.0

### Minor Changes

- update dependencies

## 0.9.0

### Minor Changes

- Update packages

## 0.8.0

### Minor Changes

- Update to latest effect

## 0.7.0

### Minor Changes

- Update packages

## 0.6.0

### Minor Changes

- update packages

## 0.5.0

### Minor Changes

- Update tsplus with companion instance extensions

## 0.4.0

### Minor Changes

- Update Effect

## 0.3.1

### Patch Changes

- 02997e8f: FUP

## 0.3.0

### Minor Changes

- 4d49f303: Upgrade to @effect/data

## 0.2.7

### Patch Changes

- 82a54d23: Cleanup

## 0.2.6

### Patch Changes

- 89ee2cc5: Add root index.ts support

## 0.2.5

### Patch Changes

- 9ae82030: fix index

## 0.2.4

### Patch Changes

- fe896f8c: Fix m

## 0.2.3

### Patch Changes

- 5a37df3f: Improve cli

## 0.2.2

### Patch Changes

- 1cd7bbd9: write package.json at start

## 0.2.1

### Patch Changes

- 847c1eb0: Improve cli dirs

## 0.2.0

### Minor Changes

- Update annotations and leverage ForceLazy on Effect \_\_call

## 0.1.6

### Patch Changes

- 912ba66c: Update packages

## 0.1.5

### Patch Changes

- 2cc4390c: Fix cli

## 0.1.4

### Patch Changes

- dccdfe2a: cli: add packagejson levels

## 0.1.3

### Patch Changes

- 2946e475: Fix

## 0.1.2

### Patch Changes

- 5fd3e5f5: Add package json exports support

## 0.1.1

### Patch Changes

- f8d2dea7: Add index commands

## 0.1.0

### Minor Changes

- 9150d615: Prepare CLI for multi-command

## 0.0.2

### Patch Changes

- Initial release
