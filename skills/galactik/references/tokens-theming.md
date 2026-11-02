# Tokens and theming

Galactik ships no CSS. Components read CSS custom properties through Tailwind v4 utilities. The app owns the token files: they are bundled with this skill in `assets/`.

## Contents

- Setup (PostCSS, styles.css order, @source)
- Font
- Which token to pick
- Token families (names and values)
- Colour schemes of components
- Tailwind v4 syntax pitfalls
- Dark mode, theme switch, white flash at startup
- Tokens that may be missing

## Setup

The complete, ordered files (`.postcssrc.json` at the project root, `styles.css`, `index.html`, `main.ts`, `app.config.ts`, `ThemeService`) are in `project-setup.md`: start from them. Summary of the rules:

1. Copy `assets/galactik-tokens.css` (light, required) and `assets/galactik-tokens-dark.css` (optional) next to `styles.css`.
2. Tailwind v4 needs `npm install tailwindcss @tailwindcss/postcss postcss` and a `.postcssrc.json` at the project root: `{ "plugins": { "@tailwindcss/postcss": {} } }`.
3. `styles.css` order: the `@layer theme, base, vendor, components, utilities;` statement, then every `@import` (tailwindcss, third-party CSS with `layer(vendor)`, tokens light then dark, your own), then `@plugin` and `@source`, then `@font-face` and your own CSS. CSS requires every `@import` to precede any other rule (only `@layer` order statements and `@charset` may come first).
4. `@source "../node_modules/@sinequa/galactik";` is required: Tailwind v4 ignores node_modules by default, and the components embed their Tailwind classes in the package JavaScript. Without it, components render with missing styles. If styles are missing, check this first. (Verified in a real build on 2026-10-28: without it the stylesheet is 24 kB instead of 170 kB and the components render unstyled. A real production app declares one `@source` per Sinequa library.) Third-party CSS imported outside a layer beats Tailwind utilities (an icon font declaring `.sr-only` overrides it): import it with `layer(vendor)`.
5. Peers: `@angular/core ^22.0.0`, `@angular/aria ^22.2.0`, `cn ^0.2.5`. `class-variance-authority`, `@floating-ui/dom` and `tailwind-merge` come as regular dependencies.
6. Browser baseline: the native Popover API (Chrome 114+, Edge 114+, Safari 17+, Firefox 125+). Without it the tooltip is still positioned but not in the top layer.
7. Linked libraries (`file:`, `npm link`): `preserveSymlinks: true` (see `project-setup.md`).

## Font

The tokens set `--family-base: "Hanken Grotesk"` (fallbacks `--family-second: Arial`, `--family-tertiary: Helvetica`) but **neither the library nor the token files load the font**: forgetting it silently renders everything in the system font (a real app shipped this way). Add the `@font-face` blocks (or the web-font `@import url(...)`, which is one of the `@import`s and so goes before any other rule) from `project-setup.md`. Hanken Grotesk is a free font (Google Fonts, SIL Open Font License); the token weights are 400, 600 and 700.

## Which token to pick

Always the semantic token (`--bg-*`, `--font-*`, `--stroke-*`), never a primitive (`--sage-800`, `--pink-200`) in a component: only semantic tokens are redefined in dark mode. How to apply them (property to token, states, surfaces, safe contrast pairs): `tokens-usage.md`; what each component reads: `component-tokens.md`.

| Need | Token (light value) |
| --- | --- |
| Body text | `--font-primary-base` (sage-800) |
| Secondary / helper text | `--font-primary-muted` (sage-600) |
| Disabled or tertiary text | `--font-neutral-muted` (grey-600), `--font-neutral-disabled` (grey-400) |
| Text on a filled primary or dark surface | `--font-neutral-white` |
| Accent text | `--font-accent-base` |
| Status text | `--font-error-base`, `--font-success-base`, `--font-warning-base`, `--font-info-base` |
| Page background | `--layer-page-layer` (grey-50 light, grey-950 dark: the same surface Dialog, Sheet, Menu and Sidebar use) |
| Text on that page | `--font-primary-base`, or `--layer-page-font` (what the library surfaces use) |
| Card or white surface | `--bg-neutral-white` (white light, grey-950 dark: same as the page in dark, so keep a `border border-(--layer-page-edge)`) |
| Floating panel (menu, select list) | `bg-(--layer-page-layer) shadow-(--shadow-1) rounded-(--radius-sm)` (what Menu uses) |
| Neutral chip or soft grey fill | `--bg-neutral-base` (grey-100), hover `--bg-neutral-hovered` |
| Selected row, light primary tint | `--bg-primary-lighter` (sage-100), `--bg-primary-light` (sage-200), `--bg-primary-lightest` (sage-50) |
| Primary filled surface | `--bg-primary-base` (sage-800), hover `--bg-primary-hovered`, pressed `--bg-primary-pressed` |
| Accent filled surface | `--bg-accent-base` (pink-800), soft `--bg-accent-base-alt` (pink-200); the hover token is `--bg-accent-hover` (not `-hovered`) |
| Status banner | `--bg-<status>-base-alt` with `--font-<status>-base`; solid `--bg-<status>-base`; faint `--bg-<status>-lightest` |
| Control border (input, select) | `--stroke-primary-muted` (3:1 contrast). Never `--stroke-primary-light`, never a `--bg-*` token |
| Error / success border | `--stroke-error-base`, `--stroke-success-base` |
| Focus ring | `--stroke-focus` (`outline-2 outline-solid outline-(--stroke-focus)`) |
| Edge or separator of a layer | `--layer-page-edge`, `--layer-page-separator` |
| Modal backdrop | `--scrim-base`, `--scrim-stronger` |

`<status>` is `success`, `warning`, `info` or `error`.

## Token families

| Family | Names | Values |
| --- | --- | --- |
| Background | `--bg-<role>-<step>` | see role table |
| Font colour | `--font-<role>-<step>` | see role table |
| Stroke colour | `--stroke-<role>-<step>`, `--stroke-focus` | see role table |
| Spacing | `--spacing-none`, `4xs`, `3xs`, `2xs`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`, `4xl` (`5xl`, `6xl`, `7xl` duplicate `2xl`, `3xl`, `4xl`) | none 0, 4xs 2, 3xs 4, 2xs 8, xs 12, **sm 10 (out of order)**, md 16, lg 20, xl 24, 2xl 32, 3xl 36, 4xl 40 px |
| Radius | `--radius-xs` to `--radius-4xl`, `--radius-rounded`, `--radius-pill` | 4, 8, 12, 16, 20, 24, 28, 32 px, 9999px |
| Font size | `--size-xs`, `sm`, `base`, `lg`, `xl`, `2xl`, `3xl` | 11, 12, 14, 16, 18, 20, 24 px |
| Line height | `--line-height-1` to `-6`, aliases `-xs` (=1), `-sm` (=2), `-base` (=3) | 14, 16, 18, 22, 26, 31 px |
| Font weight, family | `--weight-regular`, `semibold`, `bold`; `--family-base`, `--family-second`, `--family-tertiary` | 400, 600, 700 |
| Icon size | `--icon-xs` to `--icon-3xl` | 12, 14, 16, 18, 20, 24, 48 px |
| Row height | `--row-height-xs`, `sm`, `md`, `lg` | 18, 24, 36, 44 px |
| Stroke width | `--stroke-2xs`, `xs`, `sm`, `md` | 0.5, 1, 2, 4 px |
| Shadow | `--shadow-1` to `--shadow-4`, `--shadow-inner` | elevation |
| Blur | `--blur-xs` to `--blur-3xl` | 4 to 64 px |
| Scrim | `--scrim-base`, `--scrim-stronger` | overlay colours |
| Contextual layers | `--layer-{100,200,contour,page,brand-accent}-{layer,on-layer,font,edge,separator}` | surfaces; overridden in the bundled dark file. Library components only read `--layer-page-{layer,on-layer,font,edge,separator}` (Dialog, Sheet, Menu, Sidebar) |
| Grid | `--grid-{gutter,column,margin}-{xs,sm,md,lg,xl}` | page grid |
| Primitives (never in a component) | `--{pink,grey,yellow,orange,green,red,cherry,indigo,blue,cyan,sage,almond}-{50,100..950}`, `--absolute-{white,pure-white,black,transparent}` | |

Roles and steps that exist (a role does not have every step):

| Role | font | bg | stroke |
| --- | --- | --- | --- |
| primary | dark, base, muted, hovered, pressed, light | base, hovered, pressed, light, lighter, lightest | base, hovered, pressed, light, lighter, muted |
| secondary | base, hovered, pressed, base-alt | base, base-alt, active, light, lighter, lightest | base, muted, dark |
| accent | base, pressed, light, muted | base, base-alt, hover, pressed | base, muted |
| neutral | base, muted, light, disabled, white, black | base, base-alt, hovered, muted, disabled, white | dark, disabled, black, white |
| success, warning, error, info | base, light, muted | base, base-alt, lightest | base, muted |
| cyan, yellow, cherry, indigo | base, muted | base, base-alt | base, muted |

Check `assets/galactik-tokens.css` before using a name that is not in these tables.

## Colour schemes of components

`scheme` on Tag, Badge, Avatar and Bullet takes the same 12 values, default `sage`: `sage`, `almond`, `pink`, `grey`, `yellow`, `cherry`, `indigo`, `cyan`, `success`, `warning`, `info`, `error`. On InputGroup, TextareaGroup and TagInput, `scheme` is `default | success | error`. On Button, `scheme` is `default | neutral` and only affects `tertiary`.

## Tailwind v4 syntax pitfalls

```html
<div class="bg-(--bg-neutral-white) text-(--font-primary-muted) rounded-(--radius-md) p-(--spacing-md) shadow-(--shadow-1)"></div>
<p class="text-(length:--size-sm) leading-(--line-height-sm) font-(--weight-semibold)">...</p>
```

- Use `bg-(--token)` (v4 shorthand), not `bg-[var(--token)]`.
- Font size needs the type hint: `text-(length:--size-sm)`. `text-(--size-sm)` is read as a colour. Colours are plain: `text-(--font-primary-base)`.
- `outline-2` only sets the width: pair it with `outline-solid` or nothing is painted.
- Never `bg-gray-100`, `text-blue-600`, `bg-muted`, `text-muted-foreground`, `ring-focus`: they emit no CSS in an app that does not declare those colours, so the element renders transparent.
- Text on a tinted surface must reach 4.5:1: prefer `--font-neutral-base` over `--font-neutral-muted` at 12px.
- Customise a component through its `class` input (merged with `cn`, clsx + tailwind-merge), not with `!important`.

## Dark mode and theme switch

> **To validate with design:** the dark values changed or added in `assets/galactik-tokens-dark.css` (layer overrides, `--bg-neutral-base-alt`, tonal hue backgrounds, `--bg-primary-lightest`; listed below) are engineering choices made for legibility and contrast. Have the design team validate them before shipping.

Dark overrides in `galactik-tokens-dark.css` sit under `:root.dark` (specificity 0,2,0, so they win over the light values whatever the import order) and only reassign semantic tokens, so no component changes. Galactik has no theme service and no automatic `prefers-color-scheme` detection: the app sets the `dark` class on `<html>`.

- `project-setup.md` has the SSR-safe `ThemeService` (light, dark or system mode, `matchMedia` listener, persistence, class toggled from an `effect`).
- **White flash at startup:** Angular runs after the first paint, so the service alone shows a light page first. The inline script in the `<head>` of `index.html` (also in `project-setup.md`) sets the class before anything is painted, with the same storage key. In a production `ng build` this is not enough: the inlined critical CSS drops the `:root.dark` rules and the first paint is light (verified); set `optimization.styles.inlineCritical` to `false` (`project-setup.md`, section `angular.json`).
- `<meta name="color-scheme" content="light dark">` in `index.html` lets the browser paint its own canvas, scrollbars and form controls in the OS scheme before the CSS has loaded (otherwise a dark-OS user sees a white canvas for the first frames). `:root { color-scheme: light }` and `:root.dark { color-scheme: dark }` in `styles.css` then make native controls follow the app's choice instead of the OS.

The bundled dark file also overrides the contextual `--layer-*` tokens. Keep that block: Dialog, Sheet, Menu and Sidebar paint their surface, text and borders with `--layer-page-*`, so without it they would stay light (and `--layer-page-font` would turn light on a light surface) while the rest of the app is dark. A real production app had to derive these overrides by hand. The same applies to any app page background: use `bg-(--layer-page-layer)` or a `--bg-*` token, never a primitive.

Changes made in the bundled dark file compared with a plain export of the dark theme (keep them if you replace the file). Galactik publishes no token CSS: these files are the reference copy, and their dark values are engineering choices based on computed contrast, **to be validated by design**:
- `--layer-*` overrides added. Measured by re-injecting the light values in dark mode: the Dialog title falls to 1.21:1 (light grey text on a grey-50 surface).
- `--bg-neutral-base-alt` is `--grey-700`. It was `--grey-100`, the same colour as `--font-neutral-white`, which made Tooltip text and grey Badge/Avatar text invisible (measured 1.00:1 with `--grey-100`, 6.63:1 with `--grey-700`) (the grey Bullet dot is a little less contrasted as a result). If you cannot change the token, a scoped workaround for the tooltip only is `.dark tooltip-panel { --bg-neutral-base-alt: var(--font-primary-dark); --font-neutral-white: var(--bg-neutral-white); }` (an inverted tooltip; observed in a real production app).
- `--bg-{cherry,indigo,yellow,cyan}-base-alt` use the `-900` step (the `-500` step measured 2.07:1 yellow, 2.38:1 cherry, 2.83:1 indigo, 3.21:1 cyan under their text; the `-900` step 9.67:1, 10.65:1, 9.24:1, 13.35:1).
- `--bg-primary-lightest` no longer points at the undefined `--sage-975`.

Measured in a real build on 2026-10-28 (Edge 155, computed colours composited over the real backgrounds; every Tag, Badge and Avatar of the 12 schemes in both fills, shell, form, errors, SelectMenu list, Menu, Tooltip, Dialog, Sheet, buttons, hover and focus states). These measurements back the engineering choices above but do **not** replace the design review:
- Dark: every text sample is at least 4.74:1 (lowest: almond Avatar 4.74, pink Tag 4.94, warning Tag 4.97, primary Button and selected Tab 5.16:1). Exceptions: the **hover** state of the primary Button and of a hovered idle Tab, `--font-neutral-white` (grey-100) on `--bg-primary-hovered` (sage-600), is **3.99:1**, below 4.5:1 (no intermediate sage step exists between sage-700 and sage-600, so this needs a design decision); a disabled Button is 4.10:1 (exempt). Input and Select borders are 3.71:1 against the page (3:1 required), the focus rings 9.56:1 and 13.15:1.
- Light: text below 4.5:1 are the active (hovered) SelectMenu option, `--font-primary-muted` 12px on sage-100 (`--bg-primary-lighter`), 4.35:1 (the library's own choice; your own text on that tint should use `--font-neutral-base`), the almond Avatar `fill="primary"` (white 16px on #3d8c69) 4.07:1, the grey Tag `variant="primary"` 4.47:1, and the disabled Button 2.31:1 (exempt).
- The red destructive Button of `composition-patterns.md` measures 6.21:1 (light) and 7.25:1 (dark) in its idle, hover and active states: the claim holds.

Galactik theming is only this: the `dark` class on `<html>` plus the token files. `ThemeStore` of `@sinequa/atomic-angular` is unrelated (it only sets `--theme-<name>` CSS variables for Sinequa themes, not the galactik tokens nor the `dark` class) and is not needed in a standard Galactik app.

## Tokens that may be missing

Some names are used by the library or by other layers but are not design tokens defined in the sheet (checked by a script over the library sources and `assets/*.css`):

- Read by the library and defined in the bundled `galactik-tokens.css`: `--btn-disabled-fg` (text colour of a disabled Button, `var(--font-neutral-disabled)`) and `--line-height-xs` (Kbd `size="xs"`, `var(--line-height-1)`, 14px). They were missing from older sheets (a disabled Button then inherited its parent's text colour): if you use a token file from another source, define them.
- Component hooks with fallbacks, not design tokens (optional overrides): `--sidebar`, `--sidebar-foreground`, `--sidebar-border`, `--sidebar-accent`, `--sidebar-width`, `--sidebar-width-icon`, `--tooltip-max-w`, `--tab-min-width`, `--tab-max-width`.
- Names that other code may expect and that do not exist in the sheet: `--bg-success-lighter`, `--bg-error-lighter`, `--bg-neutral-lightest`, `--font-primary-default`, `--space-sm`, `--icon-2xs` (referenced by the Sinequa search layer), and `--icon-l`, `--radius-full` (expected by a real production app). Use the existing equivalents (`--bg-success-lightest`, `--bg-error-lightest`, `--font-primary-base`, `--spacing-sm`, `--icon-lg`, `--radius-pill`) or define them yourself.
- If a Tailwind utility using a token produces no style, check that the token name exists in `assets/galactik-tokens.css`: an undefined variable silently drops the whole declaration.

## Icons

See `icons.md`.
