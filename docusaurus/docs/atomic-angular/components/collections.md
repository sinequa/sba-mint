---
title: Collections
sidebar_class_name: update
---

The `Collections` feature displays the current user's saved collections (baskets) as a paginated,
accessible list — click a row to open a search scoped to that collection, use the
hover-revealed action to delete it.

## Features

- Paginated list of the user's collections (`UserSettingsStore.baskets`)
- Click a collection to open a search scoped to it
- Delete a collection via a hover-revealed action, with a confirmation dialog
- "Load more" / "See all" footer, configurable via `COLLECTIONS_CONFIG`
- Built on the shared `ListPanel`/`ListPanelHeader`/`ListPanelFooter` primitives (ARIA listbox) —
  same pattern as `Bookmarks`, `RecentSearches` and `SavedSearches`

## Usage

### Basic Example

```ts title="sample.component.ts"
import { Component } from "@angular/core";
import { CollectionsComponent } from "@sinequa/atomic-angular";

@Component({
  selector: "sample-component",
  imports: [CollectionsComponent],
  template: `<collections />`
})
export class SampleComponent {}
```

### Custom Options

```ts title="sample.component.ts"
import { Component } from "@angular/core";
import { COLLECTIONS_CONFIG, CollectionsComponent, CollectionsConfig } from "@sinequa/atomic-angular";

const customOptions: CollectionsConfig = {
  itemsPerPage: 20,
  showLoadMore: true,
  routerLink: "/my-collections"
};

@Component({
  selector: "sample-component",
  imports: [CollectionsComponent],
  providers: [{ provide: COLLECTIONS_CONFIG, useValue: customOptions }],
  template: `<collections />`
})
export class SampleComponent {}
```

## API Reference

### Inputs

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `CollectionsConfig` | `COLLECTIONS_CONFIG` value (`{ itemsPerPage: 10, showLoadMore: false, routerLink: '/collections' }`) | Overrides pagination size, "load more" visibility and the "see more" route, merged over the injected `COLLECTIONS_CONFIG`. |

### Outputs

_None — clicking a collection navigates directly via the router; there is no output to subscribe to._

## Schemas

### Component Interaction

```mermaid
flowchart TD
    Collections[CollectionsComponent] --> Header[ListPanelHeader]
    Collections --> Panel[ListPanel]
    Collections --> Footer[ListPanelFooter]
    Panel -- "itemClick(collection)" --> Collections
    Panel -- "delete({item, index})" --> Collections
    Footer -- "loadMore()" --> Collections
    Collections -- "DeleteCollection.call()" --> DeleteCollectionDialog
```

### Store Interaction

```mermaid
flowchart TD
    User -- clicks a row --> CollectionsComponent
    CollectionsComponent -- reads baskets --> UserSettingsStore
    DeleteCollectionDialog -- "deleteBasket(index)" --> UserSettingsStore
    CollectionsComponent -- "navigate /search?b=name" --> Router
    UserSettingsStore -- persists --> Backend
```

## Notes

- `CollectionsConfig` is an alias of the shared `ListPanelConfig` (`{ itemsPerPage?, showLoadMore?, routerLink? }`), also used by `Bookmarks`, `RecentSearches` and `SavedSearches`.
- Row content (icon, label) is rendered by `ListPanel` via a projected `<ng-template listPanelItem>` — see `features/collections/collections.html`.
- Deleting a collection opens the `DeleteCollection` confirmation dialog (`createCallable`); confirming calls `UserSettingsStore.deleteBasket(index)`.
- To add documents to a collection, see the separate `Add to Collection` dialog.
