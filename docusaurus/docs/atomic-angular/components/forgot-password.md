---
title: Forgot Password
sidebar_class_name: new
---

The `ForgotPassword` component asks for a username and requests a password-reset email for that account. It is the screen behind the "forgot password" link of [`SignInComponent`](./sign-in.md), reachable through [`AuthPageComponent`](../authentication-flows.md) on `/login?mode=forgotpassword`.

It is the simplest of the authentication views: no router, no navigation, one field. It can be dropped into a dialog or a wizard step as-is.

## Features

- Standard HTML `<form>` built on [Signal Forms](https://angular.dev/guide/forms/signals): Enter submits, the submit button stays disabled while the username is empty
- Required-field message revealed once the field is touched, linked to the input by `aria-describedby`
- Server-side failures surfaced both as a banner (`errorMsg`) and a toast
- Emits `success` / `cancel` and never navigates — the host decides what comes next

## Usage

### Basic Example

```ts title="sample.component.ts"
import { Component } from "@angular/core";
import { ForgotPasswordComponent } from "@sinequa/atomic-angular";

@Component({
  selector: "sample-component",
  imports: [ForgotPasswordComponent],
  template: `<forgot-password (cancel)="back()" (success)="onSent()" />`
})
export class SampleComponent {
  back() {
    /* … */
  }
  onSent() {
    /* … */
  }
}
```

### Pre-filling the username

The model is two-way bindable, which is what lets a wizard carry the username from a previous step.

```html
<forgot-password [(resetRequest)]="resetRequest" (success)="step.set('sent')" />
```

```ts
readonly resetRequest = signal({ username: "john" });
```

:::warning
The component renders its own `<form>`. Do **not** wrap it in another `<form>` — nested forms are invalid HTML.
:::

## API Reference

### Inputs

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `resetRequest` | `model<PasswordResetRequest>` | `{ username: "" }` | Form model. Note the lowercase `n`, aligned with `Credentials.username` |
| `surface` | `boolean` | `true` | Renders the form as a card. Set `false` when the container already provides one |

### Outputs

| Name | Payload | Description |
| --- | --- | --- |
| `success` | `void` | The reset email was requested successfully |
| `cancel` | `void` | The user dismissed the form |

### Public members

| Name | Type | Description |
| --- | --- | --- |
| `resetForm` | `FieldTree<PasswordResetRequest>` | The Signal Form. `protected` — available to subclasses |
| `pending` | `WritableSignal<boolean>` | A request is in flight |
| `errorMsg` | `WritableSignal<string \| null>` | Server-side failure reason, rendered as a banner |
| `submit()` | `Promise<boolean>` | Submits the form programmatically |

## Schemas

### Component Interaction

```mermaid
flowchart TD
    Submit["submit(resetForm)"] --> Valid{"username filled?"}
    Valid -->|no| Touched["mark touched, show the required message"]
    Valid -->|yes| Send["api.password.sendResetEmail(username)"]
    Send -->|ok| Notify["notify.success + audit Send_Reset_Password_Link"]
    Notify --> Emit["emit success"]
    Send -->|error| Error["errorMsg + notify.error"]
    Error --> Done["pending false"]
    Emit --> Done
```

### Store Interaction

```mermaid
sequenceDiagram
    participant User
    participant Form as ForgotPasswordComponent
    participant Client as ATOMIC_CLIENT
    participant Audit as AuditService
    User->>Form: submit
    Form->>Client: api.password.sendResetEmail(username)
    Client-->>Form: { email }
    Form->>Audit: notify(Send_Reset_Password_Link)
    Form-->>User: notify.success(resetEmailSent)
```

## Notes

- This component touches no store and injects no `Router`. Everything it reports goes through `success` / `cancel`, which is what makes it safe to embed anywhere.
- The reset email is only sent if the account exists and has an email address — the server does not disclose which, and the confirmation message is deliberately identical either way.
- `pending` is cleared in a `finally`, including on the error path: otherwise the submit button would stay disabled after a failure.
