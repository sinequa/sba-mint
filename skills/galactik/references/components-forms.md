# Components: actions and form controls

Selectors, inputs, outputs and pitfalls, checked against the package sources. Anything not listed here: read the `.d.ts` in `node_modules/@sinequa/galactik`.

## Contents

- Class to import and tag to write
- Actions: Button, Link, Toggle and ToggleGroup
- Text fields: InputGroup, TextareaGroup, SearchInput, SearchBar, TagInput
- Choice controls: Checkbox, Radio, Switch, SelectMenu, Autocomplete
- Outputs and two-way models of every component
- Binding to Signal Forms
- Translatable strings

Conventions: every component takes a `class` input (merged with `cn`). Components that need an accessible name expose `aria-label` as an input aliased on the real attribute (`<checkbox aria-label="Select all" />`). Roots usually accept several spellings (`input-group`, `InputGroup`); the PascalCase tag is the safest.

## Class to import and tag to write

Import the class in the `imports` array, write the tag or selector in the template. The two names differ (for example class `SelectComponent`, tag `<SelectMenu>`).

| Class to import | Tag / selector in the template |
| --- | --- |
| `ButtonComponent` | `button` (native element, no custom tag) |
| `LinkComponent` | `a[link]` |
| `LinkIconLeftDirective`, `LinkIconRightDirective` | `[link-icon-left]`, `[link-icon-right]` |
| `ToggleComponent` | `<Toggle>` without a `value` attribute (exportAs `toggle`) |
| `ToggleItemComponent` | `<Toggle value="...">` inside a ToggleGroup |
| `ToggleGroupComponent` | `<ToggleGroup>` |
| `InputComponent` | `<input-group>` or `<InputGroup>` |
| `InputControlDirective` | `input[input-control]` |
| `InputIconLeftDirective`, `InputIconRightDirective` | `[input-icon-left]`, `[input-icon-right]` |
| `InputCounterComponent` | `<input-counter>` |
| `TextareaComponent` | `<textarea-group>` or `<TextareaGroup>` |
| `TextareaControlDirective` | `textarea[textarea-control]` |
| `TextareaCounterComponent` | `<textarea-counter>` |
| `SearchInputComponent` | `<SearchInput>` or `<search-input>` (without the `suggestions` attribute) |
| `SearchInputSuggestionsComponent` | the same tag with the static `suggestions` attribute |
| `SearchBarComponent`, `SearchBarSuggestionsComponent` | `<SearchBar>` or `<search-bar>`, without / with `suggestions` |
| `TagInputComponent` | `<TagInput>` or `<tag-input>` |
| `CheckboxComponent` | `<checkbox>` or `<Checkbox>` |
| `RadioComponent` | `<radio>` or `<Radio>` |
| `SwitchComponent` | `<switch>` or `<Switch>` |
| `SelectComponent` | `<SelectMenu>` or `<select-menu>` (exportAs `select`) |
| `SelectTriggerDirective`, `SelectLabelDirective` | `[selectTrigger]`, `.select-label` or `[selectLabel]` |
| `AutocompleteComponent` | `<Autocomplete>` or `<autocomplete>` (exportAs `autocomplete`) |


## Actions

- **Button**: directive on the native `<button>` (no dedicated tag). `variant`: `primary` (default) | `secondary` | `tertiary` | `accent` | `light-accent` | `none`; `scheme`: `default` | `neutral` (only affects `tertiary`); `size`: `xs|sm|md|lg` (default `md`); `iconOnly` boolean. `variant="none"` returns only `class` and ignores `size`, `scheme` and `iconOnly`. There is no destructive variant (see "Destructive actions" in `composition-patterns.md`). Icons inside a button do not scale with `size`: size them yourself. `iconOnly` makes the button square (`w` = `h`) and the base radius is `--radius-2xl` (24px), so an icon-only button renders as a **circle**; for rounded-square corners add `class="rounded-(--radius-sm)"`.
- **Link**: `a[link]`. `size` `sm` (default) | `md`, `visited`, `icon`, `openWindow` (sets `target`/`rel` and an icon), `openWindowLabel` (default "(opens in a new window)"), `disabled`. Manual icons: `[link-icon-left]`, `[link-icon-right]` (import `LinkIconLeftDirective`, `LinkIconRightDirective`). `Link` never sets `aria-current`: use `routerLinkActive` + `[ariaCurrentWhenActive]="'page'"`.
- **Toggle**: `Toggle` (selector `Toggle:not([value])`) is a pill toggle button: `variant` `unique` (default) | `multi`, `size` `sm` (default) | `md`, `pressed` (model, two-way), `iconOnly`, `showIcon`, `disabled`.
- **ToggleGroup** (segmented control, built on `@angular/aria/toolbar`, `role="toolbar"`): `value` (model `string[]`), `multi`. It has **no `aria-label` input**: name it with a plain attribute (`aria-label="Theme"` or `[attr.aria-label]`), which lands on the toolbar element (verified by role + name; axe does not flag an unnamed toolbar). Complete theme-switch example: `examples.md`. Items are `Toggle` with a `value` attribute (`ToggleItemComponent`), as light-DOM descendants of the group. In single mode, re-clicking the active item empties the selection: for a switcher that must always have one active item, bind `[value]` + `(valueChange)` and ignore empty emissions instead of `[(value)]`.

## Text fields

- **InputGroup** (`input-group`): wraps a native `<input input-control>`. `size` `lg|md|sm` (default `md`), `scheme` `default|success|error`, `filled` (tinted background, no border), `numbers` (right-aligned tabular numerals), `autoHeight`, `textSize`. Slots: `[input-icon-left]`, `[input-icon-right]`, `<input-counter>` (own `size`/`scheme`: mirror the field's). `input[input-control]` hides the native search cross for `type="search"`. Import `InputComponent`, `InputControlDirective` (+ `InputIconLeftDirective`, `InputIconRightDirective`, `InputCounterComponent` when used).
- **TextareaGroup** (`textarea-group` + `textarea[textarea-control]` + optional `textarea-counter`): `size` `lg|md|sm`, `scheme`, `resize` `vertical` (default) | `none` | `auto` (grows with content), `filled`, `minRows`, `maxRows` (bound the height; no fixed `h-*` class on the control, and `rows` is ignored in `auto`). Toggle read-only with `[attr.readonly]`, never `[readonly]`.
- **SearchInput** (`search-input`): search field aligned with other form fields. `value` (model), `placeholder`, `disabled`, `hotkey` (only written to `aria-keyshortcuts`, no key listener is wired), `clearLabel` ("Clear search"), `size`, `textSize`, `aria-label`. No `search` output and no send button (only clear): submission comes from the surrounding form, a button, or `(keydown.enter)`. A `(search)` listener on its host would receive the native `search` Event of the inner `input[type=search]` (same mechanism as SearchBar, not run on SearchInput): do not use it.
- **SearchBar** (`search-bar`): standalone pill with a send button. `value` (model), output `search` (a string; on `@sinequa/galactik` 2.3.0 and earlier emitted only by the send button: a click, or Enter while that button has focus, NOT Enter in the text field; fixed after 2.3.0, confirm the exact version at release; handle Enter yourself and guard the handler, see "Search field with SearchBar" in `examples.md`), `placeholder`, `hotkey`, `clearLabel`, `sendLabel` ("Send"), `size` `small|medium|large` (default `large`), `disabled`, `aria-label`. Trailing content goes in `<ng-container slot="trailing">` (wrap an `@if` in the ng-container); never project a natively `disabled` element (it greys out the whole bar: use `aria-disabled`); a bare projected icon needs `shrink-0`.
- The static attribute `suggestions` on SearchInput or SearchBar switches to the combobox variant (`SearchInputSuggestionsComponent`, `SearchBarSuggestionsComponent`). It is chosen at creation: it cannot be bound.
- **TagInput** (`tag-input`): free list of words, `FormValueControl<string[]>`. `value` (model), `separator` (default `,`; `",;"` for several), `addOnBlur` (default true), `readonly`, `disabled`, `placeholder`, `size`, `scheme`, `aria-label`, `addLabel`, `removeLabel` ("Remove {tag}"), `addedLabel`, `removedLabel`, output `touch`. Enter and the separator add, Backspace removes the last, duplicates are ignored case-insensitively. Enter inside the field adds the tag and never submits the form, and leaving the field adds what is typed (`addOnBlur`), so a Save **button** or Enter in another field loses nothing. `commit()` is only needed when a submit starts **without the field losing focus** (a keyboard shortcut or a programmatic `requestSubmit()` while the cursor is in the TagInput): call `viewChild(TagInputComponent).commit()` just before it. Putting it at the top of `submission.action` also works to keep the last word in what you save, but runs after validation, so it cannot help a rule that depends on the tags. A `<label for>` does not name it: use `aria-label`.

## Choice controls

- **Checkbox** (`checkbox`): the label is the projected text (`<checkbox [(checked)]="x">Accept</checkbox>`). `checked` (model), `disabled`, `indeterminate` (visual only, never changes `checked`), `hint`, `aria-label`. Stops click propagation on its host (safe inside a clickable row).
- **Radio** (`radio`): `checked` (model), `disabled`, `name`, `hint`. Models one boolean, not the group: exclusivity is yours (shared `name`, your own state). Does not stop click propagation.
- **Switch** (`switch`): `checked` (model), `disabled`, `size` `small` (default) | `xsmall`, `aria-label`, `aria-labelledby`. Never wrap it in a `<label>`. Does not stop click propagation: call `stopPropagation` when nested in a clickable row.
- **SelectMenu** (`select-menu`, exportAs `select`): `options`, `value` (model; `null` when empty, never `undefined`; an array when `multiple`), `multiple`, `selectionMode` `explicit` (default) | `follow`, `fieldLabel`, `aria-label`, `placeholder`, `hint`, `size` `lg|md|sm`, `disabled`, `placement`, `wrap`, `contentClass`, `noOptionsText` ("No options"), `key` / `label` functions (required for object options, otherwise the trigger prints `[object Object]`), `optionDisabled` (predicate); output `touch`. Templates `#selectOption` (context `$implicit`, `selected`, `index`) and `#selectValue`; custom trigger element `[selectTrigger]` (give it its own `aria-label`); rich label `.select-label` / `[selectLabel]` (import `SelectLabelDirective`). A select with neither `fieldLabel` nor `aria-label` is announced by its value alone. `value` is the option object itself, not a code or a label: see "Select with object options" in `examples.md` (stable `key` / `label` function properties, mapping to and from a code). Use it for fixed, synchronous options. For an action menu use Menu.
- **Autocomplete** (`autocomplete`, exportAs `autocomplete`): debounced backend search, multi selection, removable chips. Required: `selected` (read-only applied values) and `loader(query, { signal })`. Others: `minLength` (1), `debounceMs` (300), `key`/`label`, `selectedKey`/`selectedLabel`, `excludeKeys`, `createFromText`, `closeOnPick`, `chips` `inline` (default) | `below` | `none`, `popup` `top-layer` (default) | `inline`, `indicator`, `fieldLabel`, `placeholder`, `ariaLabel` (plain input name here, no `aria-label` alias), `hint`, `size`, `allowRemove`, `removeLabel` ("Remove {label}"), `noResultsText`, `searchingText`, `errorText`, `query` (model). Outputs `picked`, `removed`: the host persists the change, then updates `selected` (Autocomplete never mutates it). Slots `#autocompleteOption`, `#autocompleteTag`, `[autocompleteSuffix]`. Not a form control, not for fixed options (SelectMenu). A pick empties the field and re-runs the loader with `""` (list everything, minus `selected`), so the loader must accept an empty query. The loader is read when a search runs: a value captured in a closure does not refresh the suggestions by itself.

## Outputs and two-way models of every component

A `model()` is both an input and an output: `[(checked)]="x"` (two-way), or `[checked]="x()" (checkedChange)="x.set($event)"` (one-way plus event). The event is always the model name plus `Change`, and `$event` has the model's type. All names below are read from the sources.

| Component | Two-way models (event = name + `Change`) | Plain outputs |
| --- | --- | --- |
| Checkbox, Radio, Switch | `checked` (boolean): `(checkedChange)` | |
| Toggle | `pressed` (boolean) | |
| ToggleGroup | `value` (`string[]`) | |
| SelectMenu | `value` (option object or `null`; array with `multiple`) | `touch` (void, on trigger blur and after a selection) |
| SearchInput, SearchBar | `value` (string) | SearchBar: `search` (string, from the send button; Enter in the field only after the post-2.3.0 fix; on <= 2.3.0 the host also receives the native DOM `search` Event on Enter in Chromium/Edge: type the handler parameter `unknown` and return unless it is a string) |
| TagInput | `value` (`string[]`) | `touch` |
| Autocomplete | `query` (string) | `picked` (option), `removed` (applied value) |
| TabList | `selectedTab` (tab `value`, initial then two-way) | `selectedTabChange` (the new value; user changes only, not a parent write; verified) |
| List, Tree | `value` (array, from `@angular/aria`) | |
| Sidebar | `collapsed` (boolean) | |
| Dialog | | `closed` (a `DialogEvent` string such as `'dialog-confirm'`) |
| Sheet | | `closed` (a `DialogEvent`, fires when closing starts), `closeEnd` (void, after the exit animation) |
| Menu | | `itemSelected` (the item `value`) |
| ResizablePanelGroup | | `layout` (`number[]`, on every pointer move) |
| RowGrid, RowFeed | | `rowActivate` (item, on Enter), `endApproached` (void) |
| TagRemove | | `removed` (void) |

Buttons, Links, Tabs and ListItemAction have no custom output: use the native `(click)`.

## Binding to Signal Forms

Bind controls with `[formField]="f.name"` (`FormField` from `@angular/forms/signals`, in the `imports`). Controls with a Signal Forms contract: SelectMenu, TagInput, SearchInput and SearchBar (`value`), Checkbox and Switch (`checked`). Radio only models one boolean. Never write `undefined` to a SelectMenu field (type it `T | null`, start at `null`), or Signal Forms reports an orphan field (`NG01902`). On a bound control do not also set `[value]`, `[disabled]`, `[readonly]`. Full form example: `examples.md`.

## Translatable strings

Galactik has no translation layer. Every built-in text is English and exposed as an input you must translate: `closeLabel`, `clearLabel`, `sendLabel`, `removeLabel`, `addLabel`, `addedLabel`, `removedLabel`, `noOptionsText`, `noResultsText`, `searchingText`, `errorText`, `openWindowLabel`, `placeholder`, plus `aria-label` on `ResizableHandle` (see `components-navigation-display.md` and `components-overlays.md`).
