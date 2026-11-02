# @sinequa/galactik

This page is a short summary. For anything beyond it (component inputs and pitfalls, the token files (shipped in that skill's `assets/` folder) and which token to pick, forms, dialogs, sidebar and tabs examples, dark mode, Figma-to-code), use the dedicated `galactik` skill: `npx skills add sinequa/sba-mint --skill galactik`.

Pure presentation library built on `@angular/aria`, `@floating-ui/dom` and `class-variance-authority`, styled with Tailwind v4 utilities that read CSS design tokens. Requires Angular ^22, `@angular/aria ^22.2`, `cn ^0.2.5`.

```bash
npm install @sinequa/galactik @angular/aria cn
```

## Tokens

Galactik ships **no CSS**. The app declares the token custom properties once under `:root` (the Galactik token files; dark overrides are scoped under `.dark`) and imports them right after Tailwind. Style only with tokens: `bg-(--bg-primary-base)`, `text-(--font-primary-muted)`, `size-(--row-height-xs)`. Never shadcn utilities or raw Tailwind colors.

## Main exports (see public-api.ts)

- Actions: `ButtonComponent` (`<button variant="primary" size="md">`), `ToggleComponent`, `ToggleGroupComponent`, `LinkComponent`.
- Form controls: `InputComponent` (`<input-group>` + `InputControlDirective`, attribute `input-control`), `TextareaComponent`, `CheckboxComponent`, `RadioComponent`, `SwitchComponent`, `SelectComponent`, `AutocompleteComponent`, `TagInputComponent`, `SearchInputComponent`, `SearchBarComponent`.
- Display: `TagComponent`, `BadgeComponent`, `BulletComponent`, `KbdComponent`, `AvatarComponent`.
- Lists and navigation: `ListComponent`, `TreeComponent`, `RowGridComponent`, `RowFeedComponent`, `TabsComponent`, `MenuComponent` (+ `MenuTriggerDirective`), `SidebarComponent`.
- Overlays: `DialogComponent` family, `SheetComponent`, `PopoverDirective`, `TooltipDirective`, `TruncatedDirective` (`[truncated]`: tooltip only when a text is cut off), `injectFloatingPanel`.
- Layout: `ResizablePanelGroupComponent`, `ResizablePanelComponent`, `ResizableHandleComponent`.
- Services: `BreakpointObserverService`. The icon catalogue is re-exported from the entry point.

## Dialogs opened from code

`createCallable`, `provideCallable`, `injectCallRef`, `CallRef` (same model as the `ngx-call` library). Register `provideCallable()` once in the app providers.

```ts
@Component({
  /* imports: DialogComponent, DialogContentComponent, ... */
  template: `<dialog #dialog="dialog" (closed)="call.end($event === 'dialog-confirm')"> ... </dialog>`,
})
class ConfirmSaveDialog {
  protected readonly call = injectCallRef<{ name: string }, boolean>();
  private readonly dialog = viewChild.required(DialogComponent);
  constructor() { afterNextRender(() => this.dialog().showModal()); }
}
export const ConfirmSave = createCallable<{ name: string }, boolean>(ConfirmSaveDialog);

const ok = await ConfirmSave.call({ name });
```

## Gotchas

- Menu: declare the template ref with exportAs (`#menu="menu"`), otherwise it is typed as `HTMLElement` and `[menuTrigger]="menu"` fails type-checking.
- Accessible name: input `ariaLabel` aliased to `aria-label`.
- The Select's empty state is `null` (type bound form fields `T | null`).
- `[tooltip]` uses the same selector as the old `@sinequa/ui`: one library per template.
- Component docs: one page per component in the Galactik documentation (form, overlay, navigation, ...). See also the `galactik` skill.
