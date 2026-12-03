# Username and password (/atomic/auth/credentials)



The mode where your interface does the work: nothing can be signed in automatically, so a form collects the
credentials and hands them to `login()`.

```ts title="the call" partial
await client.auth.login({ username, password });
```

<Callout title="Declaring the mode skips a request">
  `initializeConfig()` makes **no** pre-login request when `authMode` is already `credentials` — a form needs
  nothing from the server. It also clears any provider or token configuration, since none of it applies.
</Callout>

## A complete sign-in form [#a-complete-sign-in-form]

<CodeSample id="credentials-form" title="Sign in, with the three failure cases handled">
  <Lang value="js">
    ```ts title="src/sign-in.ts"
    import { AuthMode, UnauthorizedError, createAtomicClient } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
      authMode: AuthMode.credentials(),
    });

    await client.initializeConfig();

    // A session may already exist — from another tab, or a page reload. login() with no
    // arguments reports that truthfully, so do not render the form before asking.
    if (await client.auth.login()) {
      start();
    } else {
      renderForm();
    }

    function renderForm() {
      const form = document.querySelector("form")!;
      const error = document.querySelector("#error")!;

      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        error.textContent = "";

        const data = new FormData(form);
        const username = String(data.get("username") ?? "");
        const password = String(data.get("password") ?? "");

        try {
          await client.auth.login({ username, password });
          start();
        } catch (cause) {
          // A refused password throws — it does not return false.
          error.textContent =
            cause instanceof UnauthorizedError
              ? "Wrong username or password."
              : "Could not reach the server.";
        }
      });
    }

    function start() {
      console.log("signed in");
    }
    ```
  </Lang>

  <Lang value="angular">
    <Tabs items="[&#x22;sign-in.component.ts&#x22;, &#x22;app.config.ts&#x22;]">
      <Tab value="sign-in.component.ts">
        ```ts title="src/app/sign-in.component.ts"
        import { ChangeDetectionStrategy, Component, inject, signal } from "@angular/core";
        import { UnauthorizedError } from "@sinequa/atomic";
        import { SINEQUA } from "./sinequa";

        @Component({
          selector: "app-sign-in",
          changeDetection: ChangeDetectionStrategy.OnPush,
          template: `
            <form (submit)="signIn($event)">
              <input name="username" [value]="username()" (input)="username.set(value($event))" autocomplete="username" />
              <input
                name="password"
                type="password"
                [value]="password()"
                (input)="password.set(value($event))"
                autocomplete="current-password"
              />

              <button type="submit" [disabled]="busy() || !username() || !password()">
                {{ busy() ? 'Signing in…' : 'Sign in' }}
              </button>

              @if (error()) {
                <p role="alert">{{ error() }}</p>
              }
            </form>
          `,
        })
        export class SignInComponent {
          private readonly client = inject(SINEQUA);

          readonly username = signal("");
          readonly password = signal("");
          readonly busy = signal(false);
          readonly error = signal("");

          async signIn(event: Event) {
            event.preventDefault();
            this.busy.set(true);
            this.error.set("");

            try {
              await this.client.auth.login({ username: this.username(), password: this.password() });
              // Navigate, or let a guard react to the `authenticated` event.
            } catch (cause) {
              // A refused password throws; it does not return false.
              this.error.set(
                cause instanceof UnauthorizedError
                  ? "Wrong username or password."
                  : "Could not reach the server.",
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
      </Tab>

      <Tab value="app.config.ts">
        ```ts title="src/app/app.config.ts"
        import type { ApplicationConfig } from "@angular/core";
        import { inject, provideAppInitializer } from "@angular/core";
        import { SINEQUA } from "./sinequa";

        /**
         * In credentials mode the initializer must not fail when there is no session:
         * login() returning false is the normal path to the form.
         */
        export const appConfig: ApplicationConfig = {
          providers: [
            provideAppInitializer(async () => {
              const client = inject(SINEQUA);
              await client.initializeConfig();
              await client.auth.login(); // true if a session already exists
            }),
          ],
        };
        ```
      </Tab>
    </Tabs>
  </Lang>

  <Lang value="react">
    ```tsx title="src/SignIn.tsx"
    import { UnauthorizedError } from "@sinequa/atomic";
    import { type FormEvent, useState } from "react";
    import { sinequa } from "./sinequa";

    export function SignIn({ onSignedIn }: { onSignedIn: () => void }) {
      const [username, setUsername] = useState("");
      const [password, setPassword] = useState("");
      const [busy, setBusy] = useState(false);
      const [error, setError] = useState("");

      async function submit(event: FormEvent) {
        event.preventDefault();
        setBusy(true);
        setError("");

        try {
          await sinequa.auth.login({ username, password });
          onSignedIn();
        } catch (cause) {
          // A refused password throws; it does not return false.
          setError(
            cause instanceof UnauthorizedError
              ? "Wrong username or password."
              : "Could not reach the server.",
          );
        } finally {
          setBusy(false);
        }
      }

      return (
        <form onSubmit={submit}>
          <input
            name="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            autoComplete="username"
          />
          <input
            name="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
          />

          <button type="submit" disabled={busy || !username || !password}>
            {busy ? "Signing in…" : "Sign in"}
          </button>

          {error && <p role="alert">{error}</p>}
        </form>
      );
    }
    ```
  </Lang>
</CodeSample>

## The three outcomes [#the-three-outcomes]

<TypeTable
  type="{
  &#x22;login({ username, password })&#x22;: {
    type: &#x22;Promise<true>&#x22;,
    description: &#x22;Accepted. The CSRF token is stored and the `authenticated` event fires.&#x22;,
  },
  &#x22;a refused password&#x22;: {
    type: &#x22;throws UnauthorizedError&#x22;,
    description:
      &#x22;Not a false return. The request carries noRecovery, so the 401 reaches you rather than triggering a session-recovery attempt.&#x22;,
  },
  &#x22;an empty username or password&#x22;: {
    type: &#x22;Promise<false>&#x22;,
    description:
      &#x22;No request is made at all, and the failure is logged. Disable the submit button instead of relying on this.&#x22;,
  },
}"
/>

## What login() does behind the form [#what-login-does-behind-the-form]

Worth knowing for two reasons — one benign, one that has caused a bug:

* It records that this sign-in was a form, in `localStorage`. That marker is later used to resolve an ambiguous
  mode; see [Auto-detection](/atomic/auth/auto-detect).
* It **temporarily disables impersonation** for the duration of the exchange, and restores it in a `finally` —
  so a failed sign-in no longer leaves user override permanently switched off, which it once did.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Rendering the form without calling login() first">
    `login()` with no arguments returns `true` when a session already exists — a reload, another tab, a session
    still alive. Showing the form unconditionally makes users re-enter credentials they did not need to.

    Call it once at start-up and render the form only on `false`.
  </Accordion>

  <Accordion title="Expecting false for a wrong password">
    It throws. `login().then(ok => ok ? go() : showError())` never shows the error, and the rejection surfaces as an
    unhandled promise instead.

    Wrap the call in `try`/`catch`, as all three examples do.
  </Accordion>

  <Accordion title="A password form appearing on an SSO deployment">
    That is the symptom of a mode that resolved to `credentials` when it should not have. It happens when the
    handshake could not run — see [Windows and reverse-proxy SSO](/atomic/auth/sso) — or when detection had nothing to work
    with.

    Do not "fix" it by declaring `credentials`: check `isExternalAuthMode()` and find out why the real mode did not
    resolve.
  </Accordion>

  <Accordion title="Storing the credentials to replay them">
    Nothing needs them after the exchange: the session lives in the cookie, and the sliding refresh keeps it alive
    while the user is active. Keeping a password in memory or storage to re-authenticate later buys nothing that
    `hasSession()` does not already give you.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Session lifecycle" href="/atomic/auth/session">
    Staying signed in, signing out, and reacting to both.
  </Card>

  <Card title="Handling a 401" href="/atomic/auth/handling-401">
    What to do when the session expires while the user is idle.
  </Card>

  <Card title="Passwords" href="/atomic/users/passwords">
    Changing a password, and the forgotten-password flow.
  </Card>
</Cards>
