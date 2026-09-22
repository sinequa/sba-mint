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
  (`/search`, `/widgets`, `/home`, `/assistant`, mobile search). It opens a native `<dialog>` (galactik's
  `Sheet`) whenever `SelectionStore.article` is set, and picks one of two layouts:
  - **compact** (mobile, or a layout that forces it): a header with the title, `<preview-content>`
    below — the tabs, navbar and header are skipped entirely, there is no room for them.
  - **full** (desktop): the complete `<preview>` panel.

  A few desktop layouts (`search-desktop-layout.html`, `home.ts`, `widgets.layout.ts`) render `<preview>`
  directly instead, as an inline panel rather than a sheet.
- **`/chat`** (`src/pages/agent/agent-page-layout.ts`) also renders `<preview>` directly — inside a
  `ResizablePanel` on desktop, a full-screen `Sheet` on mobile — with
  `[showTabs]="false" [showAdvancedSearch]="false" [compactHeader]="true" [setPageTitle]="false"`.
  There used to be a separate, poorer sibling component (`agent-preview.ts`) for this; it was folded
  into `PreviewComponent` once the two had drifted enough to reproduce the same layout bug twice.
  These four inputs are the entire surface a narrower/leaner host needs to opt out of: tabs
  (preview/summary/discussion), the search-in-document trigger/popover (threaded down to
  `<preview-actions>`, see below), the wide-header padding/breakpoint, and the browser-tab-title side
  effect. `[navbarConfig]` still lets a caller fine-tune
  `PreviewNavbarConfig` on top (`/chat` uses it to hide the "expand" button below tablet width, where
  `PreviewDialogComponent` would be too cramped).

## Component tree

```mermaid
flowchart TD
    SP[SheetPreviewerComponent] -->|compact| PC0["preview-content (lib)"]
    SP -->|full / direct use| P[PreviewComponent — preview.ts]
    CHAT["/chat — agent-page-layout.ts"] -->|showTabs=false, showAdvancedSearch=false| P

    P --> NAV[PreviewNavbarComponent]
    P --> HDR["preview-header (lib) + projected rows"]
    P -->|showTabs, showAdvancedSearch| TABS[PreviewTabsComponent]
    P -->|"!showTabs — showAdvancedSearch"| PC2["preview-content (lib), no tabs"]

    NAV --> DLG[PreviewDialogComponent — expand to modal]

    TABS -->|showAdvancedSearch as showSearchActions| PC1["preview-content (lib)"]
    TABS --> CS["converter-select (lib)"]
    TABS -->|NgComponentOutlet + PREVIEW_ASSISTANT_COMPONENT| ADAPT[AssistantSlotAdapter]
    DLG -->|direct import, no token yet| ASSIST["assistant (@pages/assistant)"]
    ADAPT --> ASSIST

    PC1 -.internal, not visible to Mint.-> PA["preview-actions (lib)"]
    PA -.showSearch && isPrimary.-> ADV["advanced-search-tabs (lib), behind a popover trigger — search + tabbed extracts/entities/match-locations/labels/similar-documents"]
    PC1 -.-> PN["preview-navigator (lib)"]
    PC1 -.-> MD["MarkdownPipe (lib) — markdown-it fallback"]
```

## Visual composition

What `<preview>` (`preview.ts` / `preview.html`) actually lays out on screen, top to bottom, when a
document is selected:

![Preview panel — component composition](./preview-composition.svg)

No selection (`id()` unset): everything collapses to a bare `<preview-content />` (`preview.html`'s
`@else` branch) — no navbar, header or tabs, since there is nothing to navigate yet. The header
section itself has its own, narrower gate (`article()`): the panel can mount with an `id` set and no
`article` resolved yet (see the `id`/`article` split below), in which case the tabs or plain
`preview-content` render immediately but the header stays absent until the article loads. The
**compact** layout picked by `SheetPreviewerComponent` on mobile skips straight to a bare
`<preview-content>` too, under its own `SheetHeader` — the tree above (navbar/header/tabs) is
desktop-only. `/chat` renders the same tree with `showTabs=false`/`showAdvancedSearch=false`, so it
gets navbar + header + plain `preview-content`, no tabs and no search-in-document trigger.

## Structural gate: `id` vs `article`

`PreviewComponent` mounts its content on `id()` (`SelectionStore.id`), not `article()`
(`SelectionStore.article`): `id` is set synchronously on selection, `article` resolves after the
record loads. Gating on `id` means `<preview-content>`/`<preview-tabs>` is created once per
selection and never destroyed/recreated while the article is still loading — only the header
section (which needs the resolved title/metadata) has its own nested `article()` gate. This matters
most for `/chat`, where a selection can carry only an `id` for a while (no `article` at all until the
agent's tool call resolves one), but it also makes `/search`/`/home`/`/widgets`/`/assistant` show the
document iframe a fraction of a second earlier than before (previously gated on `article()` too).

## What lives where, and why

| Piece | Lives in | Why |
| --- | --- | --- |
| `PreviewHeaderComponent` | lib (`components/preview/preview-header.ts`) | Generic collapsible shell (title + chevron + table). Which metadata rows to show is entirely app-specific, so the lib owns only the shell and Mint **projects** its own `<tr>`s in `preview.html` — location/authors/modified/labels/docformat today, another app could project fewer or different fields. |
| `PreviewActionsComponent` | lib (`components/preview/preview-actions.ts`) | Zoom fit/in/out, the search-in-document popover (`advanced-search-tabs` behind a native `[popover]` trigger, `[showSearch]` input) and the highlights popover are real generic defaults for any zoomable, searchable preview, kept built-in. The AI-description toggle is app-specific and goes through its `[slot='extra-actions']` projection instead. |
| `PreviewContentComponent` | lib (`components/preview/preview-content.ts`) | The actual document renderer (iframe + converter + markdown fallback + AI-description overlay hook) — no Mint-specific logic left once the toggle moved to the slot above. Ships `preview-navigator`/`preview-actions`/`article-highlights` internally. |
| `ConverterSelectComponent` | lib (`components/converter-select/converter-select.ts`) | Pure function of `general.converters` + `previewData.conversions`; zero Mint coupling. |
| `MarkdownPipe` / `MarkdownRendererService` | lib (`pipes/`, `services/`) | `PreviewContentComponent`'s markdown fallback. `markdown-it` is an **optional peer dependency** of `@sinequa/atomic-angular` — installing it is only required for apps that render through this fallback (Mint does, hence it's in `package.json`). |
| `PreviewComponent` (this folder's `preview.ts`) | Mint | The orchestrator: lays out navbar + header + tabs, and supplies the header's projected rows. `showAdvancedSearch` only threads a boolean down to `<preview-actions>` (lib) — the search feature itself lives entirely in the lib now. Nothing here is generic enough to promote as a whole, it's the *composition*, not a primitive. |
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
| `preview.ts` / `preview.html` | The panel: navbar + header + tabs by default, each one an input away from being switched off (`showTabs`, `showAdvancedSearch`, `compactHeader`, `setPageTitle`, `navbarConfig`) — see `/chat`'s usage in `agent-page-layout.ts`. |
| `preview-navbar/` | Toolbar above the document: back, open externally, expand-to-dialog, bookmark, copy link. The search-in-document trigger is not here — see `<preview-actions>` (lib), reached through `<preview-content>`. |
| `dialog/preview-dialog.ts` | Modal "expanded" view — two-column layout, its own chat/summary/find sidebar. |
| `preview-tabs/preview-tabs.ts` | The preview/summary/discussion `Tabs`, converter dropdown, assistant slot mounting. |
| `sheet-previewer.ts` | Side-sheet host: picks the compact (mobile) or full layout, owns focus handover and open/close lifecycle. |
