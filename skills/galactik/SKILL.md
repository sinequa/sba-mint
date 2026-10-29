---
name: galactik
description: Build Angular 22 interfaces with the Galactik design system (@sinequa/galactik) - buttons, form controls, dialogs, sheets, menus, tabs, sidebar, lists, tags and badges - styled with Galactik CSS tokens (--bg-primary-base, --font-primary-muted, --stroke-focus) on Tailwind v4 and @angular/aria. Trigger when the user builds or edits screens, forms, dialogs or navigation in a Galactik or Sinequa Angular app, imports @sinequa/galactik, chooses a Galactik component or token, themes it (dark mode), or converts a Figma design to Galactik code. For Sinequa search features (queries, facets, authentication, preview) use the atomic-angular skill instead.
---

# galactik

`@sinequa/galactik` is the Angular 22 **presentation** library of the Galactik design system. Built on `@angular/aria`, `@floating-ui/dom` and `class-variance-authority`, styled with Tailwind v4 utilities that read CSS design tokens.

## Hard rules

- Galactik is **pure presentation**: no business logic, no HTTP, it never imports `@sinequa/atomic-angular`. Search, auth, facets and preview belong to `@sinequa/atomic-angular` (use the `atomic-angular` skill: `npx skills add sinequa/sba-mint --skill atomic-angular`).
- If a symbol is not exported by `@sinequa/galactik`, it does not exist. Import from `@sinequa/galactik` only, never deep-import. Not available: Table, Toast, Alert, Skeleton, Spinner component, EmptyState, FormField/Label, Card, Breadcrumb, DatePicker (alternatives: `references/composition-patterns.md`).
- Style **only with galactik tokens**: `bg-(--bg-primary-base)`, `text-(--font-primary-muted)`, `p-(--spacing-md)`. Never raw Tailwind colors (`bg-gray-100`), shadcn utilities (`bg-muted`, `text-muted-foreground`), hard-coded hex, or `bg-[var(--x)]` (use `bg-(--x)`). Font sizes need the type hint: `text-(length:--size-sm)`.
- Never `@sinequa/ui` (legacy). Many names collide (`Button`, `Checkbox`, `Tabs`, `Dialog`, `Sheet`, `[tooltip]`...): one library per template.

## Setup

```bash
npm install @sinequa/galactik @angular/aria cn tailwindcss @tailwindcss/postcss postcss
```

Galactik ships **no CSS**. `references/project-setup.md` has the complete final files (`.postcssrc.json`, `styles.css` in the right order, `index.html`, `main.ts`, `app.config.ts`, `ThemeService`): start from them. The rules behind them:

- **`.postcssrc.json` at the project root**: `{"plugins":{"@tailwindcss/postcss":{}}}`.
- Copy `assets/galactik-tokens.css` (and optionally `assets/galactik-tokens-dark.css`) next to `styles.css`. `styles.css` order: `@layer` order statement, then all `@import`s (tailwindcss, tokens light then dark), then `@source`, then `@font-face`. **`@source "../node_modules/@sinequa/galactik";` is required** (Tailwind v4 ignores node_modules; if styles are missing, check this first).
- The library does **not** load the font: add Hanken Grotesk (`@font-face`), or the app renders in the system font.
- `provideCallable()` goes with the bootstrap providers in `app.config.ts` to open dialogs from code.
- Dark mode = the `dark` class on `<html>` + the dark token file, set by an inline script in `index.html` before Angular boots (else a white flash). In a production build also set `optimization.styles.inlineCritical: false` in `angular.json` (default inlined critical CSS drops the `:root.dark` rules: light first paint, verified). No theme service. The dark values changed in the bundled file (layers, grey chip, tonal hues) are engineering choices: have design validate them.

## Components

Every component is standalone: import the **class** in the `imports` of the component that uses it, then write its **tag** (the class and the tag differ: `SelectComponent` is `<SelectMenu>`, `SheetComponent` is `<Sheet>`). The class-to-tag table is at the top of each `components-*.md`. Directives (`button`, `a[link]`, `[menuTrigger]`...) apply only to the template of the component that imports them.

| Category | Components (tag / selector) | Reference |
| --- | --- | --- |
| Actions | `ButtonComponent` (`button`), `LinkComponent` (`a[link]`), `ToggleComponent`, `ToggleGroupComponent` | forms |
| Text fields | `InputComponent` (`input-group` + `input[input-control]`), `TextareaComponent`, `SearchInputComponent`, `SearchBarComponent`, `TagInputComponent` | forms |
| Choice controls | `CheckboxComponent`, `RadioComponent`, `SwitchComponent`, `SelectComponent` (`SelectMenu`), `AutocompleteComponent` | forms |
| Overlays | `DialogComponent` family, `SheetComponent` (`Sheet`), `MenuComponent` family, `PopoverDirective`, `TooltipDirective` (`[tooltip]`), `injectFloatingPanel` | overlays |
| Navigation | `TabsComponent` family, `SidebarComponent` (`Sidebar`) | navigation-display |
| Lists | `ListComponent`, `TreeComponent`, `RowGridComponent`, `RowFeedComponent` | navigation-display |
| Display | `TagComponent`, `BadgeComponent`, `BulletComponent`, `KbdComponent`, `AvatarComponent`, icons (`<check-icon />`) | navigation-display, icons |
| Layout, services | `ResizablePanelGroupComponent` (+ Panel, Handle), `BreakpointObserverService` | navigation-display |

References: `references/components-forms.md`, `components-overlays.md`, `components-navigation-display.md`, `icons.md` (130 icons).

## Choosing a component

- Action menu (kebab, right click) -> `Menu`. Pick from options -> `SelectMenu`. Never swap one for the other.
- Fixed synchronous options -> `SelectMenu`; debounced backend search with chips -> `Autocomplete`; free list of words -> `TagInput`.
- Short centered interruption (confirm, 2-3 fields) -> `Dialog`; long or scrolling content on an edge (filters, details, mobile nav) -> `Sheet`.
- Counter or status on another element -> `Badge`; read-only category label -> `Tag`; colour dot -> `Bullet`.
- Standalone pill search with submit -> `SearchBar`; search field inside a form -> `SearchInput`.
- Binary immediate setting -> `Switch`; independent 0..n choices -> `Checkbox`; exclusive choice -> `Radio` or `ToggleGroup`.
- Rows with one or no action -> `List`; cards or several controls per row -> `RowFeed` / `RowGrid`; hierarchy -> `Tree`.
- Icon-only button: `<button variant="tertiary" [iconOnly]="true" aria-label="..."><trash-icon /></button>`; avoid `variant="none"` (disables all styling). No destructive variant: confirm in a Dialog with a `primary` button labelled with the verb.
- Sidebar entry: `a[sidebarItem]` + router for destinations, `button[sidebarItem]` for actions or router-less sections (set `aria-current="page"` yourself). Below 768px the Sidebar is a closed drawer: add an outside `button[sidebarTrigger][sidebar]` to open it.

## Composing a screen

1. Lay out with plain Tailwind (`flex`, `grid`, `gap-(--spacing-md)`) and tokens (page `bg-(--layer-page-layer)`, text `text-(--font-primary-base)`, both flip in dark mode): `Sidebar` for app navigation, `Tabs` for sections, `ResizablePanelGroup` for split views.
2. Build forms from `InputGroup`, `SelectMenu`, `Checkbox`, `Switch`, bound with Angular 22 Signal Forms (`@angular/forms/signals`: `form()` field tree, `<form [formRoot]>`, `[formField]` on controls; no `FormsModule`/`ngModel`).
3. Open modals with `createCallable` + `injectCallRef` and `await` the result. Never CDK Dialog.
4. Keep state and services out of presentation components (data in via inputs, events out via outputs/models; `inject()`). Translate every built-in string (`closeLabel`, `clearLabel`, `noOptionsText`...): no i18n layer.

## Accessibility

Native elements first; every control needs an accessible name (`aria-label` on icon-only buttons, `fieldLabel` on selects); a `Sheet` needs a `DialogTitle` or `ariaLabel`; tooltips describe, never carry essential content; leave `aria-current` to the router; colour is never the only signal. Rules: `references/accessibility.md`.

## Common mistakes

- `#menu` instead of `#menu="menu"` on a `Menu` ref (typed `HTMLElement`, `[menuTrigger]` fails); submenu refs are `#sub="ngMenu"`.
- `Tabs` rendered with no layout: add `class="flex flex-col"`. `Sheet` and `Sidebar` have no lowercase tag: write `<Sheet>`, `<Sidebar>`. `<TabPanel preserveContent>` does not compile: write `[preserveContent]="true"`.
- A template that imports `ButtonComponent` also styles every native `button[sidebarItem]` as a primary Button (unreadable items): add `variant="none"` to them. A bare `button[sidebarTrigger]` has no style: give it `variant="tertiary" [iconOnly]="true"`.
- `aria-label` is an input of `sidebarTrigger`, `Badge`, `Bullet`, `ResizableHandle`: write `[aria-label]="..."` or a static attribute, never `[attr.aria-label]` (the button stays nameless, axe `button-name`). `<Sidebar [aria-label]="'...'">` as a binding too (a static attribute triggers axe `region`). `ToggleGroup` has no `aria-label` input: a plain attribute names it.
- `SearchBar` on galactik <= 2.3.0: Enter in the field does not emit `search`, and `(search)` on the host can receive the native `Event` (`[object Event]`). Use `(keydown.enter)="go(draft())"` and a handler `go(text: unknown) { if (typeof text !== "string") return; ... }` (`examples.md`).
- Select empty value is `null`, never `undefined` (orphan field error `NG01902`): type fields `T | null`. `value` is the option object itself: object options need stable `[key]` and `[label]` functions (example in `references/examples.md`).
- Injecting `DialogComponent` in a sub-component of a dialog: inject `DIALOG_REF`. Dialog and Sheet bodies are destroyed on close: keep state in the host.
- `<form [formRoot]>` already sets `novalidate` and handles submit: no `(submit)`, `preventDefault()` or `novalidate`.
- Releasing a Sheet's state in `(closed)`: use `(closeEnd)`. `await X.call()` after the caller is destroyed: pass `{ destroyRef }`. Dialog called from inside a native popover: pass `{ container }`.
- `[readonly]` on a textarea (use `[attr.readonly]`); `<label for>` with `[formField]` (use `aria-labelledby`); `ToggleGroup` re-click empties a single selection.
- `Radio` models one boolean, not the group; `Switch` and `Radio` do not stop click propagation in a clickable row (`Checkbox` does).
- Tooltip on a `disabled` button depends on the engine's pointer events (it opens in Chromium): wrap it or use `aria-disabled`. `Menu` does not close on Escape on <= 2.3.0 (click outside; fixed after, confirm the exact version at release). `iconOnly` buttons are circles. Dialog parts are styled by descendant selectors: override them from `DialogContent`'s `class`, not on the part.
- `ListItem` without `value`; `ListItemAction` without `stopPropagation`. `aria-describedby` of a Dialog is manual (on `DialogContent`).
- Inventing inputs or components (check the references or the `.d.ts`); putting search or auth logic in a galactik-based component (use `atomic-angular`).

## References

- `references/components-forms.md` (also the outputs and models table), `components-overlays.md`, `components-navigation-display.md`, `icons.md`: selectors, inputs, outputs, pitfalls
- `references/tokens-theming.md`: setup, which token to pick, Tailwind syntax, dark mode
- `references/composition-patterns.md`: screens, forms, lists, feedback (toast colour tokens), responsive, i18n, Figma
- `references/project-setup.md` (final setup files), `references/accessibility.md` (a11y rules, axe: landmarks, headings, skip link), `references/examples.md` (copy-ready code: dialog, menu, Sidebar + Tabs shell with skip link, theme ToggleGroup, SearchBar, object-option Select, Signal Forms form, Sheet), `assets/` (token CSS)
