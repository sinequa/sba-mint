---
title: requestWebTokenSession
sidebar_class_name: update
---

Authenticates against the `security.webtoken` endpoint and opens a session.

:::caution What is actually returned
Despite the former name (`getJWToken`), **the JWT never reaches the client**: the server sets it as a cookie (`tokenInCookie`). What comes back — and what this function stores in session storage and returns — is the **CSRF token** that accompanies it, the one sent as `Sinequa-csrf-token` on subsequent requests.
:::

**Parameters**

| Parameter | Type | Required | Description |
|-----------|------|:--------:|-------------|
| `credentials` | `Credentials` | | Username and password. Omit it to authenticate with the `bearerToken` configured in `globalConfig` (server-to-server); the call then throws if none is set. |

**Returns** `Promise<string | null>` — the CSRF token if authentication succeeded, or `null` when the server returned none.

**Example**

```typescript title="request-web-token-session.ts"
import { requestWebTokenSession } from '@sinequa/atomic';

const csrfToken = await requestWebTokenSession({ username: 'user', password: 'pa$$word' });
if (csrfToken) {
  console.log('Session established');
} else {
  console.log('Authentication failed');
}
```

:::info Renamed in 2.3
`getJWToken` still works as a deprecated alias of `requestWebTokenSession` — same function, same behavior — and will be removed in the next major. Prefer `login({ username, password })` in application code: it also records the auth mode and notifies the `authenticated` subscribers.
:::
