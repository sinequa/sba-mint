# Multiple backends (/atomic/integration/multiple-backends)



Two Sinequa servers at once: a federated view, a migration running old and new side by side, a tenant switcher.
Each backend needs its own client, and each client needs its own **storage prefix**.

<Callout title="Looking for two applications instead?">
  Two *apps* on the **same** server is the other case, and its rule is the opposite of this one — see
  [Several apps, one backend](/atomic/integration/multiple-apps). There: one server, one shared session. Here: two servers, two
  sessions kept apart.
</Callout>

```ts title="two backends, two sessions" partial
const a = createAtomicClient({ app: "a", backendUrl: "https://a.example.com", storagePrefix: "a:" });
const b = createAtomicClient({ app: "b", backendUrl: "https://b.example.com", storagePrefix: "b:" });
```

<Callout type="warn" title="Without distinct prefixes they share one session">
  `storagePrefix` defaults to an empty string — the same value the default client uses. Two clients created
  without one write their CSRF token to the same storage key and overwrite each other, so whichever signed in
  last wins and the other starts failing with a token that is not its own.
</Callout>

## What a prefix isolates [#what-a-prefix-isolates]

```mermaid
flowchart LR
  a["client A<br/><i>storagePrefix a:</i>"] --> sa[("a:sinequa-credentials<br/>a:sinequa-authenticated")]
  b["client B<br/><i>storagePrefix b:</i>"] --> sb[("b:sinequa-credentials<br/>b:sinequa-authenticated")]
  a --> ea["own event bus"]
  b --> eb["own event bus"]
```

Per client, independently: the stored token, the "authenticated with no token" flag, the credentials marker, the
provider redirect guard, the event subscribers, and the deliberate sign-out window. So one client signing out
leaves the other alone, and a `401` recovered on one does not touch the other.

The prefix is deliberately **not** part of `client.config`: it is fixed at creation, and `configure()` cannot
change it. Reading it back is `client.storagePrefix` — useful to tell two clients apart in a log.

## A federated search [#a-federated-search]

<CodeSample id="multi-federated" title="Query two servers and merge the results">
  <Lang value="js">
    ```ts title="src/federated.ts"
    import { createAtomicClient } from "@sinequa/atomic";
    import type { Article, AtomicClient, Query } from "@sinequa/atomic";

    /** One client per backend, each with its own storage namespace. */
    const clients: { label: string; client: AtomicClient }[] = [
      {
        label: "Corporate",
        client: createAtomicClient({
          app: "<your-app>",
          backendUrl: "https://<first-sinequa-server>",
          storagePrefix: "corp:",
        }),
      },
      {
        label: "Research",
        client: createAtomicClient({
          app: "<your-other-app>",
          backendUrl: "https://<second-sinequa-server>",
          storagePrefix: "research:",
        }),
      },
    ];

    /** Each sign-in is independent: one backend being down must not block the other. */
    export async function start() {
      await Promise.all(
        clients.map(async ({ label, client }) => {
          try {
            await client.initializeConfig();
            await client.auth.login();
          } catch (error) {
            console.error(`${label} is unavailable:`, error);
          }
        }),
      );
    }

    export type FederatedHit = { source: string; record: Article };

    /** Query both, keep what answers, and label every hit with where it came from. */
    export async function search(query: Query): Promise<FederatedHit[]> {
      const answers = await Promise.allSettled(
        clients.map(({ client }) => client.api.query.search(query)),
      );

      return answers.flatMap((answer, index) => {
        if (answer.status !== "fulfilled") return [];

        return answer.value.records.map((record) => ({
          source: clients[index].label,
          record,
        }));
      });
    }
    ```
  </Lang>

  <Lang value="angular">
    <Tabs items="[&#x22;backends.ts&#x22;, &#x22;federated.service.ts&#x22;]">
      <Tab value="backends.ts">
        ```ts title="src/app/backends.ts"
        import { InjectionToken, inject, provideAppInitializer } from "@angular/core";
        import { type AtomicClient, createAtomicClient } from "@sinequa/atomic";

        export type Backend = { label: string; client: AtomicClient };

        /** One client per backend. The prefixes are what keep the sessions apart. */
        export const BACKENDS = new InjectionToken<Backend[]>("Sinequa backends", {
          factory: () => [
            {
              label: "Corporate",
              client: createAtomicClient({
                app: "<your-app>",
                backendUrl: "https://<first-sinequa-server>",
                storagePrefix: "corp:",
              }),
            },
            {
              label: "Research",
              client: createAtomicClient({
                app: "<your-other-app>",
                backendUrl: "https://<second-sinequa-server>",
                storagePrefix: "research:",
              }),
            },
          ],
        });

        export function provideBackends() {
          return provideAppInitializer(async () => {
            const backends = inject(BACKENDS);

            // Independent sign-ins: one backend being down must not block the other.
            await Promise.all(
              backends.map(async ({ label, client }) => {
                try {
                  await client.initializeConfig();
                  await client.auth.login();
                } catch (error) {
                  console.error(`${label} is unavailable:`, error);
                }
              }),
            );
          });
        }
        ```
      </Tab>

      <Tab value="federated.service.ts">
        ```ts title="src/app/federated.service.ts"
        import { Injectable, inject } from "@angular/core";
        import type { Article, Query } from "@sinequa/atomic";
        import { BACKENDS } from "./backends";

        export type FederatedHit = { source: string; record: Article };

        @Injectable({ providedIn: "root" })
        export class FederatedService {
          private readonly backends = inject(BACKENDS);

          /** Query all backends, keep what answers, label every hit with its origin. */
          async search(query: Query): Promise<FederatedHit[]> {
            const answers = await Promise.allSettled(
              this.backends.map(({ client }) => client.api.query.search(query)),
            );

            return answers.flatMap((answer, index) => {
              if (answer.status !== "fulfilled") return [];

              return answer.value.records.map((record) => ({
                source: this.backends[index].label,
                record,
              }));
            });
          }
        }
        ```
      </Tab>
    </Tabs>
  </Lang>

  <Lang value="react">
    ```ts title="src/backends.ts"
    import { type AtomicClient, createAtomicClient } from "@sinequa/atomic";
    import type { Article, Query } from "@sinequa/atomic";

    /** One client per backend, each with its own storage namespace. */
    export const backends: { label: string; client: AtomicClient }[] = [
      {
        label: "Corporate",
        client: createAtomicClient({
          app: "<your-app>",
          backendUrl: "https://<first-sinequa-server>",
          storagePrefix: "corp:",
        }),
      },
      {
        label: "Research",
        client: createAtomicClient({
          app: "<your-other-app>",
          backendUrl: "https://<second-sinequa-server>",
          storagePrefix: "research:",
        }),
      },
    ];

    /** Independent sign-ins: one backend being down must not block the other. */
    export const ready = Promise.all(
      backends.map(async ({ label, client }) => {
        try {
          await client.initializeConfig();
          await client.auth.login();
        } catch (error) {
          console.error(`${label} is unavailable:`, error);
        }
      }),
    );

    export type FederatedHit = { source: string; record: Article };

    export async function searchAll(query: Query): Promise<FederatedHit[]> {
      await ready;

      const answers = await Promise.allSettled(
        backends.map(({ client }) => client.api.query.search(query)),
      );

      return answers.flatMap((answer, index) => {
        if (answer.status !== "fulfilled") return [];

        return answer.value.records.map((record) => ({
          source: backends[index].label,
          record,
        }));
      });
    }
    ```
  </Lang>
</CodeSample>

## Sharing a session on purpose [#sharing-a-session-on-purpose]

An empty prefix is right when you *want* one session — a client created to get typed calls alongside existing
free-function code, for instance. Both then read the same storage, which is the point:

```ts title="one session, two APIs" partial
// Runs on the same session as fetchQuery(), setGlobalConfig(), and the rest.
const client = createAtomicClient({ app: "<your-app>" });
```

`getDefaultClient()` goes further and returns *the* default client — the very instance the free functions use,
whose configuration is `globalConfig`.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Two clients, one prefix">
    The failure is confusing rather than loud: both sign in, the second overwrites the first's token, and the first
    then sends a token the other server does not recognise. You get `401`s from a client that "is signed in".

    Give every additional backend its own prefix. There is no automatic uniqueness.
  </Accordion>

  <Accordion title="Awaiting sign-ins sequentially">
    `await a.auth.login(); await b.auth.login();` makes start-up as slow as the sum, and a backend that is down
    blocks the one that is up.

    `Promise.all` with a per-client `catch`, as above — each backend's availability is independent.
  </Accordion>

  <Accordion title="Merging results and sorting by relevance">
    Scores are computed per corpus. A hit at 0.8 on one server is not more relevant than one at 0.7 on another, so a
    merged list sorted by score is arbitrary.

    Label each hit with its origin and present them grouped, or interleaved by rank rather than by score.
  </Accordion>

  <Accordion title="Expecting one logout to sign out everywhere">
    Sessions are per client by design, including the deliberate sign-out window. Signing out of one leaves the other
    active — which is correct, and probably not what your "Sign out" button means.

    Sign out of every client explicitly.
  </Accordion>

  <Accordion title="Two clients with a provider redirect">
    Both would navigate away, and only the last one wins. A provider sign-in owns the whole page, so a federated
    setup where more than one backend needs a redirect cannot resolve them in one load.

    Sign into them in sequence across loads, or restrict the redirect mode to a single primary backend.
  </Accordion>

  <Accordion title="Reading the prefix from config">
    It is not there: it is fixed at creation and `configure()` cannot change it, so exposing it as configuration
    would make it look settable. Read `client.storagePrefix`.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Several apps, one backend" href="/atomic/integration/multiple-apps">
    The other case, where the session is shared instead of isolated.
  </Card>

  <Card title="The client" href="/atomic/core/client">
    What one client owns, and where the free functions fit.
  </Card>

  <Card title="Session lifecycle" href="/atomic/auth/session">
    Signing out, per client.
  </Card>

  <Card title="Testing" href="/atomic/integration/testing">
    The same isolation, applied to tests.
  </Card>
</Cards>
