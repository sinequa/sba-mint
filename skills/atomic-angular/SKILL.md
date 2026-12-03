---
name: atomic-angular
description: Build Sinequa search UIs in Angular 22 with @sinequa/atomic-angular (business layer on top of @sinequa/atomic and @sinequa/galactik). Trigger when the user builds or edits a Sinequa search application in Angular, or mentions @sinequa/atomic-angular, atomic-angular, bootstrapApp, provideAtomicClient, QueryService, AggregationComponent, AuthGuard, AuthPageComponent, ThemeStore, ROUTE_COMPONENTS, document workspaces, or Signal Forms (@angular/forms/signals, formField, FormRoot) in a Sinequa project. Also covers facets and filters, authentication pages, document preview, bookmarks, saved searches, collections, dataviz, toasts, theming and Transloco i18n scopes.
---

# atomic-angular

`@sinequa/atomic-angular` (2.x line, Angular 22) is the Angular **business layer** of Sinequa's front-end stack: sign-in, queries, facets and filters, preview, collections, bookmarks, saved searches, workspaces, dataviz, theming. It sits on two lower layers:

- `@sinequa/atomic`: framework-agnostic client for the Sinequa server (every network call of the lib goes through it).
- `@sinequa/galactik`: pure presentation library (buttons, inputs, dialogs, menus, design tokens). No business logic.

Requires Angular 22+, TypeScript 6+ (strict by default: the signals of optional store fields are `store.text?.()`), Node 22.22+, standalone APIs, Tailwind CSS v4 (+ `@tailwindcss/typography`), Transloco, `markdown-it` (imported by the main entry: the build fails without it). SPA only (SSR is not covered and not verified). The Angular 20 line (1.x) is separate.

## See also (do not duplicate)

- `atomic` skill (`npx skills add sinequa/sba-mint --skill atomic`): `fetchQuery`, the `filter` builder, `AuthMode`, SPFx, HTTP error classes, raw client API.
- `galactik` skill (`npx skills add sinequa/sba-mint --skill galactik`): UI primitives, tokens, dialogs, form controls.

## Architecture rules

- `galactik` never imports `atomic-angular`. Direction: `atomic-angular` -> `galactik`. Details: `references/architecture.md`.
- Use `atomic-angular` for anything search-related, `galactik` for the rest of the UI. Never use `@sinequa/ui` (old atomic-ui, retired).
- If a symbol is not exported by a package (entry-point `.d.ts` in `node_modules`), it does not exist. Never deep-import. Secondary entry points: `/charts`, `/charts/heatmap`, `/document-workspaces`, `/workspace-elements`.

## Minimal bootstrap

```ts
// main.ts: default client configured before bootstrapping (no provideAtomicClient: see Hard rules)
setGlobalConfig({ app: "my-app" });           // backendUrl optional: derived from the browser URL
bootstrapApplication(App, appConfig);

// app.config.ts
providers: [
  provideZonelessChangeDetection(),
  provideRouter(routes, withComponentInputBinding()),
  provideHttpClient(),                        // Transloco loader; interceptors only for @sinequa/agent / own HttpClient code
  provideCallable(),                          // from @sinequa/galactik, for X.call(...) dialogs
  provideToastBridge(),                       // renders the `notification` window event (code: notifications-theming.md)
  provideAtomicNotifications(),
  provideAppInitializer(() => bootstrapApp({ createRoutes: false })),   // true needs ROUTE_COMPONENTS
  provideTransloco({ config: { availableLangs: ["en", "fr", "de"], defaultLang: "en", fallbackLang: "en", reRenderOnLangChange: true }, loader: TranslocoHttpLoader }),
  provideTranslocoMessageformat(),            // ICU messages in the lib's catalogs
  provideAppInitializer(() => { const t = inject(TranslocoService); return firstValueFrom(forkJoin(["", "bookmarks/", "searches/"].map(s => t.load(`${s}${t.getActiveLang()}`)))); }),   // "" = YOUR root catalog: server labels (`filters` display, sort choices) and a few lib keys are root keys, raw until it is loaded (verified); bookmarks/searches: <= 2.6.0 only (setup.md section 7)
]
```

Routes: `login`/`logout` -> `AuthPageComponent`, `error` -> `ErrorComponent`, `search` with `resolve: { queryName: queryNameResolver }`, protected pages `canActivate: [AuthGuard()]`. A failed `bootstrapApp` navigates to `/error?message=...`. `bootstrapApp()` defaults to `createRoutes: true`, which throws "No components registered" (so `/error`) unless `ROUTE_COMPONENTS` is provided. Full order, i18n files, Tailwind, SPFx: `references/setup.md`.

## Where to look

| Need | Use | Reference |
| --- | --- | --- |
| Client, bootstrap, auth, i18n, Tailwind, proxy, SPFx | `setGlobalConfig`, `bootstrapApp`, `AuthGuard()`, `AuthPageComponent` | `setup.md` |
| Second backend on one page | `provideAtomicScope` | `second-backend.md` |
| Run a search, paging, stores, services, deprecated list | `QueryService`, `QueryParamsStore`, `AggregationsStore`, `Result` fields | `services.md` |
| Facets (where `name`/`column` come from), results widgets, preview, bookmarks, dialogs | `<Aggregation>`, `<filters-bar>`, `<preview-content>`, `<bookmark-button>`... | `components.md` |
| Charts, heatmap, workspaces | `/charts`, `/document-workspaces`, `/workspace-elements` | `dataviz-workspaces.md` |
| Toasts (toast bridge code), session expiry, optional `ThemeStore` | `provideAtomicNotifications`, `notify` event | `notifications-theming.md` |
| Forms | Signal Forms only | `signal-forms.md` |
| Tests | `ATOMIC_CLIENT` mock, Vitest | `testing.md` |
| Screens (search page, login, workspace) and recipes | | `examples.md` |
| UI primitives | `@sinequa/galactik` | `galactik.md` (summary) |

## Hard rules

- Call `bootstrapApp()` from `provideAppInitializer`; never inject stores/services eagerly in a factory before it resolves (backendUrl would be undefined).
- Configure with `setGlobalConfig(...)` before bootstrapping; do not provide `provideAtomicClient()` at the root: a provided client keeps a snapshot of the config and breaks `@sinequa/agent`, `@sinequa/assistant`, free `@sinequa/atomic` functions and `authInterceptorFn` (`setup.md`). Do not set `uiLanguage` (bound to Transloco).
- `provideAtomicNotifications()` only emits `notify` events: the app must render them (toast bridge, `notifications-theming.md`).
- Interceptors (`authInterceptorFn`, `bodyInterceptorFn`, `errorInterceptorFn`, `auditInterceptorFn`, `toastInterceptorFn`) serve the `HttpClient` channel only. An app that only uses the lib needs none.
- Forms: Signal Forms (`@angular/forms/signals`) only. No `ngModel`, `FormControl`, `FormBuilder`.
- Style with galactik tokens only (`bg-(--bg-primary-base)`); Tailwind v4 variable syntax is `max-h-(--foo)`.
- Guard protected routes with `AuthGuard()`, never `/login` or `/logout`; the routes `/login` and `/error` must exist.
- The lib never runs the main search nor fills `AggregationsStore`: the search page maps route inputs (`withComponentInputBinding()`: `q t b s f n p`) to `QueryParamsStore.patch(...)`, calls `queryService.search(...)` when the state changes, then `aggregationsStore.update(result.aggregations ?? [])`. Facets/sort/`gotoPage` only write the store and the URL. `setFromUrl` only on fixed versions (> 2.6.0). Recipe: `examples.md`.
- `QueryService.search()` never errors: it sets `$error` (atomic never does); check `queryService.failure()` before concluding "no results".
- Use the replacements of deprecated symbols (`services.md`): `QueryService` not `SearchService`, `PrincipalStore` not `PrincipalService`.

## Common mistakes

- `QueryService.search()` returns an Observable: subscribe (the `result` signal is only set when it runs).
- `provideCallable()` forgotten before `X.call(...)`; `provideTranslocoMessageformat()` forgotten (raw ICU strings on screen); root catalog not preloaded or lacking the keys of `setup.md` section 7 (`column.*`, `sort.*`, `search`, `loadMore`: raw keys, `Missing translation` warnings).
- `provideStartupAggregation()` without a BFF: an extra failed request at every start-up.
- `[formField]` control with `required`/`min`/`max`/`[value]`/`[disabled]` attributes.
- Facets are driven by the app's `filters` custom JSON (whitelist) and `AggregationsStore`: `<filters-bar />` / `<aside-filters />` need no wiring; a wrong name, no JSON entry or an empty store shows nothing. Never `AggregationsStore.update(undefined)`.
- `QueryParamsStore.basket` is `""` by default (use `||`); `LegacyFilter` uses `field`, not `column`.
- `ThemeStore`/`withThemes` are optional and unrelated to galactik tokens and the `dark` class: skip them in a standard app.
- `<bookmark-button>` and `QueryService` (empty-search warning) translate with scopes `bookmarks`/`searches` that no template loads on <= 2.6.0: preload them (initializer above), else raw keys in toasts and tooltips (fixed after 2.6.0). Render `<sort-selector>`/results only once `result().queryName` exists (<= 2.6.0 throws on the initial `{}` result; later it only has nothing to list).
- Containers without a height (workspaces shell, charts) render blank.
- Version notes: on `@sinequa/atomic-angular` <= 2.6.0, `QueryParamsStore.setFromUrl` is unreliable (use route inputs + `patch`) and `[infinity-scroll]` ignores `scroll-options`; both fixed after 2.6.0, as are the raw `bookmarks`/`searches` keys, `<sort-selector>` on the initial `{}` result and `/loading` under `bootstrapApp` (confirmed by running a packed build of the unreleased tree on 2026-10-28; confirm the exact version at release): `services.md`, `examples.md`.
