---
"sinequa-mint": patch
---

Stop the Workspaces page from retrying forever when the server refuses it with a 403 (for example with a license that does not grant Agent Workspace): the page now shows only "You don't have permission to do this." and a Retry button that reloads the whole page, and the background upload-status polling stops.
