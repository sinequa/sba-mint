# Search Input

A search input component for user input. Implements the signal forms `FormValueControl` contract: bind it with a plain two-way binding (`[(value)]`) or as a form field (`[formField]`). Supports custom action buttons via content projection.

## Demo

Three size variants of the search input.

<demo-search-input></demo-search-input>

```typescript
@Component({
  selector: 'example',
  imports: [SearchInputComponent],
  template: `<SearchInput [(value)]="searchValue" />`,
})
export class Example {
  searchValue = signal("");
}
```

```html
<!-- Default size -->
<SearchInput [(value)]="searchValue" />

<!-- With action button -->
<SearchInput [(value)]="searchValue">
  <button size="sm">Search</button>
</SearchInput>

<!-- Custom height (36px) -->
<SearchInput class="h-9" [(value)]="searchValue" />

<!-- As a signal forms field -->
<SearchInput [formField]="searchForm.query" />
```

## Sizes

`size` takes the same values as `InputGroup`: `lg` (44px), `md` (36px, default) and `sm` (24px). At `sm` the clear button and the icons shrink to fit inside the field. A `h-*` class still overrides the height, but only `size` adapts the button and the icons.

<demo-search-input-sizes></demo-search-input-sizes>

```html
<SearchInput size="sm" aria-label="Small" [(value)]="searchValue" />
<SearchInput size="md" aria-label="Medium" [(value)]="searchValue" />
<SearchInput size="lg" aria-label="Large" [(value)]="searchValue" />
```

## Text size

`size` sets the height, the padding, the radius, the icons and the text together. `textSize` (`sm` | `base`) changes only the text, e.g. the height of `md` with the text of `sm`; the magnifier and the clear cross follow it. Without it the text follows `size`.

<demo-search-input-text-size></demo-search-input-text-size>

```html
<SearchInput placeholder="md height, md text (default)" [(value)]="searchValue" />
<SearchInput textSize="sm" placeholder="md height, sm text" [(value)]="searchValue" />
```

## With suggestions

Without suggestions, `SearchInput` is a plain native search field. To show suggestions, add the static `suggestions` attribute and import `SearchInputSuggestionsComponent` (instead of, or next to, `SearchInputComponent`): its inner `<input>` then carries `ngCombobox`, so it is announced as a combobox, as it should be once a popup is attached. Attach the popup with the `@angular/aria/combobox` directives: it is an `ng-template` bound to the `Combobox` instance exposed by `SearchInputSuggestionsComponent`. It only renders while expanded, and keyboard navigation (`ArrowDown`, `Enter`, `aria-activedescendant`) is handled for you. The popup is positioned against the nearest positioned ancestor: wrap `SearchInput` and its `ng-template` — and nothing else — in a `relative flex flex-col` container, so that it opens right under the field and has its width. Anything placed in the same container (a caption, a value) would push the popup below it. To give it the look of the `Select` popup, take its class from `selectMenuVariants()` on the `<ul>` and `selectOptionVariants()` on each `<li ngOption>`, both exported by `@sinequa/galactik`.

<demo-search-input-suggestions></demo-search-input-suggestions>

```html
<SearchInput suggestions #si [(value)]="searchValue" placeholder="Search a fruit..." />

<ng-template ngComboboxPopup [combobox]="si.combobox()">
  <ul
    ngComboboxWidget
    ngListbox
    #lb="ngListbox"
    focusMode="activedescendant"
    selectionMode="explicit"
    [activeDescendant]="lb.activeDescendant()"
    (valueChange)="pick($event)">
    @for (suggestion of suggestions(); track suggestion) {
      <li ngOption [value]="suggestion">{{ suggestion }}</li>
    }
  </ul>
</ng-template>
```

```typescript
@Component({
  imports: [SearchInputSuggestionsComponent, ComboboxPopup, ComboboxWidget, Listbox, Option],
  ...
})
export class Example {
  searchValue = signal("");
  suggestions = computed(() => {
    const query = this.searchValue().toLowerCase();
    return FRUITS.filter(fruit => fruit.toLowerCase().includes(query));
  });

  /** Commits the option picked in the listbox (Enter key or click) into the search input. */
  pick(values: readonly string[]) {
    const picked = values.at(-1);
    if (picked) this.searchValue.set(picked);
  }
}
```

## Selection modes

The `ngListbox` `selectionMode` controls **when** the selection (and therefore `valueChange`) is committed while navigating with the keyboard:

- **`follow`** (default) — the selection follows the active item: every arrow key press commits the value immediately, like a native `<select>`. Best for **static lists** where selecting has no side effects.
- **`explicit`** — arrow keys only move the highlight; the value is committed on <kbd>Enter</kbd> or click. **Required for filtering suggestions**: with `follow`, every arrow press would rewrite the query and re-filter the list under the user's feet.

<demo-search-input-selection-modes></demo-search-input-selection-modes>

```html
<!-- follow: navigation commits immediately (static list) -->
<ul ngListbox selectionMode="follow" ...>

<!-- explicit: Enter or click commits (filtering suggestions) -->
<ul ngListbox selectionMode="explicit" ...>
```

## API Reference

### SearchInputComponent

| Input         | Type                  | Default       | Description                                                                                                                          |
| ------------- | --------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `value`       | `string` (model)      | `""`          | The search text — supports `[(value)]` or `[formField]` (signal forms `FormValueControl` contract).                                  |
| `placeholder` | `string`              | `"Search..."` | Input placeholder.                                                                                                                   |
| `disabled`    | `boolean`             | `false`       | Disables the inner `<input>` and dims the field.                                                                                     |
| `ariaLabel`   | `string \| undefined` | —             | Accessible name of the inner `<input>` — aliased on the `aria-label` attribute, since a placeholder alone isn't a label (RGAA 11.1). |
| `size`        | `"sm" \| "md" \| "lg"` | `"md"` | Field height, as `InputGroup`: `lg` 44px, `md` 36px, `sm` 24px. |
| `textSize`    | `"sm" \| "base"` | — | Text size, independent of `size`; follows `size` when not set. |
| `readonly`    | `boolean`             | `false`       | Text can be selected and copied but not edited. Written by `[formField]` from the field's `readonly()` rule. |
| `required`    | `boolean`             | `false`       | Announced as required (`aria-required`). Written by `[formField]`; validation stays the field's `required()` rule. |
| `invalid`     | `boolean`             | `false`       | Announced as invalid (`aria-invalid`). Written by `[formField]` from the field's validity. |
| `clearLabel`  | `string`              | `"Clear search"` | Accessible name of the clear button — pass it translated. |
| `keyboardLabel` | `string`            | `"Show keyboard"` | Accessible name of the button that brings the on-screen keyboard back (landscape tablet only). |
| `hideKeyboardLabel` | `string`        | `"Hide keyboard"` | Accessible name of the button that puts the on-screen keyboard away (landscape tablet only). |
| `hotkey`      | `string`              | —             | Shortcut announced on the `<input>` via `aria-keyshortcuts`. No default — a library can't preempt a global key.                      |
| `class`       | `string`              | —             | Extra class(es) — merged into the `<input-group>` host.                                                                              |

| Output  | Payload | Description |
| ------- | ------- | ----------- |
| `touch` | `void`  | Emitted when the field loses the focus — `[formField]` marks the field as touched with it. |

Read the current query from `value`/`(valueChange)`.

### Methods

| Method       | Returns    | Description                                                                                                                                                                                                                          |
| ------------ | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `combobox()` | `Combobox` | `SearchInputSuggestionsComponent` only (`<SearchInput suggestions>`). Returns the `Combobox` instance (from `@angular/aria/combobox`) applied to the inner `<input>` — use it to attach a suggestions popup, see "With suggestions". |
