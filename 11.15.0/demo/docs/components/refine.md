# Refine

Narrow the current search by adding a mandatory term to it — `sinequa` refined by `cloud` becomes `+sinequa +(cloud)`.

## Imports

```ts
import { AppliedFiltersComponent, RefineComponent } from "@sinequa/atomic-angular";
```

## Basic

The field, with its suggestions, writes the refined text to `QueryParamsStore`, puts the search back on its first page and records a `Search_Refine` audit event. The button waits for a term the search does not already have, and the field is emptied once applied. `syncUrl="false"` keeps the demo off the URL.

<demo-refine-basic></demo-refine-basic>

```html
<Refine (changed)="search()" />
```

## Suggestions

As the user types, the application's suggest queries propose **terms** (not the recent or saved searches of the search box: those are whole searches). The first row is always the text as typed, so Enter refines with what was written and the arrows reach the proposals. The demo proposes terms from a fixed list; type `cloud` or `se`.

<demo-refine-basic></demo-refine-basic>

```html
<Refine [suggestDelay]="300" />
<Refine [suggestions]="false" />
```

With `[suggestions]="false"`, with no suggest query configured, or when none is found, the field is a plain one and Enter refines with the typed text.

<demo-refine-plain></demo-refine-plain>

## One chip per refine

`<applied-filters [showRefines]>` shows each refine as a chip of its own, and removing one widens the search by that term alone. `[showText]` adds a chip for the search text without its refines (the `+` a refine puts on every term is dropped, exclusions stay). **Clear all** empties what is shown: the filters, the refines and the text.

<demo-refine-chips></demo-refine-chips>

```html
<Refine />
<applied-filters [showText]="true" [showRefines]="true" />
```

## Chips inside the field (optional)

`chips="inline"` draws the refines already applied as chips inside the field, and Backspace in an empty field removes the last one. It is off by default, since `<applied-filters [showRefines]>` shows the same chips with the other filters: turn one of the two off to avoid saying it twice.

<demo-refine-inline-chips></demo-refine-inline-chips>

```html
<Refine chips="inline" (removed)="search()" />
```

## Refines only, large field

The text is left to the search box: only the refines are chips. `size="lg"` is the 44px target of a touch device.

<demo-refine-chips-only></demo-refine-chips-only>

```html
<Refine size="lg" />
<applied-filters [showRefines]="true" />
```

## Strict refine

When the query is configured with `strictRefine` in the application, `QueryService` sends the id of the previous search back — and only when the new search can only narrow it. Nothing to wire. This demo has no backend: each button runs `isRefinementOf`, the rule the service applies.

<demo-refine-strict></demo-refine-strict>

```ts
import { addRefine, isRefinementOf } from "@sinequa/atomic-angular";

const previous = { name: "_default", text: "+sinequa +(cloud)", filters: undefined };
const next = { ...previous, text: addRefine(previous.text, "search") };
isRefinementOf(previous, next); // true: the queryId is sent
```

## API Reference

### RefineComponent

| Input       | Type                      | Default | Description                                                       |
| ----------- | ------------------------- | ------- | ----------------------------------------------------------------- |
| size        | `"sm" \| "md" \| "lg"`    | `"md"`  | Size of the field. `lg` is the 44px a touch device needs.         |
| syncUrl     | `boolean`                 | `true`  | Whether the refine is reflected in the URL.                       |
| placeholder | `string`                  |         | Replaces the translated placeholder.                              |
| chips       | `"inline" \| "none"`      | `"none"` | Draws the refines already applied as chips inside the field.      |
| suggestions | `boolean`                 | `true`  | Whether the suggest queries propose terms as the user types.      |
| suggestDelay | `number`                 | `300`   | Milliseconds of silence before the suggestions are asked for.     |

| Output  | Payload  | Description                                                   |
| ------- | -------- | ------------------------------------------------------------- |
| changed | `string` | The refine that was added, once the search has been updated.  |
| removed | `string` | The refine removed from its chip in the field (`chips="inline"`). |

### AppliedFiltersComponent

| Input       | Type      | Default | Description                                                              |
| ----------- | --------- | ------- | ------------------------------------------------------------------------ |
| showRefines | `boolean` | `false` | One removable chip per refine, read from `QueryParamsStore.text`.        |
| showText    | `boolean` | `false` | A chip for the search text apart from its refines. Removing empties it.  |
