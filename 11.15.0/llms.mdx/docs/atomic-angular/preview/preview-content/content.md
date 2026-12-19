# Preview Content (/atomic-angular/preview/preview-content)



`<preview-content>` is the whole document preview surface: it loads the previewed document, picks the right
rendering path (a converted-document iframe, or a Markdown fallback when no conversion is available), and
shows the action bar (`<preview-actions>`, which holds the page navigator) above it, on a grey desk the
document sits on like a white sheet.

<Callout title="Concept — conversion">
  A Sinequa index can store more than one rendered form of a document — its **conversions** (a PDF-like page
  image, a Markdown extraction, a multi-format bundle). `<preview-content>` resolves which conversion is active
  and swaps its whole rendering strategy (iframe vs. Markdown) based on it — this is not a cosmetic detail, the
  Markdown branch skips the iframe, so search-in-document and the page navigator are not available there.
  Highlights are: see [Highlights in a Markdown conversion](#highlights-in-a-markdown-conversion).
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="preview-content-basic" title="A document preview panel">
  <Lang value="angular">
    ```ts title="document-preview.component.ts"
    import { Component, input } from "@angular/core";
    import { PreviewContentComponent } from "@sinequa/atomic-angular";
    import type { Article, PreviewData } from "@sinequa/atomic";

    @Component({
      selector: "document-preview",
      imports: [PreviewContentComponent],
      template: `<preview-content [article]="article()" (onLoadedData)="onLoaded($event)" class="h-full" />`,
    })
    export class DocumentPreviewComponent {
      readonly article = input<Article>();

      protected onLoaded(data: PreviewData | undefined) {
        console.log("Preview loaded:", data?.record?.title);
      }
    }
    ```
  </Lang>
</CodeSample>

Leave `article` unset to preview whatever the shared selection store currently holds — the common case when
`<preview-content>` sits in a side panel or a route that reacts to document selection elsewhere on the page.

## How it works [#how-it-works]

```mermaid
flowchart TD
    Start["previewDataResource loads"] --> Markdown{"Markdown conversion\nand MARKDOWN_RENDERER provided?"}
    Markdown -->|"yes"| MD["Fetch the Markdown with displayHighlights=true,\nrender it with MARKDOWN_RENDERER + local CSS zoom\n(preview-actions without find and pages)"]
    Markdown -->|"no"| Validate["previewValidationResource HEAD-checks the cached URL"]
    Validate -->|"valid"| Iframe["iframe + preview-actions (find, zoom, pages…)"]
    Validate -->|"invalid"| Unavailable["Preview unavailable"]
```

The iframe stays hidden behind a spinner overlay until it posts a `ready` message back (its own layout has
settled) — only then does the component scroll it to the requested page and reveal it, so the user never sees
the intermediate scroll jump. A `current-page` message keeps `<preview-navigator>` in sync as the user scrolls
or pages manually inside the iframe.

### Highlights in a Markdown conversion [#highlights-in-a-markdown-conversion]

This branch needs a renderer, see [Render Markdown conversions](#render-markdown-conversions). The Markdown is
requested with `displayHighlights=true`. A server that supports it puts a mark around each
highlighted text: `U+FDD0` + id + `U+FDD1` before, `U+FDD2` + id + `U+FDD3` after, where the id is the one of the
HTML preview's span (`<category>_<n>`, e.g. `geo_1`). The shared `MarkdownRendererService` turns each pair into
`<span class="<category>" id="<id>">`, colored from the `HIGHLIGHTS` token the same way the iframe colors them
(`color-mix(in srgb, <bgColor> 33%, transparent)`). A Markdown without marks — a server that ignores the
parameter, or any other use of the `markdown` pipe — renders as before.

There is no iframe to message, so while the Markdown is shown `PreviewService` answers the panels itself on the
rendered `<div>`: selecting an occurrence (previous/next arrows, extracts and entities panels) scrolls to it and
outlines it, the category switches turn the background of a category off or on, and the extracts panel is built
from the paragraph, list item or heading around each extract. Highlights are the same ones as in the iframe, so
the panels need no change.

A highlight that crosses Markdown syntax (a link, a bold span) is cut into pieces that share one id: selecting it
selects all of them. An address that only the `linkify` option recognizes (`acme.com`) is no longer a link when a
highlight covers it.

## Recipes [#recipes]

### Render Markdown conversions [#render-markdown-conversions]

The renderer lives in the optional `@sinequa/atomic-angular/markdown` entry point, so that `markdown-it` is only
needed by the applications that use it. `<preview-content>` reads it from the `MARKDOWN_RENDERER` token, which
`provideMarkdownRenderer()` fills. Without it, a Markdown conversion is shown in the iframe like any other
conversion: as plain text, without highlights.

<CodeSample id="preview-content-markdown" title="Render Markdown conversions as formatted HTML">
  <Lang value="angular">
    ```ts title="app.config.ts"
    import type { ApplicationConfig } from "@angular/core";
    import { provideMarkdownRenderer } from "@sinequa/atomic-angular/markdown";

    // npm install markdown-it
    export const appConfig: ApplicationConfig = {
      providers: [provideMarkdownRenderer()],
    };
    ```
  </Lang>
</CodeSample>

The same entry point exports the `markdown` pipe (`MarkdownPipe`), the `MarkdownRendererService` it uses and the
`markdownHighlights` markdown-it plugin. The pipe needs no provider.

### Hide search-in-document in a narrow host [#hide-search-in-document-in-a-narrow-host]

`showSearchActions` reaches all the way down to `<preview-actions>`'s own `showSearch` input — set it once here
rather than wrapping the nested component yourself.

<CodeSample id="preview-content-narrow" title="A preview embedded in a resizable side panel">
  <Lang value="angular">
    ```ts title="side-panel-preview.component.ts"
    import { Component, input } from "@angular/core";
    import { PreviewContentComponent } from "@sinequa/atomic-angular";
    import type { Article } from "@sinequa/atomic";

    @Component({
      selector: "side-panel-preview",
      imports: [PreviewContentComponent],
      template: `<preview-content [article]="article()" [showSearchActions]="false" class="h-full" />`,
    })
    export class SidePanelPreviewComponent {
      readonly article = input<Article>();
    }
    ```
  </Lang>
</CodeSample>

### Hide the PDF download [#hide-the-pdf-download]

When the record has a `pdfUrl`, the bar shows a "Download PDF version" button — it opens the PDF in a new tab and audits the click as `Doc_CachePdf`. A host that does not want it sets `downloadablePdf` to `false`.

<CodeSample id="preview-content-no-pdf" title="A preview without the PDF download button">
  <Lang value="angular">
    ```ts title="read-only-preview.component.ts"
    import { Component, input } from "@angular/core";
    import type { Article } from "@sinequa/atomic";
    import { PreviewContentComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "app-read-only-preview",
      imports: [PreviewContentComponent],
      template: `<preview-content [article]="article()" [downloadablePdf]="false" class="h-full" />`,
    })
    export class ReadOnlyPreview {
      readonly article = input.required<Article>();
    }
    ```
  </Lang>
</CodeSample>

### Mirror the active conversion in a parent badge [#mirror-the-active-conversion-in-a-parent-badge]

`onConversionSelect` fires whenever the active conversion changes (including the very first auto-selection),
so a parent can mirror it without owning any conversion state of its own.

<CodeSample id="preview-content-conversion-badge" title="A &#x22;primary format&#x22; badge next to the preview">
  <Lang value="angular">
    ```ts title="preview-with-badge.component.ts"
    import { Component, input, signal } from "@angular/core";
    import { PreviewContentComponent } from "@sinequa/atomic-angular";
    import type { CConverter } from "@sinequa/atomic-angular";
    import type { Article } from "@sinequa/atomic";

    @Component({
      selector: "preview-with-badge",
      imports: [PreviewContentComponent],
      template: `
        @if (activeConverter(); as converter) {
          <span class="badge">{{ converter.display ?? converter.format }}</span>
        }
        <preview-content [article]="article()" (onConversionSelect)="activeConverter.set($event)" class="h-full" />
      `,
    })
    export class PreviewWithBadgeComponent {
      readonly article = input<Article>();
      protected readonly activeConverter = signal<CConverter | undefined>(undefined);
    }
    ```
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{
  article: {
    type: &#x22;Article | undefined&#x22;,
    description: &#x22;The document to preview. Left unset, falls back to the shared selection store's current article.&#x22;,
  },
  showSearchActions: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;Forwarded to preview-actions' showSearch — hides the search-in-document trigger/popover. Zoom and highlights stay unaffected.&#x22;,
  },
  showActions: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;`false` hides the whole action bar above the document (search, converter, highlights, zoom, page navigation). The document itself is unaffected.&#x22;,
  },
  downloadablePdf: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;`false` hides the \&#x22;Download PDF version\&#x22; button of the action bar. The button only shows when the record has a `pdfUrl`; it opens the PDF in a new tab and audits the click as `Doc_CachePdf`.&#x22;,
  },
  findPanel: {
    type: '&#x22;popover&#x22; | &#x22;pinned&#x22;',
    default: '&#x22;popover&#x22;',
    description: '&#x22;popover&#x22; opens the results of the find field under it. &#x22;pinned&#x22; shows them in a card of its own, which the host lays out beside the document with `<preview-find-panel>` — for a preview with room for it, like an expanded one.',
  },
  findPanelOpen: {
    type: &#x22;boolean (two-way)&#x22;,
    default: &#x22;true, false when the preview is narrower than 900px&#x22;,
    description: 'In &#x22;pinned&#x22; mode, whether the panel is shown. A toggle at the end of the bar flips it, and the field opens it when it takes the focus.',
  },
  class: { type: &#x22;string&#x22;, description: &#x22;Standard host class — the host itself carries display: block.&#x22; },
}"
/>

The pinned panel is declared by this component, which owns its state, and shown by `<preview-find-panel>` wherever the
host puts it: a host that switches `findPanel` between `"popover"` and `"pinned"` (an expanded view) never moves or
reloads the iframe. Without a `<preview-find-panel>` in the host's template, nothing shows in `"pinned"` mode but the
toggle. Below 900px of viewport the card is laid over the document rather than beside it. <kbd>Escape</kbd> puts the
panel away first, and only the next one reaches the host.

### Laying the pinned panel out [#laying-the-pinned-panel-out]

`<preview-find-panel>` is an outlet: it renders the card that `<preview-content>` offers through
`PreviewService.findPanelTemplate`, and nothing (no room, no gap) while there is none. It can sit anywhere in the
host's template — next to the header as well as next to the document — so the card can span the full height of the
preview, header included:

```html
<div class="flex gap-4">
  <section class="flex min-w-0 flex-1 flex-col">
    <preview-header title="..." />
    <preview-content [findPanel]="'pinned'" class="min-h-0 flex-1" />
  </section>
  <preview-find-panel />
</div>
```

The card carries its own look (border, radius, shadow) and a width of 380px; its height and place are the host's. The
card is named `preview-find` for the View Transitions API, so a host that animates its layout can have it come in and
go out.

### Outputs [#outputs]

<TypeTable
  type="{
  onLoadedData: { type: &#x22;OutputEmitterRef<PreviewData | undefined>&#x22;, description: &#x22;Emits once the preview data has loaded (or failed, as undefined).&#x22; },
  onConversionSelect: { type: &#x22;OutputEmitterRef<CConverter | undefined>&#x22;, description: &#x22;Mirrors the conversion selected inside preview-actions' converter dropdown.&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="There is no [conversion] input to set the active conversion from outside">
    Unlike what an older revision of this documentation claimed, `<preview-content>` has no `conversion` input.
    The active conversion is picked internally — auto-selected on load (defaults and primaries sorted first), then
    overridden once the user picks one in `<preview-actions>`'s converter dropdown, which lives several levels
    down inside this component. Read it back through `(onConversionSelect)` if a parent needs to display it;
    nothing feeds a value back in.
  </Accordion>

  <Accordion title="The preview never loads, silently, in an app with more than one web service">
    The preview resolves its query name from `?n=` in the URL, then from the route's data, then falls back to the
    app's default query — in that order. If your route shape does not carry a `wsName` where the library expects
    it, the preview silently asks the wrong (or no) web service for the document: the error interceptor
    deliberately skips the toast for the preview endpoint, and the failure is swallowed to release the loading
    spinner. Check the current route's query name matches the tab actually being previewed.
  </Accordion>

  <Accordion title="The AI-description toggle never shows up, even though I want it everywhere">
    It is not exposed as an input — it appears only when the currently active conversion is the **primary** one
    *and* the previewed article's own `flags` include `"ps"`. There is no way to force it on for a document that
    does not carry that flag.
  </Accordion>

  <Accordion title="Switching to a Markdown conversion loses search-in-document and the page navigator">
    Expected: the Markdown branch renders the content through `MARKDOWN_RENDERER` directly into a `<div>`, not
    into `preview.js`'s instrumented iframe — so nothing there can `postMessage` a search. The converter dropdown, the
    highlight buttons and a locally-reimplemented zoom (CSS `zoom`, not the iframe's transform-based one) are what
    that branch offers.
  </Accordion>

  <Accordion title="A Markdown conversion shows its raw text in the iframe">
    The application did not call `provideMarkdownRenderer()` (from `@sinequa/atomic-angular/markdown`): without a
    `MARKDOWN_RENDERER`, `<preview-content>` treats the Markdown conversion like any other and loads it in the iframe.
    Add the provider, and install `markdown-it`.
  </Accordion>

  <Accordion title="A Markdown conversion shows no highlights">
    The Markdown only carries highlight marks when the server honors `displayHighlights=true` (the version that
    ships the Markdown preview highlights). An older server ignores the parameter and serves the Markdown unchanged:
    the preview then renders correctly, just without highlights, and the panels' arrows find nothing to land on.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Preview Actions" href="/atomic-angular/preview/preview-actions">
    The action bar above the document — find, converter select, highlights, zoom, pages.
  </Card>

  <Card title="Preview Header" href="/atomic-angular/preview/preview-header">
    A collapsible metadata panel to place above the preview.
  </Card>

  <Card title="Preview service" href="/atomic-angular/preview/preview">
    The service both components delegate to — fetch, close, zoom, pagination.
  </Card>
</Cards>
