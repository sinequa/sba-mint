import { NgTemplateOutlet } from "@angular/common";
import { ChangeDetectionStrategy, Component, DestroyRef, effect, inject } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { ActivatedRoute, RouterModule } from "@angular/router";
import { TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { AgentReconnectingDetail, AgentsStore, NotificationsService, SIGNALR_RETRY_DELAYS, SIGNALR_RETRY_DELAYS_DEFAULT } from "@sinequa/agent";
import { notify } from "@sinequa/atomic";
import { ButtonComponent } from "@sinequa/galactik";
import { ApplicationService, UserSettingsStore } from "@sinequa/atomic-angular";
import { injectTabletBreakpoint } from "@core/composables/inject-tablet-breakpoint";
import { disableAgentTheme, enableAgentTheme } from "./agent-theme";
import { AgentPreviewShellComponent } from "./agent-preview-shell";

@Component({
  selector: "app-agent-layout",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterModule, NgTemplateOutlet, TranslocoPipe, ButtonComponent, AgentPreviewShellComponent],
  // The host is a child of the shell's `main` (a flex column): it takes the height of `main` when bounded, so that the
  // `h-full` of the wrapper below has a definite height to resolve against.
  host: { "[class]": "boundedHeight ? 'min-h-0 flex-1' : ''" },
  // The agent libraries are third-party: if one of their components throws while rendering, only this area shows a
  // simple message (with a retry) and the rest of Mint keeps working. A navigation error (a guard) is not caught here.
  template: `
    <ng-template #page>
      @boundary {
        <router-outlet />
      } @error {
        <div role="alert" class="flex h-full flex-col items-center justify-center gap-(--spacing-xs) p-(--spacing-3xl) text-center">
          <p class="type-h6 text-(--font-primary-dark)">{{ "agentUnavailable" | transloco }}</p>
          <button variant="secondary" (click)="$reset()">{{ "retry" | transloco }}</button>
        </div>
      }
    </ng-template>

    <div class="relative grid" [class]="boundedHeight ? boundedHeightClasses : ''">
      <div class="h-full scrollbar-none overflow-y-auto">
        <!-- /chat shows its own preview (agent-page-layout). The builder has none, so it gets the shell that adds it. -->
        @if (boundedHeight) {
          <app-agent-preview-shell>
            <ng-container [ngTemplateOutlet]="page" />
          </app-agent-preview-shell>
        } @else {
          <ng-container [ngTemplateOutlet]="page" />
        }
      </div>
    </div>
  `
})
export class AgentLayoutComponent {
  destroyRef = inject(DestroyRef);
  notifications = inject(NotificationsService);
  retryDelays = inject(SIGNALR_RETRY_DELAYS, { optional: true }) ?? SIGNALR_RETRY_DELAYS_DEFAULT;
  private readonly applicationService = inject(ApplicationService);
  private readonly transloco = inject(TranslocoService);
  // This layout is mounted by /chat and by /agents (the Agent Builder): each page's tab title is the name of its
  // sidebar entry (RGAA 8.6), so the key comes from the route. The lazy "" route inherits `display` from its parent
  // in `app/routes.ts` (empty path).
  private readonly routeData = inject(ActivatedRoute).snapshot.data;
  private readonly titleKey: string = this.routeData["display"] ?? "pageTitle.agents";
  // The Agent Builder (/agents) hands its chat to the library, which expects a parent with a definite height: its
  // own message area is the only thing that should scroll. The shell's `main` fills the inset (`h-full`, see
  // `app/app.html`), so `data: { boundedHeight: true }` only has to make this layout fill `main`; without it the
  // chat grew with its content (the library's send spacer is one viewport tall) and the shell's scroller showed
  // and hid its scrollbar while a message streamed. /chat sets its own height in `agent-page-layout` and opts out.
  // `overflow-clip`, not `overflow-hidden`: hidden is a scrollable value, so a scrollIntoView from the (same-origin)
  // preview iframe could move this box with no scrollbar to move it back (see the inset in `app/app.html`, ES-31592).
  protected readonly boundedHeight = this.routeData["boundedHeight"] === true;
  protected readonly boundedHeightClasses = "h-full min-h-0 overflow-clip";
  private readonly agentsStore = inject(AgentsStore);
  private readonly userSettingsStore = inject(UserSettingsStore);
  private readonly isTabletOrMobile = injectTabletBreakpoint().isTabletOrMobile;

  constructor() {
    // Follows the persisted debug preference (toggled from the user menu, which can't reach the
    // library: it is lazy). ES-33420: debug mode isn't usable on touch viewports (iPad/mobile) —
    // force it off in the runtime store regardless of the preference, without overwriting that
    // preference itself (it must come back as-is once the viewport widens again).
    effect(() => this.agentsStore.setDebugEnabled(this.userSettingsStore.isDebugMode() && !this.isTabletOrMobile()));

    // Switch the agent library's theme on for the whole /chat feature (this layout spans /chat and
    // all its children, so moving between /chat/new and /chat/:id never toggles it), and off again
    // when leaving. See agent-theme.ts for why the values are gated rather than the rules.
    enableAgentTheme();
    this.destroyRef.onDestroy(() => disableAgentTheme());

    // selectTranslate waits for the async translation file (no raw-key flash) and re-emits on
    // language change. No preview/selection guard here, so a direct subscription is enough — no
    // toSignal + effect needed. (Deliberately the service call, not the translateSignal helper,
    // which would pick up any active provideTranslocoScope and resolve the key in the wrong scope.)
    this.transloco
      .selectTranslate(this.titleKey)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(title => this.applicationService.setTitle(title));

    // Connection lifecycle events bubbled from the Agent component — wire up toast notifications.
    const controller = new AbortController();

    document.addEventListener(
      "agent-reconnecting",
      (e: Event) => {
        const { retryCount, retryDelay } = (e as CustomEvent<AgentReconnectingDetail>).detail;
        notify.error(`Connection lost. Attempt (${retryCount}/${this.retryDelays.length})`, { duration: retryDelay });
      },
      { signal: controller.signal }
    );

    document.addEventListener("agent-reconnected", () => notify.success("Connected!", { duration: 2500 }), {
      signal: controller.signal
    });

    // Alternative: soft reconnect — re-establishes only the SignalR connection without a page reload.
    // The XState machine, conversation history, chatId, and all application state are fully preserved.
    //
    //   document.addEventListener('agent-connection-lost', (e: Event) => {
    //     const { instanceId } = (e as CustomEvent<AgentConnectionLostDetail>).detail;
    //     document.dispatchEvent(createAgentRetryConnectionEvent(instanceId));
    //   }, { signal: controller.signal });
    document.addEventListener(
      "agent-connection-lost",
      () => {
        notify.error("Could not connect to server. Please refresh the page to try again.", {
          action: { label: "Refresh", onClick: () => window.location.reload() },
          // 0, not Infinity: `sonner-a11y` spells "never closes on its own" as zero, and a
          // non-finite delay reaches a timer that fires straight away — the toast would flash and
          // vanish, exactly when the user needs it to stay.
          duration: 0,
          closeButton: true,
          // Interrupts the screen reader rather than queueing: the page is unusable until reloaded.
          important: true
        });
      },
      { signal: controller.signal }
    );

    this.destroyRef.onDestroy(() => controller.abort());

    this.notifications.notifications.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(notification => {
      switch (notification.type) {
        case "success":
          notify.success(notification.title);
          break;
        case "error":
          notify.error(notification.title);
          break;
        case "info":
          notify.info(notification.title);
          break;
        case "warning":
          notify.warning(notification.title);
          break;
      }
    });
  }
}
