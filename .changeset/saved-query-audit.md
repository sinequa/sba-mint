---
"sinequa-mint": patch
---

Opening a saved search from the "My saved searches" page now logs `search.savedquery` with the saved search name in the audit logs, like VanillaSearch, instead of a plain `search.text` (ES-29584).
