---
title: lexiq-collections
sidebar_class_name: new
---
import useBaseUrl from '@docusaurus/useBaseUrl';

`<lexiq-collections>` is a **native Custom Element** (a plain `HTMLElement` with its own Shadow DOM — **not** an `@angular/elements` wrapper) shipped from the secondary entry point `@sinequa/atomic-angular/elements`. It renders the full LexiQ "Collections" experience — grid/list of collections, a detail view, document preview, sharing and resumable (tus) uploads — inside one element, usable in any framework or in plain HTML.

## Features

- Full Collections app in a single tag, fully style-encapsulated (Shadow DOM + adopted constructable stylesheet)
- Grid/list, detail view, document preview, share modal, tus uploads
- Light/dark theming via the `theme` attribute (pure CSS, no JS)
- Reads the current user via `@sinequa/atomic`'s `fetchPrincipal()`; talks to the Container Management v2 API
- Registration is tree-shakable and idempotent (no top-level side effect)

## Usage

Register the element (once), configure `@sinequa/atomic`, then use the tag.

```ts title="app.config.ts"
import { setGlobalConfig } from "@sinequa/atomic";
import { provideLexiqCollectionsElements } from "@sinequa/atomic-angular/elements";

setGlobalConfig({ backendUrl: "/", app: "my-app" });

export const appConfig: ApplicationConfig = {
  providers: [provideLexiqCollectionsElements()],
};
```

```ts title="sample.component.ts"
import { Component, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";

@Component({
  selector: "sample-component",
  schemas: [CUSTOM_ELEMENTS_SCHEMA], // required for native custom-element tags
  template: `<lexiq-collections theme="dark" upload-endpoint="/tus"></lexiq-collections>`,
})
export class SampleComponent {}
```

For plain HTML/JS, call `registerLexiqCollectionsElements()` (or a single `defineLexiqCollections()`) instead of the Angular provider.

## API Reference

### Attributes

| Attribute | Type | Description |
|---|---|---|
| `theme` | `"light" \| "dark"` | Color theme. Pure CSS (`:host([theme="dark"])`); can be set/toggled at any time. |
| `upload-endpoint` | `string` | tus endpoint used by the upload flow. Read on demand (not observed). |

### Methods

| Method | Description |
|---|---|
| `showList()` / `hideList()` | Show/hide the collections list. |
| `showDetail(collectionId: string)` | Open a collection's detail view (deep-link safe — fetches the container if not on the loaded page). |
| `hideDetail()` | Close the detail view. |
| `openDocumentPreview(docRef)` / `closeDocumentPreview()` | Open/close the document preview. |
| `get collections` | Current cached collections. |

### Events

Custom element events are dispatched with `composed: true`, so they cross the Shadow DOM boundary. Namespaced (`:`) events cannot be bound with Angular's `(event)` syntax — use `renderer.listen` or a host listener.

| Event | Payload | Description |
|---|---|---|
| `lexiq-collections:collection-created` | `{ collection }` | A collection was created. |
| `lexiq-collections:collection-updated` | `{ collection }` | A collection was updated. |
| `lexiq-collections:mobile-nav-requested` | — | The mobile nav was requested. |
| `lexiq-collections:ask-followup` | *(context)* | A follow-up question was requested from a document. |

## Schemas

### Component Interaction

```mermaid
flowchart TD
  Host[Host page / Angular app] -->|setGlobalConfig + register| CE["&lt;lexiq-collections&gt;"]
  CE -->|attachShadow open| Shadow[Shadow root]
  Shadow -->|adoptedStyleSheets| CSS[Shared CSSStyleSheet]
  CE -->|connectedCallback| Views[list / detail / doc-preview / share / upload views]
  CE -->|composed events| Host
```

### Store Interaction

```mermaid
flowchart TD
  CE["&lt;lexiq-collections&gt;"] --> Store[(collectionsStore — EventTarget singleton)]
  Store -->|ensureLoaded / load| Atomic["@sinequa/atomic Container v2 API"]
  Atomic -->|fetch| Backend[(Sinequa backend)]
  Store -->|collections-loaded / -created / -updated| CE
```

## Notes

- The element performs network calls in `connectedCallback` (`fetchPrincipal`, `listContainers`) — the host must call `setGlobalConfig({ backendUrl, app })` **before** the element attaches.
- `@sinequa/atomic` (`>=2.1.0`) is a peer dependency and stays external so the element shares the host's `globalConfig` singleton.
- Styling is fully encapsulated: the host page's global CSS (e.g. Tailwind) does not cross the Shadow DOM boundary. Inherited CSS custom properties (design tokens) do.
