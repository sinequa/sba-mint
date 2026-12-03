# Configuration (/atomic/core/configuration)



Two keys get you running: where the server is, and which application to use. Everything else has a working
default or is decided by the server.

## Setting it [#setting-it]

<CodeSample id="config-set" title="Configuring a client">
  <Lang value="js">
    ```ts title="src/sinequa.ts"
    import { AuthMode, createAtomicClient } from "@sinequa/atomic";

    export const sinequa = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",

      // Optional. Omit it and the server's pre-login response decides.
      authMode: AuthMode.unknown(),

      // Sent as `ui-language`, and as the request `locale`.
      uiLanguage: "en",
    });

    // Later changes are merged, not replaced.
    sinequa.configure({ uiLanguage: "fr" });

    await sinequa.initializeConfig();
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/sinequa.ts"
    import { InjectionToken, inject, provideAppInitializer } from "@angular/core";
    import { type AtomicClient, createAtomicClient } from "@sinequa/atomic";
    import { environment } from "../environments/environment";

    export const SINEQUA = new InjectionToken<AtomicClient>("Sinequa client", {
      // AtomicClientConfig accepts every application configuration key, so an
      // environment object can be spread in without a cast.
      factory: () => createAtomicClient({ ...environment.sinequa }),
    });

    export function provideSinequa() {
      return provideAppInitializer(async () => {
        const client = inject(SINEQUA);
        await client.initializeConfig();
        await client.auth.login();
      });
    }
    ```
  </Lang>

  <Lang value="react">
    ```ts title="src/sinequa.ts"
    import { createAtomicClient } from "@sinequa/atomic";

    export const sinequa = createAtomicClient({
      // Both keys are optional: served from the Sinequa origin under /app/<name>,
      // the client derives them from the page URL.
      app: import.meta.env.VITE_SINEQUA_APP,
      backendUrl: import.meta.env.VITE_SINEQUA_URL,
      uiLanguage: navigator.language.slice(0, 2),
    });

    export const ready = (async () => {
      await sinequa.initializeConfig();
      await sinequa.auth.login();
    })();
    ```
  </Lang>
</CodeSample>

The free-function equivalent is `setGlobalConfig(...)`, which merges into `globalConfig` — the configuration the
default client reads. See [The client](/atomic/core/client).

## What `initializeConfig()` resolves [#what-initializeconfig-resolves]

It is not optional bookkeeping: it fills in what you left out and settles how to authenticate.

```mermaid
flowchart TB
  start["initializeConfig()"] --> derive["backendUrl ??= page origin<br/>apiPrefix ??= path before /app/ (same-origin only)<br/>app ??= /app/<name> from the URL"]
  derive --> mode{"authMode already<br/>credentials?"}
  mode -->|"yes"| skip["no request:<br/>a form needs no server input"]
  mode -->|"no"| pre["GET api/v1/app?preLogin=true"]
  pre --> detect["detectAuthMode(config, preLogin)"]
  detect --> settled["authMode settled<br/>providers recorded"]
```

Precedence when settling the mode: an explicit `authMode` other than `unknown` always wins, then
`bearerToken`, then an OAuth provider, then a SAML provider, then `unknown`. So declaring the mode is how you
override what the server announces.

## Keys [#keys]

<TypeTable
  type="{
  app: {
    type: &#x22;string&#x22;,
    description:
      &#x22;The web application name. Derived from a /app/<name> or /app-debug/<name> page URL when omitted. Sent in the body of every mutating request.&#x22;,
  },
  backendUrl: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Origin of the server. Defaults to the page origin. When absent, requests stay relative — never prefixed with 'undefined'.&#x22;,
  },
  apiPrefix: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Path between backendUrl and every endpoint, when the API lives under a path (apiPrefix: '/sinequa' gives <backendUrl>/sinequa/api/v1/...). In a browser it is derived from the page URL — the path before /app/ or /app-debug/ — only when neither backendUrl nor apiPrefix is configured, so an explicit backendUrl disables it. An explicit value always wins; '' opts out. Never needed behind a dev proxy.&#x22;,
  },
  authMode: {
    type: &#x22;AuthMode&#x22;,
    default: &#x22;AuthMode.unknown()&#x22;,
    description:
      &#x22;The single source of truth for the authentication method. An explicit value other than unknown() is never overridden by the server.&#x22;,
  },
  auth: {
    type: &#x22;AuthOptions&#x22;,
    description:
      &#x22;Cross-cutting knobs of the authentication layer: timeout, probe endpoint, injectable storage/logger/fetch, and the 401 recovery hook. See below.&#x22;,
  },
  uiLanguage: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Sent as `ui-language`, and used as the request `locale` when the query does not set one. Omitted entirely when unset, so the server keeps its own default.&#x22;,
  },
  aggregationCounts: {
    type: &#x22;Record<string, number>&#x22;,
    description:
      &#x22;Page size per facet, keyed by aggregation name — the CCAggregation.count the administrator configured. The query response does not repeat it, so declaring it once is what makes $hasMore and facet paging correct. Falls back to 10 per facet.&#x22;,
  },
  bearerToken: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Legacy equivalent of AuthMode.bearer(token). Prefer the mode, which also carries the sessionCookie option.&#x22;,
  },
  autoOAuthProvider: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Legacy provider name. Prefer AuthMode.oauth(provider); the key is still read as a fallback, and may be supplied by the server's pre-login response.&#x22;,
  },
  autoSAMLProvider: { type: &#x22;string&#x22;, description: &#x22;The same, for SAML.&#x22; },
  userOverride: {
    type: &#x22;{ username: string; domain: string }&#x22;,
    description: &#x22;The identity to impersonate. Only in effect while userOverrideActive is true.&#x22;,
  },
  userOverrideActive: {
    type: &#x22;boolean&#x22;,
    description:
      &#x22;Turns impersonation on. Also changes what logout() does: the session cookie is deliberately left alone.&#x22;,
  },
}"
/>

### `auth` — the authentication layer's own options [#auth--the-authentication-layers-own-options]

<TypeTable
  type="{
  timeoutMs: {
    type: &#x22;number&#x22;,
    default: &#x22;10000&#x22;,
    description: &#x22;Applies to every request the sign-in itself makes. A timeout rejects with a TimeoutError.&#x22;,
  },
  probeEndpoint: {
    type: &#x22;string&#x22;,
    default: '&#x22;api/v1/principal&#x22;',
    description:
      &#x22;The protected endpoint hit to make the server run its authentication challenge. Only relevant to ambient SSO.&#x22;,
  },
  credentials: {
    type: &#x22;RequestCredentials&#x22;,
    default: '&#x22;include&#x22;',
    description:
      &#x22;The session lives in a cookie, so this must stay 'include' for a cross-origin deployment. Changing it to silence a CORS error removes the session instead.&#x22;,
  },
  storage: {
    type: &#x22;{ session?: TokenStorage; local?: TokenStorage }&#x22;,
    description:
      &#x22;Where the CSRF token and the auth markers are kept. Injecting an in-memory implementation is what makes tests deterministic and Node usage possible.&#x22;,
  },
  logger: {
    type: &#x22;AtomicLogger&#x22;,
    description: &#x22;Receives what the library would otherwise swallow — best-effort failures are logged at debug.&#x22;,
  },
  fetch: {
    type: &#x22;typeof fetch&#x22;,
    description: &#x22;The transport for ordinary requests. Injecting it removes the need for module mocks in tests.&#x22;,
  },
  recoverFromUnauthorized: {
    type: &#x22;(ctx: { endpoint, error }) => Promise<boolean>&#x22;,
    description:
      &#x22;Called on a 401. Return true once the session is usable and the request is replayed once. The documented replacement for an HTTP error interceptor.&#x22;,
  },
}"
/>

See [Handling a 401](/atomic/auth/handling-401) for the hook, and [Testing](/atomic/integration/testing) for the
injectable trio.

## Keys that are not what they look like [#keys-that-are-not-what-they-look-like]

Three keys exist on the configuration type:

| Key            | What actually happens                                                                                                                                                                                                                                                                                                           |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `logLevel`     | Applied by `setGlobalConfig({ logLevel })` (since 2.4), which forwards to `configureLogger({ level })` — see [Logging](/atomic/integration/logging). **Not** applied by `createAtomicClient({ logLevel })` nor `client.configure({ logLevel })`: the logger is process-wide, so a client scopes its logging with `auth.logger`. |
| `loginPath`    | Inert in `@sinequa/atomic` and `@deprecated` there: the library never navigates to it. Your own router decides. Read by `@sinequa/atomic-angular`.                                                                                                                                                                              |
| `createRoutes` | Inert in `@sinequa/atomic` and `@deprecated` there. Read by `@sinequa/atomic-angular`.                                                                                                                                                                                                                                          |

Setting `logLevel` on a client and expecting quieter logs is the one that costs people time.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Configuration is merged, never replaced">
    `configure()` and `setGlobalConfig()` both shallow-merge. Passing a partial object does not clear the keys you
    left out — which is what you want for `uiLanguage`, and a surprise for a nested object:

    ```ts title="a nested key is replaced wholesale" partial
    client.configure({ auth: { timeoutMs: 30000 } });
    // Any previously configured auth.storage, auth.logger or auth.fetch is now gone.
    ```

    Spread the existing value when changing one nested option:

    ```ts title="keeping the rest" partial
    client.configure({ auth: { ...client.config.auth, timeoutMs: 30000 } });
    ```
  </Accordion>

  <Accordion title="The deprecated booleans cannot be spread">
    `useCredentials`, `useSSO` and `useSAML` are read-only, non-enumerable getters derived from `authMode`. Three
    consequences: writing to one throws, `{ ...globalConfig }` does not copy them, and `Object.assign` will not
    overwrite them.

    They still work for reading, and `setGlobalConfig({ useSSO: true })` is translated into the matching mode. New
    code should use `authMode` and `authMode.kind` instead.
  </Accordion>

  <Accordion title="Unknown keys are accepted, but come back as unknown">
    The configuration type ends in `Record<string, unknown>`, so application-specific extras can ride along:

    ```ts title="your own keys" partial
    client.configure({ myFeatureFlag: true });

    const flag = client.config.myFeatureFlag;        // unknown, not boolean
    const enabled = client.config.myFeatureFlag === true;  // narrow it yourself
    ```

    This is deliberate: the previous typing intersected with `Record<string, any>`, which disabled checking on the
    whole object — including the keys that *are* declared.
  </Accordion>

  <Accordion title="A per-request locale beats the configured one">
    `uiLanguage` sets the default `locale` of every request body. A query that carries its own `locale` overrides
    it, and with neither set the browser's language is used as a last resort. So an interface switched to English
    while `uiLanguage` is unset still asks the server in the browser's language.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Callout title="One key is worth setting deliberately">
  `aggregationCounts` is the only key whose absence silently degrades a feature: without it the library assumes
  ten values per facet, and a facet configured otherwise reports "load more" wrongly in both directions. One call
  at start-up fixes it — see [Aggregations](/atomic/search/aggregations).
</Callout>

<Cards>
  <Card title="Query anatomy" href="/atomic/core/query">
    What you send on every search.
  </Card>

  <Card title="Server configuration" href="/atomic/core/server-config">
    The configuration the *server* owns, and how to read it.
  </Card>

  <Card title="Configuration keys" href="/atomic/reference/config-keys">
    The same keys as a lookup table.
  </Card>
</Cards>
