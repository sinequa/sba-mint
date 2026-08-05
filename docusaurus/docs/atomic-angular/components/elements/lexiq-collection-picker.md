---
title: lexiq-collection-picker
sidebar_class_name: new
---
import useBaseUrl from '@docusaurus/useBaseUrl';

`<lexiq-collection-picker>` is a **native Custom Element** (plain `HTMLElement` + Shadow DOM — **not** `@angular/elements`) from `@sinequa/atomic-angular/elements`. It is the standalone Save/Move-to-collection popover for host pages that don't embed the full `<lexiq-collections>` app — e.g. a "Save" button in a chat message action bar. The anchor button lives in the host DOM; the floating card renders in the element's own shadow root.

## Features

- Save-to-collection and Move-to-collection popovers, anchored to any host element
- Style-encapsulated (Shadow DOM + shared constructable stylesheet)
- Emits DOM `CustomEvent`s (`save`/`unsave`/`moved`) that cross the shadow boundary (`composed: true`)
- Store-synced with any other Collections element on the page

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
    <lexiq-collection-picker #picker (save)="onSave($event)"></lexiq-collection-picker>
    <button (click)="picker.openSaveCard($event.target)">Save…</button>
  `,
})
export class SampleComponent {
  onSave(e: Event) {
    const { name } = (e as CustomEvent<{ name: string }>).detail;
  }
}
```

## API Reference

### Methods

| Method | Description |
|---|---|
| `openSaveCard(anchorEl, opts?)` | Open the Save-to-collection card anchored to `anchorEl`. |
| `closeSaveCard(anchorEl?)` | Close the Save card. |
| `triggerSaveFeedback(anchorEl, opts?)` | Show the "saved" feedback state on the anchor. |
| `openMoveMenu(anchorEl, targetItems, opts?)` | Open the Move-to-collection menu for `targetItems`. |
| `closeMoveMenu()` | Close the Move menu. |

`opts` is a `Partial<PickerOptions>` (exported from `@sinequa/atomic-angular/elements`).

### Events

Dispatched with `bubbles: true, composed: true` — catchable with Angular `(save)`, `(unsave)`, `(moved)`.

| Event | Payload | Description |
|---|---|---|
| `save` | `{ name: string }` | The document was saved to a collection. |
| `unsave` | — | The document was removed from a collection. |
| `moved` | — | The document(s) were moved to another collection. |

## Schemas

### Component Interaction

```mermaid
flowchart TD
  Host[Host button in host DOM] -->|openSaveCard anchorEl| CE["&lt;lexiq-collection-picker&gt;"]
  CE -->|attachShadow open + adopt CSS| Card[Floating card in shadow root]
  CE -->|save / unsave / moved composed| Host
```

### Store Interaction

```mermaid
flowchart TD
  CE["&lt;lexiq-collection-picker&gt;"] --> Store[(collectionsStore — EventTarget singleton)]
  Store -->|ensureLoaded / save / move| Atomic["@sinequa/atomic Container v2 API"]
  Atomic -->|fetch| Backend[(Sinequa backend)]
  Store -.->|collections-loaded / -created| CE
```

## Notes

- Requires `setGlobalConfig({ backendUrl, app })` before use (the popover loads collections via the Container v2 API).
- Registration is idempotent and tree-shakable — import just `defineLexiqCollectionPicker` if you only need this element.
- Selection state is shared through `collectionsStore`, so multiple Collections elements stay in sync.
