# Sign In (/atomic-angular/auth/sign-in)



Sign-in comes in two components over one implementation. `SignInFormComponent` (`<sign-in-form>`) is the
credentials form alone — a real `<form>` built on [Signal Forms](https://angular.dev/guide/forms/signals), with no
logo, no card and no handshake — and embeds anywhere (inline, in a dialog body). `SignInComponent` (`<sign-in>`) is the
entry point of the whole authentication sequence: in the external modes (`sso`, `oauth`, `saml`, `bearer`) it shows a
loader and starts the handshake itself; in `credentials` mode it renders the logo and a card around the form.

<Callout title="Route /login to AuthPageComponent, not SignInComponent">
  `SignInComponent` only ever renders the credentials form. Route `/login` (and `/logout`) to
  `AuthPageComponent` instead — it switches between sign-in, change-password, forgot-password and signed-out
  based on the route and the `mode` query param. See [Authentication flows](/atomic-angular/auth/authentication-flows).
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="sign-in-basic" title="The credentials form on its own route">
  <Lang value="angular">
    ```ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { SignInComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [SignInComponent],
      template: `<sign-in (forgotPassword)="onForgotPassword()" />`,
    })
    export class SampleComponent {
      onForgotPassword() {
        /* show your own reset screen */
      }
    }
    ```
  </Lang>
</CodeSample>

## How it works [#how-it-works]

```mermaid
flowchart TD
    Mount["ngOnInit"] --> Auth{"already authenticated?"}
    Auth -->|yes| Return["navigate to returnUrl"]
    Auth -->|no| Mode{"externalAuth and autoStart?"}
    Mode -->|yes| Handshake["client.auth.login()"]
    Mode -->|no| Form["render the credentials form"]
    Handshake -->|resolved true| Init["initialize"]
    Handshake -->|no provider| Form
    Handshake -->|rejected| ErrorPage["navigate to /error"]
    Form --> Submit["submit(signInForm)"]
    Submit -->|invalid| Touched["mark touched, show messages"]
    Submit -->|valid| Login["client.auth.login(credentials)"]
    Login -->|401 password expired| Emit["emit changePassword"]
    Login -->|ok| Init
    Init --> Success["emit success"]
    Success --> Return
```

`initialize()` runs with `syncUrl: false` — deliberately: this component navigates to the `returnUrl` itself,
and letting the query-params store sync to the URL first would navigate to the bare route, dropping the
`returnUrl`'s search parameters (and running the search twice, once on empty text).

The `authenticated` DOM event only drives navigation for the **external** handshake — a credentials login owns
its own sequence, and navigating from that event too would race the application initialization.

## Recipes [#recipes]

### Embedded in a dialog or a wizard step [#embedded-in-a-dialog-or-a-wizard-step]

Opt out of the behaviours that assume the component owns the whole page. `autoStart` matters most: without it,
mounting the form in an external auth mode would redirect the entire page to the identity provider.

<CodeSample id="sign-in-embedded" title="A sign-in step with no full-page side effects">
  <Lang value="angular">
    ```ts title="sign-in-step.component.ts"
    import { Component, signal } from "@angular/core";
    import { SignInComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sign-in-step",
      imports: [SignInComponent],
      template: `
        <sign-in
          [fullscreen]="false"
          [autoStart]="false"
          [redirectAfterSuccess]="false"
          class="w-full max-w-sm"
          (success)="step.set('done')"
        />
      `,
    })
    export class SignInStepComponent {
      readonly step = signal("credentials");
    }
    ```
  </Lang>
</CodeSample>

### In a dialog [#in-a-dialog]

<CodeSample id="sign-in-dialog" title="SignIn.call()">
  <Lang value="angular">
    ```ts title="sample.component.ts"
    import { SignIn } from "@sinequa/atomic-angular";

    const outcome = await SignIn.call(); // "dialog-confirm" once signed in, "dialog-cancel" when dismissed
    ```
  </Lang>
</CodeSample>

The dialog is a wizard: one dialog whose content switches in place. The credentials form is the first step;
"Forgot password" shows the reset form (then goes back to sign-in), and an expired password reported by the server shows
the change-password form, which signs the user in with the new password. The `DialogFooter` holds the buttons of the
current step. It resolves with `"dialog-confirm"` once signed in and `"dialog-cancel"` when dismissed. Only the
credentials form is shown: no external handshake starts from the dialog.

### Adding your own content [#adding-your-own-content]

`<sign-in-form>` projects your content into slots, so most customizations need no subclass:

| Slot                    | Content                                                                            |
| ----------------------- | ---------------------------------------------------------------------------------- |
| `[sign-in-message]`     | Above the fields (a welcome text, a notice).                                       |
| default                 | Between the "forgot password" link and the actions.                                |
| `[sign-in-forgot-link]` | Replaces the "forgot password" link. `[showForgotPassword]="false"` drops it.      |
| `[sign-in-actions]`     | Replaces the submit button. A projected `<button type="submit">` submits natively. |

The two replacing slots fall back to the built-in content when nothing is projected into them.

<CodeSample id="sign-in-slots" title="A message, extra content and no forgot-password link">
  <Lang value="angular">
    ```ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { SignInFormComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [SignInFormComponent],
      template: `
        <sign-in-form [showForgotPassword]="false">
          <p sign-in-message>Sign in with your Acme account.</p>
          <p>By signing in you accept the <a href="/terms">terms</a>.</p>
        </sign-in-form>
      `,
    })
    export class SampleComponent {}
    ```
  </Lang>
</CodeSample>

To replace the whole sign-in view of the auth page, see
[Authentication flows](/atomic-angular/auth/authentication-flows#customizing-the-views).

### Extending the form [#extending-the-form]

Subclass `SignInFormComponent` to replace the template while keeping the whole login sequence. Bind your controls to
`signInForm` — the validation schema comes along with it, so `[formRoot]` alone drives submit interception,
`preventDefault()` and validity gating.

<CodeSample id="sign-in-extend" title="A custom template, the same authentication sequence">
  <Lang value="angular">
    ```ts title="custom-sign-in.component.ts"
    import { Component } from "@angular/core";
    import { FormField, FormRoot } from "@angular/forms/signals";
    import { SignInFormComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "custom-sign-in",
      imports: [FormRoot, FormField],
      template: `
        <form [formRoot]="signInForm" class="flex flex-col gap-4">
          <input [formField]="signInForm.username" autocomplete="username" placeholder="Username" />
          <input type="password" [formField]="signInForm.password" autocomplete="current-password" placeholder="Password" />
          <button type="submit" [disabled]="!canSubmit()">Sign In</button>
        </form>
      `,
    })
    export class CustomSignInComponent extends SignInFormComponent {}
    ```
  </Lang>
</CodeSample>

## Options [#options]

`SignInFormComponent` (`<sign-in-form>`):

<TypeTable
  type="{
  credentials: { type: &#x22;model<Credentials>&#x22;, default: '{ username: &#x22;&#x22;, password: &#x22;&#x22; }', description: &#x22;Two-way bindable form model.&#x22; },
  redirectAfterSuccess: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Navigates to the returnUrl once authenticated. Set false to let the host decide.&#x22; },
  showActions: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Renders the submit button. Set false when the container owns it and drive the form through handleLoginWithCredentials() / canSubmit().&#x22; },
  showForgotPassword: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Renders the forgot-password link (built-in or projected). Set false to drop it.&#x22; },
}"
/>

`SignInComponent` (`<sign-in>`) takes `redirectAfterSuccess` too (forwarded to the form), plus:

<TypeTable
  type="{
  class: { type: &#x22;string&#x22;, description: &#x22;Extra classes merged into the host.&#x22; },
  fullscreen: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Full-height centred layout. Set false when embedding.&#x22; },
  autoStart: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Starts the SSO/OAuth/SAML/bearer handshake on init. Set false when embedding.&#x22; },
}"
/>

<TypeTable
  type="{
  success: { type: &#x22;void&#x22;, description: &#x22;Authenticated and the application is initialized — emitted before any navigation.&#x22; },
  forgotPassword: { type: &#x22;void&#x22;, description: &#x22;The user asked for a password reset.&#x22; },
  changePassword: { type: &#x22;string&#x22;, description: &#x22;Username — the server rejected the login with an expired password.&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Nesting <sign-in> inside another <form> throws or submits the wrong thing">
    The components render their own `<form>` — nested forms are invalid HTML, and browsers resolve them
    unpredictably. In a wizard, keep the navigation buttons outside the step, or let each step own its own
    submission instead of wrapping it.
  </Accordion>

  <Accordion title="An external-mode dialog immediately redirects the whole page to the identity provider">
    `autoStart` defaults to `true` — in `sso`/`oauth`/`saml`/`bearer` mode the component starts the handshake as
    soon as it mounts, which for a full-page redirect means navigating away from the dialog entirely. Set
    `[autoStart]="false"` whenever the component is embedded rather than owning the route.
  </Accordion>

  <Accordion title="Validation messages don't update after a language change">
    They will — messages are translated from the error `kind` (`login.errors.required`), not baked in at
    validation time, so a later language change is reflected automatically. If they appear frozen, check that the
    translation scope providing `login.errors.*` is actually loaded for the new language.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Authentication flows" href="/atomic-angular/auth/authentication-flows">
    How every piece — guard, interceptor, sign-in, logout — fits together end to end.
  </Card>

  <Card title="AuthGuard" href="/atomic-angular/auth/auth-guard">
    Protects routes, and redirects to change-password when the session's password has expired.
  </Card>
</Cards>
