import { ChangeDetectionStrategy, Component, computed, inject } from "@angular/core";
import { Router } from "@angular/router";
import { TranslocoPipe } from "@jsverse/transloco";
import { AGENT_INSTANCE_ID, AgentsStore, createAgentNewChatEvent, type SavedChat, SavedChatsDialogComponent } from "@sinequa/agent";
import { error } from "@sinequa/atomic";
import { MagnifyingGlassIcon, NewChatIcon, SIDEBAR_REF, SidebarItemDirective, SidebarItemLabelDirective } from "@sinequa/galactik";
import { TooltipDirective } from "@sinequa/ui";

/**
 * The agent's sub-entries of the sidebar (new chat, chat search), shown on `/chat` only. Split from
 * `SidebarGroupAgentComponent`, which holds the nav entry and must stay free of `@sinequa/agent`:
 * this one is hosted by `AgentSidebarSlotComponent` with the injector of the `/chat` route.
 */
@Component({
  selector: "app-sidebar-group-agent-actions",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- Neither is a navigation destination — both are actions — hence button[sidebarItem]
         rather than a[sidebarItem]. -->
    @let newChat = 'newChat' | transloco;
    <button
      type="button"
      sidebarItem
      class="aria-disabled:cursor-not-allowed"
      [disabled]="!canNavigate()"
      [tooltip]="isCollapsed() ? newChat : ''"
      tooltip-position="right"
      (click)="onNewChat()">
      <NewChatIcon aria-hidden="true" />
      <span sidebarItemLabel>{{ newChat }}</span>
    </button>

    @let searchChats = 'searchChats' | transloco;
    <button type="button" sidebarItem [tooltip]="isCollapsed() ? searchChats : ''" tooltip-position="right" (click)="savedChatsDialog.open()">
      <MagnifyingGlassIcon aria-hidden="true" />
      <span sidebarItemLabel>{{ searchChats }}</span>
    </button>

    <!-- "Search chats" opens the library dialog; binding (chatSelected) loads the picked chat and the
         dialog closes itself — same wiring as the agent demo's app-sidebar. -->
    <SavedChatsDialog #savedChatsDialog [instanceId]="instanceId" (chatSelected)="onChatSelected($event)" />
  `,
  imports: [SidebarItemDirective, SidebarItemLabelDirective, TooltipDirective, TranslocoPipe, NewChatIcon, MagnifyingGlassIcon, SavedChatsDialogComponent],
  host: {
    class: "contents"
  }
})
export class SidebarGroupAgentActionsComponent {
  private readonly agentsStore = inject(AgentsStore);
  private readonly router = inject(Router);
  protected readonly instanceId = inject(AGENT_INSTANCE_ID);

  private readonly sidebar = inject(SIDEBAR_REF, { optional: true });
  protected readonly isCollapsed = computed(() => this.sidebar?.collapsed() ?? false);

  /** True when loading/starting another chat is safe — `AgentsStore.canLoadChat` is the library's
   * single source of truth (allows Idle/WaitingForApproval/Editing…, blocks while busy), as in the demo. */
  protected readonly canNavigate = computed(() => this.agentsStore.canLoadChat(this.instanceId));

  /**
   * Starts a new chat. Single-trigger strategy depending on the current route:
   * - Already on `/chat/new`: the router won't re-emit for the same URL, so dispatch the
   *   {@link createAgentNewChatEvent} DOM event directly (the agent resets in-place).
   * - On another route: navigate to `/chat/new`; the route change flips `<AgentInjector>`'s
   *   chatId to `undefined` and the agent resets. Dispatching here too would double-reset.
   */
  protected onNewChat(): void {
    // Defense in depth behind the pointer-events gating: keyboard activation bypasses it, and a
    // reset fired while loading is unsafe would cancel the in-flight turn (mirrors the demo).
    if (!this.canNavigate()) return;
    const path = this.router.url.split(/[?;#]/, 1)[0];
    if (path === "/chat/new") {
      document.dispatchEvent(createAgentNewChatEvent(this.instanceId));
    } else {
      this.router.navigate(["/chat/new"]).catch(err => error("navigation to chat/new failed!", err));
    }
  }

  /** Loads the chat picked in the search dialog (chatId flows back in via the route). Ignored while busy. */
  protected onChatSelected(chat: SavedChat): void {
    if (!this.canNavigate()) return;
    this.router.navigate(["/chat", chat.id]).catch(err => error("navigation to saved chat failed!", err));
  }
}
