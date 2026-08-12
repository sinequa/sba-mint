---
title: Sign In
sidebar_class_name: update
---

The `SignIn` component renders the credentials form and drives the authentication handshake. In the external modes (`sso`, `oauth`, `saml`, `bearer`) it shows a loader instead and starts the handshake itself; in `credentials` mode it renders a standard HTML `<form>` built on [Signal Forms](https://angular.dev/guide/forms/signals).

Route `/login` to [`AuthPageComponent`](../authentication-flows.md) rather than to this component directly — it is what switches between sign-in, change-password, forgot-password and signed-out.

## Features

- Renders a real `<form>`: Enter submits, the browser offers to save credentials (`autocomplete`), and every button carries an explicit `type`
- Declarative validation through a Signal Forms schema, with per-field messages revealed once a field is touched
- Drives the SSO / OAuth / SAML / bearer handshake automatically, and falls back to the credentials form when a silent SSO attempt finds no provider
- Initializes the application **before** navigating to the `returnUrl`, so the target route never renders against half-loaded stores
- Detects an expired password and hands over to the change-password view
- Embeddable in a dialog or a wizard step (`autoStart`, `redirectAfterSuccess`, `fullscreen`)

## Usage

### Basic Example

```ts title="sample.component.ts"
import { Component } from "@angular/core";
import { SignInComponent } from "@sinequa/atomic-angular";

@Component({
  selector: "sample-component",
  imports: [SignInComponent],
  template: `<sign-in (forgotPassword)="onForgotPassword()" />`
})
export class SampleComponent {
  onForgotPassword() {
    /* show your own reset screen */
  }
}
```

### Embedded in a dialog

Opt out of the behaviours that assume the component owns the whole page. `autoStart` matters most: without it, mounting the dialog in an external auth mode redirects the entire page to the identity provider.

```ts title="sign-in-step.component.ts"
@Component({
  selector: "sign-in-step",
  imports: [SignInComponent],
  template: `
    <sign-in
      [fullscreen]="false"
      [autoStart]="false"
      [redirectAfterSuccess]="false"
      class="w-full max-w-sm"
      (success)="step.set('done')" />
  `
})
export class SignInStepComponent {
  readonly step = signal("credentials");
}
```

:::warning
The component renders its own `<form>`. Do **not** wrap it in another `<form>` — nested forms are invalid HTML. In a wizard, keep the navigation buttons outside the step, or let each step own its submission.
:::

## API Reference

### Inputs

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `credentials` | `model<Credentials>` | `{ username: "", password: "" }` | Form model. Two-way bindable; `credentials()` returns `{ username, password }` |
| `class` | `string` | — | Extra classes merged into the host |
| `fullscreen` | `boolean` | `true` | Applies the full-height centred layout. Set `false` when embedding |
| `surface` | `boolean` | `true` | Renders the form as a card. Set `false` when the container already provides one |
| `autoStart` | `boolean` | `true` | Starts the SSO/OAuth/SAML handshake on init. Set `false` when embedding |
| `redirectAfterSuccess` | `boolean` | `true` | Navigates to the `returnUrl` once authenticated. Set `false` to let the host decide |

### Outputs

| Name | Payload | Description |
| --- | --- | --- |
| `success` | `void` | Authenticated and the application is initialized — emitted before any navigation |
| `forgotPassword` | `void` | The user asked for a password reset |
| `changePassword` | `string` (username) | The server rejected the login with an expired password |

### Public members

| Name | Type | Description |
| --- | --- | --- |
| `signInForm` | `FieldTree<Credentials>` | The Signal Form. `protected` — available to subclasses |
| `isValid` | `Signal<boolean>` | `!signInForm().invalid()` |
| `authenticated` | `Signal<boolean>` | Current authentication state |
| `externalAuth` | `boolean` | Whether authentication is delegated (sso/oauth/saml/bearer) |
| `showCredentialsFallback` | `Signal<boolean>` | A silent SSO attempt failed with no provider configured — the form took over |
| `handleLoginWithCredentials()` | `Promise<boolean>` | Submits the form programmatically |
| `handleLogout()` | `Promise<void>` | Logs out and returns to the login page |

## Extending the Sign In Component

Subclass it to replace the template while keeping the whole authentication sequence. Bind your controls to `signInForm` — the validation schema comes along with it.

```ts title="custom-sign-in.component.ts"
import { Component } from "@angular/core";
import { FormField, FormRoot } from "@angular/forms/signals";
import { SignInComponent } from "@sinequa/atomic-angular";

@Component({
  selector: "custom-sign-in",
  imports: [FormRoot, FormField],
  template: `
    <form [formRoot]="signInForm" class="flex flex-col gap-4">
      <input [formField]="signInForm.username" autocomplete="username" placeholder="Username" />
      <input type="password" [formField]="signInForm.password" autocomplete="current-password" placeholder="Password" />
      <button type="submit" [disabled]="signInForm().invalid()">Sign In</button>
    </form>
  `
})
export class CustomSignInComponent extends SignInComponent {}
```

`[formRoot]` sets `novalidate`, intercepts the submit event, calls `preventDefault()` and runs the submission only when the form is valid — there is no `(submit)` handler to write, and no `(keydown.enter)` per field.

## Schemas

### Component Interaction

```mermaid
flowchart TD
    Mount["ngOnInit"] --> Auth{"already authenticated?"}
    Auth -->|yes| Return["navigate to returnUrl"]
    Auth -->|no| Mode{"externalAuth && autoStart?"}
    Mode -->|yes| Handshake["client.auth.login()"]
    Mode -->|no| Form["render the credentials form"]
    Handshake -->|resolved true| Audited["notifyLogin"]
    Handshake -->|no provider| Form
    Handshake -->|rejected| ErrorPage["navigate to /error"]
    Form --> Submit["submit(signInForm)"]
    Submit -->|invalid| Touched["mark touched, show messages"]
    Submit -->|valid| Login["client.auth.login(credentials)"]
    Login -->|401 password expired| Emit["emit changePassword"]
    Login -->|ok| Init["applicationService.initialize"]
    Init --> Success["emit success"]
    Success --> Return
```

### Store Interaction

```mermaid
sequenceDiagram
    participant User
    participant SignIn as SignInComponent
    participant Client as ATOMIC_CLIENT
    participant App as ApplicationService
    participant Principal as PrincipalStore
    User->>SignIn: submit the form
    SignIn->>Client: auth.login(credentials)
    Client-->>SignIn: true
    SignIn->>App: initialize(createRoutes, syncUrl false)
    App->>Principal: hydrate
    Principal-->>SignIn: passwordExpirationDate
    SignIn->>SignIn: checkPasswordExpiresSoon()
    SignIn-->>User: navigate to returnUrl
```

## Notes

- `syncUrl: false` on `initialize()` is deliberate: this component navigates to the `returnUrl` itself. Letting the query-params reset sync to the URL would navigate first, to the bare route, dropping the `returnUrl`'s search parameters — and the search would run twice, once on empty text.
- The `authenticated` DOM event only drives navigation for the **external** handshake. A credentials login owns its own sequence; navigating from the event would race the application initialization.
- The submit button stays disabled while the form is invalid, so validation messages surface on blur rather than on a rejected submit.
- Validation messages are translated from the error `kind` (`login.errors.required`), so they follow a language change.
