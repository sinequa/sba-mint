import { NgComponentOutlet } from "@angular/common";
import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal, Type } from "@angular/core";
import { error } from "@sinequa/atomic";
import { injectCurrentUrl } from "../../core/utils/routing";
import { AgentRouteInjector } from "./agent-route-injector";

/**
 * Where the sidebar shows the agent's own entries. Library-free on purpose: the component itself is
 * imported on the first visit to `/chat`, and created with the injector of that route so that it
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

  private readonly currentUrl = injectCurrentUrl();
  protected readonly injector = inject(AgentRouteInjector).injector;
  protected readonly component = signal<Type<unknown> | null>(null);
  private readonly onAgentRoute = computed(() => this.currentUrl()?.startsWith("/chat") ?? false);

  constructor() {
    effect(() => {
      if (!this.onAgentRoute() || this.component()) return;
      const load =
        this.kind() === "actions"
          ? import("./sidebar-group-agent-actions").then(m => m.SidebarGroupAgentActionsComponent)
          : import("./sidebar-group-agent-history").then(m => m.SidebarGroupAgentHistoryComponent);
      load.then(c => this.component.set(c)).catch(err => error("agent sidebar entries failed to load", err));
    });
  }
}
