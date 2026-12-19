# injectTextSearch (/atomic-angular/preview/inject-text-search)



`injectTextSearch` finds every occurrence of a query in the text under a root, paints them with the
[CSS Custom Highlight API](https://developer.mozilla.org/docs/Web/API/CSS_Custom_Highlight_API) and moves between them.
The text is never touched: the matches are ranges the browser draws. [`<find-bar>`](/atomic-angular/preview/find-bar) is its ready-made
face.

## Minimal example [#minimal-example]

<CodeSample id="inject-text-search-basic" title="Search the text of an element">
  <Lang value="angular">
    ```ts title="my-document.component.ts"
    import { Component, computed, ElementRef, signal, viewChild } from "@angular/core";
    import { injectTextSearch } from "@sinequa/atomic-angular";

    @Component({
      selector: "my-document",
      template: `
        <input [value]="query()" (input)="query.set($any($event.target).value)" />
        <span>{{ search.activeIndex() + 1 }} / {{ search.matches() }}</span>
        <button (click)="search.previous()">Previous</button>
        <button (click)="search.next()">Next</button>
        <article #text>Some text to search.</article>
      `,
    })
    export class MyDocumentComponent {
      private readonly text = viewChild.required<ElementRef<HTMLElement>>("text");

      readonly query = signal("");
      readonly search = injectTextSearch({
        root: computed(() => this.text().nativeElement),
        query: this.query,
      });
    }
    ```
  </Lang>
</CodeSample>

It must be called from an injection context (a field initializer of a component).

## How it works [#how-it-works]

```mermaid
flowchart TD
  A[query, case, diacritics or root change] --> B[pending = true, wait for the debounce]
  B --> C[matcher finds the ranges, up to maxMatches]
  C --> D{Any match?}
  D -->|no| E[activeIndex = -1, searched = true]
  D -->|yes| F[keep the match in focus, or the first one at or after it]
  F --> G[beforeReveal, scroll to the range, paint, afterReveal]
```

* An emptied query clears at once; typing waits for `debounce` ms.
* A new `root` is searched again, and whatever was painted on the old one is taken back.
* While the query is refined letter after letter, the first match at or after the one in focus stays in focus, so the
  reader is not thrown back to the top.
* Without the Highlight API (older browsers), the matches are still counted and scrolled to (`highlighting` is `false`).
* The default style is added to the document that holds the text (an iframe's own). The match in focus is underlined as
  well as coloured. Give `highlightName` and `defaultStyle: false` to style `::highlight(<name>)` and
  `::highlight(<name>-active)` yourself.

## Recipes [#recipes]

### A converted document [#a-converted-document]

Converted documents often hold one element per word and `content-visibility: auto` on their lines.

<CodeSample id="inject-text-search-converted" title="Cross-node matching, content-visibility lift and a frame around the match">
  <Lang value="angular">
    ```ts title="my-converted-document.component.ts"
    import { signal } from "@angular/core";
    import { createContentVisibilityLift, createCrossNodeMatcher, createMatchOverlay, injectTextSearch } from "@sinequa/atomic-angular";

    export class MyConvertedDocument {
      // The body of the frame that shows the document, once it has loaded (see the frame recipe of find-bar)
      private readonly body = signal<Node | null>(null);
      private readonly skips = createContentVisibilityLift();
      private readonly overlay = createMatchOverlay({ layerId: "my-find-layer" });

      readonly query = signal("");
      readonly search = injectTextSearch({
        root: this.body,
        query: this.query,
        matcher: createCrossNodeMatcher(),
        beforeReveal: (range, root) => this.skips.lift(range, root),
        afterReveal: (range, root) => this.overlay.render(range, root),
        onCleared: () => {
          this.skips.restore();
          this.overlay.clear();
        },
      });
    }
    ```
  </Lang>
</CodeSample>

`createCrossNodeMatcher()` indexes the text of a root on the first search and keeps it: create a new matcher when the
document changes. `createMatchOverlay` appends a layer to the `body` of the document that holds the text, positioned
`absolute`: the `body` must be a positioned element, and the document must be the one that scrolls (a frame). The text of a scrolling `div` in the host page would scroll under a frame that stays put.

## Options [#options]

<TypeTable
  type="{
  root: { type: &#x22;Signal<Node | null>&#x22;, description: &#x22;The node whose text is searched. null when there is nothing to search.&#x22; },
  query: { type: &#x22;Signal<string>&#x22;, description: &#x22;What is looked for.&#x22; },
  caseSensitive: { type: &#x22;Signal<boolean>&#x22;, default: &#x22;false&#x22;, description: &#x22;Whether the case counts.&#x22; },
  diacriticSensitive: { type: &#x22;Signal<boolean>&#x22;, default: &#x22;false&#x22;, description: &#x22;Whether diacritics count (\&#x22;ecole\&#x22; finds \&#x22;école\&#x22; otherwise).&#x22; },
  debounce: { type: &#x22;number&#x22;, default: &#x22;200&#x22;, description: &#x22;How long the query must stay unchanged before the text is searched, in ms.&#x22; },
  maxMatches: { type: &#x22;number&#x22;, default: &#x22;5000&#x22;, description: &#x22;Past this many matches the search stops and capped is true.&#x22; },
  matcher: { type: &#x22;TextMatcher&#x22;, default: &#x22;matchTextRanges&#x22;, description: &#x22;How the text is searched. The default never matches across a block.&#x22; },
  highlightName: { type: &#x22;string&#x22;, default: '&#x22;text-search&#x22;', description: &#x22;Paints ::highlight(name) and ::highlight(name-active).&#x22; },
  defaultStyle: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Adds a default style for the highlights to the document that holds the text.&#x22; },
  beforeReveal: { type: &#x22;(range: Range, root: Node, index: number) => void&#x22;, description: &#x22;Called with the match about to be scrolled to.&#x22; },
  afterReveal: { type: &#x22;(range: Range, root: Node, index: number) => void&#x22;, description: &#x22;Called with the match just scrolled to and painted.&#x22; },
  onCleared: { type: &#x22;() => void&#x22;, description: &#x22;Called when the matches are dropped.&#x22; },
}"
/>

It returns a `TextSearch`:

<TypeTable
  type="{
  matches: { type: &#x22;Signal<number>&#x22;, description: &#x22;How many occurrences there are.&#x22; },
  activeIndex: { type: &#x22;Signal<number>&#x22;, description: &#x22;The occurrence in focus (0-based), or -1.&#x22; },
  capped: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;The search stopped at maxMatches: matches is a lower bound.&#x22; },
  pending: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;A change of the query waits for the debounce.&#x22; },
  searched: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;A non-empty query has been searched.&#x22; },
  highlighting: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;The browser can paint the matches.&#x22; },
  &#x22;next()&#x22;: { type: &#x22;() => void&#x22;, description: &#x22;Moves to the next occurrence, wrapping round.&#x22; },
  &#x22;previous()&#x22;: { type: &#x22;() => void&#x22;, description: &#x22;Moves to the previous occurrence, wrapping round.&#x22; },
  &#x22;refresh()&#x22;: { type: &#x22;() => void&#x22;, description: &#x22;Searches again at once, without waiting for the debounce.&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Nothing is painted, but the counter moves">
    The browser has no CSS Custom Highlight API, or the root belongs to a window that has none: `highlighting` is `false`.
    The matches are still counted and scrolled to.
  </Accordion>

  <Accordion title="A phrase over several elements is not found">
    The default matcher never matches across a block (`p`, `li`, `td`…). For a document with one element per word, use
    `createCrossNodeMatcher()`.
  </Accordion>

  <Accordion title="The match is found but the page does not scroll to it">
    A container with `content-visibility: auto` that is off screen has no layout. Lift it around the match with
    `createContentVisibilityLift()` in `beforeReveal`.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Find Bar" href="/atomic-angular/preview/find-bar">
    The bar that drives a TextSearch.
  </Card>
</Cards>
