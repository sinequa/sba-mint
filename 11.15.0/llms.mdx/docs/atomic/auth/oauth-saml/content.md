# OAuth and SAML (/atomic/auth/oauth-saml)



Both modes work the same way: the server hands you a URL, the browser leaves for the identity provider, and it
comes back with a session cookie already set. Your interface renders a loader and nothing else — there is no
form, and no token for you to handle.

```ts title="the call that navigates away" partial
import { AuthMode } from "@sinequa/atomic";

client.configure({ authMode: AuthMode.oauth("my-provider") });

// This may never return: the page is left.
await client.auth.login();
```

## The round trip [#the-round-trip]

```mermaid
sequenceDiagram
  participant App as Your application
  participant Srv as Sinequa server
  participant IdP as Identity provider

  App->>Srv: POST security.oauth (provider, originalUrl)
  Srv-->>App: redirectUrl
  Note over App: a one-shot guard is set, then the browser navigates
  App->>IdP: full-page navigation
  IdP->>Srv: callback
  Srv-->>App: back on originalUrl, session cookie set
  Note over App: the application boots again — and must probe, not redirect
```

The critical part is the second boot. The application restarts with a session it did not establish in this page
load, so it has to **check** rather than sign in again.

## Coming back [#coming-back]

<CodeSample id="oauth-return" title="Sign in, and handle the return correctly">
  <Lang value="js">
    ```ts title="src/main.ts"
    import { AuthMode, createAtomicClient } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
      authMode: AuthMode.oauth("my-provider"),
    });

    await client.initializeConfig();

    // First: is there already a session? This is the return-from-provider case, and it
    // never redirects — unlike login(), which would navigate away again.
    if (await client.auth.hasSession()) {
      start();
    } else if (client.auth.isRedirectPending()) {
      // We came back from the provider without a usable session. Redirecting again
      // would loop, so say what happened instead.
      showError("Sign-in completed at the provider, but no session reached this application.");
    } else {
      // A genuine first visit: this navigates away and does not return.
      await client.auth.login();
    }

    function start() {
      console.log("signed in");
    }

    function showError(message: string) {
      console.error(message);
    }
    ```
  </Lang>

  <Lang value="angular">
    <Tabs items="[&#x22;sinequa.ts&#x22;, &#x22;app.config.ts&#x22;]">
      <Tab value="sinequa.ts">
        ```ts title="src/app/sinequa.ts"
        import { InjectionToken, inject, provideAppInitializer } from "@angular/core";
        import { AuthMode, type AtomicClient, createAtomicClient } from "@sinequa/atomic";

        export const SINEQUA = new InjectionToken<AtomicClient>("Sinequa client", {
          factory: () =>
            createAtomicClient({
              app: "<your-app>",
              backendUrl: "https://<your-sinequa-server>",
              authMode: AuthMode.oauth("my-provider"),
            }),
        });

        /** Set when the provider sent us back without a session, so the UI can explain. */
        export const redirectFailed = { value: false };

        export function provideSinequa() {
          return provideAppInitializer(async () => {
            const client = inject(SINEQUA);
            await client.initializeConfig();

            // hasSession() never redirects — the right probe on the way back.
            if (await client.auth.hasSession()) return;

            if (client.auth.isRedirectPending()) {
              redirectFailed.value = true;
              return;
            }

            // Navigates away; nothing after this line runs on a first visit.
            await client.auth.login();
          });
        }
        ```
      </Tab>

      <Tab value="app.config.ts">
        ```ts title="src/app/app.config.ts"
        import type { ApplicationConfig } from "@angular/core";
        import { provideSinequa } from "./sinequa";

        export const appConfig: ApplicationConfig = {
          providers: [provideSinequa()],
        };
        ```
      </Tab>
    </Tabs>
  </Lang>

  <Lang value="react">
    ```tsx title="src/sinequa.ts"
    import { AuthMode, createAtomicClient } from "@sinequa/atomic";

    export const sinequa = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
      authMode: AuthMode.oauth("my-provider"),
    });

    export type AuthState = "signed-in" | "redirect-failed" | "redirecting";

    /**
     * Resolved before rendering. Note the order: probe first, because login() would
     * navigate away again on the way back from the provider.
     */
    export const ready: Promise<AuthState> = (async () => {
      await sinequa.initializeConfig();

      if (await sinequa.auth.hasSession()) return "signed-in";
      if (sinequa.auth.isRedirectPending()) return "redirect-failed";

      await sinequa.auth.login(); // navigates away
      return "redirecting";
    })();
    ```
  </Lang>
</CodeSample>

## The loop guard [#the-loop-guard]

Before asking the server for a sign-in URL, the library checks a one-shot flag in `sessionStorage`. If it is
already set — meaning we redirected once and came back without a session — it throws instead of redirecting
again:

```text title="the error you will see"
OAuth sign-in with provider "my-provider" did not establish a session — its callback
is likely not authorized for this application.
```

Two details of its design are deliberate, and both fixed real loops:

* **It is checked before the server call**, not after. A provider we already know sends us back empty-handed
  should not be asked for another URL.
* **It is not consumed when it fires.** An earlier version removed the flag while raising the error, so the next
  `401` — an application writing user settings while unauthenticated, say — triggered a recovery that signed in
  again, found no guard, and redirected once more. The application cycled through the provider about once a
  second.

It is cleared by `logout()`, by any session actually being established, and by a **successful** `hasSession()`.
A failed probe leaves it alone, so the protection stays intact.

To let the user retry from your "sign-in failed" page, call `client.auth.clearRedirectGuard()` (or the free
function `clearRedirectGuard()`) before `login()`. It forgets the guard and nothing else, and it applies the
client's `storagePrefix` — never remove the storage key yourself.

```ts
if (client.auth.isRedirectPending()) {
  // "Back to login" button handler
  client.auth.clearRedirectGuard();
  await client.auth.login(); // redirects to the provider again
}
```

## Configuring the provider [#configuring-the-provider]

Two ways, and the mode wins:

```ts title="provider resolution order" partial
client.configure({ authMode: AuthMode.oauth("identity") }); // preferred
client.configure({ autoOAuthProvider: "identity" });        // legacy key, still read
```

The server's pre-login response may also announce one, which is what makes
[auto-detection](/atomic/auth/auto-detect) work without any client configuration at all.

With neither, `login()` throws and names both ways to fix it. A client created with `createAtomicClient` and no
`autoOAuthProvider` **must** carry the provider in the mode.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Calling login() on the way back from the provider">
    `login()` redirects when it finds no session. On the return trip the session usually *is* there, so it is
    harmless — but if anything went wrong, calling it again is what starts the loop.

    `hasSession()` is the probe made for this: same session check, no redirect, and it clears the loop guard when it
    succeeds.
  </Accordion>

  <Accordion title="&#x22;did not establish a session&#x22; on a development proxy">
    The most common cause is not a broken provider: it is a **callback registered against a different origin**. With
    a development proxy, the identity provider returns to the backend host, the session cookie is set *there*, and
    your application on `localhost` never receives it.

    The provider completed its part correctly. What is missing is a callback registered for your application's own
    origin.
  </Accordion>

  <Accordion title="Awaiting login() and expecting code after it to run">
    On a first visit it navigates away. Anything after the `await` may never execute — do not put cleanup, analytics
    or navigation there and assume it happens.
  </Accordion>

  <Accordion title="Reading the guard flag from sessionStorage yourself">
    The key is prefixed with the client's `storagePrefix`. Reading a hardcoded literal works right up until a client
    sets a prefix — and silently reports "no redirect pending" after that.

    `client.auth.isRedirectPending()` reads it through the client, which is what makes it correct with two clients
    on one page.
  </Accordion>

  <Accordion title="Nothing happens outside a browser">
    With no `window`, there is nothing to navigate. The call returns the server's response instead of redirecting,
    which keeps the flow usable in Node and in tests — but it also means an SSR pass cannot sign in this way.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Session lifecycle" href="/atomic/auth/session">
    hasSession, isRedirectPending, clearRedirectGuard, logout — and what each one clears.
  </Card>

  <Card title="Auto-detection" href="/atomic/auth/auto-detect">
    Letting the server announce the provider instead of configuring it.
  </Card>

  <Card title="Handling a 401" href="/atomic/auth/handling-401">
    Why recovery and the loop guard have to know about each other.
  </Card>
</Cards>
