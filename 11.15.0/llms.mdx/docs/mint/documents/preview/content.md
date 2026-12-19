# The preview panel (/mint/documents/preview)



A result click opens the document beside the list. Nothing about that is a function you call: the
library sets a selection, the page notices, and the panel appears. Knowing which of those steps owns
what is the difference between fixing a preview bug in ten minutes and rebuilding the wrong half.

<Callout title="Concept — cached content">
  The Sinequa index does not store documents; it stores their extracted text and metadata. A **cached
  content** URL is what the server hands back so a browser can display something that looks like the
  original — an HTML conversion of the PDF, the Word file, the video. `api/v1/preview` answers with that
  URL plus the highlight positions to overlay on it. It never returns the document itself.
</Callout>

## How a document opens [#how-a-document-opens]

One call sets three keys and fetches nothing.

```mermaid
flowchart TD
  A["a result is clicked"] --> B["setCurrentArticle: article, id, queryText"]
  B --> C["SelectionStore"]
  B --> D["replaceState, adding id to the URL"]
  C --> E{"hasPreview: is id set?"}
  E -->|"yes"| F["the panel renders"]
  F --> G["POST api/v1/preview"]
  G --> H["PreviewData, carrying a cached-content URL"]
  H --> I["the iframe src, prefixed with the origin"]
  H --> J["a HEAD request validating that URL"]
```

Two things in that chain deserve naming.

**The URL is written with `replaceState`, not a navigation.** So opening a document adds no history
entry and triggers no router run. It is preserved across later navigations only because the URL sync
uses `queryParamsHandling: "merge"` — `id` is not one of the parameters that sync owns, and merge is
what keeps parameters it does not own.

**The panel's visibility is a store, not the URL.** `hasPreview()` asks whether the selection store has
an `id`. That distinction is invisible until something clears one and not the other, which is exactly
what the pitfalls below are about.

## Reading `?id=` back [#reading-id-back]

There is exactly one consumer of `?id=`, and its behaviour is narrower than the parameter suggests:

```ts title="src/config/fetch-server-page.ts" partial
if (id) {
  result.records?.forEach(article => {
    if (article.id === id) selectionService.setCurrentArticle(article);
  });
}
```

The id is matched **against the records of the page that was just fetched**. So a shared link opens the
document only when that document happens to be in the first page of results for that search. Otherwise
the search opens and the panel does not, with nothing to say why.

## One component, two containers, one expanded state [#one-component-two-containers-one-expanded-state]

Mint has a single preview component, `<preview>`. Its `mode` input picks the container; the content,
the navbar and the close behaviour are the same everywhere. Two **different breakpoints** decide which
container a page uses — deliberately, but the two are easy to confuse.

<TypeTable
  type="{
  &#x22;Panel (mode=\&#x22;panel\&#x22;)&#x22;: {
    type: &#x22;a third column, or a resizable panel&#x22;,
    description:
      &#x22;On /search from 1800px the panel is a sibling of the results, and the results column is squeezed by a single animatable max-width: 56rem normally, 64rem on a very wide viewport, 50% with a preview. Two classes rather than one so it outranks the breakpoint rule whatever the source order. /chat uses a resizable panel on desktop.&#x22;
  },
  &#x22;Sheet (mode=\&#x22;sheet\&#x22;)&#x22;: {
    type: &#x22;a modal side sheet&#x22;,
    description:
      &#x22;A galactik Sheet, a native dialog opened when a document is selected. /search between 1024 and 1799px opens a 75%-wide sheet; the home page (`/`) uses one on every viewport; /chat uses a full-screen one below 768px.&#x22;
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

The expand button no longer depends on the `features.expandPreview` flag, and `showExpandButton` is gone
from the navbar configuration.

<Callout type="warn" title="`min-w-0` on the results column is load-bearing">
  A flex item's `min-width: auto` **wins over** a `max-width`. Without `min-w-0` the results column grew
  past its 50% and the options bar painted over the preview. The class is not tidying.
</Callout>

## Conversions, and the one that skips the iframe [#conversions-and-the-one-that-skips-the-iframe]

A document can be available in several conversions, and a selector offers them — it hides itself when
there is nothing to choose. Most conversions are HTML, and go in the iframe.

One does not. When `previewMultiConversion` is on and the selected conversion's format is `md` or
`markdown`, Mint fetches the raw text and renders it as HTML into a `prose` block. **No iframe is
created on that path**, which means none of the protocol on the next page applies: no highlights, no
passage frames, no zoom, no page navigation.

## The document header [#the-document-header]

The header above the panel is thin by design: it delegates to the library's document locator and
metadata components. Its one real behaviour is that **clicking certain metadata values applies them as a
filter** — a `{ field, value }` filter pushed into the query parameters store, so it changes the search
behind the panel. Only the labels and the file type are wired that way; the authors and the date are not
clickable.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A preview never arrives, and nothing says why">
    This is designed, and it compounds. Both notification channels explicitly mute `api/v1/preview`, and the
    resource that fetches it catches the error to release the spinner. So a failed preview produces **no
    toast** and no console error the user would see.

    What it does produce is a generic empty state in the panel — an icon and a "preview unavailable" label —
    which tells the user something failed and nothing about what. So when a preview never arrives, go looking
    for the cause below rather than for a message.
  </Accordion>

  <Accordion title="A preview works on the default tab and fails on a tab with `?n=`">
    The most common cause of the silent failure above. The preview request must name the query web service
    that can *see* the document:

    ```ts title="src/components/preview/preview-content/preview-content.ts" partial
    private currentQueryName(): string | undefined {
      return this.queryParamsStore.getQuery().name || this.appStore.getDefaultQuery()?.name;
    }
    ```

    A tab carrying `?n=` points at another web service. Ask the default query for a document only that
    tab's query can reach, and the server refuses — silently, per the pitfall above.
  </Accordion>

  <Accordion title="A shared link opens the search but not the document">
    `?id=` is matched against the records of the page just fetched. A document further down the result set,
    or one the current filters exclude, is never found and the panel never opens. See
    [Reading `?id=` back](#reading-id-back).
  </Accordion>

  <Accordion title="Closing the preview on desktop, then reloading, reopens it">
    The close button patches `id: undefined` into the query parameters store, and a comment says that
    removes the parameter. It does not. That store builds its URL from a fixed list — `f`, `p`, `s`, `t`,
    `q`, `b`, `n` — which does not include `id`, and then navigates with `queryParamsHandling: "merge"`,
    which *preserves* parameters it does not name.

    The code that deletes `id` deliberately is reached through `clearCurrentArticle()`, and the sole caller
    of that is the sheet. **So the mobile path is clean and the desktop and agent paths are not**: close the
    panel, reload or share the URL, and the preview comes back.
  </Accordion>

  <Accordion title="A tab click leaves the panel open on a document the URL no longer names">
    The mirror image of the pitfall above, and it happens on the ordinary path. A result-tab click **does**
    drop `?id=` — the tab navigation names it explicitly and, with the persist-filters flag off, replaces the
    query string rather than merging it.

    What it does not do is clear the selection store. So the panel stays open, on the previous document,
    while the URL no longer mentions it — which means reloading the page does not reproduce what you are
    looking at.
  </Accordion>

  <Accordion title="Nothing above the iframe may carry `overflow`">
    An `overflow` on any ancestor makes that element a scroll container. The converter navigates between
    pages by setting `location.href = "#page"`, that scrolls the nearest container, and the scroll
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
