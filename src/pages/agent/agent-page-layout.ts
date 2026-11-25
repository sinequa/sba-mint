import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  Injector,
  input,
  signal,
  Type,
  untracked,
  viewChild
} from "@angular/core";
import { Router } from "@angular/router";
import { getState } from "@ngrx/signals";
import { TranslocoPipe } from "@jsverse/transloco";
import {
  AdminDirective,
  AGENT_INSTANCE_ID,
  AgentGenerationDirective,
  AgentInjector,
  type AgentInjectorProvidersHook,
  type AgentSavedChatEvent,
  AgentsStore,
  type AgentToolbarAction,
  CopyToClipboardDirective,
  createAgentNewChatEvent,
  ErrorDirective,
  FeedbackDirective,
  type InputFilterEntry
} from "@sinequa/agent";
import { error } from "@sinequa/atomic";
import { PrincipalStore, SelectionStore } from "@sinequa/atomic-angular";
import { BreakpointObserverService, ResizableHandleComponent, ResizablePanelComponent, ResizablePanelGroupComponent } from "@sinequa/galactik";
// the resizable panels have no galactik equivalent yet (see GALACTIK_TOKENS_MIGRATION.md)
import { PreviewComponent } from "@shared/preview/preview";
import { AgentDebugDirective } from "./directives/debug.directive";
import { AgentSavedChatDirective } from "./directives/saved-chat.directive";

@Component({
  selector: "app-agent-page-layout",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AgentInjector, ResizablePanelGroupComponent, ResizablePanelComponent, ResizableHandleComponent, PreviewComponent, TranslocoPipe],
  template: `
    <!-- RGAA 9.1: the page's main heading is the name of the active sidebar entry, on the welcome screen as in a
         conversation (the library's greeting is only shown before the first message). -->
    <h1 class="sr-only">{{ "pageTitle.agents" | transloco }}</h1>
    <div class="relative flex flex-1">
      <ResizablePanelGroup>
        <!-- No max-md:hidden any more: below md the preview is a modal sheet that covers the chat and
             makes the rest of the document inert on its own, so there is nothing left to hide. -->
        <ResizablePanel [defaultSize]="100" [minSize]="25">
          <div class="flex h-full flex-col">
            <!-- agent -->
            <div class="h-[calc(100dvh-3rem)] overflow-y-auto" [style.scrollbar-width]="'none'">
              <AgentInjector [chatId]="chatId()" [instanceId]="instanceId" [welcomeComponent]="welcomeComponent()"
                  [emptyComponent]="emptyComponent()"
                  [errorComponent]="errorComponent()"
                  [agentToolbarActions]="agentToolbarActions()"
                  [userToolbarActions]="userToolbarActions()"
                  [providersHook]="providersHook()"
                  [inputFilters]="inputFilters()" />
            </div>
          </div>
        </ResizablePanel>

        <!-- Preview, desktop only — below md it is the full-screen sheet at the end of this template.
             Also gated on the panel being open, where it used to sit in the DOM permanently and stay
             invisible through a flex-basis of exactly 0%. Two reasons that was not good enough:

             the preview panel is never empty — with no selection it still renders a bare preview-content,
             which shows "preview unavailable" — so the panel always had something to show as soon as
             it had any width. And its width is set by the group, from an effect that re-initialises
             the layout whenever the panel list changes; coming back from a mobile viewport recreates
             this panel, and the collapsed panel reappeared with its message showing. Not rendering it
             at all removes the class of bug rather than the instance, and stops preview-content from
             running its resources on a page where no document is open.

             setLayout below is what sizes the panel once it exists, and it runs in afterNextRender —
             after this @if has created it, so the group sees the two panels its array describes. -->
        @if (!isMobile() && !previewCollapsed()) {
          <ResizableHandle [withHandle]="true" />
          <ResizablePanel [defaultSize]="0" [minSize]="25">
            <div class="sticky top-14 h-full me-8">
              <div class="relative h-full">
                <preview
                  class="absolute inset-4 w-full h-[calc(100%-2rem)] border border-(--stroke-neutral-disabled) bg-(--layer-page-layer) shadow-(--shadow-3)"
                  [showTabs]="false"
                  [showAdvancedSearch]="false"
                  [compactHeader]="true"
                  [setPageTitle]="false"
                  (onClose)="closePreview()" />
              </div>
            </div>
          </ResizablePanel>
        }
      </ResizablePanelGroup>
    </div>

    <!-- Preview on a mobile viewport. A resizable panel could not work here: its width is a
         flex-basis percentage (40% once setLayout runs), and the page header of the shell is
         "fixed top-0 z-10" with a height of 3.5rem, which painted straight over the preview navbar —
         the panel's own "sticky top-14" cannot compensate, its parent being overflow-hidden and
         therefore never scrolling. A modal <dialog> settles both: it fills the viewport, and it
         lives in the top layer, above any z-index the shell can declare.

         Outside the panel group, and gated by @if rather than a visibility class:
         the sheet host is display:contents with no portal, so a display:none anywhere above it stops
         the dialog from generating a box at all, top layer included. A leftover "hidden md:block"
         did exactly that on /search and kept the preview from ever opening below 768px.

         It is the same <preview> as the panel, in sheet mode: it opens and closes with the
         selection, and compact is off to keep the full navbar (the sheet is full-screen already). -->
    @if (isMobile()) {
      <preview
        mode="sheet"
        [compact]="false"
        [fullscreen]="true"
        [showTabs]="false"
        [showAdvancedSearch]="false"
        [compactHeader]="true"
        [setPageTitle]="false"
        (onClose)="closePreview()" />
    }
  `,
  hostDirectives: [
    AgentGenerationDirective,
    CopyToClipboardDirective,
    FeedbackDirective,
    AdminDirective,
    ErrorDirective,
    AgentSavedChatDirective,
    AgentDebugDirective
  ],
  host: {
    // Galactik tokens rather than `text-foreground bg-background`: those utilities only exist inside
    // the agent library's own theme bundle, and Mint's own templates stay on explicit tokens
    // (GALACTIK_TOKENS_MIGRATION.md).
    class: "flex text-(--font-primary-base)",
    "(agent-saved-chat)": "onSavedChatEvent($event)"
  }
})
export class AgentPageLayoutComponent {
  readonly instanceId = inject(AGENT_INSTANCE_ID);
  readonly chatId = input<string | undefined>();

  /**
   * Per-instance customization pass-through inputs. Each maps 1:1 to the matching
   * `<AgentInjector>` typed input and is forwarded verbatim. Pages can pick any subset
   * to override per-route; unbound inputs let the global provider scope (agent.providers.ts) apply.
   */
  readonly welcomeComponent = input<Type<unknown> | null>();
  readonly emptyComponent = input<Type<unknown> | null>();
  readonly errorComponent = input<Type<unknown> | null>();
  readonly agentToolbarActions = input<AgentToolbarAction[]>();
  readonly userToolbarActions = input<AgentToolbarAction[]>();
  readonly providersHook = input<AgentInjectorProvidersHook>();
  readonly inputFilters = input<InputFilterEntry[]>();

  private readonly router = inject(Router);
  private readonly selectionStore = inject(SelectionStore);
  private readonly principalStore = inject(PrincipalStore);
  private readonly agentsStore = inject(AgentsStore);
  private readonly breakpointService = inject(BreakpointObserverService);
  private readonly injector = inject(Injector);
  private readonly panelGroup = viewChild(ResizablePanelGroupComponent);

  /**
   * Which shell the preview gets: the resizable panel, or a full-screen sheet.
   *
   * The service's threshold (768px, the `md` breakpoint) is the page's own — no need for the
   * explicit override /search passes to `<preview mode="sheet">`, whose layout switches at 1024px instead.
   */
  protected readonly isMobile = this.breakpointService.isMobile;

  /** True when loading/starting another chat is safe — `AgentsStore.canLoadChat` is the library's
   * source of truth (allows Idle/WaitingForApproval/Editing…, blocks while busy), as in the demo. */
  private readonly canNavigate = computed(() => this.agentsStore.canLoadChat(this.instanceId));

  readonly previewCollapsed = signal(true);

  constructor() {
    // The selected document opens the resizable panel on desktop. Below md the preview is a sheet
    // that `<preview mode="sheet">` opens and closes by itself, from the same selection.
    //
    // `isMobile` is read OUTSIDE `untracked`, deliberately: crossing the 768px threshold swaps the
    // shell, so this effect has to re-run — otherwise a preview opened on the mobile side of the
    // threshold would leave the panel closed on the other.
    effect(() => {
      const { id } = getState(this.selectionStore);
      const isMobile = this.isMobile();

      untracked(() => {
        if (isMobile || !id || !this.previewCollapsed()) return;
        this.previewCollapsed.set(false);

        // The panel does not exist yet — the write above is what makes the template create it — and
        // `setLayout` returns early unless its array matches the group's panel count. So it has to
        // run once the view has caught up, which is exactly what `afterNextRender` is for. It
        // replaces a `queueMicrotask`, which only happened to land late enough back when the panel
        // was permanently in the DOM: a microtask is drained *before* the render, not after it, so
        // the call was racing change detection rather than following it. `injector` because this is
        // inside an effect, not an injection context.
        afterNextRender(() => this.panelGroup()?.setLayout([60, 40]), { injector: this.injector });
      });
    });

    // Reset selection and preview when navigating between chats (mirrors the agent demo).
    effect(() => {
      this.chatId(); // track route navigation
      this.selectionStore.clear();
      untracked(() => {
        this.previewCollapsed.set(true);
        this.panelGroup()?.setLayout([100, 0]);
      });
    });

    // Start a fresh conversation whenever the effective user identity changes — i.e. an admin
    // overrides a user, switches to a different one, or reverts the override. The override dialog
    // only re-initializes the stores (re-fetching the principal), so without this the old chat id
    // lingers in the URL. startNewChat() both resets the agent and routes to /chat/new. The first
    // load is skipped so a deep-linked /chat/:id is preserved on refresh.
    let previousUserId: string | undefined;
    effect(() => {
      const userId = this.principalStore.userId();
      if (this.principalStore.state() !== "loaded" || !userId) return;
      untracked(() => {
        const isInitialLoad = previousUserId === undefined;
        const identityChanged = !isInitialLoad && userId !== previousUserId;
        previousUserId = userId;
        if (identityChanged) this.startNewChat();
      });
    });
  }

  /**
   * The single close path for both shells: the panel's own close button on desktop, and on mobile the
   * sheet's `closeEnd` — which covers the close button, `Escape` and a click on the scrim alike.
   *
   * `closeEnd` and not `closed`: the latter fires when closing *starts*, and dropping the selection
   * then empties a panel still sliding out.
   *
   * `setLayout` needs no guard. It still runs against both panels here — the template has not been
   * re-rendered yet, so the one `previewCollapsed` is about to remove is still in the group's query —
   * and wherever there is no preview panel to speak of, the library returns early on the array length
   * not matching. Either way the group ends up describing what is on screen.
   */
  closePreview(): void {
    this.previewCollapsed.set(true);
    this.panelGroup()?.setLayout([100, 0]);
    // Clear selection so the effect can re-trigger if the user clicks
    // the same reference again after dismissing the panel.
    this.selectionStore.clear();
  }

  /**
   * When the currently-open saved chat is deleted from the history list, realign the route to a
   * fresh chat so the deleted id no longer lingers in the URL. The library already resets the
   * machine on deletion (guarded), so we only navigate — no createAgentNewChatEvent dispatch, which
   * would risk cancelling an in-flight turn in the delete-after-new-turn race. Mirrors the demo.
   * Ignored for other chats/instances, or when loading isn't safe.
   */
  protected onSavedChatEvent(event: Event): void {
    const detail = (event as CustomEvent<AgentSavedChatEvent>).detail;
    if (detail?.id !== "SAVED_CHAT_DELETED" || detail.instanceId !== this.instanceId || detail.chatId !== this.chatId()) return;
    if (!this.canNavigate()) return;
    this.router.navigate(["/chat/new"]).catch(err => error("navigation to chat/new failed!", err));
  }

  startNewChat() {
    const event = createAgentNewChatEvent(this.instanceId);
    document.dispatchEvent(event);
    this.router.navigate(["/chat/new"]).catch(err => error("navigation to chat/new failed!", err));
  }
}
