# Toggle

A pill-shaped toggle button (`<Toggle>`) and its container (`<ToggleGroup>`), built on the accessible
`@angular/aria/toolbar` primitive (roving tabindex, keyboard navigation, `role="toolbar"`). The pressed
state is exposed via `aria-pressed`.

Every example below is shown in both sizes, `sm` (default, 24px) then `md` (36px). The code blocks show the default size: add `size="md"` on each `<Toggle>` for the larger one.

## Group — single (exclusive)

Only one toggle active at a time (radio-like). Selection lives in the group's `value` model (`string[]`).

<demo-toggle-group-single></demo-toggle-group-single>

```html
picked = signal<string[]>(['all']);

<ToggleGroup aria-label="Content type" [(value)]="picked">
  <Toggle value="all">All</Toggle>
  <Toggle value="docs">Documents</Toggle>
  <Toggle value="people">People</Toggle>
</ToggleGroup>
```

## Group — multi (independent)

Add `multi` on the group: toggles are selected independently, and `value` holds every active id.

<demo-toggle-group-multi></demo-toggle-group-multi>

```html
facets = signal<string[]>(['all', 'people']);

<ToggleGroup multi aria-label="Filters" [(value)]="facets">
  <Toggle value="all">All</Toggle>
  <Toggle value="docs">Documents</Toggle>
  <Toggle value="people">People</Toggle>
</ToggleGroup>
```

## Standalone

Outside a group, a `<Toggle>` owns its own pressed state via `[(pressed)]` (no `value`).

<demo-toggle-standalone></demo-toggle-standalone>

```html
bookmarked = signal(false);

<Toggle variant="multi" [(pressed)]="bookmarked">Bookmark</Toggle>
```

## Sizes

`md` (36px) and `sm` (24px, default). Aliases `medium` / `small` are also accepted.

<demo-toggle-sizes></demo-toggle-sizes>

```html
<Toggle size="md" value="a">Medium</Toggle>
<Toggle size="sm" value="a">Small</Toggle>
```

## Disabled

`disabled` reflects to `aria-disabled` (custom element — not a native form control), making the toggle
non-focusable and non-interactive.

<demo-toggle-disabled></demo-toggle-disabled>

```html
<ToggleGroup aria-label="Availability" [(value)]="val">
  <Toggle value="a">Enabled</Toggle>
  <Toggle value="b" disabled>Disabled</Toggle>
</ToggleGroup>

<Toggle variant="multi" disabled [pressed]="true">Disabled pressed</Toggle>
```

## Narrow container

With no `orientation`, the group follows the width of **its container** (not the window), like the tabs: a row while every toggle fits, a column as soon as they no longer do, and a row again when the container is wide enough again. In a column the group fills the width of its container and each toggle takes the whole width, like a vertical tab, with its label at the start. Nothing is clipped, `aria-orientation` and the arrow keys (←/→ ↔ ↑/↓) always match what is drawn, and the focus and the selection are kept when it switches. Both frames below are 14rem wide.

<demo-toggle-narrow></demo-toggle-narrow>

```html
<div class="w-56">
  <ToggleGroup aria-label="Content type" [(value)]="picked">
    <Toggle value="all">All</Toggle>
    <Toggle value="docs">Documents</Toggle>
    <Toggle value="people">People</Toggle>
    <Toggle value="images">Images</Toggle>
  </ToggleGroup>
</div>
```

## Forced horizontal — the toggles wrap

With `orientation="horizontal"` the group never turns into a column: in a narrow container the toggles go to the next row. The `pill` group caps its corner radius (12px) so that several rows stay a rounded rectangle, not an ellipse.

<demo-toggle-wrap></demo-toggle-wrap>

```html
<div class="w-56">
  <ToggleGroup orientation="horizontal" aria-label="Content type" [(value)]="picked">
    <Toggle value="all">All</Toggle>
    <Toggle value="docs">Documents</Toggle>
    <Toggle value="people">People</Toggle>
    <Toggle value="images">Images</Toggle>
  </ToggleGroup>
</div>
```

## Vertical orientation

`orientation="vertical"` (or `"horizontal"`) forces the orientation whatever the width — the group then never adapts. Vertical moves the focus with <kbd>↑</kbd>/<kbd>↓</kbd> **and** draws the toggles as a column, so `aria-orientation` always matches what is drawn.

<demo-toggle-vertical></demo-toggle-vertical>

```html
<ToggleGroup orientation="vertical" aria-label="Content type" [(value)]="picked">
  <Toggle value="all">All</Toggle>
  <Toggle value="docs">Documents</Toggle>
  <Toggle value="people">People</Toggle>
</ToggleGroup>
```

## Icon only — horizontal and vertical

With `iconOnly`, each toggle is a square (24px with the default `size="sm"`, 36px with `size="md"`; both shown below, with a single and a multiple selection) whose icon is centred, in a row as in a column. In a column the square toggles are centred in the group rather than stretched; the column itself fills its container, so wrap it in a `w-fit` box to keep it narrow. Give each one an `aria-label`: there is no text.

<demo-toggle-icon-only></demo-toggle-icon-only>

```html
<!-- w-fit: the column fills its box, not the page -->
<div class="w-fit">
  <ToggleGroup orientation="vertical" aria-label="View" [(value)]="picked">
    <Toggle value="recent" iconOnly aria-label="Recent"><ClockIcon class="toggle-icon" /></Toggle>
    <Toggle value="docs" iconOnly aria-label="Documents"><FileIcon class="toggle-icon" /></Toggle>
    <Toggle value="images" iconOnly aria-label="Images"><ImageIcon class="toggle-icon" /></Toggle>
  </ToggleGroup>
</div>
<!-- size="md" (36px) on each Toggle for the larger squares -->
```

## Icon and label

An icon and a label side by side: give the icon `class="toggle-icon"` and wrap the text in `class="toggle-label"` (`TOGGLE_ICON_CLASS` / `TOGGLE_LABEL_CLASS`). Unlike `iconOnly`, the toggle keeps its padding and takes the width of its content; in a column it fills the width, with the icon and the label at the start. The accessible name is the label, no `aria-label` needed.

<demo-toggle-icon-label></demo-toggle-icon-label>

```html
<ToggleGroup orientation="vertical" aria-label="View" [(value)]="picked">
  <Toggle value="recent"><ClockIcon class="toggle-icon" /><span class="toggle-label">Recent</span></Toggle>
  <Toggle value="docs"><FileIcon class="toggle-icon" /><span class="toggle-label">Documents</span></Toggle>
  <Toggle value="images"><ImageIcon class="toggle-icon" /><span class="toggle-label">Images</span></Toggle>
</ToggleGroup>
```

## Scheme — colour on hover and when pressed

`scheme` gives a toggle the colour of a theme, like `Badge`, `Tag` and `Bullet` (same twelve names: `sage` (default), `almond`, `pink`, `grey`, `success`, `warning`, `info`, `error`, `cyan`, `yellow`, `cherry`, `indigo`). The scheme is shown **on hover** (soft fill and text of the scheme) and **when the toggle is pressed** (soft fill, text, inset ring and underline of the scheme). A resting toggle keeps its neutral text. Set `scheme` on a `<ToggleGroup>` to colour all its toggles; a `<Toggle>` can set its own, and a standalone `<Toggle>` has the input too. Without it, the toggle keeps the historical sage look. The scheme does not depend on `multi`: single and multiple selection are drawn alike.

<demo-toggle-scheme></demo-toggle-scheme>

```html
<ToggleGroup scheme="success" aria-label="Status" [(value)]="picked">
  <Toggle value="a">First</Toggle>
  <Toggle value="b">Second</Toggle>
  <Toggle value="c" scheme="error">Own scheme</Toggle>
</ToggleGroup>

<Toggle scheme="success" [(pressed)]="standalone">Standalone</Toggle>
```

### One scheme per toggle

Each toggle can wear its own scheme: every scheme below in one group, in a row and in a column. Hover a toggle, or press it, to see its colour.

<demo-toggle-scheme-mixed></demo-toggle-scheme-mixed>

```html
<ToggleGroup multi aria-label="One scheme per toggle" [(value)]="picked">
  <Toggle value="almond" scheme="almond">almond</Toggle>
  <Toggle value="success" scheme="success">success</Toggle>
  <Toggle value="indigo" scheme="indigo">indigo</Toggle>
  <!-- … -->
</ToggleGroup>
```

## Underline

A pressed toggle with a label is underlined. `underline="false"` removes the line: the pressed fill and the inset ring still mark the state, so it does not rely on the line. Set it on a `<ToggleGroup>` for all its toggles; a `<Toggle>` can set its own (`[underline]="true"` turns it back on inside an `underline="false"` group), and a standalone `<Toggle>` has the input too. It is independent of `scheme` and of `multi`.

<demo-toggle-underline></demo-toggle-underline>

```html
<ToggleGroup [underline]="false" aria-label="Content type" [(value)]="picked">
  <Toggle value="all">All</Toggle>
  <Toggle value="docs">Documents</Toggle>
  <Toggle value="people" [underline]="true">Underlined</Toggle>
</ToggleGroup>

<Toggle [underline]="false" [(pressed)]="standalone">Standalone</Toggle>
```

## Shape — `pill` and `square`

`shape` on the group picks one of the two styles of the design system: `pill` (default: pill-shaped toggles in a group whose corners are capped at 12px, so a group that wraps onto several rows keeps rounded corners instead of turning into an ellipse) or `square`, with the softer corners of the tables. The toggles inherit the shape of their group (a toggle can set its own `shape`, and a standalone `<Toggle>` has the input too). **A group drawn as a column is always `square`**, whatever `shape` says: a fully rounded group that tall would be an ellipse.

<demo-toggle-shape></demo-toggle-shape>

```html
<ToggleGroup shape="square" aria-label="Content type" [(value)]="picked">
  <Toggle value="all">All</Toggle>
  <Toggle value="docs">Documents</Toggle>
  <Toggle value="people">People</Toggle>
</ToggleGroup>
```

## Notes

- **Name the group.** `ToggleGroup` has `role="toolbar"` and no `aria-label` input: set a plain `aria-label` (or `aria-labelledby`) attribute on it, otherwise the toolbar is announced without a name. A `Toggle` with `iconOnly` needs an `aria-label` too, as it has no text.
- **Pressed state**: the pressed toggle is outlined by a 1px inset ring in `--stroke-primary-base` on top of its fill (the fill alone is below 3:1 against its surroundings), so it is told apart without relying on colour.

- **`value`** is required for grouped toggles (it is the widget's identity in the toolbar selection) and
  is reserved for grouped use — a `<Toggle value>` outside a `<ToggleGroup>` will fail (the widget
  requires an `ngToolbar` ancestor).
- **`variant`** (`unique` / `multi`) is inherited from the group (`single` → `unique`, `multi` → `multi`)
  unless set explicitly on the toggle.
- **Icon / label slots**: wrap projected content with `class="toggle-icon"` / `class="toggle-label"`
  (`TOGGLE_ICON_CLASS` / `TOGGLE_LABEL_CLASS`) — the CVA sizes them per `size` and `iconOnly`.
- `showIcon` is a rendering discriminant only (no visual effect on its own today).

## API Reference

### ToggleComponent — standalone `<Toggle>` (no value)

| Input      | Type                                  | Default    | Description                                                      |
| ---------- | ------------------------------------- | ---------- | ---------------------------------------------------------------- |
| `class`    | `string`                              | —          | Extra class(es), merged via `cn`.                                |
| `variant`  | `"unique" \| "multi"`                 | `"unique"` | Palette: `unique` or `multi` — drawn identically.                |
| `scheme`   | `"sage" \| "almond" \| "pink" \| "grey" \| "yellow" \| "cherry" \| "indigo" \| "cyan" \| "success" \| "warning" \| "info" \| "error"` | `"sage"` | Colour theme shown on hover and when pressed. |
| `underline` | `boolean`                           | `true`   | Underline under the label of a pressed toggle. `false` removes it (the ring still marks the state). |
| `size`     | `"sm" \| "md" \| "small" \| "medium"` | `"sm"`     | Height — `sm`/`small` (24px) or `md`/`medium` (36px).            |
| `iconOnly` | `boolean`                             | `false`    | Square pill sized for icon-only content.                         |
| `showIcon` | `boolean`                             | `true`     | Rendering discriminant only — no visual effect on its own today. |
| `shape`    | `"pill" \| "square"`                  | `"pill"`   | Corner style: fully rounded or the softer corners of the tables. |
| `disabled` | `boolean`                             | `false`    | Reflects to `aria-disabled` — non-focusable, clicks ignored.     |
| `pressed`  | `boolean` (model)                     | `false`    | Pressed state — supports `[(pressed)]`.                          |

| Output          | Payload   | Description                                 |
| --------------- | --------- | ------------------------------------------- |
| `pressedChange` | `boolean` | Emits the new pressed state — from `model`. |

### ToggleItemComponent — grouped `<Toggle value>`

Composes `@angular/aria/toolbar`'s `ToolbarWidget` as a host directive for `disabled`/`id` (`value` is the toggle's own input). Requires a `<ToggleGroup>` ancestor — a `<Toggle value>` outside one fails (the widget requires an `ngToolbar` ancestor).

| Input      | Type                                  | Default | Description                                                                                      |
| ---------- | ------------------------------------- | ------- | ------------------------------------------------------------------------------------------------ |
| `value`    | `string` (required)                   | —       | Identity of the widget in the group's selection.                                                 |
| `disabled` | `boolean`                             | `false` | Disables the widget in keyboard navigation and selection (from `ToolbarWidget`).                 |
| `id`       | `string`                              | auto    | Unique identifier for the widget (from `ToolbarWidget`).                                         |
| `class`    | `string`                              | —       | Extra class(es), merged via `cn`.                                                                |
| `variant`  | `"unique" \| "multi"`                 | —       | Explicit palette override; otherwise inherited from the parent `<ToggleGroup>`, else `"unique"`. |
| `size`     | `"sm" \| "md" \| "small" \| "medium"` | `"sm"`  | Height — `sm`/`small` (24px) or `md`/`medium` (36px).                                            |
| `iconOnly` | `boolean`                             | `false` | Square pill sized for icon-only content.                                                         |
| `showIcon` | `boolean`                             | `true`  | Rendering discriminant only — no visual effect on its own today.                                 |
| `shape`    | `"pill" \| "square"`                  | —       | Explicit corner style; otherwise inherited from the parent `<ToggleGroup>`.                      |
| `scheme`   | `Scheme` (see standalone)             | —       | Explicit colour theme; otherwise inherited from the parent `<ToggleGroup>`.                      |
| `underline` | `boolean`                            | —       | Explicit underline on/off; otherwise inherited from the parent `<ToggleGroup>`.                   |

### ToggleGroupComponent

Composes `@angular/aria/toolbar`'s `Toolbar` (inputs `wrap`/`disabled`/`softDisabled`) as a host directive; `value`, `multi`, `orientation` and `shape` are the group's own (`orientation` is not forwarded: the group computes the effective one and hands it to the toolbar).

| Input          | Type                         | Default        | Description                                                                                        |
| -------------- | ---------------------------- | -------------- | -------------------------------------------------------------------------------------------------- |
| `value`        | `string[]` (model)           | `[]`           | Selected widget value(s) — supports `[(value)]`.                                                   |
| `multi`        | `boolean`                    | `false`        | `false` (single): exclusive selection. `true`: independent selections.                             |
| `orientation`  | `"horizontal" \| "vertical" \| undefined` | `undefined` | Forces the orientation (arrow-key axis, `aria-orientation`, row or column). Absent, the group adapts to its container: a row while the toggles fit, a column otherwise. |
| `shape`        | `"pill" \| "square"`          | `"pill"`       | `pill`: fully rounded. `square`: the softer corners of the tables. Inherited by the toggles. Always `square` when the group is a column. |
| `scheme`       | `Scheme` (see standalone)    | `"sage"`       | Colour theme of the toggles (hover and pressed); inherited unless a toggle sets its own.            |
| `underline`    | `boolean`                    | `true`         | Underline under the label of a pressed toggle; inherited unless a toggle sets its own. `false` removes it. |
| `wrap`         | `boolean`                    | `true`         | Loop focus from the last item back to the first (from `Toolbar`).                                  |
| `disabled`     | `boolean`                    | `false`        | Disable the whole group (from `Toolbar`).                                                          |
| `softDisabled` | `boolean`                    | `true`         | When `true`, disabled items stay focusable but not interactive (from `Toolbar`).                   |
| `class`        | `string`                     | —              | Extra class(es), merged via `cn`.                                                                  |

| Output        | Payload | Description                                                   |
| ------------- | ------- | ------------------------------------------------------------- |
| `valueChange` | `string[]` | Emits the updated selection — from the `value` model.      |
