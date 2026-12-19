# Forgot Password

Form to request a password-reset email. Two components share one implementation:

- `<forgot-password-form>` — the form and nothing else. No logo, no card: drop it inline anywhere or into a dialog body.
- `<forgot-password>` — the auth-page block: the logo and a card around that same form.

The username field uses the galactik `input-group`.

## Inline

<demo-forgot-password></demo-forgot-password>

```html
<forgot-password-form (cancel)="back()" (success)="onSent()" />
```

A container that owns the buttons sets `[showActions]="false"` and drives the form through `submit()` and `canSubmit()`. `[showTitle]="false"` (default `true`) hides the title when the container already shows it, such as a dialog header.

## Adding your own content

`<forgot-password-form>` has content projection slots:

| Slot | Content |
| ---- | ------- |
| `[forgot-password-message]` | replaces the title and the description |
| default | between the username field and the actions (a help link, a notice) |
| `[forgot-password-actions]` | replaces the Cancel / Send row (a projected `<button type="submit">` submits the form, Enter included) |

The two named slots fall back to the built-in content when nothing is projected into them.

<demo-forgot-password-slots></demo-forgot-password-slots>

```html
<forgot-password-form>
  <div forgot-password-message>
    <h2>Lost your password?</h2>
    <p>Enter your Acme username, we will email you a link.</p>
  </div>
  <p>No email after 5 minutes? <a href="/help">Contact support</a>.</p>
  <button forgot-password-actions type="submit">Email me the link</button>
</forgot-password-form>
```

To replace the whole forgot-password view of the auth page, see Auth Page.

## As an auth page block

<demo-forgot-password-page></demo-forgot-password-page>

```html
<forgot-password (cancel)="back()" (success)="onSent()" />
```

## In a dialog (`createCallable`)

The library ships the dialog: the form sits in the `DialogBody`, and Cancel / Send are the standard `DialogFooter` buttons. The promise resolves with `"dialog-confirm"` once the reset email was requested.

<demo-forgot-password-callable></demo-forgot-password-callable>

```typescript
import { ForgotPassword } from "@sinequa/atomic-angular";

const outcome = await ForgotPassword.call();
```

## Notes

- Emits `cancel` and `success`. The form model is the `resetRequest` signal (`{ username }`) of `<forgot-password-form>`.
- It is a real `<form>`: **Enter submits**, and the submit button stays disabled until the username is filled. The required message shows once the field has been left.
- Submitting calls the real `client.api.password.sendResetEmail` (fails without a backend) — here it only demonstrates the form.
