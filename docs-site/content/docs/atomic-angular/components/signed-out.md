---
title: Signed Out
sidebar_class_name: new
---

The `SignedOut` component is the post-logout confirmation shown on the `/logout` route by [`AuthPageComponent`](../authentication-flows.mdx). It states that the session has ended and offers a single explicit action to sign in again.

It exists for a specific reason. In the external authentication modes (`sso`, `oauth`, `saml`, `bearer`), [`SignInComponent`](./sign-in.mdx) starts the handshake as soon as it mounts. Rendering the sign-in form on `/logout` would therefore re-authenticate the user immediately — a spinner that loops straight back in, defeating the logout. This view breaks that loop.

## Features

- Clear "signed out" state instead of a form that would silently re-authenticate
- One explicit action to sign in again, with the `returnUrl` the sign-in screen needs
- Honours a custom `loginPath` from the client configuration

## Usage

### Basic Example

```ts title="sample.component.ts"
import { Component } from "@angular/core";
import { SignedOutComponent } from "@sinequa/atomic-angular";

@Component({
  selector: "sample-component",
  imports: [SignedOutComponent],
  template: `<signed-out />`
})
export class SampleComponent {}
```

In practice you do not render it directly: route `/logout` to `AuthPageComponent`, which picks this view from the route path.

```ts title="app.routes.ts"
{ path: "logout", component: AuthPageComponent }
```

## API Reference

### Inputs

_None._

### Outputs

_None._

### Public members

| Name | Type | Description |
| --- | --- | --- |
| `signInAgain()` | `void` | Navigates to `loginPath` (default `/login`) with `returnUrl: "/"` |

## Schemas

### Component Interaction

```mermaid
flowchart TD
    Logout["/logout route"] --> AuthPage["AuthPageComponent"]
    AuthPage --> View{"routeConfig.path === logout?"}
    View -->|yes| SignedOut["SignedOutComponent"]
    View -->|no| SignIn["SignInComponent"]
    SignedOut --> Action["signInAgain()"]
    Action --> Navigate["navigate to loginPath with returnUrl /"]
    Navigate --> SignIn
```

### Store Interaction

```mermaid
sequenceDiagram
    participant User
    participant SignedOut as SignedOutComponent
    participant Client as ATOMIC_CLIENT
    participant Router
    SignedOut->>Client: config.loginPath
    Client-->>SignedOut: "/login"
    User->>SignedOut: click "Sign in"
    SignedOut->>Router: navigate([loginPath], { returnUrl: "/" })
```

## Notes

- The `returnUrl` is not decorative. In the external modes the sign-in screen only navigates away once the handshake completes **if** a `returnUrl` is present; without one it sits on the loader forever.
- This is the only authentication view that is not a form. It shares the same surface as the other three so the four screens stay visually consistent.
