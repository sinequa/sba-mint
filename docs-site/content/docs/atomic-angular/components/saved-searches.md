---
title: SavedSearches
sidebar_class_name: update
---

The `SavedSearches` feature displays the current user's saved search queries as a paginated,
accessible list — click a row to re-run that search, use the hover-revealed action to remove it.
To let users save the current search, see the separate `SavedSearch` dialog.

## Features

- Paginated list of the user's saved searches (`UserSettingsStore.savedSearches`)
- Click an entry to re-run the search (restores query text, tab and filters)
- Remove an entry via a hover-revealed delete action
- Filter-count and relative-date badges per entry
- "Load more" / "See all" footer, configurable via `SAVED_SEARCHES_CONFIG`
- Built on the shared `ListPanel`/`ListPanelHeader`/`ListPanelFooter` primitives (ARIA listbox) —
  same pattern as `RecentSearches`, `Bookmarks` and `Collections`

## Usage

### Basic Example

```ts title="sample.component.ts"
import { Component } from "@angular/core";
import { SavedSearchesComponent } from "@sinequa/atomic-angular";

@Component({
  selector: "sample-component",
  imports: [SavedSearchesComponent],
  template: `<saved-searches />`
})
export class SampleComponent {}
```

### Custom Options

```ts title="sample.component.ts"
import { Component } from "@angular/core";
import { SAVED_SEARCHES_CONFIG, SavedSearchesComponent } from "@sinequa/atomic-angular";
import type { SearchesConfig } from "@sinequa/atomic-angular";

const customOptions: SearchesConfig = {
  itemsPerPage: 25,
  showLoadMore: false,
  routerLink: "/my-saved-searches"
};

@Component({
  selector: "sample-component",
  imports: [SavedSearchesComponent],
  providers: [{ provide: SAVED_SEARCHES_CONFIG, useValue: customOptions }],
  template: `<saved-searches />`
})
export class SampleComponent {}
```

## API Reference

### Inputs

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `SearchesConfig` | `SAVED_SEARCHES_CONFIG` value (`{ itemsPerPage: 10, showLoadMore: true, routerLink: '/saved-searches' }`) | Overrides pagination size, "load more" visibility and the "see more" route, merged over the injected `SAVED_SEARCHES_CONFIG`. |

### Outputs

_None — clicking an entry re-runs the search directly via the router; there is no output to subscribe to._

## Schemas

### Component Interaction

```mermaid
flowchart TD
    SavedSearches[SavedSearchesComponent] --> Header[ListPanelHeader]
    SavedSearches --> Panel[ListPanel]
    SavedSearches --> Footer[ListPanelFooter]
    Panel -- "itemClick(search)" --> SavedSearches
    Panel -- "delete({item, index})" --> SavedSearches
    Footer -- "loadMore()" --> SavedSearches
```

### Store Interaction

```mermaid
flowchart TD
    User -- clicks a row --> SavedSearchesComponent
    SavedSearchesComponent -- reads savedSearches --> UserSettingsStore
    SavedSearchesComponent -- "deleteSavedSearch(index)" --> UserSettingsStore
    SavedSearchesComponent -- navigateToSearch --> Router
    UserSettingsStore -- persists --> Backend
```

## Notes

- Row content (star icon, label, filter-count/date badges) is rendered by `ListPanel` via a projected `<ng-template listPanelItem>` — see `features/saved-searches/saved-searches.ts`.
- Re-running a search is handled by the shared `navigateToSearch()` helper (`features/searches/navigate-to-search.ts`), also used by `RecentSearches`.
- To save the *current* search, use the separate `SavedSearch` dialog (`features/saved-searches/saved-search.dialog.ts`) — this component only lists searches already saved.
