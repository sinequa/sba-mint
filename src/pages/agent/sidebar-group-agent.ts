import { ChangeDetectionStrategy, Component, computed, effect, inject } from "@angular/core";
import { Router, RouterLink, RouterLinkActive } from "@angular/router";
import { TranslocoPipe } from "@jsverse/transloco";
import { AGENT_INSTANCE_ID, AgentsStore, createAgentNewChatEvent, type SavedChat, SavedChatsDialogComponent } from "@sinequa/agent";
import { error } from "@sinequa/atomic";
import { AppStore, KeyboardShortcutsService } from "@sinequa/atomic-angular";
import {
  MagnifyingGlassIcon,
  NewChatIcon,
  RobotIcon,
  SidebarMenuButtonComponent,
  SidebarMenuComponent,
  SidebarMenuItemComponent,
  TooltipDirective,
  useSidebar
} from "@sinequa/ui";
import { injectCurrentUrl } from "../../core/utils/routing";
import { NAV_SHORTCUTS } from "../../components/sidebar-groups/navigation-shortcuts";

@Component({
  selector: "app-sidebar-group-agent",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
  @if (allowAgent()) {
    <sidebar-menu>
      @let agent = 'agent' | transloco;
      <!-- Agent parent entry (mirrors the Search parent entry). -->
      <!-- La valeur traduite, et non la chaîne « agent » écrite en dur : c'était le nom de la CLÉ qui
           était exposé, jamais traduit. Il passait sous le radar des sondes parce que le paquet
           français contient « Agent » — l'orthographe est la même, la faute pas moins.
           (Pas de backtick dans ce commentaire : le gabarit est une chaîne à gabarit.) -->
      <sidebar-menu-item [attr.aria-label]="agent" class="group-data-[collapsible=icon]:items-center">
        <sidebar-menu-button aria-hidden="true" tabindex="-1" [tooltip]="isCollapsed() ? agent : ''" tooltip-position="right" class="text-lg rounded-(--radius-sm)" routerLink="/chat/new" routerLinkActive="active" #rla2="routerLinkActive" [attr.data-active]="rla2.isActive || null">
          <robot-icon />
          <span class="text-sm">{{ agent }}</span>
        </sidebar-menu-button>
        <a class="sr-only" [attr.aria-label]="agent" [attr.aria-keyshortcuts]="combo" routerLink="/chat/new" routerLinkActive="active" #rlaAgentLink="routerLinkActive" [attr.data-active]="rlaAgentLink.isActive || null">{{ agent }}</a>
      </sidebar-menu-item>

      <!-- Sub-entries, only while on the agent route (mirrors the Search widgets pattern).
           The saved-chats history is rendered separately by <app-sidebar-group-agent-history>
           so it gets its own scroll region (like the demo). -->
      @if (isAgentRoute()) {
        @let newChat = 'newChat' | transloco;
        <sidebar-menu-item
          class="group-data-[collapsible=icon]:items-center"
          [attr.aria-label]="newChat"
          [class.cursor-pointer]="canNavigate()"
          [class.cursor-not-allowed]="!canNavigate()"
          [class.pointer-events-none]="!canNavigate()"
          (click)="onNewChat()">
          <sidebar-menu-button aria-hidden="true" tabindex="-1" [tooltip]="isCollapsed() ? newChat : ''" tooltip-position="right" class="text-lg rounded-(--radius-sm)">
            <new-chat-icon />
            <span class="text-sm">{{ newChat }}</span>
          </sidebar-menu-button>
          <a class="sr-only" [attr.aria-label]="newChat">{{ newChat }}</a>
        </sidebar-menu-item>

        @let searchChats = 'searchChats' | transloco;
        <sidebar-menu-item [attr.aria-label]="searchChats" class="group-data-[collapsible=icon]:items-center">
          <sidebar-menu-button aria-hidden="true" tabindex="-1" [tooltip]="isCollapsed() ? searchChats : ''" tooltip-position="right" class="text-lg rounded-(--radius-sm)" (click)="savedChatsDialog.open()">
            <magnifying-glass-icon />
            <span class="text-sm">{{ searchChats }}</span>
          </sidebar-menu-button>
          <a class="sr-only" [attr.aria-label]="searchChats" (click)="savedChatsDialog.open()">{{ searchChats }}</a>
        </sidebar-menu-item>
      }
    </sidebar-menu>

    <!-- "Search chats" opens the library dialog; binding (chatSelected) loads the picked chat and the
         dialog closes itself — same wiring as the agent demo's app-sidebar. -->
    <SavedChatsDialog #savedChatsDialog [instanceId]="instanceId" (chatSelected)="onChatSelected($event)" />
  }
  `,
  imports: [
    SidebarMenuComponent,
    SidebarMenuItemComponent,
    SidebarMenuButtonComponent,
    TooltipDirective,
    RouterLink,
    RouterLinkActive,
    TranslocoPipe,
    RobotIcon,
    NewChatIcon,
    MagnifyingGlassIcon,
    SavedChatsDialogComponent
  ],
  host: {
    class: "contents"
  }
})
export class SidebarGroupAgentComponent {
  private readonly appStore = inject(AppStore);
  private readonly agentsStore = inject(AgentsStore);
  private readonly router = inject(Router);
  private readonly shortcuts = inject(KeyboardShortcutsService);
  protected readonly instanceId = inject(AGENT_INSTANCE_ID);

  private readonly currentUrl = injectCurrentUrl();
  private readonly sidebar = useSidebar();
  protected readonly isCollapsed = computed(() => this.sidebar.state() === "collapsed");

  protected readonly allowAgent = computed(() => !!this.appStore.isAgentAllowed(this.instanceId));

  /** Its place in the application's global navigation family — see `navigation-shortcuts.ts`. */
  protected readonly combo = NAV_SHORTCUTS.agent;

  /** True while on the agent feature (route prefix `/chat`) — gates the sub-entries. */
  readonly isAgentRoute = computed(() => this.currentUrl()?.startsWith("/chat") ?? false);

  /** True when loading/starting another chat is safe — `AgentsStore.canLoadChat` is the library's
   * single source of truth (allows Idle/WaitingForApproval/Editing…, blocks while busy), as in the demo. */
  protected readonly canNavigate = computed(() => this.agentsStore.canLoadChat(this.instanceId));

  constructor() {
    // Alt+4 goes to `/chat/new`, the destination of the entry above — not to `/chat`, which only
    // redirects. Registered from an effect because `ShortcutDefinition` carries no "disabled" flag and
    // the help dialog lists what is registered: where no agent is configured, the shortcut must not
    // exist rather than exist and do nothing. `allowAgent` is route-independent, so unlike the
    // assistant entry it can be used as-is.
    effect(onCleanup => {
      if (!this.allowAgent()) return;
      const handle = this.shortcuts.register({
        combo: this.combo,
        labelKey: "agent",
        categoryKey: "shortcuts.navigation",
        run: () => void this.router.navigate(["/chat/new"])
      });
      onCleanup(() => handle.unregister());
    });
  }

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
