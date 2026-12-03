# Manual step 6 - route, sidebar and shortcut (/mint/integration/reintegrate-assistant/route-and-sidebar)



*Part of the [manual procedure](/mint/integration/reintegrate-assistant/manual-procedure). Green lines are to be added, red ones replaced; see [how to read the code blocks](/mint/integration/reintegrate-assistant/manual-procedure#how-to-read-the-code-blocks).*

## Step 6: The route, the sidebar and the shortcut [#step-6-the-route-the-sidebar-and-the-shortcut]

This step makes the `/assistant` page reachable: a **route** (the URL), a **sidebar entry** (the link to it)
and a **keyboard shortcut**. Three files: `src/app/routes.ts`, `src/app/shell/sidebar/sidebar.ts` and
`src/core/navigation-shortcuts.ts`. Do the three together: the sidebar entry reads the shortcut, so the
project does not compile with only the first two.

**1. The route** — in `src/app/routes.ts`, in the `routes` array, between the home route (`path: ""`) and the `chat`
route (the agent's). No new import is needed: the page is loaded lazily, and `AuthGuard` and
`queryNameResolver` are already imported in this file.

```ts
export const routes: ExtendedRoutes = [
  { path: "login", component: AuthPageComponent },
  { path: "logout", component: AuthPageComponent },
  { path: "auth/:mode", component: AuthPageComponent },
  // The home page is the root of the application. An unknown URL (the former `#/home` included) ends up here through the
  // catch-all at the bottom of the table.
  { path: "", component: HomeComponent, pathMatch: "full", canActivate: [AuthGuard()], resolve: { queryName: queryNameResolver }, data: { display: "pageTitle.home" } },
  // [!code ++:7]
  {
    path: "assistant",
    loadComponent: () => import("@pages/assistant/assistant.layout").then(m => m.AssistantLayoutComponent),
    canActivate: [AuthGuard()],
    resolve: { queryName: queryNameResolver },
    data: { display: "pageTitle.assistant", reuse: true } // frozen when you navigate away from it, thawed when you come back
  },
  {
    // Lazy: this is the only way `@sinequa/agent` enters the application (kept out of the initial bundle).
    path: "chat",
    // …
```

**2. The sidebar** — `src/app/shell/sidebar/sidebar.ts` has an inline template, so everything is in that
one file. Three places:

*a. The import*, with the other `@pages` imports at the top of the file:

```ts
import { AgentSidebarSlotComponent, SidebarGroupAgentComponent } from "@pages/agent";
// [!code ++:1]
import { SidebarGroupAssistantComponent } from "@pages/assistant/sidebar-group-assistant";
import { SidebarGroupNavigationComponent } from "./sidebar-group-navigation";
```

*b. The `imports` array of the `@Component` decorator*, next to the agent's entries:

```ts
@Component({
  selector: "app-sidebar",
  imports: [
    // …
    SidebarGroupNavigationComponent,
    SidebarGroupAgentComponent,
    AgentSidebarSlotComponent,
    // [!code ++:1]
    SidebarGroupAssistantComponent,
    AvatarImageComponent,
    // …
```

*c. The template* — the component goes **inside** `<app-sidebar-group-navigation>`, as its **last** child,
after the agent, Workspaces and Agent Builder entries. `SidebarGroupNavigationComponent` renders its own entries (New search,
History, Workspaces) and then projects its children with `<ng-content />`, so the entry only appears in the
navigation group when it is written between the two tags, not next to them.

```html
<nav sidebarContent [attr.aria-label]="'navigation' | transloco">
  <!-- main navigation menu -->
  <app-sidebar-group-navigation>
    <!-- agents and worksets menu -->
    <app-sidebar-group-agent />
    <!-- … Workspaces, Agent Builder … -->

    <!-- [!code ++:2] -->
    <!-- assistant menu: always last -->
    <app-sidebar-group-assistant />
  </app-sidebar-group-navigation>

  <!-- Agent saved-chats history: its own scroll region below the fixed navigation
       (only rendered on the agent route). -->
  <app-agent-sidebar-slot kind="history" />
</nav>
```

`SidebarGroupAssistantComponent` comes from `src/pages/assistant/sidebar-group-assistant.ts`, restored in
[step 2](/mint/integration/reintegrate-assistant/setup#step-2-restore-the-files). It renders the "Assistant" entry pointing to `/assistant` (always visible, also on that page), and registers the
shortcut below.

**3. The shortcut** — in `src/core/navigation-shortcuts.ts`, between `workspaces` and `agent` in
`NAV_SHORTCUTS`. The sidebar entry reads `NAV_SHORTCUTS.assistant`, so without this line the project does
not compile:

```ts
export const NAV_SHORTCUTS = {
  /** New search — the home page, always available. */
  newSearch: "Alt+N",
  /** History — opens the history panel beside the sidebar, always available. */
  history: "Alt+S",
  /** Workspaces — not available yet: nothing is registered. */
  workspaces: "Alt+C",
  // [!code ++:2]
  /** Standalone assistant (`/assistant`) — registered only where the assistant is configured. */
  assistant: "Alt+H",
  /** Agents (`/chat/new`) — registered only where the agent is configured. */
  agent: "Alt+A"
} as const;
```

Previous: [Steps 1 to 5: the base](/mint/integration/reintegrate-assistant/setup)
Next: [Step 7: AI Overview](/mint/integration/reintegrate-assistant/ai-overview)
