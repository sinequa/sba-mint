import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Result cards`,description:`How a search result is rendered, which file decides that, and the one rule that explains most of a card's markup.`,icon:`LayoutList`},i=`

A result is rendered by a component chosen per record, from a table of two entries. Changing what a
result looks like means editing a template, or adding a row to that table — and *not* the injection
token that appears to exist for it.

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 502.1049999999999 395.6&#x22; width=&#x22;502.1049999999999&#x22; height=&#x22;395.6&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;254.20174999999995,44.900000000000006 254.20174999999995,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;254.20174999999995,129.8 254.20174999999998,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;254.20174999999998,214.70000000000002 254.20174999999998,262.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D&#x22; data-to=&#x22;E&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;254.20174999999995,299.6 254.20174999999995,323.6 125.67549999999997,323.6 125.67549999999997,347.6&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D&#x22; data-to=&#x22;F&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;254.20174999999995,299.6 254.20174999999995,323.6 382.7279999999999,323.6 382.7279999999999,347.6&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;row-grid, one cell per result&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;153.56924999999995&#x22; y=&#x22;8&#x22; width=&#x22;201.265&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;254.20174999999995&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>row-grid, one cell per result</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;ngComponentOutlet&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;176.91074999999995&#x22; y=&#x22;92.9&#x22; width=&#x22;154.582&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;254.20174999999995&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>ngComponentOutlet</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;getArticleType(article.docformat)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;136.89675&#x22; y=&#x22;177.8&#x22; width=&#x22;234.60999999999993&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;254.20174999999995&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>getArticleType(article.docformat)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;documentTypeMap, in src/registry&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;131.70974999999999&#x22; y=&#x22;262.70000000000005&#x22; width=&#x22;244.98399999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;254.20174999999995&#x22; y=&#x22;281.15000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>documentTypeMap, in src/registry</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;pptx, ppt, powerpoint -&gt; SlideCard&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;347.6&#x22; width=&#x22;235.35099999999994&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;125.67549999999997&#x22; y=&#x22;366.05&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>pptx, ppt, powerpoint -&gt; SlideCard</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;F&#x22; data-label=&#x22;everything else -&gt; RecordCard&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;271.3509999999999&#x22; y=&#x22;347.6&#x22; width=&#x22;222.754&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;382.7279999999999&#x22; y=&#x22;366.05&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>everything else -&gt; RecordCard</text>
</g>
</svg>"
  chart="flowchart TD
  A[&#x22;row-grid, one cell per result&#x22;] --> B[&#x22;ngComponentOutlet&#x22;]
  B --> C[&#x22;getArticleType(article.docformat)&#x22;]
  C --> D[&#x22;documentTypeMap, in src/registry&#x22;]
  D --> E[&#x22;pptx, ppt, powerpoint -> SlideCard&#x22;]
  D --> F[&#x22;everything else -> RecordCard&#x22;]"
/>

The dispatch is a plain function call from the template — \`search-all.html\` asks
\`getArticleType(article?.docformat)\` and hands the answer to \`NgComponentOutlet\`. There is no
service and no token on that path: the page imports the function directly.

The table lives in \`src/registry/document-type-registry.ts\` and has exactly two rows today: one for
PowerPoint, one default. So in practice nearly every result is a \`RecordCard\` — not because the
dispatch is inert, but because the table is short.

<Callout type="warn" title="The injection token is a decoy">
  \`app.config.ts\` provides \`COMPONENTS_FOR_DOCUMENT_TYPE\` with that same function, and it changes
  nothing. Its only consumer in the library is \`DrawerPreviewComponent&#x60;, whose own JSDoc reads
  &#x2A;"@deprecated we do not use it anymore"*, and which Mint never renders. Deleting the provider would
  have no effect.

  The registry's \`previewComponent\` column is in the same position: nothing reads it, because the
  preview is fixed markup rather than a resolved component. So is \`getComponentsForArticle\`, exported
  and imported by nobody, and with it the \`DOCUMENT_TYPE_RECORD_KEY\` constant — the two live call sites
  hardcode \`.docformat\`, which makes the "configurable record key" not configurable.
</Callout>

## The rule that explains the markup [#the-rule-that-explains-the-markup]

**A card is not a focus stop. The grid cell is.**

The list is an ARIA grid — \`role="grid" / "row" / "gridcell"\` with a roving tabindex, from
\`@angular/aria/grid\` through Mint's own \`row-grid\` component. Focus parks on the *cell*, and every
control inside the card carries \`[attr.tabindex]="controlTabIndex()"\`, which is \`0\` only for the
active cell.

That single rule accounts for most of what looks odd in \`record-card.html\`, and it is what a
customisation breaks first: add a focusable control without that binding and it becomes a tab stop in
*every* card, so \`Tab\` walks through controls belonging to rows the user is not on.

Two consequences worth knowing:

* \`Enter\` is handled on the cell, not the card — the card's own handlers sit *below* the focused
  element, so nothing would reach them.
* The list grows on **focus** movement as well as scroll, because an infinite-scroll sentinel never
  fires for someone navigating by keyboard.

## What a card shows [#what-a-card-shows]

A checkbox for multi-selection over the source icon, the title as a link carrying the server's
highlight markup, a bookmark button and a preview button revealed on hover *or* focus-within, an
overflow menu, a docformat tag that filters the search, author and date, the extract, custom
metadata — labels by default — and any missing query terms.

The extract prefers the highest-scoring matching passage and falls back to the relevant extracts.
Entity highlighting is not here: it belongs to the preview.

## Changing the rendering [#changing-the-rendering]

### Edit the template [#edit-the-template]

\`src/components/cards/record/record-card.html\`, and \`slide/slide-card.html\` beside it — a
near-duplicate rather than a shared partial, so a change usually has to be made twice.

Keep the root a bare \`<div>\`: a \`role\`, or an \`<article>\` or \`<section>\` with an implicit one, breaks
the grid row's content model. And the selected-state background is \`has-[a[aria-current]]\` on that
root, so removing \`aria-current\` from the title link removes the highlight with it.

### Add a document type [#add-a-document-type]

One row in \`documentTypeMap\`:

\`\`\`ts title="src/registry/document-type-registry.ts" partial
{ documentTypes: ["xlsx", "xls", "excel"], articleComponent: SpreadsheetCard, previewComponent: PreviewComponent }
\`\`\`

Three rules the file enforces quietly. The lookup lowercases the **incoming** value only, so an entry
written \`"XLSX"\` can never match. \`find\` takes the first match, so longer, more specific types belong
before shorter ones. And the \`"default"\` entry is asserted non-null — remove it and the lookup returns
\`undefined\` at runtime.

### Replace the card [#replace-the-card]

A new component plus that row. The contract it has to honour:

<TypeTable
  type="{
  &#x22;input article&#x22;: {
    type: &#x22;model<Article>&#x22;,
    description:
      &#x22;The name matters — the outlet passes { article, strategy, allowAI }. It is a model() rather than an input(), though nothing upstream reads the write-back.&#x22;
  },
  hostDirectives: {
    type: &#x22;SelectArticleDirective&#x22;,
    description:
      &#x22;Needed for a click on the card body to open the preview. Host directives are NOT inherited, so subclassing RecordCard does not get you this — see the pitfalls.&#x22;
  },
  &#x22;inject(GridCell)&#x22;: {
    type: &#x22;optional&#x22;,
    description: &#x22;How the card learns whether its cell is the active one, and therefore what tab index its controls take.&#x22;
  },
  &#x22;first selector&#x22;: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Must be listed in RECORD_CARD_SELECTOR, or the extract-fold shortcut cannot find the card. NgComponentOutlet names the host element after the component's first selector.&#x22;
  }
}"
/>

## The extract shortcut, and why it is an event [#the-extract-shortcut-and-why-it-is-an-event]

\`Shift+T\` folds and unfolds the extract of the focused result. The page registers the key and then
dispatches a DOM \`CustomEvent\` at the card, which listens for it on its host. That looks indirect, and
each part of it is load-bearing.

The page has **no component reference** — \`NgComponentOutlet\` created the cards, so all the page holds
is DOM nodes, and the focus may be inside a card or on the cell above it. A DOM event is the only
handle that works from both.

Registration has to be **singular**. The cards used to listen for the key themselves, and the shortcut
service stacks registrations per combination: twenty cards meant twenty entries in the shortcuts
dialog and exactly one working card.

And the card reads the combination **back from the service** rather than hardcoding it, so it
advertises \`aria-keyshortcuts\` only where the host page actually registered the key — the same card on a
page that registers no such key correctly claims nothing.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Clicking a PowerPoint result does nothing; the eye button works">
    \`SlideCard\` extends \`RecordCard\`, and **host directives are not inherited**. \`SelectArticleDirective\`
    is declared on \`RecordCard\` only, so on a slide card the click-to-open behaviour is simply absent —
    along with any effect of the \`strategy\` input the page passes it.

    The eye button still works because it falls back to selecting the article directly. The same
    inheritance gap is why \`SlideCard\` redeclares the whole host block for the extract shortcut instead of
    relying on its parent's.
  </Accordion>

  <Accordion title="A label edited from the card menu reverts on the next render">
    The menu writes a **copy** of the article back into a \`model()\` that the outlet feeds one-way. The
    record inside the list is untouched, so the new label shows until the list re-renders — the next page,
    a refetch, a re-sort — and then reverts.
  </Accordion>

  <Accordion title="The label chips filter on click but cannot be reached by keyboard">
    Custom metadata renders its values as tags with a click handler and no role or tab index. The
    docformat tag beside them was fixed by wrapping it in a real \`<button>\`; the metadata chips were not,
    so they are mouse-only.

    Missing-term links have the opposite defect — they *are* focusable, and receive no tab index, so \`Tab\`
    walks into links belonging to cards that are not focused.
  </Accordion>

  <Accordion title="A bookmark shows as a bare id with a delete button">
    The bookmarks list gates the card on the record having a \`docformat\`. A legitimate bookmark whose
    record lacks that one column therefore lands in the "document is gone from the index" branch, which is
    a different statement entirely.

    Worth knowing more generally: \`Article\` declares \`docformat\`, \`url1\`, \`authors\` and \`modified\` as
    required, and the cards guard every one of them. Something in the pipeline delivers records without
    them, so treat the type as optimistic.
  </Accordion>

  <Accordion title="\`showBookmark\` never becomes true on a slide card">
    \`RecordCard\` declares it, initialises it to \`false\`, and nothing in this repository ever sets it. Its
    only reader is the slide card's template, so the bookmark button never appears there. The library ships
    a directive whose job is to emit that value; Mint does not use it.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Multi-selection" href="/mint/search/multi-selection">
    The checkbox on the card, and the selection it feeds.
  </Card>

  <Card title="Query and results" href="/mint/search/query-and-results">
    Where the records the cards render come from.
  </Card>

  <Card title="Filters and facets" href="/mint/search/filters-and-facets">
    The other half of the search page's configuration: which columns narrow the results.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`A result is rendered by a component chosen per record, from a table of two entries. Changing what a
result looks like means editing a template, or adding a row to that table — and *not* the injection
token that appears to exist for it.`},{heading:`how-it-works`,content:"The dispatch is a plain function call from the template — `search-all.html` asks\n`getArticleType(article?.docformat)` and hands the answer to `NgComponentOutlet`. There is no\nservice and no token on that path: the page imports the function directly."},{heading:`how-it-works`,content:"The table lives in `src/registry/document-type-registry.ts` and has exactly two rows today: one for\nPowerPoint, one default. So in practice nearly every result is a `RecordCard` — not because the\ndispatch is inert, but because the table is short."},{heading:`how-it-works`,content:'`app.config.ts` provides `COMPONENTS_FOR_DOCUMENT_TYPE` with that same function, and it changes\nnothing. Its only consumer in the library is `DrawerPreviewComponent&#x60;, whose own JSDoc reads\n&#x2A;"@deprecated we do not use it anymore"*, and which Mint never renders. Deleting the provider would\nhave no effect.'},{heading:`how-it-works`,content:'The registry\'s `previewComponent` column is in the same position: nothing reads it, because the\npreview is fixed markup rather than a resolved component. So is `getComponentsForArticle`, exported\nand imported by nobody, and with it the `DOCUMENT_TYPE_RECORD_KEY` constant — the two live call sites\nhardcode `.docformat`, which makes the "configurable record key" not configurable.'},{heading:`the-rule-that-explains-the-markup`,content:`**A card is not a focus stop. The grid cell is.**`},{heading:`the-rule-that-explains-the-markup`,content:'The list is an ARIA grid — `role="grid" / "row" / "gridcell"` with a roving tabindex, from\n`@angular/aria/grid` through Mint\'s own `row-grid` component. Focus parks on the *cell*, and every\ncontrol inside the card carries `[attr.tabindex]="controlTabIndex()"`, which is `0` only for the\nactive cell.'},{heading:`the-rule-that-explains-the-markup`,content:"That single rule accounts for most of what looks odd in `record-card.html`, and it is what a\ncustomisation breaks first: add a focusable control without that binding and it becomes a tab stop in\n*every* card, so `Tab` walks through controls belonging to rows the user is not on."},{heading:`the-rule-that-explains-the-markup`,content:`Two consequences worth knowing:`},{heading:`the-rule-that-explains-the-markup`,content:"`Enter` is handled on the cell, not the card — the card's own handlers sit *below* the focused\nelement, so nothing would reach them."},{heading:`the-rule-that-explains-the-markup`,content:`The list grows on **focus** movement as well as scroll, because an infinite-scroll sentinel never
fires for someone navigating by keyboard.`},{heading:`what-a-card-shows`,content:`A checkbox for multi-selection over the source icon, the title as a link carrying the server's
highlight markup, a bookmark button and a preview button revealed on hover *or* focus-within, an
overflow menu, a docformat tag that filters the search, author and date, the extract, custom
metadata — labels by default — and any missing query terms.`},{heading:`what-a-card-shows`,content:`The extract prefers the highest-scoring matching passage and falls back to the relevant extracts.
Entity highlighting is not here: it belongs to the preview.`},{heading:`edit-the-template`,content:"`src/components/cards/record/record-card.html`, and `slide/slide-card.html` beside it — a\nnear-duplicate rather than a shared partial, so a change usually has to be made twice."},{heading:`edit-the-template`,content:"Keep the root a bare `<div>`: a `role`, or an `<article>` or `<section>` with an implicit one, breaks\nthe grid row's content model. And the selected-state background is `has-[a[aria-current]]` on that\nroot, so removing `aria-current` from the title link removes the highlight with it."},{heading:`add-a-document-type`,content:"One row in `documentTypeMap`:"},{heading:`add-a-document-type`,content:'Three rules the file enforces quietly. The lookup lowercases the **incoming** value only, so an entry\nwritten `"XLSX"` can never match. `find` takes the first match, so longer, more specific types belong\nbefore shorter ones. And the `"default"` entry is asserted non-null — remove it and the lookup returns\n`undefined` at runtime.'},{heading:`replace-the-card`,content:`A new component plus that row. The contract it has to honour:`},{heading:`replace-the-card`,content:`<TypeTable
  type="{
  &#x22;input article&#x22;: {
    type: &#x22;model<Article>&#x22;,
    description:
      &#x22;The name matters — the outlet passes { article, strategy, allowAI }. It is a model() rather than an input(), though nothing upstream reads the write-back.&#x22;
  },
  hostDirectives: {
    type: &#x22;SelectArticleDirective&#x22;,
    description:
      &#x22;Needed for a click on the card body to open the preview. Host directives are NOT inherited, so subclassing RecordCard does not get you this — see the pitfalls.&#x22;
  },
  &#x22;inject(GridCell)&#x22;: {
    type: &#x22;optional&#x22;,
    description: &#x22;How the card learns whether its cell is the active one, and therefore what tab index its controls take.&#x22;
  },
  &#x22;first selector&#x22;: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Must be listed in RECORD_CARD_SELECTOR, or the extract-fold shortcut cannot find the card. NgComponentOutlet names the host element after the component's first selector.&#x22;
  }
}"
/>`},{heading:`the-extract-shortcut-and-why-it-is-an-event`,content:"`Shift+T` folds and unfolds the extract of the focused result. The page registers the key and then\ndispatches a DOM `CustomEvent` at the card, which listens for it on its host. That looks indirect, and\neach part of it is load-bearing."},{heading:`the-extract-shortcut-and-why-it-is-an-event`,content:`The page has **no component reference** — \`NgComponentOutlet\` created the cards, so all the page holds
is DOM nodes, and the focus may be inside a card or on the cell above it. A DOM event is the only
handle that works from both.`},{heading:`the-extract-shortcut-and-why-it-is-an-event`,content:`Registration has to be **singular**. The cards used to listen for the key themselves, and the shortcut
service stacks registrations per combination: twenty cards meant twenty entries in the shortcuts
dialog and exactly one working card.`},{heading:`the-extract-shortcut-and-why-it-is-an-event`,content:`And the card reads the combination **back from the service** rather than hardcoding it, so it
advertises \`aria-keyshortcuts\` only where the host page actually registered the key — the same card on a
page that registers no such key correctly claims nothing.`},{heading:`pitfalls`,content:"`SlideCard` extends `RecordCard`, and **host directives are not inherited**. `SelectArticleDirective`\nis declared on `RecordCard` only, so on a slide card the click-to-open behaviour is simply absent —\nalong with any effect of the `strategy` input the page passes it."},{heading:`pitfalls`,content:`The eye button still works because it falls back to selecting the article directly. The same
inheritance gap is why \`SlideCard\` redeclares the whole host block for the extract shortcut instead of
relying on its parent's.`},{heading:`pitfalls`,content:`The menu writes a **copy** of the article back into a \`model()\` that the outlet feeds one-way. The
record inside the list is untouched, so the new label shows until the list re-renders — the next page,
a refetch, a re-sort — and then reverts.`},{heading:`pitfalls`,content:`Custom metadata renders its values as tags with a click handler and no role or tab index. The
docformat tag beside them was fixed by wrapping it in a real \`<button>\`; the metadata chips were not,
so they are mouse-only.`},{heading:`pitfalls`,content:"Missing-term links have the opposite defect — they *are* focusable, and receive no tab index, so `Tab`\nwalks into links belonging to cards that are not focused."},{heading:`pitfalls`,content:`The bookmarks list gates the card on the record having a \`docformat\`. A legitimate bookmark whose
record lacks that one column therefore lands in the "document is gone from the index" branch, which is
a different statement entirely.`},{heading:`pitfalls`,content:"Worth knowing more generally: `Article` declares `docformat`, `url1`, `authors` and `modified` as\nrequired, and the cards guard every one of them. Something in the pipeline delivers records without\nthem, so treat the type as optimistic."},{heading:`pitfalls`,content:"`RecordCard` declares it, initialises it to `false`, and nothing in this repository ever sets it. Its\nonly reader is the slide card's template, so the bookmark button never appears there. The library ships\na directive whose job is to emit that value; Mint does not use it."},{heading:`whats-next`,content:`The checkbox on the card, and the selection it feeds.`},{heading:`whats-next`,content:`Where the records the cards render come from.`},{heading:`whats-next`,content:`The other half of the search page's configuration: which columns narrow the results.`}],headings:[{id:`how-it-works`,content:`How it works`},{id:`the-rule-that-explains-the-markup`,content:`The rule that explains the markup`},{id:`what-a-card-shows`,content:`What a card shows`},{id:`changing-the-rendering`,content:`Changing the rendering`},{id:`edit-the-template`,content:`Edit the template`},{id:`add-a-document-type`,content:`Add a document type`},{id:`replace-the-card`,content:`Replace the card`},{id:`the-extract-shortcut-and-why-it-is-an-event`,content:`The extract shortcut, and why it is an event`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#the-rule-that-explains-the-markup`,title:(0,n.jsx)(n.Fragment,{children:`The rule that explains the markup`})},{depth:2,url:`#what-a-card-shows`,title:(0,n.jsx)(n.Fragment,{children:`What a card shows`})},{depth:2,url:`#changing-the-rendering`,title:(0,n.jsx)(n.Fragment,{children:`Changing the rendering`})},{depth:3,url:`#edit-the-template`,title:(0,n.jsx)(n.Fragment,{children:`Edit the template`})},{depth:3,url:`#add-a-document-type`,title:(0,n.jsx)(n.Fragment,{children:`Add a document type`})},{depth:3,url:`#replace-the-card`,title:(0,n.jsx)(n.Fragment,{children:`Replace the card`})},{depth:2,url:`#the-extract-shortcut-and-why-it-is-an-event`,title:(0,n.jsx)(n.Fragment,{children:`The extract shortcut, and why it is an event`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,em:`em`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,Mermaid:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`Mermaid`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`A result is rendered by a component chosen per record, from a table of two entries. Changing what a
result looks like means editing a template, or adding a row to that table — and `,(0,n.jsx)(t.em,{children:`not`}),` the injection
token that appears to exist for it.`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(c,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 502.1049999999999 395.6" width="502.1049999999999" height="395.6" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="254.20174999999995,44.900000000000006 254.20174999999995,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="254.20174999999995,129.8 254.20174999999998,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="254.20174999999998,214.70000000000002 254.20174999999998,262.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D" data-to="E" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="254.20174999999995,299.6 254.20174999999995,323.6 125.67549999999997,323.6 125.67549999999997,347.6" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D" data-to="F" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="254.20174999999995,299.6 254.20174999999995,323.6 382.7279999999999,323.6 382.7279999999999,347.6" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="node" data-id="A" data-label="row-grid, one cell per result" data-shape="rectangle">
  <rect x="153.56924999999995" y="8" width="201.265" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="254.20174999999995" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">row-grid, one cell per result</text>
</g>
<g class="node" data-id="B" data-label="ngComponentOutlet" data-shape="rectangle">
  <rect x="176.91074999999995" y="92.9" width="154.582" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="254.20174999999995" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">ngComponentOutlet</text>
</g>
<g class="node" data-id="C" data-label="getArticleType(article.docformat)" data-shape="rectangle">
  <rect x="136.89675" y="177.8" width="234.60999999999993" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="254.20174999999995" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">getArticleType(article.docformat)</text>
</g>
<g class="node" data-id="D" data-label="documentTypeMap, in src/registry" data-shape="rectangle">
  <rect x="131.70974999999999" y="262.70000000000005" width="244.98399999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="254.20174999999995" y="281.15000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">documentTypeMap, in src/registry</text>
</g>
<g class="node" data-id="E" data-label="pptx, ppt, powerpoint -&gt; SlideCard" data-shape="rectangle">
  <rect x="8" y="347.6" width="235.35099999999994" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="125.67549999999997" y="366.05" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">pptx, ppt, powerpoint -&gt; SlideCard</text>
</g>
<g class="node" data-id="F" data-label="everything else -&gt; RecordCard" data-shape="rectangle">
  <rect x="271.3509999999999" y="347.6" width="222.754" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="382.7279999999999" y="366.05" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">everything else -&gt; RecordCard</text>
</g>
</svg>`,chart:`flowchart TD
  A["row-grid, one cell per result"] --> B["ngComponentOutlet"]
  B --> C["getArticleType(article.docformat)"]
  C --> D["documentTypeMap, in src/registry"]
  D --> E["pptx, ppt, powerpoint -> SlideCard"]
  D --> F["everything else -> RecordCard"]`}),`
`,(0,n.jsxs)(t.p,{children:[`The dispatch is a plain function call from the template — `,(0,n.jsx)(t.code,{children:`search-all.html`}),` asks
`,(0,n.jsx)(t.code,{children:`getArticleType(article?.docformat)`}),` and hands the answer to `,(0,n.jsx)(t.code,{children:`NgComponentOutlet`}),`. There is no
service and no token on that path: the page imports the function directly.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The table lives in `,(0,n.jsx)(t.code,{children:`src/registry/document-type-registry.ts`}),` and has exactly two rows today: one for
PowerPoint, one default. So in practice nearly every result is a `,(0,n.jsx)(t.code,{children:`RecordCard`}),` — not because the
dispatch is inert, but because the table is short.`]}),`
`,(0,n.jsxs)(a,{type:`warn`,title:`The injection token is a decoy`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`app.config.ts`}),` provides `,(0,n.jsx)(t.code,{children:`COMPONENTS_FOR_DOCUMENT_TYPE`}),` with that same function, and it changes
nothing. Its only consumer in the library is `,(0,n.jsx)(t.code,{children:`DrawerPreviewComponent`}),`, whose own JSDoc reads
`,(0,n.jsx)(t.em,{children:`"@deprecated we do not use it anymore"`}),`, and which Mint never renders. Deleting the provider would
have no effect.`]}),(0,n.jsxs)(t.p,{children:[`The registry's `,(0,n.jsx)(t.code,{children:`previewComponent`}),` column is in the same position: nothing reads it, because the
preview is fixed markup rather than a resolved component. So is `,(0,n.jsx)(t.code,{children:`getComponentsForArticle`}),`, exported
and imported by nobody, and with it the `,(0,n.jsx)(t.code,{children:`DOCUMENT_TYPE_RECORD_KEY`}),` constant — the two live call sites
hardcode `,(0,n.jsx)(t.code,{children:`.docformat`}),`, which makes the "configurable record key" not configurable.`]})]}),`
`,(0,n.jsx)(t.h2,{id:`the-rule-that-explains-the-markup`,children:`The rule that explains the markup`}),`
`,(0,n.jsx)(t.p,{children:(0,n.jsx)(t.strong,{children:`A card is not a focus stop. The grid cell is.`})}),`
`,(0,n.jsxs)(t.p,{children:[`The list is an ARIA grid — `,(0,n.jsx)(t.code,{children:`role="grid" / "row" / "gridcell"`}),` with a roving tabindex, from
`,(0,n.jsx)(t.code,{children:`@angular/aria/grid`}),` through Mint's own `,(0,n.jsx)(t.code,{children:`row-grid`}),` component. Focus parks on the `,(0,n.jsx)(t.em,{children:`cell`}),`, and every
control inside the card carries `,(0,n.jsx)(t.code,{children:`[attr.tabindex]="controlTabIndex()"`}),`, which is `,(0,n.jsx)(t.code,{children:`0`}),` only for the
active cell.`]}),`
`,(0,n.jsxs)(t.p,{children:[`That single rule accounts for most of what looks odd in `,(0,n.jsx)(t.code,{children:`record-card.html`}),`, and it is what a
customisation breaks first: add a focusable control without that binding and it becomes a tab stop in
`,(0,n.jsx)(t.em,{children:`every`}),` card, so `,(0,n.jsx)(t.code,{children:`Tab`}),` walks through controls belonging to rows the user is not on.`]}),`
`,(0,n.jsx)(t.p,{children:`Two consequences worth knowing:`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.code,{children:`Enter`}),` is handled on the cell, not the card — the card's own handlers sit `,(0,n.jsx)(t.em,{children:`below`}),` the focused
element, so nothing would reach them.`]}),`
`,(0,n.jsxs)(t.li,{children:[`The list grows on `,(0,n.jsx)(t.strong,{children:`focus`}),` movement as well as scroll, because an infinite-scroll sentinel never
fires for someone navigating by keyboard.`]}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`what-a-card-shows`,children:`What a card shows`}),`
`,(0,n.jsxs)(t.p,{children:[`A checkbox for multi-selection over the source icon, the title as a link carrying the server's
highlight markup, a bookmark button and a preview button revealed on hover `,(0,n.jsx)(t.em,{children:`or`}),` focus-within, an
overflow menu, a docformat tag that filters the search, author and date, the extract, custom
metadata — labels by default — and any missing query terms.`]}),`
`,(0,n.jsx)(t.p,{children:`The extract prefers the highest-scoring matching passage and falls back to the relevant extracts.
Entity highlighting is not here: it belongs to the preview.`}),`
`,(0,n.jsx)(t.h2,{id:`changing-the-rendering`,children:`Changing the rendering`}),`
`,(0,n.jsx)(t.h3,{id:`edit-the-template`,children:`Edit the template`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`src/components/cards/record/record-card.html`}),`, and `,(0,n.jsx)(t.code,{children:`slide/slide-card.html`}),` beside it — a
near-duplicate rather than a shared partial, so a change usually has to be made twice.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Keep the root a bare `,(0,n.jsx)(t.code,{children:`<div>`}),`: a `,(0,n.jsx)(t.code,{children:`role`}),`, or an `,(0,n.jsx)(t.code,{children:`<article>`}),` or `,(0,n.jsx)(t.code,{children:`<section>`}),` with an implicit one, breaks
the grid row's content model. And the selected-state background is `,(0,n.jsx)(t.code,{children:`has-[a[aria-current]]`}),` on that
root, so removing `,(0,n.jsx)(t.code,{children:`aria-current`}),` from the title link removes the highlight with it.`]}),`
`,(0,n.jsx)(t.h3,{id:`add-a-document-type`,children:`Add a document type`}),`
`,(0,n.jsxs)(t.p,{children:[`One row in `,(0,n.jsx)(t.code,{children:`documentTypeMap`}),`:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/registry/document-type-registry.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{ `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`documentTypes`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"xlsx"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"xls"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"excel"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`], `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`articleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: SpreadsheetCard, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`previewComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: PreviewComponent }`})]})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Three rules the file enforces quietly. The lookup lowercases the `,(0,n.jsx)(t.strong,{children:`incoming`}),` value only, so an entry
written `,(0,n.jsx)(t.code,{children:`"XLSX"`}),` can never match. `,(0,n.jsx)(t.code,{children:`find`}),` takes the first match, so longer, more specific types belong
before shorter ones. And the `,(0,n.jsx)(t.code,{children:`"default"`}),` entry is asserted non-null — remove it and the lookup returns
`,(0,n.jsx)(t.code,{children:`undefined`}),` at runtime.`]}),`
`,(0,n.jsx)(t.h3,{id:`replace-the-card`,children:`Replace the card`}),`
`,(0,n.jsx)(t.p,{children:`A new component plus that row. The contract it has to honour:`}),`
`,(0,n.jsx)(u,{type:{"input article":{type:`model<Article>`,description:`The name matters — the outlet passes { article, strategy, allowAI }. It is a model() rather than an input(), though nothing upstream reads the write-back.`},hostDirectives:{type:`SelectArticleDirective`,description:`Needed for a click on the card body to open the preview. Host directives are NOT inherited, so subclassing RecordCard does not get you this — see the pitfalls.`},"inject(GridCell)":{type:`optional`,description:`How the card learns whether its cell is the active one, and therefore what tab index its controls take.`},"first selector":{type:`string`,description:`Must be listed in RECORD_CARD_SELECTOR, or the extract-fold shortcut cannot find the card. NgComponentOutlet names the host element after the component's first selector.`}}}),`
`,(0,n.jsx)(t.h2,{id:`the-extract-shortcut-and-why-it-is-an-event`,children:`The extract shortcut, and why it is an event`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Shift+T`}),` folds and unfolds the extract of the focused result. The page registers the key and then
dispatches a DOM `,(0,n.jsx)(t.code,{children:`CustomEvent`}),` at the card, which listens for it on its host. That looks indirect, and
each part of it is load-bearing.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The page has `,(0,n.jsx)(t.strong,{children:`no component reference`}),` — `,(0,n.jsx)(t.code,{children:`NgComponentOutlet`}),` created the cards, so all the page holds
is DOM nodes, and the focus may be inside a card or on the cell above it. A DOM event is the only
handle that works from both.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Registration has to be `,(0,n.jsx)(t.strong,{children:`singular`}),`. The cards used to listen for the key themselves, and the shortcut
service stacks registrations per combination: twenty cards meant twenty entries in the shortcuts
dialog and exactly one working card.`]}),`
`,(0,n.jsxs)(t.p,{children:[`And the card reads the combination `,(0,n.jsx)(t.strong,{children:`back from the service`}),` rather than hardcoding it, so it
advertises `,(0,n.jsx)(t.code,{children:`aria-keyshortcuts`}),` only where the host page actually registered the key — the same card on a
page that registers no such key correctly claims nothing.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`Clicking a PowerPoint result does nothing; the eye button works`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`SlideCard`}),` extends `,(0,n.jsx)(t.code,{children:`RecordCard`}),`, and `,(0,n.jsx)(t.strong,{children:`host directives are not inherited`}),`. `,(0,n.jsx)(t.code,{children:`SelectArticleDirective`}),`
is declared on `,(0,n.jsx)(t.code,{children:`RecordCard`}),` only, so on a slide card the click-to-open behaviour is simply absent —
along with any effect of the `,(0,n.jsx)(t.code,{children:`strategy`}),` input the page passes it.`]}),(0,n.jsxs)(t.p,{children:[`The eye button still works because it falls back to selecting the article directly. The same
inheritance gap is why `,(0,n.jsx)(t.code,{children:`SlideCard`}),` redeclares the whole host block for the extract shortcut instead of
relying on its parent's.`]})]}),(0,n.jsx)(r,{title:`A label edited from the card menu reverts on the next render`,children:(0,n.jsxs)(t.p,{children:[`The menu writes a `,(0,n.jsx)(t.strong,{children:`copy`}),` of the article back into a `,(0,n.jsx)(t.code,{children:`model()`}),` that the outlet feeds one-way. The
record inside the list is untouched, so the new label shows until the list re-renders — the next page,
a refetch, a re-sort — and then reverts.`]})}),(0,n.jsxs)(r,{title:`The label chips filter on click but cannot be reached by keyboard`,children:[(0,n.jsxs)(t.p,{children:[`Custom metadata renders its values as tags with a click handler and no role or tab index. The
docformat tag beside them was fixed by wrapping it in a real `,(0,n.jsx)(t.code,{children:`<button>`}),`; the metadata chips were not,
so they are mouse-only.`]}),(0,n.jsxs)(t.p,{children:[`Missing-term links have the opposite defect — they `,(0,n.jsx)(t.em,{children:`are`}),` focusable, and receive no tab index, so `,(0,n.jsx)(t.code,{children:`Tab`}),`
walks into links belonging to cards that are not focused.`]})]}),(0,n.jsxs)(r,{title:`A bookmark shows as a bare id with a delete button`,children:[(0,n.jsxs)(t.p,{children:[`The bookmarks list gates the card on the record having a `,(0,n.jsx)(t.code,{children:`docformat`}),`. A legitimate bookmark whose
record lacks that one column therefore lands in the "document is gone from the index" branch, which is
a different statement entirely.`]}),(0,n.jsxs)(t.p,{children:[`Worth knowing more generally: `,(0,n.jsx)(t.code,{children:`Article`}),` declares `,(0,n.jsx)(t.code,{children:`docformat`}),`, `,(0,n.jsx)(t.code,{children:`url1`}),`, `,(0,n.jsx)(t.code,{children:`authors`}),` and `,(0,n.jsx)(t.code,{children:`modified`}),` as
required, and the cards guard every one of them. Something in the pipeline delivers records without
them, so treat the type as optimistic.`]})]}),(0,n.jsx)(r,{title:"`showBookmark` never becomes true on a slide card",children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`RecordCard`}),` declares it, initialises it to `,(0,n.jsx)(t.code,{children:`false`}),`, and nothing in this repository ever sets it. Its
only reader is the slide card's template, so the bookmark button never appears there. The library ships
a directive whose job is to emit that value; Mint does not use it.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Multi-selection`,href:`/mint/search/multi-selection`,children:(0,n.jsx)(t.p,{children:`The checkbox on the card, and the selection it feeds.`})}),(0,n.jsx)(o,{title:`Query and results`,href:`/mint/search/query-and-results`,children:(0,n.jsx)(t.p,{children:`Where the records the cards render come from.`})}),(0,n.jsx)(o,{title:`Filters and facets`,href:`/mint/search/filters-and-facets`,children:(0,n.jsx)(t.p,{children:`The other half of the search page's configuration: which columns narrow the results.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};