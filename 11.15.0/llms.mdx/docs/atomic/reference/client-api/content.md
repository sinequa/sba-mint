# The client surface (/atomic/reference/client-api)



A client is four things bolted onto one context: its configuration, its session, a raw HTTP layer, and the
typed API. Nothing else.

<Callout type="warn" title="@experimental">
  `createAtomicClient`, `getDefaultClient`, `AtomicApi` and `AtomicContext` carry the `@experimental` tag in the
  source. The shape may still change before it replaces the free functions. It is nonetheless the voice this
  documentation teaches, because it is the only one that supports more than one backend — see
  [The client](/atomic/core/client).
</Callout>

## Creating one [#creating-one]

```ts title="signature" partial
function createAtomicClient(config: AtomicClientConfig): AtomicClient;
function getDefaultClient(): AtomicClient; // the one the free functions use
```

`AtomicClientConfig` is `Partial<AppGlobalConfig>` — every configuration key, all optional — minus the three
deprecated booleans (`useCredentials`, `useSSO`, `useSAML`, which are getters on `globalConfig` and have no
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

Every key is optional, `app` included: `initializeConfig()` derives `app` and `backendUrl` from the browser URL
(`/app/<name>`) when they are missing. See [Configuration](/atomic/core/configuration) for the keys themselves.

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

## `client.auth` [#clientauth]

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

`on` is the least discoverable part of the surface, so here is the whole of it:

| Event            | Payload                       | Fires when                                                                                                 |
| ---------------- | ----------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `authenticated`  | `{ authenticated: boolean }`  | A sign-in completes — **or fails**. Read the payload                                                       |
| `unauthorized`   | `{ endpoint, error }`         | A request came back `401`, just before it throws                                                           |
| `sessionLost`    | `{ endpoint, error, reason }` | A `401` actually reached the caller: the session could not be recovered. Never fires for a recovered `401` |
| `requestFailed`  | `{ endpoint, status, error }` | **Any** request ended on an error status, `401` included                                                   |
| `tokenRefreshed` | `{ token }`                   | A token was stored, the sliding refresh included — so it is chatty                                         |
| `loggedOut`      | `{}`                          | `logout()` completed its local cleanup                                                                     |

```ts title="subscribing, and stopping" partial
// Returns the unsubscribe. Keep it: a component that forgets it leaks a listener.
const stop = client.auth.on("requestFailed", ({ endpoint, status }) => {
  console.warn(`${endpoint} answered ${status}`);
});

stop();
```

A handler that throws is swallowed on purpose: an observer must never break the flow it observes.

Two things `on` is **not** for. Recovering a session on a `401` is `auth.recoverFromUnauthorized`, which also
replays the request — `unauthorized` only lets you watch it happen, and `sessionLost` tells you it failed
([Handling a 401](/atomic/auth/handling-401)). And a per-request failure handler is `options`, not a global
subscription.

Worked examples in all three languages: [Session lifecycle](/atomic/auth/session) for the sign-in state,
[Errors](/atomic/core/errors) for `requestFailed`. The free-function equivalent is `onAuthEvent(name, handler)`,
subscribing on the default client.

## `client.http` [#clienthttp]

Five verbs, all generic in the response type, all going through the same authentication, retry and error
handling as the typed API.

```ts title="signatures" partial
get<T>(endpoint, params?: URLSearchParams, options?: RequestOptions): Promise<T>;
post<T>(endpoint, body: Record<string, unknown>, options?: RequestOptions): Promise<T>;
put<T>(endpoint, body: Record<string, unknown>, options?: RequestOptions): Promise<T>;
patch<T>(endpoint, body: Record<string, unknown>, options?: RequestOptions): Promise<T>;
del<T>(endpoint, params?: URLSearchParams, options?: DeleteOptions): Promise<T>;
```

`del` takes `DeleteOptions`, which is `RequestOptions` plus a `body` — a few Sinequa delete endpoints expect
one. Details and `RequestOptions` in [The HTTP layer](/atomic/integration/http-layer).

## `client.api` [#clientapi]

Twelve namespaces. Each method is the free function of the same name with its trailing context parameter
removed — so `client.api.query.search(query)` is `fetchQuery(query, ctx)`.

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

`client.api.version` is the odd one: a function directly, where every sibling is an object.

[Endpoints](/atomic/reference/endpoints) has the same list with the REST path, the free function and the return type in one
table.

## Typing a wrapper [#typing-a-wrapper]

`AtomicApi` and `AtomicClient` are both exported, so a service can be typed without repeating the shape:

```ts title="src/search.ts" partial
import type { AtomicApi, AtomicClient } from "@sinequa/atomic";

// The whole client, when the wrapper needs auth or configuration too.
export function createSearchService(client: AtomicClient) { /* … */ }

// Just the API, when it does not — narrower, and untestable code cannot creep in.
export function createQueries(api: AtomicApi) { /* … */ }
```

## What's next [#whats-next]

<Cards>
  <Card title="Endpoints" href="/atomic/reference/endpoints">
    The same surface as a lookup table, with REST paths.
  </Card>

  <Card title="Configuration keys" href="/atomic/reference/config-keys">
    Every key of `AppGlobalConfig`, including the ones nothing reads.
  </Card>

  <Card title="The client" href="/atomic/core/client">
    The guide: why a client rather than the free functions.
  </Card>
</Cards>
