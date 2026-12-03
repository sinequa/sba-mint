# Signed Out

The post-logout confirmation: a "you are signed out" message and a single action to sign in again. Two components share one implementation:

- `<signed-out-content>` — the content and nothing else. No logo, no card: drop it inline anywhere, in a page or a dialog body.
- `<signed-out>` — the auth-page block: the logo and a card around that same content. It is what `<auth-page>` renders on `/logout`.

## Imports

```ts
import { SignedOutComponent, SignedOutContentComponent } from "@sinequa/atomic-angular";
```

## Inline

<demo-signed-out-content></demo-signed-out-content>

```html
<signed-out-content />
```

`showTitle` and `showActions` (both `true` by default) hide the built-in title and the action row. A container that owns the actions — a dialog footer — sets `[showActions]="false"` and calls `signInAgain()` itself.

## As an auth page block

<demo-signed-out-block></demo-signed-out-block>

```html
<signed-out />
```

Content projected into `<signed-out>` is shown between the message and the button:

<demo-signed-out-card-extra></demo-signed-out-card-extra>

```html
<signed-out>
  <p>Closed a shared computer? <a href="/help">Read our security tips</a>.</p>
</signed-out>
```

`<signed-out>` only forwards the default slot. To replace the message or the action inside a card, use `<signed-out-content>` in your own surface.

## Adding your own content

Whatever is projected into the default slot is shown between the message and the action. `<signed-out>` forwards its projected content to that same slot.

<demo-signed-out-extra></demo-signed-out-extra>

```html
<signed-out-content>
  <p>Closed a shared computer? <a href="/help">Read our security tips</a>.</p>
</signed-out-content>
```

## Replacing the message or the action

Two named slots replace a part of the built-in content. They fall back to it when nothing is projected.

| Slot | Replaces |
| ---- | -------- |
| `[signed-out-message]` | the title and the description |
| `[signed-out-actions]` | the "sign in" button |

<demo-signed-out-custom></demo-signed-out-custom>

```html
<signed-out-content>
  <div signed-out-message>
    <h2>See you soon!</h2>
    <p>Your session on Acme Search has ended.</p>
  </div>
  <div signed-out-actions>
    <a href="https://example.com">Back to the website</a>
  </div>
</signed-out-content>
```

The named slots are only available on `<signed-out-content>`: to customize them inside a card, wrap it in your own surface.

## Fully custom

Everything at once, in a surface of your own: your logo, your message, extra content and your actions. The button keeps the default behaviour by calling `signInAgain()` on the component, through a template reference. The demo cancels the navigation with `(signIn)` so it stays on the page.

<demo-signed-out-full></demo-signed-out-full>

```html
<section class="card">
  <img src="logo.svg" alt="Acme" />

  <signed-out-content #content (signIn)="onSignIn($event)">
    <div signed-out-message>
      <h2>See you soon!</h2>
      <p>Your session on Acme Search has ended.</p>
    </div>

    <p>Closed a shared computer? <a href="/help">Read our security tips</a>.</p>

    <div signed-out-actions>
      <button type="button" variant="primary" (click)="content.signInAgain()">Sign back in</button>
      <a href="https://example.com">Back to the website</a>
    </div>
  </signed-out-content>
</section>
```

Without the `(signIn)` handler, `signInAgain()` navigates to the login screen as usual.

## Customizing the "sign in" click

The built-in button emits `(signIn)` before it navigates. Call `event.preventDefault()` in the handler to take over: the navigation to the login screen is skipped and your code decides what happens (open a custom login, call your own endpoint, redirect elsewhere…). Without `preventDefault()`, the handler only observes the click and the default navigation still runs.

<demo-signed-out-click></demo-signed-out-click>

```html
<signed-out-content (signIn)="onSignIn($event)" />
```

```typescript
onSignIn(event: SignedOutSignInEvent) {
  event.preventDefault();
  // your own sign-in behaviour
}
```

`<signed-out>` re-emits the same event. A projected `[signed-out-actions]` replaces the button altogether, so it has no `(signIn)`: call `signInAgain()` on the component (template reference) if you still want the default behaviour from your own button.

## Why a dedicated view

In the external-auth modes (`sso` / `oauth` / `saml`) the sign-in form starts the handshake as soon as it is displayed. Showing it on `/logout` would re-authenticate the user at once — a spinner that loops straight back in — and the logout would have no visible effect. This view gives a clear "signed out" state and leaves the decision to the user.

## The sign-in action

The built-in button calls `signInAgain()`, which navigates to `client.config.loginPath ?? "/login"` with `returnUrl=/`.

The `returnUrl` is required: in the external-auth modes the sign-in screen only navigates away once the handshake completes if a `returnUrl` is present, otherwise it stays on the loader. The user lands on the application root after signing in again.

## Notes

- Texts come from the `login` Transloco scope: `login.signedOutTitle`, `login.signedOutDescription` and `login.connect` (the button label).
- `<signed-out>` reuses the shared `FORM_SURFACE_CLASS`, so it matches the sign-in, forgot-password and change-password cards.
- To force the block from `<auth-page>` outside the `/logout` route, use `mode="signedout"`. See the Auth Page.

## API Reference

### SignedOutContentComponent

| Input         | Type      | Default | Description                                                                       |
| ------------- | --------- | ------- | --------------------------------------------------------------------------------- |
| `showTitle`   | `boolean` | `true`  | Renders the built-in title. Ignored when `[signed-out-message]` is projected.     |
| `showActions` | `boolean` | `true`  | Renders the action row (built-in button or projected `[signed-out-actions]`).     |

| Output   | Type                   | Description                                                                              |
| -------- | ---------------------- | ---------------------------------------------------------------------------------------- |
| `signIn` | `SignedOutSignInEvent` | Emitted before the default navigation. `event.preventDefault()` skips the navigation.   |

`signInAgain()` emits `signIn`, then — unless prevented — navigates to `client.config.loginPath ?? "/login"` with `returnUrl=/`.

### SignedOutComponent

Selectors `signed-out`, `SignedOut`, `signedout`. Same `signIn` output, re-emitted from `<signed-out-content>`. Its projected content goes to the default slot of `<signed-out-content>`.
