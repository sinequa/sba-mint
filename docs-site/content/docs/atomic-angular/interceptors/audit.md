---
title: AuditInterceptorFn
sidebar_class_name: update
---

Serves the **Angular `HttpClient` channel**: it adds the audit information to `api/v1` request bodies.
The `@sinequa/atomic` API functions already add it to their own, so this covers the requests they never
see — those `@sinequa/agent`, `@sinequa/assistant` or your own code build with `HttpClient`.

Requests whose URL does not contain `api/v1` are passed through. When the body is JSON-serializable and
not an `HttpParams` instance, the audit metadata is injected via `addAuditAdditionalInfo`.

## Usage

```typescript title="app.config.ts"
import { auditInterceptorFn } from '@sinequa/atomic-angular';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(withInterceptors([
      auditInterceptorFn,
    ])),
  ],
};
```
