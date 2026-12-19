# Testing (/atomic/integration/testing)



The library takes its `fetch`, its storage and its logger **as configuration**. So testing code that calls it
needs no module interception: build a client with test doubles, and it behaves exactly as it does in production
minus the network.

```ts title="the whole idea" partial
const client = createAtomicClient({
  app: "test",
  storagePrefix: "test:",
  auth: { fetch: fakeFetch, storage: { session: memory(), local: memory() } },
});
```

<Callout title="Why this matters more than convenience">
  A module mock replaces the library, so the test passes whatever the library does. Injection keeps the real
  code path — the headers it builds, the token it stores, the recovery it attempts — and only replaces the
  boundary. What the test exercises is what production runs.
</Callout>

## A test harness [#a-test-harness]

<CodeSample id="testing-harness" title="One client per test, no shared state">
  <Lang value="js">
    ```ts title="src/test/harness.ts"
    import { LogLevel, configureLogger, createAtomicClient } from "@sinequa/atomic";
    import type { AtomicClient, TokenStorage } from "@sinequa/atomic";

    /** An in-memory TokenStorage — what the library falls back to without a window. */
    export function memoryStorage(): TokenStorage {
      const entries = new Map<string, string>();

      return {
        get: (key) => entries.get(key) ?? null,
        set: (key, value) => {
          entries.set(key, value);
        },
        remove: (key) => {
          entries.delete(key);
        },
      };
    }

    export type Recorded = { url: string; method: string; body?: string };

    /**
     * A fetch that answers from a table of canned responses and records every call.
     * The signature is the platform's, so the library uses it unchanged.
     */
    export function stubFetch(routes: Record<string, unknown>) {
      const calls: Recorded[] = [];

      const fetch: typeof globalThis.fetch = async (input, init) => {
        const url = String(input);
        calls.push({
          url,
          method: init?.method ?? "GET",
          body: typeof init?.body === "string" ? init.body : undefined,
        });

        const match = Object.keys(routes).find((path) => url.includes(path));

        if (!match) {
          // A test should fail loudly on an unexpected call, not silently 404.
          return new Response(JSON.stringify({ errorMessage: `no stub for ${url}` }), {
            status: 500,
            headers: { "content-type": "application/json" },
          });
        }

        return new Response(JSON.stringify(routes[match]), {
          status: 200,
          headers: { "content-type": "application/json" },
        });
      };

      return { fetch, calls };
    }

    /** A fresh client per test: its session, storage and events are its own. */
    export function testClient(routes: Record<string, unknown>): {
      client: AtomicClient;
      calls: Recorded[];
    } {
      const { fetch, calls } = stubFetch(routes);

      configureLogger({ level: LogLevel.NONE });

      const client = createAtomicClient({
        app: "test",
        backendUrl: "https://server.test",
        // A distinct prefix, so tests running in one process cannot see each other.
        storagePrefix: `test-${calls.length}:`,
        auth: {
          fetch,
          storage: { session: memoryStorage(), local: memoryStorage() },
          // Silence the library's own diagnostics without touching the console.
          logger: { debug: () => {}, info: () => {}, warn: () => {}, error: () => {} },
        },
      });

      return { client, calls };
    }
    ```
  </Lang>

  <Lang value="angular">
    <Tabs items="[&#x22;harness.ts&#x22;, &#x22;search.service.spec.ts&#x22;]">
      <Tab value="harness.ts">
        ```ts title="src/test/harness.ts"
        import { createAtomicClient } from "@sinequa/atomic";
        import type { AtomicClient, TokenStorage } from "@sinequa/atomic";

        /** An in-memory TokenStorage — what the library falls back to without a window. */
        export function memoryStorage(): TokenStorage {
          const entries = new Map<string, string>();

          return {
            get: (key) => entries.get(key) ?? null,
            set: (key, value) => {
              entries.set(key, value);
            },
            remove: (key) => {
              entries.delete(key);
            },
          };
        }

        export function stubFetch(routes: Record<string, unknown>) {
          const calls: string[] = [];

          const fetch: typeof globalThis.fetch = async (input) => {
            const url = String(input);
            calls.push(url);

            const match = Object.keys(routes).find((path) => url.includes(path));

            // A test should fail loudly on an unexpected call, not silently 404.
            return new Response(JSON.stringify(match ? routes[match] : { errorMessage: url }), {
              status: match ? 200 : 500,
              headers: { "content-type": "application/json" },
            });
          };

          return { fetch, calls };
        }

        /** A fresh client per test: its session, storage and events are its own. */
        export function testClient(routes: Record<string, unknown>): {
          client: AtomicClient;
          calls: string[];
        } {
          const { fetch, calls } = stubFetch(routes);

          const client = createAtomicClient({
            app: "test",
            backendUrl: "https://server.test",
            storagePrefix: "test:",
            auth: {
              fetch,
              storage: { session: memoryStorage(), local: memoryStorage() },
              logger: { debug: () => {}, info: () => {}, warn: () => {}, error: () => {} },
            },
          });

          return { client, calls };
        }
        ```
      </Tab>

      <Tab value="search.service.spec.ts">
        ```ts title="src/app/search.service.spec.ts"
        import { SINEQUA } from "./sinequa";
        import { testClient } from "../test/harness";

        /**
         * The token is what the service under test receives, so overriding it with a test
         * client needs no module interception — the injector does the substitution.
         *
         * `describe`/`it`/`expect` come from your test runner.
         */
        declare const describe: (name: string, fn: () => void) => void;
        declare const it: (name: string, fn: () => Promise<void> | void) => void;
        declare const expect: (value: unknown) => { toBe(expected: unknown): void };

        describe("SearchService", () => {
          it("sends the configured query name", async () => {
            const { client, calls } = testClient({
              "api/v1/query": { records: [], rowCount: 0, aggregations: [] },
            });

            // In a real spec: TestBed.configureTestingModule({
            //   providers: [{ provide: SINEQUA, useValue: client }],
            // });
            void SINEQUA;

            await client.api.query.search({ name: "<your-query>", text: "hello" });

            expect(calls.length).toBe(1);
          });
        });
        ```
      </Tab>
    </Tabs>
  </Lang>

  <Lang value="react">
    ```ts title="src/test/harness.ts"
    import { createAtomicClient } from "@sinequa/atomic";
    import type { AtomicClient, TokenStorage } from "@sinequa/atomic";

    /** An in-memory TokenStorage — what the library falls back to without a window. */
    export function memoryStorage(): TokenStorage {
      const entries = new Map<string, string>();

      return {
        get: (key) => entries.get(key) ?? null,
        set: (key, value) => {
          entries.set(key, value);
        },
        remove: (key) => {
          entries.delete(key);
        },
      };
    }

    export function stubFetch(routes: Record<string, unknown>) {
      const calls: string[] = [];

      const fetch: typeof globalThis.fetch = async (input) => {
        const url = String(input);
        calls.push(url);

        const match = Object.keys(routes).find((path) => url.includes(path));

        // A test should fail loudly on an unexpected call, not silently 404.
        return new Response(JSON.stringify(match ? routes[match] : { errorMessage: url }), {
          status: match ? 200 : 500,
          headers: { "content-type": "application/json" },
        });
      };

      return { fetch, calls };
    }

    /** A fresh client per test: its session, storage and events are its own. */
    export function testClient(routes: Record<string, unknown>): {
      client: AtomicClient;
      calls: string[];
    } {
      const { fetch, calls } = stubFetch(routes);

      const client = createAtomicClient({
        app: "test",
        backendUrl: "https://server.test",
        storagePrefix: "test:",
        auth: {
          fetch,
          storage: { session: memoryStorage(), local: memoryStorage() },
          logger: { debug: () => {}, info: () => {}, warn: () => {}, error: () => {} },
        },
      });

      return { client, calls };
    }
    ```
  </Lang>
</CodeSample>

## What each injection point buys [#what-each-injection-point-buys]

<TypeTable
  type="{
  &#x22;auth.fetch&#x22;: {
    type: &#x22;typeof fetch&#x22;,
    description:
      &#x22;Canned responses, recorded calls, simulated failures. The whole request-building path stays real, so a test can assert on the headers and the body actually sent.&#x22;,
  },
  &#x22;auth.storage&#x22;: {
    type: &#x22;{ session?: TokenStorage; local?: TokenStorage }&#x22;,
    description:
      &#x22;Deterministic session state, and no leakage between tests. Also what makes the library work in Node at all.&#x22;,
  },
  &#x22;auth.logger&#x22;: {
    type: &#x22;AtomicLogger&#x22;,
    description:
      &#x22;Silence, or assertions on what was logged. Better than spying on the console, whose bindings are captured at import time.&#x22;,
  },
  storagePrefix: {
    type: &#x22;string&#x22;,
    description: &#x22;Isolation between clients in the same process — one prefix per test.&#x22;,
  },
  &#x22;auth.credentials&#x22;: {
    type: &#x22;RequestCredentials&#x22;,
    description: &#x22;Rarely needed in tests, but it is the same mechanism.&#x22;,
  },
}"
/>

## Testing what the library does, not just what it returns [#testing-what-the-library-does-not-just-what-it-returns]

Because the request path is real, a test can assert on things a mock would have hidden:

```ts title="what actually went on the wire" partial
const { client, calls } = testClient({ "api/v1/query": { records: [], rowCount: 0, aggregations: [] } });

await client.api.query.search({ name: "<your-query>", text: "hello" });

// The body carries app, locale, noUserOverride and noAutoAuthentication.
const body = JSON.parse(calls[0].body ?? "{}");
```

That is how the library's own suite verifies the auth flows — the sign-in sequence, the 401 recovery, the
deliberate sign-out window — without a single module mock.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Sharing one client across tests">
    A client owns a session, a storage namespace and an event bus. Reusing it means one test's sign-in leaks into
    the next, and a subscription registered in one fires in another.

    Build one per test. It is cheap: creating a client makes no request.
  </Accordion>

  <Accordion title="Reusing one storage prefix">
    Two clients with the same prefix share storage keys — including in the same test process, where an in-memory
    store passed to both is genuinely shared. Give each test its own prefix, its own storage, or both.
  </Accordion>

  <Accordion title="Spying on console instead of injecting a logger">
    The library's log functions are bound console methods captured at import time, so a spy installed afterwards is
    bypassed. Injecting an `AtomicLogger` is both simpler and scoped to the client under test.

    See [Logging](/atomic/integration/logging) for why the bindings work that way.
  </Accordion>

  <Accordion title="Returning a bare object from the stub fetch">
    The response handling reads `headers`, `status` and the body — a plain object with a `json()` method fails on
    the header the token refresh comes from. Return a real `Response`.
  </Accordion>

  <Accordion title="Letting an unstubbed call succeed">
    A stub that answers `{}` to anything makes a test pass while the code calls an endpoint nobody intended. Answer
    an unmatched URL with a failure, as the examples do — an unexpected request should break the test.
  </Accordion>

  <Accordion title="Not binding an injected fetch">
    If you wrap the global `fetch`, bind it: `globalThis.fetch.bind(globalThis)`. An injected function is used as
    given, and an unbound `fetch` throws *Illegal invocation*.
  </Accordion>

  <Accordion title="Testing the library instead of your code">
    The suite in this repository already covers the sign-in sequence, the recovery, the filter builder and the
    metadata parsing — 505 tests. What is worth testing in your application is the part that is yours: the query it
    builds, the state it derives, the interface it renders.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="A custom transport" href="/atomic/integration/custom-transport">
    The same injection, used in production.
  </Card>

  <Card title="Configuration" href="/atomic/core/configuration">
    The `auth` options in full.
  </Card>

  <Card title="Handling a 401" href="/atomic/auth/handling-401">
    A behaviour worth writing a test for.
  </Card>
</Cards>
