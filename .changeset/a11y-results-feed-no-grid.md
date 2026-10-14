---
"sinequa-mint": patch
---

Search results are exposed as a feed of articles (galactik `RowFeed`, `role="feed"`) instead of an ARIA grid without headers, which read as a layout table (RGAA 5.3). ↑↓, PageUp, PageDown, Home and End move from one result to the next. The side filters are native `details`/`summary` disclosures, no longer wrapped in a grid.
