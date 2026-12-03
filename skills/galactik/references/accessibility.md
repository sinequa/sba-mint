# Accessibility rules

## Contents

- Names and labels
- Overlays
- Keyboard and focus
- Colour and contrast
- Component-specific traps
- Page structure and testing (axe-core, Playwright)

## Names and labels

1. **Accessible name everywhere.** Components expose `aria-label` as an input aliased on the real attribute (bind it with `[aria-label]="expr"` or a static attribute, **never `[attr.aria-label]="expr"`**: `SidebarTrigger`, `Badge`, `Bullet` and `ResizableHandle` write the attribute from their input in a host binding, so an `[attr.aria-label]` is overwritten with nothing; verified with axe on `sidebarTrigger`, where both triggers lose their name, `button-name` critical; the others read in the library source): `<checkbox aria-label="Select all" />`, `<badge aria-label="3 unread">`. Never invent `label`-style props. Exceptions with a plain name: `Autocomplete` (`ariaLabel`), `RowGrid`/`RowFeed` (`[ariaLabel]`), `Sheet` (`ariaLabel`), `ListItemAction` and `ListItemExpander` (`ariaLabel`).
2. **Selects** use `fieldLabel` (or `aria-label`, or a projected `.select-label` with `SelectLabelDirective` imported). With none of them the select is announced by its value alone. A projected `[selectTrigger]` needs its own `aria-label`.
3. **Icon-only buttons** need `aria-label` (optionally plus `[tooltip]`). Icons themselves are `aria-hidden`. An icon `Badge` needs `aria-label`.
4. **Text inputs**: a `<label for>` is unreliable with `[formField]` (it can rewrite the control id): use `aria-labelledby` pointing at a visible element, or `aria-label`. `TagInput` is named by `aria-label` only. Never wrap a `Switch` in a `<label>`. For a `Switch`, a label that toggles it is the projected text (`<switch>Notify me</switch>`); `aria-labelledby` (an id elsewhere in the template, for a label that must not toggle) and `aria-label` are applied to the inner `<input role="switch">` and take precedence over the projected text. Both are inputs of the component, so they work the same on a `[formField]`-bound switch (verified in a real build on 2026-10-28: `aria-labelledby` lands on the inner `input[role=switch]` with `[formField]`, and a click flips `checked` and emits `checkedChange`).
5. **Native first**: `<button>`, `<a link>`, `<dialog>`; no redundant roles. Do not set ARIA attributes by hand on Tabs, TabList, Tab, TabPanel (`@angular/aria` manages them).

## Overlays

6. **Dialog**: the name comes from `DialogTitle`; `aria-describedby` is not automatic (set an `id` on `DialogDescription` and bind `[attr.aria-describedby]` on `DialogContent`). Set `closeLabel` translated, once on the `<dialog>`.
7. **Sheet** needs a `DialogTitle` in `SheetHeader`, or `ariaLabel` / `labelledby`, otherwise it is announced as a bare "dialog". Translate `closeLabel`.
8. **Tooltips describe, never contain**: no essential or interactive content (use `Popover` or `Dialog`). They open on keyboard focus and close on Escape (first Escape closes the tooltip, the second the enclosing dialog). Do not repeat the `aria-label` text in the tooltip. Put the directive on a wrapper when the button is `disabled`. A **cut-off text** (`truncate`, `line-clamp-*`) hides information, so it needs two paths: a mouse path (`[tooltip]` + `[tooltipDisabled]="!cut.isTruncated()"` with `[truncated]`, so a text that fits gets no redundant tooltip) and a keyboard path (the label is inside a focusable row, so the tooltip never opens: lift the cut on focus with `in-focus-visible:line-clamp-none` or `in-focus-visible:whitespace-normal`). Never move the tooltip to the focusable row: its `aria-describedby` makes a screen reader read the label twice.
9. **Menu items** that toggle use `role="menuitemcheckbox"` / `"menuitemradio"` + `checked`; never a control inside a `MenuItem`.

## Keyboard and focus

10. **Current page**: leave `aria-current` to the router (`routerLinkActive` + `[ariaCurrentWhenActive]="'page'"`); `Link` never sets it.
11. **Keyboard**: Menu, Tabs, Select, Autocomplete, List, Tree, Toggle group and RowGrid/RowFeed follow `@angular/aria` patterns: do not add custom key handlers on top. `ListItemAction` is not focusable (the row is the option): its `keys` trigger it and `description` announces it.
12. **Focus ring** comes from `--stroke-focus`: never remove outlines. Pair `outline-2` with `outline-solid`.
13. **Infinite lists**: use `(endApproached)` (focus-driven) rather than a scroll sentinel, which never fires for keyboard users.

## Colour and contrast

14. **Colour is not the only signal**: pair `scheme="error"` with a text message; a `Bullet` needs a text label or `aria-label`.
15. **Contrast**: control borders use `--stroke-primary-muted` (3:1); text on tinted surfaces must reach 4.5:1 (prefer `--font-neutral-base`). Never hard-code colours.
16. **Motion**: the `Bullet` `pulse` halo and the Sheet animation honour `prefers-reduced-motion`. If you use `animate-pulse` yourself, add `motion-reduce:animate-none`, and never stack it on a pulsing Bullet.

## Component-specific traps

17. `Kbd` combinations: real `<kbd>` elements, accessible name on `KbdGroup`, each key and separator `aria-hidden="true"`.
18. `ResizableHandle`: default `aria-label` "Resize panels" is shared by all handles: give each its own, translated.
19. `[sortable]` lists: the keyboard way is Alt + ↑/↓ on the focused item (it needs `tabindex="0"` on `[sortableItem]`); give `[sortableAnnounce]` a translated sentence or a move is silent.
20. Disabled-looking controls: `Link` `disabled` only blocks interaction, the URL stays reachable; a disabled button shows no tooltip.
21. `SearchBar`: never project a natively `disabled` element into it (it greys out and disables the whole bar). On <= 2.3.0 Enter in its field does not emit `search`, and a `(search)` handler on the host can receive a native `Event`: see "Search field with SearchBar" in `examples.md`.

## Page structure and testing

Checked with axe-core 4 injected through Playwright on a real search app (Sidebar shell, form, results, dialog, toasts) in light, dark and mobile; the only remaining violation came from a Sinequa search component.

21. **`region` on `<Sidebar>`**: a static `aria-label="..."` on `<Sidebar>` is also left on the host element, which has no role, and axe reports the host as content outside a landmark. Bind it instead: `[aria-label]="'Main navigation'"` (the library puts the name on the inner `aside` on desktop and on the drawer dialog on mobile). Other fixes that make axe pass but are heavier: `role="navigation"` on `<Sidebar>`, or wrapping it in `<nav class="contents" aria-label="...">`; `role="complementary"`/an extra `<aside>` wrapper fails `landmark-unique` because the inner `aside` already has that role and name. Give the inner `nav` another name than the Sidebar ("Sections").
22. **Headings**: one `h1` per page (`<h1 class="sr-only">Search</h1>` is fine), then `h2` for result titles. Jumping to `h3` raises `heading-order`, and no `h1` raises `page-has-heading-one` (both reproduced).
23. **Skip link** to the main content, tokenised: `<a href="#content" (click)="$event.preventDefault(); main.focus()" class="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-(--layer-page-layer) focus:p-(--spacing-xs)">Skip to content</a>` and `<main #main id="content" tabindex="-1">`. With `<base href="/">` the bare `href="#content"` reloads the app at `/#content` and focus ends on `body` (verified); the click handler fixes it (no navigation, focus on `main`).
24. **`nested-interactive`** (serious): the facet panel of `@sinequa/atomic-angular` (`aggregation-panel`) puts a checkbox inside a `<summary>`. It is that package's component, not a Galactik one: do not try to fix it with Galactik markup, report it to the atomic-angular side.
25. **Playwright**: a native `<dialog open>` host has no box (0 by 0), so `locator('dialog').isVisible()` is false even when the Dialog is on screen: target `[role="dialog"]` (the `DialogContent`). `ToggleGroup` has no `aria-label` input and axe ignores an unnamed toolbar: assert it with `getByRole('toolbar', { name })`.
