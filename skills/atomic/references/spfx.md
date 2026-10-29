# SharePoint Framework (SPFx)

Contents: [Entry point](#entry-point) · [Preferred: explicit transport](#preferred-explicit-transport-on-a-client) · [Global form](#global-form-free-functions) · [How the transport is resolved](#how-the-transport-is-resolved) · [Pitfalls](#pitfalls)

## Entry point

`@sinequa/atomic/spfx`. Optional peer dependency: `@microsoft/sp-http` (`^1.20.0`). It re-exports everything from the root and adds `initializeAadHttpClient`, `aadHttpClientManager`, `createSpfxHttpAdapter`, and the types `AadHttpClientLike`, `AadHttpResponseLike`. These five exist **only** on `/spfx`; `HttpAdapter` and `HttpAdapterRequest` come from the root.

## Preferred: explicit transport on a client

```ts
import { createAtomicClient, createSpfxHttpAdapter } from "@sinequa/atomic/spfx";

// in onInit()
const aad = await this.context.aadHttpClientFactory.getClient("https://my-sinequa-server");
this.client = createAtomicClient({
  app: "my-app", // optional: derived from /app/<name> in the page URL when omitted
  backendUrl: "https://my-sinequa-server",
  httpAdapter: createSpfxHttpAdapter(aad),
});
await this.client.initializeConfig();
await this.client.auth.login();
```

## Global form (free functions)

```ts
import { initializeAadHttpClient, fetchQuery } from "@sinequa/atomic/spfx";
initializeAadHttpClient(await this.context.aadHttpClientFactory.getClient(url)); // onInit
const r = await fetchQuery({ name: "<your-query>", text: "hello" });
initializeAadHttpClient(null); // onDispose
```

## How the transport is resolved

Per request, not at creation: a client with an explicit `httpAdapter` uses it; a client without one falls back to the client registered with `initializeAadHttpClient` (if any), exactly like the free functions. So creation order does not matter on 2.3 and later, but a **second backend** (another Azure AD resource) needs its own explicit `httpAdapter`. With an adapter, the `Authorization` header is not added by the SDK (the AAD client attaches its own): do not add one in a custom adapter that wraps the AAD client.

## Pitfalls

- Import **only** from `/spfx` (two entry points = two module instances; the transport registered on one is invisible to the other).
- A login form in SharePoint means requests left without the Azure AD token: no transport registered (or an `httpAdapter`-less client on a version older than 2.3, which used plain `fetch`).
- Detach with `initializeAadHttpClient(null)` on dispose, so no transport points at a disposed web part.
- A configured transport settles an ambiguous `authMode` as `sso` (before any stored "last sign-in was a form" marker is read; the marker is per origin, e.g. `localhost` shared with a credentials app). An adapter that does not authenticate (logging/retry wrapper) should declare `authMode` explicitly.
- The preview `<iframe>` (and thumbnails, `/xdownload` links) is fetched by the browser, not by the transport: no Azure AD token, it depends on the session cookie, which depends on how the Sinequa server is configured for that host.
- Typing an adapter's return value in a shared module needs `AadHttpResponseLike`, importable from `/spfx` only.
- `createSpfxHttpAdapter(client)` reads `client.constructor.configurations.v1` (the `AadHttpClient` v1 configuration) itself; pass the client obtained from `aadHttpClientFactory`, not a wrapper.
- Two registration forms exist and both are seen in real apps: the global `initializeAadHttpClient(aadClient)` (free functions and any client without its own adapter) and `createSpfxHttpAdapter(aadClient)` passed as `httpAdapter`. The transport only covers calls made **through the SDK**: if the same web part also uses Angular's `HttpClient` for other endpoints, that channel needs its own AAD interceptor (see the `atomic-angular` skill).
