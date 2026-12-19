# Configuration keys (/atomic/reference/config-keys)



The same object shape whether you pass it to `createAtomicClient()` or to `setGlobalConfig()`. Every key is
optional. [Configuration](/atomic/core/configuration) is the guide; this is the list.

## Identity of the backend [#identity-of-the-backend]

<TypeTable
  type="{
  backendUrl: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Origin of the Sinequa server, no trailing slash. Left empty, requests are relative — which is what you want behind a dev proxy. initializeConfig() derives it from the browser URL when absent.&#x22;,
  },
  apiPrefix: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Path inserted between backendUrl and every endpoint, for a server that does not expose its API at the root: apiPrefix: '/sinequa' sends api/v1/app to <backendUrl>/sinequa/api/v1/app. Slashes are optional. initializeConfig() derives it in a browser from the page URL (the path before /app/ or /app-debug/) when neither backendUrl nor apiPrefix is set; apiPrefix: '' opts out. Default: none.&#x22;,
  },
  app: {
    type: &#x22;string&#x22;,
    description:
      &#x22;The Sinequa application name. initializeConfig() derives it from /app/<name> in the browser URL when absent, which is how an SPFx host that supplies it at start-up works.&#x22;,
  },
  uiLanguage: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Sent as ui-language in the body of every request that has one. Omitted entirely when unset, so the server keeps applying its own default.&#x22;,
  },
}"
/>

## Authentication [#authentication]

<TypeTable
  type="{
  authMode: {
    type: &#x22;AuthMode&#x22;,
    default: &#x22;AuthMode.unknown()&#x22;,
    description:
      &#x22;The source of truth. A discriminated union: credentials | sso | oauth | saml | bearer | unknown. Build it with the AuthMode constructors.&#x22;,
  },
  auth: {
    type: &#x22;AuthOptions&#x22;,
    description: &#x22;The knobs below — timeout, storage, logger, fetch, recovery.&#x22;,
  },
  userOverride: {
    type: &#x22;{ username: string; domain: string }&#x22;,
    description: &#x22;Who to impersonate. Inert unless userOverrideActive is true.&#x22;,
  },
  userOverrideActive: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Turns impersonation on. Requires the right server-side.&#x22;,
  },
  bearerToken: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Legacy. AuthMode.bearer(token) carries the token instead; this key is only read when the mode does not.&#x22;,
  },
  autoOAuthProvider: {
    type: &#x22;string&#x22;,
    description: &#x22;Legacy. Same relationship to AuthMode.oauth(provider).&#x22;,
  },
  autoSAMLProvider: {
    type: &#x22;string&#x22;,
    description: &#x22;Legacy. Same relationship to AuthMode.saml(provider).&#x22;,
  },
  useCredentials: {
    type: &#x22;boolean&#x22;,
    description:
      &#x22;@deprecated. A read-only getter derived from authMode, non-enumerable so a spread does not copy it. Writing it through setGlobalConfig is translated into an authMode.&#x22;,
  },
  useSSO: { type: &#x22;boolean&#x22;, description: &#x22;@deprecated. See useCredentials.&#x22; },
  useSAML: { type: &#x22;boolean&#x22;, description: &#x22;@deprecated. See useCredentials.&#x22; },
}"
/>

<Callout title="These three are not settable on a client">
  `AtomicClientConfig` excludes `useCredentials`, `useSSO` and `useSAML` on purpose: they are getters defined on
  `globalConfig` alone, so a client has nowhere to put them. Pass an `AuthMode`.
</Callout>

## `auth` — the authentication knobs [#auth--the-authentication-knobs]

<TypeTable
  type="{
  timeoutMs: {
    type: &#x22;number&#x22;,
    default: &#x22;10000&#x22;,
    description: &#x22;Applied to every authentication request. Not to ordinary API calls, which take their own signal.&#x22;,
  },
  probeEndpoint: {
    type: &#x22;string&#x22;,
    default: '&#x22;api/v1/principal&#x22;',
    description: &#x22;The protected endpoint tryAutoAuthentication asks for to detect ambient SSO.&#x22;,
  },
  storage: {
    type: &#x22;{ session?: TokenStorage; local?: TokenStorage }&#x22;,
    description:
      &#x22;Replaces Web Storage for tokens and auth markers. TokenStorage is three methods: get, set, remove. The seam that makes tests possible without mocking a module.&#x22;,
  },
  logger: {
    type: &#x22;AtomicLogger&#x22;,
    description:
      &#x22;Four methods: debug, info, warn, error. Defaults to the library logger, which configureLogger drives.&#x22;,
  },
  fetch: {
    type: &#x22;typeof fetch&#x22;,
    description: &#x22;Transport override for instrumentation, proxying or tests.&#x22;,
  },
  credentials: {
    type: &#x22;RequestCredentials&#x22;,
    default: '&#x22;include&#x22;',
    description: 'The credentials mode of every request. &#x22;include&#x22; is what carries the session cookie cross-origin.',
  },
  recoverFromUnauthorized: {
    type: &#x22;(context: { endpoint, error }) => Promise<boolean>&#x22;,
    description:
      &#x22;Called on a 401. Return true and the request is replayed once. Concurrent 401s share one call. Without it, a 401 simply surfaces as an UnauthorizedError.&#x22;,
  },
}"
/>

## Behaviour [#behaviour]

<TypeTable
  type="{
  aggregationCounts: {
    type: &#x22;AggregationCounts&#x22;,
    description:
      &#x22;Page size per aggregation name — the administrator's CCAggregation.count, which no query response repeats. Declare it once at start-up from api.app.get() so $hasMore is computed against the real page size. Names left out fall back to DEFAULT_AGGREGATION_COUNT (10).&#x22;,
  },
}"
/>

## Keys that do not do what their name suggests [#keys-that-do-not-do-what-their-name-suggests]

Present in the type and accepted by `setGlobalConfig`. Listed because their names suggest otherwise.

| Key            | What its name suggests                    | Reality                                                                                                                                                                                                                                                                                                                                                |
| -------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `loginPath`    | Where to redirect an unauthenticated user | Defaults to `/login`. Inert and `@deprecated` in `@sinequa/atomic` (never read, never navigated to): routing is yours, use `recoverFromUnauthorized` or the `unauthorized` event. Still read by `@sinequa/atomic-angular`.                                                                                                                             |
| `logLevel`     | The logger's verbosity                    | Applied by `setGlobalConfig({ logLevel })` (since 2.4), which calls `configureLogger({ level })`: `LogLevel` is `DEBUG` 0, `INFO` 1, `WARN` 2, `ERROR` 3, `NONE` 4, default `INFO`. **Not** applied by `createAtomicClient({ logLevel })` or `client.configure({ logLevel })`: the logger is process-wide, so inject `auth.logger` per client instead. |
| `createRoutes` | The library declares routes               | Defaults to `false`. Inert and `@deprecated` in `@sinequa/atomic`. Still read by `@sinequa/atomic-angular`.                                                                                                                                                                                                                                            |

## Your own keys [#your-own-keys]

The type is generic, so application keys are first-class rather than tolerated:

```ts title="src/config.ts" partial
import { globalConfig } from "@sinequa/atomic";
import type { AppGlobalConfig } from "@sinequa/atomic";

type MyConfig = AppGlobalConfig<{ featureFlags: string[] }>;

const flags = (globalConfig as Partial<MyConfig>).featureFlags ?? [];
```

Unknown keys read back as `unknown` rather than `any` — deliberately. They used to be `any`, which disabled type
checking on the whole object, and that is how a key nobody ever read survived in there for years.

## What's next [#whats-next]

<Cards>
  <Card title="Configuration" href="/atomic/core/configuration">
    The guide: what to set, when, and in which order.
  </Card>

  <Card title="Choosing an auth mode" href="/atomic/auth">
    The decision tree behind `authMode`.
  </Card>

  <Card title="Testing" href="/atomic/integration/testing">
    What `auth.storage`, `auth.fetch` and `auth.logger` are really for.
  </Card>
</Cards>
