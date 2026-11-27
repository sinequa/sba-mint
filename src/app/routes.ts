import { inject } from "@angular/core";
import { Data, Route, Router } from "@angular/router";
import { ServiceUnavailableService, UNAVAILABLE_PATH } from "@core/http/service-unavailable";

import { AuthGuard, AuthPageComponent, ErrorComponent, queryNameResolver } from "@sinequa/atomic-angular";
import { HomeComponent } from "@pages/home";
import { SearchLayoutComponent, SearchAllComponent } from "@pages/search";
import {
  AgentBuilderGuard,
  type AppModeService,
  ChatModeGuard,
  HomeModeGuard,
  SearchHomeAliasGuard,
  SearchModeGuard,
  WorkspacesModeGuard
} from "@core/app-mode.service";
import { PRELOAD_ON_IDLE, type PreloadOnIdle } from "@core/preload-on-idle";

// Extended types to add custom properties to routes
type ExtendedData = Data & {
  queryName?: string; // name of the query defined in the admin
  display?: string; // the label you want to display in the interface
  wsQueryTab?: string; // the name of the "tab" associated with the query you want to use
  icon?: string; // the icon you want to associate with the label in the interface
  [key: string | symbol]: unknown; // all the "custom" parameters you want
};
type ExtendedRoute = Route & {
  data?: ExtendedData;
  children?: ExtendedRoutes;
};
type ExtendedRoutes = ExtendedRoute[];

export const routes: ExtendedRoutes = [
  { path: "login", component: AuthPageComponent },
  { path: "logout", component: AuthPageComponent },
  { path: "auth/:mode", component: AuthPageComponent },
  // The home page is the root of the application. An unknown URL (the former `#/home` included) ends up here through the
  // catch-all at the bottom of the table.
  {
    path: "",
    component: HomeComponent,
    pathMatch: "full",
    // Agent mode (ES-33873): the search is not available, "/" leads to the chat.
    canMatch: [HomeModeGuard()],
    canActivate: [AuthGuard()],
    resolve: { queryName: queryNameResolver },
    data: { display: "pageTitle.home" }
  },
  {
    // `agentHome`: "/" opens the chat, so the search home page moves here. Elsewhere this path falls through to "/".
    path: "home",
    component: HomeComponent,
    canMatch: [SearchHomeAliasGuard()],
    canActivate: [AuthGuard()],
    resolve: { queryName: queryNameResolver },
    data: { display: "pageTitle.home" }
  },
  {
    // Lazy: this is the only way `@sinequa/agent` enters the application (kept out of the initial bundle).
    path: "chat",
    canMatch: [ChatModeGuard()],
    canActivate: [AuthGuard()],
    loadChildren: () => import("@pages/agent/agent.routes"),
    // The sidebar offers the agent entries on every route: preload the chat while the browser is idle, where it is available.
    data: { display: "pageTitle.agents", [PRELOAD_ON_IDLE]: ((mode: AppModeService) => mode.chatEnabled()) satisfies PreloadOnIdle }
  },
  {
    // Agent Builder. Matches only when the license makes the Agent store available
    // (`features.isAvailable.agentStore`) AND the `allowAgentBuilder` feature flag is `true`; otherwise the router falls through to the catch-all below. Lazy, like
    // the chat: `@sinequa/agent-builder` stays out of the initial bundle.
    path: "agents",
    canMatch: [AgentBuilderGuard()],
    canActivate: [AuthGuard()],
    loadChildren: () => import("@pages/agent-builder/agent-builder.routes"),
    // Read by the agent layout (shared with /chat) as the tab title: it must be the sidebar entry's name (RGAA 8.6).
    data: { display: "pageTitle.agentBuilder" }
  },
  {
    path: "search",
    canMatch: [SearchModeGuard()],
    component: SearchLayoutComponent,
    canActivate: [AuthGuard()],
    data: { display: "pageTitle.search" },
    children: [
      {
        path: "**",
        component: SearchAllComponent,
        resolve: { queryName: queryNameResolver }
      }
    ]
  },
  {
    // Collections stand in for the workspaces until those are available.
    path: "collections",
    canMatch: [SearchModeGuard()],
    loadComponent: () => import("@pages/collections").then(m => m.CollectionsPageComponent),
    canActivate: [AuthGuard()],
    data: { display: "pageTitle.collections" }
  },
  {
    path: "workspaces",
    canMatch: [WorkspacesModeGuard()],
    loadComponent: () => import("@pages/workspaces").then(m => m.WorkspacesPageComponent),
    canActivate: [AuthGuard()],
    data: { display: "pageTitle.workspaces" }
  },
  {
    // RGAA 12.1's second navigation system. It mirrors the sidebar, not the router: see sitemap.ts.
    path: "sitemap",
    loadComponent: () => import("@pages/sitemap").then(m => m.SitemapComponent),
    canActivate: [AuthGuard()],
    data: { display: "pageTitle.sitemap" }
  },
  {
    // No AuthGuard: the backend may be the thing that is down. The page calls no endpoint.
    path: "unavailable",
    loadComponent: () => import("@pages/unavailable").then(m => m.UnavailableComponent),
    data: { display: "pageTitle.unavailable" }
  },
  {
    // The library navigates here itself when sign-in fails at startup, possibly right after a 503 sent the user to
    // /unavailable. When a 503 was seen, the dedicated page wins over the generic one.
    path: "error",
    component: ErrorComponent,
    canActivate: [() => (inject(ServiceUnavailableService).isFlagged() ? inject(Router).parseUrl(UNAVAILABLE_PATH) : true)]
  },
  { path: "**", redirectTo: "", pathMatch: "full" }
];
