# Setup

Contents: 1 Install and versions - 1b App skeleton - 2 Providers (real-app order, client vs global config) - 3 bootstrapApp - 4 Auth routes and modes - 5 HttpClient interceptors - 6 Styles and build - 7 i18n - 8 Dev proxy - 9 SPFx - 10 Second backend (second-backend.md) - 11 Verification status - 12 Small things seen in a demo app.

## 1. Install and versions

```bash
npm install @sinequa/atomic-angular @sinequa/atomic @sinequa/galactik @angular/aria cn vanilla-calendar-pro markdown-it @jsverse/transloco @jsverse/transloco-messageformat
npm install -D @jsverse/transloco-scoped-libs
# optional features only:
npm install chart.js chartjs-chart-matrix @angular/elements
```

Peer dependencies of `@sinequa/atomic-angular` 2.x: `@angular/core ^22.0.0`, `@angular/aria ^22.2.0`, `@sinequa/galactik ^2.0.0`, `@sinequa/atomic >=2.10.0`, `vanilla-calendar-pro ^3.4.0` (a regular peer, not optional: the date facet needs it), optional: `chart.js ^4.4.0`, `chartjs-chart-matrix ^3.0.0` (`/charts`), `markdown-it ^14.1.1` (marked optional in `peerDependenciesMeta`, but the main entry imports it statically: without it the build fails with `Could not resolve "markdown-it"`, so install it in every app), `@angular/elements ^22` (`/workspace-elements`). `@sinequa/galactik` peers: `@angular/core ^22`, `@angular/aria ^22.2`, `cn ^0.2.5`.
Pulled in as dependencies (verified in the package.json: direct `dependencies`, not peers): `@jsverse/transloco ^8.3`, `@ngrx/signals ^22` (its `getState`, `patchState` are NOT re-exported by atomic-angular: import them from `@ngrx/signals`; npm installs it with the lib, with a strict package manager such as pnpm add `@ngrx/signals@^22` yourself), `@ngrx/store`, `@angular-architects/ngrx-toolkit`, `@tanstack/angular-virtual ^6`, `@floating-ui/dom`, `class-variance-authority`, `tus-js-client`, `temporal-polyfill`. Not a dependency, you install it: `@jsverse/transloco-messageformat ^8.4` (the catalogs use ICU `plural`/`select`). The lib also imports `@angular/router`, `@angular/forms` and `@angular/common` (any Angular app has them) and needs `rxjs ~7.8`.
Runtime: Angular 22, TypeScript 6+, Node 22.22+. The lib is signals-based and zoneless-ready (`provideZonelessChangeDetection()` in tests and demo app); it does not require zoneless (not verified without it).

## 1b. App skeleton (Angular 22, from an empty project)

```bash
ng new my-app --style=css --ssr=false --routing && cd my-app      # project name "my-app" below; SSR is not supported by the lib (not verified). `ng new` of Angular 22 creates `public/` (assets) and `app.html`/`app.css` (delete them if you write the root template inline), TypeScript 6 is strict by default, and `--zoneless` is accepted (`provideZonelessChangeDetection()` is then redundant but harmless)
npm install tailwindcss @tailwindcss/postcss @tailwindcss/typography postcss   # tailwindcss is a separate dependency: `@import "tailwindcss"` resolves that package, the PostCSS plugin only runs it; typography is needed by `@plugin` below (build error "Can't resolve '@tailwindcss/typography'" otherwise)
# then the libraries (section 1), and: npm i @ngrx/signals@^22   (if you import getState; see examples.md)
```

Files (all short):

```
my-app/
  .postcssrc.json                 { "plugins": { "@tailwindcss/postcss": {} } }      <- real file at the project root, not in src/
  transloco.config.ts             (section 7)
  src/main.ts   src/styles.css   src/galactik-tokens.css (copied from the galactik skill)
  src/app/app.ts   app.config.ts   app.routes.ts   toast.service.ts / toast-bridge.ts / toaster.ts (notifications-theming.md)
  src/assets/i18n/{en,fr,de}.json                                                   <- your own keys, even {}
```

```ts
// src/main.ts
import { bootstrapApplication } from "@angular/platform-browser";
import { setGlobalConfig } from "@sinequa/atomic";
import { App } from "./app/app";
import { appConfig } from "./app/app.config";

setGlobalConfig({ app: "my-app" });                       // before bootstrapping (section 2)
bootstrapApplication(App, appConfig).catch(err => console.error(err));

// src/app/app.ts
@Component({ selector: "app-root", imports: [RouterOutlet, Toaster], template: `<router-outlet /><app-toaster closeLabel="Close" />` })
export class App {}
```

```jsonc
// angular.json > projects.my-app.architect.build.options   (paths relative to the workspace root)
"styles": ["src/styles.css"],
"assets": [{ "glob": "**/*", "input": "public" }, "src/assets"],   // KEEP the default `public` entry (fonts, favicon: the galactik skill puts the font in `public/fonts`) AND add `src/assets` (Transloco catalogs, served under /assets/i18n/...; verified)
// local `file:` libraries only: "preserveSymlinks": true  (and in tsconfig.json compilerOptions)
```

`styles.css` lives in `src/` (listed in `styles` above): the `@source "../node_modules/..."` lines of section 6 are relative to that file; if you put it at the project root they become `./node_modules/...`.

## 2. Providers

Order used by a real production app (observed in a real app, apart from the lines marked optional):

```ts
// main.ts: configure the default client BEFORE bootstrapping, and do NOT call provideAtomicClient (see below)
setGlobalConfig({ app: "my-app" /* backendUrl optional: derived from the browser URL */ });
bootstrapApplication(App, appConfig);

// app.config.ts
providers: [
  provideZonelessChangeDetection(),
  provideRouter(routes, withComponentInputBinding() /*, withHashLocation() if you route by hash */),
  provideHttpClient(),                         // Transloco HTTP loader; add withInterceptors([...]) only for @sinequa/agent / own HttpClient code
  provideCallable(),                           // @sinequa/galactik: needed by every X.call(...) dialog
  provideKeyboardShortcuts(),                  // optional: starts the shortcut engine eagerly
  provideToastBridge(),                        // renders the `notification` window event: code in notifications-theming.md (environment initializer, runs before app initializers; mount <app-toaster /> in the root template)
  provideAtomicNotifications(),
  provideSessionExpiry(),                      // optional
  provideAppInitializer(() => bootstrapApp({ createRoutes: true })),   // needs ROUTE_COMPONENTS, else createRoutes: false
  { provide: LOCALE_ID, useValue: "en" },      // fixed locale for Angular DatePipe: NOT the interface language
  { provide: ROUTE_COMPONENTS, useValue: [...] },                       // see section 3
  { provide: HIGHLIGHTS, useValue: [...] },                             // preview highlight categories (optional)
  { provide: PREVIEW_CONFIG, useValue: { allowWorker: false } },        // optional
  { provide: FILTERS_BREAKPOINT, useValue: 5 },                         // optional: filters shown in the bar before "More"
  provideTransloco({ config: { availableLangs: ["en", "fr", "de"], defaultLang: "en", fallbackLang: "en", reRenderOnLangChange: true }, loader: TranslocoHttpLoader }),
  provideTranslocoMessageformat(),             // ICU messages of the lib's catalogs
  provideAppInitializer(() => preloadScopes(inject(TranslocoService))),   // see section 7: scopes no template loads
]
```

Not used by that app, optional: `provideStartupAggregation()` (BFF only), `provideDocumentLang()` (it sets `document.documentElement.lang` from an `effect` instead; the provider keeps `<html lang>` on the Transloco language, not for embedded apps), `ThemeStore` (see notifications-theming.md). Do not set `uiLanguage` in the config: `bootstrapApp` binds the client `uiLanguage` to Transloco (precedence over a configured value). A fixed `LOCALE_ID` is independent of the interface language (the `translocoDate` pipe follows Transloco).

**Client vs global config.** Prefer `setGlobalConfig(...)` before `bootstrapApplication` and no `provideAtomicClient`. Without `provideAtomicClient`, `ATOMIC_CLIENT` is the default client backing `@sinequa/atomic`'s free functions, configured by `globalConfig`. A client provided at the root keeps a snapshot of its configuration, so `@sinequa/agent`, `@sinequa/assistant`, free functions (`fetchQuery`, `login`) and `authInterceptorFn` (all read `globalConfig`) then run against an unresolved backend (requests to `undefined/api/v2/agent/...`, no impersonation headers), silently. `provideAtomicClient(config | () => config)` is fine for an app that uses none of them (config as a function when only known at start-up); then use `injectAtomicClient()` and never mix with free functions. For a second backend: `provideAtomicScope` (section 10, `second-backend.md`). `loginPath` and `createRoutes` are `@sinequa/atomic` config keys tagged deprecated there, but atomic-angular still reads them (`AuthGuard`, the signed-out view and the navigation service read `loginPath`, default `/login`; sign-in, change-password and user-override read `client.config.createRoutes`, written by `bootstrapApp({ createRoutes })`): they are not inert here.

## 3. bootstrapApp

`bootstrapApp({ createRoutes = true })` must run in an injection context (`provideAppInitializer`). Order: it keeps the client `uiLanguage` on `TranslocoService.langChanges$` (precedence over a configured value), wires `recoverFromUnauthorized` to `signIn()` (refuses `api/v1/audit.notify` and while a sign-in is in flight), `initializeConfig()` (resolves backendUrl and auth mode; a failure navigates to `/error?message=...`), `signIn()`, then `ApplicationService.initialize()`: reads app config, principal and user settings in parallel and fills `AppStore`, `PrincipalStore` (then resets `QueryParamsStore`), `UserSettingsStore`. A failed initialize navigates to `/error`. The promise never rejects: `true` when initialized, `false` when not authenticated or on error.

**`createRoutes`**: with `true`, `initialize()` throws `No components registered` (so the app lands on `/error`) unless `ROUTE_COMPONENTS` is provided. Dynamic routes are only created when the default query has `tabSearch.isActive` with tabs. Use `createRoutes: false` unless you register:

```ts
{ provide: ROUTE_COMPONENTS, useValue: [
  { path: "search", component: SearchLayout, isRoot: true },  // layout wrapping the "search" route
  { path: "all", component: AllResults },                      // one per tab of the query
] }
```

Tabs (and `<navbar-tabs>`) read child routes of `search` with `data: { display, wsQueryTab, icon, queryName }`.

Optional start-up shortcuts: `provideStartupAggregation(endpoint = "bff/bootstrap")` replaces the 3 reads (`api/v1/app`, `api/v1/principal`, `api/v1/user-settings`) with one request, ONLY behind a BFF that answers `StartupData = { app, principal, userSettings }`, each part `{ ok: true, value } | { ok: false, status? }` (missing parts are read normally; failure falls back to the 3 reads). Without a BFF it costs a failed request per start-up. Custom source: `{ provide: STARTUP_DATA_SOURCE, useValue: () => Promise<StartupData> }`. `withBootstrapApp(inject(ApplicationService))` is deprecated: it eagerly constructs the service before backendUrl is set.

## 4. Auth routes and modes

```ts
export const routes: Routes = [
  { path: "login", component: AuthPageComponent },   // not SignInComponent: AuthPage switches views
  { path: "logout", component: AuthPageComponent },
  { path: "auth/:mode", component: AuthPageComponent },   // optional (real app): binds the `mode` input with withComponentInputBinding()
  { path: "error", component: ErrorComponent },      // shows the `message` query param; bootstrapApp failures land here
  { path: "search", component: SearchComponent, canActivate: [AuthGuard()], resolve: { queryName: queryNameResolver } },
  // other pages: canActivate: [AuthGuard()]
  { path: "", redirectTo: "search", pathMatch: "full" },
];
```

`AuthPageComponent` (`<auth-page>`, optional `mode` input) picks sign-in / change-password / forgot-password / signed-out from the route and the `mode` query param (`changepassword`, `forgotpassword`); `/logout` shows the signed-out view. Without both `/login` and `/error` routes the guard redirect loops. `AuthGuard()` lets `/login` and `/logout` through, passes SSO mode when unauthenticated, loads `PrincipalStore` if needed, redirects to `/login?mode=changepassword` in credentials mode when the password expired and the partition is editable, otherwise redirects to `client.config.loginPath` (default `/login`) with `returnUrl`. Verified in a build: an in-app navigation to a guarded route while signed out gives `/login?returnUrl=/search?q=beta` (unencoded); a COLD start on a deep link while signed out gives `/login?returnUrl=/` (the sign-in started by `bootstrapApp` redirects before the first navigation, so the deep link is lost: keep it yourself if you need it). With a credentials login (no provider, no session) the form signs in, then the app reloads its data and lands on the app root.

**Dev proxy that injects the identity (verified live, read-only, against a Sinequa demo backend through a local dev proxy adding the Bearer server-side, 2026-10-28).** The browser then has no session cookie, so the default auth mode (`unknown`, server pre-login declaring an auto OAuth provider) sends the page to the identity provider: `setGlobalConfig({ app, authMode: AuthMode.sso() })` (`AuthMode` from `@sinequa/atomic`) makes the app boot completely (`app`, `principal`, `usersettings`, then `query`: all 200, `AuthGuard` lets `/search` through, no `/error`). `AuthMode.bearer("dummy")` does NOT work there: the client sends its own `Authorization` header, the proxy does not replace it, the server answers 401 (`The server refused the configured bearer token`, then `/error`). The proxy's token is short-lived: once it lapses the server answers 302 to the login and the app lands on `/error` ("SSO re-authentication reload did not restore the session"). This is a dev setup, not a production one.

Auth mode comes from `@sinequa/atomic` (`AuthMode.credentials() | sso() | oauth(provider) | saml(provider) | bearer(token) | unknown()`; set it in the client config, default resolved from the server pre-login; see the `atomic` skill). What `signIn()` does: credentials -> navigates to the login page; sso -> `location.reload()` so the proxy/browser performs the handshake; oauth/saml -> redirect to the provider; bearer -> no session lookup, token on every request; unknown -> probes server auto-authentication then falls back to credentials. Embedding the form elsewhere: `<signIn>` (`SignInComponent`), `<change-password>`, `<forgot-password>`, `<signed-out>` (do not nest `<signIn>` in another `<form>`).

## 5. HttpClient interceptors (rarely needed)

The lib's stores and services no longer use `HttpClient`: the atomic client already handles CSRF/bearer headers, `ui-language`, audit metadata and 401 recovery for its own requests. The interceptors only cover requests made with Angular `HttpClient` (typically `@sinequa/agent`, `@sinequa/assistant`, or your own code), via `provideHttpClient(withInterceptors([...]))`: `authInterceptorFn` (CSRF token, bearer, impersonation headers, `withCredentials`), `bodyInterceptorFn` (`ui-language` in POST bodies), `errorInterceptorFn` (401 -> `signIn()` then one retry; 403 never retried), `auditInterceptorFn` (audit metadata when the URL contains `api/v1`), `toastInterceptorFn` (see notifications-theming.md). Registering them alongside the client's own handling is correct (disjoint request sets). Docs call the five "deprecated" (to be removed in a future major); they stay functional. `authInterceptorFn` reads the default client only.

## 6. Styles and build

Install `tailwindcss ^4`, `@tailwindcss/postcss ^4`, `postcss ^8` (dev). `.postcssrc.json` at the project root (confirmed in a real app and in the lib's demo):

```json
{ "plugins": { "@tailwindcss/postcss": {} } }
```

```css
/* src/styles.css (listed in angular.json "styles") */
@layer theme, base, components, utilities;               /* first; a real app also declares extra layers (vendor, agent) between base and components for third-party CSS */
@import "tailwindcss";
@import "./galactik-tokens.css";                         /* take assets/galactik-tokens.css (+ the dark file) from the `galactik` skill */
@import "@sinequa/atomic-angular/styles/calendar.css";   /* date facet custom range (vanilla-calendar-pro) */
/* ...your brand overrides last... */
@plugin "@tailwindcss/typography";                       /* the preview's markdown view uses `prose` classes */
@source "../node_modules/@sinequa/galactik";             /* confirmed in a real app: Tailwind does not scan node_modules by itself */
@source "../node_modules/@sinequa/atomic-angular";
@custom-variant dark (&:where(.dark, .dark *));          /* dark mode = `dark` class on <html>, set by the app */
```

Production build (verified): `ng new` (Angular 22) writes the CLI default budgets in `angular.json` (`initial` 500 kB warning / 1 MB error, `anyComponentStyle` 4 kB / 8 kB). An app with galactik + atomic-angular weighs about 1.6 to 1.7 MB raw initial in production (about 360 kB transferred), so the default `ng build` fails: raise the `initial` budget to `maximumWarning: "2MB"`, `maximumError: "3MB"` (same advice in the galactik skill). Verified: the `@source` lines make the difference between a 301 kB and a 56 kB stylesheet (the lib's utilities such as `inline-flex`, `sr-only`, `truncate` are missing without them), and `@plugin "@tailwindcss/typography"` needs the package installed.

Libraries installed with `file:` (local development): set `"preserveSymlinks": true` in the `angular.json` build options and in `tsconfig.json` `compilerOptions`, otherwise two copies of Angular get loaded (NG0203 "inject() must be called from an injection context"; observed in a real app). Also observed: `"allowedCommonJsDependencies": ["@messageformat/core"]` in the build options to silence the CommonJS warning of `provideTranslocoMessageformat`. `dark` class handling and the start-up flash: `notifications-theming.md`. Ready-made styles for workspace custom elements outside Angular: `@sinequa/atomic-angular/workspace-elements/styles/lexiq-workspaces.css`. No FontAwesome stylesheet is required (`<fa-icon>` maps FA class strings to galactik SVG icons; unmapped ones render an invisible `<i>`).

## 7. i18n (Transloco): one consistent setup

Every feature has a Transloco scope declared in the `i18n` field of `@sinequa/atomic-angular`'s package.json (25 scopes: `searches`, `bookmarks`, `collections`, `alerts`, `did-you-mean`, `export`, `labels`, `feedback`, `sort-selector`, `dialogs`, `login`, `filters`, `drawers`, `user-profile`, `settings`, `multi-selection-toolbar`, `no-result`, `sponsored-results`, `sources`, `sheet-navbar`, `list-panel`, `navbar-tabs`, `preview`, `document-workspaces`, `session-expiry`), translated in en, fr, de (only `document-workspaces` also ships `ja`). Components load their scope with `provideTranslocoScope`. Verified in the CLI code and on the installed package: `transloco-scoped-libs` reads that `i18n` field (resolving `node_modules/<src>/package.json` when `<src>` is not a local folder) and copies each scope to `<dist>/<scope>/<lang>.json`. The four places below must agree:

```ts
// transloco.config.ts   (dev dependency @jsverse/transloco-scoped-libs ^8.4)
import { TranslocoGlobalConfig } from "@jsverse/transloco-utils";
const config: TranslocoGlobalConfig = {
  rootTranslationsPath: "src/assets/i18n/",
  langs: ["en", "fr", "de"],
  keysManager: {},
  scopedLibs: [{ src: "@sinequa/atomic-angular", dist: ["src/assets/i18n"] }],
};
export default config;
```

```json
// package.json scripts (run at install so the files exist before the first build)
"t:extract": "transloco-scoped-libs --skip-gitignore",
"postinstall": "npm run t:extract"
```

`--skip-gitignore` stops the CLI from appending every copied file to `.gitignore` (a real app keeps an allow-list `.gitignore` and handles `src/assets/i18n/<scope>/` itself). Add your own `src/assets/i18n/{en,fr,de}.json` (even `{}`).

```json
// angular.json > projects.<app>.architect.build.options
"assets": ["src/assets"]          // served under /assets, so the files are at /assets/i18n/...
```

```ts
@Injectable({ providedIn: "root" })
export class TranslocoHttpLoader implements TranslocoLoader {
  private http = inject(HttpClient);
  getTranslation(langPath: string, data?: TranslocoLoaderData) {       // Transloco passes the scope in `data.scope` (verified in its typings)
    const lang = langPath.split("/").pop();                             // langPath may be "<scope>/<lang>"
    const url = data?.scope ? `assets/i18n/${data.scope}/${lang}.json` : `assets/i18n/${lang}.json`;
    return this.http.get<Translation>(url).pipe(catchError(() => of({})));   // a 404 silently shows raw keys
  }
}
```

If you serve `src/assets` at the web root instead (an asset entry without output prefix, as the lib's demo app does), drop `assets/` in the URLs. `provideTranslocoMessageformat()` is mandatory (ICU `plural`/`select` in `filters`, `login`, `searches`, `multi-selection-toolbar`, `document-workspaces`; verified: without it `searches.filterCount` stays `{count} {count, plural, ...}`, with it `3 filters`).

**Scopes that no template loads.** A scope is loaded by a component that provides it AND uses a Transloco pipe/directive. Some code calls `TranslocoService.translate("<scope>.<key>")` without that: `<bookmark-button>` (tooltip and toasts, `bookmarks`; its own `provideTranslocoScope` named a scope `bookmark` that does not exist) and `QueryService` (empty-search warning, `searches`). Verified on `@sinequa/atomic-angular` <= 2.6.0: both show raw keys (`bookmarks.bookmarkDocument`, `searches.emptySearch`) until the scope is loaded elsewhere. Both are fixed after 2.6.0 (confirmed by running a packed build of the unreleased tree on 2026-10-28; confirm the exact version at release): the button provides `bookmarks` and loads it through the `transloco` pipe, the service loads `searches` before translating. Keep the preload below for <= 2.6.0 (harmless after), once at start-up (the tooltip was computed once, so it had to be loaded before the first render):

```ts
// "" = the ROOT catalog (assets/i18n/<lang>.json), then the two library scopes
export const preloadScopes = (t: TranslocoService) =>
  firstValueFrom(forkJoin(["", "bookmarks/", "searches/"].map(scope => t.load(`${scope}${t.getActiveLang()}`))));   // active language only
// providers: provideAppInitializer(() => preloadScopes(inject(TranslocoService))),   // after provideTransloco(...)
```

**Preload the root catalog too (all versions).** Verified in a browser, before/after on the same page: with only the two scopes preloaded, the facet titles (`display` of the `filters` JSON, e.g. `column.docformat`), the sort choices (`sort.relevance`) and the facet search placeholder (`search`) render as raw keys with `Missing translation` warnings even though your `fr.json` defines them: Transloco requests the root file last and the library's pipes do not refresh when it arrives. With `""` in the preload list they render translated at first paint. Set `defaultLang` to your language (`"fr"` for a French app; the examples show `"en"`).

**Root keys the library asks for without a scope** (read from the published templates; verified in a browser for `search` and `loadMore`): `search` (placeholder of the facet search box) and `loadMore` (button under a facet list), `clear`, `cancel`, `confirm`, `delete` (dialogs, advanced search), `extracts`, `labels` (advanced search), `previousPage`, `nextPage` (deprecated pager), `INVALID_FILTER_NAME` (filter button), `column.<name>` (preview highlight categories, `column.matchlocations`), plus whatever your server configuration uses as `display` (`filters` JSON, `sortingChoices`: `column.<column>`, `sort.<name>` in the app that was tested). Minimal French root catalog covering a facets + sort page:

```json
{
  "search": "Rechercher",
  "loadMore": "Afficher plus",
  "column": { "docformat": "Format", "treepath": "Source", "authors": "Auteurs" },
  "sort": { "relevance": "Pertinence", "date": "Date", "title": "Titre" }
}
```

Add one `column.<column>` entry per facet and one `sort.<name>` per sort choice of YOUR server config (read them from `AppStore`, `components.md`). Keys not found log `Missing translation` and show raw; `catchError(of({}))` in the loader hides a missing FILE, not a missing KEY.

Other services translate `login`, `feedback`, `settings`, `collections`, `alerts`, `dialogs` keys the same way (not exercised): preload those you use without their component. Facet and sort labels coming from the server (`display` of the `filters` JSON, `sortingChoices[].display`) may be i18n keys of YOUR root catalog (`src/assets/i18n/<lang>.json`); undefined ones show raw (and log `Missing translation` in dev). `bootstrapApp` follows `TranslocoService.langChanges$` for `uiLanguage`; the interface languages offered by the settings panel are en, fr, de. With `catchError(of({}))` a missing scope file is invisible: if labels show as raw keys, check the copied files and the URL first (only `session-expiry` has built-in English fallbacks).

## 8. Dev proxy

Not duplicated here: the `atomic` skill (`node-and-proxy.md`, "dev proxy") has the practice. Omit `backendUrl` so URLs stay relative, proxy `/api`, `/xdownload`, `/auth/redirect`, `/saml/redirect` and whatever else your deployment reaches, but NOT `/assets` when the app has its own assets: the Transloco catalogs are served under `/assets/i18n` by the dev server, and proxying `/assets` to the backend breaks them (proxy `/assets` only if the app has none), and serve the dev server over HTTPS (the session cookie is `Secure`). In Angular: `angular.json` > `serve.options` `{ "proxyConfig": "proxy.conf.json", "ssl": true }` (verified: `ssl: true` serves `https://localhost:<port>` with a generated certificate; a `.cjs` proxy file also works), a `proxy.conf.json` whose keys are that list (`target`, `changeOrigin`, `secure`). A `backendUrl` that is a relative prefix (for example `"/a"`) is how two backends sit behind one proxy.

## 9. SPFx

The `atomic` skill (`spfx.md`) covers the transport. With atomic-angular, the real-app shape is the global form from `@sinequa/atomic/spfx`: `initializeAadHttpClient(await ctx.aadHttpClientFactory.getClient(url))` plus `setGlobalConfig({ backendUrl, app })` before bootstrapping (import only from `/spfx`). If `HttpClient` is also used (agent, own code), add an AAD interceptor after `authInterceptorFn` in `withInterceptors([...])`. Observed in a real app, not verified here.

## 10. Second backend

`provideAtomicScope(config)` (returns `Provider[]`: usable in route or component `providers`) re-creates a client plus 21 providers (`ATOMIC_SCOPED_PROVIDERS`, counted in the source: 8 store-like (`AppStore`, `PrincipalStore`, `UserSettingsStore`, `ApplicationStore`, `AggregationsStore`, `QueryParamsStore`, `SelectionStore`, `UserSettingsPersistence`) and 13 services); `ThemeStore` stays shared. Full recipe and pitfalls: `second-backend.md`.

## 11. Verification status

Verified on 2026-10-28 in a real build (Angular 22.2, `ng build` and `ng serve --ssl`, headless Edge) of the app skeleton above, installed from the published packages, against a local fake Sinequa server (shapes taken from the typings and recorded response shapes; NOT verified against a real server): `@source` effect, `.postcssrc.json`, `"assets": ["src/assets"]` plus the loader URLs, `transloco-scoped-libs` postinstall, ICU with and without `provideTranslocoMessageformat`, `bootstrapApp({ createRoutes: false })`, a failed `bootstrapApp` landing on `/error?message=...`, the toast bridge (including a toast buffered before the toaster mounted), the status table of `notifications-theming.md`, AuthGuard and `/login` (credentials form), `provideCallable` (`Settings.call`), the CommonJS allow-list.

Verified live (read-only, Sinequa demo backend through the dev proxy above, 2026-10-28): the boot flow of the previous paragraph; the SDK-header casing, `aggregations` on every page, `aggregate` ignoring `page`, the status codes and the real `filters`/sort shapes (`services.md`, `components.md`); the search page of `examples.md` against real data (deep link `?p=3` fires one query for page 3; a facet click from page 3 fires exactly ONE query, page 1, and drops `p`; infinite scroll appends pages with the facets kept, `rowCount` constant, last page shorter); `<preview-content>` (`POST preview` 200 then an iframe; selecting writes only `id` to the URL and fires no `query`); an error toast on a server 500 and none on a network error. A JWT obtained with `POST api/v1/security.webtoken` (`tokenInCookie: false`) lived 300 seconds (`exp - iat`), which is why a dev-proxy token lapses within minutes. Not exercised live: any write (bookmarks, user settings), 400/403/404 toasts, date-facet clicks on real aggregations.

Still not verified:
- `preserveSymlinks` (needs a `file:` install), SPFx, SSR/hydration (the lib uses `window`, `location`, storage, `postMessage`), behaviour without zoneless (no `zone.js` in a new Angular 22 app).
- OAuth/SAML/credentials sign-in against a real server (only the SSO-behind-a-proxy case was run live), and the real `filters` JSON of YOUR app.

## 12. Small things seen in a demo app

- With Playwright an open galactik `<dialog>` is reported "hidden" (the host has no size): target `[role=dialog]` (verified: `dialog[open]` matches but `isVisible()` is false, `[role=dialog]` is visible).
- `<ToggleGroup [value]="[mode()]" (valueChange)="...">` (theme switch): clicking the active item emits an empty array; ignore empty emissions.
- Results `@for`: `track $index` if the server may return duplicated `id`s; result titles as `<h2>` under an `sr-only` `<h1>` (axe `heading-order`).
- Library noise, not your app's fault: at start-up two `@ngrx/signals` warnings (`patchState was called with an unknown state slice 'methodresult'` / `'isUser'`); axe `nested-interactive` (the select-all checkbox sits inside the `<summary>` of an aggregation panel) and `region` (`<sidebar>` outside a landmark).
