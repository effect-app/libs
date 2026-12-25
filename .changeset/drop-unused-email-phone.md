---
"effect-app": patch
---

Mark `Schema.Email` and `Schema.PhoneNumber` as pure, so bundlers drop them, and `validator`'s email check with them, when unused.
