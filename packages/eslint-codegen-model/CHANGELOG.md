# @effect-app/eslint-codegen-model

## 2.0.2

### Patch Changes

- 780ba25: Bundlers now drop what is unused: built modules mark the calls in their initializers as pure, `@effect-app/vue-components` declares its side effects, and the two command line programs declare theirs.

## 2.0.1

### Patch Changes

- 924ae2f: Switch typechecking and type-aware linting to `tsrs` (`7.1.0-beta.tsrs4`), `oxlint` (`1.94.0`), and `@effect/tsgo` (`0.73.4`) (`effect-tsgo oxlint`), removing `@typescript/native-preview` and `oxlint-tsgolint`.

## 2.0.0

### Major Changes

- 52b0b01: Effect v4 beta

### Minor Changes

- 34ab818: Add `importExtension` option to the `barrel` preset to control the file extension emitted on generated imports/exports (defaults to `.js`). Configurable per block, globally via the oxlint rule option `["error", { barrel: { importExtension: ".ts" } }]`, or via `codegen.config.json` (CLI also accepts `--config <path>`). Resolution order: preset default → global defaults → per-block options.
- 82655fa: feat: add native fork
- 3613e87: Add `TaggedRequestFor` helper to `makeRpcClient` that curries a `moduleName`, producing request classes with static `id` and `moduleName` properties. This enables passing request classes directly to `makeQueryKey` without going through `clientFor` first. The `clientFor` function no longer requires a `meta` property on the module when requests carry `moduleName`. The meta codegen preset now generates `Req = TaggedRequestFor(moduleName)`. Original `TaggedRequest` remains for backwards compatibility.

### Patch Changes

- 21ac90a: Unify generated model facades on `OpaqueFacade` and support class facades through encoded-key schema transforms.
- 50ce7e6: Cleanup after tsgolint + oxlint-codegen-plugin migration:

  - Wire `@effect-app/eslint-codegen-model/oxlint` via `jsPlugins` object form (`{ name: "codegen", specifier: ... }`) so the `codegen/codegen` rule key resolves.
  - Drop `eslint-plugin-codegen` dep, patch, and `augmentedConfig` helper — codegen now runs through oxlint.
  - Break cyclic workspace dep between `eslint-codegen-model` and `eslint-shared-config`; remove dead `eslint.config.mjs` from `eslint-codegen-model`.
  - Switch `@effect-app/vue` to oxlint-only (no `.vue` files in `src`); drop its ESLint config and `eslint-shared-config` devDep.
  - Restore `@typescript-eslint` plugin and rules in shared `baseConfig` so inline `eslint-disable @typescript-eslint/...` directives resolve in `@effect-app/vue-components` (the only remaining ESLint consumer, for `.vue` files).
  - Add `globals.browser` to `vueConfig` so browser globals (`window`, `console`, `URL`, etc.) resolve.

- b2e0f62: Allow oxlint codegen rule options so shared preset defaults can be configured.
- 52b0b01: Beta25
- 10b55ff: update packages
- d605f3d: Migrate `glob` 8 → 11. Use the named `globSync` export (glob 11 dropped the default export, which broke loading the package as an ESM oxlint plugin), and drop the stale `@types/glob` (glob 11 ships its own types). Also clears the package's pre-existing implicit-`any` typecheck errors.
- 50b022e: Harden model facades and add `OpaqueErrorFacadeClass`.

  - `OpaqueErrorFacadeClass`: facade `TaggedErrorClass`/`ErrorClass` while keeping
    `Cause.YieldableError` on the constructed instance (so `yield* new Err()`,
    `Effect.fail`, and `instanceof` keep working through the facade).
  - `OpaqueFacadeInput` relaxed to require only the codec service channels, so
    transformed schemas (`.pipe(encodeKeys/annotate/filter/...)`) can be facaded;
    `fields`/`copy`/`mapFields` flow through `OpaqueFacadeStatics` when present, and
    `to` is carried so models that compose via `X.to.fields` keep working.
  - Dropped the wide `fields`/`mapFields` overrides on the facade interfaces so the
    precise statics win (keeps `Q.project(X.mapFields(...))` typed).
  - Codegen (`eslint-codegen-model`): resolver prefers the private `_X` over the
    self-referential facade; converges static service types in one run; per-model
    classification (facade Opaque models, leave `Class` standard in mixed files);
    `Make` emitted as `type X = {...} | void` when the make-input is voidable;
    `readonly`-prefixed array/tuple elements parenthesized; value self-references in
    the moved `_X` body rewritten to `_X`; instance getters surface on `Self`.

- f04327a: Fix `toCamelCase`/`toPascalCase` in barrel preset to preserve case boundaries. Mixed-case input like `AnCamelCase` was collapsed to `Ancamelcase` because the word splitter only matched contiguous alphanumerics. Now splits on case transitions (matching prior `lodash.camelCase` + `startCase` behavior).
- 55c6572: update packages
- c991be1: update packages
- 50b022e: Add generated opaque model facades that expose static Type, Encoded, Make, and Schema declarations without leaking the private struct schema type to downstream project references.
- c1e73de:
- e71b67a: run codegen model from src locally
- 3b27909: Don't export `Req` in meta codegen preset
- 22be885: Add `stripSuffixes` option to the meta codegen preset and configure `.Queries` stripping in the shared oxlint config.
- 25008fb: Ignore commented-out exported classes when detecting model schemas for generated `Encoded` namespaces.
- 6fff09c: unify encoded function for when you use encodedKeys
- eb28ea5: bogus
- 830e1ce: Optimize codegen barrel and model plugins:

  - Drop `io-ts-extra`, `io-ts`, and `lodash` dependencies; replace with native JS helpers
  - Add fast string comparison (skip AST parse) for barrel and model equality checks
  - Avoid triple file reads in the CLI path: pass already-read source into `model` via context
  - Eliminate double read in `run()`: pass source string into `updateFile`
  - Extract shared logic (`blockRe`, helpers, `renderPreset`) into `src/shared/codegen-block.ts`
  - Remove dead `fs.existsSync`/`fs.statSync` checks in `model` preset
  - Use `Set` for O(1) dedup in `model` preset
  - Move `last` helper to module scope in `barrel` preset
  - Pre-compile all regex constants at module scope; use fresh `RegExp` copy per oxlint `Program` visit to avoid shared `lastIndex` mutations

- a354345: Move release tsconfig flattening from publish to pack lifecycle so package configs are restored before registry upload/auth can fail.
- cec026d: update packages
- 77efa95: Detect `Schema.Opaque<Self, Encoded>()` model classes in the model preset while excluding `Context.Opaque` service tags.
- 025de47: Fold the encoded-override support from `ExtendedClass` and `ExtendedTaggedClass` into `Class`, `TaggedClass`, `ErrorClass`, and `TaggedErrorClass`, and update model codegen to detect the new second-generic form.
- a69da09: Publish from generated staging directories so release-only files are created outside the source package tree.
- b8b9080: update packages
- 8c753cb: align with earlier updates
- 52b0b01: update all teh tings
- c3299f7: update packages
- ccd4845: set default barrel ext to .ts

## 2.0.0-beta.27

### Patch Changes

- a354345: Move release tsconfig flattening from publish to pack lifecycle so package configs are restored before registry upload/auth can fail.
- a69da09: Publish from generated staging directories so release-only files are created outside the source package tree.

## 2.0.0-beta.26

### Patch Changes

- e71b67a: run codegen model from src locally

## 2.0.0-beta.25

### Minor Changes

- 82655fa: feat: add native fork

### Patch Changes

- 21ac90a: Unify generated model facades on `OpaqueFacade` and support class facades through encoded-key schema transforms.
- d605f3d: Migrate `glob` 8 → 11. Use the named `globSync` export (glob 11 dropped the default export, which broke loading the package as an ESM oxlint plugin), and drop the stale `@types/glob` (glob 11 ships its own types). Also clears the package's pre-existing implicit-`any` typecheck errors.

## 2.0.0-beta.24

### Patch Changes

- 50b022e: Harden model facades and add `OpaqueErrorFacadeClass`.

  - `OpaqueErrorFacadeClass`: facade `TaggedErrorClass`/`ErrorClass` while keeping
    `Cause.YieldableError` on the constructed instance (so `yield* new Err()`,
    `Effect.fail`, and `instanceof` keep working through the facade).
  - `OpaqueFacadeInput` relaxed to require only the codec service channels, so
    transformed schemas (`.pipe(encodeKeys/annotate/filter/...)`) can be facaded;
    `fields`/`copy`/`mapFields` flow through `OpaqueFacadeStatics` when present, and
    `to` is carried so models that compose via `X.to.fields` keep working.
  - Dropped the wide `fields`/`mapFields` overrides on the facade interfaces so the
    precise statics win (keeps `Q.project(X.mapFields(...))` typed).
  - Codegen (`eslint-codegen-model`): resolver prefers the private `_X` over the
    self-referential facade; converges static service types in one run; per-model
    classification (facade Opaque models, leave `Class` standard in mixed files);
    `Make` emitted as `type X = {...} | void` when the make-input is voidable;
    `readonly`-prefixed array/tuple elements parenthesized; value self-references in
    the moved `_X` body rewritten to `_X`; instance getters surface on `Self`.

- 50b022e: Add generated opaque model facades that expose static Type, Encoded, Make, and Schema declarations without leaking the private struct schema type to downstream project references.

## 2.0.0-beta.23

### Patch Changes

- 55c6572: update packages

## 2.0.0-beta.22

### Patch Changes

- b2e0f62: Allow oxlint codegen rule options so shared preset defaults can be configured.

## 2.0.0-beta.21

### Patch Changes

- 22be885: Add `stripSuffixes` option to the meta codegen preset and configure `.Queries` stripping in the shared oxlint config.

## 2.0.0-beta.20

### Patch Changes

- bogus

## 2.0.0-beta.19

### Patch Changes

- b8b9080: update packages

## 2.0.0-beta.18

### Minor Changes

- 34ab818: Add `importExtension` option to the `barrel` preset to control the file extension emitted on generated imports/exports (defaults to `.js`). Configurable per block, globally via the oxlint rule option `["error", { barrel: { importExtension: ".ts" } }]`, or via `codegen.config.json` (CLI also accepts `--config <path>`). Resolution order: preset default → global defaults → per-block options.

### Patch Changes

- ccd4845: set default barrel ext to .ts

## 2.0.0-beta.17

### Patch Changes

- f04327a: Fix `toCamelCase`/`toPascalCase` in barrel preset to preserve case boundaries. Mixed-case input like `AnCamelCase` was collapsed to `Ancamelcase` because the word splitter only matched contiguous alphanumerics. Now splits on case transitions (matching prior `lodash.camelCase` + `startCase` behavior).

## 2.0.0-beta.15

### Patch Changes

- c991be1: update packages

## 2.0.0-beta.14

### Patch Changes

- 830e1ce: Optimize codegen barrel and model plugins:
  - Drop `io-ts-extra`, `io-ts`, and `lodash` dependencies; replace with native JS helpers
  - Add fast string comparison (skip AST parse) for barrel and model equality checks
  - Avoid triple file reads in the CLI path: pass already-read source into `model` via context
  - Eliminate double read in `run()`: pass source string into `updateFile`
  - Extract shared logic (`blockRe`, helpers, `renderPreset`) into `src/shared/codegen-block.ts`
  - Remove dead `fs.existsSync`/`fs.statSync` checks in `model` preset
  - Use `Set` for O(1) dedup in `model` preset
  - Move `last` helper to module scope in `barrel` preset
  - Pre-compile all regex constants at module scope; use fresh `RegExp` copy per oxlint `Program` visit to avoid shared `lastIndex` mutations

## 2.0.0-beta.13

### Patch Changes

- 8c753cb: align with earlier updates

## 2.0.0-beta.12

### Patch Changes

- 50ce7e6: Cleanup after tsgolint + oxlint-codegen-plugin migration:
  - Wire `@effect-app/eslint-codegen-model/oxlint` via `jsPlugins` object form (`{ name: "codegen", specifier: ... }`) so the `codegen/codegen` rule key resolves.
  - Drop `eslint-plugin-codegen` dep, patch, and `augmentedConfig` helper — codegen now runs through oxlint.
  - Break cyclic workspace dep between `eslint-codegen-model` and `eslint-shared-config`; remove dead `eslint.config.mjs` from `eslint-codegen-model`.
  - Switch `@effect-app/vue` to oxlint-only (no `.vue` files in `src`); drop its ESLint config and `eslint-shared-config` devDep.
  - Restore `@typescript-eslint` plugin and rules in shared `baseConfig` so inline `eslint-disable @typescript-eslint/...` directives resolve in `@effect-app/vue-components` (the only remaining ESLint consumer, for `.vue` files).
  - Add `globals.browser` to `vueConfig` so browser globals (`window`, `console`, `URL`, etc.) resolve.

## 2.0.0-beta.11

### Patch Changes

- c1e73de:

## 2.0.0-beta.10

### Patch Changes

- 6fff09c: unify encoded function for when you use encodedKeys

## 2.0.0-beta.9

### Patch Changes

- 25008fb: Ignore commented-out exported classes when detecting model schemas for generated `Encoded` namespaces.
- 77efa95: Detect `Schema.Opaque<Self, Encoded>()` model classes in the model preset while excluding `Context.Opaque` service tags.

## 2.0.0-beta.8

### Patch Changes

- 025de47: Fold the encoded-override support from `ExtendedClass` and `ExtendedTaggedClass` into `Class`, `TaggedClass`, `ErrorClass`, and `TaggedErrorClass`, and update model codegen to detect the new second-generic form.

## 2.0.0-beta.7

### Patch Changes

- c3299f7: update packages

## 2.0.0-beta.6

### Patch Changes

- 3b27909: Don't export `Req` in meta codegen preset

## 2.0.0-beta.5

### Minor Changes

- 3613e87: Add `TaggedRequestFor` helper to `makeRpcClient` that curries a `moduleName`, producing request classes with static `id` and `moduleName` properties. This enables passing request classes directly to `makeQueryKey` without going through `clientFor` first. The `clientFor` function no longer requires a `meta` property on the module when requests carry `moduleName`. The meta codegen preset now generates `Req = TaggedRequestFor(moduleName)`. Original `TaggedRequest` remains for backwards compatibility.

## 2.0.0-beta.4

### Patch Changes

- cec026d: update packages

## 2.0.0-beta.3

### Patch Changes

- 10b55ff: update packages

## 2.0.0-beta.2

### Patch Changes

- 01c70d0: update all teh tings

## 2.0.0-beta.1

### Patch Changes

- 64786af: Beta25

## 2.0.0-beta.0

### Major Changes

- 880df28: Effect v4 beta

## 1.47.0

### Minor Changes

- 1a102e2: update packages

## 1.46.1

### Patch Changes

- 358782e: update packages

## 1.46.0

### Minor Changes

- 07f1de5: update packages and tsconfigs

## 1.45.0

### Minor Changes

- b8f5e30: update packages

## 1.44.0

### Minor Changes

- 6d8c512: update packages

## 1.43.0

### Minor Changes

- 3d49d81: update packages

## 1.42.3

### Patch Changes

- 8096576: new eslint shared config package

## 1.42.2

### Patch Changes

- f6a3328: export base eslint files so that we import them in projects

## 1.42.1

### Patch Changes

- 8cb893c: dprint rules the world

## 1.42.0

### Minor Changes

- 0f2b2cf: update packages

## 1.41.0

### Minor Changes

- 0a82e7f: update packages

## 1.40.1

### Patch Changes

- b095bb5: tscp

## 1.40.0

### Minor Changes

- 2c217ce: update packages

## 1.39.1

### Patch Changes

- b771967: update packages

## 1.39.0

### Minor Changes

- eac9c67: update packages

## 1.38.1

### Patch Changes

- 49d93a5: update packages

## 1.38.0

### Minor Changes

- b1d4af4: housekeeping: update packages

## 1.37.0

### Minor Changes

- 8cb33d5: update packages

## 1.36.4

### Patch Changes

- 1e1f32b: housekeeping: update packages

## 1.36.3

### Patch Changes

- 8b7fdbe: update packages

## 1.36.2

### Patch Changes

- update packages

## 1.36.1

### Patch Changes

- 0fcab38: update packages

## 1.36.0

### Minor Changes

- 14ea804: housekeeping: update packages

## 1.35.1

### Patch Changes

- 4c8dfb4: update packages

## 1.35.0

### Minor Changes

- e42d5fb: update to effect 3.14 with native rpc2

## 1.34.3

### Patch Changes

- 771ac45: update packages

## 1.34.2

### Patch Changes

- 36996ed: housekeeping: update packages

## 1.34.1

### Patch Changes

- 63e966a: update packages

## 1.34.0

### Minor Changes

- 8be2984: housekeeping: update packages

## 1.33.0

### Minor Changes

- 9b2e385: update packages

## 1.32.0

### Minor Changes

- 2d0ad81: update packages

## 1.31.2

### Patch Changes

- 9d11dfb: housekeeping: update packages

## 1.31.1

### Patch Changes

- ab9d1ea: housekeeping: update packages

## 1.31.0

### Minor Changes

- c8ebfb4: update packages

## 1.30.4

### Patch Changes

- 9f504c6: update packages

## 1.30.3

### Patch Changes

- 750b46a: update packages

## 1.30.2

### Patch Changes

- 1bfc3d8: update packages

## 1.30.1

### Patch Changes

- 5ef6481: update packages

## 1.30.0

### Minor Changes

- 29a1a65: update packages

## 1.29.0

### Minor Changes

- d84aef7: update packages

## 1.28.0

### Minor Changes

- cc2c43e: update packages

## 1.27.2

### Patch Changes

- 125e2ea: update packages

## 1.27.1

### Patch Changes

- 0feb32c: update packages

## 1.27.0

### Minor Changes

- bump

## 1.26.1

### Patch Changes

- c971d73: update packages

## 1.26.0

### Minor Changes

- update

## 1.25.0

### Minor Changes

- f19762b: update packages

## 1.24.1

### Patch Changes

- 412cb3d: update packages

## 1.24.0

### Minor Changes

- 58d373f: switch from `From` to `Encoded`

## 1.23.0

### Minor Changes

- 590e5bf: update packages

## 1.22.0

### Minor Changes

- d4ab73f: update packages

## 1.21.0

### Minor Changes

- d5623a6: update packages

## 1.20.1

### Patch Changes

- f68dbd2: update packages

## 1.20.0

### Minor Changes

- 2dfcb9f: remove "resources" level from moduleName

## 1.19.0

### Minor Changes

- 3872061: migrate to effect/Schema

## 1.18.1

### Patch Changes

- cda1477: update packages

## 1.18.0

### Minor Changes

- 3d37a85: improve: moduleName as const

### Patch Changes

- 3d37a85: use as const

## 1.17.0

### Minor Changes

- update packages

## 1.16.0

### Minor Changes

- 9ddb31b: update packages

## 1.15.0

### Minor Changes

- 0effd97: update packages

## 1.14.0

### Minor Changes

- b9b64b8: housekeeping: update packages

## 1.13.0

### Minor Changes

- 65dcc73: update packages

## 1.12.0

### Minor Changes

- 4d2b804: housekeeping: update packages

## 1.11.0

### Minor Changes

- 1018e58: update packages

## 1.10.0

### Minor Changes

- b3d9a3e: update packages

## 1.9.1

### Patch Changes

- d08286c: update packages

## 1.9.0

### Minor Changes

- c5f5223: update packages

## 1.8.3

### Patch Changes

- d61e00a: fix rule

## 1.8.2

### Patch Changes

- f45f63d: fix typo

## 1.8.1

### Patch Changes

- update packages

## 1.8.0

### Minor Changes

- 08361d8: modulegen hack

## 1.7.4

### Patch Changes

- e6eecd2: update packages

## 1.7.3

### Patch Changes

- ff

## 1.7.2

### Patch Changes

- fix

## 1.7.1

### Patch Changes

- 0b399ce: update packages

## 1.7.0

### Minor Changes

- 2143dd9: update packages

## 1.6.1

### Patch Changes

- e120966: update packages
- f6066ac: update packages

## 1.6.0

### Minor Changes

- 79f58af: update packages

## 1.5.2

### Patch Changes

- b3ebc41: update packages

## 1.5.1

### Patch Changes

- f569681: update packages

## 1.5.0

### Minor Changes

- 613c148: update packages

## 1.4.0

### Minor Changes

- 8d0c511: update packages

## 1.3.0

### Minor Changes

- 9cc6f86: update packages

## 1.2.3

### Patch Changes

- 349c421: Update packages

## 1.2.2

### Patch Changes

- 9d944a1: update packages

## 1.2.1

### Patch Changes

- 2c661c1: update packages

## 1.2.0

### Minor Changes

- 9ac9416: update packages

## 1.1.2

### Patch Changes

- 3411e78: update packages

## 1.1.1

### Patch Changes

- 128f636: update packages

## 1.1.0

### Minor Changes

- 2e29520: update packages

## 1.0.4

### Patch Changes

- c99cdbb: update packages

## 1.0.3

### Patch Changes

- c4dbb6c: update packages

## 1.0.2

### Patch Changes

- caa40e4: update packagesy

## 1.0.1

### Patch Changes

- bf702ba: update packages

## 1.0.0

### Major Changes

- 4e9992f: effect 3.0!

## 0.75.0

### Minor Changes

- 0d1b378: update to latest schema

## 0.74.0

### Minor Changes

- 290a709: update packages

## 0.73.0

### Minor Changes

- ecb05f6: update packages

## 0.72.0

### Minor Changes

- 01f8283: cleanup: drop legacy `FromClass`

## 0.71.0

### Minor Changes

- revert form changes

## 0.70.0

### Minor Changes

- 7a3f05c: update packages

## 0.69.0

### Minor Changes

- bbaa558: bs

## 0.68.0

### Minor Changes

- e5b0d8e: update packages
- 2e2fa98: update packages

## 0.67.0

### Minor Changes

- 494842c: update packages

## 0.66.0

### Minor Changes

- 498deb0: update packages

## 0.65.0

### Minor Changes

- fd8f019: update packages

## 0.64.0

### Minor Changes

- 51253a2: update packages

## 0.63.0

### Minor Changes

- f2c3553: update packages

## 0.62.0

### Minor Changes

- update packages

## 0.61.0

### Minor Changes

- 5178025: update packages

## 0.60.1

### Patch Changes

- 326c1ce: fix model gen

## 0.60.0

### Minor Changes

- d0a1774: update ts to 5.4.1-rc

## 0.59.2

### Patch Changes

- 2fd7c69: fix for comments

## 0.59.1

### Patch Changes

- 5243e13: remove need for ts compiler

## 0.59.0

### Minor Changes

- 7346691: update packages

## 0.58.0

### Minor Changes

- e8e8ee2: update packages

## 0.57.1

### Patch Changes

- 0a312c3: update packages

## 0.57.0

### Minor Changes

- 117be64: bump

## 0.56.0

### Minor Changes

- A new day
- 78b3c9e: reduce tspuse

## 0.55.0

### Minor Changes

- c070e0d: update effect

## 0.54.0

### Minor Changes

- 57fcfef: update packages

## 0.53.1

### Patch Changes

- d8496db: peer

## 0.53.0

### Minor Changes

- d478694: handle double namespace as one

## 0.52.0

### Minor Changes

- 29c5f16: detsp

## 0.51.0

### Minor Changes

- 6e5c606: cl

## 0.50.0

### Minor Changes

- de336f6: src

## 0.49.1

### Patch Changes

- d7ebf34: enable sourcePrefix option

## 0.49.0

### Minor Changes

- m

## 0.48.0

### Minor Changes

- bs

## 0.47.0

### Minor Changes

- 17cfe0f: update packages

## 0.46.0

### Minor Changes

- c8a07bc: fix path

## 0.45.1

### Patch Changes

- 200a840: address

## 0.45.0

### Minor Changes

- c29b6ff: bump

## 0.44.0

### Minor Changes

- bump

## 0.43.0

### Minor Changes

- 034717f: update packages

## 0.42.0

### Minor Changes

- fa729da: detect instead the Extended Class, instead of the decorator

## 0.41.0

### Minor Changes

- 99f79ab: update packages

## 0.40.1

### Patch Changes

- dd60aca: fix

## 0.40.0

### Minor Changes

- a5c50bb: feat: add meta codegen

## 0.39.0

### Minor Changes

- 4c915ea: update packages

## 0.38.0

### Minor Changes

- 33dcf2e: update packages

## 0.37.0

### Minor Changes

- 63425a7: update packages

## 0.36.1

### Patch Changes

- c615f35: update packages

## 0.36.0

### Minor Changes

- 640d24a: update packages

### Patch Changes

- 640d24a: update package
- 640d24a: codegen update
- 640d24a: update packages

## 0.36.0-next.3

### Patch Changes

- 2b721f7: update packages

## 0.36.0-next.2

### Patch Changes

- 2597bfd: codegen update

## 0.36.0-next.1

### Patch Changes

- e7acd67: update package

## 0.36.0-next.0

### Minor Changes

- 87a6ac2: update packages

## 0.35.1

### Patch Changes

- 350f685: update packages

## 0.35.0

### Minor Changes

- 67eb741: update packages

## 0.34.0

### Minor Changes

- fb332b4: update packages

## 0.33.0

### Minor Changes

- a9e8b8f: update packages

## 0.32.0

### Minor Changes

- align v

## 0.31.0

### Minor Changes

- align v

## 0.30.0

### Minor Changes

- c528c33: initial alignment of Schema with effect/schema

## 0.29.1

### Patch Changes

- ab7eddc: update packages

## 0.29.0

### Minor Changes

- 6c180253: cleanup

## 0.28.0

### Minor Changes

- 0a4bfbc7: update packages

## 0.27.0

### Minor Changes

- 40a6c3b6: update packages

## 0.26.2

### Patch Changes

- 263a56b9: update packages

## 0.26.1

### Patch Changes

- aa3c98d1: update packages

## 0.26.0

### Minor Changes

- update packages

## 0.25.3

### Patch Changes

- 780a6718: update packages

## 0.25.2

### Patch Changes

- 838eeb10: update packages

## 0.25.1

### Patch Changes

- fix tsplus.config for pnpm

## 0.25.0

### Minor Changes

- update packages

## 0.24.0

### Minor Changes

- add match and update packages

## 0.23.0

### Minor Changes

- housekeeping: update packages

## 0.22.0

### Minor Changes

- Update packages

## 0.21.0

### Minor Changes

- Improve codegen

## 0.20.0

### Minor Changes

- update packages and cleanup

## 0.19.0

### Minor Changes

- update dependencies

## 0.18.0

### Minor Changes

- update packages

## 0.17.0

### Minor Changes

- Update to latest effect

## 0.16.0

### Minor Changes

- update packages

## 0.15.1

### Patch Changes

- fix glob

## 0.15.0

### Minor Changes

- fix double quotes

## 0.14.0

### Minor Changes

- Improve Encoded codegen

## 0.13.0

### Minor Changes

- Update tsplus with companion instance extensions

## 0.12.2

### Patch Changes

- 28d5530b: Fix Encoded

## 0.12.1

### Patch Changes

- 315487e5: Fix unneeded interface

## 0.12.0

### Minor Changes

- 0ed16973: Disable full-type generation by default

## 0.11.0

### Minor Changes

- Update annotations, drop Aspects for now

## 0.10.0

### Minor Changes

- 4d49f303: Upgrade to @effect/data

## 0.9.1

### Patch Changes

- 912ba66c: Update packages

## 0.9.0

### Minor Changes

- 67716050: Update to TS5 beta

## 0.8.2

### Patch Changes

- Disable trace

## 0.8.1

### Patch Changes

- Use ReadonlyMap

## 0.8.0

### Minor Changes

- bba14672: Update to latest @effect/io and @effect/data
