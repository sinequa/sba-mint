import { Component, computed, effect, inject, Injector, input, model, untracked } from "@angular/core";
import { Router } from "@angular/router";
import { provideTranslocoScope, TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { error } from "@sinequa/atomic";
import { AGENT_INSTANCE_ID_VALUE } from "@pages/agent/agent.constants";
import { injectAtomicClient, AppStore, KeyboardShortcutsService, PrincipalStore, toDisplayParts, UserSettingsStore } from "@sinequa/atomic-angular";
import {
  ArrowRightFromBracketIcon,
  ArrowUpRightFromSquareIcon,
  DebugIcon,
  GearIcon,
  KbdComponent,
  KbdGroupComponent,
  MenuComponent,
  MenuContentComponent,
  MenuItemComponent,
  MenuTriggerDirective,
  QuestionCircleIcon,
  SIDEBAR_REF,
  SidebarItemDirective,
  SlidersIcon,
  SwitchComponent,
  TooltipDirective
} from "@sinequa/galactik";
import { injectTabletBreakpoint } from "@core/composables/inject-tablet-breakpoint";
import { AppModeService } from "@core/app-mode.service";
import { injectCurrentUrl } from "@core/utils/routing";
import { adminUrl, helpUrl } from "@core/utils/external-links";
import { openSettings } from "@core/utils/open-settings";
import { notifyLogout } from "@core/utils/audit";
import { isApplePlatform, SETTINGS_SHORTCUT_COMBOS } from "@core/utils/settings-shortcut";

@Component({
  selector: "sidebar-user-menu-content",
  imports: [
    MenuComponent,
    MenuContentComponent,
    MenuItemComponent,
    TranslocoPipe,
    DebugIcon,
    SwitchComponent,
    ArrowUpRightFromSquareIcon,
    TooltipDirective,
    ArrowRightFromBracketIcon,
    GearIcon,
    KbdComponent,
    KbdGroupComponent,
    QuestionCircleIcon,
    SlidersIcon,
    MenuTriggerDirective,
    SidebarItemDirective
  ],
  templateUrl: "./sidebar-user-menu.html",
  providers: [provideTranslocoScope("user-menu")]
})
export class SidebarUserMenuComponent {
  // Nom accessible du bouton [menuTrigger] : le contenu projeté (avatar aria-hidden + bloc
  // nom/e-mail) disparaît en sidebar réduite, laissant le bouton sans nom pour un lecteur d'écran.
  readonly ariaLabel = input<string>(undefined, { alias: "aria-label" });

  /** Whether the "Administration" entry is offered. */
  readonly isAdminOrDelegatedAdmin = input(true);

  private readonly sidebarRef = inject(SIDEBAR_REF, { optional: true });
  protected readonly isCollapsed = computed(() => this.sidebarRef?.collapsed() ?? false);

  private readonly injector = inject(Injector);
  private readonly client = injectAtomicClient();

  protected readonly principalStore = inject(PrincipalStore);
  private readonly router = inject(Router);
  private readonly userSettingsStore = inject(UserSettingsStore);
  private readonly appStore = inject(AppStore);
  private readonly transloco = inject(TranslocoService);
  private readonly isTabletOrMobile = injectTabletBreakpoint().isTabletOrMobile;

  private readonly currentUrl = injectCurrentUrl();
  readonly isAgentRoute = computed(() => this.currentUrl()?.startsWith("/chat") ?? false);
  agentInstanceId = AGENT_INSTANCE_ID_VALUE;
  private readonly appMode = inject(AppModeService);
  /** ES-34772: when search and agent live together, the agent debug switch is offered on every page. */
  private readonly coexist = computed(() => this.appMode.searchEnabled() && this.appMode.chatEnabled());
  allowAgent = computed(() => this.appStore.isAgentAllowed(this.agentInstanceId) && (this.isAgentRoute() || this.coexist()));
  // ES-33420: the debug panel isn't usable on touch viewports (iPad/mobile) — hide the toggle there
  allowAgentDebug = computed(() => this.allowAgent() && !this.isTabletOrMobile());

  /** The shortcut shown next to "Settings", as the keys read on this platform. */
  private readonly settingsCombo = SETTINGS_SHORTCUT_COMBOS[isApplePlatform() ? 1 : 0];
  protected readonly settingsShortcutKeys = toDisplayParts(this.settingsCombo, isApplePlatform() ? "apple" : "other");
  protected readonly settingsShortcutAria = this.settingsCombo;

  readonly debug = model(this.userSettingsStore.isDebugMode());

  constructor() {
    // persist the debug mode. The agent's runtime store follows the persisted preference from
    // `AgentLayoutComponent` (the library is only loaded with the `/chat` route).
    effect(() => {
      const debug = this.debug();
      untracked(() => {
        this.userSettingsStore.setDebugMode(debug).catch(err => error("set debug mode failed", err));
      });
    });
  }

  handleClick(e: string | undefined) {
    if (!e) return;

    switch (e) {
      case "agent-debug":
        this.debug.update(value => !value);
        break;
      case "settings":
        void openSettings(this.injector);
        break;
      case "administration":
        window.open(adminUrl(), "_blank", "noopener");
        break;
      case "help":
        window.open(helpUrl(this.transloco.getActiveLang()), "_blank", "noopener");
        break;
      case "about-sinequa":
        this.openSinequa();
        break;
      case "logout":
        this.handleLogout();
        break;
    }
  }

  handleLogout() {
    // Audited first, while the session cookie is still valid (ES-29560); a failed audit never blocks the logout.
    notifyLogout()
      .then(() => {
        this.client.configure({ userOverrideActive: false, userOverride: undefined });
        return this.client.auth.logout();
      })
      .then(redirectUrl => {
        if (redirectUrl) {
          window.location.href = redirectUrl;
        } else {
          this.router.navigate(["/logout"]);
        }
      })
      .catch(err => error("navigation to /logout failed", err));
  }

  openSinequa() {
    window.open("https://www.argonos.com/fr/plateforme/sinequa/", "_blank", "noopener");
  }
}
