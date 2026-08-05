---
title: ToastInterceptorFn
sidebar_class_name: update
---

Serves the **Angular `HttpClient` channel**: it displays toast notifications for the error status codes
worth telling the user about (`400`, `403`, `500`, `503`), plus a `401` rejecting an impersonation. It
relies on the notification system from `@sinequa/atomic`. Requests to `api/v1/audit.notify` are passed
through without modification.

[`provideAtomicNotifications()`](../providers/atomic-notifications.md) does the same for the client's
own requests, by listening to its `requestFailed` event. The two cover disjoint sets of requests — the
client's, and those `@sinequa/agent`, `@sinequa/assistant` or your own code build with `HttpClient` — so
registering both raises **one** toast per failure, not two.

:::tip
Useful for giving feedback on HTTP errors without interrupting the user's workflow.
:::

## Usage

```typescript title="app.config.ts"
import { toastInterceptorFn } from '@sinequa/atomic-angular';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(withInterceptors([
      toastInterceptorFn,
    ])),
  ],
};
```
