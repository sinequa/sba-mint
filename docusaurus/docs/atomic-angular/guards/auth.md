---
title: AuthGuard
---

The `AuthGuard` is a functional route guard that checks the user is authenticated (and, in
credentials mode, that the password is not expired) before allowing access to protected routes.

### Key features

- Returns a `CanActivateFn` (Angular's modern functional guard).
- Reads the authentication mode from the typed `globalConfig.authMode` (see
  *[Authentication flows](../authentication-flows.md)*).
- Checks authentication with `isAuthenticated()` from `@sinequa/atomic`.

### What it does

```mermaid
flowchart TD
    A([canActivate]) --> Login{url starts with /login?}
    Login -- yes --> Allow([allow])
    Login -- no --> Auth{isAuthenticated<br/>OR authMode = sso?}
    Auth -- no --> ToLogin[navigate loginPath ?returnUrl]
    Auth -- yes --> Princ{PrincipalStore loaded?<br/>initialize if 'initial'}
    Princ -- failed / not loaded --> ToLogin
    Princ -- loaded --> Pwd{credentials mode<br/>& password expired<br/>& partition editable?}
    Pwd -- yes --> ChangePwd[navigate /login?mode=changepassword]
    Pwd -- no --> Allow
```

- **SSO mode** (`authMode.kind === 'sso'`): the browser/proxy carries the auth, so an unauthenticated
  state is let through (the session is established out of band).
- **Not authenticated** (non-SSO): redirect to `loginPath` with the original URL as `returnUrl`.
- **Authenticated**: the `PrincipalStore` is initialized if still in its `initial` state; if it fails
  to load, the guard redirects to the login page.
- **Credentials mode, expired password**: when the partition is editable and the password is expired,
  the guard redirects to `/login?mode=changepassword&alert=passwordExpired` so the change-password
  view is shown.

:::warning Routes to declare
The `loginPath` route (default `/login`) **and** the `/error` route must exist in your routes
configuration. Route `/login` (and `/logout`) to `AuthPageComponent` — not `SignInComponent`
directly — so the `changepassword` / `forgotpassword` views render (see
*[Authentication flows](../authentication-flows.md)*).
:::

### Configuration

The guard reads from `globalConfig`:

- `authMode` — the source of truth for the authentication method (`credentials`, `sso`, `oauth`,
  `saml`, `bearer`, `unknown`). The legacy `useCredentials` / `useSSO` booleans still work as
  deprecated derived getters, but new code should branch on `authMode.kind`.
- `loginPath` — where to redirect when authentication is needed (default `/login`).

### Usage

```ts
import { AuthGuard, AuthPageComponent, ErrorComponent } from '@sinequa/atomic-angular';

export const routes: Routes = [
  { path: 'login',  component: AuthPageComponent },   // credentials / changepassword / forgotpassword
  { path: 'logout', component: AuthPageComponent },
  { path: 'error',  component: ErrorComponent },
  { path: 'some-path', component: SomeComponent, canActivate: [AuthGuard()] },
];
```
