import { Data, Route } from "@angular/router";

import { AgentStoreGuard, AuthGuard, AuthPageComponent, ErrorComponent, queryNameResolver } from "@sinequa/atomic-angular";
import { HomeComponent } from "@pages/home";
import { SearchLayoutComponent, SearchAllComponent } from "@pages/search";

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
    canActivate: [AuthGuard()],
    resolve: { queryName: queryNameResolver },
    data: { display: "pageTitle.home" }
  },
  {
    // Lazy: this is the only way `@sinequa/agent` enters the application (kept out of the initial bundle).
    path: "chat",
    canActivate: [AuthGuard()],
    loadChildren: () => import("@pages/agent/agent.routes"),
    data: { display: "pageTitle.agent" }
  },
  {
    // Agent Builder. Matches only when the license makes the Agent store available
    // (`features.isAvailable.agentStore`); otherwise the router falls through to the catch-all below. Lazy, like
    // the chat: `@sinequa/agent-builder` stays out of the initial bundle.
    path: "agents",
    canMatch: [AgentStoreGuard()],
    canActivate: [AuthGuard()],
    loadChildren: () => import("@pages/agent-builder/agent-builder.routes")
  },
  {
    path: "search",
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
    loadComponent: () => import("@pages/collections").then(m => m.CollectionsPageComponent),
    canActivate: [AuthGuard()],
    data: { display: "pageTitle.collections" }
  },
  {
    path: "workspaces",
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
  { path: "error", component: ErrorComponent },
  { path: "**", redirectTo: "", pathMatch: "full" }
];
