import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Preview Content`,description:`Render a document's converted preview in an iframe — with zoom, search-in-document, highlights, an AI-description toggle, and a Markdown fallback — from a single drop-in component.`,icon:`FileText`},i=`

\`<preview-content>\` is the whole document preview surface: it loads the previewed document, picks the right
rendering path (a converted-document iframe, or a Markdown fallback when no conversion is available), and
shows the action bar (\`<preview-actions>\`, which holds the page navigator) above it, on a grey desk the
document sits on like a white sheet.

<Callout title="Concept — conversion">
  A Sinequa index can store more than one rendered form of a document — its **conversions** (a PDF-like page
  image, a Markdown extraction, a multi-format bundle). \`<preview-content>\` resolves which conversion is active
  and swaps its whole rendering strategy (iframe vs. Markdown) based on it — this is not a cosmetic detail, the
  Markdown branch skips the iframe, so search-in-document and the page navigator are not available there.
  Highlights are: see [Highlights in a Markdown conversion](#highlights-in-a-markdown-conversion).
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="preview-content-basic" title="A document preview panel">
  <Lang value="angular">
    \`\`\`ts title="document-preview.component.ts"
    import { Component, input } from "@angular/core";
    import { PreviewContentComponent } from "@sinequa/atomic-angular";
    import type { Article, PreviewData } from "@sinequa/atomic";

    @Component({
      selector: "document-preview",
      imports: [PreviewContentComponent],
      template: \`<preview-content [article]="article()" (onLoadedData)="onLoaded($event)" class="h-full" />\`,
    })
    export class DocumentPreviewComponent {
      readonly article = input<Article>();

      protected onLoaded(data: PreviewData | undefined) {
        console.log("Preview loaded:", data?.record?.title);
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

Leave \`article\` unset to preview whatever the shared selection store currently holds — the common case when
\`<preview-content>\` sits in a side panel or a route that reacts to document selection elsewhere on the page.

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 833.6937499999999 693.9159999999999&#x22; width=&#x22;833.6937499999999&#x22; height=&#x22;693.9159999999999&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
<style>
  
  text { font-family: inherit; }
  svg {
    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */
    --_text:          var(--fg);
    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) 60%, var(--bg)));
    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) 40%, var(--bg)));
    --_text-faint:    color-mix(in srgb, var(--fg) 25%, var(--bg));
    --_line:          var(--line, color-mix(in srgb, var(--fg) 50%, var(--bg)));
    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg)));
    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) 3%, var(--bg)));
    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) 20%, var(--bg)));
    --_group-fill:    var(--bg);
    --_group-hdr:     color-mix(in srgb, var(--fg) 5%, var(--bg));
    --_inner-stroke:  color-mix(in srgb, var(--fg) 12%, var(--bg));
    --_key-badge:     color-mix(in srgb, var(--fg) 10%, var(--bg));
  }
</style>
<defs>
  <marker id=&#x22;arrowhead&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;7&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto&#x22;>
    <polygon points=&#x22;0 0, 8 2.5, 0 5&#x22; fill=&#x22;var(--_arrow)&#x22; stroke=&#x22;var(--_arrow)&#x22; stroke-width=&#x22;0.75&#x22; stroke-linejoin=&#x22;round&#x22; />
  </marker>
  <marker id=&#x22;arrowhead-start&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;1&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto-start-reverse&#x22;>
    <polygon points=&#x22;8 0, 0 2.5, 8 5&#x22; fill=&#x22;var(--_arrow)&#x22; stroke=&#x22;var(--_arrow)&#x22; stroke-width=&#x22;0.75&#x22; stroke-linejoin=&#x22;round&#x22; />
  </marker>
</defs>
<polyline class=&#x22;edge&#x22; data-from=&#x22;Start&#x22; data-to=&#x22;Markdown&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;399.9934999999999,44.900000000000006 399.9934999999999,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Markdown&#x22; data-to=&#x22;MD&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;348.7408333333333,349.1633333333333 348.7408333333333,446.9159999999998 195.32949999999997,446.9159999999998 195.32949999999997,527.2159999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Markdown&#x22; data-to=&#x22;Validate&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;451.24616666666657,349.1633333333333 451.24616666666657,412.41599999999994 604.6574999999999,412.41599999999994 604.6574999999999,492.716&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Validate&#x22; data-to=&#x22;Iframe&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;valid&#x22; points=&#x22;539.9913333333333,529.616 539.9913333333333,565.616 475.3902499999999,565.616 475.3902499999999,645.9159999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Validate&#x22; data-to=&#x22;Unavailable&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;invalid&#x22; points=&#x22;669.3236666666666,529.616 669.3236666666666,565.616 733.9247499999999,565.616 733.9247499999999,645.9159999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Markdown&#x22; data-to=&#x22;MD&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;177.32949999999994&#x22; y=&#x22;453.9159999999998&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;195.06449999999995&#x22; y=&#x22;469.0659999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Markdown&#x22; data-to=&#x22;Validate&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;589.6574999999999&#x22; y=&#x22;419.41599999999994&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;604.4224999999999&#x22; y=&#x22;434.5659999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Validate&#x22; data-to=&#x22;Iframe&#x22; data-label=&#x22;valid&#x22;>
  <rect x=&#x22;454.8902499999999&#x22; y=&#x22;572.616&#x22; width=&#x22;40.221999999999994&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;475.0012499999999&#x22; y=&#x22;587.766&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>valid</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Validate&#x22; data-to=&#x22;Unavailable&#x22; data-label=&#x22;invalid&#x22;>
  <rect x=&#x22;709.4247499999999&#x22; y=&#x22;572.616&#x22; width=&#x22;48.538000000000004&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;733.6937499999999&#x22; y=&#x22;587.766&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>invalid</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Start&#x22; data-label=&#x22;previewDataResource loads&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;294.91499999999996&#x22; y=&#x22;8&#x22; width=&#x22;210.15699999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;399.9934999999999&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>previewDataResource loads</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Markdown&#x22; data-label=&#x22;Markdown conversion
and MARKDOWN_RENDERER provided?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;399.9934999999999,92.9 553.7514999999999,246.658 399.9934999999999,400.41599999999994 246.23549999999994,246.658&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;399.9934999999999&#x22; y=&#x22;246.658&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;399.9934999999999&#x22; dy=&#x22;-3.9000000000000012&#x22;>Markdown conversion</tspan><tspan x=&#x22;399.9934999999999&#x22; dy=&#x22;16.900000000000002&#x22;>and MARKDOWN_RENDERER provided?</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;MD&#x22; data-label=&#x22;Fetch the Markdown with displayHighlights=true,
render it with MARKDOWN_RENDERER + local CSS zoom
(preview-actions without find and pages)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;527.2159999999999&#x22; width=&#x22;374.65899999999993&#x22; height=&#x22;70.7&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;195.32949999999997&#x22; y=&#x22;562.5659999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;195.32949999999997&#x22; dy=&#x22;-12.350000000000001&#x22;>Fetch the Markdown with displayHighlights=true,</tspan><tspan x=&#x22;195.32949999999997&#x22; dy=&#x22;16.900000000000002&#x22;>render it with MARKDOWN_RENDERER + local CSS zoom</tspan><tspan x=&#x22;195.32949999999997&#x22; dy=&#x22;16.900000000000002&#x22;>(preview-actions without find and pages)</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Validate&#x22; data-label=&#x22;previewValidationResource HEAD-checks the cached URL&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;410.659&#x22; y=&#x22;492.716&#x22; width=&#x22;387.9969999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;604.6574999999999&#x22; y=&#x22;511.166&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>previewValidationResource HEAD-checks the cached URL</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Iframe&#x22; data-label=&#x22;iframe + preview-actions (find, zoom, pages…)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;325.48124999999993&#x22; y=&#x22;645.9159999999999&#x22; width=&#x22;299.8179999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;475.3902499999999&#x22; y=&#x22;664.366&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>iframe + preview-actions (find, zoom, pages…)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Unavailable&#x22; data-label=&#x22;Preview unavailable&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;653.2992499999999&#x22; y=&#x22;645.9159999999999&#x22; width=&#x22;161.251&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;733.9247499999999&#x22; y=&#x22;664.366&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Preview unavailable</text>
</g>
</svg>"
  chart="flowchart TD
    Start[&#x22;previewDataResource loads&#x22;] --> Markdown{&#x22;Markdown conversion\\nand MARKDOWN_RENDERER provided?&#x22;}
    Markdown -->|&#x22;yes&#x22;| MD[&#x22;Fetch the Markdown with displayHighlights=true,\\nrender it with MARKDOWN_RENDERER + local CSS zoom\\n(preview-actions without find and pages)&#x22;]
    Markdown -->|&#x22;no&#x22;| Validate[&#x22;previewValidationResource HEAD-checks the cached URL&#x22;]
    Validate -->|&#x22;valid&#x22;| Iframe[&#x22;iframe + preview-actions (find, zoom, pages…)&#x22;]
    Validate -->|&#x22;invalid&#x22;| Unavailable[&#x22;Preview unavailable&#x22;]"
/>

The iframe stays hidden behind a spinner overlay until it posts a \`ready\` message back (its own layout has
settled) — only then does the component scroll it to the requested page and reveal it, so the user never sees
the intermediate scroll jump. A \`current-page\` message keeps \`<preview-navigator>\` in sync as the user scrolls
or pages manually inside the iframe.

### Highlights in a Markdown conversion [#highlights-in-a-markdown-conversion]

This branch needs a renderer, see [Render Markdown conversions](#render-markdown-conversions). The Markdown is
requested with \`displayHighlights=true\`. A server that supports it puts a mark around each
highlighted text: \`U+FDD0\` + id + \`U+FDD1\` before, \`U+FDD2\` + id + \`U+FDD3\` after, where the id is the one of the
HTML preview's span (\`<category>_<n>\`, e.g. \`geo_1\`). The shared \`MarkdownRendererService\` turns each pair into
\`<span class="<category>" id="<id>">\`, colored from the \`HIGHLIGHTS\` token the same way the iframe colors them
(\`color-mix(in srgb, <bgColor> 33%, transparent)\`). A Markdown without marks — a server that ignores the
parameter, or any other use of the \`markdown\` pipe — renders as before.

There is no iframe to message, so while the Markdown is shown \`PreviewService\` answers the panels itself on the
rendered \`<div>\`: selecting an occurrence (previous/next arrows, extracts and entities panels) scrolls to it and
outlines it, the category switches turn the background of a category off or on, and the extracts panel is built
from the paragraph, list item or heading around each extract. Highlights are the same ones as in the iframe, so
the panels need no change.

A highlight that crosses Markdown syntax (a link, a bold span) is cut into pieces that share one id: selecting it
selects all of them. An address that only the \`linkify\` option recognizes (\`acme.com\`) is no longer a link when a
highlight covers it.

## Recipes [#recipes]

### Render Markdown conversions [#render-markdown-conversions]

The renderer lives in the optional \`@sinequa/atomic-angular/markdown\` entry point, so that \`markdown-it\` is only
needed by the applications that use it. \`<preview-content>\` reads it from the \`MARKDOWN_RENDERER\` token, which
\`provideMarkdownRenderer()\` fills. Without it, a Markdown conversion is shown in the iframe like any other
conversion: as plain text, without highlights.

<CodeSample id="preview-content-markdown" title="Render Markdown conversions as formatted HTML">
  <Lang value="angular">
    \`\`\`ts title="app.config.ts"
    import type { ApplicationConfig } from "@angular/core";
    import { provideMarkdownRenderer } from "@sinequa/atomic-angular/markdown";

    // npm install markdown-it
    export const appConfig: ApplicationConfig = {
      providers: [provideMarkdownRenderer()],
    };
    \`\`\`
  </Lang>
</CodeSample>

The same entry point exports the \`markdown\` pipe (\`MarkdownPipe\`), the \`MarkdownRendererService\` it uses and the
\`markdownHighlights\` markdown-it plugin. The pipe needs no provider.

### Hide search-in-document in a narrow host [#hide-search-in-document-in-a-narrow-host]

\`showSearchActions\` reaches all the way down to \`<preview-actions>\`'s own \`showSearch\` input — set it once here
rather than wrapping the nested component yourself.

<CodeSample id="preview-content-narrow" title="A preview embedded in a resizable side panel">
  <Lang value="angular">
    \`\`\`ts title="side-panel-preview.component.ts"
    import { Component, input } from "@angular/core";
    import { PreviewContentComponent } from "@sinequa/atomic-angular";
    import type { Article } from "@sinequa/atomic";

    @Component({
      selector: "side-panel-preview",
      imports: [PreviewContentComponent],
      template: \`<preview-content [article]="article()" [showSearchActions]="false" class="h-full" />\`,
    })
    export class SidePanelPreviewComponent {
      readonly article = input<Article>();
    }
    \`\`\`
  </Lang>
</CodeSample>

### Hide the PDF download [#hide-the-pdf-download]

When the record has a \`pdfUrl\`, the bar shows a "Download PDF version" button — it opens the PDF in a new tab and audits the click as \`Doc_CachePdf\`. A host that does not want it sets \`downloadablePdf\` to \`false\`.

<CodeSample id="preview-content-no-pdf" title="A preview without the PDF download button">
  <Lang value="angular">
    \`\`\`ts title="read-only-preview.component.ts"
    import { Component, input } from "@angular/core";
    import type { Article } from "@sinequa/atomic";
    import { PreviewContentComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "app-read-only-preview",
      imports: [PreviewContentComponent],
      template: \`<preview-content [article]="article()" [downloadablePdf]="false" class="h-full" />\`,
    })
    export class ReadOnlyPreview {
      readonly article = input.required<Article>();
    }
    \`\`\`
  </Lang>
</CodeSample>

### Mirror the active conversion in a parent badge [#mirror-the-active-conversion-in-a-parent-badge]

\`onConversionSelect\` fires whenever the active conversion changes (including the very first auto-selection),
so a parent can mirror it without owning any conversion state of its own.

<CodeSample id="preview-content-conversion-badge" title="A &#x22;primary format&#x22; badge next to the preview">
  <Lang value="angular">
    \`\`\`ts title="preview-with-badge.component.ts"
    import { Component, input, signal } from "@angular/core";
    import { PreviewContentComponent } from "@sinequa/atomic-angular";
    import type { CConverter } from "@sinequa/atomic-angular";
    import type { Article } from "@sinequa/atomic";

    @Component({
      selector: "preview-with-badge",
      imports: [PreviewContentComponent],
      template: \`
        @if (activeConverter(); as converter) {
          <span class="badge">{{ converter.display ?? converter.format }}</span>
        }
        <preview-content [article]="article()" (onConversionSelect)="activeConverter.set($event)" class="h-full" />
      \`,
    })
    export class PreviewWithBadgeComponent {
      readonly article = input<Article>();
      protected readonly activeConverter = signal<CConverter | undefined>(undefined);
    }
    \`\`\`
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
    description: &#x22;\`false\` hides the whole action bar above the document (search, converter, highlights, zoom, page navigation). The document itself is unaffected.&#x22;,
  },
  downloadablePdf: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;\`false\` hides the \\&#x22;Download PDF version\\&#x22; button of the action bar. The button only shows when the record has a \`pdfUrl\`; it opens the PDF in a new tab and audits the click as \`Doc_CachePdf\`.&#x22;,
  },
  findPanel: {
    type: '&#x22;popover&#x22; | &#x22;pinned&#x22;',
    default: '&#x22;popover&#x22;',
    description: '&#x22;popover&#x22; opens the results of the find field under it. &#x22;pinned&#x22; shows them in a card of its own, which the host lays out beside the document with \`<preview-find-panel>\` — for a preview with room for it, like an expanded one.',
  },
  findPanelOpen: {
    type: &#x22;boolean (two-way)&#x22;,
    default: &#x22;true, false when the preview is narrower than 900px&#x22;,
    description: 'In &#x22;pinned&#x22; mode, whether the panel is shown. A toggle at the end of the bar flips it, and the field opens it when it takes the focus.',
  },
  class: { type: &#x22;string&#x22;, description: &#x22;Standard host class — the host itself carries display: block.&#x22; },
}"
/>

The pinned panel is declared by this component, which owns its state, and shown by \`<preview-find-panel>\` wherever the
host puts it: a host that switches \`findPanel\` between \`"popover"\` and \`"pinned"\` (an expanded view) never moves or
reloads the iframe. Without a \`<preview-find-panel>\` in the host's template, nothing shows in \`"pinned"\` mode but the
toggle. Below 900px of viewport the card is laid over the document rather than beside it. <kbd>Escape</kbd> puts the
panel away first, and only the next one reaches the host.

### Laying the pinned panel out [#laying-the-pinned-panel-out]

\`<preview-find-panel>\` is an outlet: it renders the card that \`<preview-content>\` offers through
\`PreviewService.findPanelTemplate\`, and nothing (no room, no gap) while there is none. It can sit anywhere in the
host's template — next to the header as well as next to the document — so the card can span the full height of the
preview, header included:

\`\`\`html
<div class="flex gap-4">
  <section class="flex min-w-0 flex-1 flex-col">
    <preview-header title="..." />
    <preview-content [findPanel]="'pinned'" class="min-h-0 flex-1" />
  </section>
  <preview-find-panel />
</div>
\`\`\`

The card carries its own look (border, radius, shadow) and a width of 380px; its height and place are the host's. The
card is named \`preview-find\` for the View Transitions API, so a host that animates its layout can have it come in and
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
    Unlike what an older revision of this documentation claimed, \`<preview-content>\` has no \`conversion\` input.
    The active conversion is picked internally — auto-selected on load (defaults and primaries sorted first), then
    overridden once the user picks one in \`<preview-actions>\`'s converter dropdown, which lives several levels
    down inside this component. Read it back through \`(onConversionSelect)\` if a parent needs to display it;
    nothing feeds a value back in.
  </Accordion>

  <Accordion title="The preview never loads, silently, in an app with more than one web service">
    The preview resolves its query name from \`?n=\` in the URL, then from the route's data, then falls back to the
    app's default query — in that order. If your route shape does not carry a \`wsName\` where the library expects
    it, the preview silently asks the wrong (or no) web service for the document: the error interceptor
    deliberately skips the toast for the preview endpoint, and the failure is swallowed to release the loading
    spinner. Check the current route's query name matches the tab actually being previewed.
  </Accordion>

  <Accordion title="The AI-description toggle never shows up, even though I want it everywhere">
    It is not exposed as an input — it appears only when the currently active conversion is the **primary** one
    *and* the previewed article's own \`flags\` include \`"ps"\`. There is no way to force it on for a document that
    does not carry that flag.
  </Accordion>

  <Accordion title="Switching to a Markdown conversion loses search-in-document and the page navigator">
    Expected: the Markdown branch renders the content through \`MARKDOWN_RENDERER\` directly into a \`<div>\`, not
    into \`preview.js\`'s instrumented iframe — so nothing there can \`postMessage\` a search. The converter dropdown, the
    highlight buttons and a locally-reimplemented zoom (CSS \`zoom\`, not the iframe's transform-based one) are what
    that branch offers.
  </Accordion>

  <Accordion title="A Markdown conversion shows its raw text in the iframe">
    The application did not call \`provideMarkdownRenderer()\` (from \`@sinequa/atomic-angular/markdown\`): without a
    \`MARKDOWN_RENDERER\`, \`<preview-content>\` treats the Markdown conversion like any other and loads it in the iframe.
    Add the provider, and install \`markdown-it\`.
  </Accordion>

  <Accordion title="A Markdown conversion shows no highlights">
    The Markdown only carries highlight marks when the server honors \`displayHighlights=true\` (the version that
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
`,a={contents:[{heading:void 0,content:"`<preview-content>` is the whole document preview surface: it loads the previewed document, picks the right\nrendering path (a converted-document iframe, or a Markdown fallback when no conversion is available), and\nshows the action bar (`<preview-actions>`, which holds the page navigator) above it, on a grey desk the\ndocument sits on like a white sheet."},{heading:void 0,content:`A Sinequa index can store more than one rendered form of a document — its **conversions** (a PDF-like page
image, a Markdown extraction, a multi-format bundle). \`<preview-content>\` resolves which conversion is active
and swaps its whole rendering strategy (iframe vs. Markdown) based on it — this is not a cosmetic detail, the
Markdown branch skips the iframe, so search-in-document and the page navigator are not available there.
Highlights are: see Highlights in a Markdown conversion.`},{heading:`minimal-example`,content:"Leave `article` unset to preview whatever the shared selection store currently holds — the common case when\n`<preview-content>` sits in a side panel or a route that reacts to document selection elsewhere on the page."},{heading:`how-it-works`,content:"The iframe stays hidden behind a spinner overlay until it posts a `ready` message back (its own layout has\nsettled) — only then does the component scroll it to the requested page and reveal it, so the user never sees\nthe intermediate scroll jump. A `current-page` message keeps `<preview-navigator>` in sync as the user scrolls\nor pages manually inside the iframe."},{heading:`highlights-in-a-markdown-conversion`,content:'This branch needs a renderer, see Render Markdown conversions. The Markdown is\nrequested with `displayHighlights=true`. A server that supports it puts a mark around each\nhighlighted text: `U+FDD0` + id + `U+FDD1` before, `U+FDD2` + id + `U+FDD3` after, where the id is the one of the\nHTML preview\'s span (`<category>_<n>`, e.g. `geo_1`). The shared `MarkdownRendererService` turns each pair into\n`<span class="<category>" id="<id>">`, colored from the `HIGHLIGHTS` token the same way the iframe colors them\n(`color-mix(in srgb, <bgColor> 33%, transparent)`). A Markdown without marks — a server that ignores the\nparameter, or any other use of the `markdown` pipe — renders as before.'},{heading:`highlights-in-a-markdown-conversion`,content:`There is no iframe to message, so while the Markdown is shown \`PreviewService\` answers the panels itself on the
rendered \`<div>\`: selecting an occurrence (previous/next arrows, extracts and entities panels) scrolls to it and
outlines it, the category switches turn the background of a category off or on, and the extracts panel is built
from the paragraph, list item or heading around each extract. Highlights are the same ones as in the iframe, so
the panels need no change.`},{heading:`highlights-in-a-markdown-conversion`,content:"A highlight that crosses Markdown syntax (a link, a bold span) is cut into pieces that share one id: selecting it\nselects all of them. An address that only the `linkify` option recognizes (`acme.com`) is no longer a link when a\nhighlight covers it."},{heading:`render-markdown-conversions`,content:"The renderer lives in the optional `@sinequa/atomic-angular/markdown` entry point, so that `markdown-it` is only\nneeded by the applications that use it. `<preview-content>` reads it from the `MARKDOWN_RENDERER` token, which\n`provideMarkdownRenderer()` fills. Without it, a Markdown conversion is shown in the iframe like any other\nconversion: as plain text, without highlights."},{heading:`render-markdown-conversions`,content:"The same entry point exports the `markdown` pipe (`MarkdownPipe`), the `MarkdownRendererService` it uses and the\n`markdownHighlights` markdown-it plugin. The pipe needs no provider."},{heading:`hide-search-in-document-in-a-narrow-host`,content:"`showSearchActions` reaches all the way down to `<preview-actions>`'s own `showSearch` input — set it once here\nrather than wrapping the nested component yourself."},{heading:`hide-the-pdf-download`,content:'When the record has a `pdfUrl`, the bar shows a "Download PDF version" button — it opens the PDF in a new tab and audits the click as `Doc_CachePdf`. A host that does not want it sets `downloadablePdf` to `false`.'},{heading:`mirror-the-active-conversion-in-a-parent-badge`,content:"`onConversionSelect` fires whenever the active conversion changes (including the very first auto-selection),\nso a parent can mirror it without owning any conversion state of its own."},{heading:`options`,content:`<TypeTable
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
    description: &#x22;\`false\` hides the whole action bar above the document (search, converter, highlights, zoom, page navigation). The document itself is unaffected.&#x22;,
  },
  downloadablePdf: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;\`false\` hides the \\&#x22;Download PDF version\\&#x22; button of the action bar. The button only shows when the record has a \`pdfUrl\`; it opens the PDF in a new tab and audits the click as \`Doc_CachePdf\`.&#x22;,
  },
  findPanel: {
    type: '&#x22;popover&#x22; | &#x22;pinned&#x22;',
    default: '&#x22;popover&#x22;',
    description: '&#x22;popover&#x22; opens the results of the find field under it. &#x22;pinned&#x22; shows them in a card of its own, which the host lays out beside the document with \`<preview-find-panel>\` — for a preview with room for it, like an expanded one.',
  },
  findPanelOpen: {
    type: &#x22;boolean (two-way)&#x22;,
    default: &#x22;true, false when the preview is narrower than 900px&#x22;,
    description: 'In &#x22;pinned&#x22; mode, whether the panel is shown. A toggle at the end of the bar flips it, and the field opens it when it takes the focus.',
  },
  class: { type: &#x22;string&#x22;, description: &#x22;Standard host class — the host itself carries display: block.&#x22; },
}"
/>`},{heading:`options`,content:'The pinned panel is declared by this component, which owns its state, and shown by `<preview-find-panel>` wherever the\nhost puts it: a host that switches `findPanel` between `"popover"` and `"pinned"` (an expanded view) never moves or\nreloads the iframe. Without a `<preview-find-panel>` in the host\'s template, nothing shows in `"pinned"` mode but the\ntoggle. Below 900px of viewport the card is laid over the document rather than beside it. Escape puts the\npanel away first, and only the next one reaches the host.'},{heading:`laying-the-pinned-panel-out`,content:"`<preview-find-panel>` is an outlet: it renders the card that `<preview-content>` offers through\n`PreviewService.findPanelTemplate`, and nothing (no room, no gap) while there is none. It can sit anywhere in the\nhost's template — next to the header as well as next to the document — so the card can span the full height of the\npreview, header included:"},{heading:`laying-the-pinned-panel-out`,content:`The card carries its own look (border, radius, shadow) and a width of 380px; its height and place are the host's. The
card is named \`preview-find\` for the View Transitions API, so a host that animates its layout can have it come in and
go out.`},{heading:`outputs`,content:`<TypeTable
  type="{
  onLoadedData: { type: &#x22;OutputEmitterRef<PreviewData | undefined>&#x22;, description: &#x22;Emits once the preview data has loaded (or failed, as undefined).&#x22; },
  onConversionSelect: { type: &#x22;OutputEmitterRef<CConverter | undefined>&#x22;, description: &#x22;Mirrors the conversion selected inside preview-actions' converter dropdown.&#x22; },
}"
/>`},{heading:`pitfalls`,content:"Unlike what an older revision of this documentation claimed, `<preview-content>` has no `conversion` input.\nThe active conversion is picked internally — auto-selected on load (defaults and primaries sorted first), then\noverridden once the user picks one in `<preview-actions>`'s converter dropdown, which lives several levels\ndown inside this component. Read it back through `(onConversionSelect)` if a parent needs to display it;\nnothing feeds a value back in."},{heading:`pitfalls`,content:`The preview resolves its query name from \`?n=\` in the URL, then from the route's data, then falls back to the
app's default query — in that order. If your route shape does not carry a \`wsName\` where the library expects
it, the preview silently asks the wrong (or no) web service for the document: the error interceptor
deliberately skips the toast for the preview endpoint, and the failure is swallowed to release the loading
spinner. Check the current route's query name matches the tab actually being previewed.`},{heading:`pitfalls`,content:'It is not exposed as an input — it appears only when the currently active conversion is the **primary** one\n*and* the previewed article\'s own `flags` include `"ps"`. There is no way to force it on for a document that\ndoes not carry that flag.'},{heading:`pitfalls`,content:"Expected: the Markdown branch renders the content through `MARKDOWN_RENDERER` directly into a `<div>`, not\ninto `preview.js`'s instrumented iframe — so nothing there can `postMessage` a search. The converter dropdown, the\nhighlight buttons and a locally-reimplemented zoom (CSS `zoom`, not the iframe's transform-based one) are what\nthat branch offers."},{heading:`pitfalls`,content:"The application did not call `provideMarkdownRenderer()` (from `@sinequa/atomic-angular/markdown`): without a\n`MARKDOWN_RENDERER`, `<preview-content>` treats the Markdown conversion like any other and loads it in the iframe.\nAdd the provider, and install `markdown-it`."},{heading:`pitfalls`,content:`The Markdown only carries highlight marks when the server honors \`displayHighlights=true\` (the version that
ships the Markdown preview highlights). An older server ignores the parameter and serves the Markdown unchanged:
the preview then renders correctly, just without highlights, and the panels' arrows find nothing to land on.`},{heading:`whats-next`,content:`The action bar above the document — find, converter select, highlights, zoom, pages.`},{heading:`whats-next`,content:`A collapsible metadata panel to place above the preview.`},{heading:`whats-next`,content:`The service both components delegate to — fetch, close, zoom, pagination.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`highlights-in-a-markdown-conversion`,content:`Highlights in a Markdown conversion`},{id:`recipes`,content:`Recipes`},{id:`render-markdown-conversions`,content:`Render Markdown conversions`},{id:`hide-search-in-document-in-a-narrow-host`,content:`Hide search-in-document in a narrow host`},{id:`hide-the-pdf-download`,content:`Hide the PDF download`},{id:`mirror-the-active-conversion-in-a-parent-badge`,content:`Mirror the active conversion in a parent badge`},{id:`options`,content:`Options`},{id:`laying-the-pinned-panel-out`,content:`Laying the pinned panel out`},{id:`outputs`,content:`Outputs`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:3,url:`#highlights-in-a-markdown-conversion`,title:(0,n.jsx)(n.Fragment,{children:`Highlights in a Markdown conversion`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#render-markdown-conversions`,title:(0,n.jsx)(n.Fragment,{children:`Render Markdown conversions`})},{depth:3,url:`#hide-search-in-document-in-a-narrow-host`,title:(0,n.jsx)(n.Fragment,{children:`Hide search-in-document in a narrow host`})},{depth:3,url:`#hide-the-pdf-download`,title:(0,n.jsx)(n.Fragment,{children:`Hide the PDF download`})},{depth:3,url:`#mirror-the-active-conversion-in-a-parent-badge`,title:(0,n.jsx)(n.Fragment,{children:`Mirror the active conversion in a parent badge`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:3,url:`#laying-the-pinned-panel-out`,title:(0,n.jsx)(n.Fragment,{children:`Laying the pinned panel out`})},{depth:3,url:`#outputs`,title:(0,n.jsx)(n.Fragment,{children:`Outputs`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,TypeTable:f}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<preview-content>`}),` is the whole document preview surface: it loads the previewed document, picks the right
rendering path (a converted-document iframe, or a Markdown fallback when no conversion is available), and
shows the action bar (`,(0,n.jsx)(t.code,{children:`<preview-actions>`}),`, which holds the page navigator) above it, on a grey desk the
document sits on like a white sheet.`]}),`
`,(0,n.jsx)(a,{title:`Concept — conversion`,children:(0,n.jsxs)(t.p,{children:[`A Sinequa index can store more than one rendered form of a document — its `,(0,n.jsx)(t.strong,{children:`conversions`}),` (a PDF-like page
image, a Markdown extraction, a multi-format bundle). `,(0,n.jsx)(t.code,{children:`<preview-content>`}),` resolves which conversion is active
and swaps its whole rendering strategy (iframe vs. Markdown) based on it — this is not a cosmetic detail, the
Markdown branch skips the iframe, so search-in-document and the page navigator are not available there.
Highlights are: see `,(0,n.jsx)(t.a,{href:`#highlights-in-a-markdown-conversion`,children:`Highlights in a Markdown conversion`}),`.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`preview-content-basic`,title:`A document preview panel`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`document-preview.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, input } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { PreviewContentComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Article, PreviewData } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"document-preview"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [PreviewContentComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<preview-content [article]="article()" (onLoadedData)="onLoaded($event)" class="h-full" />`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` DocumentPreviewComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` input`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` onLoaded`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`data`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` PreviewData`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Preview loaded:"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, data?.record?.title);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Leave `,(0,n.jsx)(t.code,{children:`article`}),` unset to preview whatever the shared selection store currently holds — the common case when
`,(0,n.jsx)(t.code,{children:`<preview-content>`}),` sits in a side panel or a route that reacts to document selection elsewhere on the page.`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 833.6937499999999 693.9159999999999" width="833.6937499999999" height="693.9159999999999" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
<style>
  
  text { font-family: inherit; }
  svg {
    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */
    --_text:          var(--fg);
    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) 60%, var(--bg)));
    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) 40%, var(--bg)));
    --_text-faint:    color-mix(in srgb, var(--fg) 25%, var(--bg));
    --_line:          var(--line, color-mix(in srgb, var(--fg) 50%, var(--bg)));
    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg)));
    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) 3%, var(--bg)));
    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) 20%, var(--bg)));
    --_group-fill:    var(--bg);
    --_group-hdr:     color-mix(in srgb, var(--fg) 5%, var(--bg));
    --_inner-stroke:  color-mix(in srgb, var(--fg) 12%, var(--bg));
    --_key-badge:     color-mix(in srgb, var(--fg) 10%, var(--bg));
  }
</style>
<defs>
  <marker id="arrowhead" markerWidth="8" markerHeight="5" refX="7" refY="2.5" orient="auto">
    <polygon points="0 0, 8 2.5, 0 5" fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="0.75" stroke-linejoin="round" />
  </marker>
  <marker id="arrowhead-start" markerWidth="8" markerHeight="5" refX="1" refY="2.5" orient="auto-start-reverse">
    <polygon points="8 0, 0 2.5, 8 5" fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="0.75" stroke-linejoin="round" />
  </marker>
</defs>
<polyline class="edge" data-from="Start" data-to="Markdown" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="399.9934999999999,44.900000000000006 399.9934999999999,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Markdown" data-to="MD" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="348.7408333333333,349.1633333333333 348.7408333333333,446.9159999999998 195.32949999999997,446.9159999999998 195.32949999999997,527.2159999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Markdown" data-to="Validate" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="451.24616666666657,349.1633333333333 451.24616666666657,412.41599999999994 604.6574999999999,412.41599999999994 604.6574999999999,492.716" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Validate" data-to="Iframe" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="valid" points="539.9913333333333,529.616 539.9913333333333,565.616 475.3902499999999,565.616 475.3902499999999,645.9159999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Validate" data-to="Unavailable" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="invalid" points="669.3236666666666,529.616 669.3236666666666,565.616 733.9247499999999,565.616 733.9247499999999,645.9159999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Markdown" data-to="MD" data-label="yes">
  <rect x="177.32949999999994" y="453.9159999999998" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="195.06449999999995" y="469.0659999999998" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="Markdown" data-to="Validate" data-label="no">
  <rect x="589.6574999999999" y="419.41599999999994" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="604.4224999999999" y="434.5659999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="Validate" data-to="Iframe" data-label="valid">
  <rect x="454.8902499999999" y="572.616" width="40.221999999999994" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="475.0012499999999" y="587.766" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">valid</text>
</g>
<g class="edge-label" data-from="Validate" data-to="Unavailable" data-label="invalid">
  <rect x="709.4247499999999" y="572.616" width="48.538000000000004" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="733.6937499999999" y="587.766" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">invalid</text>
</g>
<g class="node" data-id="Start" data-label="previewDataResource loads" data-shape="rectangle">
  <rect x="294.91499999999996" y="8" width="210.15699999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="399.9934999999999" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">previewDataResource loads</text>
</g>
<g class="node" data-id="Markdown" data-label="Markdown conversion
and MARKDOWN_RENDERER provided?" data-shape="diamond">
  <polygon points="399.9934999999999,92.9 553.7514999999999,246.658 399.9934999999999,400.41599999999994 246.23549999999994,246.658" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="399.9934999999999" y="246.658" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="399.9934999999999" dy="-3.9000000000000012">Markdown conversion</tspan><tspan x="399.9934999999999" dy="16.900000000000002">and MARKDOWN_RENDERER provided?</tspan></text>
</g>
<g class="node" data-id="MD" data-label="Fetch the Markdown with displayHighlights=true,
render it with MARKDOWN_RENDERER + local CSS zoom
(preview-actions without find and pages)" data-shape="rectangle">
  <rect x="8" y="527.2159999999999" width="374.65899999999993" height="70.7" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="195.32949999999997" y="562.5659999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="195.32949999999997" dy="-12.350000000000001">Fetch the Markdown with displayHighlights=true,</tspan><tspan x="195.32949999999997" dy="16.900000000000002">render it with MARKDOWN_RENDERER + local CSS zoom</tspan><tspan x="195.32949999999997" dy="16.900000000000002">(preview-actions without find and pages)</tspan></text>
</g>
<g class="node" data-id="Validate" data-label="previewValidationResource HEAD-checks the cached URL" data-shape="rectangle">
  <rect x="410.659" y="492.716" width="387.9969999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="604.6574999999999" y="511.166" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">previewValidationResource HEAD-checks the cached URL</text>
</g>
<g class="node" data-id="Iframe" data-label="iframe + preview-actions (find, zoom, pages…)" data-shape="rectangle">
  <rect x="325.48124999999993" y="645.9159999999999" width="299.8179999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="475.3902499999999" y="664.366" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">iframe + preview-actions (find, zoom, pages…)</text>
</g>
<g class="node" data-id="Unavailable" data-label="Preview unavailable" data-shape="rectangle">
  <rect x="653.2992499999999" y="645.9159999999999" width="161.251" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="733.9247499999999" y="664.366" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Preview unavailable</text>
</g>
</svg>`,chart:`flowchart TD
    Start["previewDataResource loads"] --> Markdown{"Markdown conversion\\nand MARKDOWN_RENDERER provided?"}
    Markdown -->|"yes"| MD["Fetch the Markdown with displayHighlights=true,\\nrender it with MARKDOWN_RENDERER + local CSS zoom\\n(preview-actions without find and pages)"]
    Markdown -->|"no"| Validate["previewValidationResource HEAD-checks the cached URL"]
    Validate -->|"valid"| Iframe["iframe + preview-actions (find, zoom, pages…)"]
    Validate -->|"invalid"| Unavailable["Preview unavailable"]`}),`
`,(0,n.jsxs)(t.p,{children:[`The iframe stays hidden behind a spinner overlay until it posts a `,(0,n.jsx)(t.code,{children:`ready`}),` message back (its own layout has
settled) — only then does the component scroll it to the requested page and reveal it, so the user never sees
the intermediate scroll jump. A `,(0,n.jsx)(t.code,{children:`current-page`}),` message keeps `,(0,n.jsx)(t.code,{children:`<preview-navigator>`}),` in sync as the user scrolls
or pages manually inside the iframe.`]}),`
`,(0,n.jsx)(t.h3,{id:`highlights-in-a-markdown-conversion`,children:`Highlights in a Markdown conversion`}),`
`,(0,n.jsxs)(t.p,{children:[`This branch needs a renderer, see `,(0,n.jsx)(t.a,{href:`#render-markdown-conversions`,children:`Render Markdown conversions`}),`. The Markdown is
requested with `,(0,n.jsx)(t.code,{children:`displayHighlights=true`}),`. A server that supports it puts a mark around each
highlighted text: `,(0,n.jsx)(t.code,{children:`U+FDD0`}),` + id + `,(0,n.jsx)(t.code,{children:`U+FDD1`}),` before, `,(0,n.jsx)(t.code,{children:`U+FDD2`}),` + id + `,(0,n.jsx)(t.code,{children:`U+FDD3`}),` after, where the id is the one of the
HTML preview's span (`,(0,n.jsx)(t.code,{children:`<category>_<n>`}),`, e.g. `,(0,n.jsx)(t.code,{children:`geo_1`}),`). The shared `,(0,n.jsx)(t.code,{children:`MarkdownRendererService`}),` turns each pair into
`,(0,n.jsx)(t.code,{children:`<span class="<category>" id="<id>">`}),`, colored from the `,(0,n.jsx)(t.code,{children:`HIGHLIGHTS`}),` token the same way the iframe colors them
(`,(0,n.jsx)(t.code,{children:`color-mix(in srgb, <bgColor> 33%, transparent)`}),`). A Markdown without marks — a server that ignores the
parameter, or any other use of the `,(0,n.jsx)(t.code,{children:`markdown`}),` pipe — renders as before.`]}),`
`,(0,n.jsxs)(t.p,{children:[`There is no iframe to message, so while the Markdown is shown `,(0,n.jsx)(t.code,{children:`PreviewService`}),` answers the panels itself on the
rendered `,(0,n.jsx)(t.code,{children:`<div>`}),`: selecting an occurrence (previous/next arrows, extracts and entities panels) scrolls to it and
outlines it, the category switches turn the background of a category off or on, and the extracts panel is built
from the paragraph, list item or heading around each extract. Highlights are the same ones as in the iframe, so
the panels need no change.`]}),`
`,(0,n.jsxs)(t.p,{children:[`A highlight that crosses Markdown syntax (a link, a bold span) is cut into pieces that share one id: selecting it
selects all of them. An address that only the `,(0,n.jsx)(t.code,{children:`linkify`}),` option recognizes (`,(0,n.jsx)(t.code,{children:`acme.com`}),`) is no longer a link when a
highlight covers it.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`render-markdown-conversions`,children:`Render Markdown conversions`}),`
`,(0,n.jsxs)(t.p,{children:[`The renderer lives in the optional `,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular/markdown`}),` entry point, so that `,(0,n.jsx)(t.code,{children:`markdown-it`}),` is only
needed by the applications that use it. `,(0,n.jsx)(t.code,{children:`<preview-content>`}),` reads it from the `,(0,n.jsx)(t.code,{children:`MARKDOWN_RENDERER`}),` token, which
`,(0,n.jsx)(t.code,{children:`provideMarkdownRenderer()`}),` fills. Without it, a Markdown conversion is shown in the iframe like any other
conversion: as plain text, without highlights.`]}),`
`,(0,n.jsx)(c,{id:`preview-content-markdown`,title:`Render Markdown conversions as formatted HTML`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`app.config.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ApplicationConfig } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { provideMarkdownRenderer } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular/markdown"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// npm install markdown-it`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` appConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ApplicationConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  providers: [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`provideMarkdownRenderer`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()],`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`};`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`The same entry point exports the `,(0,n.jsx)(t.code,{children:`markdown`}),` pipe (`,(0,n.jsx)(t.code,{children:`MarkdownPipe`}),`), the `,(0,n.jsx)(t.code,{children:`MarkdownRendererService`}),` it uses and the
`,(0,n.jsx)(t.code,{children:`markdownHighlights`}),` markdown-it plugin. The pipe needs no provider.`]}),`
`,(0,n.jsx)(t.h3,{id:`hide-search-in-document-in-a-narrow-host`,children:`Hide search-in-document in a narrow host`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`showSearchActions`}),` reaches all the way down to `,(0,n.jsx)(t.code,{children:`<preview-actions>`}),`'s own `,(0,n.jsx)(t.code,{children:`showSearch`}),` input — set it once here
rather than wrapping the nested component yourself.`]}),`
`,(0,n.jsx)(c,{id:`preview-content-narrow`,title:`A preview embedded in a resizable side panel`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`side-panel-preview.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, input } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { PreviewContentComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Article } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"side-panel-preview"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [PreviewContentComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<preview-content [article]="article()" [showSearchActions]="false" class="h-full" />`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SidePanelPreviewComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` input`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`hide-the-pdf-download`,children:`Hide the PDF download`}),`
`,(0,n.jsxs)(t.p,{children:[`When the record has a `,(0,n.jsx)(t.code,{children:`pdfUrl`}),`, the bar shows a "Download PDF version" button — it opens the PDF in a new tab and audits the click as `,(0,n.jsx)(t.code,{children:`Doc_CachePdf`}),`. A host that does not want it sets `,(0,n.jsx)(t.code,{children:`downloadablePdf`}),` to `,(0,n.jsx)(t.code,{children:`false`}),`.`]}),`
`,(0,n.jsx)(c,{id:`preview-content-no-pdf`,title:`A preview without the PDF download button`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`read-only-preview.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, input } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Article } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { PreviewContentComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"app-read-only-preview"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [PreviewContentComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<preview-content [article]="article()" [downloadablePdf]="false" class="h-full" />`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ReadOnlyPreview`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` input.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`required`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`mirror-the-active-conversion-in-a-parent-badge`,children:`Mirror the active conversion in a parent badge`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`onConversionSelect`}),` fires whenever the active conversion changes (including the very first auto-selection),
so a parent can mirror it without owning any conversion state of its own.`]}),`
`,(0,n.jsx)(c,{id:`preview-content-conversion-badge`,title:`A "primary format" badge next to the preview`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`preview-with-badge.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, input, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { PreviewContentComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { CConverter } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Article } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"preview-with-badge"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [PreviewContentComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    @if (activeConverter(); as converter) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <span class="badge">{{ converter.display ?? converter.format }}</span>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <preview-content [article]="article()" (onConversionSelect)="activeConverter.set($event)" class="h-full" />`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` PreviewWithBadgeComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` input`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` activeConverter`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`CConverter`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(f,{type:{article:{type:`Article | undefined`,description:`The document to preview. Left unset, falls back to the shared selection store's current article.`},showSearchActions:{type:`boolean`,default:`true`,description:`Forwarded to preview-actions' showSearch — hides the search-in-document trigger/popover. Zoom and highlights stay unaffected.`},showActions:{type:`boolean`,default:`true`,description:"`false` hides the whole action bar above the document (search, converter, highlights, zoom, page navigation). The document itself is unaffected."},downloadablePdf:{type:`boolean`,default:`true`,description:'`false` hides the "Download PDF version" button of the action bar. The button only shows when the record has a `pdfUrl`; it opens the PDF in a new tab and audits the click as `Doc_CachePdf`.'},findPanel:{type:`"popover" | "pinned"`,default:`"popover"`,description:'"popover" opens the results of the find field under it. "pinned" shows them in a card of its own, which the host lays out beside the document with `<preview-find-panel>` — for a preview with room for it, like an expanded one.'},findPanelOpen:{type:`boolean (two-way)`,default:`true, false when the preview is narrower than 900px`,description:`In "pinned" mode, whether the panel is shown. A toggle at the end of the bar flips it, and the field opens it when it takes the focus.`},class:{type:`string`,description:`Standard host class — the host itself carries display: block.`}}}),`
`,(0,n.jsxs)(t.p,{children:[`The pinned panel is declared by this component, which owns its state, and shown by `,(0,n.jsx)(t.code,{children:`<preview-find-panel>`}),` wherever the
host puts it: a host that switches `,(0,n.jsx)(t.code,{children:`findPanel`}),` between `,(0,n.jsx)(t.code,{children:`"popover"`}),` and `,(0,n.jsx)(t.code,{children:`"pinned"`}),` (an expanded view) never moves or
reloads the iframe. Without a `,(0,n.jsx)(t.code,{children:`<preview-find-panel>`}),` in the host's template, nothing shows in `,(0,n.jsx)(t.code,{children:`"pinned"`}),` mode but the
toggle. Below 900px of viewport the card is laid over the document rather than beside it. `,(0,n.jsx)(`kbd`,{children:`Escape`}),` puts the
panel away first, and only the next one reaches the host.`]}),`
`,(0,n.jsx)(t.h3,{id:`laying-the-pinned-panel-out`,children:`Laying the pinned panel out`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<preview-find-panel>`}),` is an outlet: it renders the card that `,(0,n.jsx)(t.code,{children:`<preview-content>`}),` offers through
`,(0,n.jsx)(t.code,{children:`PreviewService.findPanelTemplate`}),`, and nothing (no room, no gap) while there is none. It can sit anywhere in the
host's template — next to the header as well as next to the document — so the card can span the full height of the
preview, header included:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`div`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"flex gap-4"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`section`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"flex min-w-0 flex-1 flex-col"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`preview-header`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` title`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"..."`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`preview-content`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` [findPanel]`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"'pinned'"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"min-h-0 flex-1"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  </`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`section`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`preview-find-panel`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`div`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`The card carries its own look (border, radius, shadow) and a width of 380px; its height and place are the host's. The
card is named `,(0,n.jsx)(t.code,{children:`preview-find`}),` for the View Transitions API, so a host that animates its layout can have it come in and
go out.`]}),`
`,(0,n.jsx)(t.h3,{id:`outputs`,children:`Outputs`}),`
`,(0,n.jsx)(f,{type:{onLoadedData:{type:`OutputEmitterRef<PreviewData | undefined>`,description:`Emits once the preview data has loaded (or failed, as undefined).`},onConversionSelect:{type:`OutputEmitterRef<CConverter | undefined>`,description:`Mirrors the conversion selected inside preview-actions' converter dropdown.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`There is no [conversion] input to set the active conversion from outside`,children:(0,n.jsxs)(t.p,{children:[`Unlike what an older revision of this documentation claimed, `,(0,n.jsx)(t.code,{children:`<preview-content>`}),` has no `,(0,n.jsx)(t.code,{children:`conversion`}),` input.
The active conversion is picked internally — auto-selected on load (defaults and primaries sorted first), then
overridden once the user picks one in `,(0,n.jsx)(t.code,{children:`<preview-actions>`}),`'s converter dropdown, which lives several levels
down inside this component. Read it back through `,(0,n.jsx)(t.code,{children:`(onConversionSelect)`}),` if a parent needs to display it;
nothing feeds a value back in.`]})}),(0,n.jsx)(r,{title:`The preview never loads, silently, in an app with more than one web service`,children:(0,n.jsxs)(t.p,{children:[`The preview resolves its query name from `,(0,n.jsx)(t.code,{children:`?n=`}),` in the URL, then from the route's data, then falls back to the
app's default query — in that order. If your route shape does not carry a `,(0,n.jsx)(t.code,{children:`wsName`}),` where the library expects
it, the preview silently asks the wrong (or no) web service for the document: the error interceptor
deliberately skips the toast for the preview endpoint, and the failure is swallowed to release the loading
spinner. Check the current route's query name matches the tab actually being previewed.`]})}),(0,n.jsx)(r,{title:`The AI-description toggle never shows up, even though I want it everywhere`,children:(0,n.jsxs)(t.p,{children:[`It is not exposed as an input — it appears only when the currently active conversion is the `,(0,n.jsx)(t.strong,{children:`primary`}),` one
`,(0,n.jsx)(t.em,{children:`and`}),` the previewed article's own `,(0,n.jsx)(t.code,{children:`flags`}),` include `,(0,n.jsx)(t.code,{children:`"ps"`}),`. There is no way to force it on for a document that
does not carry that flag.`]})}),(0,n.jsx)(r,{title:`Switching to a Markdown conversion loses search-in-document and the page navigator`,children:(0,n.jsxs)(t.p,{children:[`Expected: the Markdown branch renders the content through `,(0,n.jsx)(t.code,{children:`MARKDOWN_RENDERER`}),` directly into a `,(0,n.jsx)(t.code,{children:`<div>`}),`, not
into `,(0,n.jsx)(t.code,{children:`preview.js`}),`'s instrumented iframe — so nothing there can `,(0,n.jsx)(t.code,{children:`postMessage`}),` a search. The converter dropdown, the
highlight buttons and a locally-reimplemented zoom (CSS `,(0,n.jsx)(t.code,{children:`zoom`}),`, not the iframe's transform-based one) are what
that branch offers.`]})}),(0,n.jsx)(r,{title:`A Markdown conversion shows its raw text in the iframe`,children:(0,n.jsxs)(t.p,{children:[`The application did not call `,(0,n.jsx)(t.code,{children:`provideMarkdownRenderer()`}),` (from `,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular/markdown`}),`): without a
`,(0,n.jsx)(t.code,{children:`MARKDOWN_RENDERER`}),`, `,(0,n.jsx)(t.code,{children:`<preview-content>`}),` treats the Markdown conversion like any other and loads it in the iframe.
Add the provider, and install `,(0,n.jsx)(t.code,{children:`markdown-it`}),`.`]})}),(0,n.jsx)(r,{title:`A Markdown conversion shows no highlights`,children:(0,n.jsxs)(t.p,{children:[`The Markdown only carries highlight marks when the server honors `,(0,n.jsx)(t.code,{children:`displayHighlights=true`}),` (the version that
ships the Markdown preview highlights). An older server ignores the parameter and serves the Markdown unchanged:
the preview then renders correctly, just without highlights, and the panels' arrows find nothing to land on.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Preview Actions`,href:`/atomic-angular/preview/preview-actions`,children:(0,n.jsx)(t.p,{children:`The action bar above the document — find, converter select, highlights, zoom, pages.`})}),(0,n.jsx)(o,{title:`Preview Header`,href:`/atomic-angular/preview/preview-header`,children:(0,n.jsx)(t.p,{children:`A collapsible metadata panel to place above the preview.`})}),(0,n.jsx)(o,{title:`Preview service`,href:`/atomic-angular/preview/preview`,children:(0,n.jsx)(t.p,{children:`The service both components delegate to — fetch, close, zoom, pagination.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};