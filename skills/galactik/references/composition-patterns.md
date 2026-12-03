# Composition patterns

How to assemble screens from Galactik components. Snippets are in `examples.md`.

## Contents

- Screen skeleton
- Forms
- Dialogs and panels
- Danger zone
- Destructive actions
- Navigation without a router, Sidebar and Tabs
- Lists, tables, empty states, loading, feedback
- Toasts
- Responsive
- Internationalisation
- Theme switch
- From Figma to code
- Business layer

## Screen skeleton

Plain Tailwind for layout (`flex`, `grid`, `gap-(--spacing-md)`), tokens for colour and spacing, Galactik for every interactive piece. Page background `bg-(--layer-page-layer)` and text `text-(--font-primary-base)`: both flip in dark mode with the bundled dark token file (never a primitive such as `--grey-50`, and keep the `--layer-*` block of that file, which Dialog, Sheet, Menu and Sidebar rely on). `Sidebar` for application navigation with `main` as `[sidebarInset]`, `Tabs` for sections of one page, `ResizablePanelGroup` for split views (list on the left, preview on the right). Complete shell: "App shell" in `examples.md`.

## Forms

- Compose `InputGroup` + `input[input-control]`, `TextareaGroup`, `SelectMenu`, `Checkbox`, `Radio`, `Switch`, `TagInput`, `SearchInput`. There is no FormField or Label component: write your own `<span>` or `<label>` styled with tokens and name the control with `aria-labelledby` or `aria-label`.
- Bind with Angular 22 Signal Forms (`@angular/forms/signals`): one `form()` field tree per form, rules in the schema callback (`required`, `email`, `minLength`...), `<form [formRoot]="f">` with `submission.action` declared in `form()` options, controls bound with `[formField]="f.name"` (import `FormRoot`, `FormField`). No `FormsModule`/`ngModel`, no reactive forms.
- `<form [formRoot]>` already sets `novalidate`, prevents the native submit and calls the `submission.action` of the field tree: do not add `novalidate`, `(submit)` or `preventDefault()`, and do not rely on native `required`/`min` attributes (rules live in the schema).
- Never write `undefined` to a field (orphan field error `NG01902`); a SelectMenu field is `T | null`, initial `null`.
- Do not disable the submit button while the form is invalid: it blocks Enter-submit and hides the errors. Show errors after the field is touched.
- Error state: `scheme="error"` on the group plus a visible text message (colour alone is not enough); success `scheme="success"`.
- Submit button: `<button variant="primary" size="md" type="submit">`; secondary action `variant="secondary"`; destructive confirmations go through a Dialog.
- Free-text lists: `TagInput` (blur adds the typed word; call `commit()` only before a submit that starts while the field has the focus, see `components-forms.md`). Fixed options: `SelectMenu`. Backend search with chips: `Autocomplete`. Exclusive choice shown as pills: `ToggleGroup`.
- Radio only models one boolean: build a group with a shared `name` and your own state, or prefer `SelectMenu` or `ToggleGroup`.

## Dialogs and panels

- Confirmation or short form: `Dialog` through `createCallable` + `injectCallRef`, `await` the result (details in `components-overlays.md`). Never CDK Dialog.
- Filter drawer, details, mobile navigation: `Sheet` (`SheetHeader` > `DialogTitle`, `SheetBody` the only scrolling area, `SheetFooter`).
- Row actions: `<button variant="tertiary" [iconOnly]="true" aria-label="Actions" [menuTrigger]="menu">` + `<Menu #menu="menu">`.
- Hint on an icon button: `[tooltip]="'Delete'"` in addition to `aria-label`.
- Label that can be cut (`truncate`, `line-clamp-2`): `truncated #cut="truncated" [tooltip]="label" [tooltipDisabled]="!cut.isTruncated()"` (tooltip only when cut), plus `in-focus-visible:line-clamp-none` so a keyboard user reads it whole (`components-overlays.md`, Tooltip).
- State inside a Dialog body or a Sheet is destroyed on close: keep it in the host component or a service.

## Danger zone

A "danger zone" (delete the account, reset everything) is a **container**, not a red trigger: `rounded-(--radius-lg) border border-(--stroke-error-base) bg-(--bg-error-lightest) p-(--spacing-lg)`, title in `text-(--font-error-base)` (semibold), description in `text-(length:--size-sm) text-(--font-neutral-base)`, and an icon such as `triangle-alert`. The trigger inside stays a normal `secondary` button (with a `trash-icon`): the red is carried by the zone, and the irreversible step by the confirmation Dialog below (confirm button labelled with the verb). Text contrast on `--bg-error-lightest`, computed from the token values: `--font-neutral-base` 9.91:1 in light and 10.71:1 in dark, `--font-error-base` 10.06:1 and 8.62:1, `--font-neutral-muted` 5.07:1 and 7.09:1. **Which one to use:** when the request or the design names a "danger zone" (a titled area that groups the irreversible actions), build this container. When the destructive action is just one more setting row among others in a settings panel, use the row of `settings-screen.md` with the red-recoloured `secondary` button instead, no container. Both end with the confirmation Dialog.

## Destructive actions

Button has no destructive or danger variant (variants: `primary`, `secondary`, `tertiary`, `accent`, `light-accent`, `none`). Do not invent `variant="danger"`. Convention: the trigger is a normal `secondary` or `tertiary` button (often with a `trash-icon`), and the severity is carried by a confirm Dialog (`createCallable`) whose title and text name the consequence ("Delete 3 documents?") and whose confirm button is `variant="primary"` labelled with the verb ("Delete"), next to a `secondary` Cancel. If the design requires a red button, override it through the `class` input, which is merged after the variant (tailwind-merge replaces the conflicting utilities of the same state): `<button variant="primary" class="bg-(--bg-error-base) enabled:hover:bg-(--bg-error-base) enabled:hover:brightness-90 enabled:active:bg-(--bg-error-base)">Delete</button>`. Verified in a real build on 2026-10-28 (computed styles, Edge 155): the background stays `rgb(173, 55, 57)` at rest, on hover, on press and on focus (tailwind-merge replaced the variant's hover and active backgrounds), only `filter: brightness(0.9)` is added on hover. Contrast of the button text (`--font-neutral-white`) on `--bg-error-base` measured 6.21:1 in the light theme (white on #ad3739) and 7.25:1 in the dark theme (#e2e5e9 on #852527), both above 4.5:1. `enabled:hover:brightness-90` only darkens the background, so contrast does not drop.

## Navigation without a router, Sidebar and Tabs

- `a[sidebarItem]` is for navigation destinations (with `routerLink` + `routerLinkActive` + `[ariaCurrentWhenActive]="'page'"`). `button[sidebarItem]` (add `type="button"`) is for an action (open a menu, a dialog) or for switching a section of the same page when there is no router.
- The current-page highlight is driven by the native attribute `aria-current="page"` (the value must be `page`). Without the router, set it yourself: `[attr.aria-current]="section() === 'profile' ? 'page' : null"`, and update the signal in `(click)`.
- Mobile: below 768px the Sidebar (its own trigger included) is inside a drawer that starts closed, so an external `button[sidebarTrigger][sidebar]` is required to open it (details in `components-navigation-display.md`).
- Linking Sidebar and Tabs: keep one signal holding the section id, bind `[(selectedTab)]="section"` on `TabList` (the `value` of each `Tab` and `TabPanel` is the section id) and set the same signal from the Sidebar buttons. Both stay in sync in each direction. See "Sidebar and Tabs without a router" in `examples.md`.

## Lists, tables, empty states, loading, feedback

- Selectable or navigable lists: `List` (`value` is an array). Rich rows or cards: `RowFeed` (cards) or `RowGrid` (several focusable controls per row); infinite scroll with `(endApproached)` + `[busy]`. Hierarchies: `Tree`.
- Tabular data: native `<table>` styled with tokens (for example muted header text `text-(--font-primary-muted)` and row borders `border-(--layer-page-edge)`). Galactik has no Table component.
- Empty state: no dedicated component. A bare line of text reads as an error or a bug, so compose four things: an **icon on a pastel tile** (one accent per feature, so each list is recognisable at a glance), a short **title** that says what is missing, one **hint line** that says how to fill the list (« Save a search from the search bar to find it again here »), and a primary `Button` when the user can fix the emptiness right there. Built-in empty texts: SelectMenu `noOptionsText`, Autocomplete `noResultsText`. The pattern the Atomic Angular lists use:

  ```html
  <div class="flex flex-col items-center gap-(--spacing-xs) py-(--spacing-xs) text-center">
    <span class="inline-flex size-12 items-center justify-center rounded-(--radius-md) bg-(--bg-info-base-alt) text-(--font-info-muted) [&_svg]:size-6 [&_svg]:opacity-80" aria-hidden="true">
      <history-icon />
    </span>
    <p class="m-0 text-(length:--size-base) leading-(--line-height-3) font-semibold text-(--font-neutral-base)">No recent searches yet</p>
    <p class="-mt-(--spacing-2xs) m-0 max-w-prose text-(length:--size-sm) leading-(--line-height-2) text-(--font-neutral-muted)">Your latest searches will appear here.</p>
  </div>
  ```

  - The tile is decoration: `aria-hidden="true"` on it, the message alone carries the meaning. The icon is the one of the feature (the same as in its rows), never a generic one.
  - Colours: tile = a light tint, icon = a stronger tint of the same family, **semantic tokens only** (they follow dark mode, a primitive such as `--yellow-100` or `--pink-200` does not): `--bg-yellow-base-alt` + `--font-yellow-muted`, `--bg-indigo-base-alt` + `--font-indigo-muted`, and the status families `--bg-info-base-alt` + `--font-info-muted` (blue), `--bg-accent-base-alt` + `--font-accent-muted` (pink), `--bg-success-base-alt` + `--font-success-muted` (green), `--bg-warning-base-alt` + `--font-warning-muted` (orange). Teal has no semantic pair: pick one of the six above rather than a primitive. (`error` has one too, but red is not for an empty list.)
  - The hint is one sentence, imperative or descriptive, never a repeat of the title; it states the way to fill the list, not a generic « nothing here ». It sits close to its title (`-mt-(--spacing-2xs)` cancels most of the flex gap that separates the tile from the text) and is a real `<p>`, translated like the title — `--font-neutral-muted` on the page background measures 5.45:1, above the 4.5:1 of small text. Omit it where the list is filled by something the user cannot do from there.
  - Text colour `text-(--font-neutral-base)`, never a raw Tailwind colour (`text-neutral-500`, `text-gray-*`): it emits no CSS in an app that does not declare it. Do not repeat the message in an `aria-label`, and do not put the pastel tile in the tab order.
- Loading: Autocomplete shows its own spinner and `searchingText`; RowFeed has `busy`; otherwise use the `spinner` or `loading-circle` icon next to a text. There is no Skeleton component.
- Feedback: there is no Toast or Alert component. Inline status uses a banner built from tokens (`bg-(--bg-error-base-alt) text-(--font-error-base)`, same for success, warning, info) with `role="alert"` for errors. Transient toasts: see "Toasts" below.
- Status labels: `Badge` for counters, `Tag` for categories, `Bullet` for a colour dot always paired with text.

## Toasts

Galactik has no toast component. In a Sinequa search app the libraries only emit a `notification` event on `window`: the app must render it (bridge example: the `atomic-angular` skill, reference `notifications-theming.md`). A toast library is the usual choice. A real production app uses `sonner-a11y` (observed, not verified here):

- It renders in a shadow root, which does not see the `dark` class of `<html>`: pass its theme explicitly and update it from a `MutationObserver` on the class attribute of `document.documentElement`.
- Style it through its `--sonner-*` CSS variables, mapped to Galactik tokens (for example background `--layer-page-layer`, text `--layer-page-font`, border `--layer-page-edge`); the variables cross the shadow boundary, the utility classes do not.
- Enable its `richColors` option (`richColors: true`), otherwise every toast type renders grey.

### Toast colours: tokens only

The "tokens only" rule applies to toasts too (no `bg-red-100`, no hex). A toast rendered in your own light DOM (not in a shadow root) flips with the `dark` class by itself when it uses these semantic tokens. For the toaster code that listens to the `notification` event, see the `atomic-angular` skill: do not copy it here.

| Type (`role`) | Background | Text | Border | Text contrast light / dark | Border vs toast background light / dark |
| --- | --- | --- | --- | --- | --- |
| `error` (`alert`) | `bg-(--bg-error-base-alt)` | `text-(--font-error-base)` | `border-(--stroke-error-base)` | 7.14 / 7.14 | 5.84 / 5.65 |
| `warning` (`status`) | `bg-(--bg-warning-base-alt)` | `text-(--font-warning-base)` | `border-(--stroke-warning-base)` | 5.67 / 4.97 | 4.47 / 4.38 |
| `info` (`status`) | `bg-(--bg-info-base-alt)` | `text-(--font-info-base)` | `border-(--stroke-info-base)` | 8.48 / 8.48 | 6.70 / 5.73 |
| `success` (`status`) | `bg-(--bg-success-base-alt)` | `text-(--font-success-base)` | `border-(--stroke-success-base)` | 8.77 / 9.28 | 6.04 / 5.77 |

Shape and elevation: `rounded-(--radius-sm) border p-(--spacing-xs) shadow-(--shadow-2)`. Checked on 2026-10-28: the 12 token names (and `--shadow-2`, `--radius-sm`, `--spacing-xs`) exist in `assets/galactik-tokens.css` and the four status roles are overridden in `assets/galactik-tokens-dark.css` (a script listed every `--name` used by the toaster classes: none undefined). Contrasts were measured in a real browser on rendered toasts (title, description and close button share the text colour), all at or above 4.5:1 for text (lowest 4.97) and 3:1 for the border (lowest 4.38). The toast surface itself is only 1.2:1 to 2.3:1 against the page: the border is what separates it, keep it. Prefer `--font-<role>-base` over `--font-<role>-muted` or `-light` on that surface.

## Responsive

Tailwind breakpoints (`md:` is 768px) for pure layout. `BreakpointObserverService.isMobile()` (below 768px, the exact negation of `md`) only to choose a component, a placement or a size (for example a Sheet instead of a side panel). Sidebar switches to a drawer on its own below 768px; give it a second trigger outside the panel.

## Internationalisation

Galactik translates nothing. Pass translated strings to the inputs that carry built-in English text: `closeLabel` (set once on `<dialog>`, on `SheetHeader`/`Sheet`), `clearLabel`, `sendLabel`, `removeLabel`, `addLabel`, `addedLabel`, `removedLabel`, `noOptionsText`, `noResultsText`, `searchingText`, `errorText`, `openWindowLabel`, `placeholder`, the `aria-label` of `ResizableHandle`, `ListItemAction` `description`. Use your app's i18n (signals, Transloco...) to feed them. Flags exist as icons (`flag-english`, `flag-french`, `flag-german`) for a language switcher.

## Theme switch

The `dark` class on `<html>` plus the token files: `project-setup.md` has the SSR-safe ThemeService (light / dark / system, persistence) and the inline `index.html` script that prevents the white flash; `tokens-theming.md` explains the fixes bundled in the dark token file (to validate with design).

## From Figma to code

- Colours: never copy a hex value. Find the role (background, text, border) and the step, then use the semantic token (`--bg-*`, `--font-*`, `--stroke-*`) from `tokens-theming.md`.
- Spacing, radius, type: map to the nearest token (`--spacing-*`, `--radius-*`, `--size-*`, `--icon-*`, `--row-height-*`); mind that `--spacing-sm` is 10px and sits between `2xs` (8) and `xs` (12).
- Component props: Figma `scheme` maps to the `scheme` input with the same names; Figma `style` maps to `fill` on Badge, Avatar and Bullet and to `variant` on Tag; `Tag`, `Link` and `Toggle` also accept `small`/`medium` as aliases of `sm`/`md`; `Avatar` and `Switch` use only the long names (`xsmall|small|medium|large`, `small|xsmall`); `Badge`, `Kbd`, `Bullet` use `xs|sm|md`.
- Use the component that matches the role (see "Choosing a component" in SKILL.md) instead of rebuilding a look with utilities.

## Business layer

Search results, facets, auth, preview and workspaces belong to `@sinequa/atomic-angular`: compose its components instead of rebuilding them (see the `atomic-angular` skill, installed with `npx skills add sinequa/sba-mint --skill atomic-angular`).
