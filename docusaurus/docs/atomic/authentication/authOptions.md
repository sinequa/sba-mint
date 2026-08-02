---
title: AuthOptions
sidebar_class_name: new
---

Optional knobs of the authentication layer, set via `setGlobalConfig({ auth: { … } })`. Every field has a default preserving the historical behavior — configure only what you need.

```typescript
interface AuthOptions {
  /** Timeout applied to every authentication network request. Default: 10_000 ms. */
  timeoutMs?: number;
  /** Endpoint probed by tryAutoAuthentication (OIDC). Default: "api/v1/principal". */
  probeEndpoint?: string;
  /** Storage overrides for tokens and auth markers. Default: Web Storage. */
  storage?: { session?: TokenStorage; local?: TokenStorage };
  /** Logger override. Default: the library logger. */
  logger?: AtomicLogger;
  /** fetch override (instrumentation, proxying, tests). Default: the global fetch. */
  fetch?: typeof globalThis.fetch;
  /** credentials mode of the HTTP requests. Default: "include". */
  credentials?: RequestCredentials;
}

interface TokenStorage {
  get(key: string): string | null;
  set(key: string, value: string): void;
  remove(key: string): void;
}

interface AtomicLogger {
  debug(message: string, data?: unknown): void;
  info(message: string, data?: unknown): void;
  warn(message: string, data?: unknown): void;
  error(message: string, data?: unknown): void;
}
```

:::info
The best-effort failures that the auth layer deliberately swallows (session probes, background token refresh) are logged at `debug` level through the resolved logger — inject a logger to make production diagnostics visible.
:::

**Example**

```typescript title="auth-options.ts"
import { setGlobalConfig } from '@sinequa/atomic';

setGlobalConfig({
  app: 'myapp',
  backendUrl: 'https://backend.example.com',
  auth: {
    timeoutMs: 5_000,
    logger: myAppLogger,
    // In-memory storage, e.g. for tests or SSR:
    storage: {
      session: {
        get: (k) => store.get(k) ?? null,
        set: (k, v) => store.set(k, v),
        remove: (k) => store.delete(k),
      },
    },
  },
});
```
