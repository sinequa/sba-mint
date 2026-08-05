---
title: lexiq-collection-mention-list
sidebar_class_name: new
---
import useBaseUrl from '@docusaurus/useBaseUrl';

`<lexiq-collection-mention-list>` is a **native Custom Element** (plain `HTMLElement` + Shadow DOM — **not** `@angular/elements`) from `@sinequa/atomic-angular/elements`. It renders the collection rows used inside a host chat's "+"/"@" mention menu. Selection state lives in the shared `collectionsStore`, so several instances (one per open menu) and `<lexiq-collections>` itself stay in sync automatically.

## Features

- Checkbox rows for every collection, driven by the shared store
- Multiple instances stay selection-synced (store-backed, not per-element)
- Emits a `selection-changed` `CustomEvent` (`composed: true`)
- Style-encapsulated (Shadow DOM + shared constructable stylesheet)

## Usage

```ts title="sample.component.ts"
import { Component, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { setGlobalConfig } from "@sinequa/atomic";
import { registerLexiqCollectionsElements } from "@sinequa/atomic-angular/elements";

setGlobalConfig({ backendUrl: "/", app: "my-app" });
registerLexiqCollectionsElements(); // or provideLexiqCollectionsElements() at app level

@Component({
  selector: "sample-component",
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <lexiq-collection-mention-list (selection-changed)="onSelection($event)">
    </lexiq-collection-mention-list>
  `,
})
export class SampleComponent {
  onSelection(e: Event) {
    const { ids, count } = (e as CustomEvent<{ ids: string[]; count: number }>).detail;
  }
}
```

## API Reference

### Methods

| Method | Description |
|---|---|
| `get items` | The current collections as `{ id, icon, name, desc }[]`. |
| `selectById(id: string)` | Select a collection by id (updates the shared store, re-syncs all instances, emits `selection-changed`). |

### Events

| Event | Payload | Description |
|---|---|---|
| `selection-changed` | `{ ids: string[]; count: number }` | Emitted when the selection changes (checkbox toggle, row click, or `selectById`). `bubbles: true, composed: true`. |

## Schemas

### Component Interaction

```mermaid
flowchart TD
  Host[Host mention menu] --> CE["&lt;lexiq-collection-mention-list&gt;"]
  CE -->|attachShadow open + adopt CSS| Rows[Checkbox rows in shadow root]
  CE -->|selection-changed composed| Host
```

### Store Interaction

```mermaid
flowchart TD
  CE["&lt;lexiq-collection-mention-list&gt;"] -->|toggleSelected / selectById| Store[(collectionsStore — EventTarget singleton)]
  Store -->|ensureLoaded| Atomic["@sinequa/atomic Container v2 API"]
  Atomic -->|fetch| Backend[(Sinequa backend)]
  Store -->|selection-changed / collections-loaded / -created| CE
```

## Notes

- Subscribes to the store on `connectedCallback` and unsubscribes on `disconnectedCallback` — safe to mount/unmount repeatedly (one per open menu).
- Because selection lives in `collectionsStore`, toggling a row here updates every other Collections element on the page.
- Requires `setGlobalConfig({ backendUrl, app })` before use.
