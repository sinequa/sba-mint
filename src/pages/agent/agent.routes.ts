import { Routes } from "@angular/router";
import { AgentLayoutComponent } from "./agent.layout";
import { provideAgent } from "./agent.providers";

/**
 * Lazy-loaded with `/chat` (see `app/routes.ts`): this is the only entry point that pulls
 * `@sinequa/agent` into the application, so the library stays out of the initial bundle.
 */
export default [
  {
    path: "",
    component: AgentLayoutComponent,
    providers: [provideAgent({ shareWithShell: true })],
    children: [
      {
        path: "new",
        loadComponent: () => import("./new.page").then(m => m.ChatNewPage)
      },
      {
        path: ":id",
        loadComponent: () => import("./id.page").then(m => m.ChatIdPage)
      },
      { path: "**", redirectTo: "new", pathMatch: "full" }
    ]
  }
] satisfies Routes;
