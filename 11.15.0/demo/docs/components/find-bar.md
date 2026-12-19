# Find Bar

A Ctrl+F-like search over a document the application does not render through Angular (the body of a same-origin iframe, say). `injectTextSearch` does the searching and paints the matches with the [CSS Custom Highlight API](https://developer.mozilla.org/docs/Web/API/CSS_Custom_Highlight_API) — the text is never touched. `<find-bar>` is its face: a field, a counter, "match case" and "match diacritics" toggles, previous / next and close buttons.

## Imports

```ts
import { FindBarComponent, injectTextSearch } from "@sinequa/atomic-angular";
```

## Demo

Type in the field: the matches are painted, the one in focus is underlined. Enter goes to the next match, Shift+Enter to the previous one. **Aa** tells the case apart, **é** tells the diacritics apart. The counter is a polite live region, so a screen reader announces "3 of 12" or "No results".

<demo-find-bar-basic></demo-find-bar-basic>

```html
<find-bar [(query)]="query" [(caseSensitive)]="caseSensitive" [(diacriticSensitive)]="diacriticSensitive" [search]="search" [closeable]="false" />
<article #document [innerHTML]="html"></article>
```

```typescript
private readonly document = viewChild.required<ElementRef<HTMLElement>>("document");

readonly query = signal("");
readonly caseSensitive = signal(false);
readonly diacriticSensitive = signal(false);
readonly search = injectTextSearch({
  root: computed(() => this.document().nativeElement),
  query: this.query,
  caseSensitive: this.caseSensitive,
  diacriticSensitive: this.diacriticSensitive
});
```

## Document in a frame

The `root` is a `Signal<Node | null>`: the body of the frame once it has loaded, `null` before (and for a document served from another origin, which cannot be read). A new root is searched again, and what was painted on the old one is taken back.

<demo-find-bar-frame></demo-find-bar-frame>

```html
<find-bar [(query)]="query" [search]="search" [closeable]="false" [disabled]="!body()" />
<iframe #frame title="Document" [attr.srcdoc]="srcdoc" (load)="onLoad()"></iframe>
```

```typescript
protected readonly body = signal<Node | null>(null);
readonly query = signal("");
readonly search = injectTextSearch({ root: this.body, query: this.query });

protected onLoad(): void {
  this.body.set(this.frame().nativeElement.contentDocument?.body ?? null);
}
```

## Too many matches

A word as short as one letter matches tens of thousands of times in a large document. Past `maxMatches` (5000 by default) the search stops and `capped` turns `true`: the counter then reads "1 of 10+". Here the limit is lowered to 10.

<demo-find-bar-capped></demo-find-bar-capped>

```typescript
readonly query = signal("the");
readonly search = injectTextSearch({ root: this.root, query: this.query, maxMatches: 10 });
```

## Converted documents

A document converted to HTML often has one element per word and `content-visibility: auto` on its lines. Three helpers handle it: `createCrossNodeMatcher()` matches a phrase across elements, `createContentVisibilityLift()` renders the match in focus, `createMatchOverlay()` frames it. The frame lives in a layer appended to the `body` of the document that holds the text, so the document must be the one that scrolls: put it in an iframe whose `body` is `position: relative`, not in a scrolling `div` of the host page (the frame would stay put while the text scrolls).

<demo-find-bar-converted></demo-find-bar-converted>

```html
<!-- the srcdoc has a positioned body: body { position: relative } -->
<iframe #frame title="Converted document" [attr.srcdoc]="srcdoc" (load)="onLoad()"></iframe>
```

```typescript
private readonly skips = createContentVisibilityLift();
private readonly overlay = createMatchOverlay({ layerId: "demo-find-layer" });

readonly search = injectTextSearch({
  root: this.body, // the body of the iframe, once loaded
  query: this.query,
  matcher: createCrossNodeMatcher(),
  beforeReveal: (range, root) => this.skips.lift(range, root),
  afterReveal: (range, root) => this.overlay.render(range, root),
  onCleared: () => {
    this.skips.restore();
    this.overlay.clear();
  }
});
```

## In a dialog

Escape in the bar closes the bar and goes no further, so the dialog around it stays open. Giving the focus back to whatever opened the bar is the host's job: do it in the `(closed)` handler.

<demo-find-bar-dialog></demo-find-bar-dialog>

```typescript
// `FindBarDialog` holds a galactik `<dialog>` (DialogContent, DialogHeader…) and the bar.
const FindDialog = createCallable<void, DialogEvent>(FindBarDialog);

await FindDialog.call();
```

```html
@if (barOpen()) {
  <find-bar [(query)]="query" [search]="search" (closed)="closeBar()" />
} @else {
  <button #reopen variant="secondary" size="sm" (click)="barOpen.set(true)">Find in the document</button>
}
```

## Switched off

When the document cannot be read, `disabled` switches the bar off and `hint` says why — as text for screen readers and as a tooltip.

<demo-find-bar-disabled></demo-find-bar-disabled>

```html
<find-bar [(query)]="query" [search]="search" [closeable]="false" [disabled]="true" hint="This document cannot be searched from here." />
```

## Accessibility

- The bar is a `role="search"` landmark, named by `aria-label` (defaults to the translated "Search in document").
- The counter is a `role="status"` polite live region that stays in the DOM.
- "Aa" and "é" are galactik `Toggle`s in a multi `ToggleGroup`: `aria-pressed`, a translated `aria-label`, glyphs hidden from screen readers.
- Every icon button has an `aria-label` and a tooltip; the key (Enter, Shift+Enter, Esc) is added to the tooltip only when a keyboard is available.
- On a touch screen the buttons are 44 px and the field is 16 px.
- The match in focus is underlined, not only coloured.

## API Reference

### `<find-bar>` inputs

| Name                 | Type                  | Default                         | Description                                                          |
| -------------------- | --------------------- | ------------------------------- | -------------------------------------------------------------------- |
| `search`             | `TextSearch`          | —                               | **Required.** The search the bar drives (see `injectTextSearch`).    |
| `query` (model)      | `string`              | `""`                            | What is looked for. Share this signal with `injectTextSearch`.       |
| `caseSensitive`      | `boolean` (model)     | `false`                         | Whether the case counts. Share this signal with `injectTextSearch`.  |
| `diacriticSensitive` | `boolean` (model)     | `false`                         | Whether diacritics count. Share this signal with `injectTextSearch`. |
| `closeable`          | `boolean`             | `true`                          | Shows the close button. Without it, Escape only clears the query.    |
| `disabled`           | `boolean`             | `false`                         | Switches the bar off.                                                |
| `hint`               | `string \| undefined` | `undefined`                     | Says why the bar is off: announced as text, shown as a tooltip.      |
| `aria-label`         | `string \| undefined` | translated "Search in document" | Accessible name of the search region.                                |

### `<find-bar>` outputs and methods

| Name         | Description                                                                           |
| ------------ | ------------------------------------------------------------------------------------- |
| `closed`     | Emitted when the bar asks to be closed (close button, Escape).                        |
| `focus()`    | Focuses the field and selects its content.                                            |
| `next()`     | Goes to the next match, or searches first if the query changed since the last search. |
| `previous()` | Goes to the previous match, or searches first if the query changed.                   |

### `injectTextSearch` options

| Name                 | Type                           | Default           | Description                                                                      |
| -------------------- | ------------------------------ | ----------------- | -------------------------------------------------------------------------------- |
| `root`               | `Signal<Node \| null>`         | —                 | The node whose text is searched. `null` when there is nothing to search.         |
| `query`              | `Signal<string>`               | —                 | What is looked for.                                                              |
| `caseSensitive`      | `Signal<boolean>`              | `false`           | Whether the case counts.                                                         |
| `diacriticSensitive` | `Signal<boolean>`              | `false`           | Whether diacritics count ("ecole" finds "école" otherwise).                      |
| `debounce`           | `number`                       | `200`             | How long the query must stay unchanged before the text is searched, in ms.       |
| `maxMatches`         | `number`                       | `5000`            | Past this many matches the search stops and `capped` is `true`.                  |
| `matcher`            | `TextMatcher`                  | `matchTextRanges` | How the text is searched. `createCrossNodeMatcher()` matches across any element. |
| `highlightName`      | `string`                       | `"text-search"`   | Paints `::highlight(<name>)` and `::highlight(<name>-active)`.                   |
| `defaultStyle`       | `boolean`                      | `true`            | Adds a default style for the highlights to the document that holds the text.     |
| `beforeReveal`       | `(range, root, index) => void` | —                 | Called with the match about to be scrolled to.                                   |
| `afterReveal`        | `(range, root, index) => void` | —                 | Called with the match just scrolled to and painted.                              |
| `onCleared`          | `() => void`                   | —                 | Called when the matches are dropped.                                             |

### `TextSearch`

| Name                    | Type              | Description                                                                                        |
| ----------------------- | ----------------- | -------------------------------------------------------------------------------------------------- |
| `matches`               | `Signal<number>`  | How many occurrences there are.                                                                    |
| `activeIndex`           | `Signal<number>`  | The occurrence in focus (0-based), or `-1`.                                                        |
| `capped`                | `Signal<boolean>` | Whether the search stopped at `maxMatches`: `matches` is then a lower bound.                       |
| `pending`               | `Signal<boolean>` | Whether a change of the query waits for the debounce.                                              |
| `searched`              | `Signal<boolean>` | Whether a non-empty query has been searched.                                                       |
| `highlighting`          | `Signal<boolean>` | Whether the browser can paint the matches. When it cannot, they are still counted and scrolled to. |
| `next()` / `previous()` | `void`            | Move to the next / previous occurrence, wrapping round.                                            |
| `refresh()`             | `void`            | Searches again at once, without waiting for the debounce.                                          |
