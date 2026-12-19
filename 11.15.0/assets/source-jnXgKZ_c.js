import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Configuration keys`,description:`Every key of AppGlobalConfig — what reads it, what it defaults to, and the three that do not do what their name suggests.`,icon:`Settings2`},i=`

The same object shape whether you pass it to \`createAtomicClient()\` or to \`setGlobalConfig()\`. Every key is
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
  \`AtomicClientConfig\` excludes \`useCredentials\`, \`useSSO\` and \`useSAML\` on purpose: they are getters defined on
  \`globalConfig\` alone, so a client has nowhere to put them. Pass an \`AuthMode\`.
</Callout>

## \`auth\` — the authentication knobs [#auth--the-authentication-knobs]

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

Present in the type and accepted by \`setGlobalConfig\`. Listed because their names suggest otherwise.

| Key            | What its name suggests                    | Reality                                                                                                                                                                                                                                                                                                                                                |
| -------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| \`loginPath\`    | Where to redirect an unauthenticated user | Defaults to \`/login\`. Inert and \`@deprecated\` in \`@sinequa/atomic\` (never read, never navigated to): routing is yours, use \`recoverFromUnauthorized\` or the \`unauthorized\` event. Still read by \`@sinequa/atomic-angular\`.                                                                                                                             |
| \`logLevel\`     | The logger's verbosity                    | Applied by \`setGlobalConfig({ logLevel })\` (since 2.4), which calls \`configureLogger({ level })\`: \`LogLevel\` is \`DEBUG\` 0, \`INFO\` 1, \`WARN\` 2, \`ERROR\` 3, \`NONE\` 4, default \`INFO\`. **Not** applied by \`createAtomicClient({ logLevel })\` or \`client.configure({ logLevel })\`: the logger is process-wide, so inject \`auth.logger\` per client instead. |
| \`createRoutes\` | The library declares routes               | Defaults to \`false\`. Inert and \`@deprecated\` in \`@sinequa/atomic\`. Still read by \`@sinequa/atomic-angular\`.                                                                                                                                                                                                                                            |

## Your own keys [#your-own-keys]

The type is generic, so application keys are first-class rather than tolerated:

\`\`\`ts title="src/config.ts" partial
import { globalConfig } from "@sinequa/atomic";
import type { AppGlobalConfig } from "@sinequa/atomic";

type MyConfig = AppGlobalConfig<{ featureFlags: string[] }>;

const flags = (globalConfig as Partial<MyConfig>).featureFlags ?? [];
\`\`\`

Unknown keys read back as \`unknown\` rather than \`any\` — deliberately. They used to be \`any\`, which disabled type
checking on the whole object, and that is how a key nobody ever read survived in there for years.

## What's next [#whats-next]

<Cards>
  <Card title="Configuration" href="/atomic/core/configuration">
    The guide: what to set, when, and in which order.
  </Card>

  <Card title="Choosing an auth mode" href="/atomic/auth">
    The decision tree behind \`authMode\`.
  </Card>

  <Card title="Testing" href="/atomic/integration/testing">
    What \`auth.storage\`, \`auth.fetch\` and \`auth.logger\` are really for.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"The same object shape whether you pass it to `createAtomicClient()` or to `setGlobalConfig()`. Every key is\noptional. Configuration is the guide; this is the list."},{heading:`identity-of-the-backend`,content:`<TypeTable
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
/>`},{heading:`authentication`,content:`<TypeTable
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
/>`},{heading:`authentication`,content:"`AtomicClientConfig` excludes `useCredentials`, `useSSO` and `useSAML` on purpose: they are getters defined on\n`globalConfig` alone, so a client has nowhere to put them. Pass an `AuthMode`."},{heading:`auth--the-authentication-knobs`,content:`<TypeTable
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
/>`},{heading:`behaviour`,content:`<TypeTable
  type="{
  aggregationCounts: {
    type: &#x22;AggregationCounts&#x22;,
    description:
      &#x22;Page size per aggregation name — the administrator's CCAggregation.count, which no query response repeats. Declare it once at start-up from api.app.get() so $hasMore is computed against the real page size. Names left out fall back to DEFAULT_AGGREGATION_COUNT (10).&#x22;,
  },
}"
/>`},{heading:`keys-that-do-not-do-what-their-name-suggests`,content:"Present in the type and accepted by `setGlobalConfig`. Listed because their names suggest otherwise."},{heading:`keys-that-do-not-do-what-their-name-suggests`,content:`Key`},{heading:`keys-that-do-not-do-what-their-name-suggests`,content:`What its name suggests`},{heading:`keys-that-do-not-do-what-their-name-suggests`,content:`Reality`},{heading:`keys-that-do-not-do-what-their-name-suggests`,content:"`loginPath`"},{heading:`keys-that-do-not-do-what-their-name-suggests`,content:`Where to redirect an unauthenticated user`},{heading:`keys-that-do-not-do-what-their-name-suggests`,content:"Defaults to `/login`. Inert and `@deprecated` in `@sinequa/atomic` (never read, never navigated to): routing is yours, use `recoverFromUnauthorized` or the `unauthorized` event. Still read by `@sinequa/atomic-angular`."},{heading:`keys-that-do-not-do-what-their-name-suggests`,content:"`logLevel`"},{heading:`keys-that-do-not-do-what-their-name-suggests`,content:`The logger's verbosity`},{heading:`keys-that-do-not-do-what-their-name-suggests`,content:"Applied by `setGlobalConfig({ logLevel })` (since 2.4), which calls `configureLogger({ level })`: `LogLevel` is `DEBUG` 0, `INFO` 1, `WARN` 2, `ERROR` 3, `NONE` 4, default `INFO`. **Not** applied by `createAtomicClient({ logLevel })` or `client.configure({ logLevel })`: the logger is process-wide, so inject `auth.logger` per client instead."},{heading:`keys-that-do-not-do-what-their-name-suggests`,content:"`createRoutes`"},{heading:`keys-that-do-not-do-what-their-name-suggests`,content:`The library declares routes`},{heading:`keys-that-do-not-do-what-their-name-suggests`,content:"Defaults to `false`. Inert and `@deprecated` in `@sinequa/atomic`. Still read by `@sinequa/atomic-angular`."},{heading:`your-own-keys`,content:`The type is generic, so application keys are first-class rather than tolerated:`},{heading:`your-own-keys`,content:"Unknown keys read back as `unknown` rather than `any` — deliberately. They used to be `any`, which disabled type\nchecking on the whole object, and that is how a key nobody ever read survived in there for years."},{heading:`whats-next`,content:`The guide: what to set, when, and in which order.`},{heading:`whats-next`,content:"The decision tree behind `authMode`."},{heading:`whats-next`,content:"What `auth.storage`, `auth.fetch` and `auth.logger` are really for."}],headings:[{id:`identity-of-the-backend`,content:`Identity of the backend`},{id:`authentication`,content:`Authentication`},{id:`auth--the-authentication-knobs`,content:"`auth` — the authentication knobs"},{id:`behaviour`,content:`Behaviour`},{id:`keys-that-do-not-do-what-their-name-suggests`,content:`Keys that do not do what their name suggests`},{id:`your-own-keys`,content:`Your own keys`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#identity-of-the-backend`,title:(0,n.jsx)(n.Fragment,{children:`Identity of the backend`})},{depth:2,url:`#authentication`,title:(0,n.jsx)(n.Fragment,{children:`Authentication`})},{depth:2,url:`#auth--the-authentication-knobs`,title:(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(`code`,{children:`auth`}),` — the authentication knobs`]})},{depth:2,url:`#behaviour`,title:(0,n.jsx)(n.Fragment,{children:`Behaviour`})},{depth:2,url:`#keys-that-do-not-do-what-their-name-suggests`,title:(0,n.jsx)(n.Fragment,{children:`Keys that do not do what their name suggests`})},{depth:2,url:`#your-own-keys`,title:(0,n.jsx)(n.Fragment,{children:`Your own keys`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Callout:r,Card:i,Cards:a,TypeTable:o}=t;return r||l(`Callout`,!0),i||l(`Card`,!0),a||l(`Cards`,!0),o||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`The same object shape whether you pass it to `,(0,n.jsx)(t.code,{children:`createAtomicClient()`}),` or to `,(0,n.jsx)(t.code,{children:`setGlobalConfig()`}),`. Every key is
optional. `,(0,n.jsx)(t.a,{href:`/atomic/core/configuration`,children:`Configuration`}),` is the guide; this is the list.`]}),`
`,(0,n.jsx)(t.h2,{id:`identity-of-the-backend`,children:`Identity of the backend`}),`
`,(0,n.jsx)(o,{type:{backendUrl:{type:`string`,description:`Origin of the Sinequa server, no trailing slash. Left empty, requests are relative — which is what you want behind a dev proxy. initializeConfig() derives it from the browser URL when absent.`},apiPrefix:{type:`string`,description:`Path inserted between backendUrl and every endpoint, for a server that does not expose its API at the root: apiPrefix: '/sinequa' sends api/v1/app to <backendUrl>/sinequa/api/v1/app. Slashes are optional. initializeConfig() derives it in a browser from the page URL (the path before /app/ or /app-debug/) when neither backendUrl nor apiPrefix is set; apiPrefix: '' opts out. Default: none.`},app:{type:`string`,description:`The Sinequa application name. initializeConfig() derives it from /app/<name> in the browser URL when absent, which is how an SPFx host that supplies it at start-up works.`},uiLanguage:{type:`string`,description:`Sent as ui-language in the body of every request that has one. Omitted entirely when unset, so the server keeps applying its own default.`}}}),`
`,(0,n.jsx)(t.h2,{id:`authentication`,children:`Authentication`}),`
`,(0,n.jsx)(o,{type:{authMode:{type:`AuthMode`,default:`AuthMode.unknown()`,description:`The source of truth. A discriminated union: credentials | sso | oauth | saml | bearer | unknown. Build it with the AuthMode constructors.`},auth:{type:`AuthOptions`,description:`The knobs below — timeout, storage, logger, fetch, recovery.`},userOverride:{type:`{ username: string; domain: string }`,description:`Who to impersonate. Inert unless userOverrideActive is true.`},userOverrideActive:{type:`boolean`,description:`Turns impersonation on. Requires the right server-side.`},bearerToken:{type:`string`,description:`Legacy. AuthMode.bearer(token) carries the token instead; this key is only read when the mode does not.`},autoOAuthProvider:{type:`string`,description:`Legacy. Same relationship to AuthMode.oauth(provider).`},autoSAMLProvider:{type:`string`,description:`Legacy. Same relationship to AuthMode.saml(provider).`},useCredentials:{type:`boolean`,description:`@deprecated. A read-only getter derived from authMode, non-enumerable so a spread does not copy it. Writing it through setGlobalConfig is translated into an authMode.`},useSSO:{type:`boolean`,description:`@deprecated. See useCredentials.`},useSAML:{type:`boolean`,description:`@deprecated. See useCredentials.`}}}),`
`,(0,n.jsx)(r,{title:`These three are not settable on a client`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`AtomicClientConfig`}),` excludes `,(0,n.jsx)(t.code,{children:`useCredentials`}),`, `,(0,n.jsx)(t.code,{children:`useSSO`}),` and `,(0,n.jsx)(t.code,{children:`useSAML`}),` on purpose: they are getters defined on
`,(0,n.jsx)(t.code,{children:`globalConfig`}),` alone, so a client has nowhere to put them. Pass an `,(0,n.jsx)(t.code,{children:`AuthMode`}),`.`]})}),`
`,(0,n.jsxs)(t.h2,{id:`auth--the-authentication-knobs`,children:[(0,n.jsx)(t.code,{children:`auth`}),` — the authentication knobs`]}),`
`,(0,n.jsx)(o,{type:{timeoutMs:{type:`number`,default:`10000`,description:`Applied to every authentication request. Not to ordinary API calls, which take their own signal.`},probeEndpoint:{type:`string`,default:`"api/v1/principal"`,description:`The protected endpoint tryAutoAuthentication asks for to detect ambient SSO.`},storage:{type:`{ session?: TokenStorage; local?: TokenStorage }`,description:`Replaces Web Storage for tokens and auth markers. TokenStorage is three methods: get, set, remove. The seam that makes tests possible without mocking a module.`},logger:{type:`AtomicLogger`,description:`Four methods: debug, info, warn, error. Defaults to the library logger, which configureLogger drives.`},fetch:{type:`typeof fetch`,description:`Transport override for instrumentation, proxying or tests.`},credentials:{type:`RequestCredentials`,default:`"include"`,description:`The credentials mode of every request. "include" is what carries the session cookie cross-origin.`},recoverFromUnauthorized:{type:`(context: { endpoint, error }) => Promise<boolean>`,description:`Called on a 401. Return true and the request is replayed once. Concurrent 401s share one call. Without it, a 401 simply surfaces as an UnauthorizedError.`}}}),`
`,(0,n.jsx)(t.h2,{id:`behaviour`,children:`Behaviour`}),`
`,(0,n.jsx)(o,{type:{aggregationCounts:{type:`AggregationCounts`,description:`Page size per aggregation name — the administrator's CCAggregation.count, which no query response repeats. Declare it once at start-up from api.app.get() so $hasMore is computed against the real page size. Names left out fall back to DEFAULT_AGGREGATION_COUNT (10).`}}}),`
`,(0,n.jsx)(t.h2,{id:`keys-that-do-not-do-what-their-name-suggests`,children:`Keys that do not do what their name suggests`}),`
`,(0,n.jsxs)(t.p,{children:[`Present in the type and accepted by `,(0,n.jsx)(t.code,{children:`setGlobalConfig`}),`. Listed because their names suggest otherwise.`]}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Key`}),(0,n.jsx)(t.th,{children:`What its name suggests`}),(0,n.jsx)(t.th,{children:`Reality`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`loginPath`})}),(0,n.jsx)(t.td,{children:`Where to redirect an unauthenticated user`}),(0,n.jsxs)(t.td,{children:[`Defaults to `,(0,n.jsx)(t.code,{children:`/login`}),`. Inert and `,(0,n.jsx)(t.code,{children:`@deprecated`}),` in `,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),` (never read, never navigated to): routing is yours, use `,(0,n.jsx)(t.code,{children:`recoverFromUnauthorized`}),` or the `,(0,n.jsx)(t.code,{children:`unauthorized`}),` event. Still read by `,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular`}),`.`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`logLevel`})}),(0,n.jsx)(t.td,{children:`The logger's verbosity`}),(0,n.jsxs)(t.td,{children:[`Applied by `,(0,n.jsx)(t.code,{children:`setGlobalConfig({ logLevel })`}),` (since 2.4), which calls `,(0,n.jsx)(t.code,{children:`configureLogger({ level })`}),`: `,(0,n.jsx)(t.code,{children:`LogLevel`}),` is `,(0,n.jsx)(t.code,{children:`DEBUG`}),` 0, `,(0,n.jsx)(t.code,{children:`INFO`}),` 1, `,(0,n.jsx)(t.code,{children:`WARN`}),` 2, `,(0,n.jsx)(t.code,{children:`ERROR`}),` 3, `,(0,n.jsx)(t.code,{children:`NONE`}),` 4, default `,(0,n.jsx)(t.code,{children:`INFO`}),`. `,(0,n.jsx)(t.strong,{children:`Not`}),` applied by `,(0,n.jsx)(t.code,{children:`createAtomicClient({ logLevel })`}),` or `,(0,n.jsx)(t.code,{children:`client.configure({ logLevel })`}),`: the logger is process-wide, so inject `,(0,n.jsx)(t.code,{children:`auth.logger`}),` per client instead.`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`createRoutes`})}),(0,n.jsx)(t.td,{children:`The library declares routes`}),(0,n.jsxs)(t.td,{children:[`Defaults to `,(0,n.jsx)(t.code,{children:`false`}),`. Inert and `,(0,n.jsx)(t.code,{children:`@deprecated`}),` in `,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),`. Still read by `,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular`}),`.`]})]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`your-own-keys`,children:`Your own keys`}),`
`,(0,n.jsx)(t.p,{children:`The type is generic, so application keys are first-class rather than tolerated:`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/config.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { globalConfig } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AppGlobalConfig } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` MyConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` AppGlobalConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<{ `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`featureFlags`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[] }>;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` flags`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (globalConfig `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`as`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Partial`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`MyConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>).featureFlags `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`??`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [];`})]})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`Unknown keys read back as `,(0,n.jsx)(t.code,{children:`unknown`}),` rather than `,(0,n.jsx)(t.code,{children:`any`}),` — deliberately. They used to be `,(0,n.jsx)(t.code,{children:`any`}),`, which disabled type
checking on the whole object, and that is how a key nobody ever read survived in there for years.`]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(a,{children:[(0,n.jsx)(i,{title:`Configuration`,href:`/atomic/core/configuration`,children:(0,n.jsx)(t.p,{children:`The guide: what to set, when, and in which order.`})}),(0,n.jsx)(i,{title:`Choosing an auth mode`,href:`/atomic/auth`,children:(0,n.jsxs)(t.p,{children:[`The decision tree behind `,(0,n.jsx)(t.code,{children:`authMode`}),`.`]})}),(0,n.jsx)(i,{title:`Testing`,href:`/atomic/integration/testing`,children:(0,n.jsxs)(t.p,{children:[`What `,(0,n.jsx)(t.code,{children:`auth.storage`}),`, `,(0,n.jsx)(t.code,{children:`auth.fetch`}),` and `,(0,n.jsx)(t.code,{children:`auth.logger`}),` are really for.`]})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};