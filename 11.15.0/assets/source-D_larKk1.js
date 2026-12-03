import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`The preview panel`,description:`How a document opens beside the results, the deep link that only half works, the one component that renders as a panel or a sheet, and expands at two different breakpoints, and the conversion that never creates an iframe.`,icon:`Eye`},i=`

A result click opens the document beside the list. Nothing about that is a function you call: the
library sets a selection, the page notices, and the panel appears. Knowing which of those steps owns
what is the difference between fixing a preview bug in ten minutes and rebuilding the wrong half.

<Callout title="Concept — cached content">
  The Sinequa index does not store documents; it stores their extracted text and metadata. A **cached
  content** URL is what the server hands back so a browser can display something that looks like the
  original — an HTML conversion of the PDF, the Word file, the video. \`api/v1/preview\` answers with that
  URL plus the highlight positions to overlay on it. It never returns the document itself.
</Callout>

## How a document opens [#how-a-document-opens]

One call sets three keys and fetches nothing.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 612.47675 874.361&#x22; width=&#x22;612.47675&#x22; height=&#x22;874.361&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;380.505,44.900000000000006 380.505,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;380.505,129.8 380.505,153.8 274.94975,153.8 274.94975,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;380.505,129.8 380.505,153.8 486.06024999999994,153.8 486.06024999999994,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;E&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;274.94975,214.70000000000002 274.94975,262.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;E&#x22; data-to=&#x22;F&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;274.94975,455.36100000000005 274.94975,571.6610000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;F&#x22; data-to=&#x22;G&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;274.94975,608.561 274.94975,656.561&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;G&#x22; data-to=&#x22;H&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;274.94975,693.461 274.94975,741.461&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;H&#x22; data-to=&#x22;I&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;274.94975,778.361 274.94975,802.361 135.67899999999997,802.361 135.67899999999997,826.361&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;H&#x22; data-to=&#x22;J&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;274.94975,778.361 274.94975,802.361 414.2204999999999,802.361 414.2204999999999,826.361&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;E&#x22; data-to=&#x22;F&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;256.94975&#x22; y=&#x22;498.361&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;274.68475&#x22; y=&#x22;513.511&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;a result is clicked&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;308.77149999999995&#x22; y=&#x22;8&#x22; width=&#x22;143.467&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;380.50499999999994&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>a result is clicked</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;setCurrentArticle: article, id, queryText&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;245.78650000000002&#x22; y=&#x22;92.9&#x22; width=&#x22;269.4369999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;380.505&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>setCurrentArticle: article, id, queryText</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;SelectionStore&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;210.25574999999998&#x22; y=&#x22;177.8&#x22; width=&#x22;129.388&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;274.94975&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>SelectionStore</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;replaceState, adding id to the URL&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;367.64374999999995&#x22; y=&#x22;177.8&#x22; width=&#x22;236.833&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;486.06024999999994&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>replaceState, adding id to the URL</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;hasPreview: is id set?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;274.94975,262.70000000000005 371.28025,359.0305000000001 274.94975,455.3610000000001 178.61925,359.0305000000001&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;274.94975&#x22; y=&#x22;359.0305000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>hasPreview: is id set?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;F&#x22; data-label=&#x22;the panel renders&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;202.10474999999997&#x22; y=&#x22;571.6610000000001&#x22; width=&#x22;145.69&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;274.94975&#x22; y=&#x22;590.1110000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>the panel renders</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;G&#x22; data-label=&#x22;POST api/v1/preview&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;193.58324999999996&#x22; y=&#x22;656.561&#x22; width=&#x22;162.733&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;274.94975&#x22; y=&#x22;675.0110000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>POST api/v1/preview</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;H&#x22; data-label=&#x22;PreviewData, carrying a cached-content URL&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;121.70624999999997&#x22; y=&#x22;741.461&#x22; width=&#x22;306.487&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;274.94975&#x22; y=&#x22;759.9110000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>PreviewData, carrying a cached-content URL</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;I&#x22; data-label=&#x22;the iframe src, prefixed with the origin&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;826.361&#x22; width=&#x22;255.35799999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;135.67899999999997&#x22; y=&#x22;844.811&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>the iframe src, prefixed with the origin</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;J&#x22; data-label=&#x22;a HEAD request validating that URL&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;291.35799999999995&#x22; y=&#x22;826.361&#x22; width=&#x22;245.72499999999994&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;414.2204999999999&#x22; y=&#x22;844.811&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>a HEAD request validating that URL</text>
</g>
</svg>"
  chart="flowchart TD
  A[&#x22;a result is clicked&#x22;] --> B[&#x22;setCurrentArticle: article, id, queryText&#x22;]
  B --> C[&#x22;SelectionStore&#x22;]
  B --> D[&#x22;replaceState, adding id to the URL&#x22;]
  C --> E{&#x22;hasPreview: is id set?&#x22;}
  E -->|&#x22;yes&#x22;| F[&#x22;the panel renders&#x22;]
  F --> G[&#x22;POST api/v1/preview&#x22;]
  G --> H[&#x22;PreviewData, carrying a cached-content URL&#x22;]
  H --> I[&#x22;the iframe src, prefixed with the origin&#x22;]
  H --> J[&#x22;a HEAD request validating that URL&#x22;]"
/>

Two things in that chain deserve naming.

**The URL is written with \`replaceState\`, not a navigation.** So opening a document adds no history
entry and triggers no router run. It is preserved across later navigations only because the URL sync
uses \`queryParamsHandling: "merge"\` — \`id\` is not one of the parameters that sync owns, and merge is
what keeps parameters it does not own.

**The panel's visibility is a store, not the URL.** \`hasPreview()\` asks whether the selection store has
an \`id\`. That distinction is invisible until something clears one and not the other, which is exactly
what the pitfalls below are about.

## Reading \`?id=\` back [#reading-id-back]

There is exactly one consumer of \`?id=\`, and its behaviour is narrower than the parameter suggests:

\`\`\`ts title="src/config/fetch-server-page.ts" partial
if (id) {
  result.records?.forEach(article => {
    if (article.id === id) selectionService.setCurrentArticle(article);
  });
}
\`\`\`

The id is matched **against the records of the page that was just fetched**. So a shared link opens the
document only when that document happens to be in the first page of results for that search. Otherwise
the search opens and the panel does not, with nothing to say why.

## One component, two containers, one expanded state [#one-component-two-containers-one-expanded-state]

Mint has a single preview component, \`<preview>\`. Its \`mode\` input picks the container; the content,
the navbar and the close behaviour are the same everywhere. Two **different breakpoints** decide which
container a page uses — deliberately, but the two are easy to confuse.

<TypeTable
  type="{
  &#x22;Panel (mode=\\&#x22;panel\\&#x22;)&#x22;: {
    type: &#x22;a third column, or a resizable panel&#x22;,
    description:
      &#x22;On /search from 1800px the panel is a sibling of the results, and the results column is squeezed by a single animatable max-width: 56rem normally, 64rem on a very wide viewport, 50% with a preview. Two classes rather than one so it outranks the breakpoint rule whatever the source order. /chat uses a resizable panel on desktop.&#x22;
  },
  &#x22;Sheet (mode=\\&#x22;sheet\\&#x22;)&#x22;: {
    type: &#x22;a modal side sheet&#x22;,
    description:
      &#x22;A galactik Sheet, a native dialog opened when a document is selected. /search between 1024 and 1799px opens a 75%-wide sheet; the home page (\`/\`) uses one on every viewport; /chat uses a full-screen one below 768px.&#x22;
  },
  &#x22;Compact sheet&#x22;: {
    type: &#x22;a sheet without navbar&#x22;,
    description:
      &#x22;Just the title and the preview content, picked by the compact input. /search below 1024px hardcodes it to true, because that branch's threshold is the page's own 1024px, not the 768px of galactik's breakpoint service — left to the service, the sheet rendered its desktop variant between 768 and 1023px, inside the mobile branch. /home and /widgets pass the tablet breakpoint, so the ipad range is compact too.&#x22;
  },
  &#x22;Expanded view&#x22;: {
    type: &#x22;the same surface, bigger&#x22;,
    description:
      &#x22;Opened from the navbar's expand button, on every panel and full sheet. It is not a second preview: the surface that holds the single iframe grows into a centered box almost as big as the window (a panel is promoted to the top layer with the Popover API, a sheet is restyled) and a find sidebar appears next to the document. The document is fetched once, whatever the state. A view transition morphs the surface in both directions; Escape, or the same button, goes back. Picking a document in the sidebar replaces the selection.&#x22;
  }
}"
/>

The panel has no Summary or Discussion tabs: it shows the document preview alone, and the expanded view
keeps only its "Find" panel. Those tabs belonged to the assistant, which is no longer shipped — see
[Reintegrate the assistant](/mint/integration/reintegrate-assistant).

The expand button no longer depends on the \`features.expandPreview\` flag, and \`showExpandButton\` is gone
from the navbar configuration.

<Callout type="warn" title="\`min-w-0\` on the results column is load-bearing">
  A flex item's \`min-width: auto\` **wins over** a \`max-width\`. Without \`min-w-0\` the results column grew
  past its 50% and the options bar painted over the preview. The class is not tidying.
</Callout>

## Conversions, and the one that skips the iframe [#conversions-and-the-one-that-skips-the-iframe]

A document can be available in several conversions, and a selector offers them — it hides itself when
there is nothing to choose. Most conversions are HTML, and go in the iframe.

One does not. When \`previewMultiConversion\` is on and the selected conversion's format is \`md\` or
\`markdown\`, Mint fetches the raw text and renders it as HTML into a \`prose\` block. **No iframe is
created on that path**, which means none of the protocol on the next page applies: no highlights, no
passage frames, no zoom, no page navigation.

## The document header [#the-document-header]

The header above the panel is thin by design: it delegates to the library's document locator and
metadata components. Its one real behaviour is that **clicking certain metadata values applies them as a
filter** — a \`{ field, value }\` filter pushed into the query parameters store, so it changes the search
behind the panel. Only the labels and the file type are wired that way; the authors and the date are not
clickable.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A preview never arrives, and nothing says why">
    This is designed, and it compounds. Both notification channels explicitly mute \`api/v1/preview\`, and the
    resource that fetches it catches the error to release the spinner. So a failed preview produces **no
    toast** and no console error the user would see.

    What it does produce is a generic empty state in the panel — an icon and a "preview unavailable" label —
    which tells the user something failed and nothing about what. So when a preview never arrives, go looking
    for the cause below rather than for a message.
  </Accordion>

  <Accordion title="A preview works on the default tab and fails on a tab with \`?n=\`">
    The most common cause of the silent failure above. The preview request must name the query web service
    that can *see* the document:

    \`\`\`ts title="src/components/preview/preview-content/preview-content.ts" partial
    private currentQueryName(): string | undefined {
      return this.queryParamsStore.getQuery().name || this.appStore.getDefaultQuery()?.name;
    }
    \`\`\`

    A tab carrying \`?n=\` points at another web service. Ask the default query for a document only that
    tab's query can reach, and the server refuses — silently, per the pitfall above.
  </Accordion>

  <Accordion title="A shared link opens the search but not the document">
    \`?id=\` is matched against the records of the page just fetched. A document further down the result set,
    or one the current filters exclude, is never found and the panel never opens. See
    [Reading \`?id=\` back](#reading-id-back).
  </Accordion>

  <Accordion title="Closing the preview on desktop, then reloading, reopens it">
    The close button patches \`id: undefined\` into the query parameters store, and a comment says that
    removes the parameter. It does not. That store builds its URL from a fixed list — \`f\`, \`p\`, \`s\`, \`t\`,
    \`q\`, \`b\`, \`n\` — which does not include \`id\`, and then navigates with \`queryParamsHandling: "merge"\`,
    which *preserves* parameters it does not name.

    The code that deletes \`id\` deliberately is reached through \`clearCurrentArticle()\`, and the sole caller
    of that is the sheet. **So the mobile path is clean and the desktop and agent paths are not**: close the
    panel, reload or share the URL, and the preview comes back.
  </Accordion>

  <Accordion title="A tab click leaves the panel open on a document the URL no longer names">
    The mirror image of the pitfall above, and it happens on the ordinary path. A result-tab click **does**
    drop \`?id=\` — the tab navigation names it explicitly and, with the persist-filters flag off, replaces the
    query string rather than merging it.

    What it does not do is clear the selection store. So the panel stays open, on the previous document,
    while the URL no longer mentions it — which means reloading the page does not reproduce what you are
    looking at.
  </Accordion>

  <Accordion title="Nothing above the iframe may carry \`overflow\`">
    An \`overflow\` on any ancestor makes that element a scroll container. The converter navigates between
    pages by setting \`location.href = "#page"\`, that scrolls the nearest container, and the scroll
    propagates out of the iframe and up into the host window.

    Which is why the advanced-search clip box is a *sibling* of the document rather than a wrapper around
    it, and why the expanded view does not animate its sidebar width — that reflowed the iframe every
    frame and froze the interface on large documents.
  </Accordion>

  <Accordion title="The page counter stops tracking the document">
    The iframe reports the page it scrolled to; the library listens for a *different* message name that the
    iframe never sends. So the library's page counter — the one the navigator renders — is only ever
    advanced optimistically by the navigation buttons and seeded once when the document loads.

    Observable: scroll a paginated document by hand and the "3 / 47" readout stays wherever the last button
    click left it. Mint's own page signal does follow the document, but it only uses it to restore the page
    after a conversion change.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Highlights" href="/mint/documents/highlights">
    Declaring categories, where the colours are generated, and why entities are not clickable.
  </Card>

  <Card title="The iframe protocol" href="/mint/documents/iframe-protocol">
    Every message in both directions, and the asset-deployment story behind them.
  </Card>

  <Card title="Internals and performance" href="/mint/documents/internals">
    Zoom fitting, size containment, and the measured reasons behind both.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`A result click opens the document beside the list. Nothing about that is a function you call: the
library sets a selection, the page notices, and the panel appears. Knowing which of those steps owns
what is the difference between fixing a preview bug in ten minutes and rebuilding the wrong half.`},{heading:void 0,content:`The Sinequa index does not store documents; it stores their extracted text and metadata. A **cached
content** URL is what the server hands back so a browser can display something that looks like the
original — an HTML conversion of the PDF, the Word file, the video. \`api/v1/preview\` answers with that
URL plus the highlight positions to overlay on it. It never returns the document itself.`},{heading:`how-a-document-opens`,content:`One call sets three keys and fetches nothing.`},{heading:`how-a-document-opens`,content:`Two things in that chain deserve naming.`},{heading:`how-a-document-opens`,content:'**The URL is written with `replaceState`, not a navigation.** So opening a document adds no history\nentry and triggers no router run. It is preserved across later navigations only because the URL sync\nuses `queryParamsHandling: "merge"` — `id` is not one of the parameters that sync owns, and merge is\nwhat keeps parameters it does not own.'},{heading:`how-a-document-opens`,content:"**The panel's visibility is a store, not the URL.** `hasPreview()` asks whether the selection store has\nan `id`. That distinction is invisible until something clears one and not the other, which is exactly\nwhat the pitfalls below are about."},{heading:`reading-id-back`,content:"There is exactly one consumer of `?id=`, and its behaviour is narrower than the parameter suggests:"},{heading:`reading-id-back`,content:`The id is matched **against the records of the page that was just fetched**. So a shared link opens the
document only when that document happens to be in the first page of results for that search. Otherwise
the search opens and the panel does not, with nothing to say why.`},{heading:`one-component-two-containers-one-expanded-state`,content:"Mint has a single preview component, `<preview>`. Its `mode` input picks the container; the content,\nthe navbar and the close behaviour are the same everywhere. Two **different breakpoints** decide which\ncontainer a page uses — deliberately, but the two are easy to confuse."},{heading:`one-component-two-containers-one-expanded-state`,content:`<TypeTable
  type="{
  &#x22;Panel (mode=\\&#x22;panel\\&#x22;)&#x22;: {
    type: &#x22;a third column, or a resizable panel&#x22;,
    description:
      &#x22;On /search from 1800px the panel is a sibling of the results, and the results column is squeezed by a single animatable max-width: 56rem normally, 64rem on a very wide viewport, 50% with a preview. Two classes rather than one so it outranks the breakpoint rule whatever the source order. /chat uses a resizable panel on desktop.&#x22;
  },
  &#x22;Sheet (mode=\\&#x22;sheet\\&#x22;)&#x22;: {
    type: &#x22;a modal side sheet&#x22;,
    description:
      &#x22;A galactik Sheet, a native dialog opened when a document is selected. /search between 1024 and 1799px opens a 75%-wide sheet; the home page (\`/\`) uses one on every viewport; /chat uses a full-screen one below 768px.&#x22;
  },
  &#x22;Compact sheet&#x22;: {
    type: &#x22;a sheet without navbar&#x22;,
    description:
      &#x22;Just the title and the preview content, picked by the compact input. /search below 1024px hardcodes it to true, because that branch's threshold is the page's own 1024px, not the 768px of galactik's breakpoint service — left to the service, the sheet rendered its desktop variant between 768 and 1023px, inside the mobile branch. /home and /widgets pass the tablet breakpoint, so the ipad range is compact too.&#x22;
  },
  &#x22;Expanded view&#x22;: {
    type: &#x22;the same surface, bigger&#x22;,
    description:
      &#x22;Opened from the navbar's expand button, on every panel and full sheet. It is not a second preview: the surface that holds the single iframe grows into a centered box almost as big as the window (a panel is promoted to the top layer with the Popover API, a sheet is restyled) and a find sidebar appears next to the document. The document is fetched once, whatever the state. A view transition morphs the surface in both directions; Escape, or the same button, goes back. Picking a document in the sidebar replaces the selection.&#x22;
  }
}"
/>`},{heading:`one-component-two-containers-one-expanded-state`,content:`The panel has no Summary or Discussion tabs: it shows the document preview alone, and the expanded view
keeps only its "Find" panel. Those tabs belonged to the assistant, which is no longer shipped — see
Reintegrate the assistant.`},{heading:`one-component-two-containers-one-expanded-state`,content:"The expand button no longer depends on the `features.expandPreview` flag, and `showExpandButton` is gone\nfrom the navbar configuration."},{heading:`one-component-two-containers-one-expanded-state`,content:"A flex item's `min-width: auto` **wins over** a `max-width`. Without `min-w-0` the results column grew\npast its 50% and the options bar painted over the preview. The class is not tidying."},{heading:`conversions-and-the-one-that-skips-the-iframe`,content:`A document can be available in several conversions, and a selector offers them — it hides itself when
there is nothing to choose. Most conversions are HTML, and go in the iframe.`},{heading:`conversions-and-the-one-that-skips-the-iframe`,content:"One does not. When `previewMultiConversion` is on and the selected conversion's format is `md` or\n`markdown`, Mint fetches the raw text and renders it as HTML into a `prose` block. **No iframe is\ncreated on that path**, which means none of the protocol on the next page applies: no highlights, no\npassage frames, no zoom, no page navigation."},{heading:`the-document-header`,content:`The header above the panel is thin by design: it delegates to the library's document locator and
metadata components. Its one real behaviour is that **clicking certain metadata values applies them as a
filter** — a \`{ field, value }\` filter pushed into the query parameters store, so it changes the search
behind the panel. Only the labels and the file type are wired that way; the authors and the date are not
clickable.`},{heading:`pitfalls`,content:`This is designed, and it compounds. Both notification channels explicitly mute \`api/v1/preview\`, and the
resource that fetches it catches the error to release the spinner. So a failed preview produces **no
toast** and no console error the user would see.`},{heading:`pitfalls`,content:`What it does produce is a generic empty state in the panel — an icon and a "preview unavailable" label —
which tells the user something failed and nothing about what. So when a preview never arrives, go looking
for the cause below rather than for a message.`},{heading:`pitfalls`,content:`The most common cause of the silent failure above. The preview request must name the query web service
that can *see* the document:`},{heading:`pitfalls`,content:"A tab carrying `?n=` points at another web service. Ask the default query for a document only that\ntab's query can reach, and the server refuses — silently, per the pitfall above."},{heading:`pitfalls`,content:"`?id=` is matched against the records of the page just fetched. A document further down the result set,\nor one the current filters exclude, is never found and the panel never opens. See\nReading `?id=` back."},{heading:`pitfalls`,content:'The close button patches `id: undefined` into the query parameters store, and a comment says that\nremoves the parameter. It does not. That store builds its URL from a fixed list — `f`, `p`, `s`, `t`,\n`q`, `b`, `n` — which does not include `id`, and then navigates with `queryParamsHandling: "merge"`,\nwhich *preserves* parameters it does not name.'},{heading:`pitfalls`,content:"The code that deletes `id` deliberately is reached through `clearCurrentArticle()`, and the sole caller\nof that is the sheet. **So the mobile path is clean and the desktop and agent paths are not**: close the\npanel, reload or share the URL, and the preview comes back."},{heading:`pitfalls`,content:`The mirror image of the pitfall above, and it happens on the ordinary path. A result-tab click **does**
drop \`?id=\` — the tab navigation names it explicitly and, with the persist-filters flag off, replaces the
query string rather than merging it.`},{heading:`pitfalls`,content:`What it does not do is clear the selection store. So the panel stays open, on the previous document,
while the URL no longer mentions it — which means reloading the page does not reproduce what you are
looking at.`},{heading:`pitfalls`,content:'An `overflow` on any ancestor makes that element a scroll container. The converter navigates between\npages by setting `location.href = "#page"`, that scrolls the nearest container, and the scroll\npropagates out of the iframe and up into the host window.'},{heading:`pitfalls`,content:`Which is why the advanced-search clip box is a *sibling* of the document rather than a wrapper around
it, and why the expanded view does not animate its sidebar width — that reflowed the iframe every
frame and froze the interface on large documents.`},{heading:`pitfalls`,content:`The iframe reports the page it scrolled to; the library listens for a *different* message name that the
iframe never sends. So the library's page counter — the one the navigator renders — is only ever
advanced optimistically by the navigation buttons and seeded once when the document loads.`},{heading:`pitfalls`,content:`Observable: scroll a paginated document by hand and the "3 / 47" readout stays wherever the last button
click left it. Mint's own page signal does follow the document, but it only uses it to restore the page
after a conversion change.`},{heading:`whats-next`,content:`Declaring categories, where the colours are generated, and why entities are not clickable.`},{heading:`whats-next`,content:`Every message in both directions, and the asset-deployment story behind them.`},{heading:`whats-next`,content:`Zoom fitting, size containment, and the measured reasons behind both.`}],headings:[{id:`how-a-document-opens`,content:`How a document opens`},{id:`reading-id-back`,content:"Reading `?id=` back"},{id:`one-component-two-containers-one-expanded-state`,content:`One component, two containers, one expanded state`},{id:`conversions-and-the-one-that-skips-the-iframe`,content:`Conversions, and the one that skips the iframe`},{id:`the-document-header`,content:`The document header`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#how-a-document-opens`,title:(0,n.jsx)(n.Fragment,{children:`How a document opens`})},{depth:2,url:`#reading-id-back`,title:(0,n.jsxs)(n.Fragment,{children:[`Reading `,(0,n.jsx)(`code`,{children:`?id=`}),` back`]})},{depth:2,url:`#one-component-two-containers-one-expanded-state`,title:(0,n.jsx)(n.Fragment,{children:`One component, two containers, one expanded state`})},{depth:2,url:`#conversions-and-the-one-that-skips-the-iframe`,title:(0,n.jsx)(n.Fragment,{children:`Conversions, and the one that skips the iframe`})},{depth:2,url:`#the-document-header`,title:(0,n.jsx)(n.Fragment,{children:`The document header`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,Mermaid:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`Mermaid`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.p,{children:`A result click opens the document beside the list. Nothing about that is a function you call: the
library sets a selection, the page notices, and the panel appears. Knowing which of those steps owns
what is the difference between fixing a preview bug in ten minutes and rebuilding the wrong half.`}),`
`,(0,n.jsx)(a,{title:`Concept — cached content`,children:(0,n.jsxs)(t.p,{children:[`The Sinequa index does not store documents; it stores their extracted text and metadata. A `,(0,n.jsx)(t.strong,{children:`cached
content`}),` URL is what the server hands back so a browser can display something that looks like the
original — an HTML conversion of the PDF, the Word file, the video. `,(0,n.jsx)(t.code,{children:`api/v1/preview`}),` answers with that
URL plus the highlight positions to overlay on it. It never returns the document itself.`]})}),`
`,(0,n.jsx)(t.h2,{id:`how-a-document-opens`,children:`How a document opens`}),`
`,(0,n.jsx)(t.p,{children:`One call sets three keys and fetches nothing.`}),`
`,(0,n.jsx)(c,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 612.47675 874.361" width="612.47675" height="874.361" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="380.505,44.900000000000006 380.505,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="380.505,129.8 380.505,153.8 274.94975,153.8 274.94975,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="380.505,129.8 380.505,153.8 486.06024999999994,153.8 486.06024999999994,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="E" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="274.94975,214.70000000000002 274.94975,262.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="E" data-to="F" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="274.94975,455.36100000000005 274.94975,571.6610000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="F" data-to="G" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="274.94975,608.561 274.94975,656.561" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="G" data-to="H" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="274.94975,693.461 274.94975,741.461" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="H" data-to="I" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="274.94975,778.361 274.94975,802.361 135.67899999999997,802.361 135.67899999999997,826.361" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="H" data-to="J" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="274.94975,778.361 274.94975,802.361 414.2204999999999,802.361 414.2204999999999,826.361" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="E" data-to="F" data-label="yes">
  <rect x="256.94975" y="498.361" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="274.68475" y="513.511" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="node" data-id="A" data-label="a result is clicked" data-shape="rectangle">
  <rect x="308.77149999999995" y="8" width="143.467" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="380.50499999999994" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">a result is clicked</text>
</g>
<g class="node" data-id="B" data-label="setCurrentArticle: article, id, queryText" data-shape="rectangle">
  <rect x="245.78650000000002" y="92.9" width="269.4369999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="380.505" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">setCurrentArticle: article, id, queryText</text>
</g>
<g class="node" data-id="C" data-label="SelectionStore" data-shape="rectangle">
  <rect x="210.25574999999998" y="177.8" width="129.388" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="274.94975" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">SelectionStore</text>
</g>
<g class="node" data-id="D" data-label="replaceState, adding id to the URL" data-shape="rectangle">
  <rect x="367.64374999999995" y="177.8" width="236.833" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="486.06024999999994" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">replaceState, adding id to the URL</text>
</g>
<g class="node" data-id="E" data-label="hasPreview: is id set?" data-shape="diamond">
  <polygon points="274.94975,262.70000000000005 371.28025,359.0305000000001 274.94975,455.3610000000001 178.61925,359.0305000000001" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="274.94975" y="359.0305000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">hasPreview: is id set?</text>
</g>
<g class="node" data-id="F" data-label="the panel renders" data-shape="rectangle">
  <rect x="202.10474999999997" y="571.6610000000001" width="145.69" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="274.94975" y="590.1110000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">the panel renders</text>
</g>
<g class="node" data-id="G" data-label="POST api/v1/preview" data-shape="rectangle">
  <rect x="193.58324999999996" y="656.561" width="162.733" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="274.94975" y="675.0110000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">POST api/v1/preview</text>
</g>
<g class="node" data-id="H" data-label="PreviewData, carrying a cached-content URL" data-shape="rectangle">
  <rect x="121.70624999999997" y="741.461" width="306.487" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="274.94975" y="759.9110000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">PreviewData, carrying a cached-content URL</text>
</g>
<g class="node" data-id="I" data-label="the iframe src, prefixed with the origin" data-shape="rectangle">
  <rect x="8" y="826.361" width="255.35799999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="135.67899999999997" y="844.811" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">the iframe src, prefixed with the origin</text>
</g>
<g class="node" data-id="J" data-label="a HEAD request validating that URL" data-shape="rectangle">
  <rect x="291.35799999999995" y="826.361" width="245.72499999999994" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="414.2204999999999" y="844.811" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">a HEAD request validating that URL</text>
</g>
</svg>`,chart:`flowchart TD
  A["a result is clicked"] --> B["setCurrentArticle: article, id, queryText"]
  B --> C["SelectionStore"]
  B --> D["replaceState, adding id to the URL"]
  C --> E{"hasPreview: is id set?"}
  E -->|"yes"| F["the panel renders"]
  F --> G["POST api/v1/preview"]
  G --> H["PreviewData, carrying a cached-content URL"]
  H --> I["the iframe src, prefixed with the origin"]
  H --> J["a HEAD request validating that URL"]`}),`
`,(0,n.jsx)(t.p,{children:`Two things in that chain deserve naming.`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsxs)(t.strong,{children:[`The URL is written with `,(0,n.jsx)(t.code,{children:`replaceState`}),`, not a navigation.`]}),` So opening a document adds no history
entry and triggers no router run. It is preserved across later navigations only because the URL sync
uses `,(0,n.jsx)(t.code,{children:`queryParamsHandling: "merge"`}),` — `,(0,n.jsx)(t.code,{children:`id`}),` is not one of the parameters that sync owns, and merge is
what keeps parameters it does not own.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`The panel's visibility is a store, not the URL.`}),` `,(0,n.jsx)(t.code,{children:`hasPreview()`}),` asks whether the selection store has
an `,(0,n.jsx)(t.code,{children:`id`}),`. That distinction is invisible until something clears one and not the other, which is exactly
what the pitfalls below are about.`]}),`
`,(0,n.jsxs)(t.h2,{id:`reading-id-back`,children:[`Reading `,(0,n.jsx)(t.code,{children:`?id=`}),` back`]}),`
`,(0,n.jsxs)(t.p,{children:[`There is exactly one consumer of `,(0,n.jsx)(t.code,{children:`?id=`}),`, and its behaviour is narrower than the parameter suggests:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/config/fetch-server-page.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (id) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  result.records?.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`forEach`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (article.id `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`===`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` id) selectionService.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`setCurrentArticle`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(article);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  });`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`The id is matched `,(0,n.jsx)(t.strong,{children:`against the records of the page that was just fetched`}),`. So a shared link opens the
document only when that document happens to be in the first page of results for that search. Otherwise
the search opens and the panel does not, with nothing to say why.`]}),`
`,(0,n.jsx)(t.h2,{id:`one-component-two-containers-one-expanded-state`,children:`One component, two containers, one expanded state`}),`
`,(0,n.jsxs)(t.p,{children:[`Mint has a single preview component, `,(0,n.jsx)(t.code,{children:`<preview>`}),`. Its `,(0,n.jsx)(t.code,{children:`mode`}),` input picks the container; the content,
the navbar and the close behaviour are the same everywhere. Two `,(0,n.jsx)(t.strong,{children:`different breakpoints`}),` decide which
container a page uses — deliberately, but the two are easy to confuse.`]}),`
`,(0,n.jsx)(u,{type:{'Panel (mode="panel")':{type:`a third column, or a resizable panel`,description:`On /search from 1800px the panel is a sibling of the results, and the results column is squeezed by a single animatable max-width: 56rem normally, 64rem on a very wide viewport, 50% with a preview. Two classes rather than one so it outranks the breakpoint rule whatever the source order. /chat uses a resizable panel on desktop.`},'Sheet (mode="sheet")':{type:`a modal side sheet`,description:"A galactik Sheet, a native dialog opened when a document is selected. /search between 1024 and 1799px opens a 75%-wide sheet; the home page (`/`) uses one on every viewport; /chat uses a full-screen one below 768px."},"Compact sheet":{type:`a sheet without navbar`,description:`Just the title and the preview content, picked by the compact input. /search below 1024px hardcodes it to true, because that branch's threshold is the page's own 1024px, not the 768px of galactik's breakpoint service — left to the service, the sheet rendered its desktop variant between 768 and 1023px, inside the mobile branch. /home and /widgets pass the tablet breakpoint, so the ipad range is compact too.`},"Expanded view":{type:`the same surface, bigger`,description:`Opened from the navbar's expand button, on every panel and full sheet. It is not a second preview: the surface that holds the single iframe grows into a centered box almost as big as the window (a panel is promoted to the top layer with the Popover API, a sheet is restyled) and a find sidebar appears next to the document. The document is fetched once, whatever the state. A view transition morphs the surface in both directions; Escape, or the same button, goes back. Picking a document in the sidebar replaces the selection.`}}}),`
`,(0,n.jsxs)(t.p,{children:[`The panel has no Summary or Discussion tabs: it shows the document preview alone, and the expanded view
keeps only its "Find" panel. Those tabs belonged to the assistant, which is no longer shipped — see
`,(0,n.jsx)(t.a,{href:`/mint/integration/reintegrate-assistant`,children:`Reintegrate the assistant`}),`.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The expand button no longer depends on the `,(0,n.jsx)(t.code,{children:`features.expandPreview`}),` flag, and `,(0,n.jsx)(t.code,{children:`showExpandButton`}),` is gone
from the navbar configuration.`]}),`
`,(0,n.jsx)(a,{type:`warn`,title:"`min-w-0` on the results column is load-bearing",children:(0,n.jsxs)(t.p,{children:[`A flex item's `,(0,n.jsx)(t.code,{children:`min-width: auto`}),` `,(0,n.jsx)(t.strong,{children:`wins over`}),` a `,(0,n.jsx)(t.code,{children:`max-width`}),`. Without `,(0,n.jsx)(t.code,{children:`min-w-0`}),` the results column grew
past its 50% and the options bar painted over the preview. The class is not tidying.`]})}),`
`,(0,n.jsx)(t.h2,{id:`conversions-and-the-one-that-skips-the-iframe`,children:`Conversions, and the one that skips the iframe`}),`
`,(0,n.jsx)(t.p,{children:`A document can be available in several conversions, and a selector offers them — it hides itself when
there is nothing to choose. Most conversions are HTML, and go in the iframe.`}),`
`,(0,n.jsxs)(t.p,{children:[`One does not. When `,(0,n.jsx)(t.code,{children:`previewMultiConversion`}),` is on and the selected conversion's format is `,(0,n.jsx)(t.code,{children:`md`}),` or
`,(0,n.jsx)(t.code,{children:`markdown`}),`, Mint fetches the raw text and renders it as HTML into a `,(0,n.jsx)(t.code,{children:`prose`}),` block. `,(0,n.jsx)(t.strong,{children:`No iframe is
created on that path`}),`, which means none of the protocol on the next page applies: no highlights, no
passage frames, no zoom, no page navigation.`]}),`
`,(0,n.jsx)(t.h2,{id:`the-document-header`,children:`The document header`}),`
`,(0,n.jsxs)(t.p,{children:[`The header above the panel is thin by design: it delegates to the library's document locator and
metadata components. Its one real behaviour is that `,(0,n.jsx)(t.strong,{children:`clicking certain metadata values applies them as a
filter`}),` — a `,(0,n.jsx)(t.code,{children:`{ field, value }`}),` filter pushed into the query parameters store, so it changes the search
behind the panel. Only the labels and the file type are wired that way; the authors and the date are not
clickable.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`A preview never arrives, and nothing says why`,children:[(0,n.jsxs)(t.p,{children:[`This is designed, and it compounds. Both notification channels explicitly mute `,(0,n.jsx)(t.code,{children:`api/v1/preview`}),`, and the
resource that fetches it catches the error to release the spinner. So a failed preview produces `,(0,n.jsx)(t.strong,{children:`no
toast`}),` and no console error the user would see.`]}),(0,n.jsx)(t.p,{children:`What it does produce is a generic empty state in the panel — an icon and a "preview unavailable" label —
which tells the user something failed and nothing about what. So when a preview never arrives, go looking
for the cause below rather than for a message.`})]}),(0,n.jsxs)(r,{title:"A preview works on the default tab and fails on a tab with `?n=`",children:[(0,n.jsxs)(t.p,{children:[`The most common cause of the silent failure above. The preview request must name the query web service
that can `,(0,n.jsx)(t.em,{children:`see`}),` the document:`]}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/components/preview/preview-content/preview-content.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`private `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`currentQueryName`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(): string `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`|`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.queryParamsStore.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`getQuery`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`().name `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`||`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.appStore.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`getDefaultQuery`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()?.name;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})}),(0,n.jsxs)(t.p,{children:[`A tab carrying `,(0,n.jsx)(t.code,{children:`?n=`}),` points at another web service. Ask the default query for a document only that
tab's query can reach, and the server refuses — silently, per the pitfall above.`]})]}),(0,n.jsx)(r,{title:`A shared link opens the search but not the document`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`?id=`}),` is matched against the records of the page just fetched. A document further down the result set,
or one the current filters exclude, is never found and the panel never opens. See
`,(0,n.jsxs)(t.a,{href:`#reading-id-back`,children:[`Reading `,(0,n.jsx)(t.code,{children:`?id=`}),` back`]}),`.`]})}),(0,n.jsxs)(r,{title:`Closing the preview on desktop, then reloading, reopens it`,children:[(0,n.jsxs)(t.p,{children:[`The close button patches `,(0,n.jsx)(t.code,{children:`id: undefined`}),` into the query parameters store, and a comment says that
removes the parameter. It does not. That store builds its URL from a fixed list — `,(0,n.jsx)(t.code,{children:`f`}),`, `,(0,n.jsx)(t.code,{children:`p`}),`, `,(0,n.jsx)(t.code,{children:`s`}),`, `,(0,n.jsx)(t.code,{children:`t`}),`,
`,(0,n.jsx)(t.code,{children:`q`}),`, `,(0,n.jsx)(t.code,{children:`b`}),`, `,(0,n.jsx)(t.code,{children:`n`}),` — which does not include `,(0,n.jsx)(t.code,{children:`id`}),`, and then navigates with `,(0,n.jsx)(t.code,{children:`queryParamsHandling: "merge"`}),`,
which `,(0,n.jsx)(t.em,{children:`preserves`}),` parameters it does not name.`]}),(0,n.jsxs)(t.p,{children:[`The code that deletes `,(0,n.jsx)(t.code,{children:`id`}),` deliberately is reached through `,(0,n.jsx)(t.code,{children:`clearCurrentArticle()`}),`, and the sole caller
of that is the sheet. `,(0,n.jsx)(t.strong,{children:`So the mobile path is clean and the desktop and agent paths are not`}),`: close the
panel, reload or share the URL, and the preview comes back.`]})]}),(0,n.jsxs)(r,{title:`A tab click leaves the panel open on a document the URL no longer names`,children:[(0,n.jsxs)(t.p,{children:[`The mirror image of the pitfall above, and it happens on the ordinary path. A result-tab click `,(0,n.jsx)(t.strong,{children:`does`}),`
drop `,(0,n.jsx)(t.code,{children:`?id=`}),` — the tab navigation names it explicitly and, with the persist-filters flag off, replaces the
query string rather than merging it.`]}),(0,n.jsx)(t.p,{children:`What it does not do is clear the selection store. So the panel stays open, on the previous document,
while the URL no longer mentions it — which means reloading the page does not reproduce what you are
looking at.`})]}),(0,n.jsxs)(r,{title:"Nothing above the iframe may carry `overflow`",children:[(0,n.jsxs)(t.p,{children:[`An `,(0,n.jsx)(t.code,{children:`overflow`}),` on any ancestor makes that element a scroll container. The converter navigates between
pages by setting `,(0,n.jsx)(t.code,{children:`location.href = "#page"`}),`, that scrolls the nearest container, and the scroll
propagates out of the iframe and up into the host window.`]}),(0,n.jsxs)(t.p,{children:[`Which is why the advanced-search clip box is a `,(0,n.jsx)(t.em,{children:`sibling`}),` of the document rather than a wrapper around
it, and why the expanded view does not animate its sidebar width — that reflowed the iframe every
frame and froze the interface on large documents.`]})]}),(0,n.jsxs)(r,{title:`The page counter stops tracking the document`,children:[(0,n.jsxs)(t.p,{children:[`The iframe reports the page it scrolled to; the library listens for a `,(0,n.jsx)(t.em,{children:`different`}),` message name that the
iframe never sends. So the library's page counter — the one the navigator renders — is only ever
advanced optimistically by the navigation buttons and seeded once when the document loads.`]}),(0,n.jsx)(t.p,{children:`Observable: scroll a paginated document by hand and the "3 / 47" readout stays wherever the last button
click left it. Mint's own page signal does follow the document, but it only uses it to restore the page
after a conversion change.`})]})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Highlights`,href:`/mint/documents/highlights`,children:(0,n.jsx)(t.p,{children:`Declaring categories, where the colours are generated, and why entities are not clickable.`})}),(0,n.jsx)(o,{title:`The iframe protocol`,href:`/mint/documents/iframe-protocol`,children:(0,n.jsx)(t.p,{children:`Every message in both directions, and the asset-deployment story behind them.`})}),(0,n.jsx)(o,{title:`Internals and performance`,href:`/mint/documents/internals`,children:(0,n.jsx)(t.p,{children:`Zoom fitting, size containment, and the measured reasons behind both.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};