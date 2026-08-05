---
title: Application Bootstrap
sidebar_class_name: update
---

## bootstrapApp()

The `bootstrapApp` function is responsible for bootstrapping the application by ensuring the user is authenticated and initializing the application. It provides a robust initialization process with comprehensive error handling, and waits for the initialization to fully complete before resolving.

:::caution Deprecated alias
This function was previously named `withBootstrapApp(applicationService, options)`. The old name is still exported as a deprecated alias for backward compatibility — it now ignores its `applicationService` parameter (the service is injected internally) and delegates to `bootstrapApp`. Migrate to `bootstrapApp` as the alias will be removed in a future major version.
:::

:::info Injection context required
`bootstrapApp` injects `ApplicationService` itself and relies on `signIn()`, which also uses Angular's DI. It must therefore be called within an injection context (e.g. from `provideAppInitializer`). Calling it outside one rejects with `NG0203`.
:::

### Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `options` | `object` *(optional)* | Configuration options for the bootstrap process (default: `{}`) |
| `options.createRoutes` | `boolean` | Whether to create routes during initialization (default: `true`) |

### Return Value

| Type | Description |
|------|-------------|
| `Promise<boolean>` | Resolves to `true` when the application has been fully initialized, or `false` when the user is not authenticated or an error occurred. Never rejects (except for the `NG0203` programming error). |

### Complete Flow Diagram

```mermaid
flowchart TD
    Start([bootstrapApp called]) --> Config[Set createRoutes flag in global config]
    Config --> Detect[await initializeAppConfig<br/>resolve authMode + backendUrl from pre-login]
    Detect -->|Error e.g. 500 app not found| PreErr[navigate /error ?message]
    Detect -->|OK| Inject[Inject ApplicationService<br/>backendUrl now set]
    Inject --> Auth[Call signIn]
    Auth -->|Authenticated| Init[await applicationService.initialize with createRoutes]
    Auth -->|Not authenticated| AuthSkip[Skip initialization]
    Auth -->|Throws| AuthError[Log sign-in error]

    Init -->|Success| True[Resolves true]
    Init -->|Error| InitErr[navigate /error ?message]

    PreErr --> False[Resolves false]
    AuthSkip --> False
    AuthError --> False
    InitErr --> False

    style Start fill:#e1f5fe
    style True fill:#e8f5e8
    style False fill:#fff3e0
    style AuthError fill:#ffebee
    style PreErr fill:#ffebee
    style InitErr fill:#ffebee
```

### Error handling

The promise **never rejects** (except the `NG0203` programming error). Failures are funnelled to one
of two outcomes:

| Failure | Outcome |
|---|---|
| Pre-login (`initializeAppConfig`) fails — e.g. a 500 `app not found: '<app>'` for a bad app name | navigate to `/error` with `?message=<reason>`, resolve `false` |
| `signIn()` throws | log, resolve `false` (no navigation — the auth flow already decided where to go) |
| User not authenticated | log info, resolve `false` (e.g. redirected to the login page) |
| `ApplicationService.initialize()` fails after sign-in | navigate to `/error` with `?message=<reason>`, resolve `false` |

The error reason comes from the Sinequa error envelope surfaced by `@sinequa/atomic` (`errorMessage`,
e.g. `app not found: '<app>'`) and is read back by the `ErrorComponent` from the `message` query
param. See *[Authentication flows](../authentication-flows.md)*.

### Usage

```ts title="app.config.ts"
export const appConfig: ApplicationConfig = {
  providers: [
    provideAppInitializer(() => bootstrapApp({ createRoutes: true })),
    ...
  ]
}
```

### Alternative Usage Without Routes

```ts title="app.config.ts"
export const appConfig: ApplicationConfig = {
  providers: [
    provideAppInitializer(() => bootstrapApp({ createRoutes: false })),
    ...
  ]
}
```

### Implementation Details

The function performs the following steps:

1. **Injection Context Check**: Asserts it runs within an Angular injection context (captures the `EnvironmentInjector` to re-enter it after `await`s, and resolves `ATOMIC_CLIENT`)
2. **Configuration**: Sets the `createRoutes` flag on the injected client via `client.configure()` — early, so the flag is defined even when sign-in fails
3. **Interface language**: Subscribes to `TranslocoService.langChanges$` and pushes each value into the client with `client.configure({ uiLanguage })`, so every request carries the language the user is reading the interface in. `langChanges$` replays its current value, so the initial language is set too. This takes precedence over a `uiLanguage` passed in the client configuration; the service is resolved optionally, so an application without transloco keeps what it configured
4. **Unauthorized recovery**: Wires `auth.recoverFromUnauthorized` to `signIn()`, so the client re-establishes the session on a `401` and replays the request once. It refuses while a sign-in is already in flight — otherwise the sign-in would wait on itself
5. **Config resolution**: `await client.initializeConfig()` — resolves `authMode` and `backendUrl` from the server pre-login **before** any service/store is constructed (no bootstrap race, no `/undefined/api/v1/...`). On failure (e.g. a bad app name → 500), navigates to `/error` with the reason and resolves `false`
6. **Service injection**: Injects `ApplicationService` **after** config resolution (so its dependent stores capture the resolved `backendUrl`)
7. **Authentication**: Calls `signIn()` to ensure the user is authenticated
8. **Conditional Initialization**: If authenticated, **awaits** `applicationService.initialize(createRoutes)` — resolves only once the stores (app, principal, user settings) and optional routes are ready. On failure, navigates to `/error` with the reason and resolves `false`
9. **Comprehensive Logging**: Provides detailed console logs for each step and outcome
10. **Error Resilience**: All errors are caught; the promise resolves to `false` (navigating to `/error` when there is a reason to surface) instead of rejecting

### Key Features

- **Fail-Safe Design**: The function never rejects, ensuring the application can start even if some initialization steps fail
- **Synchronized Startup**: When used with `provideAppInitializer`, the application only renders once the initialization is fully complete — no race condition with empty stores or missing routes
- **Meaningful Result**: The boolean result lets callers distinguish a fully initialized application from a skipped or failed bootstrap
- **Flexible Route Creation**: Optional route creation based on configuration

### Error Scenarios

- **Pre-login / config resolution failure** (`initializeAppConfig`): navigates to `/error` with the reason (`?message`) and resolves `false` — e.g. a bad app name returns a 500 `app not found: '<app>'`
- **Authentication Failure** (`signIn` throws): logs the error and resolves `false`
- **User Not Authenticated**: logs an info message and resolves `false` (e.g. the user is being redirected to the login page)
- **Application Initialization Failure**: navigates to `/error` with the reason (`?message`) and resolves `false`

### Dependencies

The function depends on:

- `signIn()` utility function for authentication
- `ApplicationService` (injected internally, provided in root) for application initialization
- `setGlobalConfig` from `@sinequa/atomic` to store the `createRoutes` flag
- Console logging for error tracking and debugging

### Best Practices

1. **Use in App Initializer**: This function is designed to be used with Angular's `provideAppInitializer`
2. **Monitor Console Logs**: Pay attention to console output for initialization status
3. **Handle Route Creation**: Choose the appropriate `createRoutes` setting based on your application needs
4. **Error Monitoring**: Consider implementing additional error tracking for production environments
