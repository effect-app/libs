# @effect-app/eslint-shared-config

## 0.7.1

### Patch Changes

- Updated dependencies [780ba25]
  - @effect-app/eslint-codegen-model@2.0.2

## 0.7.0

### Minor Changes

- f6b8a12: Switch code formatting from `dprint` to `oxfmt` (`0.80.0`), replacing `./dprint.jsonc` export with `./oxfmtrc.json`.
- 924ae2f: Switch typechecking and type-aware linting to `tsrs` (`7.1.0-beta.tsrs4`), `oxlint` (`1.94.0`), and `@effect/tsgo` (`0.73.4`) (`effect-tsgo oxlint`), removing `@typescript/native-preview` and `oxlint-tsgolint`.

### Patch Changes

- Updated dependencies [924ae2f]
  - @effect-app/eslint-codegen-model@2.0.1

## 0.6.0

### Minor Changes

- 4b91f31: Add oxlint integration: run oxlint before ESLint, with `eslint-plugin-oxlint` disabling ESLint rules already covered by oxlint. Add repo-root `.oxlintrc.json` with shared rule config. Update `lint`/`lint-fix` scripts in cli, effect-app, and infra packages.
- 50ce7e6: Replace typescript-eslint with oxlint-tsgolint for type-aware lint. Drop ESLint entirely from non-vue packages (cli, effect-app, infra) — they now use only `oxlint --type-aware`. Vue packages keep ESLint to run `@effect-app/no-await-effect` (no tsgolint equivalent) via `@typescript-eslint/parser` + `vue-eslint-parser`.
- af43f2f: Add `no-await-effect` lint rule that errors when awaiting Effect, Option, Result, or Fiber values from the effect library. Enabled when type-checked linting is active (`ESLINT_TS=1`).

### Patch Changes

- b3ea988: update dprint plugins
- 50ce7e6: Cleanup after tsgolint + oxlint-codegen-plugin migration:

  - Wire `@effect-app/eslint-codegen-model/oxlint` via `jsPlugins` object form (`{ name: "codegen", specifier: ... }`) so the `codegen/codegen` rule key resolves.
  - Drop `eslint-plugin-codegen` dep, patch, and `augmentedConfig` helper — codegen now runs through oxlint.
  - Break cyclic workspace dep between `eslint-codegen-model` and `eslint-shared-config`; remove dead `eslint.config.mjs` from `eslint-codegen-model`.
  - Switch `@effect-app/vue` to oxlint-only (no `.vue` files in `src`); drop its ESLint config and `eslint-shared-config` devDep.
  - Restore `@typescript-eslint` plugin and rules in shared `baseConfig` so inline `eslint-disable @typescript-eslint/...` directives resolve in `@effect-app/vue-components` (the only remaining ESLint consumer, for `.vue` files).
  - Add `globals.browser` to `vueConfig` so browser globals (`window`, `console`, `URL`, etc.) resolve.

- 52b0b01: Beta25
- 10b55ff: update packages
- 55c6572: update packages
- c991be1: update packages
- c9caa37: pin dprint/formatter
- c1e73de:
- 16b1cf9: update oxlint rule
- 22be885: Add `stripSuffixes` option to the meta codegen preset and configure `.Queries` stripping in the shared oxlint config.
- c82d746: dprint bs
- eb28ea5: bogus
- cec026d: update packages
- f58e58a: Add shared oxlintrc.json base config. Consumers extend via `"extends": ["./node_modules/@effect-app/eslint-shared-config/src/oxlintrc.json"]`. Note: oxlint does not merge `ignorePatterns` — repeat the base patterns and add project-specific ones.
- dba5779: namespaces
- 784c732: bs
- b8b9080: update packages
- 68c3ba6: fml
- 16bbd9c: ship shared dprint config and wire oxlint and dprint into package lint scripts
- c63c0af: Run configured Effect diagnostics through Oxlint's type-aware lint integration.
- 52b0b01: update all teh tings
- c3299f7: update packages
- Updated dependencies [21ac90a]
- Updated dependencies [50ce7e6]
- Updated dependencies [b2e0f62]
- Updated dependencies [34ab818]
- Updated dependencies [52b0b01]
- Updated dependencies [10b55ff]
- Updated dependencies [d605f3d]
- Updated dependencies [50b022e]
- Updated dependencies [f04327a]
- Updated dependencies [55c6572]
- Updated dependencies [c991be1]
- Updated dependencies [82655fa]
- Updated dependencies [50b022e]
- Updated dependencies [c1e73de]
- Updated dependencies [e71b67a]
- Updated dependencies [3b27909]
- Updated dependencies [22be885]
- Updated dependencies [25008fb]
- Updated dependencies [6fff09c]
- Updated dependencies [eb28ea5]
- Updated dependencies [830e1ce]
- Updated dependencies [a354345]
- Updated dependencies [cec026d]
- Updated dependencies [77efa95]
- Updated dependencies [025de47]
- Updated dependencies [a69da09]
- Updated dependencies [b8b9080]
- Updated dependencies [3613e87]
- Updated dependencies [8c753cb]
- Updated dependencies [52b0b01]
- Updated dependencies [c3299f7]
- Updated dependencies [ccd4845]
- Updated dependencies [52b0b01]
  - @effect-app/eslint-codegen-model@2.0.0

## 0.6.0-beta.36

### Patch Changes

- c63c0af: Run configured Effect diagnostics through Oxlint's type-aware lint integration.
  - @effect-app/eslint-codegen-model@2.0.0-beta.27

## 0.6.0-beta.35

### Patch Changes

- Updated dependencies [a354345]
- Updated dependencies [a69da09]
  - @effect-app/eslint-codegen-model@2.0.0-beta.27

## 0.6.0-beta.34

### Patch Changes

- Updated dependencies [e71b67a]
  - @effect-app/eslint-codegen-model@2.0.0-beta.26

## 0.6.0-beta.33

### Patch Changes

- Updated dependencies [21ac90a]
- Updated dependencies [d605f3d]
- Updated dependencies [82655fa]
  - @effect-app/eslint-codegen-model@2.0.0-beta.25

## 0.6.0-beta.32

### Patch Changes

- Updated dependencies [50b022e]
- Updated dependencies [50b022e]
  - @effect-app/eslint-codegen-model@2.0.0-beta.24

## 0.6.0-beta.31

### Patch Changes

- 55c6572: update packages
- Updated dependencies [55c6572]
  - @effect-app/eslint-codegen-model@2.0.0-beta.23

## 0.6.0-beta.30

### Patch Changes

- Updated dependencies [b2e0f62]
  - @effect-app/eslint-codegen-model@2.0.0-beta.22

## 0.6.0-beta.29

### Patch Changes

- 22be885: Add `stripSuffixes` option to the meta codegen preset and configure `.Queries` stripping in the shared oxlint config.
- Updated dependencies [22be885]
  - @effect-app/eslint-codegen-model@2.0.0-beta.21

## 0.6.0-beta.28

### Patch Changes

- bogus
- Updated dependencies
  - @effect-app/eslint-codegen-model@2.0.0-beta.20

## 0.6.0-beta.27

### Patch Changes

- b8b9080: update packages
- Updated dependencies [b8b9080]
  - @effect-app/eslint-codegen-model@2.0.0-beta.19

## 0.6.0-beta.26

### Patch Changes

- Updated dependencies [34ab818]
- Updated dependencies [ccd4845]
  - @effect-app/eslint-codegen-model@2.0.0-beta.18

## 0.6.0-beta.25

### Patch Changes

- Updated dependencies [f04327a]
  - @effect-app/eslint-codegen-model@2.0.0-beta.17

## 0.6.0-beta.24

### Patch Changes

- c991be1: update packages
- Updated dependencies [c991be1]
  - @effect-app/eslint-codegen-model@2.0.0-beta.15

## 0.6.0-beta.23

### Patch Changes

- Updated dependencies [830e1ce]
  - @effect-app/eslint-codegen-model@2.0.0-beta.14

## 0.6.0-beta.22

### Patch Changes

- b3ea988: update dprint plugins
  - @effect-app/eslint-codegen-model@2.0.0-beta.13

## 0.6.0-beta.21

### Patch Changes

- dba5779: namespaces
  - @effect-app/eslint-codegen-model@2.0.0-beta.13

## 0.6.0-beta.20

### Patch Changes

- Updated dependencies [8c753cb]
  - @effect-app/eslint-codegen-model@2.0.0-beta.13

## 0.6.0-beta.19

### Minor Changes

- 50ce7e6: Replace typescript-eslint with oxlint-tsgolint for type-aware lint. Drop ESLint entirely from non-vue packages (cli, effect-app, infra) — they now use only `oxlint --type-aware`. Vue packages keep ESLint to run `@effect-app/no-await-effect` (no tsgolint equivalent) via `@typescript-eslint/parser` + `vue-eslint-parser`.

### Patch Changes

- 50ce7e6: Cleanup after tsgolint + oxlint-codegen-plugin migration:
  - Wire `@effect-app/eslint-codegen-model/oxlint` via `jsPlugins` object form (`{ name: "codegen", specifier: ... }`) so the `codegen/codegen` rule key resolves.
  - Drop `eslint-plugin-codegen` dep, patch, and `augmentedConfig` helper — codegen now runs through oxlint.
  - Break cyclic workspace dep between `eslint-codegen-model` and `eslint-shared-config`; remove dead `eslint.config.mjs` from `eslint-codegen-model`.
  - Switch `@effect-app/vue` to oxlint-only (no `.vue` files in `src`); drop its ESLint config and `eslint-shared-config` devDep.
  - Restore `@typescript-eslint` plugin and rules in shared `baseConfig` so inline `eslint-disable @typescript-eslint/...` directives resolve in `@effect-app/vue-components` (the only remaining ESLint consumer, for `.vue` files).
  - Add `globals.browser` to `vueConfig` so browser globals (`window`, `console`, `URL`, etc.) resolve.
- Updated dependencies [50ce7e6]
  - @effect-app/eslint-codegen-model@2.0.0-beta.12

## 0.6.0-beta.18

### Patch Changes

- 16b1cf9: update oxlint rule
  - @effect-app/eslint-codegen-model@2.0.0-beta.11

## 0.6.0-beta.17

### Patch Changes

- c1e73de:
- Updated dependencies [c1e73de]
  - @effect-app/eslint-codegen-model@2.0.0-beta.11

## 0.6.0-beta.16

### Patch Changes

- Updated dependencies [6fff09c]
  - @effect-app/eslint-codegen-model@2.0.0-beta.10

## 0.6.0-beta.15

### Patch Changes

- 16bbd9c: ship shared dprint config and wire oxlint and dprint into package lint scripts
  - @effect-app/eslint-codegen-model@2.0.0-beta.9

## 0.6.0-beta.14

### Patch Changes

- f58e58a: Add shared oxlintrc.json base config. Consumers extend via `"extends": ["./node_modules/@effect-app/eslint-shared-config/src/oxlintrc.json"]`. Note: oxlint does not merge `ignorePatterns` — repeat the base patterns and add project-specific ones.
  - @effect-app/eslint-codegen-model@2.0.0-beta.9

## 0.6.0-beta.13

### Patch Changes

- Updated dependencies [25008fb]
- Updated dependencies [77efa95]
  - @effect-app/eslint-codegen-model@2.0.0-beta.9

## 0.6.0-beta.12

### Patch Changes

- Updated dependencies [025de47]
  - @effect-app/eslint-codegen-model@2.0.0-beta.8

## 0.6.0-beta.11

### Minor Changes

- 4b91f31: Add oxlint integration: run oxlint before ESLint, with `eslint-plugin-oxlint` disabling ESLint rules already covered by oxlint. Add repo-root `.oxlintrc.json` with shared rule config. Update `lint`/`lint-fix` scripts in cli, effect-app, and infra packages.

### Patch Changes

- c3299f7: update packages
- Updated dependencies [c3299f7]
  - @effect-app/eslint-codegen-model@2.0.0-beta.7

## 0.6.0-beta.10

### Minor Changes

- af43f2f: Add `no-await-effect` lint rule that errors when awaiting Effect, Option, Result, or Fiber values from the effect library. Enabled when type-checked linting is active (`ESLINT_TS=1`).

### Patch Changes

- @effect-app/eslint-codegen-model@2.0.0-beta.6

## 0.5.7-beta.9

### Patch Changes

- Updated dependencies [3b27909]
  - @effect-app/eslint-codegen-model@2.0.0-beta.6

## 0.5.7-beta.8

### Patch Changes

- Updated dependencies [3613e87]
  - @effect-app/eslint-codegen-model@2.0.0-beta.5

## 0.5.7-beta.7

### Patch Changes

- cec026d: update packages
- Updated dependencies [cec026d]
  - @effect-app/eslint-codegen-model@2.0.0-beta.4

## 0.5.7-beta.6

### Patch Changes

- 784c732: bs
  - @effect-app/eslint-codegen-model@2.0.0-beta.3

## 0.5.7-beta.5

### Patch Changes

- 68c3ba6: fml
  - @effect-app/eslint-codegen-model@2.0.0-beta.3

## 0.5.7-beta.5

### Patch Changes

- c82d746: dprint bs
  - @effect-app/eslint-codegen-model@2.0.0-beta.3

## 0.5.7-beta.4

### Patch Changes

- 10b55ff: update packages
- Updated dependencies [10b55ff]
  - @effect-app/eslint-codegen-model@2.0.0-beta.3

## 0.5.7-beta.3

### Patch Changes

- c9caa37: pin dprint/formatter
  - @effect-app/eslint-codegen-model@2.0.0-beta.2

## 0.5.7-beta.2

### Patch Changes

- 01c70d0: update all teh tings
- Updated dependencies [01c70d0]
  - @effect-app/eslint-codegen-model@2.0.0-beta.2

## 0.5.7-beta.1

### Patch Changes

- 64786af: Beta25
- Updated dependencies [64786af]
  - @effect-app/eslint-codegen-model@2.0.0-beta.1

## 0.5.7-beta.0

### Patch Changes

- Updated dependencies [880df28]
  - @effect-app/eslint-codegen-model@2.0.0-beta.0

## 0.5.6

### Patch Changes

- dcb2df4: bump down formatter
  - @effect-app/eslint-codegen-model@1.47.0

## 0.5.5

### Patch Changes

- 43334b4: try again
- d315086: patch dprint
  - @effect-app/eslint-codegen-model@1.47.0

## 0.5.2

### Patch Changes

- 344f332: bump to latest version again
  - @effect-app/eslint-codegen-model@1.47.0

## 0.5.3

### Patch Changes

- 8adb2df: downgrade dprint plugin
  - @effect-app/eslint-codegen-model@1.47.0

## 0.5.2

### Patch Changes

- 6a8546b: bump dprint plugin
  - @effect-app/eslint-codegen-model@1.47.0

## 0.5.1

### Patch Changes

- 2c0dc9d: patch fix?
  - @effect-app/eslint-codegen-model@1.47.0

## 0.5.0

### Minor Changes

- 1a102e2: update packages

### Patch Changes

- Updated dependencies [1a102e2]
  - @effect-app/eslint-codegen-model@1.47.0

## 0.4.1

### Patch Changes

- 358782e: update packages
- Updated dependencies [358782e]
  - @effect-app/eslint-codegen-model@1.46.1

## 0.4.0

### Minor Changes

- 07f1de5: update packages and tsconfigs

### Patch Changes

- Updated dependencies [07f1de5]
  - @effect-app/eslint-codegen-model@1.46.0

## 0.3.4

### Patch Changes

- eb86b8e: oops
  - @effect-app/eslint-codegen-model@1.45.0

## 0.3.3

### Patch Changes

- 46faf2c: update dprint plugin, removing custom hack
  - @effect-app/eslint-codegen-model@1.45.0

## 0.3.2

### Patch Changes

- m
  - @effect-app/eslint-codegen-model@1.45.0

## 0.3.2

### Patch Changes

- 6592c9e: improve: turn floating promises to error
  - @effect-app/eslint-codegen-model@1.45.0

## 0.3.1

### Patch Changes

- 587bc7b: bump patch
  - @effect-app/eslint-codegen-model@1.45.0

## 0.3.0

### Minor Changes

- b8f5e30: update packages

### Patch Changes

- Updated dependencies [b8f5e30]
  - @effect-app/eslint-codegen-model@1.45.0

## 0.2.1

### Patch Changes

- cec6576: set @typescript-eslint/unbound-method as error (note: it's a type aware rule)
  - @effect-app/eslint-codegen-model@1.44.0

## 0.2.0

### Minor Changes

- 6d8c512: update packages

### Patch Changes

- Updated dependencies [6d8c512]
  - @effect-app/eslint-codegen-model@1.44.0

## 0.1.1

### Patch Changes

- f5358fe: update plugin
  - @effect-app/eslint-codegen-model@1.43.0

## 0.1.0

### Minor Changes

- 3d49d81: update packages

### Patch Changes

- Updated dependencies [3d49d81]
  - @effect-app/eslint-codegen-model@1.43.0

## 0.0.13

### Patch Changes

- e366964: 120 line width
  - @effect-app/eslint-codegen-model@1.42.3

## 0.0.12

### Patch Changes

- 885a76f: enableTS is now defined again
  - @effect-app/eslint-codegen-model@1.42.3

## 0.0.11

### Patch Changes

- 3454a27: enable projectService only when ENV var is set
  - @effect-app/eslint-codegen-model@1.42.3

## 0.0.10

### Patch Changes

- 01e379a: always set tsconfigRootDir
  - @effect-app/eslint-codegen-model@1.42.3

## 0.0.9

### Patch Changes

- d6a394c: fix jsonc-parser
  - @effect-app/eslint-codegen-model@1.42.3

## 0.0.8

### Patch Changes

- f503246: fix missing dep
  - @effect-app/eslint-codegen-model@1.42.3

## 0.0.7

### Patch Changes

- 569fec4: trying to have an autonomous shared-config eslint
  - @effect-app/eslint-codegen-model@1.42.3

## 0.0.6

### Patch Changes

- 41ba3e9: fix publication
  - @effect-app/eslint-codegen-model@1.42.3

## 0.0.5

### Patch Changes

- 9c1de6c: trying to internally patch benten+2
  - @effect-app/eslint-codegen-model@1.42.3

## 0.0.4

### Patch Changes

- f35da3c: porting more to eslint shared config package
  - @effect-app/eslint-codegen-model@1.42.3

## 0.0.2

### Patch Changes

- 8096576: new eslint shared config package
- Updated dependencies [8096576]
  - @effect-app/eslint-codegen-model@1.42.3
