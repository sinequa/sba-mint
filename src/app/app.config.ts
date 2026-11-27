import { registerLocaleData } from "@angular/common";
import { provideHttpClient, withInterceptors } from "@angular/common/http";
import localeDe from "@angular/common/locales/de";
import localeFr from "@angular/common/locales/fr";
import localeJa from "@angular/common/locales/ja";
import { ApplicationConfig, inject, LOCALE_ID, provideAppInitializer, provideZonelessChangeDetection } from "@angular/core";
import { provideRouter, RouteReuseStrategy, withComponentInputBinding, withHashLocation, withPreloading } from "@angular/router";
import { CustomReuseStrategy } from "@core/bootstrap/custom-reuse-strategy";
import { appInterceptors } from "@core/http/http-interceptors";
import { provideServiceUnavailable } from "@core/http/provide-service-unavailable";
import { provideToasts } from "@core/providers/toast.providers";
import { provideTranslocoProviders } from "@core/i18n/transloco-providers";
import { PreloadOnIdleStrategy } from "@core/preload-on-idle";
import { getComponentsForDocumentType } from "@core/registry/document-type-registry";
import {
  bootstrapApp,
  provideAtomicNotifications,
  COMPONENTS_FOR_DOCUMENT_TYPE,
  FILTERS_BREAKPOINT,
  HIGHLIGHTS,
  LicenseCapabilitiesService,
  NOTIFICATION_IGNORED_STATUSES,
  PREVIEW_CONFIG,
  provideKeyboardShortcuts,
  provideSessionExpiry,
  ROUTE_COMPONENTS
} from "@sinequa/atomic-angular";
import { provideCallable, provideInputModality } from "@sinequa/galactik";
import { provideTanStackQuery, QueryClient } from "@tanstack/angular-query-experimental";
import { PREVIEW_HIGHLIGHTS } from "../core/highlight.config";
import { SearchLayoutComponent, SearchAllComponent } from "@pages/search";
import { routes } from "./routes";

registerLocaleData(localeFr);
registerLocaleData(localeDe);
registerLocaleData(localeJa);

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideRouter(routes, withHashLocation(), withComponentInputBinding(), withPreloading(PreloadOnIdleStrategy)),
    // Two channels reach the backend, and each carries its own authentication.
    //  - `@sinequa/atomic`'s client: adds CSRF, bearer and impersonation headers itself.
    //  - Angular's HttpClient: used by `@sinequa/agent`, which builds its
    //    own requests (`api/v2/agent/*`) and knows nothing of the client.
    // The interceptor chain below serves that second channel. Dropping it answered 401 on every
    // agent call. It lives in its own file: the `spfx` build swaps it for http-interceptors.spfx.ts
    // (fileReplacements in angular.json) to insert the Azure AD interceptor.
    provideHttpClient(withInterceptors(appInterceptors)),

    // NO `provideAtomicClient()` here, deliberately. `ATOMIC_CLIENT` then resolves to the client
    // backing the free functions, whose configuration IS `globalConfig` — by live reference. That
    // matters because `@sinequa/agent` reads `globalConfig.backendUrl` /
    // `.app` / `.userOverride*` directly and knows nothing of the client: an isolated client keeps a
    // *snapshot* of the configuration, so `initializeConfig()` would resolve `backendUrl` on the
    // client alone and the agent would build `undefined/api/v2/agent/...`.
    // One configuration object, so the impersonation toggle reaches the agent too, with no mirror
    // to maintain. Configured in main.ts / main.spfx.ts via `setGlobalConfig()`.
    // A route branch serving a SECOND backend still gets its own client through
    // `provideAtomicScope()` — that is the intended split, not this.

    // This provider is used to configure the route reuse strategy of the application.
    // By default, Angular destroys a component when navigating away from its route and re-creates it when navigating back to that route.
    // With this provider, we can tell Angular to keep the component instance in memory and reuse it when navigating back to the route.
    { provide: RouteReuseStrategy, useClass: CustomReuseStrategy },

    // Capture l'injector racine pour les dialogs `createCallable` : permet d'appeler
    // `X.call(props)` de n'importe où sans passer `{ injector }` à chaque fois.
    provideCallable(),

    // Starts the keyboard shortcut engine, which replaces keyux. It has to be eager: the service
    // installs its single keydown listener in its constructor, so without this the shortcuts of the
    // first page would only start working once something else happened to inject it.
    provideKeyboardShortcuts(),
    // Tells how the page is driven (mouse, finger, keyboard): on a touch screen the focus rings and the hints that only a
    // keyboard can use (the keyboard shortcuts entry of the settings, "↑ ↓ to navigate" lines) stay out of sight.
    provideInputModality(),

    // Renders every notification of the application as a toast, through `sonner-a11y`. It has to be
    // eager: it is the listener the `notify` helpers of `@sinequa/atomic` dispatch to, including the
    // two providers below, so nothing must be able to fail before it is installed.
    provideToasts(),

    // Surfaces failed backend requests as toasts, for the requests going through the client. It
    // complements `toastInterceptorFn` rather than replacing it: that one covers the HttpClient
    // channel. The two sets of requests are disjoint, so a failure raises one toast, not two.
    provideAtomicNotifications(),

    // Sends the user to the unavailable page when the backend answers 503, for the same client channel.
    // The HttpClient channel is covered by `serviceUnavailableInterceptorFn` in the interceptor chain.
    provideServiceUnavailable(),
    // A 503 has its own page: no generic toast on top of it (neither from `provideAtomicNotifications` above
    // nor from `toastInterceptorFn`).
    { provide: NOTIFICATION_IGNORED_STATUSES, useValue: [503] },
    // Warns the user shortly before the session expires, and says so when it has. It only raises
    // notifications, which `provideToasts` above renders.
    provideSessionExpiry(),

    // Signs the user in and bootstraps the application. `bootstrapApp` injects ApplicationService
    // itself AFTER resolving the auth mode (initializeAppConfig), so:
    //  - detection runs before sign-in (no bootstrap race), and
    //  - `backendUrl` is set before any service/store is constructed (no `/undefined/api/v1/...`).
    // Note: we must NOT eagerly `inject(ApplicationService)` in this factory — that would construct
    // it (and its dependent stores) before detection sets `backendUrl`.
    //
    // The license capabilities (`GET /api/v2/version`) are read right AFTER it, in the same initializer: initializers
    // run concurrently, and the request needs the `backendUrl` and the sign-in that `bootstrapApp` sets up. The route
    // guard and the sidebar entry of the Agent Builder read the result as already loaded. `load()` never rejects, so
    // a failing request leaves the Agent Builder hidden instead of stopping Mint from starting.
    provideAppInitializer(async () => {
      const license = inject(LicenseCapabilitiesService); // before the first `await`: the injection context ends there
      await bootstrapApp({ createRoutes: true });
      await license.load();
    }),

    // the agent's providers live on the lazy `/chat` route (pages/agent/agent.routes.ts)

    { provide: LOCALE_ID, useValue: "fr-FR" },

    // this token is used to configure the CSS class to use in the preview with the highlights
    // for each highlight, a CSS class will be created with the name of the highlight
    { provide: HIGHLIGHTS, useValue: PREVIEW_HIGHLIGHTS },

    // this token is used to configure the function who returns the component to use for the preview
    // the function should return a DocumentTypeMap object
    {
      provide: COMPONENTS_FOR_DOCUMENT_TYPE,
      useValue: getComponentsForDocumentType
    },

    // this token is used to configure how the extracts will be retrieved
    // if worker is allowed by your Security Policy, the extracts will be retrieved using a web worker
    // if not, comment the line below or set it to false
    { provide: PREVIEW_CONFIG, useValue: { allowWorker: true } },

    // this token is used to configure the component to use for each path,
    // use it, if you want to use a different component for the same path
    {
      provide: ROUTE_COMPONENTS,
      useValue: [
        {
          path: "search",
          component: SearchLayoutComponent,
          isRoot: true
        },
        {
          path: "all",
          component: SearchAllComponent
        }
      ]
    },

    // this token is used to add specific aggregations to the filters bar
    // in the case of the example, we add the Money aggregation when available
    // in the search result
    // { provide: AGGREGATIONS_NAMES, useValue: ['Money', 'Companies', ...AGGREGATIONS_NAMES_PRESET_DEFAULT] },

    // this token is use to configure how many filters are displayed in the filter bar before to be moved to the "More" button
    // in the case of the example, we set the number of filters to 10, so if we have 15 filters, 10 will be displayed in the filter bar and 5 will be moved to the "More" button
    // if the space is not enough, the filters will be moved to the "More" button
    { provide: FILTERS_BREAKPOINT, useValue: 10 },

    provideTanStackQuery(
      new QueryClient({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: false,
            gcTime: 0,
            retry() {
              return false;
            }
          }
        }
      })
    ),
    // this function is used to provide the transloco providers, you can add your own providers in the function provideTranslocoProviders
    provideTranslocoProviders()
  ]
};
