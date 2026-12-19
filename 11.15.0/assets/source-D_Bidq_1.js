import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`The client surface`,description:`Every property and method of an AtomicClient, in one place — config, auth, http, api.`,icon:`Boxes`},i=`

A client is four things bolted onto one context: its configuration, its session, a raw HTTP layer, and the
typed API. Nothing else.

<Callout type="warn" title="@experimental">
  \`createAtomicClient\`, \`getDefaultClient\`, \`AtomicApi\` and \`AtomicContext\` carry the \`@experimental\` tag in the
  source. The shape may still change before it replaces the free functions. It is nonetheless the voice this
  documentation teaches, because it is the only one that supports more than one backend — see
  [The client](/atomic/core/client).
</Callout>

## Creating one [#creating-one]

\`\`\`ts title="signature" partial
function createAtomicClient(config: AtomicClientConfig): AtomicClient;
function getDefaultClient(): AtomicClient; // the one the free functions use
\`\`\`

\`AtomicClientConfig\` is \`Partial<AppGlobalConfig>\` — every configuration key, all optional — minus the three
deprecated booleans (\`useCredentials\`, \`useSSO\`, \`useSAML\`, which are getters on \`globalConfig\` and have no
client equivalent), plus two keys of its own:

<TypeTable
  type="{
  httpAdapter: {
    type: &#x22;HttpAdapter&#x22;,
    description: &#x22;Transport replacing fetch — e.g. createSpfxHttpAdapter(aadHttpClient).&#x22;,
  },
  storagePrefix: {
    type: &#x22;string&#x22;,
    default: '&#x22;&#x22;',
    description:
      &#x22;Prefix on this client's Web Storage keys. Empty means it shares the session of the free functions. Two clients on different backends need distinct prefixes, or they overwrite each other's token.&#x22;,
  },
}"
/>

Every key is optional, \`app\` included: \`initializeConfig()\` derives \`app\` and \`backendUrl\` from the browser URL
(\`/app/<name>\`) when they are missing. See [Configuration](/atomic/core/configuration) for the keys themselves.

## Top level [#top-level]

<TypeTable
  type="{
  config: {
    type: &#x22;Readonly<Partial<AppGlobalConfig> & Record<string, unknown>>&#x22;,
    description: &#x22;Live view of the configuration. Mutated by configure(), so read it, do not snapshot it.&#x22;,
  },
  storagePrefix: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Read-only, and deliberately not inside config: it is fixed at creation and configure() cannot change it. Read it to tell two clients apart in a log.&#x22;,
  },
  configure: {
    type: &#x22;(config: Partial<AppGlobalConfig> & Record<string, unknown>) => void&#x22;,
    description: &#x22;Merges values in. Unknown keys are kept, which is how an application passes its own.&#x22;,
  },
  initializeConfig: {
    type: &#x22;() => Promise<CCAppPreLogin>&#x22;,
    description:
      &#x22;Call once at start-up, before auth.login(). Resolves backendUrl and app, then settles the authentication mode from the server's pre-login response.&#x22;,
  },
  context: {
    type: &#x22;AtomicContext&#x22;,
    description: &#x22;@internal. The context every call runs on — present for the *WithContext functions, not for you.&#x22;,
  },
}"
/>

## \`client.auth\` [#clientauth]

<TypeTable
  type="{
  login: {
    type: &#x22;(credentials?: Credentials) => Promise<boolean>&#x22;,
    description:
      &#x22;Establishes a session by whatever mode is configured. May navigate away (oauth / saml). Concurrent calls await the first one.&#x22;,
  },
  logout: {
    type: &#x22;() => Promise<string | undefined>&#x22;,
    description:
      &#x22;Deletes the cookie server-side and clears the local session. Returns the provider's logoutUrl when the server gave one — navigate to it yourself.&#x22;,
  },
  isAuthenticated: {
    type: &#x22;() => boolean&#x22;,
    description: &#x22;Synchronous, local only: is a token or a token-less session recorded for this client?&#x22;,
  },
  hasSession: {
    type: &#x22;() => Promise<boolean>&#x22;,
    description:
      &#x22;Asks the server when nothing is stored, and never redirects. The one to call on a route guard.&#x22;,
  },
  isRedirectPending: {
    type: &#x22;() => boolean&#x22;,
    description:
      &#x22;A provider redirect is in flight and has not produced a session yet. The guard is not consumed when it fires — see Handling a 401.&#x22;,
  },
  clearRedirectGuard: {
    type: &#x22;() => void&#x22;,
    description:
      &#x22;Forgets the provider-redirect guard without touching the session, so a retry after a failed sign-in can call login() again. Applies the storagePrefix.&#x22;,
  },
  clearSession: {
    type: &#x22;() => void&#x22;,
    description: &#x22;Drops the local session and notifies subscribers. No round trip. logout() also deletes the cookie.&#x22;,
  },
  getToken: { type: &#x22;() => string | null&#x22;, description: &#x22;The stored CSRF token.&#x22; },
  setToken: {
    type: &#x22;(token: string) => void&#x22;,
    description: &#x22;Stores a CSRF token and notifies tokenRefreshed subscribers. For a host that authenticates for you.&#x22;,
  },
  on: {
    type: &#x22;<K>(event: K, handler: (payload: AuthEventMap[K]) => void) => Unsubscribe&#x22;,
    description: &#x22;Per-client subscription to the five events below. Returns the unsubscribe — call it, or a component leak becomes a listener leak.&#x22;,
  },
}"
/>

### The six events [#the-six-events]

\`on\` is the least discoverable part of the surface, so here is the whole of it:

| Event            | Payload                       | Fires when                                                                                                 |
| ---------------- | ----------------------------- | ---------------------------------------------------------------------------------------------------------- |
| \`authenticated\`  | \`{ authenticated: boolean }\`  | A sign-in completes — **or fails**. Read the payload                                                       |
| \`unauthorized\`   | \`{ endpoint, error }\`         | A request came back \`401\`, just before it throws                                                           |
| \`sessionLost\`    | \`{ endpoint, error, reason }\` | A \`401\` actually reached the caller: the session could not be recovered. Never fires for a recovered \`401\` |
| \`requestFailed\`  | \`{ endpoint, status, error }\` | **Any** request ended on an error status, \`401\` included                                                   |
| \`tokenRefreshed\` | \`{ token }\`                   | A token was stored, the sliding refresh included — so it is chatty                                         |
| \`loggedOut\`      | \`{}\`                          | \`logout()\` completed its local cleanup                                                                     |

\`\`\`ts title="subscribing, and stopping" partial
// Returns the unsubscribe. Keep it: a component that forgets it leaks a listener.
const stop = client.auth.on("requestFailed", ({ endpoint, status }) => {
  console.warn(\`\${endpoint} answered \${status}\`);
});

stop();
\`\`\`

A handler that throws is swallowed on purpose: an observer must never break the flow it observes.

Two things \`on\` is **not** for. Recovering a session on a \`401\` is \`auth.recoverFromUnauthorized\`, which also
replays the request — \`unauthorized\` only lets you watch it happen, and \`sessionLost\` tells you it failed
([Handling a 401](/atomic/auth/handling-401)). And a per-request failure handler is \`options\`, not a global
subscription.

Worked examples in all three languages: [Session lifecycle](/atomic/auth/session) for the sign-in state,
[Errors](/atomic/core/errors) for \`requestFailed\`. The free-function equivalent is \`onAuthEvent(name, handler)\`,
subscribing on the default client.

## \`client.http\` [#clienthttp]

Five verbs, all generic in the response type, all going through the same authentication, retry and error
handling as the typed API.

\`\`\`ts title="signatures" partial
get<T>(endpoint, params?: URLSearchParams, options?: RequestOptions): Promise<T>;
post<T>(endpoint, body: Record<string, unknown>, options?: RequestOptions): Promise<T>;
put<T>(endpoint, body: Record<string, unknown>, options?: RequestOptions): Promise<T>;
patch<T>(endpoint, body: Record<string, unknown>, options?: RequestOptions): Promise<T>;
del<T>(endpoint, params?: URLSearchParams, options?: DeleteOptions): Promise<T>;
\`\`\`

\`del\` takes \`DeleteOptions\`, which is \`RequestOptions\` plus a \`body\` — a few Sinequa delete endpoints expect
one. Details and \`RequestOptions\` in [The HTTP layer](/atomic/integration/http-layer).

## \`client.api\` [#clientapi]

Twelve namespaces. Each method is the free function of the same name with its trailing context parameter
removed — so \`client.api.query.search(query)\` is \`fetchQuery(query, ctx)\`.

<Files>
  <Folder name="app">
    <File name="get(appName?) → CCApp" />

    <File name="preLogin() → CCAppPreLogin" />
  </Folder>

  <Folder name="principal">
    <File name="get(options?) → Principal" />

    <File name="list({ search?, isuser?, isgroup? }) → Principal[]" />

    <File name="userid(id) → Principal" />

    <File name="userids(ids) → Principal[]" />

    <File name="search({ offset, limit, search }, signal?) → SecurityPrincipalSearchResponse" />

    <File name="byIds(userIds) → SecurityPrincipal[]" />
  </Folder>

  <Folder name="query">
    <File name="search(query, audit?, intent?) → Result" />

    <File name="bulk(queries, mode?, audit?) → Result[]" />

    <File name="intent(query) → QueryIntentMatch[]" />

    <File name="export({ model, appName, query, article? }) → Response" />

    <File name="aggregate(aggregation, query, audit?, count?) → Aggregation" />

    <File name="sponsoredLinks(webservice, query) → LinkResult[]" />

    <File name="similarDocuments(id, queryName, signal?) → Article[]" />
  </Folder>

  <Folder name="suggest">
    <File name="get(name, text, filter?, kinds?, showSource?) → Suggestion[]" />

    <File name="query(text, queryName) → Suggestion[]" />

    <File name="field(text, fields, query?) → Suggestion[]" />
  </Folder>

  <Folder name="preview">
    <File name="get(id, query) → PreviewData" />

    <File name="textChunks(id, locations, highlights, query, left, right) → { chunks }" />
  </Folder>

  <Folder name="labels">
    <File name="get · rights · add · remove · rename · delete · bulkAdd · bulkRemove" />
  </Folder>

  <Folder name="dataset">
    <File name="get(ws, name, params?) → Result" />

    <File name="getMany(ws, { datasets?, parameters? }) → DataSet<Result>" />

    <File name="list(ws) → DatasetDescription[]" />
  </Folder>

  <Folder name="userSettings">
    <File name="get · save · patch · reset" />
  </Folder>

  <Folder name="userProfile">
    <File name="get · getCustomData · getData · getPrivateCustomData · getTimestamps · create · patch · patchPrivateCustomData · deleteProperty · deletePrivateCustomData" />
  </Folder>

  <Folder name="workspaces">
    <File name="list · get · create · update · delete · listDocuments · addDocuments · deleteDocuments · uploadStatus" />
  </Folder>

  <Folder name="password">
    <File name="change(next, current?) → ChangePasswordResponse" />

    <File name="sendResetEmail(userName, changePasswordRedirectUrl?) → PasswordResetEmailResponse" />
  </Folder>

  <Folder name="version">
    <File name="version() → VersionResponse — a function, not a namespace" />
  </Folder>
</Files>

\`client.api.version\` is the odd one: a function directly, where every sibling is an object.

[Endpoints](/atomic/reference/endpoints) has the same list with the REST path, the free function and the return type in one
table.

## Typing a wrapper [#typing-a-wrapper]

\`AtomicApi\` and \`AtomicClient\` are both exported, so a service can be typed without repeating the shape:

\`\`\`ts title="src/search.ts" partial
import type { AtomicApi, AtomicClient } from "@sinequa/atomic";

// The whole client, when the wrapper needs auth or configuration too.
export function createSearchService(client: AtomicClient) { /* … */ }

// Just the API, when it does not — narrower, and untestable code cannot creep in.
export function createQueries(api: AtomicApi) { /* … */ }
\`\`\`

## What's next [#whats-next]

<Cards>
  <Card title="Endpoints" href="/atomic/reference/endpoints">
    The same surface as a lookup table, with REST paths.
  </Card>

  <Card title="Configuration keys" href="/atomic/reference/config-keys">
    Every key of \`AppGlobalConfig\`, including the ones nothing reads.
  </Card>

  <Card title="The client" href="/atomic/core/client">
    The guide: why a client rather than the free functions.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`A client is four things bolted onto one context: its configuration, its session, a raw HTTP layer, and the
typed API. Nothing else.`},{heading:void 0,content:"`createAtomicClient`, `getDefaultClient`, `AtomicApi` and `AtomicContext` carry the `@experimental` tag in the\nsource. The shape may still change before it replaces the free functions. It is nonetheless the voice this\ndocumentation teaches, because it is the only one that supports more than one backend — see\nThe client."},{heading:`creating-one`,content:"`AtomicClientConfig` is `Partial<AppGlobalConfig>` — every configuration key, all optional — minus the three\ndeprecated booleans (`useCredentials`, `useSSO`, `useSAML`, which are getters on `globalConfig` and have no\nclient equivalent), plus two keys of its own:"},{heading:`creating-one`,content:`<TypeTable
  type="{
  httpAdapter: {
    type: &#x22;HttpAdapter&#x22;,
    description: &#x22;Transport replacing fetch — e.g. createSpfxHttpAdapter(aadHttpClient).&#x22;,
  },
  storagePrefix: {
    type: &#x22;string&#x22;,
    default: '&#x22;&#x22;',
    description:
      &#x22;Prefix on this client's Web Storage keys. Empty means it shares the session of the free functions. Two clients on different backends need distinct prefixes, or they overwrite each other's token.&#x22;,
  },
}"
/>`},{heading:`creating-one`,content:"Every key is optional, `app` included: `initializeConfig()` derives `app` and `backendUrl` from the browser URL\n(`/app/<name>`) when they are missing. See Configuration for the keys themselves."},{heading:`top-level`,content:`<TypeTable
  type="{
  config: {
    type: &#x22;Readonly<Partial<AppGlobalConfig> & Record<string, unknown>>&#x22;,
    description: &#x22;Live view of the configuration. Mutated by configure(), so read it, do not snapshot it.&#x22;,
  },
  storagePrefix: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Read-only, and deliberately not inside config: it is fixed at creation and configure() cannot change it. Read it to tell two clients apart in a log.&#x22;,
  },
  configure: {
    type: &#x22;(config: Partial<AppGlobalConfig> & Record<string, unknown>) => void&#x22;,
    description: &#x22;Merges values in. Unknown keys are kept, which is how an application passes its own.&#x22;,
  },
  initializeConfig: {
    type: &#x22;() => Promise<CCAppPreLogin>&#x22;,
    description:
      &#x22;Call once at start-up, before auth.login(). Resolves backendUrl and app, then settles the authentication mode from the server's pre-login response.&#x22;,
  },
  context: {
    type: &#x22;AtomicContext&#x22;,
    description: &#x22;@internal. The context every call runs on — present for the *WithContext functions, not for you.&#x22;,
  },
}"
/>`},{heading:`clientauth`,content:`<TypeTable
  type="{
  login: {
    type: &#x22;(credentials?: Credentials) => Promise<boolean>&#x22;,
    description:
      &#x22;Establishes a session by whatever mode is configured. May navigate away (oauth / saml). Concurrent calls await the first one.&#x22;,
  },
  logout: {
    type: &#x22;() => Promise<string | undefined>&#x22;,
    description:
      &#x22;Deletes the cookie server-side and clears the local session. Returns the provider's logoutUrl when the server gave one — navigate to it yourself.&#x22;,
  },
  isAuthenticated: {
    type: &#x22;() => boolean&#x22;,
    description: &#x22;Synchronous, local only: is a token or a token-less session recorded for this client?&#x22;,
  },
  hasSession: {
    type: &#x22;() => Promise<boolean>&#x22;,
    description:
      &#x22;Asks the server when nothing is stored, and never redirects. The one to call on a route guard.&#x22;,
  },
  isRedirectPending: {
    type: &#x22;() => boolean&#x22;,
    description:
      &#x22;A provider redirect is in flight and has not produced a session yet. The guard is not consumed when it fires — see Handling a 401.&#x22;,
  },
  clearRedirectGuard: {
    type: &#x22;() => void&#x22;,
    description:
      &#x22;Forgets the provider-redirect guard without touching the session, so a retry after a failed sign-in can call login() again. Applies the storagePrefix.&#x22;,
  },
  clearSession: {
    type: &#x22;() => void&#x22;,
    description: &#x22;Drops the local session and notifies subscribers. No round trip. logout() also deletes the cookie.&#x22;,
  },
  getToken: { type: &#x22;() => string | null&#x22;, description: &#x22;The stored CSRF token.&#x22; },
  setToken: {
    type: &#x22;(token: string) => void&#x22;,
    description: &#x22;Stores a CSRF token and notifies tokenRefreshed subscribers. For a host that authenticates for you.&#x22;,
  },
  on: {
    type: &#x22;<K>(event: K, handler: (payload: AuthEventMap[K]) => void) => Unsubscribe&#x22;,
    description: &#x22;Per-client subscription to the five events below. Returns the unsubscribe — call it, or a component leak becomes a listener leak.&#x22;,
  },
}"
/>`},{heading:`the-six-events`,content:"`on` is the least discoverable part of the surface, so here is the whole of it:"},{heading:`the-six-events`,content:`Event`},{heading:`the-six-events`,content:`Payload`},{heading:`the-six-events`,content:`Fires when`},{heading:`the-six-events`,content:"`authenticated`"},{heading:`the-six-events`,content:"`{ authenticated: boolean }`"},{heading:`the-six-events`,content:`A sign-in completes — **or fails**. Read the payload`},{heading:`the-six-events`,content:"`unauthorized`"},{heading:`the-six-events`,content:"`{ endpoint, error }`"},{heading:`the-six-events`,content:"A request came back `401`, just before it throws"},{heading:`the-six-events`,content:"`sessionLost`"},{heading:`the-six-events`,content:"`{ endpoint, error, reason }`"},{heading:`the-six-events`,content:"A `401` actually reached the caller: the session could not be recovered. Never fires for a recovered `401`"},{heading:`the-six-events`,content:"`requestFailed`"},{heading:`the-six-events`,content:"`{ endpoint, status, error }`"},{heading:`the-six-events`,content:"**Any** request ended on an error status, `401` included"},{heading:`the-six-events`,content:"`tokenRefreshed`"},{heading:`the-six-events`,content:"`{ token }`"},{heading:`the-six-events`,content:`A token was stored, the sliding refresh included — so it is chatty`},{heading:`the-six-events`,content:"`loggedOut`"},{heading:`the-six-events`,content:"`{}`"},{heading:`the-six-events`,content:"`logout()` completed its local cleanup"},{heading:`the-six-events`,content:`A handler that throws is swallowed on purpose: an observer must never break the flow it observes.`},{heading:`the-six-events`,content:"Two things `on` is **not** for. Recovering a session on a `401` is `auth.recoverFromUnauthorized`, which also\nreplays the request — `unauthorized` only lets you watch it happen, and `sessionLost` tells you it failed\n(Handling a 401). And a per-request failure handler is `options`, not a global\nsubscription."},{heading:`the-six-events`,content:"Worked examples in all three languages: Session lifecycle for the sign-in state,\nErrors for `requestFailed`. The free-function equivalent is `onAuthEvent(name, handler)`,\nsubscribing on the default client."},{heading:`clienthttp`,content:`Five verbs, all generic in the response type, all going through the same authentication, retry and error
handling as the typed API.`},{heading:`clienthttp`,content:"`del` takes `DeleteOptions`, which is `RequestOptions` plus a `body` — a few Sinequa delete endpoints expect\none. Details and `RequestOptions` in The HTTP layer."},{heading:`clientapi`,content:"Twelve namespaces. Each method is the free function of the same name with its trailing context parameter\nremoved — so `client.api.query.search(query)` is `fetchQuery(query, ctx)`."},{heading:`clientapi`,content:`<File name="get(appName?) → CCApp" />`},{heading:`clientapi`,content:`<File name="preLogin() → CCAppPreLogin" />`},{heading:`clientapi`,content:`<File name="get(options?) → Principal" />`},{heading:`clientapi`,content:`<File name="list({ search?, isuser?, isgroup? }) → Principal[]" />`},{heading:`clientapi`,content:`<File name="userid(id) → Principal" />`},{heading:`clientapi`,content:`<File name="userids(ids) → Principal[]" />`},{heading:`clientapi`,content:`<File name="search({ offset, limit, search }, signal?) → SecurityPrincipalSearchResponse" />`},{heading:`clientapi`,content:`<File name="byIds(userIds) → SecurityPrincipal[]" />`},{heading:`clientapi`,content:`<File name="search(query, audit?, intent?) → Result" />`},{heading:`clientapi`,content:`<File name="bulk(queries, mode?, audit?) → Result[]" />`},{heading:`clientapi`,content:`<File name="intent(query) → QueryIntentMatch[]" />`},{heading:`clientapi`,content:`<File name="export({ model, appName, query, article? }) → Response" />`},{heading:`clientapi`,content:`<File name="aggregate(aggregation, query, audit?, count?) → Aggregation" />`},{heading:`clientapi`,content:`<File name="sponsoredLinks(webservice, query) → LinkResult[]" />`},{heading:`clientapi`,content:`<File name="similarDocuments(id, queryName, signal?) → Article[]" />`},{heading:`clientapi`,content:`<File name="get(name, text, filter?, kinds?, showSource?) → Suggestion[]" />`},{heading:`clientapi`,content:`<File name="query(text, queryName) → Suggestion[]" />`},{heading:`clientapi`,content:`<File name="field(text, fields, query?) → Suggestion[]" />`},{heading:`clientapi`,content:`<File name="get(id, query) → PreviewData" />`},{heading:`clientapi`,content:`<File name="textChunks(id, locations, highlights, query, left, right) → { chunks }" />`},{heading:`clientapi`,content:`<File name="get · rights · add · remove · rename · delete · bulkAdd · bulkRemove" />`},{heading:`clientapi`,content:`<File name="get(ws, name, params?) → Result" />`},{heading:`clientapi`,content:`<File name="getMany(ws, { datasets?, parameters? }) → DataSet<Result>" />`},{heading:`clientapi`,content:`<File name="list(ws) → DatasetDescription[]" />`},{heading:`clientapi`,content:`<File name="get · save · patch · reset" />`},{heading:`clientapi`,content:`<File name="get · getCustomData · getData · getPrivateCustomData · getTimestamps · create · patch · patchPrivateCustomData · deleteProperty · deletePrivateCustomData" />`},{heading:`clientapi`,content:`<File name="list · get · create · update · delete · listDocuments · addDocuments · deleteDocuments · uploadStatus" />`},{heading:`clientapi`,content:`<File name="change(next, current?) → ChangePasswordResponse" />`},{heading:`clientapi`,content:`<File name="sendResetEmail(userName, changePasswordRedirectUrl?) → PasswordResetEmailResponse" />`},{heading:`clientapi`,content:`<File name="version() → VersionResponse — a function, not a namespace" />`},{heading:`clientapi`,content:"`client.api.version` is the odd one: a function directly, where every sibling is an object."},{heading:`clientapi`,content:`Endpoints has the same list with the REST path, the free function and the return type in one
table.`},{heading:`typing-a-wrapper`,content:"`AtomicApi` and `AtomicClient` are both exported, so a service can be typed without repeating the shape:"},{heading:`whats-next`,content:`The same surface as a lookup table, with REST paths.`},{heading:`whats-next`,content:"Every key of `AppGlobalConfig`, including the ones nothing reads."},{heading:`whats-next`,content:`The guide: why a client rather than the free functions.`}],headings:[{id:`creating-one`,content:`Creating one`},{id:`top-level`,content:`Top level`},{id:`clientauth`,content:"`client.auth`"},{id:`the-six-events`,content:`The six events`},{id:`clienthttp`,content:"`client.http`"},{id:`clientapi`,content:"`client.api`"},{id:`typing-a-wrapper`,content:`Typing a wrapper`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#creating-one`,title:(0,n.jsx)(n.Fragment,{children:`Creating one`})},{depth:2,url:`#top-level`,title:(0,n.jsx)(n.Fragment,{children:`Top level`})},{depth:2,url:`#clientauth`,title:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(`code`,{children:`client.auth`})})},{depth:3,url:`#the-six-events`,title:(0,n.jsx)(n.Fragment,{children:`The six events`})},{depth:2,url:`#clienthttp`,title:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(`code`,{children:`client.http`})})},{depth:2,url:`#clientapi`,title:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(`code`,{children:`client.api`})})},{depth:2,url:`#typing-a-wrapper`,title:(0,n.jsx)(n.Fragment,{children:`Typing a wrapper`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Callout:r,Card:i,Cards:a,File:o,Files:s,Folder:c,TypeTable:u}=t;return r||l(`Callout`,!0),i||l(`Card`,!0),a||l(`Cards`,!0),o||l(`File`,!0),s||l(`Files`,!0),c||l(`Folder`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.p,{children:`A client is four things bolted onto one context: its configuration, its session, a raw HTTP layer, and the
typed API. Nothing else.`}),`
`,(0,n.jsx)(r,{type:`warn`,title:`@experimental`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`createAtomicClient`}),`, `,(0,n.jsx)(t.code,{children:`getDefaultClient`}),`, `,(0,n.jsx)(t.code,{children:`AtomicApi`}),` and `,(0,n.jsx)(t.code,{children:`AtomicContext`}),` carry the `,(0,n.jsx)(t.code,{children:`@experimental`}),` tag in the
source. The shape may still change before it replaces the free functions. It is nonetheless the voice this
documentation teaches, because it is the only one that supports more than one backend — see
`,(0,n.jsx)(t.a,{href:`/atomic/core/client`,children:`The client`}),`.`]})}),`
`,(0,n.jsx)(t.h2,{id:`creating-one`,children:`Creating one`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`signature`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`function`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` createAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`config`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` AtomicClientConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`)`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` AtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`function`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` getDefaultClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` AtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`; `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// the one the free functions use`})]})]})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`AtomicClientConfig`}),` is `,(0,n.jsx)(t.code,{children:`Partial<AppGlobalConfig>`}),` — every configuration key, all optional — minus the three
deprecated booleans (`,(0,n.jsx)(t.code,{children:`useCredentials`}),`, `,(0,n.jsx)(t.code,{children:`useSSO`}),`, `,(0,n.jsx)(t.code,{children:`useSAML`}),`, which are getters on `,(0,n.jsx)(t.code,{children:`globalConfig`}),` and have no
client equivalent), plus two keys of its own:`]}),`
`,(0,n.jsx)(u,{type:{httpAdapter:{type:`HttpAdapter`,description:`Transport replacing fetch — e.g. createSpfxHttpAdapter(aadHttpClient).`},storagePrefix:{type:`string`,default:`""`,description:`Prefix on this client's Web Storage keys. Empty means it shares the session of the free functions. Two clients on different backends need distinct prefixes, or they overwrite each other's token.`}}}),`
`,(0,n.jsxs)(t.p,{children:[`Every key is optional, `,(0,n.jsx)(t.code,{children:`app`}),` included: `,(0,n.jsx)(t.code,{children:`initializeConfig()`}),` derives `,(0,n.jsx)(t.code,{children:`app`}),` and `,(0,n.jsx)(t.code,{children:`backendUrl`}),` from the browser URL
(`,(0,n.jsx)(t.code,{children:`/app/<name>`}),`) when they are missing. See `,(0,n.jsx)(t.a,{href:`/atomic/core/configuration`,children:`Configuration`}),` for the keys themselves.`]}),`
`,(0,n.jsx)(t.h2,{id:`top-level`,children:`Top level`}),`
`,(0,n.jsx)(u,{type:{config:{type:`Readonly<Partial<AppGlobalConfig> & Record<string, unknown>>`,description:`Live view of the configuration. Mutated by configure(), so read it, do not snapshot it.`},storagePrefix:{type:`string`,description:`Read-only, and deliberately not inside config: it is fixed at creation and configure() cannot change it. Read it to tell two clients apart in a log.`},configure:{type:`(config: Partial<AppGlobalConfig> & Record<string, unknown>) => void`,description:`Merges values in. Unknown keys are kept, which is how an application passes its own.`},initializeConfig:{type:`() => Promise<CCAppPreLogin>`,description:`Call once at start-up, before auth.login(). Resolves backendUrl and app, then settles the authentication mode from the server's pre-login response.`},context:{type:`AtomicContext`,description:`@internal. The context every call runs on — present for the *WithContext functions, not for you.`}}}),`
`,(0,n.jsx)(t.h2,{id:`clientauth`,children:(0,n.jsx)(t.code,{children:`client.auth`})}),`
`,(0,n.jsx)(u,{type:{login:{type:`(credentials?: Credentials) => Promise<boolean>`,description:`Establishes a session by whatever mode is configured. May navigate away (oauth / saml). Concurrent calls await the first one.`},logout:{type:`() => Promise<string | undefined>`,description:`Deletes the cookie server-side and clears the local session. Returns the provider's logoutUrl when the server gave one — navigate to it yourself.`},isAuthenticated:{type:`() => boolean`,description:`Synchronous, local only: is a token or a token-less session recorded for this client?`},hasSession:{type:`() => Promise<boolean>`,description:`Asks the server when nothing is stored, and never redirects. The one to call on a route guard.`},isRedirectPending:{type:`() => boolean`,description:`A provider redirect is in flight and has not produced a session yet. The guard is not consumed when it fires — see Handling a 401.`},clearRedirectGuard:{type:`() => void`,description:`Forgets the provider-redirect guard without touching the session, so a retry after a failed sign-in can call login() again. Applies the storagePrefix.`},clearSession:{type:`() => void`,description:`Drops the local session and notifies subscribers. No round trip. logout() also deletes the cookie.`},getToken:{type:`() => string | null`,description:`The stored CSRF token.`},setToken:{type:`(token: string) => void`,description:`Stores a CSRF token and notifies tokenRefreshed subscribers. For a host that authenticates for you.`},on:{type:`<K>(event: K, handler: (payload: AuthEventMap[K]) => void) => Unsubscribe`,description:`Per-client subscription to the five events below. Returns the unsubscribe — call it, or a component leak becomes a listener leak.`}}}),`
`,(0,n.jsx)(t.h3,{id:`the-six-events`,children:`The six events`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`on`}),` is the least discoverable part of the surface, so here is the whole of it:`]}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Event`}),(0,n.jsx)(t.th,{children:`Payload`}),(0,n.jsx)(t.th,{children:`Fires when`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`authenticated`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`{ authenticated: boolean }`})}),(0,n.jsxs)(t.td,{children:[`A sign-in completes — `,(0,n.jsx)(t.strong,{children:`or fails`}),`. Read the payload`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`unauthorized`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`{ endpoint, error }`})}),(0,n.jsxs)(t.td,{children:[`A request came back `,(0,n.jsx)(t.code,{children:`401`}),`, just before it throws`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`sessionLost`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`{ endpoint, error, reason }`})}),(0,n.jsxs)(t.td,{children:[`A `,(0,n.jsx)(t.code,{children:`401`}),` actually reached the caller: the session could not be recovered. Never fires for a recovered `,(0,n.jsx)(t.code,{children:`401`})]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`requestFailed`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`{ endpoint, status, error }`})}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.strong,{children:`Any`}),` request ended on an error status, `,(0,n.jsx)(t.code,{children:`401`}),` included`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`tokenRefreshed`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`{ token }`})}),(0,n.jsx)(t.td,{children:`A token was stored, the sliding refresh included — so it is chatty`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`loggedOut`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`{}`})}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`logout()`}),` completed its local cleanup`]})]})]})]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`subscribing, and stopping`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// Returns the unsubscribe. Keep it: a component that forgets it leaks a listener.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` stop`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`on`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"requestFailed"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, ({ `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`endpoint`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`status`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`warn`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`${"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`endpoint`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"} answered ${"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`status`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"}`"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`stop`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]})]})})}),`
`,(0,n.jsx)(t.p,{children:`A handler that throws is swallowed on purpose: an observer must never break the flow it observes.`}),`
`,(0,n.jsxs)(t.p,{children:[`Two things `,(0,n.jsx)(t.code,{children:`on`}),` is `,(0,n.jsx)(t.strong,{children:`not`}),` for. Recovering a session on a `,(0,n.jsx)(t.code,{children:`401`}),` is `,(0,n.jsx)(t.code,{children:`auth.recoverFromUnauthorized`}),`, which also
replays the request — `,(0,n.jsx)(t.code,{children:`unauthorized`}),` only lets you watch it happen, and `,(0,n.jsx)(t.code,{children:`sessionLost`}),` tells you it failed
(`,(0,n.jsx)(t.a,{href:`/atomic/auth/handling-401`,children:`Handling a 401`}),`). And a per-request failure handler is `,(0,n.jsx)(t.code,{children:`options`}),`, not a global
subscription.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Worked examples in all three languages: `,(0,n.jsx)(t.a,{href:`/atomic/auth/session`,children:`Session lifecycle`}),` for the sign-in state,
`,(0,n.jsx)(t.a,{href:`/atomic/core/errors`,children:`Errors`}),` for `,(0,n.jsx)(t.code,{children:`requestFailed`}),`. The free-function equivalent is `,(0,n.jsx)(t.code,{children:`onAuthEvent(name, handler)`}),`,
subscribing on the default client.`]}),`
`,(0,n.jsx)(t.h2,{id:`clienthttp`,children:(0,n.jsx)(t.code,{children:`client.http`})}),`
`,(0,n.jsx)(t.p,{children:`Five verbs, all generic in the response type, all going through the same authentication, retry and error
handling as the typed API.`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`signatures`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`get`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`T`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(endpoint, params`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`?:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` URLSearchParams, options`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`?:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` RequestOptions): `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`Promise`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`T`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`post`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`T`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(endpoint, body: Record`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`string, unknown`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, options`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`?:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` RequestOptions): `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`Promise`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`T`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`put`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`T`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(endpoint, body: Record`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`string, unknown`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, options`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`?:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` RequestOptions): `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`Promise`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`T`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`patch`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`T`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(endpoint, body: Record`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`string, unknown`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, options`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`?:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` RequestOptions): `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`Promise`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`T`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`del`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`T`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(endpoint, params`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`?:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` URLSearchParams, options`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`?:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` DeleteOptions): `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`Promise`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`T`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]})]})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`del`}),` takes `,(0,n.jsx)(t.code,{children:`DeleteOptions`}),`, which is `,(0,n.jsx)(t.code,{children:`RequestOptions`}),` plus a `,(0,n.jsx)(t.code,{children:`body`}),` — a few Sinequa delete endpoints expect
one. Details and `,(0,n.jsx)(t.code,{children:`RequestOptions`}),` in `,(0,n.jsx)(t.a,{href:`/atomic/integration/http-layer`,children:`The HTTP layer`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`clientapi`,children:(0,n.jsx)(t.code,{children:`client.api`})}),`
`,(0,n.jsxs)(t.p,{children:[`Twelve namespaces. Each method is the free function of the same name with its trailing context parameter
removed — so `,(0,n.jsx)(t.code,{children:`client.api.query.search(query)`}),` is `,(0,n.jsx)(t.code,{children:`fetchQuery(query, ctx)`}),`.`]}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsxs)(c,{name:`app`,defaultOpen:!0,children:[(0,n.jsx)(o,{name:`get(appName?) → CCApp`}),(0,n.jsx)(o,{name:`preLogin() → CCAppPreLogin`})]}),(0,n.jsxs)(c,{name:`principal`,defaultOpen:!0,children:[(0,n.jsx)(o,{name:`get(options?) → Principal`}),(0,n.jsx)(o,{name:`list({ search?, isuser?, isgroup? }) → Principal[]`}),(0,n.jsx)(o,{name:`userid(id) → Principal`}),(0,n.jsx)(o,{name:`userids(ids) → Principal[]`}),(0,n.jsx)(o,{name:`search({ offset, limit, search }, signal?) → SecurityPrincipalSearchResponse`}),(0,n.jsx)(o,{name:`byIds(userIds) → SecurityPrincipal[]`})]}),(0,n.jsxs)(c,{name:`query`,defaultOpen:!0,children:[(0,n.jsx)(o,{name:`search(query, audit?, intent?) → Result`}),(0,n.jsx)(o,{name:`bulk(queries, mode?, audit?) → Result[]`}),(0,n.jsx)(o,{name:`intent(query) → QueryIntentMatch[]`}),(0,n.jsx)(o,{name:`export({ model, appName, query, article? }) → Response`}),(0,n.jsx)(o,{name:`aggregate(aggregation, query, audit?, count?) → Aggregation`}),(0,n.jsx)(o,{name:`sponsoredLinks(webservice, query) → LinkResult[]`}),(0,n.jsx)(o,{name:`similarDocuments(id, queryName, signal?) → Article[]`})]}),(0,n.jsxs)(c,{name:`suggest`,children:[(0,n.jsx)(o,{name:`get(name, text, filter?, kinds?, showSource?) → Suggestion[]`}),(0,n.jsx)(o,{name:`query(text, queryName) → Suggestion[]`}),(0,n.jsx)(o,{name:`field(text, fields, query?) → Suggestion[]`})]}),(0,n.jsxs)(c,{name:`preview`,children:[(0,n.jsx)(o,{name:`get(id, query) → PreviewData`}),(0,n.jsx)(o,{name:`textChunks(id, locations, highlights, query, left, right) → { chunks }`})]}),(0,n.jsx)(c,{name:`labels`,children:(0,n.jsx)(o,{name:`get · rights · add · remove · rename · delete · bulkAdd · bulkRemove`})}),(0,n.jsxs)(c,{name:`dataset`,children:[(0,n.jsx)(o,{name:`get(ws, name, params?) → Result`}),(0,n.jsx)(o,{name:`getMany(ws, { datasets?, parameters? }) → DataSet<Result>`}),(0,n.jsx)(o,{name:`list(ws) → DatasetDescription[]`})]}),(0,n.jsx)(c,{name:`userSettings`,children:(0,n.jsx)(o,{name:`get · save · patch · reset`})}),(0,n.jsx)(c,{name:`userProfile`,children:(0,n.jsx)(o,{name:`get · getCustomData · getData · getPrivateCustomData · getTimestamps · create · patch · patchPrivateCustomData · deleteProperty · deletePrivateCustomData`})}),(0,n.jsx)(c,{name:`workspaces`,children:(0,n.jsx)(o,{name:`list · get · create · update · delete · listDocuments · addDocuments · deleteDocuments · uploadStatus`})}),(0,n.jsxs)(c,{name:`password`,children:[(0,n.jsx)(o,{name:`change(next, current?) → ChangePasswordResponse`}),(0,n.jsx)(o,{name:`sendResetEmail(userName, changePasswordRedirectUrl?) → PasswordResetEmailResponse`})]}),(0,n.jsx)(c,{name:`version`,children:(0,n.jsx)(o,{name:`version() → VersionResponse — a function, not a namespace`})})]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`client.api.version`}),` is the odd one: a function directly, where every sibling is an object.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.a,{href:`/atomic/reference/endpoints`,children:`Endpoints`}),` has the same list with the REST path, the free function and the return type in one
table.`]}),`
`,(0,n.jsx)(t.h2,{id:`typing-a-wrapper`,children:`Typing a wrapper`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`AtomicApi`}),` and `,(0,n.jsx)(t.code,{children:`AtomicClient`}),` are both exported, so a service can be typed without repeating the shape:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/search.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AtomicApi, AtomicClient } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// The whole client, when the wrapper needs auth or configuration too.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` function`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` createSearchService`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`client`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` AtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`/* … */`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// Just the API, when it does not — narrower, and untestable code cannot creep in.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` function`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` createQueries`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`api`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` AtomicApi`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`/* … */`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }`})]})]})})}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(a,{children:[(0,n.jsx)(i,{title:`Endpoints`,href:`/atomic/reference/endpoints`,children:(0,n.jsx)(t.p,{children:`The same surface as a lookup table, with REST paths.`})}),(0,n.jsx)(i,{title:`Configuration keys`,href:`/atomic/reference/config-keys`,children:(0,n.jsxs)(t.p,{children:[`Every key of `,(0,n.jsx)(t.code,{children:`AppGlobalConfig`}),`, including the ones nothing reads.`]})}),(0,n.jsx)(i,{title:`The client`,href:`/atomic/core/client`,children:(0,n.jsx)(t.p,{children:`The guide: why a client rather than the free functions.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};