---
title: provideAtomicNotifications
sidebar_class_name: new
---

## Surfacing failed requests as toasts

```ts
import { provideAtomicNotifications } from "@sinequa/atomic-angular";

export const appConfig: ApplicationConfig = {
  providers: [provideAtomicClient({ app: "my-app" }), provideAtomicNotifications()]
};
```

It subscribes to the injected client's `requestFailed` event and raises a `notify.error(…)` toast for the statuses worth telling the user about — `400`, `403`, `500`, `503` — plus the specific case of an impersonation rejected by the server (`401` with `errorCode: 6`), which gets its own message.

Two sources of noise are silenced: a `400` on `api/v2/user-profile` (the expected "not created yet" answer) and any failure on `api/v1/preview`, which the preview panel surfaces itself.

A `401` raises no toast: it is handled by the authentication path, not shown to the user.

## Replaces `toastInterceptorFn`

The interceptor only saw requests going through Angular's `HttpClient`. The library issues every backend request through the atomic client now, so the interceptor had nothing left to intercept.

```ts
// ❌ before
provideHttpClient(withInterceptors([toastInterceptorFn]))

// ✅ now
provideHttpClient()          // still needed for your own non-Sinequa requests
provideAtomicNotifications()
```

Keep `toastInterceptorFn` registered only if **your own** code calls the Sinequa backend through `HttpClient`. It stays exported and functional, and will be removed in the next major.

Registering this provider at the root covers the root client. A [scope](./atomic-scope.mdx) serving a second backend has its own event subscribers: register it in the scope's providers too if you want its failures notified.
