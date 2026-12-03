# Serving a second backend (provideAtomicScope)

Contents: What a scope is - Prerequisites - One wrapper component per backend - Isolation - Start-up per panel - Errors and 401 - Cookies and storage - Pitfalls.

## What a scope is

`provideAtomicScope(config)` returns `Provider[]` (a client from `atomicClientProvider(config)` plus `ATOMIC_SCOPED_PROVIDERS`), so it fits a route's `providers` or a component's `providers`. `ATOMIC_SCOPED_PROVIDERS` has 21 entries (counted in the source): 8 store-like classes (`AppStore`, `PrincipalStore`, `UserSettingsStore`, `ApplicationStore`, `AggregationsStore`, `QueryParamsStore`, `SelectionStore`, `UserSettingsPersistence`) and 13 services (`ApplicationService`, `QueryService`, `AggregationsService`, `PreviewService`, `TextChunkService`, `AuditService`, `JsonMethodPluginService`, `ExportService`, `UserOverrideService`, `LabelService`, `AutocompleteService`, `QueryIntentService`, `UserProfileService`). `ThemeStore` is not scoped (shared on purpose). Inside the subtree, `inject(QueryService)`, `inject(AppStore)`, `injectAtomicClient()` all resolve to the scope's instances.

## Prerequisites

The ROOT injector must provide `provideRouter(...)` and `provideTransloco(...)`, else `NullInjectorError`. Verified in the source (injections inside the scoped providers): `QueryParamsStore` injects `Router` and `ActivatedRoute`; `AppStore` injects `ActivatedRoute`; `QueryService` injects `TranslocoService`; `ApplicationService` injects `Router` and `Title`; `AuditService` injects `Router`. A real two-backend demo hit the same errors. That demo is a pair of twin apps: one with `@sinequa/atomic` alone (two `createAtomicClient`), one with atomic-angular and scopes (observed in a real demo). `ActivatedRoute` resolved from the root is the root route.

## One wrapper component per backend

Angular resolves a component's `providers` by component type, before any input is read. So a scope per backend needs one component class per backend; a single component in an `@for` over backends would share one injector.

```ts
@Component({ selector: "panel-a", providers: [provideAtomicScope({ app: "a", backendUrl: "/a", storagePrefix: "a:" })], imports: [SearchPanel], template: `<search-panel />` })
export class PanelA {}
@Component({ selector: "panel-b", providers: [provideAtomicScope({ app: "b", backendUrl: "/b", storagePrefix: "b:" })], imports: [SearchPanel], template: `<search-panel />` })
export class PanelB {}
```

`backendUrl` can be a relative prefix (`"/a"`) when a proxy fronts both servers (observed in a real app).

## Isolation is per store, not per URL

Both panels share one browser URL. Every `QueryParamsStore` mutation navigates (merge `?q= &f=`) unless you pass `{ syncUrl: false }`: pass it to every `patch`/`addFilter`/`updateFilter`/`removeFilter`/`clearFilters`/`reset` in the scope, and `[syncUrl]="false"` to `<Aggregation>`, `<aggregation-list>`, `<aggregation-date>` and `<applied-filters>` (all have the input; verified), otherwise the panels fight over the same query params. Because a `syncUrl: false` mutation cannot carry `page` through the URL, pass `page` explicitly to `search({ ...store.getQuery(), page })` (`services.md`).

## Start-up per panel

Do not call `bootstrapApp()` twice: `ApplicationService.initialize()` calls `setGeneralApp`, which writes `--logo-*` custom properties on `document.documentElement` (global), and `bootstrapApp` wires a client-level 401 hook plus a Transloco subscription. Start each panel by hand, in the scope's injection context:

`client.initializeConfig()` -> `client.auth.hasSession()` -> `client.auth.login(...)` (credentials) or `login()` -> then either the manual `PrincipalStore.initialize()` -> `AppStore.initialize()`, or `inject(ApplicationService).initializeStores({ syncUrl: false })`. Verified in the source: `initializeStores(options?: { syncUrl?: boolean })` is a public method that reads app config, principal and user settings in parallel, fills `AppStore`, `PrincipalStore` and `UserSettingsStore` of that scope, and resets `QueryParamsStore` with `syncUrl: false` (so it does not navigate); it does not call `setGeneralApp` (no `--logo-*` writes) nor create routes. Not verified at runtime in a second scope. Note it also loads `UserSettingsStore`: `UserSettingsPersistence` then writes settings back to that scope's backend, so prefer the manual two-store start-up when you do not need user settings.

## Errors and 401

`QueryService.search()` never throws (it emits a `Result` with `$error`). To react to an expired session of one backend, listen on its client: `client.auth.on("requestFailed", ({ endpoint, status }) => { if (status === 401) { client.auth.clearSession(); /* show a signed-out state */ } })` (`on` and `clearSession` exist on the client; the listener pattern is the one `provideAtomicNotifications` uses). Register `provideAtomicNotifications()` and `provideSessionExpiry()` again inside the scope if its failures must be notified (they only watch the injector's client).

## Cookies and storage

`storagePrefix` isolates only the Web Storage keys (the CSRF token, flags). The JWT lives in an HttpOnly cookie that the browser sends by host and path: two backends behind one origin share it unless their cookies are disjoint (for example separate proxy path prefixes with cookie path rewriting at the proxy; observed in a real app, not verified here). Without disjoint cookies, signing in to one backend can replace the session of the other. Give the clients distinct `storagePrefix` values anyway.

## Pitfalls

- `provideAtomicClient` alone does not isolate stores and services: they stay bound to the root client.
- `ThemeStore` is shared; the dark class and `--theme-*` variables are global anyway.
- Free `@sinequa/atomic` functions and `@sinequa/agent` read `globalConfig`, not the scope's client.
