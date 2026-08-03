---
title: provideAtomicClient
sidebar_class_name: update
---

## The client an injector works with

Every store, service and component of the library reaches the Sinequa backend through **one client**, resolved from the `ATOMIC_CLIENT` injection token. A client owns its configuration, its session and its event subscribers.

You do not have to provide one. `ATOMIC_CLIENT` defaults to the client backing the free functions (`login()`, `get()`, `fetchQuery()`, …), whose configuration **is** `globalConfig`. An application that never calls `provideAtomicClient()` therefore behaves exactly as before — there is nothing to migrate.

You provide one when you want the application to own its configuration explicitly, and you *must* provide one per backend when serving two (see [provideAtomicScope](./atomic-scope.md)).

### At the application root

```ts
import { provideAtomicClient } from "@sinequa/atomic-angular";

export const appConfig: ApplicationConfig = {
  providers: [
    provideAtomicClient({ app: "my-app" }),
    provideAppInitializer(() => bootstrapApp({ createRoutes: true }))
  ]
};
```

`backendUrl` may be omitted: `bootstrapApp` calls `client.initializeConfig()`, which derives it from the browser URL and resolves the authentication mode from the server's pre-login response.

### When the configuration is only known at start-up

Pass a **function** instead of an object. The object form is captured when the providers are declared; the function form runs when the injector builds the client — late enough to see values set during start-up.

```ts
// main.spfx.ts sets backendUrl/app from the host web part, after this module is evaluated.
provideAtomicClient(() => ({ ...globalConfig, uiLanguage: "fr" }) as AtomicClientConfig)
```

### Reading the client

```ts
import { injectAtomicClient } from "@sinequa/atomic-angular";

export class MyComponent {
  private readonly client = injectAtomicClient(); // or inject(ATOMIC_CLIENT)

  readonly isCredentialsMode = this.client.config.authMode?.kind === "credentials";

  search(text: string) {
    return this.client.api.query.search({ text, name: "my_query" });
  }

  logout() {
    return this.client.auth.logout();
  }
}
```

### Asking whether you are signed in, without redirecting

`login()` is not a question: for `oauth` and `saml` it **navigates away** to the identity provider. To decide what to render — a form, the page, or two backends' states side by side — ask instead:

```ts
if (await client.auth.hasSession()) { /* the page */ } else { /* the sign-in affordance */ }
```

It answers from the stored token when there is one, asks the server otherwise, never redirects, and never throws. `client.auth.isRedirectPending()` tells a provider handshake apart from a plain missing session, and `client.storagePrefix` reads back the prefix namespacing this client's storage keys — useful to log two clients apart.

`client.api` exposes the whole Sinequa API bound to that client — the same functions as the free `fetchQuery`/`fetchPrincipal`/… exports, minus their trailing context parameter.

## Do not mix the two channels

:::caution
Once an application provides a client, calling a **free function** runs on a *different* client — the default one, configured from `globalConfig`, which your provider never updates.
:::

The two share the browser session (same storage keys, unless you set `storagePrefix`), so the failure is silent: requests still succeed, but they use a configuration nobody maintains. In practice `backendUrl` is the one that bites, since `initializeConfig()` writes it to the client only.

Migrating a call is mechanical:

| Free function | On the client |
|---|---|
| `login(credentials)` / `logout()` | `client.auth.login(credentials)` / `client.auth.logout()` |
| `isAuthenticated()` | `client.auth.isAuthenticated()` |
| `setGlobalConfig(patch)` | `client.configure(patch)` |
| `globalConfig.backendUrl` | `client.config.backendUrl` |
| `fetchQuery(query)` | `client.api.query.search(query)` |
| `get`/`post`/`put`/`patch`/`del` | `client.http.get(…)`, … |

One trap: the legacy `useCredentials` / `useSSO` / `useSAML` flags are derived getters defined on `globalConfig` **alone**. On a client's configuration they read as `undefined` — test `client.config.authMode?.kind` instead.

## Reacting to authentication events

The client is also the extension point that replaced the HTTP interceptors:

```ts
client.auth.on("unauthorized", ({ endpoint }) => …);   // a request came back 401
client.auth.on("requestFailed", ({ status, error }) => …);
client.auth.on("authenticated", ({ authenticated }) => …);
```

To let a 401 be *recovered* rather than merely observed, configure `auth.recoverFromUnauthorized` — `bootstrapApp` wires it to `signIn()` for you, and atomic replays the failed request once when the recovery reports success.

:::caution A recovery must not be re-entrant
Your recovery hook usually performs requests of its own. If one of them answers 401, atomic calls the hook again — and a hook that returns the recovery already in flight waits on itself, silently. Pass `noRecovery: true` on the requests your recovery makes, and refuse re-entry.
:::

## API

| Symbol | Description |
|---|---|
| `ATOMIC_CLIENT` | `InjectionToken<AtomicClient>`, `providedIn: "root"`, defaulting to `getDefaultClient()` |
| `provideAtomicClient(config \| () => config)` | Provides an isolated client to the injector it is registered in |
| `atomicClientProvider(config \| () => config)` | The same client as an ordinary `Provider`, for a component's `providers` |
| `injectAtomicClient()` | `inject(ATOMIC_CLIENT)`, for readability |

See also [provideAtomicScope](./atomic-scope.md) for a second backend, and [provideAtomicNotifications](./atomic-notifications.md) for the toasts.
