# Button

Triggers an action or event. Supports multiple variants, sizes, icon-only mode, schemes, and disabled state.

## Variants

All visual variants of the button.

<demo-button-variants></demo-button-variants>

```html
<button variant="primary">Primary</button>
<button variant="secondary">Secondary</button>
<button variant="tertiary">Tertiary</button>
<button variant="accent">Accent</button>
```

## Link

A button that looks like a [`Link`](/components/link): no box, same colours and states. Use it for an action inside a sentence; a real link that navigates stays an `<a link>`.

<demo-button-link></demo-button-link>

```html
<p>
  Drop your files or <button variant="link" class="underline">choose a folder</button>.
</p>
<button variant="link">Standalone</button>
<button variant="link" disabled>Disabled</button>
```

A link in running text is told from it by more than its colour: add `underline`.

## Sizes

Available sizes: `sm`, `md` (default), `lg`.

<demo-button-sizes></demo-button-sizes>

```html
<button variant="primary" size="sm">Small</button>
<button variant="primary" size="md">Medium</button>
<button variant="primary" size="lg">Large</button>
```

## With icons

Place an icon before or after the label.

<demo-button-icons></demo-button-icons>

```html
<!-- Icon before label -->
<button variant="primary">
  <PlusIcon />
  Create
</button>

<!-- Icon after label -->
<button variant="primary">
  Save
  <CircleCheckIcon />
</button>
```

## Icon only

Square buttons with `iconOnly="true"`.

<demo-button-icon-only></demo-button-icon-only>

```html
<button variant="primary" [iconOnly]="true" size="sm" aria-label="Add">
  <PlusIcon />
</button>
```

## Scheme

`scheme` takes the same twelve names as Badge, Tag and Bullet (`sage`, `almond`, `pink`, `grey`, `success`, `warning`, `info`, `error`, `cyan`, `yellow`, `cherry`, `indigo`) and colors the `primary` (filled, same colours as `Tag`), `secondary` (outline) and `tertiary` (text-only) variants. Hover and pressed states are derived from the scheme color. `accent`, `light-accent`, `link` and `none` ignore it.

<demo-button-scheme></demo-button-scheme>

```html
<button variant="primary" scheme="success">Approve</button>
<button variant="secondary" scheme="error">Reject</button>
<button variant="tertiary" scheme="info">Details</button>
```

### Every scheme × variant

<demo-button-scheme-matrix></demo-button-scheme-matrix>

### Tertiary default and neutral

`default` (sage / secondary text) and `neutral` (neutral black) only affect the `tertiary` variant.

<demo-button-scheme-neutral></demo-button-scheme-neutral>

```html
<button variant="tertiary" scheme="default">Tertiary default</button>
<button variant="tertiary" scheme="neutral">Tertiary neutral</button>
```

## Disabled

<demo-button-disabled></demo-button-disabled>

```html
<button variant="primary"   disabled>Primary</button>
<button variant="secondary" disabled>Secondary</button>
<button variant="tertiary"  disabled>Tertiary</button>
```

## Long label (wrap)

By default a button stays on one line at a fixed height, so a long translated label overflows its container. Add `wrap` to let the label flow onto several lines: the height of the `size` becomes a minimum height, and the label is never truncated (text zoom, long translations). Both buttons sit in an 8 rem frame (dashed): first, default (overflows the frame). Second, `wrap`.

<demo-button-wrap></demo-button-wrap>

```html
<button variant="secondary" size="sm" wrap>Als Schnellfilter speichern</button>
```

## API Reference

### ButtonComponent

Applied directly on native `<button>` elements (selector: `button`) — `disabled` is the native HTML attribute, not a component input.

| Input      | Type                                                                             | Default     | Description                                                                                                                             |
| ---------- | -------------------------------------------------------------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `variant`  | `"primary" \| "secondary" \| "tertiary" \| "accent" \| "light-accent" \| "none"` | `"primary"` | Visual style. `"none"` bypasses all variant styling — an escape hatch that returns `class` as-is (see icon-only buttons pattern below). |
| `scheme`   | `"default" | "neutral" | "sage" | "almond" | "pink" | "grey" | "success" | "warning" | "info" | "error" | "cyan" | "yellow" | "cherry" | "indigo"` | `"default"` | Colors `primary`, `secondary` and `tertiary` (same names as Badge, Tag and Bullet). `neutral` and `default` only affect `tertiary`; no effect on `accent`, `light-accent`, `link` or `none`. |
| "neutral"`                                                         | `"default"` | Only affects the `tertiary` variant — `neutral` swaps to secondary/neutral colors.                                                      |
| `size`     | `"xs" \| "sm" \| "md" \| "lg"`                                                   | `"md"`      | Button height and padding.                                                                                                              |
| `iconOnly` | `boolean`                                                                        | `false`     | Renders a square button sized for a single icon child instead of a label.                                                               |
| `wrap`     | `boolean`                                                                        | `false`     | Lets the label wrap onto several lines (the height of `size` becomes a minimum) instead of overflowing.                                 |
| `class`    | `string`                                                                         | —           | Extra classes merged into the host.                                                                                                     |
