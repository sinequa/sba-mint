---
"sinequa-mint": minor
---

Upgrade `@sinequa/atomic` to 2.14.0: new `apiPrefix` configuration option for servers that expose their API under a path (e.g. `/sinequa`). When neither `backendUrl` nor `apiPrefix` is configured, it is derived from the page URL (the path before `/app/` or `/app-debug/`); a trailing slash on `backendUrl` is now ignored.
