# Examples

Copy-ready snippets. Every import comes from `@sinequa/galactik`.

## Contents

- Application bootstrap (see project-setup.md)
- Buttons
- Confirmation dialog opened from code
- Action menu
- App shell with Sidebar and Tabs
- Sidebar and Tabs without a router
- Theme switch with ToggleGroup
- Search field with SearchBar
- Select with object options (code and label)
- Form with Signal Forms
- Filter drawer with Sheet
- Field error message
- Form inside a Sheet
- Field block with a visible label

## Application bootstrap

The complete files (`.postcssrc.json` at the project root, `styles.css`, `index.html`, `main.ts`, `app.config.ts` with `provideCallable()`, SSR-safe `ThemeService`) are in `project-setup.md`. Callable dialogs need nothing else: no module, no host element, no `<router-outlet>`; `provideCallable()` is registered with the bootstrap providers, before any app initializer that could open a dialog.

## Buttons

```ts
import { Component } from "@angular/core";
import { ButtonComponent, TrashIcon } from "@sinequa/galactik";

@Component({
  selector: "button-row",
  imports: [ButtonComponent, TrashIcon],
  template: `
    <div class="flex flex-wrap items-center gap-(--spacing-xs)">
      <button variant="primary" size="md">Save</button>
      <button variant="secondary">Cancel</button>
      <button variant="tertiary" [iconOnly]="true" aria-label="Delete"><trash-icon /></button>
    </div>
  `,
})
export class ButtonRow {}
```

## Confirmation dialog opened from code

```ts
import { afterNextRender, Component, viewChild } from "@angular/core";
import {
  ButtonComponent, createCallable, DialogBodyComponent, DialogComponent, DialogContentComponent,
  DialogDescriptionComponent, DialogFooterComponent, DialogHeaderComponent, DialogTitleComponent, injectCallRef,
} from "@sinequa/galactik";

@Component({
  selector: "confirm-save-dialog",
  imports: [ButtonComponent, DialogComponent, DialogContentComponent, DialogHeaderComponent, DialogTitleComponent,
    DialogDescriptionComponent, DialogBodyComponent, DialogFooterComponent],
  template: `
    <dialog #dialog="dialog" closeLabel="Close" (closed)="call.end($event === 'dialog-confirm')">
      <DialogContent size="sm" [attr.aria-describedby]="'confirm-save-desc'">
        <DialogHeader>
          <DialogTitle>Save changes?</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <DialogDescription id="confirm-save-desc">Save "{{ call.props().name }}" as the new name?</DialogDescription>
        </DialogBody>
        <DialogFooter>
          <button variant="secondary" size="md" (click)="dialog.close('dialog-cancel')">Cancel</button>
          <button variant="primary" size="md" (click)="dialog.close('dialog-confirm')">Save</button>
        </DialogFooter>
      </DialogContent>
    </dialog>
  `,
})
export class ConfirmSaveDialog {
  protected readonly call = injectCallRef<{ name: string }, boolean>();
  private readonly dialog = viewChild.required(DialogComponent);
  constructor() {
    afterNextRender(() => this.dialog().showModal());
  }
}
export const ConfirmSave = createCallable<{ name: string }, boolean>(ConfirmSaveDialog);

// anywhere, with provideCallable() in the app providers:
// const ok = await ConfirmSave.call({ name }, { destroyRef });  // destroyRef = inject(DestroyRef) in the caller
```

The `aria-describedby` on `DialogContent` (the element that carries `role="dialog"`) pairs with the static `id` on `DialogDescription`: nothing wires it automatically. Any other way of closing emits an event that is not `dialog-confirm`, so the call resolves `false`: Cancel gives `dialog-cancel`, the header close button and Escape give `dialog-close` (verified in a real build on 2026-10-28). A click on the backdrop does not close this Dialog at all (verified): offer Cancel.

## Action menu

```html
<button variant="tertiary" [iconOnly]="true" aria-label="Row actions" [menuTrigger]="menu"><ellipsis-icon /></button>
<Menu #menu="menu" (itemSelected)="onAction($event)">
  <MenuContent>
    <MenuItem value="rename">Rename</MenuItem>
    <MenuItem value="delete">Delete</MenuItem>
  </MenuContent>
</Menu>
```

Imports: `ButtonComponent`, `MenuComponent`, `MenuContentComponent`, `MenuItemComponent`, `MenuTriggerDirective`, `EllipsisIcon`. `onAction(value: string)`.

## App shell with Sidebar and Tabs

```ts
import { Component, signal } from "@angular/core";
import { RouterLink, RouterLinkActive, RouterOutlet } from "@angular/router";
import {
  BarsIcon, ButtonComponent, FileSearchIcon, HouseIcon, PanelLeftIcon, SidebarComponent, SidebarContentDirective, SidebarGroupDirective,
  SidebarHeaderDirective, SidebarInsetDirective, SidebarItemDirective, SidebarItemLabelDirective, SidebarTriggerDirective,
  TabComponent, TabListComponent, TabPanelComponent, TabsComponent,
} from "@sinequa/galactik";

@Component({
  selector: "app-shell",
  imports: [RouterLink, RouterLinkActive, RouterOutlet, BarsIcon, ButtonComponent, FileSearchIcon, HouseIcon, PanelLeftIcon, SidebarComponent,
    SidebarContentDirective, SidebarGroupDirective, SidebarHeaderDirective, SidebarInsetDirective, SidebarItemDirective,
    SidebarItemLabelDirective, SidebarTriggerDirective, TabComponent, TabListComponent, TabPanelComponent, TabsComponent],
  template: `
    <a href="#content" (click)="$event.preventDefault(); main.focus()"
       class="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-(--layer-page-layer) focus:p-(--spacing-xs)">Skip to content</a>
    <div class="flex h-dvh bg-(--layer-page-layer) text-(--font-primary-base)">
      <Sidebar #sidebar="sidebar" [(collapsed)]="collapsed" [aria-label]="'Main navigation'">
        <div sidebarHeader class="flex-row items-center justify-between">
          <span class="group-data-[collapsed=true]:sr-only">My app</span>
          <button sidebarTrigger type="button" variant="tertiary" [iconOnly]="true" [aria-label]="collapsed() ? 'Expand navigation' : 'Collapse navigation'">
            <PanelLeftIcon />
          </button>
        </div>
        <nav sidebarContent aria-label="Sections">
          <div sidebarGroup>
            <a sidebarItem routerLink="/home" routerLinkActive [ariaCurrentWhenActive]="'page'">
              <HouseIcon /><span sidebarItemLabel>Home</span>
            </a>
            <a sidebarItem routerLink="/search" routerLinkActive [ariaCurrentWhenActive]="'page'">
              <FileSearchIcon /><span sidebarItemLabel>Search</span>
            </a>
          </div>
        </nav>
      </Sidebar>
      <main #main id="content" tabindex="-1" sidebarInset class="flex-1 overflow-auto p-(--spacing-lg)">
        <button sidebarTrigger [sidebar]="sidebar" type="button" variant="tertiary" [iconOnly]="true" class="md:hidden" aria-label="Open navigation"><BarsIcon /></button>
        <h1 class="text-(length:--size-2xl) font-(--weight-bold)">Overview</h1>
        <Tabs class="flex flex-col">
          <TabList selectedTab="overview">
            <Tab value="overview">Overview</Tab>
            <Tab value="activity">Activity</Tab>
          </TabList>
          <div class="p-(--spacing-md)">
            <TabPanel value="overview">Overview content</TabPanel>
            <TabPanel value="activity">Activity content</TabPanel>
          </div>
        </Tabs>
        <router-outlet />
      </main>
    </div>
  `,
})
export class AppShell {
  protected readonly collapsed = signal(false);
}
```

Below 768px the whole Sidebar, its own `sidebarTrigger` included, lives inside a drawer that starts closed: the trigger inside `sidebarHeader` cannot open it (it can only close it once open). The extra `<button sidebarTrigger [sidebar]="sidebar">` outside the `<Sidebar>` (here with `md:hidden`, shown only on mobile) is therefore required. `sidebarTrigger` has no style of its own, hence the `ButtonComponent` import and `variant="tertiary" [iconOnly]="true"`.

Accessible names, all checked with axe-core in a real browser: `aria-label` is an **input** of `sidebarTrigger` (and of `Sidebar`), and the directive writes the attribute itself. Write `[aria-label]="..."` or a static `aria-label="..."`. `[attr.aria-label]="..."` is overwritten by the directive's own host binding: the button ends up with no name (axe `button-name`, critical; this applies to both triggers). On `<Sidebar>` prefer the property binding `[aria-label]="'...'"` over the static attribute: the static attribute is also left on the host element, which has no role, and axe reports it as `region` (content outside any landmark); the library already puts the name on the inner `aside` (desktop) and on the drawer dialog (mobile). Give the inner `nav` a different name from the Sidebar. The skip link needs the click handler: with `<base href="/">` a bare `href="#content"` resolves to `/#content`, which reloads the app and loses the focus (verified), whereas `main.focus()` moves focus to the target with no navigation (`main` carries `tabindex="-1"`).

## Sidebar and Tabs without a router

One signal holds the current section. The Sidebar buttons set it and expose it through `aria-current="page"`; `TabList` is bound to the same signal, so the tabs and the sidebar stay in sync.

```ts
import { Component, signal } from "@angular/core";
import {
  BarsIcon, ButtonComponent, GearIcon, SidebarComponent, SidebarContentDirective, SidebarGroupDirective, SidebarItemDirective,
  SidebarItemLabelDirective, SidebarInsetDirective, SidebarTriggerDirective, TabComponent, TabListComponent, TabPanelComponent, TabsComponent, UserIcon,
} from "@sinequa/galactik";

@Component({
  selector: "settings-page",
  imports: [BarsIcon, ButtonComponent, GearIcon, UserIcon, SidebarComponent, SidebarContentDirective, SidebarGroupDirective, SidebarItemDirective,
    SidebarItemLabelDirective, SidebarInsetDirective, SidebarTriggerDirective, TabComponent, TabListComponent, TabPanelComponent, TabsComponent],
  template: `
    <div class="flex h-dvh bg-(--layer-page-layer) text-(--font-primary-base)">
      <Sidebar #sidebar="sidebar" [aria-label]="'Settings navigation'">
        <nav sidebarContent aria-label="Settings sections">
          <div sidebarGroup>
            <button type="button" sidebarItem variant="none" [attr.aria-current]="section() === 'profile' ? 'page' : null" (click)="section.set('profile'); closeIfMobile(sidebar)">
              <UserIcon /><span sidebarItemLabel>Profile</span>
            </button>
            <button type="button" sidebarItem variant="none" [attr.aria-current]="section() === 'general' ? 'page' : null" (click)="section.set('general'); closeIfMobile(sidebar)">
              <GearIcon /><span sidebarItemLabel>General</span>
            </button>
          </div>
        </nav>
      </Sidebar>
      <main sidebarInset class="flex-1 overflow-auto p-(--spacing-lg)">
        <button sidebarTrigger [sidebar]="sidebar" type="button" variant="tertiary" [iconOnly]="true" class="md:hidden" aria-label="Open navigation"><BarsIcon /></button>
        <h1 class="text-(length:--size-2xl) font-(--weight-bold)">Settings</h1>
        <Tabs class="flex flex-col">
          <TabList [(selectedTab)]="section">
            <Tab value="profile">Profile</Tab>
            <Tab value="general">General</Tab>
          </TabList>
          <div class="p-(--spacing-md)">
            <TabPanel value="profile">Profile form</TabPanel>
            <TabPanel value="general">General form</TabPanel>
          </div>
        </Tabs>
      </main>
    </div>
  `,
})
export class SettingsPage {
  protected readonly section = signal("profile");
  protected closeIfMobile(sidebar: SidebarComponent) {   // the mobile drawer stays open after a click otherwise
    if (sidebar.isMobile()) sidebar.close();
  }
}
```

`variant="none"` on the `button[sidebarItem]` is required because this template imports `ButtonComponent` (for the triggers): otherwise the Button directive paints every item as a primary button. The highlight of `sidebarItem` follows the native `aria-current="page"` attribute (the value must be `page`). When the sections are routes, use `a[sidebarItem]` with `routerLink` + `routerLinkActive` + `[ariaCurrentWhenActive]="'page'"` instead.

## Theme switch with ToggleGroup

`ToggleGroup` (a toolbar, `value` is a `string[]`) has no `aria-label` input: a plain `aria-label` attribute, static or `[attr.aria-label]`, lands on the toolbar element and is its accessible name (verified: found by role `toolbar` and name; axe does not report an unnamed toolbar, so check it yourself). In single mode a click on the active item empties the group, so bind `[value]` + `(valueChange)` and ignore empty emissions. Writing a **new array** back after every change resynchronises the group: with a plain `[value]="[theme.mode()]"` the theme stays correct but, after a second click on the active item, no item is pressed any more (measured: `aria-pressed` false on all three).

```ts
import { Component, inject, linkedSignal } from "@angular/core";
import { ToggleGroupComponent, ToggleItemComponent } from "@sinequa/galactik";
import { ThemeMode, ThemeService } from "./theme.service";   // see project-setup.md

@Component({
  selector: "theme-toggle",
  imports: [ToggleGroupComponent, ToggleItemComponent],
  template: `
    <ToggleGroup aria-label="Theme" [value]="selected()" (valueChange)="onChange($event)">
      <Toggle value="light" size="sm">Light</Toggle>
      <Toggle value="dark" size="sm">Dark</Toggle>
      <Toggle value="system" size="sm">System</Toggle>
    </ToggleGroup>
  `,
})
export class ThemeToggle {
  private readonly theme = inject(ThemeService);
  protected readonly selected = linkedSignal(() => [this.theme.mode()]);

  protected onChange(values: string[]) {
    if (values[0]) this.theme.mode.set(values[0] as ThemeMode);   // ignore the empty emission of a re-click
    this.selected.set([this.theme.mode()]);                       // new array: the group shows the real mode again
  }
}
```

## Search field with SearchBar

On `@sinequa/galactik` 2.3.0 and earlier, `SearchBar` emits its `search` output only from the send button (a click, or Enter while that button has focus). Enter **in the text field** does not emit it. Worse, Chromium and Edge fire the native DOM event `search` of the `<input type="search">` on Enter, it bubbles to the `<search-bar>` host, and `(search)="..."` on the host receives that `Event` instead of the text (a field bound to the URL then shows `[object Event]`; reproduced in Edge 155). So: handle Enter yourself with `(keydown.enter)` on the host (the keydown does bubble to it) and guard the handler against anything that is not a string. A library fix is in progress (Enter in the field emits `search` with the text and the native event stops leaking): fixed after galactik 2.3.0, confirm the exact version at release; the guard stays harmless afterwards.

```ts
import { Component, signal } from "@angular/core";
import { SearchBarComponent } from "@sinequa/galactik";

@Component({
  selector: "search-field",
  imports: [SearchBarComponent],
  template: `
    <search-bar [(value)]="draft" (search)="search($event)" (keydown.enter)="search(draft())"
      aria-label="Search documents" placeholder="Search documents" clearLabel="Clear search" sendLabel="Search" />
    <p>Last search: {{ last() }}</p>
  `,
})
export class SearchField {
  protected readonly draft = signal("");
  protected readonly last = signal("");

  protected search(text: unknown) {              // unknown + guard: on <= 2.3.0 an Event can arrive here
    if (typeof text !== "string") return;
    this.last.set(text);                          // navigate, query a service...
  }
}
```

## Select with object options (code and label)

```ts
import { Component, signal } from "@angular/core";
import { SelectComponent } from "@sinequa/galactik";

interface Role { code: "reader" | "editor" | "admin"; label: string }
const ROLES: Role[] = [
  { code: "reader", label: "Reader" },
  { code: "editor", label: "Editor" },
  { code: "admin", label: "Administrator" },
];

@Component({
  selector: "role-select",
  imports: [SelectComponent],
  template: `
    <SelectMenu [options]="roles" [(value)]="role" [key]="keyOf" [label]="labelOf" fieldLabel="Role" placeholder="Choose a role" />
    <p>Stored code: {{ role()?.code ?? "none" }}</p>
  `,
})
export class RoleSelect {
  protected readonly roles = ROLES;
  protected readonly role = signal<Role | null>(null);        // the model is the OPTION OBJECT (or null), not its code
  protected readonly keyOf = (r: Role) => r.code;             // identity used to compare and select options
  protected readonly labelOf = (r: Role) => r.label;          // text shown in the trigger and in the list

  restore(storedCode: string | null) {                        // from a persisted code back to the option object
    this.role.set(ROLES.find(r => r.code === storedCode) ?? null);
  }
}
```

Read from the SelectMenu code: `value` holds the option object itself (`TOption | null`; `TOption[]` with `multiple`), never the displayed text or a code. The trigger shows `label(value)` of that object, options are matched by `key`, and clearing sets `null`. To persist only the code, read `role()?.code` (or `.code` at submit time) and map back with `ROLES.find(...)` as above. With `[formField]` the field holds the object (`Role | null`), so map to the code in the submit action. Define `key` and `label` as stable function properties (as above), without them the trigger prints `[object Object]`.

## Form with Signal Forms

```ts
import { Component, signal } from "@angular/core";
import { email, form, FormField, FormRoot, required } from "@angular/forms/signals";
import { ButtonComponent, CheckboxComponent, InputComponent, InputControlDirective, SelectComponent } from "@sinequa/galactik";

@Component({
  selector: "invite-form",
  imports: [FormRoot, FormField, ButtonComponent, CheckboxComponent, InputComponent, InputControlDirective, SelectComponent],
  template: `
    <form [formRoot]="f" class="flex max-w-md flex-col gap-(--spacing-md)">
      <div class="flex flex-col gap-(--spacing-3xs)">
        <span id="invite-address-label" class="text-(length:--size-base) text-(--font-primary-base)">Email</span>
        <input-group [scheme]="f.address().touched() && f.address().invalid() ? 'error' : 'default'">
          <input input-control type="email" aria-labelledby="invite-address-label" [formField]="f.address" />
        </input-group>
        @if (f.address().touched() && f.address().invalid()) {
          <p class="text-(length:--size-sm) text-(--font-error-base)">Enter a valid email address.</p>
        }
      </div>

      <SelectMenu [options]="roles" [formField]="f.role" fieldLabel="Role" placeholder="Choose a role" />

      <checkbox [formField]="f.notify">Send a notification</checkbox>

      <div class="flex justify-end gap-(--spacing-xs)">
        <button variant="primary" size="md" type="submit">Invite</button>
      </div>
    </form>
  `,
})
export class InviteForm {
  protected readonly roles = ["Reader", "Editor", "Admin"];
  private readonly model = signal<{ address: string; role: string | null; notify: boolean }>({ address: "", role: null, notify: true });
  protected readonly f = form(
    this.model,
    (p) => {
      required(p.address);
      email(p.address);   // the imported validator, applied to the field named `address`
      required(p.role);
    },
    { name: "invite", submission: { action: async () => this.save() } },
  );

  private async save(): Promise<undefined> {
    // call your service with this.model(); return undefined when it succeeds
    return undefined;
  }
}
```

Notes: the field is named `address` so that it does not read like the imported `email()` validator; the select field is `string | null` and starts at `null`; the visible label uses `aria-labelledby` (a `for`/`id` pairing is unreliable because `[formField]` can rewrite the control id); the error state is paired with a text message; the submit button stays enabled so Enter submits and the errors are shown.

## Filter drawer with Sheet

```ts
import { Component } from "@angular/core";
import {
  ButtonComponent, DialogTitleComponent, SheetBodyComponent, SheetComponent, SheetFooterComponent, SheetHeaderComponent,
} from "@sinequa/galactik";

@Component({
  selector: "filters-drawer",
  imports: [ButtonComponent, SheetComponent, SheetHeaderComponent, SheetBodyComponent, SheetFooterComponent, DialogTitleComponent],
  template: `
    <button variant="secondary" size="md" (click)="panel.open()">Filters</button>

    <Sheet #panel="sheet" side="right" size="md">
      <SheetHeader closeLabel="Close filters">
        <DialogTitle>Filters</DialogTitle>
      </SheetHeader>
      <SheetBody>
        <!-- filter controls: keep their state in this component, the body is destroyed on close -->
      </SheetBody>
      <SheetFooter>
        <button variant="secondary" size="md" (click)="panel.close()">Cancel</button>
        <button variant="primary" size="md" (click)="panel.close('dialog-confirm')">Apply</button>
      </SheetFooter>
    </Sheet>
  `,
})
export class FiltersDrawer {}
```

## Field error message

A helper that returns the message of a field only once it has been touched, to pair `scheme="error"` with a visible text. `FieldTree` is exported by `@angular/forms/signals`. Give every validator a `message`, so that `errors()[0]?.message` is what the user reads.

```ts
import { FieldTree } from "@angular/forms/signals";

// in the component class
protected errorOf(field: FieldTree<string>): string | null {
  const state = field();
  return state.touched() && state.invalid() ? (state.errors()[0]?.message ?? null) : null;
}
```

```html
<input-group [scheme]="errorOf(f.name) ? 'error' : 'default'">
  <input input-control type="text" aria-labelledby="name-label" [formField]="f.name" />
</input-group>
@if (errorOf(f.name); as message) {
  <p role="alert" class="text-(length:--size-sm) text-(--font-error-base)">{{ message }}</p>
}
```

Validators with their messages, including a cross-field rule:

```ts
import { form, minLength, required, validate } from "@angular/forms/signals";

protected readonly f = form(this.model, p => {
  required(p.password, { message: "The new password is required." });
  minLength(p.password, 8, { message: "At least 8 characters." });
  validate(p.confirm, ({ value, valueOf }) => (value() && value() !== valueOf(p.password) ? { kind: "mismatch", message: "The passwords do not match." } : undefined));
});
```

## Form inside a Sheet

The form lives in `SheetBody` (the only scrolling area), the buttons in `SheetFooter`. A button outside the `<form>` submits it through the `form` attribute, which is how the footer stays a footer: wrapping body and footer in one `<form>` would break the Sheet layout. Checked in a browser on 2026-11-01: submitting empty shows the field errors and the Sheet stays open.

```ts
@Component({
  selector: "password-sheet",
  imports: [FormRoot, FormField, ButtonComponent, DialogTitleComponent, InputComponent, InputControlDirective, SheetBodyComponent, SheetComponent, SheetFooterComponent, SheetHeaderComponent],
  template: `
    <button variant="secondary" size="md" (click)="open()">Change password</button>

    <Sheet #panel="sheet" side="right" size="md">
      <SheetHeader closeLabel="Close"><DialogTitle>Change password</DialogTitle></SheetHeader>
      <SheetBody>
        <form id="password-form" [formRoot]="f" class="flex flex-col gap-(--spacing-md)">
          <input-group [scheme]="errorOf(f.password) ? 'error' : 'default'">
            <input input-control type="password" aria-label="New password" [formField]="f.password" />
          </input-group>
          @if (errorOf(f.password); as message) { <p role="alert" class="text-(length:--size-sm) text-(--font-error-base)">{{ message }}</p> }
        </form>
      </SheetBody>
      <SheetFooter>
        <button type="button" variant="secondary" size="md" (click)="panel.close()">Cancel</button>
        <button type="submit" form="password-form" variant="primary" size="md">Update</button>
      </SheetFooter>
    </Sheet>
  `
})
export class PasswordSheet {
  private readonly panel = viewChild.required(SheetComponent);
  private readonly model = signal({ password: "" });
  protected readonly f = form(this.model, p => required(p.password, { message: "The new password is required." }), {
    name: "password",
    submission: { action: async () => { /* call your service */ this.panel().close("dialog-confirm"); return undefined; } }
  });

  protected open(): void {
    this.model.set({ password: "" }); // the body is destroyed on close: reset the state when opening
    this.panel().open();
  }

  protected errorOf(field: FieldTree<string>): string | null {
    const state = field();
    return state.touched() && state.invalid() ? (state.errors()[0]?.message ?? null) : null;
  }
}
```

Imports not shown: `Component`, `signal`, `viewChild` from `@angular/core`; `FieldTree`, `form`, `FormField`, `FormRoot`, `required` from `@angular/forms/signals`. Give the form its own `id` (unique in the page).

## Field block with a visible label

Galactik has no FormField or Label component. A small block of your own gives every field the same visible label, an optional hint and the error message, styled like the label `SelectMenu` draws itself with `fieldLabel` (`--size-base`, semibold, `--font-primary-base`) so that selects and the other fields line up. The label is named by id: the control carries `aria-labelledby` (a `for`/`id` pairing is unreliable because `[formField]` can rewrite the control id). Compiled and rendered in a browser on 2026-11-01.

```ts
import { ChangeDetectionStrategy, Component, input } from "@angular/core";

/** A labelled form field: visible label (named by id), the control, a hint and the error message. */
@Component({
  selector: "field-block",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "flex min-w-0 flex-col gap-(--spacing-3xs)" },
  template: `
    <span [id]="labelId()" class="text-(length:--size-base) font-(--weight-semibold) text-(--font-primary-base)">
      {{ label() }}
      @if (required()) {
        <span aria-hidden="true" class="text-(--font-error-base)">*</span>
      }
    </span>
    <ng-content />
    @if (hint(); as text) {
      <p class="text-(length:--size-sm) text-(--font-neutral-muted)">{{ text }}</p>
    }
    @if (error(); as message) {
      <p role="alert" class="text-(length:--size-sm) text-(--font-error-base)">{{ message }}</p>
    }
  `
})
export class FieldBlock {
  readonly labelId = input.required<string>();
  readonly label = input.required<string>();
  readonly required = input(false);
  readonly hint = input<string | null>(null);
  readonly error = input<string | null>(null);
}
```

```html
<field-block labelId="profile-email-label" label="Email" [required]="true" [error]="errorOf(f.email)">
  <input-group [scheme]="errorOf(f.email) ? 'error' : 'default'">
    <input input-control type="email" aria-labelledby="profile-email-label" [formField]="f.email" />
  </input-group>
</field-block>
```

Notes: `FieldBlock` must be `export`ed and listed in the `imports` of the component that uses it. The `*` is decoration (`aria-hidden`): say once above the form that starred fields are required, and let the schema (`required()`) carry the rule. For a `SelectMenu` use its own `fieldLabel`, no block around it. `errorOf` is the helper of "Field error message".
