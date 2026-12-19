# The HTTP layer (/atomic/integration/http-layer)



Most of the time you use `client.api.*`, which is typed and does the post-processing. The layer underneath is
there for what it does not cover: a plugin endpoint, an API newer than the library, a request that needs an
abort signal.

```ts title="the five verbs" partial
await client.http.get<T>(endpoint, params?, options?);
await client.http.post<T>(endpoint, body, options?);
await client.http.put<T>(endpoint, body, options?);
await client.http.patch<T>(endpoint, body, options?);
await client.http.del<T>(endpoint, params?, options?);
```

Every one of them adds the headers, the body fields and the error handling described below — so a raw call is
still an authenticated, audited, recoverable call.

## What a request carries for you [#what-a-request-carries-for-you]

Whichever verb you use, the library adds:

|                                     |                                                                                 |
| ----------------------------------- | ------------------------------------------------------------------------------- |
| `Sinequa-csrf-token`                | The stored session token, when there is one                                     |
| `Authorization: Bearer`             | In `bearer` mode — **unless** a transport is configured, which attaches its own |
| `sinequa-override-user` · `-domain` | While impersonation is active                                                   |
| `Sinequa-Force-Camel-Case`          | So the response keys are camel-cased                                            |
| `app`                               | In the body of every `POST`/`PUT`/`PATCH`/`DELETE`                              |
| `locale` · `ui-language`            | From `uiLanguage`, falling back to the browser's language                       |
| `noUserOverride`                    | The negation of `userOverrideActive`                                            |
| `noAutoAuthentication`              | Resolved from the auth mode — `false` only in `sso`                             |

And on the way back: the token is refreshed from the `sinequa-jwt-refresh` header, a `401` may trigger recovery,
and any failure emits `requestFailed` before throwing.

## Calling an endpoint with no wrapper [#calling-an-endpoint-with-no-wrapper]

<CodeSample id="http-plugin" title="A custom plugin endpoint">
  <Lang value="js">
    ```ts title="src/plugin.ts"
    import { createAtomicClient } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    await client.initializeConfig();
    await client.auth.login();

    /** The shape your plugin answers with — you declare it, nothing validates it. */
    type Summary = { text: string; tokens: number };

    // An endpoint starting with `plugin` gets the `api/v1/` prefix automatically.
    const summary = await client.http.post<Summary>("plugin/summarize", {
      documentId: "abc123",
      maxTokens: 200,
    });

    console.log(summary.text);
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/plugin.service.ts"
    import { Injectable, inject } from "@angular/core";
    import { SINEQUA } from "./sinequa";

    /** The shape your plugin answers with — you declare it, nothing validates it. */
    export type Summary = { text: string; tokens: number };

    @Injectable({ providedIn: "root" })
    export class PluginService {
      private readonly client = inject(SINEQUA);

      /**
       * `plugin/*` endpoints get the `api/v1/` prefix automatically. The request is
       * authenticated and recoverable exactly like a typed call.
       */
      summarize(documentId: string, signal?: AbortSignal) {
        return this.client.http.post<Summary>(
          "plugin/summarize",
          { documentId, maxTokens: 200 },
          { signal },
        );
      }
    }
    ```
  </Lang>

  <Lang value="react">
    ```ts title="src/plugin.ts"
    import { ready, sinequa } from "./sinequa";

    /** The shape your plugin answers with — you declare it, nothing validates it. */
    export type Summary = { text: string; tokens: number };

    /**
     * `plugin/*` endpoints get the `api/v1/` prefix automatically. The request is
     * authenticated and recoverable exactly like a typed call.
     */
    export async function summarize(documentId: string, signal?: AbortSignal) {
      await ready;

      return sinequa.http.post<Summary>(
        "plugin/summarize",
        { documentId, maxTokens: 200 },
        { signal },
      );
    }
    ```
  </Lang>
</CodeSample>

`API_ENDPOINTS` autocompletes the 32 known paths while still accepting any string, so a plugin or a new endpoint
needs no cast.

## Request options [#request-options]

<TypeTable
  type="{
  headers: { type: &#x22;Headers&#x22;, description: &#x22;Merged into the request, on top of the ones added for you.&#x22; },
  responseType: {
    type: '&#x22;json&#x22; | &#x22;text&#x22; | &#x22;blob&#x22; | &#x22;arraybuffer&#x22; | &#x22;response&#x22;',
    default: '&#x22;json&#x22;',
    description:
      'Shape of the body. `&#x22;response&#x22;` hands back the raw Response — for a download that needs content-disposition, or a status.',
  },
  signal: {
    type: &#x22;AbortSignal&#x22;,
    description:
      &#x22;Cancels the request. Ordinary requests have no timeout of their own, so this is how you give one — see below.&#x22;,
  },
  redirect: {
    type: &#x22;RequestRedirect&#x22;,
    description:
      'Defaults to the browser\'s `follow`. `&#x22;manual&#x22;` avoids turning a cross-origin auth redirect into a CORS error.',
  },
  noAutoAuthentication: {
    type: &#x22;boolean&#x22;,
    description:
      &#x22;Overrides the mode-resolved flag. `false` asks the server to run its authentication challenge; only `sso` sends that by default.&#x22;,
  },
  noRecovery: {
    type: &#x22;boolean&#x22;,
    description:
      &#x22;Keeps a 401 on this request from triggering the recovery hook. Set it on anything that is part of establishing a session.&#x22;,
  },
}"
/>

### A timeout for one request [#a-timeout-for-one-request]

There is no timeout option: ordinary requests wait as long as the network does. `createTimeoutController` gives
you a signal that aborts:

```ts title="five seconds, then give up" partial
import { createTimeoutController, TimeoutError } from "@sinequa/atomic";

const { signal } = createTimeoutController(5_000);

try {
  await client.http.post("api/v1/query", { name: "<your-query>", text }, { signal });
} catch (error) {
  if (error instanceof TimeoutError) notify("The server is not responding.");
  else throw error;
}
```

Only the authentication layer has a timeout of its own — `auth.timeoutMs`, ten seconds by default.

### Getting the raw response [#getting-the-raw-response]

`responseType: "response"` is what an export or a download needs:

```ts title="reading headers and body" partial
const response = await client.http.get<Response>("api/v1/…", undefined, {
  responseType: "response",
});

const name = /filename="?([^"]+)"?/.exec(response.headers.get("content-disposition") ?? "")?.[1];
const blob = await response.blob();
```

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Using the raw layer where a typed call exists">
    `client.http.post("api/v1/query", …)` reaches the same endpoint as `client.api.query.search(…)` — and skips
    everything the wrapper does afterwards: the pagination fields, the aggregations' `$hasMore`, the tree paths.

    The result then looks subtly incomplete rather than wrong, which is the worst kind of difference. Reach for the
    raw layer when there is no wrapper, not to bypass one.
  </Accordion>

  <Accordion title="Expecting a typed call to accept request options">
    Most `fetch*` functions take their own parameters and no `RequestOptions` — `fetchQuery` has no place to put a
    signal. Two exceptions are deliberate: `fetchPrincipal` accepts options (so a session probe can set
    `noRecovery`), and `searchPrincipals` and `fetchSimilarDocuments` take an `AbortSignal` directly.

    For anything else that needs an option, use the raw layer and accept losing the post-processing.
  </Accordion>

  <Accordion title="Setting noAutoAuthentication because it sounds safer">
    It is resolved from the auth mode for a reason: `false` in `sso`, so the server can run its challenge, and
    `true` everywhere else. Overriding it to `true` on an SSO deployment makes the server answer anonymously — the
    request succeeds with no session, which reads as "the user is not signed in".

    Override it only when you know why the resolved value is wrong for that one request.
  </Accordion>

  <Accordion title="Adding an Authorization header by hand">
    In `bearer` mode the library already sends one. In SPFx the transport sends its own, and the library
    deliberately does not add a second — two `Authorization` headers on one request corrupt it.

    If you are reaching for `headers` to authenticate, the mode is misconfigured; see
    [Choosing an auth mode](/atomic/auth).
  </Accordion>

  <Accordion title="A GET with noAutoAuthentication that has no effect">
    `GET` has no body, so that flag travels as a query parameter — and **only when you pass it explicitly**. On the
    other verbs it is always in the body, resolved from the mode. So a `GET` behaves differently from a `POST` here,
    which is worth knowing before concluding the flag is ignored.
  </Accordion>

  <Accordion title="Trusting the generic you passed">
    `client.http.post<Summary>(…)` is a claim about the response, not a validation of it. A server that answers
    something else gives you an object whose type lies, and the failure surfaces later, somewhere else.

    Narrow at the boundary if the endpoint is not yours.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="A custom transport" href="/atomic/integration/custom-transport">
    Replacing what actually sends the requests.
  </Card>

  <Card title="Errors" href="/atomic/core/errors">
    What every one of these calls throws.
  </Card>

  <Card title="Handling a 401" href="/atomic/auth/handling-401">
    Where `noRecovery` matters.
  </Card>
</Cards>
