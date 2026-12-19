# Multi-selection (/mint/search/multi-selection)



Every result card carries a checkbox, the options bar has a tri-state select-all, and a floating
toolbar appears with three actions. It is a shipped feature — and almost none of it is written in
this repository, which is the first thing to know when you go looking for it.

<Callout title="Two selections, and they never touch">
  Mint has **two** independent selections, in the same store and otherwise unrelated.

  The **current article** is what the preview shows: one document, written by
  `SelectionService.setCurrentArticle`, and reflected in the URL as `?id=`.

  The **multi-selection** is a list of documents, written straight to `SelectionStore` by
  `addArticleToMultiSelection` / `removeArticleFromMultiSelection`, and it leaves **no trace in the
  URL at all**.

  Neither clears the other: `clear()` resets only the preview's keys, `clearMultiSelection()` only the
  list. So opening a preview never deselects anything, and clearing the selection never closes the
  preview. Almost everything surprising about this feature follows from that one fact.
</Callout>

## How it works [#how-it-works]

```mermaid
flowchart TD
  A["checkbox on the card"] --> B["onMultiSelectToggle"]
  B --> C["SelectionStore.addArticleToMultiSelection / remove"]
  D["select-all in the options bar"] --> C
  C --> E["multiSelection, a list of articles"]
  E --> F["multiSelectCount"]
  F --> G["MultiSelectionToolbar, in the app shell"]
  E --> H["the card's own checkbox state, through an effect"]
```

**The toolbar is not part of the search page.** It sits in `src/app/app.component.html`, outside the
router outlet, and it is *always* in the DOM. What makes it appear is two host classes driven by
`count() > 0` — an opacity and a translate. That is why it can follow you off the page that made the
selection.

**Mint writes the checkbox and the select-all, and nothing else.** The toolbar, the dialogs and the
three actions all come from `@sinequa/atomic-angular`. And the store is driven **directly**:
`SelectionService` is a façade over the *single* selection only, so it has no part in this.

**The list holds whole `Article` objects**, compared by `id` on add and remove. The card's checkbox is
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
&#x2A;*arrow to the row, `Tab` once, `Space`** — the checkbox is the first control in the card, and the
card's controls share the cell's tab index. There is no dedicated selection key; `Enter` on a row
opens the preview instead.

`aria-selected` is deliberately absent: it is valid on a handful of roles, none of which the card
uses. The preview's state rides on `aria-current` on the title link, and the multi-selection's state
is exposed only through each checkbox's native `checked`.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Tabbing to the end of a page lands on invisible buttons">
    The toolbar is hidden with `opacity-0` and a translate, and with nothing else — no `hidden`, no
    `inert`, no `pointer-events-none`. It is therefore in the tab order and in the accessibility tree at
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
    nobody touched it, the denominator grew. The label says `Select current results` rather than
    `Select all` for exactly this reason.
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
    layout's** teardown — and that layout wraps `/search` alone.

    So a selection made on any page that renders result cards, other than `/search`, would survive to the home
    page, with nothing on screen to explain the count and no way to empty it but the toolbar's own button. (The
    `/widgets` pages were the case that showed it; they no longer exist.)
  </Accordion>

  <Accordion title="Replacing the card: `article.$selected` is not the state">
    `Article` declares `$selected: boolean`, non-optional, and nothing initialises it — a record from the
    server has `undefined` there while the type promises otherwise. Mint sets it in the toggle handler and
    overwrites it from the store on every change, but nothing reads it: no template, no library, no other
    component.

    The real state is `multiSelection` in the store. If you write your own card, drive it from there and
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
