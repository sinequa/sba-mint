# Errors (/atomic/core/errors)



Every failed request throws. The thrown value is always an `ApiError` or one of its three subclasses, so a
single `catch` can tell what happened from the class and the status.

## The hierarchy [#the-hierarchy]

```mermaid
flowchart TB
  E["Error"] --> A["ApiError<br/><i>status: number</i>"]
  A --> U["UnauthorizedError<br/><i>401</i>"]
  A --> S["ServerError<br/><i>500</i>"]
  A --> T["TimeoutError<br/><i>408</i>"]
```

<TypeTable
  type="{
  ApiError: {
    type: &#x22;class ApiError extends Error&#x22;,
    description:
      &#x22;The base. Carries `status`, the HTTP status of the response. Thrown directly for any status without a subclass — 403, 404, 409, 559…&#x22;,
  },
  UnauthorizedError: {
    type: &#x22;class UnauthorizedError extends ApiError&#x22;,
    default: &#x22;status 401&#x22;,
    description:
      &#x22;No session, refused credentials, or a session that expired. Not always a session to repair — see the pitfalls.&#x22;,
  },
  ServerError: {
    type: &#x22;class ServerError extends ApiError&#x22;,
    default: &#x22;status 500&#x22;,
    description:
      &#x22;The server failed. Very often a malformed request rather than a broken server — a filter on the wrong column type, typically.&#x22;,
  },
  TimeoutError: {
    type: &#x22;class TimeoutError extends ApiError&#x22;,
    default: &#x22;status 408&#x22;,
    description:
      &#x22;The request was aborted by the client after the configured timeout. 408 is synthetic: no server ever answered.&#x22;,
  },
}"
/>

`instanceof` is reliable on all four, including after transpilation below ES2015 — the base class restores its
prototype explicitly, which is otherwise the classic way a custom `Error` subclass stops being recognised.

## What the server said: `cause` [#what-the-server-said-cause]

A Sinequa error response carries an envelope with a machine-readable code. When present, it lands on
`error.cause`:

```ts title="reading the server's own code" partial
try {
  await client.api.query.search({ name: "<your-query>", text });
} catch (error) {
  if (error instanceof ApiError) {
    const cause = error.cause as { errorCode?: number; errorCodeText?: string } | undefined;
    console.error(error.status, error.message, cause?.errorCode, cause?.errorCodeText);
  }
}
```

This matters because the message alone is often not actionable while the code is. The canonical example:
`errorCode 6&#x60; with &#x2A;"The JSON method 'webtoken' is not allowed by the access token"* means the access token's
own rules must be widened — nothing about the client is wrong.

The whole body is read before parsing, so a large envelope is not truncated, and the code survives even on a
SharePoint transport where the response is synthetic.

## Reacting without wrapping every call [#reacting-without-wrapping-every-call]

Three events fire before the error is thrown, so an application can surface failures in one place instead of at
every call site:

| Event           | Fires for                                                                                                   | Payload                       |
| --------------- | ----------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `requestFailed` | **Any** failed request, 401 included                                                                        | `{ endpoint, status, error }` |
| `unauthorized`  | The 401 in particular                                                                                       | `{ endpoint, error }`         |
| `sessionLost`   | A 401 that reached the caller — not one the recovery repaired ([Handling a 401](/atomic/auth/handling-401)) | `{ endpoint, error, reason }` |

<CodeSample id="errors-events" title="One place to report failures">
  <Lang value="js">
    ```ts title="src/error-reporting.ts"
    import { ApiError, ServerError, TimeoutError, createAtomicClient } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    /**
     * Subscribe once, at start-up. The returned function unsubscribes — keep it if the
     * client outlives the subscriber, otherwise the handler leaks with it.
     */
    const stop = client.auth.on("requestFailed", ({ endpoint, status, error }) => {
      // The endpoint is the URL the request was actually sent to, not response.url —
      // which is empty whenever the response did not come from a real fetch.
      console.error(`[${status}] ${endpoint}: ${error.message}`);

      if (error instanceof TimeoutError) notify("The server is not responding.");
      else if (error instanceof ServerError) notify("Something went wrong on the server.");
      else if (error instanceof ApiError && error.status === 403) notify("You cannot see this.");
    });

    // Observing a 401 is separate from recovering from one — see Handling a 401.
    client.auth.on("unauthorized", ({ endpoint }) => {
      console.warn("no valid session for", endpoint);
    });

    await client.initializeConfig();
    await client.auth.login();

    function notify(message: string) {
      console.log(message);
    }

    // On teardown:
    stop();
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/error-reporting.ts"
    import { DestroyRef, inject, provideEnvironmentInitializer } from "@angular/core";
    import { ApiError, ServerError, TimeoutError } from "@sinequa/atomic";
    import { SINEQUA } from "./sinequa";

    /**
     * Registers one failure reporter for the whole application, and unsubscribes with
     * the injector — so a hot reload does not stack duplicate handlers.
     */
    export function provideErrorReporting() {
      return provideEnvironmentInitializer(() => {
        const client = inject(SINEQUA);
        const destroyRef = inject(DestroyRef);

        const stop = client.auth.on("requestFailed", ({ endpoint, status, error }) => {
          console.error(`[${status}] ${endpoint}: ${error.message}`);

          if (error instanceof TimeoutError) notify("The server is not responding.");
          else if (error instanceof ServerError) notify("Something went wrong on the server.");
          else if (error instanceof ApiError && error.status === 403) notify("You cannot see this.");
        });

        destroyRef.onDestroy(stop);
      });
    }

    function notify(message: string) {
      console.log(message);
    }
    ```
  </Lang>

  <Lang value="react">
    ```tsx title="src/useErrorReporting.ts"
    import { ApiError, ServerError, TimeoutError } from "@sinequa/atomic";
    import { useEffect } from "react";
    import { sinequa } from "./sinequa";

    /**
     * Mount once, high in the tree. The subscription is torn down with the component,
     * so a remount does not double-report.
     */
    export function useErrorReporting(notify: (message: string) => void) {
      useEffect(() => {
        const stop = sinequa.auth.on("requestFailed", ({ endpoint, status, error }) => {
          console.error(`[${status}] ${endpoint}: ${error.message}`);

          if (error instanceof TimeoutError) notify("The server is not responding.");
          else if (error instanceof ServerError) notify("Something went wrong on the server.");
          else if (error instanceof ApiError && error.status === 403) notify("You cannot see this.");
        });

        return stop;
      }, [notify]);
    }
    ```
  </Lang>
</CodeSample>

## Timeouts [#timeouts]

Requests made by the **authentication layer** carry a timeout, `auth.timeoutMs`, defaulting to 10 seconds. They
reject with a `TimeoutError`.

Ordinary requests have **no timeout of their own**. Set one per request with an `AbortSignal`:

```ts title="a timeout for one request" partial
import { createTimeoutController } from "@sinequa/atomic";

const { signal } = createTimeoutController(5_000);

// `query.search` takes no request options, so a per-request signal goes through the
// raw HTTP layer. Note what you give up: `client.api.query.search` also post-processes
// the response — pagination, the aggregations' $hasMore flag, tree paths.
const result = await client.http.post("api/v1/query", { name: "<your-query>", text }, { signal });
```

See [The HTTP layer](/atomic/integration/http-layer) for `RequestOptions` in full.

## A `200` whose body is not JSON [#a-200-whose-body-is-not-json]

A login page, a proxy or a wrong `backendUrl` can answer `200` with an HTML page: the request never reached the
Sinequa server. That rejects with an `ApiError` (status `200`) whose message names the endpoint and the
`content-type`, whose `cause` is the original `SyntaxError`, and which is also reported on `requestFailed` — not
with the bare `Unexpected token '<'` of `JSON.parse`. Up to 2.11.1 it was that raw `SyntaxError`.

## `Result.$error` is not set by this library [#resulterror-is-not-set-by-this-library]

`Result` declares an optional `$error`, but `fetchQuery`, `fetchBulkQuery` and the rest of `@sinequa/atomic`
never fill it: a failed request **always throws**, so there is no "failure disguised as an empty result" to
guard against — an empty result is a genuine "no match". Only the `QueryService` of `@sinequa/atomic-angular`
sets `$error`, because it catches the error and returns it instead of rethrowing. See
[Result anatomy](/atomic/core/result).

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A 401 does not always mean the session was lost">
    Three very different situations produce one: no session was ever established, the credentials were refused, or
    a valid session expired. Only the last is worth recovering.

    The library already distinguishes them internally — the sign-in's own requests are marked so their 401 is read
    as an answer rather than a session loss. If you wire recovery yourself, read
    [Handling a 401](/atomic/auth/handling-401) first; the naive version deadlocks.
  </Accordion>

  <Accordion title="Recognising an impersonation failure">
    When impersonation is active and the server refuses the override, the `UnauthorizedError&#x60; comes from a
    dedicated path, and its message ends with &#x2A;"User override failed."* — the server's own message when it sends
    one. It emits `requestFailed` and `unauthorized` like any other failure, so an event-based reporter sees it.

    Before 2.5.0 that path emitted neither event, and a reporter built only on them missed the failure entirely.
    See [Impersonation](/atomic/users/impersonation).
  </Accordion>

  <Accordion title="TimeoutError has status 408, but nothing answered 408">
    The status is assigned by the client so every error carries one. No server sent it, and there is no response
    body — so `cause` is absent, and retrying may well succeed.

    Treat it as "we gave up waiting", not as a server verdict.
  </Accordion>

  <Accordion title="A 500 is usually your request, not the server">
    The most common `ServerError` in practice comes from a filter the engine cannot apply — a distribution
    aggregation's expression sent where a value was expected produces `500 — "Field type error"`. See
    [Filtering results](/atomic/search/filters).

    Read `cause.errorCodeText` before concluding the backend is down.
  </Accordion>

  <Accordion title="The same failure is reported three times after a hot reload">
    `on()` returns the unsubscribe function. A handler registered in a component that remounts — a hot reload, a
    route revisited — stacks up, and the same failure gets reported several times.

    The three examples above all keep and call it.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Handling a 401" href="/atomic/auth/handling-401">
    Recovering a lost session, and the deadlock to avoid.
  </Card>

  <Card title="The HTTP layer" href="/atomic/integration/http-layer">
    Request options: abort signals, response types, per-request flags.
  </Card>

  <Card title="Result anatomy" href="/atomic/core/result">
    Failures that arrive as data rather than as exceptions.
  </Card>
</Cards>
