# A custom transport (/atomic/integration/custom-transport)



Two levels of replacement, for two different needs:

|               | Replace              | When                                                             |
| ------------- | -------------------- | ---------------------------------------------------------------- |
| `auth.fetch`  | The `fetch` function | Tests, a polyfill, a wrapper around the platform's own           |
| `httpAdapter` | The whole send step  | A host SDK owns the network — SharePoint being the built-in case |

Both are configuration, not subclassing: hand in a function or an object and the library uses it.

## Wrapping fetch [#wrapping-fetch]

The lighter option. It stays a `fetch`, so everything downstream is unchanged — you see every request and every
response.

<CodeSample id="transport-fetch" title="Trace and retry, without touching the library">
  <Lang value="js">
    ```ts title="src/traced-fetch.ts"
    import { createAtomicClient } from "@sinequa/atomic";

    /**
     * A fetch that logs each request and retries once on a network failure.
     *
     * Note what it must not do: retry a 4xx or a 5xx. A 401 is the recovery hook's
     * business, and a 500 usually means the request itself is wrong — replaying it
     * only doubles the load.
     */
    function tracedFetch(base: typeof globalThis.fetch): typeof globalThis.fetch {
      return async (input, init) => {
        const started = performance.now();

        try {
          const response = await base(input, init);
          console.debug(`${init?.method ?? "GET"} ${String(input)} → ${response.status}`,
            `${Math.round(performance.now() - started)}ms`);
          return response;
        } catch (error) {
          // A transport-level failure only: DNS, connection reset, offline.
          console.warn("network failure, retrying once:", error);
          return base(input, init);
        }
      };
    }

    export const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
      auth: {
        fetch: tracedFetch(globalThis.fetch.bind(globalThis)),
      },
    });
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/traced-fetch.ts"
    import { InjectionToken } from "@angular/core";
    import { type AtomicClient, createAtomicClient } from "@sinequa/atomic";

    /**
     * A fetch that logs each request and retries once on a network failure.
     *
     * It must not retry a 4xx or a 5xx: a 401 is the recovery hook's business, and a
     * 500 usually means the request itself is wrong.
     */
    function tracedFetch(base: typeof globalThis.fetch): typeof globalThis.fetch {
      return async (input, init) => {
        const started = performance.now();

        try {
          const response = await base(input, init);
          console.debug(
            `${init?.method ?? "GET"} ${String(input)} → ${response.status}`,
            `${Math.round(performance.now() - started)}ms`,
          );
          return response;
        } catch (error) {
          // A transport-level failure only: DNS, connection reset, offline.
          console.warn("network failure, retrying once:", error);
          return base(input, init);
        }
      };
    }

    export const SINEQUA = new InjectionToken<AtomicClient>("Sinequa client", {
      factory: () =>
        createAtomicClient({
          app: "<your-app>",
          backendUrl: "https://<your-sinequa-server>",
          auth: { fetch: tracedFetch(globalThis.fetch.bind(globalThis)) },
        }),
    });
    ```
  </Lang>

  <Lang value="react">
    ```ts title="src/sinequa.ts"
    import { createAtomicClient } from "@sinequa/atomic";

    /**
     * A fetch that logs each request and retries once on a network failure.
     *
     * It must not retry a 4xx or a 5xx: a 401 is the recovery hook's business, and a
     * 500 usually means the request itself is wrong.
     */
    function tracedFetch(base: typeof globalThis.fetch): typeof globalThis.fetch {
      return async (input, init) => {
        const started = performance.now();

        try {
          const response = await base(input, init);
          console.debug(
            `${init?.method ?? "GET"} ${String(input)} → ${response.status}`,
            `${Math.round(performance.now() - started)}ms`,
          );
          return response;
        } catch (error) {
          // A transport-level failure only: DNS, connection reset, offline.
          console.warn("network failure, retrying once:", error);
          return base(input, init);
        }
      };
    }

    export const sinequa = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
      auth: { fetch: tracedFetch(globalThis.fetch.bind(globalThis)) },
    });
    ```
  </Lang>
</CodeSample>

## Replacing the send step [#replacing-the-send-step]

`httpAdapter` goes further: the library builds the URL, the headers and the body, then hands the whole thing to
you. The contract is two types:

```ts title="the contract" partial
interface HttpAdapterRequest {
  method: string;
  headers: Headers;
  body?: string;
  signal?: AbortSignal;
}

interface HttpAdapter {
  fetch(url: string, request: HttpAdapterRequest): Promise<AadHttpResponseLike | Response>;
}
```

Return a real `Response` and everything downstream behaves normally. The union's other member exists for the
SharePoint SDK, whose responses are not `Response` instances.

```ts title="an adapter over a host SDK" partial
import type { HttpAdapter } from "@sinequa/atomic";

const adapter: HttpAdapter = {
  async fetch(url, { method, headers, body, signal }) {
    // Whatever the host gives you, as long as it resolves to a Response.
    return hostSdk.request({ url, method, headers, body, signal });
  },
};

const client = createAtomicClient({ app: "<your-app>", httpAdapter: adapter });
```

<Callout type="warn" title="An adapter changes how the auth mode resolves">
  A configured transport is taken as evidence that requests authenticate themselves, so an ambiguous mode settles
  as `sso` and `noAutoAuthentication` follows. That is right for SharePoint and wrong for an adapter you added for
  logging or retries.

  If your adapter does **not** authenticate, declare `authMode` explicitly.
</Callout>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Retrying on an HTTP error status">
    A `401` belongs to the recovery hook, which replays the request once with a refreshed token and deduplicates
    concurrent failures — a retry in the transport fights that machinery. A `500` on a Sinequa query usually means
    the request is malformed, so replaying it doubles the load and changes nothing.

    Retry transport-level failures only: the `catch`, not the status.
  </Accordion>

  <Accordion title="Not binding fetch">
    `auth: { fetch: globalThis.fetch }` throws *Illegal invocation* in the browser: `fetch` needs its receiver.
    `globalThis.fetch.bind(globalThis)` is the fix, and it is what the examples do.

    The library wraps its own resolution for exactly this reason, but an injected function is used as given.
  </Accordion>

  <Accordion title="Adding an Authorization header in the adapter">
    The library already sets one where the mode calls for it, and two `Authorization` headers on one request corrupt
    it. It deliberately adds none when an adapter is present, so the adapter owns that decision — but then it owns it
    entirely, and mixing the two means neither is in control.
  </Accordion>

  <Accordion title="Dropping the signal">
    An adapter that ignores `request.signal` breaks every cancellation in the library — the authentication timeout,
    an aborted autocomplete, a superseded search. The symptom is a request that cannot be stopped, which looks like
    a hang rather than a bug in the transport.

    Forward it.
  </Accordion>

  <Accordion title="Returning something that is not a Response">
    Unless you are adapting the SharePoint SDK, return a real `Response`. The response handling reads `headers`,
    `status` and the body — a plain object with a `json()` method will fail on the header the session refresh comes
    from.
  </Accordion>

  <Accordion title="One test's session and subscriptions arriving in the next test">
    It works, and it is the recommended way — but a client per test is better than a shared one with a swapped
    `fetch`, because the session and the event bus are per client too. See [Testing](/atomic/integration/testing).
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="SharePoint Framework" href="/atomic/integration/spfx">
    The adapter that ships with the library.
  </Card>

  <Card title="Testing" href="/atomic/integration/testing">
    Injection as a testing strategy rather than an integration one.
  </Card>

  <Card title="The HTTP layer" href="/atomic/integration/http-layer">
    What the library builds before handing it to your transport.
  </Card>
</Cards>
