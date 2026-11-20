import { NgComponentOutlet } from "@angular/common";
import { ChangeDetectionStrategy, Component, effect, inject, input, signal, Type } from "@angular/core";
import { error } from "@sinequa/atomic";
import { AgentRouteInjector } from "./agent-route-injector";

/**
 * Where the sidebar shows the agent's own entries. Library-free on purpose: the component itself is
 * imported once the chat route is up (preloaded while the browser is idle, or visited), and created with the injector of that route so that it
 * finds the agent providers (`AGENT_INSTANCE_ID`, `SavedChatsService`, ...).
 */
@Component({
  selector: "app-agent-sidebar-slot",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgComponentOutlet],
  template: `
    @if (component(); as c) {
      @if (injector(); as inj) {
        <ng-container *ngComponentOutlet="c; environmentInjector: inj" />
      }
    }
  `,
  host: { class: "contents" }
})
export class AgentSidebarSlotComponent {
  readonly kind = input.required<"actions" | "history">();

  protected readonly injector = inject(AgentRouteInjector).injector;
  protected readonly component = signal<Type<unknown> | null>(null);

  constructor() {
    // As soon as the injector of the chat route exists (the router builds it when it preloads the route, or at the first visit).
    effect(() => {
      if (!this.injector() || this.component()) return;
      const load =
        this.kind() === "actions"
          ? import("./sidebar-group-agent-actions").then(m => m.SidebarGroupAgentActionsComponent)
          : import("./sidebar-group-agent-history").then(m => m.SidebarGroupAgentHistoryComponent);
      load.then(c => this.component.set(c)).catch(err => error("agent sidebar entries failed to load", err));
    });
  }
}
