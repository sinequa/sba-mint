# Bearer token (/atomic/auth/bearer)



An access token configured on the server authorises a fixed set of API methods. Send it and every request is
authenticated: no form, no redirect, no session to establish. This is the mode for a service, a scheduled job, a
script, or a plugin.

```ts title="the whole configuration" partial
import { AuthMode } from "@sinequa/atomic";

client.configure({ authMode: AuthMode.bearer(token) });
await client.auth.login();
```

The token is sent as `Authorization: Bearer` on every request.

## Browser or not: one decision [#browser-or-not-one-decision]

```mermaid
flowchart TB
  start(["AuthMode.bearer(token)"]) --> q{"Is there a browser<br/>rendering documents?"}
  q -->|"yes"| cookie["sessionCookie: true (default)<br/><i>also obtain a session cookie</i>"]
  q -->|"no — Node, a job, a service"| nocookie["sessionCookie: false<br/><i>skip the exchange</i>"]
  cookie --> why["iframes, thumbnails and downloads<br/>cannot send an Authorization header"]
```

<Callout title="Why a token-based sign-in still wants a cookie">
  The cookie is not for this library — which authenticates itself on every request. It is for the **browser**. An
  `<iframe>` showing a document preview, the stylesheet and images that preview references, an `<img>` thumbnail,
  a download link: none of them can carry an `Authorization` header. Measured against a live backend, they answer
  `200` with the cookie and `559` without — so a preview is blank however well your application is authenticated.
</Callout>

## What `login()` does in this mode [#what-login-does-in-this-mode]

Unlike every other mode, it does **not** look for an existing session first — the token *is* the credential:

1. Unless `sessionCookie: false`, it posts `security.webtoken` to trade the token for a session cookie.
2. If the server refuses that exchange, the sign-in **continues** — this is not fatal.
3. It then validates the token against a protected endpoint and records the authenticated state explicitly. On
   this path there is no client token, so `isAuthenticated()` relies on a stored flag, exactly as token-less
   ambient SSO does.

A missing or refused token **throws**, with the reason. There is no fallback screen: a password form for an
authentication that has no password is a dead end.

## Two deployments [#two-deployments]

<CodeSample id="bearer-setups" title="A browser application, and a headless job">
  <Lang value="js">
    ```ts title="src/service.ts"
    import { AuthMode, createAtomicClient } from "@sinequa/atomic";

    /**
     * Headless: no browser, so the cookie exchange buys nothing. Skipping it removes a
     * round trip and an error log on every start-up.
     */
    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
      authMode: AuthMode.bearer(process.env.SINEQUA_TOKEN ?? "", { sessionCookie: false }),
    });

    await client.initializeConfig();

    // Throws if the token is missing or refused — there is nothing to fall back to.
    await client.auth.login();

    const result = await client.api.query.search({
      name: "<your-query>",
      text: "quarterly report",
      pageSize: 100,
    });

    console.log(`${result.rowCount} documents`);
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/sinequa.ts"
    import { InjectionToken, inject, provideAppInitializer } from "@angular/core";
    import { AuthMode, type AtomicClient, createAtomicClient } from "@sinequa/atomic";
    import { environment } from "../environments/environment";

    /**
     * A browser application authenticated by a token: keep the default
     * sessionCookie: true, or document previews shown in an iframe come back blank.
     */
    export const SINEQUA = new InjectionToken<AtomicClient>("Sinequa client", {
      factory: () =>
        createAtomicClient({
          app: environment.sinequaApp,
          backendUrl: environment.sinequaUrl,
          authMode: AuthMode.bearer(environment.sinequaToken),
        }),
    });

    export function provideSinequa() {
      return provideAppInitializer(async () => {
        const client = inject(SINEQUA);
        await client.initializeConfig();

        // Throws on a missing or refused token: let it fail loudly rather than render
        // an application that cannot make a single call.
        await client.auth.login();
      });
    }
    ```
  </Lang>

  <Lang value="react">
    ```ts title="src/sinequa.ts"
    import { AuthMode, createAtomicClient } from "@sinequa/atomic";

    /**
     * A browser application authenticated by a token: keep the default
     * sessionCookie: true, or document previews shown in an iframe come back blank.
     */
    export const sinequa = createAtomicClient({
      app: import.meta.env.VITE_SINEQUA_APP,
      backendUrl: import.meta.env.VITE_SINEQUA_URL,
      // The env value is `string | undefined`; bearer() requires a string, and an
      // empty one fails loudly at login() rather than silently sending no header.
      authMode: AuthMode.bearer(import.meta.env.VITE_SINEQUA_TOKEN ?? ""),
    });

    export const ready = (async () => {
      await sinequa.initializeConfig();
      // Throws on a missing or refused token — surface it rather than rendering an
      // application that cannot make a single call.
      await sinequa.auth.login();
    })();
    ```
  </Lang>
</CodeSample>

<Callout type="warn" title="A token in front-end code is readable by anyone">
  Anything shipped to a browser — an environment variable inlined at build time included — is public. Use this
  mode in a browser only for a token whose rights you are willing to hand to every visitor. Otherwise keep the
  token server-side and put your own backend in front.
</Callout>

## Getting previews to work [#getting-previews-to-work]

If document previews are blank while everything else succeeds, the cookie exchange was refused. The error looks
like this, and it is explicit:

```text title="errorCode 6"
The JSON method 'webtoken' is not allowed by the access token '…' as none of the JSON
method rules allow it.
```

An access token whitelists the JSON methods it may call, and `webtoken` — the login method an access token
*replaces* — is often not among them. The fix is on the **access token's own rules**, not the web
application's global list, which is what that message names.

The refusal is logged at `debug` and the fallback at `info`, so a supported configuration does not report an
error on every boot.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The token in AuthMode.bearer() was ignored">
    Fixed, but worth knowing if you are on an older version: `createHeaders` and the credential-less sign-in used to
    read `config.bearerToken` only, so a token supplied through the mode was never sent — requests went out with no
    `Authorization` header at all.

    Both now resolve the token from the mode first and the legacy key second. Prefer the mode; it is also the only
    place `sessionCookie` can be expressed.
  </Accordion>

  <Accordion title="Nothing is sent when a transport is configured">
    With an `httpAdapter` in place — an SPFx `AadHttpClient`, typically — no `Authorization` header is added from
    the configuration. The transport attaches its own, and two `Authorization` headers on one request corrupt it.

    So `bearer` and a bearer-carrying transport are mutually exclusive by design. See
    [SharePoint Framework](/atomic/integration/spfx).
  </Accordion>

  <Accordion title="login() throws where other modes return false">
    Deliberate. Every other mode has somewhere to fall back to — a form, a provider, an ambient handshake. This one
    does not, so a missing or refused token is fatal and says why.

    Catch it at start-up and show the reason; do not translate it into "please sign in".
  </Accordion>

  <Accordion title="Leaving sessionCookie on in Node">
    Harmless but wasteful: the exchange is attempted, may be refused, and logs on every start. There is no browser
    to benefit from the cookie.

    Pass `{ sessionCookie: false }` for a server-to-server consumer.
  </Accordion>

  <Accordion title="Expecting getToken() to return the access token">
    It returns the CSRF token of a session, and on this path there may be none. The access token lives in the
    configuration and is read from there on every request — it is never stored.

    Use `isAuthenticated()` to know whether the sign-in succeeded.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Document preview" href="/atomic/documents/preview">
    What the cookie is actually needed for.
  </Card>

  <Card title="Testing" href="/atomic/integration/testing">
    Injecting a transport and a storage instead of mocking modules.
  </Card>

  <Card title="The HTTP layer" href="/atomic/integration/http-layer">
    What every request carries, headers included.
  </Card>
</Cards>
