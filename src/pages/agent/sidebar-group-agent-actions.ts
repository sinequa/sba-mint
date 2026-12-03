import { ChangeDetectionStrategy, Component, computed, DestroyRef, ElementRef, inject, viewChild } from "@angular/core";
import { Router, RouterLink } from "@angular/router";
import { TranslocoPipe } from "@jsverse/transloco";
import { AGENT_INSTANCE_ID, AgentsStore, createAgentNewChatEvent, type SavedChat, SavedChatsDialogComponent } from "@sinequa/agent";
import { error } from "@sinequa/atomic";
import { MagnifyingGlassIcon, NewChatIcon, SIDEBAR_REF, SidebarItemDirective, SidebarItemLabelDirective, TooltipDirective } from "@sinequa/galactik";
import { injectCurrentUrl } from "@core/utils/routing";

/** Host tag names (as reported by `tagName`) of the @sinequa/agent Rename/Delete saved-chat prompts. */
const SAVED_CHAT_PROMPT_TAGS = new Set(["DELETEPROMPT", "RENAMEPROMPT"]);
/** A prompt is hidden through a `hidden` host class toggled by the library. */
const SAVED_CHAT_PROMPT_VISIBLE_SELECTOR = "deleteprompt:not(.hidden), renameprompt:not(.hidden)";

/**
 * The agent's sub-entries of the sidebar (new chat, chat search), shown on `/chat` only. Split from
 * `SidebarGroupAgentComponent`, which holds the nav entry and must stay free of `@sinequa/agent`:
 * this one is hosted by `AgentSidebarSlotComponent` with the injector of the `/chat` route.
 */
@Component({
  selector: "app-sidebar-group-agent-actions",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- "New chat" is a destination (/chat/new), like "New search": a link. "Search chats" opens a
         dialog: an action, hence a button. While the chat is busy the link is disabled and gets no
         target, unless it is the current page (the highlight and the same-URL no-op stay). -->
    @let newChat = 'newChat' | transloco;
    <a
      sidebarItem
      class="aria-disabled:cursor-not-allowed"
      [disabled]="!canNavigate()"
      [routerLink]="canNavigate() || isNewChatActive() ? '/chat/new' : null"
      [attr.aria-current]="isNewChatActive() ? 'page' : null"
      [tooltip]="isCollapsed() ? newChat : ''" tooltipPosition="right"
      (click)="onNewChat($event)">
      <NewChatIcon aria-hidden="true" />
      <span sidebarItemLabel>{{ newChat }}</span>
    </a>

    @let searchChats = 'searchChats' | transloco;
    <button type="button" sidebarItem [tooltip]="isCollapsed() ? searchChats : ''" tooltipPosition="right" (click)="openSavedChats(savedChatsDialog)">
      <MagnifyingGlassIcon aria-hidden="true" />
      <span sidebarItemLabel>{{ searchChats }}</span>
    </button>

    <!-- "Search chats" opens the library dialog; binding (chatSelected) loads the picked chat and the
         dialog closes itself — same wiring as the agent demo's app-sidebar. -->
    <SavedChatsDialog #savedChatsDialog [instanceId]="instanceId" (chatSelected)="onChatSelected($event)" (closed)="stopAdoptingPrompts()" />
  `,
  imports: [
    RouterLink,
    TooltipDirective,
    SidebarItemDirective,
    SidebarItemLabelDirective,
    TranslocoPipe,
    NewChatIcon,
    MagnifyingGlassIcon,
    SavedChatsDialogComponent
  ],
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

  /** "New chat" is the current page on `/chat/new`: galactik highlights the entry from `aria-current`, like "New search". */
  private readonly currentUrl = injectCurrentUrl();
  protected readonly isNewChatActive = computed(() => this.currentUrl()?.split(/[?;#]/, 1)[0] === "/chat/new");

  /** True when loading/starting another chat is safe — `AgentsStore.canLoadChat` is the library's
   * single source of truth (allows Idle/WaitingForApproval/Editing…, blocks while busy), as in the demo. */
  protected readonly canNavigate = computed(() => this.agentsStore.canLoadChat(this.instanceId));

  /**
   * Starts a new chat. Single-trigger strategy depending on the current route:
   * - Already on `/chat/new`: the router won't re-emit for the same URL, so dispatch the
   *   {@link createAgentNewChatEvent} DOM event directly (the agent resets in-place).
   * - On another route: the `routerLink` navigates to `/chat/new`; the route change flips `<AgentInjector>`'s
   *   chatId to `undefined` and the agent resets. Dispatching here too would double-reset.
   */
  protected onNewChat(event: Event): void {
    // A disabled link still receives clicks (keyboard included), and a reset fired while loading is
    // unsafe would cancel the in-flight turn (mirrors the demo).
    if (!this.canNavigate()) {
      event.preventDefault();
      return;
    }
    if (this.isNewChatActive()) {
      event.preventDefault();
      document.dispatchEvent(createAgentNewChatEvent(this.instanceId));
    }
  }

  private readonly savedChatsDialogHost = viewChild("savedChatsDialog", { read: ElementRef<HTMLElement> });
  private promptObserver?: MutationObserver;
  private dialogCancelListener?: { dialog: HTMLDialogElement; listener: (e: Event) => void };

  constructor() {
    inject(DestroyRef).onDestroy(() => this.stopAdoptingPrompts());
  }

  /**
   * Opens the "Search chats" dialog and works around an @sinequa/agent stacking bug: the dialog is
   * opened with `showModal()` (top layer + `body.inert`), while the Rename/Delete prompts of its inner
   * saved-chat list teleport themselves to `document.body` and rely on `z-index`. Nothing outside the
   * top layer can stack above a modal dialog, so the prompts opened hidden behind it (and inert) and
   * only showed up once the dialog went away (e.g. on resize). While the dialog is open, any prompt
   * appended to `<body>` is moved into the open `<dialog>`, so it shares its top layer and stays
   * interactive. Prompts remove themselves on destroy, so nothing needs moving back.
   * TODO: drop once @sinequa/agent renders those prompts in the top layer itself (it does from 5.x).
   */
  protected openSavedChats(dialog: SavedChatsDialogComponent): void {
    dialog.open();

    const dialogEl = this.savedChatsDialogHost()?.nativeElement.querySelector("dialog");
    if (!dialogEl) return;

    this.stopAdoptingPrompts();
    this.promptObserver = new MutationObserver(mutations => {
      for (const { addedNodes } of mutations) {
        addedNodes.forEach(node => {
          if (node instanceof HTMLElement && SAVED_CHAT_PROMPT_TAGS.has(node.tagName)) {
            dialogEl.appendChild(node);
          }
        });
      }
    });
    // The inner list (and its prompts) mounts right after open(), so observing now catches them.
    this.promptObserver.observe(document.body, { childList: true });

    // Escape would otherwise close the whole dialog (destroying the prompt mid-way): while a
    // prompt is shown, keep the dialog open.
    const listener = (e: Event) => {
      if (dialogEl.querySelector(SAVED_CHAT_PROMPT_VISIBLE_SELECTOR)) e.preventDefault();
    };
    dialogEl.addEventListener("cancel", listener);
    this.dialogCancelListener = { dialog: dialogEl, listener };
  }

  protected stopAdoptingPrompts(): void {
    this.promptObserver?.disconnect();
    this.promptObserver = undefined;
    if (this.dialogCancelListener) {
      this.dialogCancelListener.dialog.removeEventListener("cancel", this.dialogCancelListener.listener);
      this.dialogCancelListener = undefined;
    }
  }

  /** Loads the chat picked in the search dialog (chatId flows back in via the route). Ignored while busy. */
  protected onChatSelected(chat: SavedChat): void {
    if (!this.canNavigate()) return;
    this.router.navigate(["/chat", chat.id]).catch(err => error("navigation to saved chat failed!", err));
  }
}
