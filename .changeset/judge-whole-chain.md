---
"effect-app": patch
---

The build only marks a chain of calls as pure if every call in it is.

Since bundlers drop what is unused, `effect-app/Schema` no longer always adds `withConstructorDefault` and `withDecodingDefaultType` to effect's own `Schema.Date`, `Schema.Boolean` and `Schema.Number`. They were never part of effect's types. Read them from the `Date`, `Boolean` and `Number` of `effect-app/Schema`, which always have them.
