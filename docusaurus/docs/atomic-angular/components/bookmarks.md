---
title: Bookmarks
sidebar_class_name: update
---

The `Bookmarks` feature displays the current user's bookmarked documents as a paginated,
accessible list — click a row to reopen the document in the preview drawer, use the
hover-revealed action to remove it.

## Features

- Paginated list of the user's bookmarks (`UserSettingsStore.bookmarks`)
- Click a bookmark to reopen the underlying document in the preview drawer
- Remove a bookmark via a hover-revealed delete action
- Author / parent-folder badges per entry, when present
- "Load more" / "See all" footer, configurable via `BOOKMARKS_CONFIG`
- Built on the shared `ListPanel`/`ListPanelHeader`/`ListPanelFooter` primitives (ARIA listbox) —
  same pattern as `Collections`, `RecentSearches` and `SavedSearches`

## Usage

### Basic Example

```ts title="sample.component.ts"
import { Component } from "@angular/core";
import { BookmarksComponent } from "@sinequa/atomic-angular";

@Component({
  selector: "sample-component",
  imports: [BookmarksComponent],
  template: `<bookmarks />`
})
export class SampleComponent {}
```

### Custom Options

```ts title="sample.component.ts"
import { Component } from "@angular/core";
import { BOOKMARKS_CONFIG, BookmarksComponent, BookmarksConfig } from "@sinequa/atomic-angular";

const customOptions: BookmarksConfig = {
  itemsPerPage: 20,
  showLoadMore: true,
  routerLink: "/my-bookmarks"
};

@Component({
  selector: "sample-component",
  imports: [BookmarksComponent],
  providers: [{ provide: BOOKMARKS_CONFIG, useValue: customOptions }],
  template: `<bookmarks />`
})
export class SampleComponent {}
```

## API Reference

### Inputs

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `BookmarksConfig` | `BOOKMARKS_CONFIG` value (`{ itemsPerPage: 10, showLoadMore: true, routerLink: '/bookmarks' }`) | Overrides pagination size, "load more" visibility and the "see more" route, merged over the injected `BOOKMARKS_CONFIG`. |

### Outputs

_None — clicking a bookmark opens the document directly via `DrawerStackService`; there is no output to subscribe to._

## Schemas

### Component Interaction

```mermaid
flowchart TD
    Bookmarks[BookmarksComponent] --> Header[ListPanelHeader]
    Bookmarks --> Panel[ListPanel]
    Bookmarks --> Footer[ListPanelFooter]
    Panel -- "itemClick(bookmark)" --> Bookmarks
    Panel -- "delete({item, index})" --> Bookmarks
    Footer -- "loadMore()" --> Bookmarks
```

### Store Interaction

```mermaid
flowchart TD
    User -- clicks a row --> BookmarksComponent
    BookmarksComponent -- reads bookmarks --> UserSettingsStore
    BookmarksComponent -- "unbookmark(id)" --> UserSettingsStore
    BookmarksComponent -- search + open --> QueryService
    QueryService --> DrawerStackService
    UserSettingsStore -- persists --> Backend
```

## Notes

- `BookmarksConfig` is an alias of the shared `ListPanelConfig` (`{ itemsPerPage?, showLoadMore?, routerLink? }`), also used by `Collections`, `RecentSearches` and `SavedSearches`.
- Row content (icon, label, author/parent-folder badges) is rendered by `ListPanel` via a projected `<ng-template listPanelItem>` — see `features/bookmarks/bookmarks.html` for the exact markup.
- Clicking a bookmark re-runs its associated query to resolve the current document, then opens it via `DrawerStackService`; if the record can't be found, a fallback search retries against the default query.
- Bookmarks are user-specific and persisted via `UserSettingsStore` (backend-backed).
