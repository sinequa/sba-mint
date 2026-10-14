---
"sinequa-mint": patch
---

Move to `@sinequa/atomic-angular@2.0.0-next.62` and `@sinequa/galactik@2.0.0-next.54`: icons take their size from `width`/`height` attributes (they stay 16 px without CSS), the `SearchBar` buttons and `SavedSearchPopover` carry a visible name and a tooltip, list items no longer truncate their text by default, and a search saved from the home page keeps its query, and the list-panel footer shows "See more" instead of its raw translation key. The "Search" button and the operator selects of the advanced-search panel no longer show their raw translation key. The advanced-search panel is translated and its fields are named: the filters are labelled by their display or by the column name marked `lang="en"`, the headings are `<h2>`, and the English defaults of galactik are passed translated in the filters, labels and workspaces screens.
