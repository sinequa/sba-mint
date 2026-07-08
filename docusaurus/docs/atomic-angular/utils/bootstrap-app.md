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
    Start([bootstrapApp called]) --> Inject[Inject ApplicationService]
    Inject --> Config[Set createRoutes flag in global config]
    Config --> Auth[Call signIn function]
    Auth -->|Authenticated| AuthSuccess[User authenticated]
    Auth -->|Not authenticated| AuthSkip[Skip application initialization]
    Auth -->|Error| AuthError[Log sign-in error]

    AuthSuccess --> Init[Await applicationService.initialize with createRoutes]

    Init -->|Success| InitSuccess[Log: Application initialized successfully]
    Init -->|Error| InitError[Log: Error initializing application]

    AuthSkip --> False[Resolves false]
    AuthError --> False
    InitError --> False
    InitSuccess --> True[Resolves true]

    style Start fill:#e1f5fe
    style True fill:#e8f5e8
    style False fill:#fff3e0
    style AuthError fill:#ffebee
    style InitError fill:#ffebee
```

### Bootstrap Flow

```mermaid
flowchart TD
    A[bootstrapApp function called] --> B[Inject ApplicationService + set createRoutes in global config]
    B --> C[Call signIn function]
    C -->|Authentication success| D[Await applicationService.initialize createRoutes]
    C -->|Not authenticated| E[Log info and skip initialization]
    C -->|Authentication error| F[Log error]

    D -->|Success| G[Resolve true]
    D -->|Error| H[Log error message]

    E --> I[Resolve false]
    F --> I
    H --> I
```

### Error Handling Flow

```mermaid
flowchart TD
    A[Error in signIn] --> B[Log error to console]
    B --> C[Promise resolves false]

    D[Error in applicationService.initialize] --> E[Log error to console]
    E --> F[Promise resolves false]

    style A fill:#ffebee
    style D fill:#ffebee
    style C fill:#fff3e0
    style F fill:#fff3e0
```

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

1. **Injection Context Check**: Asserts it runs within an Angular injection context, then injects `ApplicationService`
2. **Global Configuration**: Sets the `createRoutes` flag in the global config via `setGlobalConfig` — early, so the flag is defined even when sign-in fails
3. **Authentication Check**: Calls the `signIn()` function to ensure the user is authenticated
4. **Conditional Initialization**: If the user is authenticated, **awaits** `applicationService.initialize(createRoutes)` — the returned promise only resolves once the stores (app, principal, user settings) and optional routes are ready
5. **Comprehensive Logging**: Provides detailed console logs for each step and outcome
6. **Error Resilience**: All errors are caught and logged; the promise resolves to `false` instead of rejecting

### Key Features

- **Fail-Safe Design**: The function never rejects, ensuring the application can start even if some initialization steps fail
- **Synchronized Startup**: When used with `provideAppInitializer`, the application only renders once the initialization is fully complete — no race condition with empty stores or missing routes
- **Meaningful Result**: The boolean result lets callers distinguish a fully initialized application from a skipped or failed bootstrap
- **Flexible Route Creation**: Optional route creation based on configuration

### Error Scenarios

- **Authentication Failure**: Logs the error and resolves `false`
- **User Not Authenticated**: Logs an info message and resolves `false` (e.g. the user is being redirected to the login page)
- **Application Initialization Failure**: Logs the error and resolves `false`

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
