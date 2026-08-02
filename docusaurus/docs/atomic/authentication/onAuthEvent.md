---
title: onAuthEvent
sidebar_class_name: new
---

Subscribes to the typed authentication events of the library. Unlike the DOM `'authenticated'` CustomEvent, this channel is fully typed, works without a DOM (SSR, Node, tests) and covers the whole auth lifecycle — including the `unauthorized` event, which is the natural extension point for a silent re-authentication on 401.

**Signature**

```typescript
function onAuthEvent<K extends AuthEventName>(
  event: K,
  handler: (payload: AuthEventMap[K]) => void,
): Unsubscribe;
```

**Events**

| Event | Payload | Fired when |
|-------|---------|------------|
| `authenticated` | `{ authenticated: boolean }` | The authentication state changes (mirrors the DOM `'authenticated'` event) |
| `unauthorized` | `{ endpoint: string; error: UnauthorizedError }` | A request is rejected with a 401, just before the `UnauthorizedError` is thrown |
| `tokenRefreshed` | `{ token: string }` | The CSRF token is stored or refreshed (e.g. via the `sinequa-jwt-refresh` header) |
| `loggedOut` | `{}` | An explicit `logout()` completed its local cleanup |

**Returns** `Unsubscribe` — call it to detach the handler.

:::tip
Handlers are isolated: a handler that throws never breaks the authentication flow nor the other handlers.
:::

**Example**

```typescript title="on-auth-event.ts"
import { login, onAuthEvent } from '@sinequa/atomic';

// Silent re-authentication on 401 — no interceptor needed
const off = onAuthEvent('unauthorized', async ({ endpoint, error }) => {
  console.warn(`401 on ${endpoint}: ${error.message}`);
  await login();
});

// Typed authentication state changes (works without a DOM)
onAuthEvent('authenticated', ({ authenticated }) => {
  console.log('Authenticated:', authenticated);
});

// later
off();
```
