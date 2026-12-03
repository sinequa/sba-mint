# Passwords (/atomic/users/passwords)



Only relevant where the server holds the passwords — a `credentials` deployment. With SSO, OAuth, SAML or a
token, the identity provider owns them and these calls do not apply.

## Changing a password [#changing-a-password]

```ts title="two calls, two situations" partial
// The user knows their password: prove it.
await client.api.password.change(newPassword, currentPassword);

// Following a reset link: the token in the session stands in for the old password.
await client.api.password.change(newPassword);
```

The response is `{ success: boolean, message?: string }` — so &#x2A;*check `success`**, do not assume a resolved
promise means it worked.

<CodeSample id="password-change" title="A change-password form">
  <Lang value="js">
    ```ts title="src/change-password.ts"
    import { createAtomicClient } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    await client.initializeConfig();
    await client.auth.login();

    export async function changePassword(current: string, next: string) {
      // A resolved promise does not mean success: the server reports it in the body.
      const result = await client.api.password.change(next, current);

      if (!result.success) {
        // The message carries the server's own policy explanation — show it verbatim
        // rather than guessing why it was refused.
        throw new Error(result.message ?? "The password could not be changed.");
      }

      // The session survives the change; nothing to re-establish.
      return result;
    }
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/change-password.component.ts"
    import { ChangeDetectionStrategy, Component, inject, signal } from "@angular/core";
    import { SINEQUA } from "./sinequa";

    @Component({
      selector: "app-change-password",
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `
        <form (submit)="submit($event)">
          <input type="password" autocomplete="current-password" [value]="current()"
                 (input)="current.set(value($event))" />
          <input type="password" autocomplete="new-password" [value]="next()"
                 (input)="next.set(value($event))" />

          <button type="submit" [disabled]="busy() || !current() || !next()">Change</button>

          @if (message()) {
            <p role="alert">{{ message() }}</p>
          }
        </form>
      `,
    })
    export class ChangePasswordComponent {
      private readonly client = inject(SINEQUA);

      readonly current = signal("");
      readonly next = signal("");
      readonly busy = signal(false);
      readonly message = signal("");

      async submit(event: Event) {
        event.preventDefault();
        this.busy.set(true);

        try {
          const result = await this.client.api.password.change(this.next(), this.current());

          // A resolved promise does not mean success: the server says so in the body.
          this.message.set(
            result.success
              ? "Password changed."
              : (result.message ?? "The password could not be changed."),
          );
        } finally {
          this.busy.set(false);
        }
      }

      value(event: Event) {
        return (event.target as HTMLInputElement).value;
      }
    }
    ```
  </Lang>

  <Lang value="react">
    ```tsx title="src/ChangePassword.tsx"
    import { type FormEvent, useState } from "react";
    import { sinequa } from "./sinequa";

    export function ChangePassword() {
      const [current, setCurrent] = useState("");
      const [next, setNext] = useState("");
      const [message, setMessage] = useState("");
      const [busy, setBusy] = useState(false);

      async function submit(event: FormEvent) {
        event.preventDefault();
        setBusy(true);

        try {
          const result = await sinequa.api.password.change(next, current);

          // A resolved promise does not mean success: the server says so in the body.
          setMessage(
            result.success ? "Password changed." : (result.message ?? "The password could not be changed."),
          );
        } finally {
          setBusy(false);
        }
      }

      return (
        <form onSubmit={submit}>
          <input
            type="password"
            autoComplete="current-password"
            value={current}
            onChange={(event) => setCurrent(event.target.value)}
          />
          <input
            type="password"
            autoComplete="new-password"
            value={next}
            onChange={(event) => setNext(event.target.value)}
          />

          <button type="submit" disabled={busy || !current || !next}>
            Change
          </button>

          {message && <p role="alert">{message}</p>}
        </form>
      );
    }
    ```
  </Lang>
</CodeSample>

## Forgotten password [#forgotten-password]

`client.api.password.sendResetEmail(userName)` asks the server to mail a reset link. The response carries
`email` — usually masked — and `passwordResetTokenExpiry`, which is worth showing so the user knows how long
they have.

```ts title="asking for a reset link" partial
const { email, passwordResetTokenExpiry } = await client.api.password.sendResetEmail(userName);

// Say where it went and how long it lasts, without confirming whether the account exists.
console.log(`If that account exists, a link was sent to ${email ?? "your address"}.`);
```

<Callout type="warn" title="This call crashes outside a browser">
  It builds its redirect URL from `window.location.origin` with no guard, so it throws `ReferenceError: window is
  not defined` in Node — in a server-rendered page, or a test running without a DOM. It is listed as a defect;
  call it only from the browser until it takes the URL as a parameter.
</Callout>

## Warning before expiry [#warning-before-expiry]

`principal.passwordExpirationDate` lets you warn ahead of time rather than at the moment of lockout. Two
exported helpers read it:

```ts title="a timely warning" partial
import { expiresSoon, isExpired } from "@sinequa/atomic";

const date = principal.passwordExpirationDate ?? undefined;

if (isExpired(date)) promptChangeNow();
else if (expiresSoon(date, 7)) showBanner("Your password expires within a week.");
```

Both tolerate `undefined`, which is what you get on a deployment that does not track expiry. `expiresSoon`
defaults to a seven-day window.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Treating a resolved promise as success">
    Both calls resolve with a body describing the outcome. `change` returns `{ success, message }`, and a refused
    password — too short, reused, against policy — comes back with `success: false` and an explanation.

    Read `success`. Show `message` verbatim: it is the server's own policy text, and guessing at a reason produces a
    worse message than the one you already have.
  </Accordion>

  <Accordion title="Offering these on an SSO or OAuth deployment">
    The server does not hold the password. A change-password form there either fails or, worse, changes something
    the identity provider ignores.

    Check the mode: `isExternalAuthMode(client.config.authMode)` is `true` wherever these calls do not belong.
  </Accordion>

  <Accordion title="Calling sendResetEmail from Node">
    It throws on `window`. That includes an SSR pass, a scheduled job, and a test in a Node environment.
  </Accordion>

  <Accordion title="Revealing whether an account exists">
    The response tells you the address it mailed. Echoing "no account found" back to an anonymous form turns it into
    an account-enumeration oracle.

    Show the same message either way — "if that account exists, a link was sent".
  </Accordion>

  <Accordion title="Signing the user out after a change">
    The session survives the change; the cookie is still valid. Forcing a sign-out is friction with no security
    benefit, since the session was already proven by the current password.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Username and password" href="/atomic/auth/credentials">
    The sign-in these calls complement.
  </Card>

  <Card title="The current user" href="/atomic/users/principal">
    Where the expiry date comes from.
  </Card>

  <Card title="Choosing an auth mode" href="/atomic/auth">
    Deciding whether passwords apply at all.
  </Card>
</Cards>
