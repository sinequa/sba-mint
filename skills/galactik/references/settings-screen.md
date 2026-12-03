# Settings screen

The model for a **settings, preferences or account screen**: a vertical navigation on the left, the selected panel on the right, and inside each panel a list of **setting rows** (what the setting does on the left, its control on the right). This is the layout of the Atomic Angular settings dialog, written with Galactik only. Prefer it to `Tabs` for this kind of screen; keep `Tabs` for the sections of a single document or page.

## Contents

- When to use it
- Anatomy
- Rules
- A panel that is a form
- Variant: inside a dialog
- The code

## When to use it

- A settings, preferences, profile or account area with **several independent groups** of settings (profile, notifications, security, appearance, shortcuts).
- Each setting is one control with a short explanation, applied immediately or saved by its own control.
- One panel of the screen may be a real form (a profile with a Save button): see "A panel that is a form" below. A screen that is **only** one long form, a wizard, or sections that read as one document is not a settings screen: use plain headings, `Tabs` or a `Sheet` there.

## Anatomy

```
┌ tinted surface  bg-(--bg-primary-lighter) ───────────────────────────────────┐
│ ┌ navigation (w-64) ┐ ┌ panel: white card, rounded-(--radius-2xl) ────────┐ │
│ │ Settings (h1)     │ │ h2 title                                          │ │
│ │ ▣ Profile  ←current│ │ muted description                                 │ │
│ │ ○ Notifications   │ │ ───────────────────────────────────────────────── │ │
│ │ ○ Account         │ │ Setting title                       [ control ]   │ │
│ └───────────────────┘ │ muted description                                 │ │
│                       │ ───────────────────────────────────────────────── │ │
│                       │ Setting title                       [ control ]   │ │
│                       └───────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────────────────┘
```

- **Navigation**: a `<nav aria-label>` of `<button type="button" variant="none">`. It is a navigation, **not a tablist**: each button is a plain button, the current one carries `aria-current="page"`, which is what a screen reader reads. The `variant="none"` buttons keep their own classes (`NAV_ITEM` in the code): `--row-height-md` high, `--radius-sm`, `hover:bg-(--bg-primary-light)`, current `bg-(--bg-primary-base)` with `text-(--font-neutral-white)`, focus ring `--stroke-focus`. `ButtonComponent` must be in the `imports` for `variant="none"` to apply.
- **Surfaces**: the tinted surface is `--bg-primary-lighter`, the panel is a white card set into it (`bg-(--bg-neutral-white) rounded-(--radius-2xl) p-(--spacing-xl)`, a margin of `--spacing-xs` on the sides that touch the surface). This is the inset layout of the Sidebar, which also exists as `[sidebarInset]` when the navigation is a `Sidebar variant="inset"`.
- **Panel header**: `h2` in `text-(length:--size-2xl) font-(--weight-semibold)`, then one muted sentence `text-(--font-primary-muted)`. The `h1` of the page is the navigation title.
- **Setting row** (`SettingRow` in the code): title in `font-(--weight-semibold)`, description in `text-(--font-primary-muted)`, control on the right with `shrink-0`. Rows are separated by `border-b border-(--stroke-primary-light)` (a decorative rule, the only use of that token), the list opens with a `border-t`.
- **Controls**: `Switch` for an immediate on/off, `SelectMenu` (`class="w-fit shrink-0"`) for a choice among a few options, `ToggleGroup` for a segmented choice, `InputGroup` (`w-64`) for a short text, a `secondary` button for an action that opens something (a `Sheet`, a `Dialog`).
- **Destructive action**: a row whose button is the `secondary` variant recoloured with the error tokens (`DANGER_BUTTON` in the code). Every state of the variant (hover, active, focus) sets its own colours, so each is overridden: a plain border and text colour would only win at rest. The irreversible step still goes through a confirmation Dialog (`composition-patterns.md`, "Destructive actions"). If the request names a **"danger zone"** (a titled area grouping irreversible actions), build the container of `composition-patterns.md`, "Danger zone", instead of a row: the two are not mixed in one panel.

## Rules

- **Name the controls with the row**: each row has an id, the control carries `aria-labelledby="<id>-title"` (and `aria-describedby="<id>-description"` when the description matters). A `<label for>` is unreliable with `[formField]`, which can rewrite the control id.
- **One accessible navigation**: `<nav aria-label>` on the left, the panel is the `main` only if the host has none (see `workflow.md`, step 2: here the example owns the whole layout, so it renders the `<main>`).
- **State**: the current panel is a `signal`. A panel's controls must not lose their state when you leave the panel, and a `@switch` branch is destroyed on leaving. Two ways: keep the state in the host (or a store) and use `@switch`, as in the code below; or keep **every panel mounted** and hide the inactive ones, `<section aria-labelledby="profile-title" [hidden]="panel() !== 'profile'"><profile-panel /></section>`, which keeps a half-filled form as it was. Put `hidden` on a plain wrapper like that `<section>`. Tailwind's preflight makes `hidden` win over any `display` class (`[hidden]:where(:not([hidden='until-found'])) { display: none !important }` in `tailwindcss/preflight.css`), so it works as long as the app loads the preflight; an app that does not has to add that rule.
- **Immediate settings** (switches, selects) apply on change and need no Save button. A panel is **either** a list of setting rows (immediate settings) **or** a form with a Save button, not both: mixing them leaves the user unsure what is saved and what is not. A form panel follows "A panel that is a form" below.
- **Panels are plain components** when they grow: keep one component per panel and leave only the shell (navigation plus `@switch`) in the screen.
- **Mobile**: the two columns do not fit a phone. Below `md`, stack them (`flex-col md:flex-row`, navigation `w-full md:w-64`, buttons in a row), or turn the navigation into a `SelectMenu`. The example is the desktop layout only, and this mobile adaptation was not tried.
- **Dark mode**: nothing to write, the tokens switch by themselves; `--bg-primary-lighter` and `--bg-neutral-white` both change.

## A panel that is a form

A profile, an address, a billing form: the panel keeps the same header (`h2` and muted sentence) but its body is a form, not setting rows. Labels go **above** the fields (`FieldBlock` of `examples.md`, "Field block with a visible label"), in a two-column grid that stacks on a phone, and the Save and Reset buttons sit in a bar closed by a rule. The errors appear once a field is touched, next to a visible message; the Save button stays enabled so Enter submits and shows the errors. Checked in a browser on 2026-11-01.

```html
<form [formRoot]="f" class="flex flex-col gap-(--spacing-lg)">
  <div class="grid gap-(--spacing-lg) md:grid-cols-2">
    <field-block labelId="profile-name-label" label="Name" [required]="true" [error]="nameError()">
      <input-group [scheme]="nameError() ? 'error' : 'default'">
        <input input-control type="text" autocomplete="name" aria-labelledby="profile-name-label" [formField]="f.name" />
      </input-group>
    </field-block>
    <field-block labelId="profile-email-label" label="Email" [required]="true" [error]="emailError()">
      <input-group [scheme]="emailError() ? 'error' : 'default'">
        <input input-control type="email" autocomplete="email" aria-labelledby="profile-email-label" [formField]="f.email" />
      </input-group>
    </field-block>
  </div>

  <!-- SelectMenu draws its own visible label: fieldLabel, no FieldBlock around it -->
  <SelectMenu [options]="languages" [formField]="f.language" fieldLabel="Language" placeholder="Choose a language" />

  <div class="flex flex-wrap items-center justify-end gap-(--spacing-xs) border-t border-(--stroke-primary-light) pt-(--spacing-md)">
    <button type="button" variant="secondary" size="md" (click)="reset()">Reset</button>
    <button type="submit" variant="primary" size="md">Save</button>
  </div>
</form>
```

- A required field is marked with an `*` that is `aria-hidden` and explained once above the form ("\* Required field"); the requirement itself comes from the schema.
- A status message after saving ("Profile saved") is a `<p role="status">` or a banner built from the status tokens (`composition-patterns.md`, "Feedback").
- A word typed in a `TagInput` is added when the field loses focus, so the Save button does not lose it (`components-forms.md`).

## Variant: inside a dialog

The Atomic Angular settings dialog puts the same layout in a Dialog (opened by `createCallable`, see `components-overlays.md`): the navigation sits on the tinted surface of the dialog itself and the panel is a white card set into it.

```html
<dialog #dialog="dialog" closeLabel="Close the settings" (closed)="call.end($event)">
  <DialogContent size="xl" class="h-[min(48rem,calc(100dvh-2rem))] flex-row! items-stretch! bg-(--bg-primary-lighter)">
    <div class="flex w-64 shrink-0 flex-col gap-(--spacing-3xs) p-(--spacing-sm)">
      <button type="button" variant="none" class="modal-close mb-(--spacing-sm)" aria-label="Close the settings" (click)="dialog.close()">
        <x-mark-icon aria-hidden="true" />
      </button>
      <nav aria-label="Settings sections" class="flex flex-col gap-(--spacing-3xs)"><!-- the same navigation buttons --></nav>
    </div>
    <div class="my-(--spacing-xs) mr-(--spacing-xs) overflow-y-auto rounded-(--radius-2xl) bg-(--bg-neutral-white) p-(--spacing-xl)"><!-- the panel --></div>
  </DialogContent>
</dialog>
```

`flex-row!` and `items-stretch!` use the important modifier on purpose: `DialogContent` sets its own flex direction. The panels are plain components, not dialogs: only the shell is a Dialog. A `DialogTitle` is still needed for the accessible name (or `labelledby` on `DialogContent`).

## The code

**Checked on 2026-11-01**: this code compiles (AOT build of the Angular 22 demo application, templates type-checked), every token it uses exists in `assets/galactik-tokens.css`, and it was rendered in a browser (navigation, the three panels, the destructive row). `PasswordSheet` is the "Form inside a Sheet" of `examples.md`.

```ts
import { ChangeDetectionStrategy, Component, input, signal, viewChild } from "@angular/core";
import { FieldTree, form, FormField, FormRoot, required } from "@angular/forms/signals";
import {
  BellIcon,
  ButtonComponent,
  DialogTitleComponent,
  InputComponent,
  InputControlDirective,
  LockIcon,
  SelectComponent,
  SheetBodyComponent,
  SheetComponent,
  SheetFooterComponent,
  SheetHeaderComponent,
  SwitchComponent,
  ToggleGroupComponent,
  ToggleItemComponent,
  TrashIcon,
  UserIcon
} from "@sinequa/galactik";

/** One setting: what it does on the left (title and description), its control on the right. */
@Component({
  selector: "setting-row",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "flex items-center justify-between gap-(--spacing-md) border-b border-(--stroke-primary-light) py-(--spacing-md) last:border-b-0" },
  template: `
    <div class="min-w-0">
      <p [id]="rowId() + '-title'" class="font-(--weight-semibold)">{{ title() }}</p>
      <p [id]="rowId() + '-description'" class="text-(--font-primary-muted)">{{ description() }}</p>
    </div>
    <ng-content />
  `
})
export class SettingRow {
  readonly rowId = input.required<string>();
  readonly title = input.required<string>();
  readonly description = input.required<string>();
}

@Component({
  selector: "password-sheet",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    FormRoot,
    FormField,
    ButtonComponent,
    DialogTitleComponent,
    InputComponent,
    InputControlDirective,
    SheetBodyComponent,
    SheetComponent,
    SheetFooterComponent,
    SheetHeaderComponent
  ],
  template: `
    <button variant="secondary" size="md" class="shrink-0" aria-describedby="password-description" (click)="open()">Change password</button>

    <Sheet #panel="sheet" side="right" size="md">
      <SheetHeader closeLabel="Close"><DialogTitle>Change password</DialogTitle></SheetHeader>
      <SheetBody>
        <form id="password-form" [formRoot]="f" class="flex flex-col gap-(--spacing-md)">
          <input-group [scheme]="errorOf(f.password) ? 'error' : 'default'">
            <input input-control type="password" aria-label="New password" [formField]="f.password" />
          </input-group>
          @if (errorOf(f.password); as message) {
            <p role="alert" class="text-(length:--size-sm) text-(--font-error-base)">{{ message }}</p>
          }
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
    submission: {
      action: async () => {
        /* call your service */
        this.panel().close("dialog-confirm");
        return undefined;
      }
    }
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

type PanelId = "profile" | "notifications" | "account";

const NAV_ITEM =
  "flex h-(--row-height-md) w-full cursor-pointer items-center justify-start gap-(--spacing-xs) rounded-(--radius-sm) border-0 bg-transparent px-(--spacing-xs) text-left text-(--layer-page-font) transition-colors hover:bg-(--bg-primary-light) focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-(--stroke-focus) aria-[current=page]:bg-(--bg-primary-base) aria-[current=page]:text-(--font-neutral-white) aria-[current=page]:hover:bg-(--bg-primary-base)";

const DANGER_BUTTON =
  "shrink-0 border-(--stroke-error-base) text-(--font-error-base) enabled:hover:bg-(--bg-error-lightest) enabled:hover:text-(--font-error-base) enabled:active:border-(--stroke-error-base) enabled:active:bg-(--bg-error-lightest) enabled:active:text-(--font-error-base) enabled:active:shadow-[inset_0_0_0_1px_var(--stroke-error-base)] enabled:focus-visible:border-(--stroke-error-base) enabled:focus-visible:text-(--font-error-base)";

@Component({
  selector: "settings-screen",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    BellIcon,
    ButtonComponent,
    InputComponent,
    InputControlDirective,
    LockIcon,
    PasswordSheet,
    SelectComponent,
    SettingRow,
    SwitchComponent,
    ToggleGroupComponent,
    ToggleItemComponent,
    TrashIcon,
    UserIcon
  ],
  host: { class: "flex h-dvh bg-(--bg-primary-lighter) text-(--layer-page-font)" },
  template: `
    <!-- Navigation: buttons, not a tablist. The current one carries aria-current. -->
    <div class="flex w-64 shrink-0 flex-col gap-(--spacing-3xs) p-(--spacing-sm)">
      <h1 class="mb-(--spacing-sm) px-(--spacing-xs) text-(length:--size-lg) font-(--weight-semibold) text-(--font-primary-dark)">Settings</h1>
      <nav aria-label="Settings sections" class="flex flex-col gap-(--spacing-3xs)">
        @for (item of items; track item.id) {
          <button type="button" variant="none" class="${NAV_ITEM}" [attr.aria-current]="panel() === item.id ? 'page' : null" (click)="panel.set(item.id)">
            @switch (item.id) {
              @case ("profile") {
                <user-icon aria-hidden="true" />
              }
              @case ("notifications") {
                <bell-icon aria-hidden="true" />
              }
              @case ("account") {
                <lock-icon aria-hidden="true" />
              }
            }
            {{ item.label }}
          </button>
        }
      </nav>
    </div>

    <!-- The panel: a white card set into the tinted surface. -->
    <main class="my-(--spacing-xs) mr-(--spacing-xs) min-w-0 flex-1 overflow-y-auto rounded-(--radius-2xl) bg-(--bg-neutral-white) p-(--spacing-xl)">
      @switch (panel()) {
        @case ("profile") {
          <h2 class="text-(length:--size-2xl) font-(--weight-semibold)">Profile</h2>
          <p class="text-(--font-primary-muted)">How you appear to the other members of your workspace.</p>

          <div class="mt-(--spacing-md) flex flex-col border-t border-(--stroke-primary-light)">
            <setting-row rowId="name" title="Name" description="Shown on your comments and documents.">
              <input-group class="w-64 shrink-0"><input input-control type="text" aria-labelledby="name-title" aria-describedby="name-description" value="Camille Durand" /></input-group>
            </setting-row>
            <setting-row rowId="language" title="Language" description="The language of the interface.">
              <SelectMenu class="w-fit shrink-0" size="md" [options]="languages" [(value)]="language" aria-label="Language" />
            </setting-row>
          </div>
        }
        @case ("notifications") {
          <h2 class="text-(length:--size-2xl) font-(--weight-semibold)">Notifications</h2>
          <p class="text-(--font-primary-muted)">Choose how you want to be told. Changes apply immediately.</p>

          <div class="mt-(--spacing-md) flex flex-col border-t border-(--stroke-primary-light)">
            <setting-row rowId="email" title="Email notifications" description="Alerts and activity in your inbox.">
              <switch [(checked)]="email" aria-labelledby="email-title" />
            </setting-row>
            <setting-row rowId="digest" title="Weekly digest" description="A summary of the week, every Monday.">
              <switch [(checked)]="digest" aria-labelledby="digest-title" />
            </setting-row>
            <setting-row rowId="frequency" title="Frequency" description="How often you receive notifications.">
              <ToggleGroup aria-label="Frequency" [value]="[frequency()]" (valueChange)="frequency.set($event[0] ?? frequency())">
                <Toggle value="now">Instant</Toggle>
                <Toggle value="daily">Daily</Toggle>
                <Toggle value="weekly">Weekly</Toggle>
              </ToggleGroup>
            </setting-row>
          </div>
        }
        @case ("account") {
          <h2 class="text-(length:--size-2xl) font-(--weight-semibold)">Account</h2>
          <p class="text-(--font-primary-muted)">Actions that apply to the account as a whole.</p>

          <div class="mt-(--spacing-md) flex flex-col border-t border-(--stroke-primary-light)">
            <setting-row rowId="password" title="Password" description="Choose a unique password of at least 8 characters.">
              <password-sheet />
            </setting-row>
            <setting-row rowId="delete" title="Delete my account" description="Removes your profile and your data. This cannot be undone.">
              <!-- Destructive: the secondary variant re-coloured with the error tokens, state by state. -->
              <button type="button" variant="secondary" class="${DANGER_BUTTON}" aria-describedby="delete-description">
                <trash-icon aria-hidden="true" /> Delete account
              </button>
            </setting-row>
          </div>
        }
      }
    </main>
  `
})
export class SettingsScreen {
  protected readonly items: { id: PanelId; label: string }[] = [
    { id: "profile", label: "Profile" },
    { id: "notifications", label: "Notifications" },
    { id: "account", label: "Account" }
  ];

  protected readonly panel = signal<PanelId>("profile");

  protected readonly languages = ["Français", "English", "Deutsch"];
  protected readonly language = signal<string | null>("English");

  protected readonly email = signal(true);
  protected readonly digest = signal(false);
  protected readonly frequency = signal("daily");
}
```
