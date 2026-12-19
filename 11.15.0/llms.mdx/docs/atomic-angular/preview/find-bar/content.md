# Find Bar (/atomic-angular/preview/find-bar)



`<find-bar>` is the face of a `TextSearch` (see [injectTextSearch](/atomic-angular/preview/inject-text-search)): a query field, a match
counter, "match case" and "match diacritics" toggles, previous and next buttons and a close button. It searches nothing
itself: the `search` it is given does, and paints the matches in the document.

## Minimal example [#minimal-example]

<CodeSample id="find-bar-basic" title="A bar over the body of a same-origin iframe">
  <Lang value="angular">
    ```ts title="my-preview.component.ts"
    import { Component, ElementRef, signal, viewChild } from "@angular/core";
    import { FindBarComponent, injectTextSearch } from "@sinequa/atomic-angular";

    @Component({
      selector: "my-preview",
      imports: [FindBarComponent],
      template: `
        <find-bar
          [(query)]="query"
          [(caseSensitive)]="caseSensitive"
          [(diacriticSensitive)]="diacriticSensitive"
          [search]="search"
          (closed)="open.set(false)" />
        <iframe #frame title="Document" [src]="url" (load)="onLoad()"></iframe>
      `,
    })
    export class MyPreviewComponent {
      private readonly frame = viewChild.required<ElementRef<HTMLIFrameElement>>("frame");

      readonly open = signal(true);
      readonly query = signal("");
      readonly caseSensitive = signal(false);
      readonly diacriticSensitive = signal(false);
      readonly url = "about:blank";
      private readonly body = signal<Node | null>(null);

      readonly search = injectTextSearch({
        root: this.body,
        query: this.query,
        caseSensitive: this.caseSensitive,
        diacriticSensitive: this.diacriticSensitive,
      });

      onLoad() {
        this.body.set(this.frame().nativeElement.contentDocument?.body ?? null);
      }
    }
    ```
  </Lang>
</CodeSample>

Share the three signals with `injectTextSearch`: the bar writes them, the search reads them.

## How it works [#how-it-works]

```mermaid
sequenceDiagram
  participant U as User
  participant B as find-bar
  participant S as TextSearch
  participant D as Document
  U->>B: types in the field
  B->>S: query changes, the search waits for a pause
  S->>D: finds the ranges, paints them, scrolls to the first
  S-->>B: matches, activeIndex, searched, pending
  U->>B: Enter
  B->>S: next(), or refresh() first if the query is still pending
```

The counter reads the signals of the search: nothing while the query waits for its debounce, "No results" once a query
was searched without a match, "3 of 12" otherwise, and "5000+" when the search stopped at `maxMatches`. Enter and the
next button search first, instead of stepping, when the query changed since the last search.

## Recipes [#recipes]

### A bar that cannot be closed [#a-bar-that-cannot-be-closed]

<CodeSample id="find-bar-always-open" title="A bar that stays on screen, off while the document cannot be read">
  <Lang value="angular">
    ```html title="my-preview.component.html"
    <find-bar
      [(query)]="query"
      [search]="search"
      [closeable]="false"
      [disabled]="!body()"
      [hint]="body() ? undefined : 'This document cannot be searched from here.'" />
    ```
  </Lang>
</CodeSample>

Without `closeable`, there is no close button and Escape clears the query (it does nothing, and does not stop the key,
when the field is empty). `hint` says why the bar is off, as text for screen readers and as a tooltip.

### A bar in a dialog [#a-bar-in-a-dialog]

Escape in the field closes the bar and stops there, so the dialog around it stays open. Giving the focus back to what
opened the bar is the host's job: do it in the handler of `closed`.

## Options [#options]

<TypeTable
  type="{
  search: { type: &#x22;TextSearch&#x22;, description: &#x22;Required. The search the bar drives.&#x22; },
  query: { type: &#x22;ModelSignal<string>&#x22;, default: '&#x22;&#x22;', description: &#x22;What is looked for. Share it with injectTextSearch.&#x22; },
  caseSensitive: { type: &#x22;ModelSignal<boolean>&#x22;, default: &#x22;false&#x22;, description: &#x22;Whether the case counts. Share it with injectTextSearch.&#x22; },
  diacriticSensitive: { type: &#x22;ModelSignal<boolean>&#x22;, default: &#x22;false&#x22;, description: &#x22;Whether diacritics count. Share it with injectTextSearch.&#x22; },
  closeable: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Shows the close button. Without it, Escape only clears the query.&#x22; },
  disabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Switches the bar off.&#x22; },
  hint: { type: &#x22;string | undefined&#x22;, description: &#x22;Says why the bar is off: text for screen readers and a tooltip.&#x22; },
  &#x22;aria-label&#x22;: { type: &#x22;string | undefined&#x22;, default: &#x22;translated \&#x22;Search in document\&#x22;&#x22;, description: &#x22;Accessible name of the search region.&#x22; },
}"
/>

Output: `closed` (`OutputEmitterRef<void>`), fired by the close button and by Escape. Methods: `focus()` (focuses the field
and selects its content), `next()` and `previous()`. The texts are translated in the `find-bar` scope (English, French
and German).

## Accessibility [#accessibility]

* The bar is a `role="search"` landmark named by `aria-label`, and the field has its own accessible name.
* The counter is a polite `role="status"` live region that stays in the DOM, so a result announced after the first
  search is read.
* "Aa" and "é" are `Toggle`s of a multi `ToggleGroup` (`aria-pressed`, translated `aria-label`).
* Icon buttons carry an `aria-label` and a tooltip; the key (Enter, Shift+Enter, Esc) is added to the tooltip only where a
  keyboard is available.
* On a touch screen the buttons are 44 px high and the field is 16 px.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Typing does nothing">
    The `query` of the bar is not the `query` of the search: both must be the same signal, passed as `[(query)]` to the bar
    and as `query` to `injectTextSearch`. The same goes for `caseSensitive` and `diacriticSensitive`.
  </Accordion>

  <Accordion title="The counter stays empty">
    It shows nothing until a non-empty query has been searched, and while a changed query waits for its debounce. A `root`
    that is still `null` (a frame that has not loaded, a document from another origin) searches nothing.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="injectTextSearch" href="/atomic-angular/preview/inject-text-search">
    The search and the painting this bar drives.
  </Card>

  <Card title="Preview Content" href="/atomic-angular/preview/preview-content">
    The preview surface a find bar usually sits above.
  </Card>
</Cards>
