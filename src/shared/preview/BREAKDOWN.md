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
- **`PreviewComponent`** (this folder) is the only preview component. Its `mode` input picks the
  container and nothing else changes:
  - **`panel`** (default): drawn where the element is — docked in `/search` as a third column once the
    page is wide enough (976px, 1304px with the filter panel, see `search-layout-metrics.ts`), the
    `ResizablePanel` of `/chat`.
  - **`sheet`**: a native `<dialog>` (galactik's `Sheet`) opened whenever the selection has an `id`
    (`/search` when there is no room to dock it, `/home`, mobile search, `/chat` below 768px). A sheet picks
    one of two layouts: **compact** (`[compact]`, or the 768px service threshold when unset) — a
    sheet header with the title and `<preview-content>` below, no preview header or tabs (there is no room
    for them, but the action bar of `<preview-content>` is still there) — or **full**. `[fullscreen]` makes the sheet full-width without making it compact.
- **`/chat`** (`src/pages/agent/agent-page-layout.ts`) renders `<preview>` in a `ResizablePanel` on
  desktop and `<preview mode="sheet" [fullscreen]="true">` below 768px, with
  `[showTabs]="false" [showAdvancedSearch]="false" [compactHeader]="true" [setPageTitle]="false"`.
  There used to be a separate, poorer sibling component (`agent-preview.ts`) for this; it was folded
  into `PreviewComponent` once the two had drifted enough to reproduce the same layout bug twice.
  These four inputs are the entire surface a narrower/leaner host needs to opt out of: tabs
  (the document preview tab), the search-in-document trigger/popover (threaded down to
  `<preview-actions>`, see below), the wide-header padding/breakpoint, and the browser-tab-title side
  effect. `[navbarConfig]` still lets a caller fine-tune `PreviewNavbarConfig` on top.
- **Expanded view.** The header's expand button is there (full panel or
  sheet, except a full-screen one; the compact sheet has no header). Expanding is a third *state* of the same surface, not a second preview: there
  is still one `<preview-content>`, one iframe and one `POST api/v1/preview`, so a large document is
  never fetched twice. The surface changes shape in place: it becomes the room for two cards side by side, the document's
  (header, action bar, iframe) and the results of the find field (snippet, extracts, entities, similar documents), which
  `<preview-content findPanel="pinned">` declares and `<preview-find-panel>` shows next to the document's card, over the
  full height (the docked preview shows them in a popover under the field instead). A toggle at the end of the
  action bar shows or hides the card, the field opens it, and `Escape` puts it away before it collapses the view:
  - a **panel** is a `popover="manual"` div; `showPopover()` promotes it to the top layer, where
    `fixed inset-4` makes it a big centered box. The page behind is made `inert` (a popover has no
    focus trap), `Escape` collapses;
  - a **sheet** keeps its `<dialog>` and is restyled from a side edge into the same centered box.

  Nothing is re-parented — moving an iframe in the DOM reloads it. A View Transition
  (`preview-transition.ts`) morphs the document's column — the card that grows out of the panel — between the two shapes in
  both directions, and the results card slides in and out on its own (`src/styles/preview-transition.css`); no animation
  under `prefers-reduced-motion` or without the API. Picking a similar document in the pinned panel replaces the
  selection, since there is only one preview to show it.

## Component tree

```mermaid
flowchart TD
    SP["PreviewComponent (mode=sheet, compact)"] -->|compact| PC0["preview-content (lib)"]
    SP -->|full / direct use| P[PreviewComponent — preview.ts]
    CHAT["/chat — agent-page-layout.ts"] -->|showTabs=false, showAdvancedSearch=false| P

    P --> HDR["preview-header (lib) + projected icon, actions and rows"]
    P -->|showTabs, showAdvancedSearch| TABS[PreviewTabsComponent]
    P -->|"!showTabs — showAdvancedSearch"| PC2["preview-content (lib), no tabs"]


    TABS -->|showAdvancedSearch as showSearchActions| PC1["preview-content (lib)"]

    PC1 -.internal, not visible to Mint.-> PA["preview-actions (lib) — the bar above the document"]
    PA -.showSearch && isPrimary.-> ADV["advanced-search-tabs (lib), in the popover under the find field — snippet, extracts, entities, labels, similar documents"]
    PA -.-> CS["converter-select (lib)"]
    PA -.-> ZC["zoom-controls (lib)"]
    PA -.-> PN["preview-navigator (lib)"]
    PC1 -.-> MD["MarkdownPipe (lib) — markdown-it fallback"]
```

## Visual composition

What `<preview>` (`preview.ts` / `preview.html`) actually lays out on screen, top to bottom, when a
document is selected: the header (the title, its actions, its metadata), then `<preview-content>` — the
action bar, and the document on its grey desk.

![Preview panel — component composition](./preview-composition.svg)

No selection (`id()` unset): everything collapses to a bare `<preview-content />` (`preview.html`'s
`@else` branch) — no header or tabs, since there is nothing to show yet. The header itself mounts as soon
as there is an `id`, because its close button has to be there; only its metadata rows wait for the
`article` (see the `id`/`article` split below), so the tabs or plain `preview-content` render immediately
and the title falls back to the generic preview title until the article loads. The **compact** layout
picked by `PreviewComponent` in a compact sheet skips straight to a bare `<preview-content>` too, under
its own `SheetHeader` — the tree above (header/tabs) is desktop-only, but the action bar comes with
`<preview-content>`. `/chat` renders the same tree with `showTabs=false`/`showAdvancedSearch=false`, so it
gets header + plain `preview-content`, no tabs and no find field.

The header does not carry a border, and the action bar does not float over the document any more: the bar
sits between the header and a grey desk, and the document is the white sheet on it. A search reloads the
preview, so the bar is kept mounted through it (the focused find field survives); only the document area
shows the loading spinner.

## Structural gate: `id` vs `article`

`PreviewComponent` mounts its content on `id()` (`SelectionStore.id`), not `article()`
(`SelectionStore.article`): `id` is set synchronously on selection, `article` resolves after the
record loads. Gating on `id` means `<preview-content>`/`<preview-tabs>` is created once per
selection and never destroyed/recreated while the article is still loading — only the header's
metadata rows and its bookmark (which need the resolved record) have their own `article()` gate. This matters
most for `/chat`, where a selection can carry only an `id` for a while (no `article` at all until the
agent's tool call resolves one), but it also makes `/search`/`/home`/`/widgets` show the
document iframe a fraction of a second earlier than before (previously gated on `article()` too).

## What lives where, and why

| Piece | Lives in | Why |
| --- | --- | --- |
| `PreviewHeaderComponent` | lib (`components/preview/preview-header.ts`) | Generic header layout: the title (a link with an `href`, `titleClick` to audit it), `[slot='icon']`, `[slot='actions']`, `<tr slot="summary">` rows always visible and the other rows behind "More details". Which actions and metadata to show is entirely app-specific, so the lib owns only the layout and Mint **projects** its own in `preview.html`: the source icon; an `<overflow-actions>` row — bookmark, copy link and expand, all in the row, a fourth action would go into a "…" menu — and close; Mint puts no summary row: last update, location, authors, labels and type are all behind "More details". |
| `OverflowActionsComponent` | lib (`components/overflow-actions/overflow-actions.ts`) | The header's secondary actions (bookmark, copy link, expand) as one aligned row, with a "…" menu for what does not fit (`maxInline`, 3 by default). The default buttons are switched off through `config` or `OVERFLOW_ACTIONS_CONFIG`, a host adds its own as projected content or through `actions`. It was written in Mint (`src/shared/overflow-actions/`) and moved to the lib once it proved generic: it has its own `overflow-actions` translation scope, and its expand / collapse icons are galactik's `ExpandIcon` / `CollapseIcon`. Mint only decides what expanding means (`expandToggle`). |
| `PreviewActionsComponent` | lib (`components/preview/preview-actions.ts`) | The bar above the document: the find field with its results panel (`advanced-search-tabs` in a manual popover, `[showSearch]` input), the converter select, the highlights popover, the zoom buttons and the page navigation are real generic defaults for any zoomable, searchable preview, kept built-in. The AI-description toggle is app-specific and goes through its `[slot='extra-actions']` projection instead. |
| `PreviewContentComponent` | lib (`components/preview/preview-content.ts`) | The actual document renderer (iframe + converter + markdown fallback + AI-description overlay hook) — no Mint-specific logic left once the toggle moved to the slot above. Ships `preview-navigator`/`preview-actions`/`article-highlights` internally. |
| `ConverterSelectComponent` | lib (`components/converter-select/converter-select.ts`) | Pure function of `general.converters` + `previewData.conversions`; zero Mint coupling. |
| `MarkdownPipe` / `MarkdownRendererService` | lib (`pipes/`, `services/`) | `PreviewContentComponent`'s markdown fallback. `markdown-it` is an **optional peer dependency** of `@sinequa/atomic-angular` — installing it is only required for apps that render through this fallback (Mint does, hence it's in `package.json`). |
| `PreviewComponent` (this folder's `preview.ts`) | Mint | The orchestrator: lays out navbar + header + tabs, and supplies the header's projected rows. `showAdvancedSearch` only threads a boolean down to `<preview-actions>` (lib) — the search feature itself lives entirely in the lib now. Nothing here is generic enough to promote as a whole, it's the *composition*, not a primitive. |
| `PreviewTabsComponent` | Mint | Still coupled to Mint concerns. It is now a thin wrapper around `<preview-content>` (it only ever has one tab), but it stays: it is where the Assistant's summary and discussion tabs are plugged back in by `npm run assistant:enable`, whose patches name it in `scripts/assistant/patches.json`. It also hands the `findPanel` mode down. |

## The DI token

This pattern exists so the generic library components never import Mint code directly — Mint plugs
its own pieces in from the outside, through `src/app/app.config.ts`:

- **`COMPONENTS_FOR_DOCUMENT_TYPE`** (`src/core/registry/document-type-registry.ts`) — resolves a
  `docformat` to the article-card and preview components to render for it.

The Assistant integration (`PREVIEW_ASSISTANT_COMPONENT` slot, summary/discussion tabs, the expanded
view's chat/summary side panels) was removed from Mint with `@sinequa/assistant`. It is restored on
demand by `npm run assistant:enable` — see `docs/mint/integration/reintegrate-assistant/index.mdx`.

## File map

| File | Role |
| --- | --- |
| `preview.ts` / `preview.html` | The panel: header + tabs by default, each one an input away from being switched off (`showTabs`, `showAdvancedSearch`, `compactHeader`, `setPageTitle`, `navbarConfig`) — see `/chat`'s usage in `agent-page-layout.ts`. The header holds what the navbar used to: open the document (the title is the link), bookmark, copy the link and expand (`<overflow-actions>` of the lib), close. The find field is not here — see `<preview-actions>` (lib), reached through `<preview-content>`. |
| `preview-tabs/preview-tabs.ts` | A wrapper around `<preview-content>` (one tab, so no tab list is rendered). Kept for the Assistant kit. |
| `preview-transition.ts` | View Transition morph between the normal and expanded shapes. |
