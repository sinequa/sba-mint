# Signed Out (/atomic-angular/auth/signed-out)



`SignedOut` is the post-logout confirmation shown on the `/logout` route by
[`AuthPageComponent`](/atomic-angular/auth/authentication-flows). It states that the session has ended and offers a single
explicit action to sign in again.

<Callout title="Why this view exists">
  In the external authentication modes (`sso`, `oauth`, `saml`, `bearer`), [Sign In](/atomic-angular/auth/sign-in) starts the
  handshake as soon as it mounts. Rendering the sign-in form on `/logout` would therefore re-authenticate the
  user immediately — a spinner that loops straight back in, defeating the logout. This view breaks that loop.
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="signed-out-basic" title="Routed automatically by AuthPageComponent">
  <Lang value="angular">
    ```ts title="app.routes.ts"
    import { AuthPageComponent } from "@sinequa/atomic-angular";
    import type { Routes } from "@angular/router";

    export const routes: Routes = [{ path: "logout", component: AuthPageComponent }];
    ```
  </Lang>
</CodeSample>

## How it works [#how-it-works]

```mermaid
flowchart TD
    Logout["/logout route"] --> AuthPage["AuthPageComponent"]
    AuthPage --> View{"routeConfig.path === logout?"}
    View -->|yes| SignedOut["SignedOutComponent"]
    View -->|no| SignIn["SignInComponent"]
    SignedOut --> Action["signInAgain()"]
    Action --> Navigate["navigate to loginPath, returnUrl: /"]
```

The `returnUrl` is not decorative: in the external modes, the sign-in screen only navigates away once the
handshake completes **if** a `returnUrl` is present — without one it sits on the loader forever.

## Inline, with your own content [#inline-with-your-own-content]

`SignedOutComponent` is the auth-page block: the logo and a card around `SignedOutContentComponent`
(`<signed-out-content>`), which holds the message and the action and nothing else. Use the latter anywhere the
logo has no place — a page, a dialog body — and project your own content into it.

<CodeSample id="signed-out-content" title="Inline, with custom content">
  <Lang value="angular">
    ```ts title="goodbye.component.ts"
    import { Component } from "@angular/core";
    import { SignedOutContentComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "app-goodbye",
      imports: [SignedOutContentComponent],
      template: `
        <signed-out-content>
          <p>Closed a shared computer? Read our security tips.</p>
        </signed-out-content>

        <signed-out-content>
          <h2 signed-out-message>See you soon!</h2>
          <a signed-out-actions href="https://example.com">Back to the website</a>
        </signed-out-content>
      `
    })
    export class GoodbyeComponent {}
    ```
  </Lang>
</CodeSample>

| Slot                   | Content                                                                                          |
| ---------------------- | ------------------------------------------------------------------------------------------------ |
| default                | Extra content, between the message and the action. `<signed-out>` forwards its own content here. |
| `[signed-out-message]` | Replaces the title and the description.                                                          |
| `[signed-out-actions]` | Replaces the "sign in" button.                                                                   |

The two named slots fall back to the built-in content when nothing is projected.

## Options [#options]

### SignedOutContentComponent [#signedoutcontentcomponent]

<TypeTable
  type="{
  showTitle: { description: &#x22;Renders the built-in title. Ignored when `[signed-out-message]` is projected.&#x22;, type: &#x22;boolean&#x22;, default: &#x22;true&#x22; },
  showActions: { description: &#x22;Renders the action row. Set `false` when the container owns the actions and calls `signInAgain()`.&#x22;, type: &#x22;boolean&#x22;, default: &#x22;true&#x22; },
}"
/>

`signIn` is emitted when the user clicks "sign in", before the navigation. Call `event.preventDefault()` in the
handler to take over (a custom login, your own endpoint…). `signInAgain(): void` emits it, then — unless
prevented — navigates to `loginPath` (default `/login`) with `returnUrl: "/"`.

<CodeSample id="signed-out-sign-in" title="Take over the sign-in click">
  <Lang value="angular">
    ```ts title="goodbye.component.ts"
    import { Component } from "@angular/core";
    import { SignedOutContentComponent, SignedOutSignInEvent } from "@sinequa/atomic-angular";

    @Component({
      selector: "app-goodbye",
      imports: [SignedOutContentComponent],
      template: `<signed-out-content (signIn)="onSignIn($event)" />`
    })
    export class GoodbyeComponent {
      onSignIn(event: SignedOutSignInEvent) {
        event.preventDefault(); // skips the default navigation to loginPath
        // your own sign-in behaviour
      }
    }
    ```
  </Lang>
</CodeSample>

### SignedOutComponent [#signedoutcomponent]

Same `signIn` output, re-emitted from `SignedOutContentComponent`. Its projected content goes to the default slot of
`SignedOutContentComponent`.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Clicking &#x22;Sign in&#x22; leaves the user on a permanent loader in SSO/OAuth/SAML mode">
    Check that navigation actually attached a `returnUrl` — `signInAgain()` always sets one, so this usually means
    a custom router configuration stripped or overrode the query params on the way to `/login`.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Authentication flows" href="/atomic-angular/auth/authentication-flows">
    Why /logout renders this view instead of the sign-in form, end to end.
  </Card>
</Cards>
