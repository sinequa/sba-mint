# Preview — component breakdown

How a document preview gets from "user clicks a result" to pixels on screen, and where the line sits
between generic pieces (`@sinequa/atomic-angular`) and Mint-specific ones (this folder).

## Entry points

A document is "selected" by writing to `SelectionStore` (article and/or id). Nothing in this folder
decides *when* that happens — it only reacts to the store. Two things read the selection and decide
what to render:

- **`document-type-registry.ts`** (`src/core/registry/`) maps a document's `docformat` to a
  `{ articleComponent, previewComponent }` pair, provided to the library through the
  `COMPONENTS_FOR_DOCUMENT_TYPE` token (wired in `src/app/app.config.ts`). Every document type in Mint
  today resolves to `PreviewComponent` (this folder) as its `previewComponent` — a per-type preview
  component is possible (a different `docformat` could point at a different one), just unused so far.
- **`SheetPreviewerComponent`** (`sheet-previewer.ts`) is the side-sheet host used almost everywhere
  (`/search`, `/widgets`, `/chat`, `/home`, mobile search). It opens a native `<dialog>` (galactik's
  `Sheet`) whenever `SelectionStore.article` is set, and picks one of two layouts:
  - **compact** (mobile, or a layout that forces it): a header with the title, `<preview-content>`
    below — the tabs, navbar and header are skipped entirely, there is no room for them.
  - **full** (desktop): the complete `<preview>` panel.

  A few desktop layouts (`search-desktop-layout.html`, `home.ts`, `widgets.layout.ts`) render `<preview>`
  directly instead, as an inline panel rather than a sheet.

## Component tree

```mermaid
flowchart TD
    SP[SheetPreviewerComponent] -->|compact| PC0["preview-content (lib)"]
    SP -->|full / direct use| P[PreviewComponent — preview.ts]

    P --> NAV[PreviewNavbarComponent]
    P --> HDR["preview-header (lib) + projected rows"]
    P --> TABS[PreviewTabsComponent]
    P --> ADV["advanced-search (lib) — floating search-in-document panel"]

    NAV --> DLG[PreviewDialogComponent — expand to modal]

    TABS --> CS["converter-select (lib)"]
    TABS --> PC1["preview-content (lib)"]
    TABS -->|NgComponentOutlet + PREVIEW_ASSISTANT_COMPONENT| ADAPT[AssistantSlotAdapter]
    DLG -->|direct import, no token yet| ASSIST["assistant (@pages/assistant)"]
    ADAPT --> ASSIST

    PC1 -.internal, not visible to Mint.-> PA["preview-actions (lib)"]
    PC1 -.-> PN["preview-navigator (lib)"]
    PC1 -.-> MD["MarkdownPipe (lib) — markdown-it fallback"]
```

## Visual composition

What `<preview>` (`preview.ts` / `preview.html`) actually lays out on screen, top to bottom, when a
document is selected:

![Preview panel — component composition](./preview-composition.svg)

No article selected: everything above the floating panel collapses to a bare `<preview-content />`
(`preview.html`'s `@else` branch) — no navbar, header or tabs, since there is nothing to navigate yet.
The **compact** layout picked by `SheetPreviewerComponent` on mobile skips straight to that same bare
`<preview-content>` too, under its own `SheetHeader` — the tree above (navbar/header/tabs) is desktop-only.

## What lives where, and why

| Piece | Lives in | Why |
| --- | --- | --- |
| `PreviewHeaderComponent` | lib (`components/preview/preview-header.ts`) | Generic collapsible shell (title + chevron + table). Which metadata rows to show is entirely app-specific, so the lib owns only the shell and Mint **projects** its own `<tr>`s (`preview.html`, `agent-preview.ts`) — location/authors/modified/labels/docformat today, another app could project fewer or different fields. |
| `PreviewActionsComponent` | lib (`components/preview/preview-actions.ts`) | Zoom fit/in/out are a real generic default for any zoomable preview, kept built-in. The AI-description toggle is app-specific and goes through its `[slot='extra-actions']` projection instead. |
| `PreviewContentComponent` | lib (`components/preview/preview-content.ts`) | The actual document renderer (iframe + converter + markdown fallback + AI-description overlay hook) — no Mint-specific logic left once the toggle moved to the slot above. Ships `preview-navigator`/`preview-actions`/`article-highlights` internally. |
| `ConverterSelectComponent` | lib (`components/converter-select/converter-select.ts`) | Pure function of `general.converters` + `previewData.conversions`; zero Mint coupling. |
| `MarkdownPipe` / `MarkdownRendererService` | lib (`pipes/`, `services/`) | `PreviewContentComponent`'s markdown fallback. `markdown-it` is an **optional peer dependency** of `@sinequa/atomic-angular` — installing it is only required for apps that render through this fallback (Mint does, hence it's in `package.json`). |
| `PreviewComponent` (this folder's `preview.ts`) | Mint | The orchestrator: lays out navbar + header + tabs + the floating advanced-search panel, and supplies the header's projected rows. Nothing here is generic enough to promote as a whole — it's the *composition*, not a primitive. |
| `PreviewNavbarComponent`, `PreviewDialogComponent`, `PreviewTabsComponent`, `SheetPreviewerComponent` | Mint | Still coupled to Mint concerns: `PreviewDialogComponent` imports `@pages/assistant`'s `AssistantComponent` directly (no token yet — see below); `PreviewTabsComponent` also composes `ConverterSelectComponent` (not promoted as part of `PreviewTabsComponent` itself, since promoting the whole component would drag its layout/tab decisions along). |

## The two DI tokens

Both patterns exist so the generic library components never import Mint code directly — Mint plugs
its own pieces in from the outside, through `src/app/app.config.ts`:

- **`COMPONENTS_FOR_DOCUMENT_TYPE`** (`src/core/registry/document-type-registry.ts`) — resolves a
  `docformat` to the article-card and preview components to render for it.
- **`PREVIEW_ASSISTANT_COMPONENT`** (`src/core/registry/preview-assistant-registry.ts`) — resolves a
  `"summary" | "discussion"` tab to `{ component, inputs } | undefined` (`undefined` hides the tab).
  `PreviewTabsComponent` mounts whatever it gets via `NgComponentOutlet`, merging in its own local UI
  state (`showAssistant`, and an `onStreamingChange` callback standing in for an `@Output` — see
  `PreviewAssistantInputs` in the lib — since `NgComponentOutlet` only binds inputs). The registry
  function returns Mint's `AssistantSlotAdapter` (`src/pages/assistant/assistant-slot-adapter.ts`), a
  thin wrapper that bridges `AssistantComponent`'s `(isStreaming)` output to that callback —
  `AssistantComponent` itself stays untouched.

  `PreviewDialogComponent` does **not** go through this token yet — it still imports `AssistantComponent`
  directly. Wiring it through `PREVIEW_ASSISTANT_COMPONENT` too is the natural next step if/when its own
  promotion to the library is worth doing.

## File map

| File | Role |
| --- | --- |
| `preview.ts` / `preview.html` | Full desktop panel: navbar + header + tabs + floating advanced-search. |
| `preview-navbar/` | Toolbar above the document: back, open externally, expand-to-dialog, bookmark, copy link, toggle search-in-document. |
| `dialog/preview-dialog.ts` | Modal "expanded" view — two-column layout, its own chat/summary/find sidebar. |
| `preview-tabs/preview-tabs.ts` | The preview/summary/discussion `Tabs`, converter dropdown, assistant slot mounting. |
| `sheet-previewer.ts` | Side-sheet host: picks the compact (mobile) or full layout, owns focus handover and open/close lifecycle. |
