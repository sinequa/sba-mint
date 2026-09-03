import { registerLocaleData } from "@angular/common";
import { provideHttpClient, withInterceptors } from "@angular/common/http";
import localeDe from "@angular/common/locales/de";
import localeFr from "@angular/common/locales/fr";
import { ApplicationConfig, LOCALE_ID, provideAppInitializer, provideZonelessChangeDetection } from "@angular/core";
import { provideRouter, RouteReuseStrategy, withComponentInputBinding, withHashLocation } from "@angular/router";
import { CustomReuseStrategy } from "@core/bootstrap/custom-reuse-strategy";
import { appInterceptors } from "@core/http/http-interceptors";
import { provideAgent } from "@pages/agent";
import { provideAssistant } from "@pages/assistant/assistant.providers";
import { provideToasts } from "@core/providers/toast.providers";
import { provideTranslocoProviders } from "@core/i18n/transloco-providers";
import { getComponentsForDocumentType } from "@core/registry/document-type-registry";
import { providePreviewAssistantSlot } from "@core/registry/preview-assistant-registry";
import {
  AppStore,
  BOOKMARKS_CONFIG,
  BOOKMARKS_OPTIONS,
  bootstrapApp,
  provideAtomicNotifications,
  COLLECTIONS_CONFIG,
  COLLECTIONS_OPTIONS,
  COMPONENTS_FOR_DOCUMENT_TYPE,
  FILTERS_BREAKPOINT,
  HIGHLIGHTS,
  PREVIEW_ASSISTANT_COMPONENT,
  PREVIEW_CONFIG,
  provideKeyboardShortcuts,
  RECENT_SEARCHES_CONFIG,
  RECENT_SEARCHES_OPTIONS,
  ROUTE_COMPONENTS,
  SAVED_SEARCHES_CONFIG,
  SAVED_SEARCHES_OPTIONS,
  SelectionStore
} from "@sinequa/atomic-angular";
import { provideCallable } from "@sinequa/galactik";
import { provideTanStackQuery, QueryClient } from "@tanstack/angular-query-experimental";
import { PREVIEW_HIGHLIGHTS } from "../core/highlight.config";
import { SearchLayoutComponent, SearchAllComponent } from "@pages/search";
import { routes } from "./routes";

registerLocaleData(localeFr);
registerLocaleData(localeDe);

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideRouter(routes, withHashLocation(), withComponentInputBinding()),
    // Two channels reach the backend, and each carries its own authentication.
    //  - `@sinequa/atomic`'s client: adds CSRF, bearer and impersonation headers itself.
    //  - Angular's HttpClient: used by `@sinequa/agent` and `@sinequa/assistant`, which build their
    //    own requests (`api/v1/dev.plugin`, `api/v2/agent/*`) and know nothing of the client.
    // The interceptor chain below serves that second channel. Dropping it answered 401 on every
    // agent call. It lives in its own file: the `spfx` build swaps it for http-interceptors.spfx.ts
    // (fileReplacements in angular.json) to insert the Azure AD interceptor.
    provideHttpClient(withInterceptors(appInterceptors)),

    // NO `provideAtomicClient()` here, deliberately. `ATOMIC_CLIENT` then resolves to the client
    // backing the free functions, whose configuration IS `globalConfig` — by live reference. That
    // matters because `@sinequa/agent` and `@sinequa/assistant` read `globalConfig.backendUrl` /
    // `.app` / `.userOverride*` directly and know nothing of the client: an isolated client keeps a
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

    // Renders every notification of the application as a toast, through `sonner-a11y`. It has to be
    // eager: it is the listener the `notify` helpers of `@sinequa/atomic` dispatch to, including the
    // two providers below, so nothing must be able to fail before it is installed.
    provideToasts(),

    // Surfaces failed backend requests as toasts, for the requests going through the client. It
    // complements `toastInterceptorFn` rather than replacing it: that one covers the HttpClient
    // channel. The two sets of requests are disjoint, so a failure raises one toast, not two.
    provideAtomicNotifications(),

    // Signs the user in and bootstraps the application. `bootstrapApp` injects ApplicationService
    // itself AFTER resolving the auth mode (initializeAppConfig), so:
    //  - detection runs before sign-in (no bootstrap race), and
    //  - `backendUrl` is set before any service/store is constructed (no `/undefined/api/v1/...`).
    // Note: we must NOT eagerly `inject(ApplicationService)` in this factory — that would construct
    // it (and its dependent stores) before detection sets `backendUrl`.
    provideAppInitializer(() => bootstrapApp({ createRoutes: true })),

    /* assistant's providers */
    provideAssistant(),
    /* agent's providers */
    provideAgent(),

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

    // this token is used to configure the component to mount in a PreviewTabs assistant tab
    // ("summary"/"discussion"); returning undefined hides that tab entirely
    {
      provide: PREVIEW_ASSISTANT_COMPONENT,
      useFactory: providePreviewAssistantSlot,
      deps: [AppStore, SelectionStore]
    },

    // those tokens are used to configure the path of the widgets
    // by default, the routerLink is "/xxx", where xxx is the name of the widget
    // if you want to change the path of the widget, you can use the routerLink property
    // showLoadMore is used to show the "Load more" button in the widgets, by default it is set to true, so here we set it to false
    {
      provide: RECENT_SEARCHES_CONFIG,
      useValue: {
        ...RECENT_SEARCHES_OPTIONS,
        routerLink: "/widgets/recent-searches",
        showLoadMore: false
      }
    },
    {
      provide: SAVED_SEARCHES_CONFIG,
      useValue: {
        ...SAVED_SEARCHES_OPTIONS,
        routerLink: "/widgets/saved-searches",
        showLoadMore: false
      }
    },
    {
      provide: BOOKMARKS_CONFIG,
      useValue: {
        ...BOOKMARKS_OPTIONS,
        routerLink: "/widgets/bookmarks",
        showLoadMore: false
      }
    },
    {
      provide: COLLECTIONS_CONFIG,
      useValue: {
        ...COLLECTIONS_OPTIONS,
        routerLink: "/widgets/collections",
        showLoadMore: false
      }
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
