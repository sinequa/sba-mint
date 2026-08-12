---
title: Change Password
sidebar_class_name: new
---

The `ChangePassword` component renders the change-password form: current password, new password and its confirmation. On success it signs the user back in with the new password, so the session is never left in a stale state.

It is used both as a standalone view (the `/login?mode=changepassword` route, through [`AuthPageComponent`](../authentication-flows.md)) and embedded — the user-profile panel hosts it inline.

## Features

- Standard HTML `<form>` built on [Signal Forms](https://angular.dev/guide/forms/signals): Enter submits, `autocomplete="new-password"` lets password managers propose and store a strong password
- Cross-field validation between the new password and its confirmation
- Per-field messages, revealed once a field is touched and linked to the input by `aria-describedby`
- Keyboard-reachable visibility toggle on each field
- Signs back in automatically after a successful change, then initializes the application
- Embeddable: `redirectAfterSuccess` / `redirectAfterCancel` hand navigation back to the host

## Usage

### Basic Example

```ts title="sample.component.ts"
import { Component } from "@angular/core";
import { ChangePasswordComponent } from "@sinequa/atomic-angular";

@Component({
  selector: "sample-component",
  imports: [ChangePasswordComponent],
  template: `<change-password [username]="username()" (cancel)="back()" />`
})
export class SampleComponent {
  readonly username = signal("john");
  back() {
    /* … */
  }
}
```

### Embedded in a panel or a dialog

```html
<ChangePassword
  [username]="username()"
  [redirectAfterSuccess]="false"
  [redirectAfterCancel]="false"
  (cancel)="changingPassword.set(false)"
  (success)="changingPassword.set(false)" />
```

:::warning
The component renders its own `<form>`. Do **not** wrap it in another `<form>` — nested forms are invalid HTML.
:::

## API Reference

### Inputs

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `passwords` | `model<PasswordChange>` | all empty | Form model: `{ currentPassword, newPassword, confirmPassword }` |
| `username` | `string \| null` | `null` | Account to sign back in with. Falls back to the principal's name when authenticated |
| `alert` | `string \| undefined` | `undefined` | Translation key shown as a banner — e.g. `login.passwordExpired` |
| `redirectAfterSuccess` | `boolean` | `true` | Initializes the app and navigates to `/` after the change |
| `redirectAfterCancel` | `boolean` | `true` | Calls `location.back()` on cancel |
| `surface` | `boolean` | `true` | Renders the form as a card. Set `false` when the container already provides one |

### Outputs

| Name | Payload | Description |
| --- | --- | --- |
| `success` | `void` | Password changed and the user is signed back in |
| `cancel` | `void` | The user dismissed the form |

### Public members

| Name | Type | Description |
| --- | --- | --- |
| `passwordForm` | `FieldTree<PasswordChange>` | The Signal Form. `protected` — available to subclasses |
| `valid` | `Signal<boolean>` | `!passwordForm().invalid()` |
| `confirmInvalid` | `Signal<boolean>` | The confirmation does not match the new password |
| `effectiveUsername` | `Signal<string \| null>` | Input, else the authenticated principal's name, else `null` |
| `pending` | `WritableSignal<boolean>` | A change is in flight |
| `errorMsg` | `WritableSignal<string \| null>` | Server-side failure reason, rendered as a banner |
| `changePassword()` | `Promise<boolean>` | Submits the form programmatically |

## Schemas

### Component Interaction

```mermaid
flowchart TD
    Submit["submit(passwordForm)"] --> Valid{"valid?"}
    Valid -->|no| Touched["mark touched, show messages"]
    Valid -->|yes| Change["api.password.change(new, current)"]
    Change -->|success false| Failed["errorMsg + audit Change_Password_Failed"]
    Change -->|ok| User{"username resolved?"}
    User -->|no| LoginPage["notify + navigate to /login"]
    User -->|yes| Clear["auth.logout() — drop the old token"]
    Clear --> Relogin["auth.login(username, newPassword)"]
    Relogin -->|failed| Retry["navigate to /login?username="]
    Relogin -->|ok| Redirect{"redirectAfterSuccess?"}
    Redirect -->|yes| Init["initialize + navigate to /"]
    Redirect -->|no| Emit["emit success"]
```

### Store Interaction

```mermaid
sequenceDiagram
    participant User
    participant Form as ChangePasswordComponent
    participant Client as ATOMIC_CLIENT
    participant Principal as PrincipalStore
    participant App as ApplicationService
    Form->>Principal: getState() for effectiveUsername
    Principal-->>Form: name
    User->>Form: submit
    Form->>Client: api.password.change(new, current)
    Client-->>Form: success
    Form->>Client: auth.logout()
    Form->>Client: auth.login(username, new)
    Client-->>Form: true
    Form->>App: initialize(createRoutes, syncUrl false)
    Form-->>User: navigate to /
```

## Notes

- Argument order on the API is `change(newPassword, currentPassword)` — swapping them is the classic mistake, and the server rejects it with a confusing message.
- The mismatch message stays silent while either password field is still empty: `required` already covers that case, and stacking both messages helps nobody.
- The old token is cleared **after** the change succeeds, never before — a failed change must leave the session intact.
- Validation messages are translated from the error `kind` (`login.errors.passwordMismatch`), so they follow a language change. This matters here: the user-profile panel hosts this form right next to the language selector.
