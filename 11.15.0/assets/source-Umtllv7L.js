import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Multi-selection`,description:`Select several results and act on them — where the state lives, why it is not the same as opening a preview, and the ways a selection outlives the page you made it on.`,icon:`ListChecks`},i=`

Every result card carries a checkbox, the options bar has a tri-state select-all, and a floating
toolbar appears with three actions. It is a shipped feature — and almost none of it is written in
this repository, which is the first thing to know when you go looking for it.

<Callout title="Two selections, and they never touch">
  Mint has **two** independent selections, in the same store and otherwise unrelated.

  The **current article** is what the preview shows: one document, written by
  \`SelectionService.setCurrentArticle\`, and reflected in the URL as \`?id=\`.

  The **multi-selection** is a list of documents, written straight to \`SelectionStore\` by
  \`addArticleToMultiSelection\` / \`removeArticleFromMultiSelection\`, and it leaves **no trace in the
  URL at all**.

  Neither clears the other: \`clear()\` resets only the preview's keys, \`clearMultiSelection()\` only the
  list. So opening a preview never deselects anything, and clearing the selection never closes the
  preview. Almost everything surprising about this feature follows from that one fact.
</Callout>

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 563.9784999999998 480.5&#x22; width=&#x22;563.9784999999998&#x22; height=&#x22;480.5&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;164.02224999999993,44.900000000000006 164.02224999999993,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;164.02224999999993,129.8 164.02224999999993,153.8 267.5397499999999,153.8 267.5397499999999,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;371.05724999999995,129.8 371.05724999999995,153.8 267.5397499999999,153.8 267.5397499999999,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;E&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;267.5397499999999,214.70000000000002 267.5397499999999,262.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;E&#x22; data-to=&#x22;F&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;267.5397499999999,299.6 267.5397499999999,323.6 139.01349999999996,323.6 139.01349999999996,347.6&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;F&#x22; data-to=&#x22;G&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;139.01349999999996,384.5 139.01349999999996,432.5&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;E&#x22; data-to=&#x22;H&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;267.5397499999999,299.6 267.5397499999999,323.6 396.0659999999999,323.6 396.0659999999999,347.6&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;checkbox on the card&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;79.69174999999991&#x22; y=&#x22;8&#x22; width=&#x22;168.661&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;164.02224999999993&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>checkbox on the card</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;onMultiSelectToggle&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;82.65574999999991&#x22; y=&#x22;92.9&#x22; width=&#x22;162.733&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;164.02224999999993&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>onMultiSelectToggle</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;SelectionStore.addArticleToMultiSelection / remove&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;95.40075000000003&#x22; y=&#x22;177.8&#x22; width=&#x22;344.2779999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;267.5397499999999&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>SelectionStore.addArticleToMultiSelection / remove</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;select-all in the options bar&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;273.38874999999996&#x22; y=&#x22;92.9&#x22; width=&#x22;195.337&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;371.05724999999995&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>select-all in the options bar</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;multiSelection, a list of articles&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;161.34974999999994&#x22; y=&#x22;262.70000000000005&#x22; width=&#x22;212.37999999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;267.5397499999999&#x22; y=&#x22;281.15000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>multiSelection, a list of articles</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;F&#x22; data-label=&#x22;multiSelectCount&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;69.87349999999995&#x22; y=&#x22;347.6&#x22; width=&#x22;138.28&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;139.01349999999996&#x22; y=&#x22;366.05&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>multiSelectCount</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;G&#x22; data-label=&#x22;MultiSelectionToolbar, in the app shell&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;432.5&#x22; width=&#x22;262.02699999999993&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;139.01349999999996&#x22; y=&#x22;450.95&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>MultiSelectionToolbar, in the app shell</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;H&#x22; data-label=&#x22;the card's own checkbox state, through an effect&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;236.15349999999995&#x22; y=&#x22;347.6&#x22; width=&#x22;319.8249999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;396.0659999999999&#x22; y=&#x22;366.05&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>the card&#39;s own checkbox state, through an effect</text>
</g>
</svg>"
  chart="flowchart TD
  A[&#x22;checkbox on the card&#x22;] --> B[&#x22;onMultiSelectToggle&#x22;]
  B --> C[&#x22;SelectionStore.addArticleToMultiSelection / remove&#x22;]
  D[&#x22;select-all in the options bar&#x22;] --> C
  C --> E[&#x22;multiSelection, a list of articles&#x22;]
  E --> F[&#x22;multiSelectCount&#x22;]
  F --> G[&#x22;MultiSelectionToolbar, in the app shell&#x22;]
  E --> H[&#x22;the card's own checkbox state, through an effect&#x22;]"
/>

**The toolbar is not part of the search page.** It sits in \`src/app/app.component.html\`, outside the
router outlet, and it is *always* in the DOM. What makes it appear is two host classes driven by
\`count() > 0\` — an opacity and a translate. That is why it can follow you off the page that made the
selection.

**Mint writes the checkbox and the select-all, and nothing else.** The toolbar, the dialogs and the
three actions all come from \`@sinequa/atomic-angular\`. And the store is driven **directly**:
\`SelectionService\` is a façade over the *single* selection only, so it has no part in this.

**The list holds whole \`Article\` objects**, compared by \`id\` on add and remove. The card's checkbox is
kept in step by an effect reading the store, so the store is the source of truth rather than the
input.

## What you can do with a selection [#what-you-can-do-with-a-selection]

<TypeTable
  type="{
  &#x22;Clear&#x22;: {
    type: &#x22;the count button&#x22;,
    description: &#x22;Clicking the count itself empties the selection.&#x22;
  },
  &#x22;Add to a collection&#x22;: {
    type: &#x22;dialog&#x22;,
    description:
      &#x22;Writes the ids into a collection through user settings — there is no dedicated endpoint. Adding keeps the selection; removing is the one action that clears it.&#x22;
  },
  Export: {
    type: &#x22;POST api/v1/query.export&#x22;,
    description:
      &#x22;Exports the selected documents rather than the result set — the request type switches to Selection when a selection exists. The selection is left in place afterwards.&#x22;
  }
}"
/>

There is deliberately **no bulk bookmark and no bulk labelling**: the bookmark button and the labels
dialog are per-card, reached from a card's own menu.

## Keyboard and screen readers [#keyboard-and-screen-readers]

The results are an ARIA grid with a roving tabindex, so the sequence to select without a mouse is
&#x2A;*arrow to the row, \`Tab\` once, \`Space\`** — the checkbox is the first control in the card, and the
card's controls share the cell's tab index. There is no dedicated selection key; \`Enter\` on a row
opens the preview instead.

\`aria-selected\` is deliberately absent: it is valid on a handful of roles, none of which the card
uses. The preview's state rides on \`aria-current\` on the title link, and the multi-selection's state
is exposed only through each checkbox's native \`checked\`.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Tabbing to the end of a page lands on invisible buttons">
    The toolbar is hidden with \`opacity-0\` and a translate, and with nothing else — no \`hidden\`, no
    \`inert\`, no \`pointer-events-none\`. It is therefore in the tab order and in the accessibility tree at
    all times, on every page, whether or not anything is selected.

    The symptom for a sighted keyboard user is three or four unreachable stops at the end of the page. For
    a screen-reader user it is worse: a whole toolbar announced, reading "0 items selected", that is not on
    screen.
  </Accordion>

  <Accordion title="Select-all exported 20 documents out of 5 000">
    "Select all" means **every result loaded so far**, not the result set. It iterates the pages the
    infinite query has fetched, so with 20 results on screen it selects 20 while the header still says
    5 000.

    The visible tell is the checkbox flipping from "all" to "mixed" on its own as you keep scrolling —
    nobody touched it, the denominator grew. The label says \`Select current results\` rather than
    \`Select all\` for exactly this reason.
  </Accordion>

  <Accordion title="After exporting, the same documents are still selected">
    Only one action clears the selection, and it is the one nobody expects: **removing** documents from a
    collection. Exporting keeps it, and so does adding to a collection.

    Two consequences. A second click on Export downloads the same file again — which reads as a
    double-click bug rather than as a second deliberate export. And the selection then follows the user
    into their next search, where the toolbar still shows a count for documents no longer on screen.
  </Accordion>

  <Accordion title="The toolbar says 2 items selected and there is no checkbox anywhere">
    The toolbar is global. But the only thing that clears a selection on navigation is the **search
    layout's** teardown — and that layout wraps \`/search\` alone.

    So a selection made on any page that renders result cards, other than \`/search\`, would survive to the home
    page, with nothing on screen to explain the count and no way to empty it but the toolbar's own button. (The
    \`/widgets\` pages were the case that showed it; they no longer exist.)
  </Accordion>

  <Accordion title="Replacing the card: \`article.$selected\` is not the state">
    \`Article\` declares \`$selected: boolean\`, non-optional, and nothing initialises it — a record from the
    server has \`undefined\` there while the type promises otherwise. Mint sets it in the toggle handler and
    overwrites it from the store on every change, but nothing reads it: no template, no library, no other
    component.

    The real state is \`multiSelection\` in the store. If you write your own card, drive it from there and
    ignore the field, whatever its type suggests.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Result cards" href="/mint/search/result-cards">
    The card the checkbox lives on, and how to change or replace it.
  </Card>

  <Card title="Query and results" href="/mint/search/query-and-results">
    Where the pages that select-all walks over come from.
  </Card>

  <Card title="Setting it up, step by step" href="/mint/tutorial/setup-multi-selection">
    The tutorial's walkthrough. Older than this page, and its checkbox markup in particular has
    since been reworked for accessibility — prefer what is described here.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`Every result card carries a checkbox, the options bar has a tri-state select-all, and a floating
toolbar appears with three actions. It is a shipped feature — and almost none of it is written in
this repository, which is the first thing to know when you go looking for it.`},{heading:void 0,content:`Mint has **two** independent selections, in the same store and otherwise unrelated.`},{heading:void 0,content:"The **current article** is what the preview shows: one document, written by\n`SelectionService.setCurrentArticle`, and reflected in the URL as `?id=`."},{heading:void 0,content:"The **multi-selection** is a list of documents, written straight to `SelectionStore` by\n`addArticleToMultiSelection` / `removeArticleFromMultiSelection`, and it leaves **no trace in the\nURL at all**."},{heading:void 0,content:"Neither clears the other: `clear()` resets only the preview's keys, `clearMultiSelection()` only the\nlist. So opening a preview never deselects anything, and clearing the selection never closes the\npreview. Almost everything surprising about this feature follows from that one fact."},{heading:`how-it-works`,content:"**The toolbar is not part of the search page.** It sits in `src/app/app.component.html`, outside the\nrouter outlet, and it is *always* in the DOM. What makes it appear is two host classes driven by\n`count() > 0` — an opacity and a translate. That is why it can follow you off the page that made the\nselection."},{heading:`how-it-works`,content:"**Mint writes the checkbox and the select-all, and nothing else.** The toolbar, the dialogs and the\nthree actions all come from `@sinequa/atomic-angular`. And the store is driven **directly**:\n`SelectionService` is a façade over the *single* selection only, so it has no part in this."},{heading:`how-it-works`,content:"**The list holds whole `Article` objects**, compared by `id` on add and remove. The card's checkbox is\nkept in step by an effect reading the store, so the store is the source of truth rather than the\ninput."},{heading:`what-you-can-do-with-a-selection`,content:`<TypeTable
  type="{
  &#x22;Clear&#x22;: {
    type: &#x22;the count button&#x22;,
    description: &#x22;Clicking the count itself empties the selection.&#x22;
  },
  &#x22;Add to a collection&#x22;: {
    type: &#x22;dialog&#x22;,
    description:
      &#x22;Writes the ids into a collection through user settings — there is no dedicated endpoint. Adding keeps the selection; removing is the one action that clears it.&#x22;
  },
  Export: {
    type: &#x22;POST api/v1/query.export&#x22;,
    description:
      &#x22;Exports the selected documents rather than the result set — the request type switches to Selection when a selection exists. The selection is left in place afterwards.&#x22;
  }
}"
/>`},{heading:`what-you-can-do-with-a-selection`,content:`There is deliberately **no bulk bookmark and no bulk labelling**: the bookmark button and the labels
dialog are per-card, reached from a card's own menu.`},{heading:`keyboard-and-screen-readers`,content:"The results are an ARIA grid with a roving tabindex, so the sequence to select without a mouse is\n&#x2A;*arrow to the row, `Tab` once, `Space`** — the checkbox is the first control in the card, and the\ncard's controls share the cell's tab index. There is no dedicated selection key; `Enter` on a row\nopens the preview instead."},{heading:`keyboard-and-screen-readers`,content:"`aria-selected` is deliberately absent: it is valid on a handful of roles, none of which the card\nuses. The preview's state rides on `aria-current` on the title link, and the multi-selection's state\nis exposed only through each checkbox's native `checked`."},{heading:`pitfalls`,content:"The toolbar is hidden with `opacity-0` and a translate, and with nothing else — no `hidden`, no\n`inert`, no `pointer-events-none`. It is therefore in the tab order and in the accessibility tree at\nall times, on every page, whether or not anything is selected."},{heading:`pitfalls`,content:`The symptom for a sighted keyboard user is three or four unreachable stops at the end of the page. For
a screen-reader user it is worse: a whole toolbar announced, reading "0 items selected", that is not on
screen.`},{heading:`pitfalls`,content:`"Select all" means **every result loaded so far**, not the result set. It iterates the pages the
infinite query has fetched, so with 20 results on screen it selects 20 while the header still says
5 000.`},{heading:`pitfalls`,content:'The visible tell is the checkbox flipping from "all" to "mixed" on its own as you keep scrolling —\nnobody touched it, the denominator grew. The label says `Select current results` rather than\n`Select all` for exactly this reason.'},{heading:`pitfalls`,content:`Only one action clears the selection, and it is the one nobody expects: **removing** documents from a
collection. Exporting keeps it, and so does adding to a collection.`},{heading:`pitfalls`,content:`Two consequences. A second click on Export downloads the same file again — which reads as a
double-click bug rather than as a second deliberate export. And the selection then follows the user
into their next search, where the toolbar still shows a count for documents no longer on screen.`},{heading:`pitfalls`,content:"The toolbar is global. But the only thing that clears a selection on navigation is the **search\nlayout's** teardown — and that layout wraps `/search` alone."},{heading:`pitfalls`,content:"So a selection made on any page that renders result cards, other than `/search`, would survive to the home\npage, with nothing on screen to explain the count and no way to empty it but the toolbar's own button. (The\n`/widgets` pages were the case that showed it; they no longer exist.)"},{heading:`pitfalls`,content:"`Article` declares `$selected: boolean`, non-optional, and nothing initialises it — a record from the\nserver has `undefined` there while the type promises otherwise. Mint sets it in the toggle handler and\noverwrites it from the store on every change, but nothing reads it: no template, no library, no other\ncomponent."},{heading:`pitfalls`,content:"The real state is `multiSelection` in the store. If you write your own card, drive it from there and\nignore the field, whatever its type suggests."},{heading:`whats-next`,content:`The card the checkbox lives on, and how to change or replace it.`},{heading:`whats-next`,content:`Where the pages that select-all walks over come from.`},{heading:`whats-next`,content:`The tutorial's walkthrough. Older than this page, and its checkbox markup in particular has
since been reworked for accessibility — prefer what is described here.`}],headings:[{id:`how-it-works`,content:`How it works`},{id:`what-you-can-do-with-a-selection`,content:`What you can do with a selection`},{id:`keyboard-and-screen-readers`,content:`Keyboard and screen readers`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#what-you-can-do-with-a-selection`,title:(0,n.jsx)(n.Fragment,{children:`What you can do with a selection`})},{depth:2,url:`#keyboard-and-screen-readers`,title:(0,n.jsx)(n.Fragment,{children:`Keyboard and screen readers`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,em:`em`,h2:`h2`,p:`p`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,Mermaid:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`Mermaid`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.p,{children:`Every result card carries a checkbox, the options bar has a tri-state select-all, and a floating
toolbar appears with three actions. It is a shipped feature — and almost none of it is written in
this repository, which is the first thing to know when you go looking for it.`}),`
`,(0,n.jsxs)(a,{title:`Two selections, and they never touch`,children:[(0,n.jsxs)(t.p,{children:[`Mint has `,(0,n.jsx)(t.strong,{children:`two`}),` independent selections, in the same store and otherwise unrelated.`]}),(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.strong,{children:`current article`}),` is what the preview shows: one document, written by
`,(0,n.jsx)(t.code,{children:`SelectionService.setCurrentArticle`}),`, and reflected in the URL as `,(0,n.jsx)(t.code,{children:`?id=`}),`.`]}),(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.strong,{children:`multi-selection`}),` is a list of documents, written straight to `,(0,n.jsx)(t.code,{children:`SelectionStore`}),` by
`,(0,n.jsx)(t.code,{children:`addArticleToMultiSelection`}),` / `,(0,n.jsx)(t.code,{children:`removeArticleFromMultiSelection`}),`, and it leaves `,(0,n.jsx)(t.strong,{children:`no trace in the
URL at all`}),`.`]}),(0,n.jsxs)(t.p,{children:[`Neither clears the other: `,(0,n.jsx)(t.code,{children:`clear()`}),` resets only the preview's keys, `,(0,n.jsx)(t.code,{children:`clearMultiSelection()`}),` only the
list. So opening a preview never deselects anything, and clearing the selection never closes the
preview. Almost everything surprising about this feature follows from that one fact.`]})]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(c,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 563.9784999999998 480.5" width="563.9784999999998" height="480.5" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="164.02224999999993,44.900000000000006 164.02224999999993,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="164.02224999999993,129.8 164.02224999999993,153.8 267.5397499999999,153.8 267.5397499999999,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="371.05724999999995,129.8 371.05724999999995,153.8 267.5397499999999,153.8 267.5397499999999,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="E" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="267.5397499999999,214.70000000000002 267.5397499999999,262.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="E" data-to="F" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="267.5397499999999,299.6 267.5397499999999,323.6 139.01349999999996,323.6 139.01349999999996,347.6" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="F" data-to="G" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="139.01349999999996,384.5 139.01349999999996,432.5" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="E" data-to="H" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="267.5397499999999,299.6 267.5397499999999,323.6 396.0659999999999,323.6 396.0659999999999,347.6" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="node" data-id="A" data-label="checkbox on the card" data-shape="rectangle">
  <rect x="79.69174999999991" y="8" width="168.661" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="164.02224999999993" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">checkbox on the card</text>
</g>
<g class="node" data-id="B" data-label="onMultiSelectToggle" data-shape="rectangle">
  <rect x="82.65574999999991" y="92.9" width="162.733" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="164.02224999999993" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">onMultiSelectToggle</text>
</g>
<g class="node" data-id="C" data-label="SelectionStore.addArticleToMultiSelection / remove" data-shape="rectangle">
  <rect x="95.40075000000003" y="177.8" width="344.2779999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="267.5397499999999" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">SelectionStore.addArticleToMultiSelection / remove</text>
</g>
<g class="node" data-id="D" data-label="select-all in the options bar" data-shape="rectangle">
  <rect x="273.38874999999996" y="92.9" width="195.337" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="371.05724999999995" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">select-all in the options bar</text>
</g>
<g class="node" data-id="E" data-label="multiSelection, a list of articles" data-shape="rectangle">
  <rect x="161.34974999999994" y="262.70000000000005" width="212.37999999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="267.5397499999999" y="281.15000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">multiSelection, a list of articles</text>
</g>
<g class="node" data-id="F" data-label="multiSelectCount" data-shape="rectangle">
  <rect x="69.87349999999995" y="347.6" width="138.28" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="139.01349999999996" y="366.05" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">multiSelectCount</text>
</g>
<g class="node" data-id="G" data-label="MultiSelectionToolbar, in the app shell" data-shape="rectangle">
  <rect x="8" y="432.5" width="262.02699999999993" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="139.01349999999996" y="450.95" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">MultiSelectionToolbar, in the app shell</text>
</g>
<g class="node" data-id="H" data-label="the card's own checkbox state, through an effect" data-shape="rectangle">
  <rect x="236.15349999999995" y="347.6" width="319.8249999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="396.0659999999999" y="366.05" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">the card&#39;s own checkbox state, through an effect</text>
</g>
</svg>`,chart:`flowchart TD
  A["checkbox on the card"] --> B["onMultiSelectToggle"]
  B --> C["SelectionStore.addArticleToMultiSelection / remove"]
  D["select-all in the options bar"] --> C
  C --> E["multiSelection, a list of articles"]
  E --> F["multiSelectCount"]
  F --> G["MultiSelectionToolbar, in the app shell"]
  E --> H["the card's own checkbox state, through an effect"]`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`The toolbar is not part of the search page.`}),` It sits in `,(0,n.jsx)(t.code,{children:`src/app/app.component.html`}),`, outside the
router outlet, and it is `,(0,n.jsx)(t.em,{children:`always`}),` in the DOM. What makes it appear is two host classes driven by
`,(0,n.jsx)(t.code,{children:`count() > 0`}),` — an opacity and a translate. That is why it can follow you off the page that made the
selection.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Mint writes the checkbox and the select-all, and nothing else.`}),` The toolbar, the dialogs and the
three actions all come from `,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular`}),`. And the store is driven `,(0,n.jsx)(t.strong,{children:`directly`}),`:
`,(0,n.jsx)(t.code,{children:`SelectionService`}),` is a façade over the `,(0,n.jsx)(t.em,{children:`single`}),` selection only, so it has no part in this.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsxs)(t.strong,{children:[`The list holds whole `,(0,n.jsx)(t.code,{children:`Article`}),` objects`]}),`, compared by `,(0,n.jsx)(t.code,{children:`id`}),` on add and remove. The card's checkbox is
kept in step by an effect reading the store, so the store is the source of truth rather than the
input.`]}),`
`,(0,n.jsx)(t.h2,{id:`what-you-can-do-with-a-selection`,children:`What you can do with a selection`}),`
`,(0,n.jsx)(u,{type:{Clear:{type:`the count button`,description:`Clicking the count itself empties the selection.`},"Add to a collection":{type:`dialog`,description:`Writes the ids into a collection through user settings — there is no dedicated endpoint. Adding keeps the selection; removing is the one action that clears it.`},Export:{type:`POST api/v1/query.export`,description:`Exports the selected documents rather than the result set — the request type switches to Selection when a selection exists. The selection is left in place afterwards.`}}}),`
`,(0,n.jsxs)(t.p,{children:[`There is deliberately `,(0,n.jsx)(t.strong,{children:`no bulk bookmark and no bulk labelling`}),`: the bookmark button and the labels
dialog are per-card, reached from a card's own menu.`]}),`
`,(0,n.jsx)(t.h2,{id:`keyboard-and-screen-readers`,children:`Keyboard and screen readers`}),`
`,(0,n.jsxs)(t.p,{children:[`The results are an ARIA grid with a roving tabindex, so the sequence to select without a mouse is
`,(0,n.jsxs)(t.strong,{children:[`arrow to the row, `,(0,n.jsx)(t.code,{children:`Tab`}),` once, `,(0,n.jsx)(t.code,{children:`Space`})]}),` — the checkbox is the first control in the card, and the
card's controls share the cell's tab index. There is no dedicated selection key; `,(0,n.jsx)(t.code,{children:`Enter`}),` on a row
opens the preview instead.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`aria-selected`}),` is deliberately absent: it is valid on a handful of roles, none of which the card
uses. The preview's state rides on `,(0,n.jsx)(t.code,{children:`aria-current`}),` on the title link, and the multi-selection's state
is exposed only through each checkbox's native `,(0,n.jsx)(t.code,{children:`checked`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`Tabbing to the end of a page lands on invisible buttons`,children:[(0,n.jsxs)(t.p,{children:[`The toolbar is hidden with `,(0,n.jsx)(t.code,{children:`opacity-0`}),` and a translate, and with nothing else — no `,(0,n.jsx)(t.code,{children:`hidden`}),`, no
`,(0,n.jsx)(t.code,{children:`inert`}),`, no `,(0,n.jsx)(t.code,{children:`pointer-events-none`}),`. It is therefore in the tab order and in the accessibility tree at
all times, on every page, whether or not anything is selected.`]}),(0,n.jsx)(t.p,{children:`The symptom for a sighted keyboard user is three or four unreachable stops at the end of the page. For
a screen-reader user it is worse: a whole toolbar announced, reading "0 items selected", that is not on
screen.`})]}),(0,n.jsxs)(r,{title:`Select-all exported 20 documents out of 5 000`,children:[(0,n.jsxs)(t.p,{children:[`"Select all" means `,(0,n.jsx)(t.strong,{children:`every result loaded so far`}),`, not the result set. It iterates the pages the
infinite query has fetched, so with 20 results on screen it selects 20 while the header still says
5 000.`]}),(0,n.jsxs)(t.p,{children:[`The visible tell is the checkbox flipping from "all" to "mixed" on its own as you keep scrolling —
nobody touched it, the denominator grew. The label says `,(0,n.jsx)(t.code,{children:`Select current results`}),` rather than
`,(0,n.jsx)(t.code,{children:`Select all`}),` for exactly this reason.`]})]}),(0,n.jsxs)(r,{title:`After exporting, the same documents are still selected`,children:[(0,n.jsxs)(t.p,{children:[`Only one action clears the selection, and it is the one nobody expects: `,(0,n.jsx)(t.strong,{children:`removing`}),` documents from a
collection. Exporting keeps it, and so does adding to a collection.`]}),(0,n.jsx)(t.p,{children:`Two consequences. A second click on Export downloads the same file again — which reads as a
double-click bug rather than as a second deliberate export. And the selection then follows the user
into their next search, where the toolbar still shows a count for documents no longer on screen.`})]}),(0,n.jsxs)(r,{title:`The toolbar says 2 items selected and there is no checkbox anywhere`,children:[(0,n.jsxs)(t.p,{children:[`The toolbar is global. But the only thing that clears a selection on navigation is the `,(0,n.jsx)(t.strong,{children:`search
layout's`}),` teardown — and that layout wraps `,(0,n.jsx)(t.code,{children:`/search`}),` alone.`]}),(0,n.jsxs)(t.p,{children:[`So a selection made on any page that renders result cards, other than `,(0,n.jsx)(t.code,{children:`/search`}),`, would survive to the home
page, with nothing on screen to explain the count and no way to empty it but the toolbar's own button. (The
`,(0,n.jsx)(t.code,{children:`/widgets`}),` pages were the case that showed it; they no longer exist.)`]})]}),(0,n.jsxs)(r,{title:"Replacing the card: `article.$selected` is not the state",children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Article`}),` declares `,(0,n.jsx)(t.code,{children:`$selected: boolean`}),`, non-optional, and nothing initialises it — a record from the
server has `,(0,n.jsx)(t.code,{children:`undefined`}),` there while the type promises otherwise. Mint sets it in the toggle handler and
overwrites it from the store on every change, but nothing reads it: no template, no library, no other
component.`]}),(0,n.jsxs)(t.p,{children:[`The real state is `,(0,n.jsx)(t.code,{children:`multiSelection`}),` in the store. If you write your own card, drive it from there and
ignore the field, whatever its type suggests.`]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Result cards`,href:`/mint/search/result-cards`,children:(0,n.jsx)(t.p,{children:`The card the checkbox lives on, and how to change or replace it.`})}),(0,n.jsx)(o,{title:`Query and results`,href:`/mint/search/query-and-results`,children:(0,n.jsx)(t.p,{children:`Where the pages that select-all walks over come from.`})}),(0,n.jsx)(o,{title:`Setting it up, step by step`,href:`/mint/tutorial/setup-multi-selection`,children:(0,n.jsx)(t.p,{children:`The tutorial's walkthrough. Older than this page, and its checkbox markup in particular has
since been reworked for accessibility — prefer what is described here.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};