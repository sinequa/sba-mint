import { Data, Route } from "@angular/router";

import { AuthGuard, AuthPageComponent, ErrorComponent, queryNameResolver } from "@sinequa/atomic-angular";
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
  { path: "home", component: HomeComponent, canActivate: [AuthGuard()], resolve: { queryName: queryNameResolver }, data: { display: "pageTitle.home" } },
  {
    // Lazy: this is the only way `@sinequa/agent` enters the application (kept out of the initial bundle).
    path: "chat",
    canActivate: [AuthGuard()],
    loadChildren: () => import("@pages/agent/agent.routes"),
    data: { display: "pageTitle.agent" }
  },
  {
    path: "widgets",
    loadComponent: () => import("@pages/widgets/widgets.layout").then(m => m.WidgetsLayout2Component),
    canActivate: [AuthGuard()],
    children: [
      {
        path: "recent-searches",
        loadComponent: () => import("@pages/widgets/recent-searches/recent-searches").then(m => m.RecentSearchesComponent)
      },
      {
        path: "bookmarks",
        loadComponent: () => import("@pages/widgets/bookmarks/bookmarks").then(m => m.BookmarksComponent)
      },
      {
        path: "saved-searches",
        loadComponent: () => import("@pages/widgets/saved-searches/saved-searches").then(m => m.SavedSearchesComponent)
      },
      {
        path: "collections",
        loadComponent: () => import("@pages/widgets/collections/collections").then(m => m.CollectionsComponent)
      }
    ]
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
    // RGAA 12.1's second navigation system. It mirrors the sidebar, not the router: see sitemap.ts.
    path: "sitemap",
    loadComponent: () => import("@pages/sitemap").then(m => m.SitemapComponent),
    canActivate: [AuthGuard()],
    data: { display: "pageTitle.sitemap" }
  },
  { path: "error", component: ErrorComponent },
  { path: "**", redirectTo: "home", pathMatch: "full" }
];
