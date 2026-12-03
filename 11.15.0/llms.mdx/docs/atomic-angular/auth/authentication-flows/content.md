# Authentication flows (/atomic-angular/auth/authentication-flows)



This page describes how `@sinequa/atomic-angular` **orchestrates** authentication — how the pieces fit
together and how every flow is handled. It is the Angular-side companion to the core state machine
documented by `@sinequa/atomic` (detection, `login()` resolution, the OAuth/SAML redirect loop guard, error
envelopes) — this page never repeats that part, only what Angular adds on top of it.

## The pieces [#the-pieces]

<TypeTable
  type="{
  bootstrapApp: { type: &#x22;APP_INITIALIZER&#x22;, description: &#x22;Resolves config, signs in, initializes the app.&#x22; },
  &#x22;signIn()&#x22;: { type: &#x22;function&#x22;, description: &#x22;Acts on globalConfig.authMode to start the right flow.&#x22; },
  AuthGuard: { type: &#x22;CanActivateFn factory&#x22;, description: &#x22;Protects routes; handles unauthenticated + expired-password.&#x22; },
  AuthPageComponent: { type: &#x22;component&#x22;, description: 'Hosts the signin / changepassword / forgotpassword / signedout views.' },
  SignInComponent: { type: &#x22;component&#x22;, description: &#x22;Credentials form or loader (external auth).&#x22; },
  SignedOutComponent: { type: &#x22;component&#x22;, description: &#x22;Post-logout confirmation shown on /logout (no auto re-auth).&#x22; },
  authInterceptorFn: { type: &#x22;HttpInterceptorFn&#x22;, description: &#x22;Retries a 401 once after re-auth, on the HttpClient channel.&#x22; },
  &#x22;auth.recoverFromUnauthorized&#x22;: { type: &#x22;@sinequa/atomic&#x22;, description: &#x22;Same recovery for the requests atomic issues itself, wired by bootstrapApp.&#x22; },
}"
/>

## Required routes [#required-routes]

```ts title="app.routes.ts"
import { AuthGuard, AuthPageComponent, ErrorComponent } from "@sinequa/atomic-angular";
import type { Routes } from "@angular/router";

export const routes: Routes = [
  { path: "login", component: AuthPageComponent }, // not SignInComponent directly
  { path: "logout", component: AuthPageComponent },
  { path: "error", component: ErrorComponent },
  // ...protected routes use canActivate: [AuthGuard()]
];
```

<Callout title="Route /login and /logout to AuthPageComponent">
  `AuthPageComponent` switches between the sign-in, change-password, forgot-password and signed-out views (from
  the route path and the `mode` query param) — in particular `/logout` renders the signed-out confirmation, not
  the sign-in form. `SignInComponent` alone only renders the credentials form and ignores the route.
</Callout>

## Bootstrap sequence [#bootstrap-sequence]

```mermaid
sequenceDiagram
    participant Main as APP_INITIALIZER
    participant Boot as bootstrapApp
    participant Init as initializeAppConfig
    participant Sign as signIn
    participant Login as login
    participant App as ApplicationService

    Main->>Boot: provideAppInitializer(bootstrapApp)
    Boot->>Init: await initializeAppConfig()
    Init-->>Boot: authMode + backendUrl, or throws to /error
    Boot->>Sign: signIn()
    Sign->>Login: login(), per authMode
    Login-->>Sign: authenticated?
    Sign-->>Boot: authenticated true or false
```

When authenticated, `bootstrapApp` awaits `initialize(createRoutes)` (routing to `/error` on failure); when
not, `signIn()` has already navigated to `/login` (credentials) or reloaded the page (`sso`).

## `signIn()` per mode [#signin-per-mode]

<TypeTable
  type="{
  credentials: { type: '&#x22;credentials&#x22;', description: 'Navigate to loginPath (show the form) — resolves false.' },
  sso: { type: '&#x22;sso&#x22;', description: &#x22;window.location.reload() so the proxy/browser performs the handshake — resolves false.&#x22; },
  &#x22;oauth · saml&#x22;: { type: '&#x22;oauth&#x22; | &#x22;saml&#x22;', description: &#x22;Delegate to login(), which redirects to the provider.&#x22; },
  bearer: {
    type: '&#x22;bearer&#x22;',
    description:
      &#x22;Delegate to login(). No session is looked for — the token authenticates every request through its Authorization header — but a session cookie is still requested so the browser can load previews and thumbnails on its own.&#x22;,
  },
  unknown: {
    type: '&#x22;unknown&#x22;',
    description:
      &#x22;Delegate to login() (session-first; it probes server-side auto-authentication — e.g. OIDC, recorded as sso on success — then resolves to credentials on failure).&#x22;,
  },
}"
/>

On a recoverable **401** it routes to `loginPath`; on a &#x2A;*fatal (non-401)** error it routes to `/error` with
the reason and resolves `false`, so the app never fires further doomed authenticated calls.

## Token expiry and 401 re-authentication [#token-expiry-and-401-re-authentication]

Sessions use a **sliding refresh** (handled in `@sinequa/atomic`): every response carrying a
`sinequa-jwt-refresh` header re-stores the token, so an active user never expires mid-use. Expiry only
happens after idle time, or server-side revocation.

When a token has expired, the next API call answers **401**, and the recovery runs on two channels that never
handle the same request — registering both is correct, not duplicated:

<TypeTable
  type="{
  &#x22;auth.recoverFromUnauthorized&#x22;: { type: &#x22;wired by bootstrapApp&#x22;, description: &#x22;Every request @sinequa/atomic issues on its own transport.&#x22; },
  authInterceptorFn: { type: &#x22;HttpInterceptorFn&#x22;, description: &#x22;Every request built with Angular's HttpClient — @sinequa/agent, @sinequa/assistant, your own code.&#x22; },
}"
/>

Each calls `signIn()` and replays the original request at most once — an `AUTH_RETRIED` context guard
prevents an infinite loop on the interceptor side. Some requests never trigger a recovery at all: audit
events (fire-and-forget telemetry), the sign-in's own probes (their 401 is the answer being asked for), and
anything trailing behind a deliberate `logout()` (see below). `signIn()` also never redirects when the user
is already on an authentication screen — they are already where they belong.

## Logout [#logout]

The user menu's logout action clears the local token. The challenge response may carry a `logoutUrl` — the
provider end-session endpoint for OAuth/SAML:

```mermaid
flowchart TD
    LO["handleLogout calls logout()"] --> Q{"logoutUrl present?"}
    Q -->|"yes, oauth/saml"| Prov["location.href = logoutUrl -> IdP end-session"]
    Q -->|no| Nav["navigate to /logout"]
    Nav --> SO["AuthPageComponent: routeConfig.path = logout -> signedout view"]
    SO --> Btn["Sign in -> loginPath -> normal handshake"]
```

`/logout` renders the **signed-out** view, not the sign-in form — this matters for the external modes, where
`SignInComponent` auto-initiates its handshake on mount: rendering it on `/logout` would immediately
re-authenticate the user, a spinner that loops back in. See [Signed Out](/atomic-angular/auth/signed-out).

### Requests that trail behind the logout [#requests-that-trail-behind-the-logout]

A view being torn down as the router leaves the page, a save already in flight, a telemetry event — all of
them can reach the server moments later, on a cookie that has just been deleted, and answer 401. Nothing
recovers from those: `@sinequa/atomic` (2.3.2+) closes the recovery from a deliberate `logout()` until the
next successful authentication, and `signIn()` refuses to redirect away from an authentication screen. Without
either, the audit event's 401 re-probed the session, found it gone, and replaced the "signed out" confirmation
with `/login?returnUrl=/logout` — signing back in then returned the user to the logout page.

## Customizing the views [#customizing-the-views]

`AuthPageComponent` shows one of four views. Replace any of them by projecting your own element with the matching
attribute: `auth-sign-in`, `auth-change-password`, `auth-forgot-password` or `auth-signed-out`. The element
replaces the **whole** view — logo, card and content — so it brings its own surface. Build it from the form
components (`<sign-in-form>`, `<signed-out-content>`…), which carry the behaviour and have their own slots. A view
without a projected element keeps its default.

<CodeSample id="auth-page-custom-logout" title="A fully custom /logout">
  <Lang value="angular">
    ```ts title="logout-page.component.ts"
    import { Component } from "@angular/core";
    import { AuthPageComponent, SignedOutContentComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "logout-page",
      imports: [AuthPageComponent, SignedOutContentComponent],
      template: `
        <auth-page>
          <section auth-signed-out class="card">
            <img src="logo.svg" alt="Acme" />

            <signed-out-content>
              <div signed-out-message>
                <h2>See you soon!</h2>
                <p>Your session on Acme Search has ended.</p>
              </div>
            </signed-out-content>
          </section>
        </auth-page>
      `,
    })
    export class LogoutPageComponent {}
    ```
  </Lang>
</CodeSample>

Route it with `{ path: "logout", component: LogoutPageComponent }`: `AuthPageComponent` picks the signed-out view from the
route path, so the path must stay `logout`.

### A complete example: customizing an application's `/login` and `/logout` [#a-complete-example-customizing-an-applications-login-and-logout]

A typical application routes `login`, `logout` and `auth/:mode` straight to `AuthPageComponent` (Mint does exactly
this in its `routes.ts`). To customize it, keep the paths and swap the component of the routes you want to
change — the others keep the default screens:

```ts title="routes.ts"
import { AuthGuard, AuthPageComponent, ErrorComponent } from "@sinequa/atomic-angular";
import type { Routes } from "@angular/router";
import { LoginPageComponent } from "./auth/login-page.component";
import { LogoutPageComponent } from "./auth/logout-page.component";

export const routes: Routes = [
  { path: "login", component: LoginPageComponent }, // was AuthPageComponent
  { path: "logout", component: LogoutPageComponent }, // was AuthPageComponent
  { path: "auth/:mode", component: AuthPageComponent }, // unchanged
  { path: "error", component: ErrorComponent },
  // ...protected routes use canActivate: [AuthGuard()]
];
```

The custom `/login` below replaces the sign-in **and** the forgot-password views. The change-password view (reached
through `page.passwordExpired($event)` when the server reports an expired password) is not projected, so it keeps
its default. `(forgotPassword)` opens the custom forgot-password view, and Cancel / Send come back:

<CodeSample id="auth-page-custom-login" title="A custom /login with its own forgot-password">
  <Lang value="angular">
    ```ts title="login-page.component.ts"
    import { Component } from "@angular/core";
    import { AuthPageComponent, ForgotPasswordFormComponent, SignInFormComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "login-page",
      imports: [AuthPageComponent, SignInFormComponent, ForgotPasswordFormComponent],
      template: `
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
            </forgot-password-form>
          </section>
        </auth-page>
      `,
    })
    export class LoginPageComponent {}
    ```
  </Lang>
</CodeSample>

<Callout title="A custom sign-in view works in every auth mode">
  `AuthPageComponent` always renders the sign-in view through `<sign-in>`, which keeps driving the SSO / OAuth / SAML /
  bearer handshake and its loader. Your `auth-sign-in` element only replaces the credentials form (logo, card and form):
  it is shown where that form would be — in `credentials` mode, or in an external mode that found no provider. It must
  contain a `<sign-in-form>`: that is how the page knows a custom view was provided. Never project `<sign-in>` itself
  into a slot — Angular creates projected content even when its view is hidden, so it would start the handshake on
  `/logout` too.
</Callout>

`<sign-in>` listens to the `success` of your `<sign-in-form>`, so the "password expires soon" notice still shows after a
successful sign-in, with its "change password" action pre-filled with the username.

`AuthPageComponent` also reads the route it is rendered under, so a custom component for `/logout` must stay on the
`logout` path.

To drive the page from the projected content, take a template reference — `<auth-page #page>` — then call
`page.show('forgotpassword')` to switch view, or `page.passwordExpired($event)` from `(changePassword)` of
`<sign-in-form>` to show the change-password view with the expired-password alert.

<Callout type="warn" title="Never project <sign-in> into a slot">
  Angular creates projected content even when its view is not shown. `SignInComponent` starts the external
  handshake as soon as it is created, so projecting it would re-authenticate the user on `/logout` — the loop this
  page exists to avoid. Project `<sign-in-form>`, which has no side effect.
</Callout>

## What's next [#whats-next]

<Cards>
  <Card title="Sign In" href="/atomic-angular/auth/sign-in">
    The credentials form and the entry point of the whole sequence above.
  </Card>

  <Card title="AuthGuard" href="/atomic-angular/auth/auth-guard">
    The route guard that starts this sequence for a protected route.
  </Card>
</Cards>
