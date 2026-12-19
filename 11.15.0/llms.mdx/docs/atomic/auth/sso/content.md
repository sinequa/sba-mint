# Windows and reverse-proxy SSO (/atomic/auth/sso)



In this mode nobody signs in: the request arrives already authenticated. Windows integrated authentication
through IIS, a reverse proxy injecting a header, an SPFx host attaching an Azure AD token — from the library's
point of view they are the same thing, and the mode is called `sso`.

Your interface renders nothing. At most a loader while the handshake happens.

```ts title="the whole configuration" partial
import { AuthMode } from "@sinequa/atomic";

client.configure({ authMode: AuthMode.sso() });
await client.auth.login();
```

## What makes this mode different [#what-makes-this-mode-different]

Every other mode tells the server **not** to challenge the request. `sso` is the only one that lets it:

```mermaid
flowchart LR
  req["a data request"] --> mode{"authMode"}
  mode -->|"sso"| allow["noAutoAuthentication: false<br/><i>server, run your challenge</i>"]
  mode -->|"anything else"| deny["noAutoAuthentication: true<br/><i>I carry my own credentials</i>"]
```

That flag is what a Windows or proxy deployment needs. Sent as `true`, the server answers anonymously and the
session is never established — which surfaces as a login form in an application that has no password to ask
for.

<Callout title="The handshake is a request to a protected endpoint">
  Fetching a CSRF token cannot establish an ambient session: that call passes `suppressErrors=true`, which asks
  the server explicitly *not* to challenge. Only a plain request to a protected endpoint — the configured
  `probeEndpoint`, `api/v1/principal` by default — makes IIS or the proxy authenticate. See
  [How it works](/atomic/auth/how-it-works).
</Callout>

## Signing in, and staying signed in [#signing-in-and-staying-signed-in]

<CodeSample id="sso-signin" title="An SSO deployment, start to finish">
  <Lang value="js">
    ```ts title="src/main.ts"
    import { AuthMode, createAtomicClient } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
      authMode: AuthMode.sso(),
    });

    await client.initializeConfig();

    if (await client.auth.login()) {
      // There may be no token at all — see below. Do not test getToken().
      const principal = await client.api.principal.get();
      console.log("signed in as", principal.name);
    } else {
      // The handshake failed. The mode is left as sso: nothing proved it wrong, and
      // offering a password form for an authentication that has none is a dead end.
      console.error("The server did not authenticate this request.");
    }
    ```
  </Lang>

  <Lang value="angular">
    <Tabs items="[&#x22;sinequa.ts&#x22;, &#x22;app.component.ts&#x22;]">
      <Tab value="sinequa.ts">
        ```ts title="src/app/sinequa.ts"
        import { InjectionToken, inject, provideAppInitializer } from "@angular/core";
        import { AuthMode, type AtomicClient, createAtomicClient } from "@sinequa/atomic";

        export const SINEQUA = new InjectionToken<AtomicClient>("Sinequa client", {
          factory: () =>
            createAtomicClient({
              app: "<your-app>",
              backendUrl: "https://<your-sinequa-server>",
              authMode: AuthMode.sso(),
            }),
        });

        /**
         * The handshake happens before the first view. A failure is recorded rather than
         * thrown, so the application can render an explanation instead of a blank page.
         */
        export const ssoFailed = { value: false };

        export function provideSinequa() {
          return provideAppInitializer(async () => {
            const client = inject(SINEQUA);
            await client.initializeConfig();
            ssoFailed.value = !(await client.auth.login());
          });
        }
        ```
      </Tab>

      <Tab value="app.component.ts">
        ```ts title="src/app/app.component.ts"
        import { ChangeDetectionStrategy, Component, inject, resource } from "@angular/core";
        import { SINEQUA, ssoFailed } from "./sinequa";

        @Component({
          selector: "app-root",
          changeDetection: ChangeDetectionStrategy.OnPush,
          template: `
            @if (failed) {
              <p role="alert">
                The server did not authenticate this request. Check that the site is in a trusted zone.
              </p>
            } @else if (principal.value(); as user) {
              <p>Signed in as {{ user.name }}</p>
            }
          `,
        })
        export class AppComponent {
          private readonly client = inject(SINEQUA);

          readonly failed = ssoFailed.value;
          readonly principal = resource({ loader: () => this.client.api.principal.get() });
        }
        ```
      </Tab>
    </Tabs>
  </Lang>

  <Lang value="react">
    <Tabs items="[&#x22;sinequa.ts&#x22;, &#x22;App.tsx&#x22;]">
      <Tab value="sinequa.ts">
        ```ts title="src/sinequa.ts"
        import { AuthMode, createAtomicClient } from "@sinequa/atomic";

        export const sinequa = createAtomicClient({
          app: "<your-app>",
          backendUrl: "https://<your-sinequa-server>",
          authMode: AuthMode.sso(),
        });

        /** Resolves to whether the ambient handshake succeeded. */
        export const ready = (async () => {
          await sinequa.initializeConfig();
          return sinequa.auth.login();
        })();
        ```
      </Tab>

      <Tab value="App.tsx">
        ```tsx title="src/App.tsx"
        import type { Principal } from "@sinequa/atomic";
        import { useEffect, useState } from "react";
        import { ready, sinequa } from "./sinequa";

        export function App() {
          const [state, setState] = useState<"pending" | "failed" | Principal>("pending");

          useEffect(() => {
            let active = true;

            ready
              .then(async (signedIn) => {
                if (!active) return;
                // A failure here is not a wrong password: the transport did not authenticate.
                setState(signedIn ? await sinequa.api.principal.get() : "failed");
              })
              .catch(() => active && setState("failed"));

            return () => {
              active = false;
            };
          }, []);

          if (state === "pending") return <p>Signing you in…</p>;
          if (state === "failed")
            return (
              <p role="alert">
                The server did not authenticate this request. Check that the site is in a trusted zone.
              </p>
            );

          return <p>Signed in as {state.name}</p>;
        }
        ```
      </Tab>
    </Tabs>
  </Lang>
</CodeSample>

## A session with no token [#a-session-with-no-token]

This is the part that trips up code written against the other modes: an ambient SSO session may hold **no CSRF
token at all**. The server authenticates each request on its own, so there is nothing to store.

`isAuthenticated()` handles it — it falls back to a stored flag rather than requiring a token. But your own code
must not:

```ts title="wrong, and right" partial
if (getToken()) start();              // wrong: token-less SSO has none
if (client.auth.isAuthenticated()) start();  // right
```

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A login form appears on an SSO deployment">
    The mode resolved to `credentials`, which means the handshake did not authenticate. Usual causes, in order of
    likelihood:

    * The site is not in a zone where the browser will send Windows credentials automatically. In Internet Explorer
      terms, the Local intranet or Trusted sites zone; Chrome and Edge follow the same policy.
    * The request is cross-origin and credentials are not allowed by the server's CORS configuration, so the
      browser strips them.
    * `authMode` was left to be detected and detection had nothing to work with. Declare `AuthMode.sso()`.

    Reading `client.config.authMode?.kind` after `login()` tells you which mode it settled on.
  </Accordion>

  <Accordion title="Cross-origin development against an SSO server">
    `credentials: "include"` is required and is the default — do not turn it off to silence a CORS error, or the
    session goes with it. The server must name your origin explicitly: with credentials,
    `Access-Control-Allow-Origin: *` is not accepted by the browser.
  </Accordion>

  <Accordion title="The probe is sent with redirect: manual, and that is deliberate">
    If the server answers the probe with a redirect to an identity provider, following it cross-origin would fail as
    a CORS error rather than a clean negative. `manual` turns it into an opaque non-200, read as "not
    auto-authenticated" — which is the truthful answer.
  </Accordion>

  <Accordion title="An SPFx host resolves to sso without you saying so">
    A configured transport — an SPFx `AadHttpClient`, or any injected `httpAdapter` — authenticates every request
    itself, so the mode is settled as `sso` before any stored marker is consulted. That is a fact about the current
    page rather than a guess about a previous one.

    If your adapter does **not** authenticate (one added for logging or retries), declare the mode explicitly
    instead of relying on this. See [SharePoint Framework](/atomic/integration/spfx).
  </Accordion>

  <Accordion title="A failed handshake leaves the mode alone">
    `login()` returns `false` and `authMode` stays `sso`. Nothing about a network failure proves the deployment is
    not SSO, so the library does not downgrade it — the caller decides what to offer.

    Do not react by switching to `credentials`: on a deployment with no passwords, that produces a form nobody can
    fill.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Auto-detection" href="/atomic/auth/auto-detect">
    What happens when you leave the mode unset, and how it resolves to sso.
  </Card>

  <Card title="SharePoint Framework" href="/atomic/integration/spfx">
    The SPFx transport, which is an SSO case in practice.
  </Card>

  <Card title="Handling a 401" href="/atomic/auth/handling-401">
    Re-running the handshake when an ambient session is lost.
  </Card>
</Cards>
