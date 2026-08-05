---
title: BodyInterceptorFn
sidebar_class_name: update
---

Serves the **Angular `HttpClient` channel**: it adds the interface language to the request body as
`ui-language`. For its own requests the client sends the `uiLanguage` configuration key instead —
`bootstrapApp` keeps it on the interface language. This covers the requests it never sees, those
`@sinequa/agent`, `@sinequa/assistant` or your own code build with `HttpClient`.

The language is read **per request** rather than captured: it changes while the application runs (the
user menus and the user-profile form all call `setActiveLang`), and a request must carry the one in
force when it is sent.

If the body is `FormData` the field is appended directly; if it is a plain object, a new object is
created with `ui-language` added. `GET` and `HEAD` requests are passed through untouched: they cannot
carry a body with the `fetch` backend (the default since Angular 22).

:::note No `TranslocoService`, no header
Without a `TranslocoService` in the injector the field is left out entirely, so the server applies its
own default rather than a language chosen for it.
:::

## Usage

```typescript title="app.config.ts"
import { bodyInterceptorFn } from '@sinequa/atomic-angular';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(withInterceptors([
      bodyInterceptorFn,
    ])),
  ],
};
```

:::tip Do not pin the language in your configuration
`bootstrapApp` subscribes to `TranslocoService.langChanges$` and pushes each value into the client,
which takes precedence over a `uiLanguage` passed in the client configuration. Remove `uiLanguage` from
your `setGlobalConfig()` / `provideAtomicClient()` call and both channels follow the interface.
:::
