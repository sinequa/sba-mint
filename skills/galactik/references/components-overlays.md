# Components: overlays

Dialog, Sheet, Menu, Popover, Tooltip, floating panels. Checked against the package sources.

## Contents

- Class to import and tag to write
- Dialog and dialogs opened from code
- Sheet
- Menu
- Popover and injectFloatingPanel
- Tooltip

## Class to import and tag to write

Import the class in the `imports` array, write the tag or selector in the template.

| Class to import | Tag / selector in the template |
| --- | --- |
| `DialogComponent` | `<dialog>` (native element) or the `[dialog]` attribute; exportAs `dialog` |
| `DialogContentComponent`, `DialogHeaderComponent`, `DialogTitleComponent`, `DialogDescriptionComponent`, `DialogBodyComponent`, `DialogFooterComponent` | `<DialogContent>`, `<DialogHeader>`, `<DialogTitle>`, `<DialogDescription>`, `<DialogBody>`, `<DialogFooter>` (PascalCase only) |
| `SheetComponent` | `<Sheet>` (PascalCase only; exportAs `sheet`) |
| `SheetHeaderComponent`, `SheetBodyComponent`, `SheetFooterComponent` | `<SheetHeader>`, `<SheetBody>`, `<SheetFooter>`; the title is `DialogTitleComponent` / `<DialogTitle>` |
| `MenuComponent` | `<Menu>` or `<menu>` (exportAs `menu`) |
| `MenuContentComponent`, `MenuItemComponent`, `SubMenuComponent` | `<MenuContent>`, `<MenuItem>`, `<SubMenu>` (exportAs `menuitem`, `submenu`) |
| `MenuTriggerDirective` | `[menuTrigger]` (exportAs `menuTrigger`) |
| `PopoverDirective` (alias `DropdownDirective`) | `[popover]`, `[dropdown]` |
| `TooltipDirective`, `TooltipContentDirective` | `[tooltip]`, `[tooltip-content]` |
| `TruncatedDirective` | `[truncated]` (exportAs `truncated`) |
| `createCallable`, `provideCallable`, `injectCallRef`, `injectFloatingPanel` | functions, no tag |


## Dialog

Selector `dialog` (native element) or `[dialog]` (attribute host with a manual backdrop), exportAs `dialog`. Parts, all in `@sinequa/galactik`: `DialogComponent`, `DialogContentComponent` (`DialogContent`, input `size` `sm` default | `md` | `lg` | `xl`), `DialogHeaderComponent` (`DialogHeader`, input `closeLabel`, renders the close button), `DialogTitleComponent` (`DialogTitle`), `DialogDescriptionComponent` (`DialogDescription`), `DialogBodyComponent`, `DialogFooterComponent`.

- Open with `showModal()` (modal: backdrop, focus trap, Escape). `show()` on a real `<dialog>` is non-modal (no backdrop, no Escape). Also `open()`, `openModal()`, `close(eventType?)`, signal `isOpen`.
- Output `closed` emits a `DialogEvent`: `'dialog-close' | 'dialog-cancel' | 'dialog-confirm' | 'dialog-no' | 'dialog-yes'` (a string, not a boolean). Close with `dialog.close('dialog-confirm')`. Measured values: header close button and Escape emit `dialog-close`; a click on the backdrop does nothing (the Dialog is not scrim-dismissible, unlike `Sheet`).
- `closeLabel` defaults to English "Close". Set it once on the root, `<dialog closeLabel="Fermer">`: every `DialogHeader` inherits it.
- The accessible name comes from `DialogTitle` (wired through `MODAL_LABEL`). `aria-describedby` is not wired: put a static `id` on `<DialogDescription id="confirm-desc">` and bind `[attr.aria-describedby]="'confirm-desc'"` on `<DialogContent>` (it is the element carrying `role="dialog"` and `aria-modal`, not the outer `<dialog>`). `DialogContent` also has a `labelledby` input to point at another title id.
- `DialogContent`, `DialogBody`, `DialogFooter`, `DialogTitle`, `DialogDescription` are bare directives (no template); only `DialogHeader` is a component.
- The projected content is destroyed on close: state held inside a non-callable dialog body resets on reopen. Keep it in the parent or a service.
- The parts are styled by descendant selectors (`.modal-title`, `.modal-body`, `.modal-footer`... under `DialogContent`), which beat a plain utility class put on the part itself (one class against two). To restyle a part, pass the override on the parent's `class` input with the same descendant variant, which tailwind-merge uses to replace the library utility (`<DialogContent class="[&_.modal-title]:text-(length:--size-xl)">`), or use the important modifier (`text-xl!`) as a last resort. `DialogContent` is the whole surface (background, border, radius, shadow, width, position): style it through its `class` and `size`, not through the outer `<dialog>`. `Sheet` works the same way (the `<Sheet>` element is the surface).
- From a sub-component rendered inside a dialog, inject `DIALOG_REF` (has `close(eventType?)`), never `DialogComponent` (circular dependency, `ɵcmp undefined`).

### Opened from code (`createCallable`)

```ts
export const ConfirmDelete = createCallable<{ name: string }, boolean>(ConfirmDeleteDialog);
const ok = await ConfirmDelete.call({ name });
```

- Register `provideCallable()` once in the app providers (otherwise pass `{ injector }` in the call options).
- In the dialog component: `const call = injectCallRef<Props, Result>()`. `CallRef` has `props` (signal of the arguments), `end(result)` (resolves the promise and tears the instance down; no-op if already ended), `ended` (signal, for an exit animation), `index` and `stackSize` (position in the stack).
- `createCallable<P, R>(Component, unmountDelay = 0)`: `unmountDelay` leaves time between `end()` and teardown for an exit animation.
- `X.call(props, options?)`, options: `injector`, `unmountDelay`, `destroyRef`, `container`.
  - `destroyRef`: pass the caller's `DestroyRef`. If the caller is destroyed while the dialog is open, the call ends and the promise resolves `undefined`: check for it after `await`.
  - `container`: pass the nearest `[popover]` ancestor when calling from inside a native `popover="auto"`, otherwise `showModal()` closes that popover (and the dialog with it).
- Stacked callable dialogs: the service adds the host class `atomic-dialog--behind` to every instance but the bottom one, and the library ships no CSS for it. To keep a single backdrop, add `.atomic-dialog--behind dialog::backdrop { background: transparent; backdrop-filter: none; }` (and the same for a manual backdrop element with `[dialog]` hosts).
- `DialogService` is exported (it backs `createCallable`); prefer `createCallable`. Never CDK Dialog.

## Sheet

Modal panel anchored to an edge. Selector `Sheet` only (PascalCase, no lowercase alias), exportAs `sheet`. Parts: `SheetComponent`, `SheetHeaderComponent` (`SheetHeader`, input `closeLabel`), `SheetBodyComponent` (the only scrolling area), `SheetFooterComponent`, and `DialogTitle` for the title. There is no `SheetContent`.

- Inputs: `side` `right` (default) | `left` | `top` | `bottom`; `size` `sm` | `md` (default) | `lg` | `xl` | `full` (a width for left/right: 400, 520, 720, 960px, `100dvw`; a height for top/bottom: 25%, 33%, 50%, 75%, `100dvh`); `labelledby`; `ariaLabel`; `dismissible` (default true; only controls scrim click, Escape still closes); `closeButton` (floating close button, default false); `closeLabel` (default "Close"); `class`. `closeLabel` names the floating close button and is also inherited by the close button of `SheetHeader`: set it once, `<Sheet closeLabel="Fermer">`. `<SheetHeader closeLabel="...">` overrides it for the header button only (same inheritance as `<dialog closeLabel>` for `DialogHeader`).
- Outputs: `closed` (fires when closing starts, value is a `DialogEvent`), `closeEnd` (after the exit animation settles; release state or selection here, not in `closed`).
- Methods `open()`, `showModal()`, `close(eventType?)`, `cancel(eventType?)`; signal `isOpen`. Open it from a template ref: `<button (click)="panel.open()">` + `<Sheet #panel="sheet">`. No `createCallable` for sheets.
- A Sheet needs an accessible name: a `DialogTitle` inside `SheetHeader`, or `ariaLabel`, or `labelledby`.
- Page scroll is locked while a Sheet is open; the projected content is destroyed after the exit animation (state resets on reopen, keep it in the host).
- Dialog vs Sheet: short centered interruption (confirm, 2-3 fields) is a Dialog; long or scrolling content on an edge (filters, details, mobile navigation) is a Sheet.

## Menu

Action menu (kebab, context menu). `Menu` (exportAs `menu`), `MenuContent`, `MenuItem` (exportAs `menuitem`), `SubMenu`, trigger directive `[menuTrigger]` (`MenuTriggerDirective`).

```html
<button variant="tertiary" [iconOnly]="true" aria-label="Actions" [menuTrigger]="menu"><ellipsis-icon /></button>
<Menu #menu="menu" (itemSelected)="onSelect($event)">
  <MenuContent>
    <MenuItem value="edit">Edit</MenuItem>
    <MenuItem value="more" [submenu]="moreSub">More</MenuItem>
    <SubMenu #moreSub="ngMenu">
      <MenuItem value="rename">Rename</MenuItem>
    </SubMenu>
  </MenuContent>
</Menu>
```

- Output `itemSelected` (emits the item `value`). `MenuItem` inputs: `value`, `submenu`, `disabled`, `role`, `checked`. `SubMenu` input `placement` (default `right-start`).
- Template refs: `#menu="menu"` on `Menu` (a bare `#menu` is typed `HTMLElement` and `[menuTrigger]` fails type-checking), and `#moreSub="ngMenu"` on `SubMenu` (not `="submenu"`).
- Toggleable entry: put `role="menuitemcheckbox"` (or `"menuitemradio"`) and `[checked]` on the `MenuItem` itself; never a Checkbox or Switch control inside an item (a `<Switch presentational>` is only an illustration).
- Do not override `display` on `<SubMenu>` through `class` (a closed submenu would render inline).
- Menu is not SelectMenu: an action menu stays a Menu even if it looks like a select.
- Known library bug (`@sinequa/galactik` <= 2.3.0, Edge 155): **Escape does not close a Menu** (the popover stays open and keeps focus on the item: `@angular/aria` calls `preventDefault()` on the keydown, which cancels the browser's popover dismissal; repro: `<button [menuTrigger]="m">` + `<Menu #m="menu"><MenuContent><MenuItem value="a">A</MenuItem></MenuContent></Menu>`, open it, press Escape). Outside click and item selection do close it. Fixed after 2.3.0 (confirmed by running a packed build of the unreleased tree on 2026-10-28; confirm the exact version at release): Escape closes the menu and refocuses the trigger, and with a `SubMenu` open the first Escape closes only the submenu. On <= 2.3.0 do not promise Escape-to-close in specs (outside click works). `Popover`, `Select` and `Autocomplete` already closed on Escape.
- `menuPanelVariants`, `menuContentVariants`, `menuItemVariants`, `menuSeparatorVariants` are exported to give the same surface to a custom floating panel.

## Popover and injectFloatingPanel

- **Popover** (`PopoverDirective`, alias `DropdownDirective`): selectors `[popover]` and `[dropdown]` (`[dropdown]` closes on click by default). Uses the native Popover API: the trigger is a `<button popovertarget="id">` and the panel `<div popover id="id">`. Inputs: `placement` (default `bottom`), `offset` (4), `config`, `lockPosition`, `matchTriggerWidth` (true), `hideWhenTriggerHidden`, `class`; methods `show()`, `toggle()`. A non-button trigger (a div, a context-menu anchor) does not auto-open: call `show()`/`toggle()` from your own handler through a template ref. Import `PopoverDirective` or `DropdownDirective` (same class); the selector you write decides the default `closeOnClick`.
- A floating panel (Popover, Menu, Select list, tooltip) inside an ancestor with CSS containment (`container-type`, i.e. an `@container`, or `contain`, `transform`) can be placed wrongly: such an ancestor becomes the containing block of `fixed` descendants. Prefer the top-layer variants (native `popover`, `topLayer` below, Autocomplete `popup="top-layer"`), which ignore ancestors. Observed in a real production app, not verified here.
- **injectFloatingPanel(options)** (function, call from a constructor or field initializer): keeps a panel next to an anchor with Floating UI. Options: `panel`, `anchor` (functions returning elements), `placement`, `offset`, `flip`, `padding`, `matchAnchorWidth`, `anchorWidthVariable`, `topLayer`. The panel must have `fixed` in its classes; turn on `topLayer` to escape a modal dialog or an `overflow: hidden` ancestor.

## Tooltip

Directive `[tooltip]` (`TooltipDirective`, exportAs `tooltip`). Opens on hover and keyboard focus, closes on Escape, blur and scroll, sets `aria-describedby` while open.

- Inputs: `tooltip` (string or `TemplateRef`), `tooltipPosition` (a Floating UI placement), `tooltipEvent` `hover` | `focus` | `both` (default), `showDelay`, `hideDelay`, `life`, `tooltipOffset`, `autoHide` (default on; off means it closes before the pointer reaches it), `hideOnEscape`, `escape`, `tooltipDisabled`, `tooltipArrow`, `tooltipStyleClass`, `tooltipOptions`. Legacy aliases `tooltip-position`, `tooltip-delay`, `tooltip-duration`, `tooltip-offset`. Rich content: `<ng-template #tip>` with `[tooltip]="tip"`, or a `[tooltip-content]` element.
- A tooltip describes: it never carries essential or interactive content (use Popover or Dialog). On an icon-only button keep `aria-label` and do not repeat the same text in the tooltip.
- A `<button disabled>` is not a reliable anchor: Edge/Chromium 155 still opens the tooltip on pointer hover (verified), but engines that swallow pointer events on disabled controls will not, and a disabled button is never focusable. Put the directive on a wrapper, or use `aria-disabled="true"`.
- The first Escape closes the tooltip and is swallowed (a second one closes the enclosing dialog); `[hideOnEscape]="false"` opts out.
- Same `[tooltip]` selector as `@sinequa/ui`: one library per template.

### Tooltip on a cut-off text: `[truncated]`

`TruncatedDirective` (`[truncated]`, exportAs `truncated`) tells whether an element's text is cut (`truncate` or `line-clamp-*`): `isTruncated()` is a `Signal<boolean>`, measured at render and again on every resize (ResizeObserver, one pixel of slack). Bind its negation to `tooltipDisabled` so the tooltip appears only when it adds something.

```html
<span class="block truncate" truncated #cut="truncated" [tooltip]="label" [tooltipDisabled]="!cut.isTruncated()">{{ label }}</span>
```

- Input `truncated`: CSS selector, relative to the host, of the element that is actually cut; empty = the host. Use it when the cut element is inside a component whose host is never clamped: `<ListItemText truncated=".list-item-text" #cut="truncated" [tooltip]="label" [tooltipDisabled]="!cut.isTruncated()">` with `class="[&_.list-item-text]:line-clamp-2"`.
- Mouse only: a tooltip opens on the focus of its host, and a label inside a list row is not focusable (the row is). For the keyboard, lift the cut while the row has the focus: `in-focus-visible:[&_.list-item-text]:line-clamp-none` on the `ListItemText`, `in-focus-visible:whitespace-normal` on a one-line `truncate`. Do not move `[tooltip]` onto the row (`aria-describedby` would read the label twice). The full text is always in the DOM, so a screen reader reads it whole.
- Not available before the release that adds it: check the installed `@sinequa/galactik` exports `TruncatedDirective` before using it.
