---
title: provideAtomicScope
sidebar_class_name: update
---

## Serving two Sinequa backends from one application

`provideAtomicClient()` alone is enough at the application root, where the root singletons already resolve to the right client. A **route or component subtree that targets another backend** needs more: its own client *and* its own copy of everything that holds per-backend state.

`provideAtomicScope(config)` does both.

```ts
import { provideAtomicScope } from "@sinequa/atomic-angular";

export const routes: Routes = [
  // The application root — first backend.
  { path: "research", loadComponent: () => import("./research/page") },

  // A branch served by a second backend, fully isolated.
  {
    path: "support",
    providers: [
      provideAtomicScope({
        app: "support",
        backendUrl: "https://support.example.com",
        storagePrefix: "support:"
      })
    ],
    loadComponent: () => import("./support/page")
  }
];
```

Inside that branch, `inject(AppStore)`, `inject(QueryService)`, `injectAtomicClient()` — everything resolves to the scope's own instances, talking to the second backend with its own session. Outside it, nothing changes.

:::caution Give the two clients distinct storage prefixes
Without `storagePrefix`, both clients read and write the same session keys and overwrite each other's token. Set it as soon as two clients target different backends.
:::

## Why a whole list, and not just the client

`ATOMIC_SCOPED_PROVIDERS` re-creates seven stores and thirteen services:

| | |
|---|---|
| Stores | `AppStore`, `PrincipalStore`, `UserSettingsStore`, `ApplicationStore`, `AggregationsStore`, `QueryParamsStore`, `SelectionStore` |
| Services | `ApplicationService`, `QueryService`, `AggregationsService`, `PreviewService`, `TextChunkService`, `AuditService`, `JsonMethodPluginService`, `ExportService`, `UserOverrideService`, `LabelService`, `AutocompleteService`, `QueryIntentService`, `UserProfileService` |

They are all `providedIn: "root"`. A store left at the root keeps the **root** client, so it would read and write the *first* backend from inside the second backend's subtree — silently, since every request still succeeds. Listing the whole chain is what makes the scope self-contained.

`ThemeStore` is deliberately absent: the theme is a user-interface preference, not backend state, and both scopes should keep sharing it.

If you need to compose the list yourself, `ATOMIC_SCOPED_PROVIDERS` is exported:

```ts
providers: [provideAtomicClient(config), ...ATOMIC_SCOPED_PROVIDERS, MyOwnScopedService]
```

## What still escapes a scope

Anything calling a **free function** (`fetchQuery()`, `login()`, `globalConfig.…`) runs on the default client, whatever subtree it sits in. Inside a scope, that means querying the *first* backend. Audit your own components for those calls before relying on a second backend — the library's own code no longer contains any.

## Displaying both backends side by side

Two backends on the same screen is a component-tree question, not a routing one: `provideAtomicScope()` also works in a component's `providers`, so a panel can own its backend while the page around it keeps the first.

```ts
@Component({
  selector: "support-panel",
  providers: [provideAtomicScope({ app: "support", backendUrl: "…", storagePrefix: "support:" })],
  template: `<results />`
})
export class SupportPanelComponent {}
```

Each panel then runs its own search, with its own stores, against its own backend.

Two instances of the *same* component cannot be configured differently, though: Angular resolves `providers` per component **type**, and before any `input()` exists. Write one thin wrapper per backend, each with its own literal, both delegating to a shared presentational component.

```ts
@Component({ selector: "panel-a", providers: [provideAtomicScope(SCOPE_A)], template: `<backend-panel />` })
export class PanelA {}

@Component({ selector: "panel-b", providers: [provideAtomicScope(SCOPE_B)], template: `<backend-panel />` })
export class PanelB {}
```

:::note Why `Provider[]` and not `EnvironmentProviders`
`provideAtomicScope()` returns a plain `Provider[]`. A component's `providers` is typed `Provider[]` and rejects `EnvironmentProviders`, so the form above would not compile otherwise — and nothing in the scope needs an environment injector. `Route.providers`, `ApplicationConfig.providers` and `createEnvironmentInjector` all accept `Array<Provider | EnvironmentProviders>` and flatten nested arrays, so the routing form works unchanged.
:::

## API

| Symbol | Description |
|---|---|
| `provideAtomicScope(config \| () => config)` | An isolated client **and** the library's stores and services alongside it, as a `Provider[]` |
| `ATOMIC_SCOPED_PROVIDERS` | The provider list, for applications composing their own |
| `atomicClientProvider(config \| () => config)` | The client alone, as an ordinary `Provider` — the piece `provideAtomicScope` puts in front of the list |

See also [provideAtomicClient](./atomic-client.md).
