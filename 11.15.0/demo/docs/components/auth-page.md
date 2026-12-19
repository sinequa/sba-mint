# Auth Page

The full-page authentication shell: it switches between sign-in, change-password, forgot-password and the post-logout confirmation.

## Imports

```ts
import { AuthPageComponent } from "@sinequa/atomic-angular";
```

## The views

`mode` forces a view. Without it, the view comes from the route (the `/logout` route shows `signed-out`, anything else shows the sign-in form) and from the `mode`, `username` and `alert` query parameters. The host is `min-h-screen` and centres its content, so the demo overrides the height. Nothing is sent to a server until a form is submitted.

<demo-auth-page></demo-auth-page>

```html
<auth-page />
<auth-page mode="forgotpassword" />
```

## Signed out

`signed-out` is what `/logout` renders instead of the sign-in form, so the external-auth modes (`sso` / `oauth` / `saml`) do not re-authenticate the user at once. Force it with `mode="signedout"`. It has its own page: Signed Out.

## Customizing the `/logout` route

Project your own element with the `auth-signed-out` attribute: it replaces the whole signed-out view — logo, card and content — so it brings its own surface. Build it from `<signed-out-content>`, which offers the message, extra-content and action slots (see Signed Out).

<demo-auth-logout-custom></demo-auth-logout-custom>

```ts
// app.routes.ts — the route path must stay "logout": <auth-page> picks the view from it
{ path: "logout", component: LogoutPage }
```

```html
<!-- logout-page.html -->
<auth-page>
  <section auth-signed-out class="card">
    <img src="logo.svg" alt="Acme" />

    <signed-out-content>
      <div signed-out-message>
        <h2>See you soon!</h2>
        <p>Your session on Acme Search has ended.</p>
      </div>

      <p>Closed a shared computer? <a href="/help">Read our security tips</a>.</p>
    </signed-out-content>
  </section>
</auth-page>
```

Without the projected element the default view is shown. Each view has its slot: `auth-sign-in`, `auth-change-password`, `auth-forgot-password` and `auth-signed-out`. A projected view that is not the current one is not rendered.

## Customizing the sign-in view

Same mechanism with `auth-sign-in`. Build it from `<sign-in-form>`, which has its own slots (message, extra content, forgot-password link, actions). Drive the page from the projected content with a template reference: `page.show('forgotpassword')` switches the view, `page.passwordExpired($event)` shows the change-password view with the expired-password alert.

The demo below is the whole flow, custom: click **Forgot password** to open the custom forgot-password view (`auth-forgot-password`), then Cancel to come back. Both views are projected into the same `<auth-page>`, which shows the one matching the current view.

<demo-auth-login-custom></demo-auth-login-custom>

```html
<auth-page #page>
  <section auth-sign-in class="card">
    <img src="logo.svg" alt="Acme" />

    <sign-in-form (forgotPassword)="page.show('forgotpassword')" (changePassword)="page.passwordExpired($event)">
      <p sign-in-message>Sign in with your Acme account.</p>
      <p>By signing in you accept the <a href="/terms">terms</a>.</p>
    </sign-in-form>
  </section>

  <section auth-forgot-password class="card">
    <img src="logo.svg" alt="Acme" />

    <forgot-password-form (cancel)="page.show('signin')" (success)="page.show('signin')">
      <div forgot-password-message>
        <h2>Lost your password?</h2>
        <p>Enter your Acme username, we will email you a link.</p>
      </div>
      <p>No email after 5 minutes? <a href="/help">Contact support</a>.</p>
    </forgot-password-form>
  </section>
</auth-page>
```

A view without a projected element keeps its default: here the expired-password flow (`page.passwordExpired($event)`) still lands on the default change-password view.

## Customizing the forgot-password and change-password views

Same mechanism with `auth-forgot-password` and `auth-change-password`. Build them from `<forgot-password-form>` and `<change-password-form>`, which carry the behaviour and have their own slots (see Forgot Password and Change Password). Go back to sign-in with `page.show('signin')` from `(cancel)` and `(success)`.

<demo-auth-forgot-custom></demo-auth-forgot-custom>

```html
<auth-page #page>
  <section auth-forgot-password class="card">
    <img src="logo.svg" alt="Acme" />

    <forgot-password-form (cancel)="page.show('signin')" (success)="page.show('signin')">
      <p>No email after 5 minutes? <a href="/help">Contact support</a>.</p>
    </forgot-password-form>
  </section>
</auth-page>
```

<demo-auth-change-custom></demo-auth-change-custom>

```html
<auth-page #page>
  <section auth-change-password class="card">
    <img src="logo.svg" alt="Acme" />

    <change-password-form [username]="page.username()" [alert]="page.alert()" (cancel)="page.show('signin')">
      <p change-password-message>Your password must be changed every 90 days.</p>
    </change-password-form>
  </section>
</auth-page>
```

`page.username()` and `page.alert()` carry what the sign-in form reported on an expired password (`page.passwordExpired($event)`).

> **Never project `<sign-in>` into a slot.** Angular creates projected content even when its view is not shown, and `<sign-in>` starts the SSO / OAuth / SAML handshake as soon as it is created: it would re-authenticate the user on `/logout`. `<sign-in-form>` has no side effect.
>
> A custom `auth-sign-in` works in every auth mode: the page still renders the sign-in view through `<sign-in>`, which keeps driving the SSO / OAuth / SAML / bearer handshake and its loader. Your element only replaces the credentials form, and is shown where that form would be (credentials mode, or an external mode that found no provider). It must contain a `<sign-in-form>`: that is how the page knows a custom view was provided. `<sign-in>` listens to the `success` of that form, so the "password expires soon" notice still shows after a successful sign-in.

## Notes

- An expired password reported by the sign-in form switches the view to `changepassword` through the `(changePassword)` event, with the `login.passwordExpired` alert.
- Both forms return to `signin` on cancel, and the forgot-password form also on success.
- The sub-views have their own pages: Sign In, Forgot Password, Change Password and Signed Out.

## API Reference

### AuthPageComponent

| Input  | Type                                                                | Default     | Description                                          |
| ------ | ------------------------------------------------------------------- | ----------- | ---------------------------------------------------- |
| `mode` | `"signin" \| "changepassword" \| "login" \| "forgotpassword" \| "signedout"` | `undefined` | Forces a view. Defaults to the one derived from the route. |

| Slot (attribute) | Replaces |
| ---------------- | -------- |
| `auth-sign-in` | the sign-in view |
| `auth-change-password` | the change-password view |
| `auth-forgot-password` | the forgot-password view |
| `auth-signed-out` | the signed-out view |

| Method                      | Returns | Description                                                                     |
| --------------------------- | ------- | ------------------------------------------------------------------------------- |
| `show(view)`                | `void`  | Shows a view (`AuthView`).                                                      |
| `passwordExpired(username)` | `void`  | Shows the change-password view for `username`, with the expired-password alert. |
