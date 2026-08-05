---
title: login
sidebar_class_name: update
---

Logs in the user. If credentials are provided, authenticates using a JWT token request. If no credentials are given, attempts SSO, then OAuth/SAML if configured.

Emits a `'authenticated'` DOM event with `{ authenticated: boolean }` in its `detail` property upon completion.

**Parameters**

| Parameter | Type | Required | Description |
|-----------|------|:--------:|-------------|
| `credentials` | `Credentials` | | Optional username/password credentials |

**Returns** `Promise<boolean>` — `true` if the user is authenticated, `false` otherwise.

:::info
Called without credentials, `login()` always checks for an existing session first — including in `credentials` mode, where nothing can be authenticated automatically but an already-established session must still be reported as `true`. Only when no session is found does the mode-specific handshake run.
:::

**Example**

```typescript title="login.ts"
import { login } from '@sinequa/atomic';

// SSO / OAuth / SAML login (no credentials)
const success = await login();
console.log('Authenticated:', success);

// Credential-based login
const success = await login({ username: 'user', password: 'pa$$word' });
console.log('Authenticated:', success);
```

## Authenticated Event

The `'authenticated'` event is dispatched on `document` (and bubbles) when login completes:

```typescript
document.addEventListener('authenticated', (event: Event) => {
  const { authenticated } = (event as CustomEvent).detail;
  console.log('Authenticated:', authenticated);
});
```

## Authentication Flow

```mermaid
flowchart TD
    A[login] -->|With credentials| B[getJWToken]
    A -->|No credentials| C[getCsrfToken]
    C -->|Token exists| D[Authenticated]
    C -->|No token| E{OAuth/SAML configured?}
    E -->|OAuth| F[tryOAuthAuthentication]
    E -->|SAML| G[trySAMLAuthentication]
    E -->|Neither| I[tryAutoAuthentication - OIDC]
    I -->|200| D
    I -->|no| H[Fallback to Credentials form]
    B --> D
    F --> D
    G --> D
    H --> D
```

## See also

- [**Authentication flows**](./auth-flows.md) — every mode end to end, incl. the OIDC
  auto-authentication probe and token-expiry re-authentication.
- [`tryAutoAuthentication`](./tryAutoAuthentication.md) — the `unknown`-mode auto-auth probe (OIDC).
