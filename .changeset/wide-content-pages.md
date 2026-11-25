---
"sinequa-mint": minor
---

The content width chosen in Settings > Appearance (now "Content width") also applies to the search field of the home page and to the Collections and Workspaces pages, not only to the search results. The Workspaces pages are now centered and capped like the Collections ones. This needs the `@sinequa/atomic-angular` release that reads the `--content-max-width` variable; until then both pages keep their current width.
