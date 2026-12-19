# Several apps, one backend (/atomic/integration/multiple-apps)



A Sinequa server hosts as many **web applications** as an administrator declares, each with its own query web
services, facets, tabs and sort options. A portal offering an HR search and a technical search is one server and
two apps.

<Callout title="Looking for two servers instead?">
  Two *backends* is the other case, and its rule is the opposite of this one — see
  [Multiple backends](/atomic/integration/multiple-backends). Here: one server, one session. There: two servers, two sessions kept
  apart.
</Callout>

## The app travels with every request [#the-app-travels-with-every-request]

`app` is read from the client's configuration on **each** request: it goes into the body of every mutating call
and into the query of `api/v1/app`. So two clients pointed at the same server with different `app` values see two
different configurations, without either knowing about the other.

```mermaid
flowchart LR
  hr["client<br/><i>app: hr</i>"] --> server["one server<br/>one session"]
  tech["client<br/><i>app: technical</i>"] --> server
  server --> cfg1["hr configuration<br/><i>its facets, its tabs</i>"]
  server --> cfg2["technical configuration"]
```

<Callout type="warn" title="The session must be shared">
  Same server means one origin, one cookie, one CSRF token. Give these clients the **same** storage prefix — or
  omit it, which is the default — and they share the session: the user signs in once.

  Isolating them with distinct prefixes forces two sign-ins against the same server, and in `credentials` mode
  that means two password forms. This is exactly the inverse of the multiple-backends rule.
</Callout>

## Two applications, one sign-in [#two-applications-one-sign-in]

<CodeSample id="apps-two-clients" title="Search two applications side by side">
  <Lang value="js">
    ```ts title="src/apps.ts"
    import { createAtomicClient } from "@sinequa/atomic";
    import type { AtomicClient } from "@sinequa/atomic";

    const backendUrl = "https://<your-sinequa-server>";

    /**
     * Same server, same session: the prefix is deliberately left at its default so
     * both clients read the one stored token.
     */
    export const hr: AtomicClient = createAtomicClient({ app: "<your-hr-app>", backendUrl });
    export const tech: AtomicClient = createAtomicClient({ app: "<your-tech-app>", backendUrl });

    /**
     * Sign in once, then resolve each configuration. Order matters: two concurrent
     * `login()` calls against one server would race for the same session.
     */
    export const ready = (async () => {
      await hr.initializeConfig();
      await hr.auth.login();

      // The session is already established; this only reads the other app's config.
      await tech.initializeConfig();
    })();

    /** Each client searches its own application's query web services. */
    export async function searchBoth(text: string) {
      await ready;

      return Promise.all([
        hr.api.query.search({ name: "<your-hr-query>", text, pageSize: 5 }),
        tech.api.query.search({ name: "<your-tech-query>", text, pageSize: 5 }),
      ]);
    }
    ```
  </Lang>

  <Lang value="angular">
    <Tabs items="[&#x22;apps.ts&#x22;, &#x22;app.config.ts&#x22;]">
      <Tab value="apps.ts">
        ```ts title="src/app/apps.ts"
        import { InjectionToken, inject, provideAppInitializer } from "@angular/core";
        import { type AtomicClient, createAtomicClient } from "@sinequa/atomic";

        const backendUrl = "https://<your-sinequa-server>";

        export type Apps = { hr: AtomicClient; tech: AtomicClient };

        /**
         * Same server, same session: the prefix is deliberately left at its default so
         * both clients read the one stored token.
         */
        export const APPS = new InjectionToken<Apps>("Sinequa apps", {
          factory: () => ({
            hr: createAtomicClient({ app: "<your-hr-app>", backendUrl }),
            tech: createAtomicClient({ app: "<your-tech-app>", backendUrl }),
          }),
        });

        export function provideApps() {
          return provideAppInitializer(async () => {
            const { hr, tech } = inject(APPS);

            // Sign in once. Two concurrent login() calls against one server would race
            // for the same session.
            await hr.initializeConfig();
            await hr.auth.login();

            // The session is already established; this only reads the other app's config.
            await tech.initializeConfig();
          });
        }
        ```
      </Tab>

      <Tab value="app.config.ts">
        ```ts title="src/app/app.config.ts"
        import type { ApplicationConfig } from "@angular/core";
        import { provideApps } from "./apps";

        export const appConfig: ApplicationConfig = {
          providers: [provideApps()],
        };
        ```
      </Tab>
    </Tabs>
  </Lang>

  <Lang value="react">
    ```ts title="src/apps.ts"
    import { type AtomicClient, createAtomicClient } from "@sinequa/atomic";

    const backendUrl = "https://<your-sinequa-server>";

    /**
     * Same server, same session: the prefix is deliberately left at its default so
     * both clients read the one stored token.
     */
    export const hr: AtomicClient = createAtomicClient({ app: "<your-hr-app>", backendUrl });
    export const tech: AtomicClient = createAtomicClient({ app: "<your-tech-app>", backendUrl });

    /**
     * Sign in once, then resolve each configuration. Order matters: two concurrent
     * `login()` calls against one server would race for the same session.
     */
    export const ready = (async () => {
      await hr.initializeConfig();
      await hr.auth.login();

      // The session is already established; this only reads the other app's config.
      await tech.initializeConfig();
    })();

    export async function searchBoth(text: string) {
      await ready;

      return Promise.all([
        hr.api.query.search({ name: "<your-hr-query>", text, pageSize: 5 }),
        tech.api.query.search({ name: "<your-tech-query>", text, pageSize: 5 }),
      ]);
    }
    ```
  </Lang>
</CodeSample>

## Or one client, reconfigured [#or-one-client-reconfigured]

Two clients are for showing two applications **together**. When the user *switches* between them, one client is
enough — `configure({ app })` changes it for every subsequent request:

<CodeSample id="apps-switch" title="Switching applications on one client">
  <Lang value="js">
    ```ts title="src/switch-app.ts"
    import { createAtomicClient } from "@sinequa/atomic";
    import type { CCApp } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-hr-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    await client.initializeConfig();
    await client.auth.login();

    let configuration: CCApp | undefined = await client.api.app.get();

    /**
     * Switching takes effect on the next request. The configuration you were holding
     * belongs to the previous application, so it has to be re-read — its facets, tabs
     * and query names are all different.
     */
    export async function switchTo(app: string) {
      client.configure({ app });

      configuration = await client.api.app.get();
      return configuration;
    }

    export function currentQueryName() {
      return configuration?.defaultQueryName;
    }
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/app-switcher.service.ts"
    import { Injectable, inject, resource, signal } from "@angular/core";
    import { SINEQUA } from "./sinequa";

    @Injectable({ providedIn: "root" })
    export class AppSwitcherService {
      private readonly client = inject(SINEQUA);

      readonly current = signal("<your-hr-app>");

      /**
       * Keyed on the selected application, so switching re-reads the configuration
       * rather than keeping the previous one — its facets and query names differ.
       */
      readonly configuration = resource({
        params: () => ({ app: this.current() }),
        loader: ({ params }) => {
          this.client.configure({ app: params.app });
          return this.client.api.app.get();
        },
      });

      switchTo(app: string) {
        this.current.set(app);
      }
    }
    ```
  </Lang>

  <Lang value="react">
    ```ts title="src/useAppSwitcher.ts"
    import type { CCApp } from "@sinequa/atomic";
    import { useEffect, useState } from "react";
    import { ready, sinequa } from "./sinequa";

    /**
     * Switching takes effect on the next request, and the configuration has to be
     * re-read: facets, tabs and query names all differ between applications.
     */
    export function useAppSwitcher(initial: string) {
      const [app, setApp] = useState(initial);
      const [configuration, setConfiguration] = useState<CCApp>();

      useEffect(() => {
        let active = true;

        ready
          .then(() => {
            sinequa.configure({ app });
            return sinequa.api.app.get();
          })
          .then((next) => active && setConfiguration(next));

        return () => {
          active = false;
        };
      }, [app]);

      return { app, switchTo: setApp, configuration };
    }
    ```
  </Lang>
</CodeSample>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Giving distinct storage prefixes to clients on the same server">
    Each then keeps its own token, so each has to sign in — against the very session the other already established.
    In `credentials` mode that means two password forms for one server.

    Same server, same prefix. Distinct prefixes are for distinct servers, and only there.
  </Accordion>

  <Accordion title="Calling login() on every client">
    They race for the same session. Sign in on one, then call `initializeConfig()` on the others: that reads their
    configuration without re-authenticating.

    `hasSession()` makes a second `login()` harmless *once the first has finished* — running them concurrently is
    what causes the race.
  </Accordion>

  <Accordion title="Keeping the CCApp across a switch">
    The configuration object describes one application: its facets, its tabs, its sort options, its query web service
    names. After `configure({ app })` it is stale, and a query name from the old one is a name the server does not
    know.

    Re-read it, as both switching examples do.
  </Accordion>

  <Accordion title="Confusing an app with a query web service">
    Two different levels. An **app** is a whole configuration — several query web services, facets, tabs. A **query
    web service** is one search configuration inside it, named by a query's `name`.

    Two searches over one corpus with different facets are usually two query web services in one app, not two apps.
    Reach for a second app when the two interfaces are genuinely separate products.
  </Accordion>

  <Accordion title="Assuming rights differ per app">
    They do not. Security is enforced in the index, per document, from the user's identity — which is the same
    identity in both apps. Two apps show different *configurations* of the same corpus, not different permissions.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Multiple backends" href="/atomic/integration/multiple-backends">
    The other case: two servers, and why their sessions must be isolated.
  </Card>

  <Card title="Server configuration" href="/atomic/core/server-config">
    What a `CCApp` holds, and why it has to be re-read after a switch.
  </Card>

  <Card title="The client" href="/atomic/core/client">
    `configure()`, and what a client owns.
  </Card>
</Cards>
