import { inject } from "@angular/core";
import { Routes } from "@angular/router";
import { AgentLayoutComponent } from "@pages/agent/agent.layout";
import { provideAgent } from "@pages/agent/agent.providers";
import { provideAgentBuilderEnabled } from "@sinequa/agent-builder";
import { AppModeService } from "@core/app-mode.service";

/**
 * Lazy-loaded with `/agents` (see `app/routes.ts`): `@sinequa/agent-builder` (and with it
 * `@sinequa/agent`) stays out of the initial bundle, like the chat.
 *
 * The Agent Builder is the library's own `agentBuilderRoutes` (list, chat and edit views, with their
 * guards). It is mounted in the agent layout, which turns the library's theme on and surfaces the
 * connection events as toasts, and with the same agent providers as the chat.
 *
 * `provideAgentBuilderEnabled` repeats the license check that already gates this route
 * (`AgentBuilderGuard()`): the library's own guards then answer the same thing whatever way they are reached.
 * It only reads a signal loaded at startup, as the library requires.
 */
export default [
  {
    path: "",
    component: AgentLayoutComponent,
    data: { boundedHeight: true },
    providers: [provideAgent(), provideAgentBuilderEnabled(() => inject(AppModeService).agentBuilderEnabled())],
    loadChildren: () => import("@sinequa/agent-builder").then(m => m.agentBuilderRoutes)
  }
] satisfies Routes;
