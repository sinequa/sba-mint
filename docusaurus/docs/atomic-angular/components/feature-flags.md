---
title: Feature Flags Dialog
sidebar_class_name: update
---

The `FeatureFlagsDialogComponent` is a developer/QA tool that surfaces the application's `general` configuration and lets an **administrator** edit it **live**: grouped feature flags, feedback switches, logo URLs and the document converters. Each edit rewrites the effective `general` object on the `AppStore`, so the rest of the application — which reads it through `appStore.general()` — reacts immediately, with no customization-JSON edit and no reload.

Access is gated inside the component: the dialog always opens, but a non-administrator only sees an "admin only" notice. There is no content to leak and no caller-side check to maintain.

## Features

- **Grouped feature flags** — the known boolean flags (from the `CFeatures` type) are bucketed by domain (Search, Preview, Assistant & chat, User & account), with human-readable labels. The boolean leaves of object features (`assistant.usePrefixName`, `filters.homepage`, `userProfile.enabled`) are exposed, and any extra boolean flag found at runtime lands in an **Other** group.
- **Feedback switches** — the six `CFeedback` toggles (`like`, `dislike`, `content`, `ui`, `lang`, `other`). They default to **on** when absent, mirroring the feedback component.
- **Logo URLs** — the `general.logo` text fields (`alt` + `light`/`dark` × `small`/`large`/`sidebar`). Clearing a field unsets the key.
- **Converters** — an inline editor for `general.converters[]` (add/remove, `name`/`converter`/`format`, and the `primary`/`display`/`default` switches).
- **Live editing** — changes are written straight to the `AppStore` and observed by the whole app.
- A **search filter** (matches label, path and group title) and a **Reset** action that restores the snapshot taken when the dialog was opened.
- **Admin gate built into the component** (`isAdministrator` or `isDelegatedAdmin` on the `PrincipalStore`); every mutator goes through a guarded `setAt()` (no-op for non-admins).
- **Safe writes** — rewrites the whole `general` object into the exact source `general()` reads from (the `general` customJSON if present, otherwise inline `data.general`), derived from the live value so unknown keys survive and `AppStore.update()`'s shallow merge never clobbers the rest of `data`.

## Usage

Opened imperatively through the `FeatureFlags` callable (`createCallable`), like the other dialogs in the library. It is typically bound to a global keyboard shortcut (e.g. `Ctrl+Shift+F` in the host application).

```ts title="sample.component.ts"
import { Component, inject, Injector } from "@angular/core";
import { FeatureFlags } from "@sinequa/atomic-angular";

@Component({
  selector: "sample-component",
  template: `<button (click)="openFeatureFlags()">Feature flags</button>`
})
export class SampleComponent {
  private readonly injector = inject(Injector);

  openFeatureFlags(): void {
    FeatureFlags.call(undefined, { injector: this.injector });
  }
}
```

## API Reference

### Inputs

_None — the dialog is opened imperatively via the `FeatureFlags` callable and reads its data from the stores._

### Callable

| Name | Signature | Description |
|---|---|---|
| `FeatureFlags.call` | `call(undefined, { injector }): Promise<DialogResult>` | Mounts the dialog and resolves with the `DialogResult` once it closes. The `general` snapshot (for `reset`) is taken on open; the modal shows automatically. |

## Schemas

### Component Interaction

```mermaid
flowchart TD
    Caller -- "FeatureFlags.call({ injector })" --> FeatureFlagsDialogComponent
    FeatureFlagsDialogComponent -- isAdmin? --> Decision{Administrator?}
    Decision -- no --> Notice["'Admin only' notice"]
    Decision -- yes --> Sections[Grouped sections]
    Sections -- "Features / Feedback" --> Switch[Switch per toggle]
    Sections -- "Logos" --> TextInput[Text input per URL]
    Sections -- "Converters" --> ConvEditor[Converter editor]
    Switch -- "checkedChange → setToggle(path)" --> FeatureFlagsDialogComponent
    TextInput -- "input → setText(path)" --> FeatureFlagsDialogComponent
    ConvEditor -- "add / remove / setConverterField" --> FeatureFlagsDialogComponent
    Sections -- contains --> ResetBtn[Reset button]
    ResetBtn -- "reset()" --> FeatureFlagsDialogComponent
    FeatureFlagsDialogComponent -- hosts --> DialogComponent
```

### Store Interaction

```mermaid
flowchart TD
    PrincipalStore -- "isAdministrator() / isDelegatedAdmin()" --> isAdmin[isAdmin computed]
    AppStore -- "general()" --> rows[grouped rows / fields / converters]
    isAdmin -- gates --> FeatureFlagsDialogComponent
    rows -- renders --> FeatureFlagsDialogComponent
    FeatureFlagsDialogComponent -- "setToggle / setText / converters → setAt(path)" --> applyGeneral[applyGeneral]
    applyGeneral -- "general customJSON exists?" --> Branch{customJSON 'general'?}
    Branch -- yes --> WriteJSON["AppStore.update({ customJSONs })"]
    Branch -- no --> WriteData["AppStore.update({ data.general })"]
    WriteJSON --> AppStore
    WriteData --> AppStore
```

## Notes

- "Admin" means `isAdministrator` **or** `isDelegatedAdmin` on the `PrincipalStore`, aligned with the application's administration section.
- Feature flags are grouped by domain. Only **boolean** leaves are toggled; the object features themselves (`assistant`, `filters`, `userProfile`) are never written as a whole — their boolean leaves are.
- Feedback switches default to **on** when the key is absent, matching how the feedback component computes its effective config.
- Edits apply live and are not persisted to the backend customization JSON — they affect the current session only, which is what makes the tool suitable for testing behaviour.
- Writes are immutable (`getPath`/`setPath`), so toggling a nested leaf (e.g. `features.assistant.usePrefixName`) creates the intermediate object automatically.
- `Reset` restores the `general` object as it was when the dialog was opened, not a hard-coded default.
```
