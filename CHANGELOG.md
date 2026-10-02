# sinequa-mint

## 11.15.0-1

_Dernier build ES connu à la génération : es-11.15.0.1008 (indicatif, non garanti pour ce commit précis)._

### Minor Changes

- c4f09ee: ES-33410: move the document preview's search feature from a floating accordion aside panel into a popover behind a search-icon trigger in the preview actions toolbar, with tabs for extracts, entities, match locations, labels and similar documents. Fixes the accessibility issues of the previous `<details>`/`<summary>` panel.

### Patch Changes

- 311071c: Prevent the browser's implicit form submission when validating a search with the Enter key, so a page reload can never drop the active user override.
- b40ed5f: Fix the page scrollbar appearing when the preview is open by correcting the search content height offset, and open the search preview in a right-hand sheet below 1800px instead of a cramped third column.
- bffb95b: Hide the "Agent Debug" toggle on mobile and iPad viewports, where the debug popup can't open, and force debug mode off in the agent's runtime store on those viewports even if it was previously enabled on desktop.
- 5bf9ec5: Fix the sitemap's search category links, which pointed to the results page without selecting a tab: added the `t=<segment>` query param already used elsewhere for search tab navigation.
- f5961ab: Fix the search page's desktop layout height, which was wrongly subtracting the mobile fixed header's height (never present at desktop widths) instead of the sidebar-inset's own margin.
