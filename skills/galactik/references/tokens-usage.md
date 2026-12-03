# Using the tokens

How to apply Galactik tokens to what you compose yourself: what a token name tells you, which token for which CSS property, the state and surface recipes, the type scale the components use, and the contrast pairs that are safe. Token names and values are in `tokens-theming.md` ("Which token to pick", "Token families"); the tokens each component reads are in `component-tokens.md`.

## Contents

- What a token name tells you
- Which token for which CSS property
- Interaction states
- Surfaces and common compositions
- Type and control sizes in practice
- Contrast: safe pairs and known traps
- Customising the theme

## What a token name tells you

Names follow `--<type>-<role>-<step>`: type is `font` (text colour), `bg` (background), `stroke` (border, outline) or `layer` (contextual surface). Inside a role (`primary`, `secondary`, `accent`, `neutral`, `success`…) the last segment has the same meaning everywhere:

| Step                           | Meaning                                                                                             | Example                                            |
| ------------------------------ | --------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `base`                         | resting state, the "full" colour                                                                    | `--bg-primary-base`, `--font-error-base`           |
| `base-alt`                     | a variant of the resting state: the **pale tint** behind a status chip, or an alternative dark fill | `--bg-success-base-alt`, `--bg-neutral-base-alt`   |
| `hovered` / `hover`            | pointer over (the accent role spells it `hover`)                                                    | `--bg-primary-hovered`, `--bg-accent-hover`        |
| `pressed` / `active`           | pressed                                                                                             | `--bg-primary-pressed`, `--bg-secondary-active`    |
| `light`, `lighter`, `lightest` | ever paler surfaces: selection, row hover, zone background                                          | `--bg-primary-light` → `-lighter` → `-lightest`    |
| `muted`                        | attenuated: secondary text, control border                                                          | `--font-neutral-muted`, `--stroke-primary-muted`   |
| `dark`                         | the strong variant of the role (headings, strong labels)                                            | `--font-primary-dark`                              |
| `disabled`                     | inactive control                                                                                    | `--font-neutral-disabled`, `--bg-neutral-disabled` |

Not every role has every step: check the table in `tokens-theming.md`.

`--stroke-2xs`, `--stroke-xs`, `--stroke-sm` and `--stroke-md` are **widths** (0.5, 1, 2, 4 px), not colours, despite the `--stroke-` prefix.

## Which token for which CSS property

| CSS property                    | Token type                   | Tailwind v4 utility                                              |
| ------------------------------- | ---------------------------- | ---------------------------------------------------------------- |
| `color`                         | `--font-*`                   | `text-(--font-primary-base)`                                     |
| `background-color`              | `--bg-*`, `--layer-*-layer`  | `bg-(--bg-primary-lighter)`                                      |
| `border-color`, `outline-color` | `--stroke-*`                 | `border-(--stroke-primary-muted)`, `outline-(--stroke-focus)`    |
| border width                    | `--stroke-2xs/xs/sm/md`      | `border-(length:--stroke-xs)`                                    |
| `padding`, `margin`, `gap`      | `--spacing-*`                | `p-(--spacing-md)`, `gap-(--spacing-xs)`                         |
| `border-radius`                 | `--radius-*`                 | `rounded-(--radius-sm)`                                          |
| `font-size`                     | `--size-*`                   | `text-(length:--size-base)` (**the `length:` hint is required**) |
| `font-weight`                   | `--weight-*`                 | `font-(--weight-semibold)`                                       |
| `line-height`                   | `--line-height-*`            | `leading-(--line-height-3)`                                      |
| `font-family`                   | `--family-*`                 | `font-(family-name:--family-base)`                               |
| control `width` / `height`      | `--row-height-*`, `--icon-*` | `h-(--row-height-md)`, `size-(--icon-md)`                        |
| `box-shadow`                    | `--shadow-*`                 | `shadow-(--shadow-2)`                                            |
| `backdrop-filter: blur`         | `--blur-*`                   | `backdrop-blur-(--blur-xs)`                                      |
| overlay backdrop                | `--scrim-*`                  | `bg-(--scrim-base)`                                              |

With a fallback: `max-h-(--foo,2rem)`. Opacity goes through Tailwind: `bg-(--bg-neutral-white)/90`.

## Interaction states

The pattern every component applies (primary Button, Switch, Checkbox, Tabs…). Reproduce it on anything you build that looks interactive:

| State           | Rule                                                                                                                                                                                                          | Example (primary Button)                                                |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Rest            | the `-base` step of the role                                                                                                                                                                                  | `bg-(--bg-primary-base) text-(--font-neutral-white)`                    |
| Hover           | `enabled:hover:` plus `-hovered`, or one step paler (`-lighter`) for a transparent control                                                                                                                    | `enabled:hover:bg-(--bg-primary-hovered)`                               |
| Pressed         | `enabled:active:` plus `-pressed`                                                                                                                                                                             | `enabled:active:bg-(--bg-primary-pressed)`                              |
| Keyboard focus  | `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--stroke-focus)`: **always `--stroke-focus`, always `:focus-visible`** (add `outline-solid` if the width alone paints nothing) | same on every component                                                 |
| Disabled        | `--bg-neutral-disabled` background, `--btn-disabled-fg` (or `--font-neutral-disabled`) text, `--stroke-neutral-disabled` border, `cursor-not-allowed`                                                         | `disabled:bg-(--bg-neutral-disabled) disabled:text-(--btn-disabled-fg)` |
| Selected        | `--bg-primary-light` (or `-lighter` for a discreet selection), text `--font-primary-base`                                                                                                                     | a `List` row, the current `Sidebar` item                                |
| Error / success | `--stroke-error-base` + `--bg-error-base-alt` + `--font-error-base` (same with `success`)                                                                                                                     | `InputGroup scheme="error"`                                             |
| Transition      | `transition-[background-color,color,border-color,box-shadow] duration-150` **and** `motion-reduce:transition-none`                                                                                            | Button                                                                  |

## Surfaces and common compositions

Complements the "Which token to pick" table of `tokens-theming.md`:

| Surface                         | Classes                                                                                                                                                                 |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Page                            | `bg-(--layer-page-layer) text-(--layer-page-font)`                                                                                                                      |
| Card or panel on the page       | `bg-(--bg-neutral-white) border border-(--layer-page-edge) rounded-(--radius-lg) p-(--spacing-md)` (keep the border: in dark the card and the page are the same colour) |
| Set-back zone or banner         | `bg-(--bg-primary-lightest)` or `bg-(--layer-contour-layer)`; a footer band `bg-(--layer-page-on-layer)`                                                                |
| Rule / separator                | `border-(--layer-page-separator)` (decorative only: `--stroke-primary-lighter`)                                                                                         |
| Floating surface (menu, popup)  | `bg-(--layer-page-layer) text-(--layer-page-font) rounded-(--radius-sm) shadow-(--shadow-1)`, or reuse `menuPanelVariants()`                                            |
| Modal                           | `rounded-(--radius-lg)`, `--layer-page-layer` background, `--scrim-base` plus `--blur-xs` behind (all provided by `Dialog` and `Sheet`)                                 |
| Body / secondary text           | `text-(--font-neutral-base)` / `text-(--font-neutral-muted)`; heading `text-(--font-primary-dark)` or `--font-primary-base`                                             |
| Error message                   | `text-(--font-error-base)`; banner `bg-(--bg-error-lightest) text-(--font-error-base)`                                                                                  |
| Status banner                   | `bg-(--bg-<status>-lightest) text-(--font-<status>-base)`, `<status>` is `success`, `warning`, `info` or `error`                                                        |
| Status chip                     | `bg-(--bg-<status>-base-alt) text-(--font-<status>-base)`, or a `Tag` / `Badge` with `scheme="<status>"`                                                                |
| Tonal chip outside the statuses | `bg-(--bg-<hue>-base-alt) text-(--font-<hue>-base)`, `<hue>` is `cherry`, `indigo`, `yellow` or `cyan`                                                                  |
| Icon in a slot                  | `size-(--icon-md)`; the colour is inherited (`currentColor`): set it on the parent                                                                                      |

## Type and control sizes in practice

Do not use Tailwind's `text-sm` / `text-lg` inside a Galactik layout: sizes go through `--size-*`. The scale the components actually use:

- `--size-xs` 11px: Badge `xs`, Tag `xs`, Kbd `xs`.
- `--size-sm` 12px: labels, Button `sm`, Link `sm`, Tag `sm`.
- **`--size-base` 14px: body text, Button `md`, field `md`.**
- `--size-lg` 16px: Button and field `lg`.
- `--size-xl` to `--size-3xl` (18 to 24px): headings.

Weights: `--weight-regular` for text, `--weight-semibold` for labels, group titles and avatars, `--weight-bold` for a pressed button label.

The `size` of a component matches `--row-height-*`: `xs` 18px, `sm` 24px, `md` 36px, `lg` 44px (Button `xs` is 16px). **Give every control of a row the same `size`** (button, field, select) and never fix a height by hand where `size` exists.

## Contrast: safe pairs and known traps

Required: **4.5:1** for text, **3:1** for borders, focus rings and glyphs. Pairs to reproduce when you compose a surface yourself (most are the library's own stacks, measured in both themes; the two danger-zone rows are ratios computed from the resolved token values of the light and dark sheets, not measured in a browser):

| Need                                    | Text or stroke                                 | Background                              |
| --------------------------------------- | ---------------------------------------------- | --------------------------------------- |
| Body text                               | `--font-neutral-base`                          | `--bg-neutral-white`                    |
| Secondary text                          | `--font-neutral-muted`                         | `--bg-neutral-white`                    |
| Brand text, link                        | `--font-primary-base` or `-muted`              | `--bg-neutral-white`                    |
| Primary button                          | `--font-neutral-white`                         | `--bg-primary-base`                     |
| Status chip or banner                   | `--font-<status>-base`                         | `--bg-<status>-base-alt` or `-lightest` |
| Text on a surface (dialog, sheet, menu) | `--layer-page-font`                            | `--layer-page-layer`                    |
| Text on a dialog footer band            | `--layer-page-font`                            | `--layer-page-on-layer`                 |
| Body text in a danger zone              | `--font-neutral-base` (9.91 light, 10.71 dark) | `--bg-error-lightest`                   |
| Title in a danger zone                  | `--font-error-base` (10.06 light, 8.62 dark)   | `--bg-error-lightest`                   |
| Control border (input, select)          | `--stroke-primary-muted` (3:1)                 | `--bg-neutral-white`                    |
| Checkbox / radio border                 | `--stroke-primary-base` (3:1)                  | `--bg-neutral-white`                    |
| Focus ring                              | `--stroke-focus` (3:1)                         | the page **and** `--layer-page-layer`   |

Known traps:

- **`--stroke-primary-light` is not a control border**: it fails 3:1. A field border is `--stroke-primary-muted`. (`-light` stays fine as a decorative rule.)
- Tooltip is an **inverted** pair: text `--bg-neutral-white` on `--bg-neutral-base-alt`. The direct pair `--font-neutral-white` on `--bg-neutral-base-alt` can collapse to the same grey in dark.
- `--font-neutral-muted` on `--bg-neutral-base` (grey Tag, Kbd) is 4.47:1, just under AA.
- Disabled controls are exempt from WCAG 1.4.3 (`--btn-disabled-fg` on `--bg-neutral-disabled`).
- Never let colour carry the meaning alone: an error is `scheme="error"` **and** a text message.

## Customising the theme

- **Brand colour**: reassign the semantic tokens of the `primary` (or `secondary`, `accent`) role to other primitives, or change the primitive values (`--sage-*`). Never edit a component.
- **Another theme** (dark, high contrast): a sheet that reassigns **semantic tokens only**, under a class selector (`:root.dark`, `:root.high-contrast`), loaded after the light sheet or with a higher specificity. Re-check the pairs above in that theme: text at least 4.5:1, strokes at least 3:1.
- **Override `--layer-*` too** in a dark theme: Dialog, Sheet, Menu and Sidebar paint with `--layer-page-*`.
- **Declare every token**: an undeclared `var(--x)` is invalid at computed-value time and the property falls back silently (transparent for a background, inherited for a colour). Start from `assets/galactik-tokens.css` and change values only.
- Dark mode wiring, white-flash prevention and the `@source` requirement: `tokens-theming.md` and `project-setup.md`.
