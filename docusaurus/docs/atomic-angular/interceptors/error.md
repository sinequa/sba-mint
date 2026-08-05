---
title: ErrorInterceptorFn
sidebar_class_name: update
---

Serves the **Angular `HttpClient` channel**: it recovers from authentication errors on the requests
the `@sinequa/atomic` client never sees — those `@sinequa/agent`, `@sinequa/assistant` or your own code
build with `HttpClient`.

The client covers its own requests through the `auth.recoverFromUnauthorized` hook, which
`bootstrapApp` wires to `signIn()`. This is the same recovery, on the other channel. The two never
handle the same request, so registering both is correct, not a duplicate.

### On `401 Unauthorized`

The interceptor attempts a single re-authentication and retry:

1. Call `signIn()` to refresh the session.
2. **Only if `signIn()` reports the user is authenticated**, retry the original request once (with
   fresh headers).
3. If `signIn()` does not authenticate (e.g. credentials are required, or a provider redirect is in
   progress), the `401` is propagated instead of retried.

The retry happens **at most once per request** — tracked via an `HttpContextToken` (`AUTH_RETRIED`).
A second `401` on the retried request is propagated. Without these two guards (authenticated-only +
once), a persistently-rejecting endpoint would re-trigger sign-in on every `401` and loop forever.

```mermaid
flowchart TD
    R([request 401]) --> Retried{already retried once?}
    Retried -- yes --> Give[propagate 401]
    Retried -- no --> Sign[signIn]
    Sign --> Authed{authenticated?}
    Authed -- no --> Give
    Authed -- yes --> Retry[retry once with fresh headers + AUTH_RETRIED]
```

:::note
`signIn()` itself decides where to go when re-authentication is needed (e.g. navigate to `/login` in
credentials mode, or `/error` on a fatal non-401 error). The login route defaults to `/login` from
the global configuration. See *[Authentication flows](../authentication-flows.md)*.
:::

## Usage

```typescript title="app.config.ts"
import { errorInterceptorFn } from '@sinequa/atomic-angular';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(withInterceptors([
      errorInterceptorFn,
    ])),
  ],
};
```
