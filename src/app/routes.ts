import { Data, Route } from "@angular/router";

import { AuthGuard, AuthPageComponent, ErrorComponent, queryNameResolver } from "@sinequa/atomic-angular";
import { AgentLayoutComponent } from "./pages/agent/agent.layout";
import { HomeComponent } from "./pages/home/home";
import { SearchLayoutComponent } from "./pages/search/search.layout";
import { SearchAllComponent } from "./pages/search/search-all";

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
    path: "assistant",
    loadComponent: () => import("./pages/assistant/assistant.layout").then(m => m.AssistantLayoutComponent),
    canActivate: [AuthGuard()],
    resolve: { queryName: queryNameResolver },
    data: { display: "pageTitle.assistant", reuse: true } // This route will be "frozen" when we navigate away from it, and "thawed" when we come back to it
  },
  {
    path: "chat",
    canActivate: [AuthGuard()],
    component: AgentLayoutComponent,
    children: [
      {
        path: "new",
        loadComponent: () => import("./pages/agent/new.page").then(m => m.ChatNewPage),
        data: { display: "pageTitle.agent" }
      },
      {
        path: ":id",
        loadComponent: () => import("./pages/agent/id.page").then(m => m.ChatIdPage)
      },
      { path: "**", redirectTo: "new", pathMatch: "full" }
    ]
  },
  {
    path: "widgets",
    loadComponent: () => import("./pages/widgets/widgets.layout").then(m => m.WidgetsLayout2Component),
    canActivate: [AuthGuard()],
    // Named but not a destination: this layout renders an empty outlet on its own, so the site map
    // turns it into a heading over its children rather than a link that promises a page.
    data: { display: "widgets" },
    children: [
      {
        path: "recent-searches",
        loadComponent: () => import("../components/widgets/recent-searches/recent-searches.component").then(m => m.RecentSearchesComponent),
        data: { display: "history" }
      },
      {
        path: "bookmarks",
        loadComponent: () => import("../components/widgets/bookmarks/bookmarks.component").then(m => m.BookmarksComponent),
        data: { display: "myBookmarks" }
      },
      {
        path: "saved-searches",
        loadComponent: () => import("../components/widgets/saved-searches/saved-searches.component").then(m => m.SavedSearchesComponent),
        data: { display: "mySavedSearches" }
      },
      {
        path: "collections",
        loadComponent: () => import("../components/widgets/collections/collections.component").then(m => m.CollectionsComponent),
        data: { display: "myCollections" }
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
    // RGAA 12.1's second navigation system. It lists whatever carries a `display` label above, so it
    // never has to be edited when a route is added.
    path: "sitemap",
    loadComponent: () => import("./pages/sitemap/sitemap").then(m => m.SitemapComponent),
    canActivate: [AuthGuard()],
    data: { display: "pageTitle.sitemap" }
  },
  { path: "error", component: ErrorComponent },
  { path: "**", redirectTo: "home", pathMatch: "full" }
];
