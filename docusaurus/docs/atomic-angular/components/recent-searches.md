---
title: RecentSearches
sidebar_class_name: update
---

The `RecentSearches` feature displays the current user's recent search queries as a paginated,
accessible list — click a row to re-run that search, use the hover-revealed action to remove it.

## Features

- Paginated list of the user's recent searches (`UserSettingsStore.recentSearches`)
- Click an entry to re-run the search (restores query text, tab and filters)
- Remove an entry via a hover-revealed delete action
- Filter-count and relative-date badges per entry
- "Load more" / "See all" footer, configurable via `RECENT_SEARCHES_CONFIG`
- Built on the shared `ListPanel`/`ListPanelHeader`/`ListPanelFooter` primitives (ARIA listbox) —
  same pattern as `SavedSearches`, `Bookmarks` and `Collections`

## Usage

### Basic Example

```ts title="sample.component.ts"
import { Component } from "@angular/core";
import { RecentSearchesComponent } from "@sinequa/atomic-angular";

@Component({
  selector: "sample-component",
  imports: [RecentSearchesComponent],
  template: `<recent-searches />`
})
export class SampleComponent {}
```

### Custom Options

```ts title="sample.component.ts"
import { Component } from "@angular/core";
import { RECENT_SEARCHES_CONFIG, RecentSearchesComponent } from "@sinequa/atomic-angular";
import type { SearchesConfig } from "@sinequa/atomic-angular";

const customOptions: SearchesConfig = {
  itemsPerPage: 20,
  showLoadMore: true,
  routerLink: "/my-recent-searches"
};

@Component({
  selector: "sample-component",
  imports: [RecentSearchesComponent],
  providers: [{ provide: RECENT_SEARCHES_CONFIG, useValue: customOptions }],
  template: `<recent-searches />`
})
export class SampleComponent {}
```

## API Reference

### Inputs

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `SearchesConfig` | `RECENT_SEARCHES_CONFIG` value (`{ itemsPerPage: 10, showLoadMore: true, routerLink: '/recent-searches' }`) | Overrides pagination size, "load more" visibility and the "see more" route, merged over the injected `RECENT_SEARCHES_CONFIG`. |

### Outputs

_None — clicking an entry re-runs the search directly via the router; there is no output to subscribe to._

## Schemas

### Component Interaction

```mermaid
flowchart TD
    RecentSearches[RecentSearchesComponent] --> Header[ListPanelHeader]
    RecentSearches --> Panel[ListPanel]
    RecentSearches --> Footer[ListPanelFooter]
    Panel -- "itemClick(search)" --> RecentSearches
    Panel -- "delete({item, index})" --> RecentSearches
    Footer -- "loadMore()" --> RecentSearches
```

### Store Interaction

```mermaid
flowchart TD
    User -- clicks a row --> RecentSearchesComponent
    RecentSearchesComponent -- reads recentSearches --> UserSettingsStore
    RecentSearchesComponent -- "deleteRecentSearch(index)" --> UserSettingsStore
    RecentSearchesComponent -- navigateToSearch --> Router
    UserSettingsStore -- persists --> Backend
```

## Notes

- Row content (history icon, label, filter-count/date badges) is rendered by `ListPanel` via a projected `<ng-template listPanelItem>` — see `features/recent-searches/recent-searches.ts`.
- Re-running a search is handled by the shared `navigateToSearch()` helper (`features/searches/navigate-to-search.ts`), also used by `SavedSearches`.
- Recent searches are added automatically elsewhere in the app (not by this component) and persisted via `UserSettingsStore`.
