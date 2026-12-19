# Result cards (/mint/search/result-cards)



A result is rendered by a component chosen per record, from a table of two entries. Changing what a
result looks like means editing a template, or adding a row to that table — and *not* the injection
token that appears to exist for it.

## How it works [#how-it-works]

```mermaid
flowchart TD
  A["row-grid, one cell per result"] --> B["ngComponentOutlet"]
  B --> C["getArticleType(article.docformat)"]
  C --> D["documentTypeMap, in src/registry"]
  D --> E["pptx, ppt, powerpoint -> SlideCard"]
  D --> F["everything else -> RecordCard"]
```

The dispatch is a plain function call from the template — `search-all.html` asks
`getArticleType(article?.docformat)` and hands the answer to `NgComponentOutlet`. There is no
service and no token on that path: the page imports the function directly.

The table lives in `src/registry/document-type-registry.ts` and has exactly two rows today: one for
PowerPoint, one default. So in practice nearly every result is a `RecordCard` — not because the
dispatch is inert, but because the table is short.

<Callout type="warn" title="The injection token is a decoy">
  `app.config.ts` provides `COMPONENTS_FOR_DOCUMENT_TYPE` with that same function, and it changes
  nothing. Its only consumer in the library is `DrawerPreviewComponent&#x60;, whose own JSDoc reads
  &#x2A;"@deprecated we do not use it anymore"*, and which Mint never renders. Deleting the provider would
  have no effect.

  The registry's `previewComponent` column is in the same position: nothing reads it, because the
  preview is fixed markup rather than a resolved component. So is `getComponentsForArticle`, exported
  and imported by nobody, and with it the `DOCUMENT_TYPE_RECORD_KEY` constant — the two live call sites
  hardcode `.docformat`, which makes the "configurable record key" not configurable.
</Callout>

## The rule that explains the markup [#the-rule-that-explains-the-markup]

**A card is not a focus stop. The grid cell is.**

The list is an ARIA grid — `role="grid" / "row" / "gridcell"` with a roving tabindex, from
`@angular/aria/grid` through Mint's own `row-grid` component. Focus parks on the *cell*, and every
control inside the card carries `[attr.tabindex]="controlTabIndex()"`, which is `0` only for the
active cell.

That single rule accounts for most of what looks odd in `record-card.html`, and it is what a
customisation breaks first: add a focusable control without that binding and it becomes a tab stop in
*every* card, so `Tab` walks through controls belonging to rows the user is not on.

Two consequences worth knowing:

* `Enter` is handled on the cell, not the card — the card's own handlers sit *below* the focused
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

`src/components/cards/record/record-card.html`, and `slide/slide-card.html` beside it — a
near-duplicate rather than a shared partial, so a change usually has to be made twice.

Keep the root a bare `<div>`: a `role`, or an `<article>` or `<section>` with an implicit one, breaks
the grid row's content model. And the selected-state background is `has-[a[aria-current]]` on that
root, so removing `aria-current` from the title link removes the highlight with it.

### Add a document type [#add-a-document-type]

One row in `documentTypeMap`:

```ts title="src/registry/document-type-registry.ts" partial
{ documentTypes: ["xlsx", "xls", "excel"], articleComponent: SpreadsheetCard, previewComponent: PreviewComponent }
```

Three rules the file enforces quietly. The lookup lowercases the **incoming** value only, so an entry
written `"XLSX"` can never match. `find` takes the first match, so longer, more specific types belong
before shorter ones. And the `"default"` entry is asserted non-null — remove it and the lookup returns
`undefined` at runtime.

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

`Shift+T` folds and unfolds the extract of the focused result. The page registers the key and then
dispatches a DOM `CustomEvent` at the card, which listens for it on its host. That looks indirect, and
each part of it is load-bearing.

The page has **no component reference** — `NgComponentOutlet` created the cards, so all the page holds
is DOM nodes, and the focus may be inside a card or on the cell above it. A DOM event is the only
handle that works from both.

Registration has to be **singular**. The cards used to listen for the key themselves, and the shortcut
service stacks registrations per combination: twenty cards meant twenty entries in the shortcuts
dialog and exactly one working card.

And the card reads the combination **back from the service** rather than hardcoding it, so it
advertises `aria-keyshortcuts` only where the host page actually registered the key — the same card on a
page that registers no such key correctly claims nothing.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Clicking a PowerPoint result does nothing; the eye button works">
    `SlideCard` extends `RecordCard`, and **host directives are not inherited**. `SelectArticleDirective`
    is declared on `RecordCard` only, so on a slide card the click-to-open behaviour is simply absent —
    along with any effect of the `strategy` input the page passes it.

    The eye button still works because it falls back to selecting the article directly. The same
    inheritance gap is why `SlideCard` redeclares the whole host block for the extract shortcut instead of
    relying on its parent's.
  </Accordion>

  <Accordion title="A label edited from the card menu reverts on the next render">
    The menu writes a **copy** of the article back into a `model()` that the outlet feeds one-way. The
    record inside the list is untouched, so the new label shows until the list re-renders — the next page,
    a refetch, a re-sort — and then reverts.
  </Accordion>

  <Accordion title="The label chips filter on click but cannot be reached by keyboard">
    Custom metadata renders its values as tags with a click handler and no role or tab index. The
    docformat tag beside them was fixed by wrapping it in a real `<button>`; the metadata chips were not,
    so they are mouse-only.

    Missing-term links have the opposite defect — they *are* focusable, and receive no tab index, so `Tab`
    walks into links belonging to cards that are not focused.
  </Accordion>

  <Accordion title="A bookmark shows as a bare id with a delete button">
    The bookmarks list gates the card on the record having a `docformat`. A legitimate bookmark whose
    record lacks that one column therefore lands in the "document is gone from the index" branch, which is
    a different statement entirely.

    Worth knowing more generally: `Article` declares `docformat`, `url1`, `authors` and `modified` as
    required, and the cards guard every one of them. Something in the pipeline delivers records without
    them, so treat the type as optimistic.
  </Accordion>

  <Accordion title="`showBookmark` never becomes true on a slide card">
    `RecordCard` declares it, initialises it to `false`, and nothing in this repository ever sets it. Its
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
