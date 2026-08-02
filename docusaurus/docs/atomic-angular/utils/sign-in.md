---
title: Authentication
sidebar_class_name: update
---

## signIn()

The `signIn` function checks the authentication status and handles routing based on the global configuration. It supports both credential-based, SSO, and automatic login flows.

### Parameters

This function uses Angular's dependency injection and doesn't require explicit parameters. It injects:

- `Router` - For navigation
- `NavigationService` - To get the URL after navigation

### Configuration Dependencies

The function relies on the following global configuration properties:

| Property          | Type      | Description                                              |
|-------------------|-----------|----------------------------------------------------------|
| `useCredentials`  | `boolean` | Whether to use credential-based authentication           |
| `loginPath`       | `string`  | The path to redirect to for login                        |
| `useSSO`          | `boolean` | Whether the browser handles SSO authentication           |

### Complete Flow Diagram

```mermaid
flowchart TD
    Start([signIn called]) --> Context{Injection context?}
    Context -->|No| Error[Throw error]
    Context -->|Yes| Inject[Inject Router & NavigationService]

    Inject --> Clear[Clear session tokens]
    Clear --> Credentials{useCredentials?}

    Credentials -->|Yes| LoginPage[Navigate to login page\nwith returnUrl parameter]
    Credentials -->|No| SSO{useSSO?}

    SSO -->|Yes| Reload[Reload page\nto trigger SSO login]
    SSO -->|No| AutoLogin[Attempt automatic login]

    LoginPage --> End([Function ends])
    Reload --> End

    AutoLogin --> LoginAPI[Call login API]
    LoginAPI --> Response{Response received?}

    Response -->|Yes| Success[Log success message\nContinue execution]
    Response -->|No| Warning[Log warning]
    Response -->|Error| HandleError[Catch error]

    HandleError --> CheckStatus{Error status?}
    CheckStatus -->|401| Unauthorized[Log unauthorized error\nNavigate to loginPath]
    CheckStatus -->|Other| Rethrow[Re-throw error]

    Success --> End
    Warning --> End
    Unauthorized --> End

    style Start fill:#e1f5fe
    style End fill:#e8f5e8
    style Error fill:#ffebee
    style Warning fill:#fff3e0
    style Unauthorized fill:#ffebee
    style Rethrow fill:#ffebee
```

### Authentication Flow

```mermaid
flowchart TD
    A[signIn function called] --> C{authMode.kind}

    C -->|credentials| P{session still alive?<br/>fetchPrincipal}
    P -->|yes| Keep[Keep the session → authenticated]
    P -->|no| D[Clear session tokens →<br/>navigate to login page with returnUrl]

    C -->|sso| B2[Clear session tokens] --> S{session still alive?<br/>fetchPrincipal}
    S -->|yes| Keep
    S -->|no, first attempt| F[Reload page to trigger the SSO handshake]
    S -->|no, already reloaded| Err[Navigate to /error]

    C -->|oauth / saml / bearer / unknown| B3[Clear session tokens] --> H[Call login]
    H -->|true| I[Authenticated]
    H -->|false| J[Provider redirect in progress,<br/>or show the login form]
    H -->|Error 401| M[Navigate to login]
    H -->|Other error| N[Navigate to /error with the reason]
```

### Error Handling Flow

```mermaid
flowchart TD
    A[Login API Error] --> B[Log error details]
    B --> C{Check error status}
    C -->|status === 401| D[Log unauthorized message]
    D --> E[Navigate to loginPath]
    C -->|Other status| F[Re-throw error for upstream handling]
```

### Usage

```ts title="app.config.ts"
export const appConfig: ApplicationConfig = {
  providers: [
    provideAppInitializer(() => signIn()),
    ...
  ]
}
```

### Implementation Details

The function performs the following steps:

1. **Injection Context Check**: Ensures it's called within an Angular injection context
2. **Service Injection**: Injects required services (Router, NavigationService)
3. **Conditional Authentication**, driven by `globalConfig.authMode`:
   - `credentials`: re-probes the session (`fetchPrincipal`). A live session is kept as-is and reported as authenticated — a 401 is often endpoint-specific, and nothing can be re-established here without the user retyping their password. Only a genuinely lost session is cleared, then the login page is shown with a return URL.
   - `sso`: re-probes the session too; if it is genuinely gone, reloads the page so the browser/proxy can run its handshake (once — a guard prevents a reload loop).
   - `oauth` / `saml` / `bearer` / `unknown`: clears the stored tokens (a stale one would make `login()` short-circuit on it) and delegates to `login()`.
4. **Error Handling**: Handles login failures with appropriate routing

### Error Scenarios

- **401 Unauthorized**: Redirects to login page
- **No Response**: Logs a warning and continues (no redirect)
- **Other Errors**: Re-throws for upstream error handling
