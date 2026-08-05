---
title: createAtomicClient
sidebar_class_name: update
---

Creates an **isolated** Sinequa client: its own configuration, session and event subscribers.

:::caution Experimental
The shape may still change before this API replaces the free functions. Everything documented elsewhere (`login`, `get`, `setGlobalConfig`, …) keeps working exactly as before — the client is an addition, not a migration you have to make.
:::

## Why

The free functions all read the same `globalConfig` singleton. That is fine for one application talking to one backend, but it makes three things impossible: querying two backends from the same page, testing without mocking modules, and knowing which configuration keys actually exist. A client solves all three.

```typescript title="atomic-client.ts"
import { createAtomicClient } from '@sinequa/atomic';

export const client = createAtomicClient({
  app: 'myapp',
  backendUrl: 'https://backend.example.com',
});
```

```typescript title="search-box.ts"
import { client } from './atomic-client';

// Re-authenticate transparently on a 401 — scoped to this client only.
client.auth.on('unauthorized', () => client.auth.login());

await client.auth.login({ username, password });
const results = await client.http.post('api/v1/search.query', { text: 'hello' });
```

## Configuration

| Field | Type | Description |
|---|---|---|
| `app` | `string` | Sinequa application name. Omit it to let `initializeConfig()` derive it from the browser URL (`/app/<name>`). |
| `backendUrl` | `string` | Backend base URL. Omit it to target the current origin. |
| `authMode` | `AuthMode` | Authentication method. Defaults to `AuthMode.unknown()`. |
| `bearerToken` | `string` | Bearer token for server-to-server authentication. |
| `loginPath` | `string` | Login route of the consuming application. Defaults to `/login`. |
| `userOverride` / `userOverrideActive` | | Impersonated user, and whether it is active. |
| `auth` | `AuthOptions` | Timeout, probe endpoint, storage, logger, fetch, credentials mode. |
| `autoOAuthProvider` / `autoSAMLProvider` | `string` | Provider to redirect to. Takes precedence over the one the server announces at pre-login. |
| `uiLanguage` | `string` | Sent as `ui-language` in every request body that has one, and used as the body's `locale`. Omitted entirely when unset, so the server keeps its own default. |
| `createRoutes` | `boolean` | Read by the consuming application, not by the library. Defaults to `false`. |
| `logLevel` | `LogLevel` | Carried for the application; the library logger is configured with `configureLogger()`. |
| `httpAdapter` | `HttpAdapter` | Transport replacing `fetch` — see below. |
| `storagePrefix` | `string` | Prefix for the Web Storage keys. Defaults to `""`. |

`AtomicClientConfig` is derived from `AppGlobalConfig`, so it accepts every application configuration
key rather than the subset above, and all of them are optional — spreading an application
`environment` needs no cast. One exception:

- **`useCredentials` / `useSSO` / `useSAML` are excluded.** They are read-only getters defined on
  `globalConfig` alone and read as `undefined` on a client's configuration. Pass an `AuthMode`, and
  test `client.config.authMode?.kind`.

## API

- `client.config` — live, read-only view of the configuration; `client.configure({...})` merges into it.
- `client.initializeConfig()` — resolves the rest of the configuration before anything else runs:
  `backendUrl` and `app` from the browser URL when they were not given, then the authentication mode
  from the server's pre-login response. Call it once, at start-up, before `auth.login()`.
- `client.auth` — `login(credentials?)`, `logout()`, `isAuthenticated()`, `hasSession()`,
  `isRedirectPending()`, `clearSession()`, `getToken()`, `setToken(token)`, `on(event, handler)` (see
  [onAuthEvent](../authentication/onAuthEvent.md) for the events).
- `client.http` — `get`, `post`, `put`, `patch`, `del`, all taking [RequestOptions](./request-options.md).
- `client.api` — the whole Sinequa API bound to this client: `app`, `principal`, `query`, `suggest`,
  `preview`, `labels`, `dataset`, `userSettings`, `userProfile`, `containers`, `password`, `version`.
  The same functions as the free `fetchQuery` / `fetchPrincipal` / … exports, minus their trailing
  context parameter — `client.api.query.search(query)` for `fetchQuery(query)`.
- `client.storagePrefix` — reads back the prefix namespacing this client's storage keys. Deliberately
  not part of `config`: it is fixed at creation and `configure()` cannot change it.

## Two clients, two sessions

Storage keys are shared by default, so a lone client picks up the session already established by the free functions. Give clients **distinct `storagePrefix` values** as soon as two of them target different backends, otherwise they overwrite each other's token:

```typescript
const research = createAtomicClient({ app: 'research', backendUrl: 'https://a', storagePrefix: 'a:' });
const support  = createAtomicClient({ app: 'support',  backendUrl: 'https://b', storagePrefix: 'b:' });
```

## SharePoint (SPFx)

Instead of registering a client globally with `initializeAadHttpClient`, hand the transport to the instance:

```typescript
import { createAtomicClient } from '@sinequa/atomic';
import { createSpfxHttpAdapter } from '@sinequa/atomic/spfx';

const client = createAtomicClient({
  app, backendUrl,
  httpAdapter: createSpfxHttpAdapter(await context.aadHttpClientFactory.getClient(resource)),
});
```

## Reaching the client from anywhere

Code that cannot receive the instance — a distributed web component, a plugin — can ask for the **default client**, the one backing the free functions. Same configuration, same session:

```typescript
import { getDefaultClient } from '@sinequa/atomic';

class SearchBox extends HTMLElement {
  async connectedCallback() {
    const { backendUrl } = getDefaultClient().config;
    const results = await getDefaultClient().http.post('api/v1/search.query', { text: 'hello' });
  }
}
```

:::info
`getDefaultClient().config` **is** `globalConfig`, read live: a later `setGlobalConfig()` is reflected immediately. This is what makes the free functions and the client two views of the same state rather than two competing sources of truth.
:::

## Testing

A client takes its `fetch`, `storage` and `logger` as configuration, so a test needs no module mock:

```typescript
const client = createAtomicClient({
  app: 'test',
  backendUrl: 'https://test',
  auth: {
    fetch: fakeFetch,
    storage: { session: inMemoryStorage },
  },
});
```
