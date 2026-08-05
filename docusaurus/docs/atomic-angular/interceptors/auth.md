---
title: AuthInterceptorFn
sidebar_class_name: update
---

Serves the **Angular `HttpClient` channel**, which the `@sinequa/atomic` client does not see.

The library's own stores and services no longer use `HttpClient` — they go through the client, which
sets these headers itself, per client. But `@sinequa/agent` and `@sinequa/assistant` build their
requests with `HttpClient` (`api/v1/dev.plugin`, `api/v2/agent/*`), as may your own code. Without this
interceptor those requests leave with no CSRF token and the server answers `401`.

## What it adds

- `Sinequa-csrf-token`, read from the stored session token.
- `Authorization: Bearer <token>` when a `bearerToken` is configured.
- `sinequa-override-user` / `sinequa-override-domain` when an impersonation is active.
- `withCredentials: true`, so cookie-based sessions authenticate cross-origin too — this aligns the
  `HttpClient` path with atomic's own `fetch`, which uses `credentials: "include"`.

It also refreshes the stored CSRF token from the `sinequa-csrf-token` response header when the server
sends a new one.

## Usage

```typescript title="app.config.ts"
import { authInterceptorFn } from '@sinequa/atomic-angular';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(withInterceptors([
      authInterceptorFn,
    ])),
  ],
};
```

Register it whenever the application reaches the Sinequa backend through `HttpClient`.

:::caution Keep the application root on the default client
This interceptor reads the configuration and session of the **default** client. A client provided at
the root holds its own snapshot of the configuration, so the `backendUrl` it resolves and the
impersonation state it records never reach this code. See
[provideAtomicClient](../providers/atomic-client.md).
:::
