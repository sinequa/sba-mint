---
"sinequa-mint": patch
---

Stop the background upload-status polling (`agent-workspace/status`) when the user leaves the Workspaces page. Files already being sent keep uploading, and coming back to the page brings the upload tracker up to date.
