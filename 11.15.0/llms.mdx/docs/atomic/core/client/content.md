# The client (/atomic/core/client)



Everything this library does goes through a **client**: it holds the configuration, owns the session, carries
the transport, and exposes the typed API. Create one, keep it, pass it around.

<Callout type="warn" title="Marked @experimental">
  `createAtomicClient` and its type carry an `@experimental&#x60; tag in the source: &#x2A;"the shape may still change
  before it replaces the free functions"*. It is nonetheless the form this documentation teaches, because it is
  the one being moved towards and the only one that supports more than one backend. The
  [free functions](#the-free-function-form) are stable and remain fully supported.
</Callout>

## Creating one [#creating-one]

<CodeSample id="client-create" title="One client for the application">
  <Lang value="js">
    ```ts title="src/sinequa.ts"
    import { createAtomicClient } from "@sinequa/atomic";

    /**
     * Module scope, so the whole application shares one configuration and one session.
     * Creating a client is inert: no request is made until you ask for one.
     */
    export const sinequa = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    /** Started once; anything that queries awaits it. */
    export const ready = (async () => {
      await sinequa.initializeConfig();
      await sinequa.auth.login();
    })();
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/sinequa.ts"
    import { InjectionToken, inject, provideAppInitializer } from "@angular/core";
    import { type AtomicClient, createAtomicClient } from "@sinequa/atomic";

    /**
     * An injection token rather than a service class: the client is already a complete
     * object, and wrapping it would only add a layer to keep in sync.
     */
    export const SINEQUA = new InjectionToken<AtomicClient>("Sinequa client", {
      factory: () =>
        createAtomicClient({
          app: "<your-app>",
          backendUrl: "https://<your-sinequa-server>",
        }),
    });

    /** Configuration and session resolved before the first view renders. */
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
    ```tsx title="src/sinequa.tsx"
    import { type AtomicClient, createAtomicClient } from "@sinequa/atomic";
    import { createContext, type ReactNode, useContext } from "react";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    /** Started at module load, so concurrent components share one sign-in. */
    export const ready = (async () => {
      await client.initializeConfig();
      await client.auth.login();
    })();

    const SinequaContext = createContext<AtomicClient>(client);

    export function SinequaProvider({ children }: { children: ReactNode }) {
      return <SinequaContext.Provider value={client}>{children}</SinequaContext.Provider>;
    }

    export function useSinequa() {
      return useContext(SinequaContext);
    }
    ```
  </Lang>
</CodeSample>

## What a client owns [#what-a-client-owns]

```mermaid
flowchart LR
  client["client"]
  client --> config["config<br/><i>live view</i>"]
  client --> auth["auth<br/><i>session + events</i>"]
  client --> http["http<br/><i>get · post · put · patch · del</i>"]
  client --> api["api<br/><i>13 typed namespaces</i>"]
  auth --> storage[("Web Storage<br/><i>storagePrefix</i>")]
  http --> transport["transport<br/><i>fetch, or an adapter</i>"]
  api --> http
```

<TypeTable
  type="{
  config: {
    type: &#x22;Readonly<Partial<AppGlobalConfig>>&#x22;,
    description:
      &#x22;A live view of the configuration, not a copy — it reflects later configure() calls. Read it to check what was resolved, such as authMode.kind.&#x22;,
  },
  configure: {
    type: &#x22;(config) => void&#x22;,
    description: &#x22;Shallow-merges into the configuration. Cannot change storagePrefix.&#x22;,
  },
  initializeConfig: {
    type: &#x22;() => Promise<CCAppPreLogin>&#x22;,
    description:
      &#x22;Derives backendUrl and app when absent, reads the server's pre-login response, and settles the auth mode. Call it before login().&#x22;,
  },
  storagePrefix: {
    type: &#x22;string&#x22;,
    description:
      &#x22;The prefix applied to this client's Web Storage keys. Fixed at creation, deliberately outside config since configure() cannot change it.&#x22;,
  },
  auth: {
    type: &#x22;{ login, logout, isAuthenticated, hasSession, isRedirectPending, clearRedirectGuard, clearSession, getToken, setToken, on }&#x22;,
    description: &#x22;The session, scoped to this client. See the Authentication section.&#x22;,
  },
  http: {
    type: &#x22;{ get, post, put, patch, del }&#x22;,
    description:
      &#x22;The raw HTTP layer, for endpoints with no typed wrapper — a plugin, or a new API. See the HTTP layer.&#x22;,
  },
  api: {
    type: &#x22;AtomicApi&#x22;,
    description:
      &#x22;Every endpoint as a typed method, grouped by domain: query, app, principal, suggest, preview, labels, dataset, userSettings, userProfile, workspaces, password, version.&#x22;,
  },
}"
/>

### The typed API [#the-typed-api]

`client.api` groups the endpoints by what they act on. This is the canonical way to call them:

```ts title="the shape of client.api" partial
client.api.query.search(query);        // POST api/v1/query
client.api.query.aggregate(agg, query); // paging through one aggregation's items
client.api.app.get();                   // the server configuration
client.api.principal.get();             // the current user
client.api.preview.get(id, query);      // a document's preview
client.api.labels.add(labels, ids);     // tag documents
client.api.userSettings.patch(settings);
```

Each method is the matching free function, already bound to this client. Nothing else differs — same
parameters, same return types, minus the trailing context argument.

## The free-function form [#the-free-function-form]

Every call also exists as a module-level function:

```ts title="the same two calls" partial
import { fetchQuery, setGlobalConfig } from "@sinequa/atomic";

setGlobalConfig({ app: "<your-app>", backendUrl: "https://<your-sinequa-server>" });
const result = await fetchQuery({ name: "<your-query>", text: "report" });
```

These run on a **default client** whose configuration *is* `globalConfig`, read live. `getDefaultClient()`
returns that same instance, so the two forms are two views of one state and can be mixed freely.

Reach for the free functions when a client cannot be handed to you — a distributed web component, a plugin, a
utility module deep in a call stack. Prefer an explicit client everywhere else: it is what makes a second
backend, and testing without module mocks, possible at all.

<Callout title="A third form exists, and should not be used">
  `API.principal.get()` — a legacy aggregate object — is a third spelling of the same call, kept for
  compatibility. It was never extended beyond `principal`, so it covers one endpoint family out of twelve:
  learning it teaches you a pattern that does not apply anywhere else. `client.api` covers all of them.
</Callout>

## Configuration read live [#configuration-read-live]

`client.config` is a view, not a snapshot. That matters after `initializeConfig()`, which is what resolves the
values the server decides:

<CodeSample id="client-config-live" title="Reading what was resolved">
  <Lang value="js">
    ```ts title="src/report-config.ts"
    import { createAtomicClient, isExternalAuthMode } from "@sinequa/atomic";

    const client = createAtomicClient({ app: "<your-app>" });

    // Before: backendUrl and the auth mode are not settled yet.
    console.log(client.config.authMode?.kind); // 'unknown'

    await client.initializeConfig();

    // After: derived from the page URL and from the server's pre-login response.
    console.log(client.config.backendUrl);
    console.log(client.config.authMode?.kind); // 'sso' | 'oauth' | 'saml' | 'bearer' | 'credentials'

    // Which decides whether a sign-in screen shows a form or a loader.
    console.log(isExternalAuthMode(client.config.authMode) ? "loader" : "credentials form");
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/auth-screen.component.ts"
    import { ChangeDetectionStrategy, Component, computed, inject } from "@angular/core";
    import { isExternalAuthMode } from "@sinequa/atomic";
    import { SINEQUA } from "./sinequa";

    @Component({
      selector: "app-auth-screen",
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `
        @if (needsForm()) {
          <form><!-- username and password --></form>
        } @else {
          <p>Signing you in…</p>
        }
      `,
    })
    export class AuthScreenComponent {
      private readonly client = inject(SINEQUA);

      /**
       * The mode is resolved by initializeConfig(), which the app initializer already
       * awaited — so by the time this renders, config reflects the server's answer.
       */
      readonly needsForm = computed(() => !isExternalAuthMode(this.client.config.authMode));
    }
    ```
  </Lang>

  <Lang value="react">
    ```tsx title="src/AuthScreen.tsx"
    import { isExternalAuthMode } from "@sinequa/atomic";
    import { useSinequa } from "./sinequa";

    export function AuthScreen() {
      const client = useSinequa();

      // Resolved by initializeConfig(); config is a live view, so this is current.
      const needsForm = !isExternalAuthMode(client.config.authMode);

      return needsForm ? <form>{/* username and password */}</form> : <p>Signing you in…</p>;
    }
    ```
  </Lang>
</CodeSample>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Two clients on one page share a session">
    `storagePrefix` defaults to an empty string, which is also what the default client uses. Two clients created
    without one write their token to the same storage key and overwrite each other.

    Give each a distinct prefix when they target different backends:

    ```ts title="two backends" partial
    const a = createAtomicClient({ app: "a", backendUrl: "https://a", storagePrefix: "a:" });
    const b = createAtomicClient({ app: "b", backendUrl: "https://b", storagePrefix: "b:" });
    ```

    See [Multiple backends](/atomic/integration/multiple-backends). Sharing the prefix with the default client is
    deliberate and correct when you *want* one session — a client created to get typed calls, alongside existing
    free-function code.
  </Accordion>

  <Accordion title="login() before initializeConfig()">
    `login()` branches on the resolved auth mode. Without `initializeConfig()` the mode is still `unknown`, so the
    sign-in probes the server, and on failure falls back to a credentials form — a password prompt for an
    application that may not use passwords.

    Always call `initializeConfig()` first. It is also what derives `app` and `backendUrl` when you did not pass
    them.
  </Accordion>

  <Accordion title="Creating a client per request or per component">
    Each client owns a session, an event bus and a storage namespace. Building one per call means repeated
    sign-ins, duplicated event subscriptions, and — when the prefix differs — several parallel sessions.

    Create it once at module scope or in your framework's injector.
  </Accordion>

  <Accordion title="client.context is in the type but not for you">
    It is annotated `@internal` and exists so the library's own functions can be bound to a client. Passing it
    around, or building a context by hand, is unsupported: the factory that makes one is not exported.

    Everything a consumer needs is on `config`, `auth`, `http` and `api`.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Configuration" href="/atomic/core/configuration">
    Every key worth setting — and the three that are not what they look like.
  </Card>

  <Card title="Query anatomy" href="/atomic/core/query">
    The object you will build most often.
  </Card>

  <Card title="Authentication" href="/atomic/auth">
    What login() actually does, per deployment.
  </Card>

  <Card title="The HTTP layer" href="/atomic/integration/http-layer">
    Calling an endpoint that has no typed wrapper yet.
  </Card>
</Cards>
