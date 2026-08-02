---
title: RequestOptions
sidebar_class_name: new
---

The options accepted by every HTTP helper — `get`, `post`, `put`, `patch` and `del`. The set is identical across verbs, so a call can be moved from one to another without rewriting its options.

```typescript
interface RequestOptions {
  /** Extra headers to merge into the request. */
  headers?: Headers;
  /** Expected shape of the response body. Defaults to "json". */
  responseType?: "arraybuffer" | "blob" | "json" | "text";
  /** Signal used to abort the request. */
  signal?: AbortSignal;
  /** How to handle a redirect response. Defaults to the browser's "follow". */
  redirect?: RequestRedirect;
  /** Overrides the noAutoAuthentication flag sent to the server. */
  noAutoAuthentication?: boolean;
}
```

`del` additionally accepts a `body`, for the endpoints that expect a payload alongside the DELETE method.

## `noAutoAuthentication`

By default the flag follows the resolved auth mode: `false` in `sso` — so the server can replay its Windows/IIS or proxy challenge on every request — and `true` everywhere else. Override it only for a request that must deviate from that rule; on `get` it travels as a query parameter, on the other verbs it goes into the body.

## Aborting a request

Pair it with `createTimeoutController` to bound a call in time:

```typescript title="request-options.ts"
import { createTimeoutController, get } from '@sinequa/atomic';

const { signal } = createTimeoutController(5_000);
const principal = await get('api/v1/principal', new URLSearchParams({ action: 'get' }), {
  signal,
  redirect: 'manual',
});
```

:::info
`signal` and `redirect` used to be available on some verbs only. They now work everywhere, and so does `responseType`.
:::
