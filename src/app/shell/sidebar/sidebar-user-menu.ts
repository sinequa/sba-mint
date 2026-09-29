import { NgComponentOutlet } from "@angular/common";
import { Component, computed, effect, inject, input, Injector, model, signal, Type, untracked } from "@angular/core";
import { Router } from "@angular/router";
import { Placement } from "@floating-ui/dom";
import { provideTranslocoScope, TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { getState } from "@ngrx/signals";
import { AGENT_INSTANCE_ID, AgentsStore } from "@sinequa/agent";
import { error } from "@sinequa/atomic";
import {
  injectAtomicClient,
  AppStore,
  OverrideUser,
  PrincipalStore,
  ResetUserSettings,
  UserOverrideService,
  UserProfile,
  UserSettingsStore
} from "@sinequa/atomic-angular";
import {
  MenuComponent,
  MenuContentComponent,
  MenuItemComponent,
  MenuTriggerDirective,
  SIDEBAR_REF,
  SidebarItemDirective,
  SubMenuComponent,
  SwitchComponent
} from "@sinequa/galactik";
import {
  ArrowRightFromBracketIcon,
  ArrowUpRightFromSquareIcon,
  BreakpointObserverService,
  CheckIcon,
  ChevronRightIcon,
  DebugIcon,
  DesktopIcon,
  FlagEnglishIcon,
  FlagFrenchIcon,
  FlagGermanIcon,
  KeyIcon,
  MoonIcon,
  PaletteIcon,
  SunBrightIcon,
  TooltipDirective,
  TrashIcon,
  UserIcon,
  UserSecretIcon
} from "@sinequa/ui";
import { injectTabletBreakpoint } from "@core/composables/inject-tablet-breakpoint";
import { injectCurrentUrl } from "@core/utils/routing";

const THEME = ["light", "dark", "system"] as const;
type Theme = (typeof THEME)[number];

const SUPPORTED_LANGUAGES = ["en", "fr", "de"] as const;
type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

const isTheme = (value: string): value is Theme => THEME.includes(value as Theme);
const isSupportedLanguage = (value: string): value is SupportedLanguage => SUPPORTED_LANGUAGES.includes(value as SupportedLanguage);

@Component({
  selector: "sidebar-user-menu-content",
  imports: [
    MenuComponent,
    MenuContentComponent,
    MenuItemComponent,
    TranslocoPipe,
    ChevronRightIcon,
    NgComponentOutlet,
    DebugIcon,
    SwitchComponent,
    UserIcon,
    ArrowUpRightFromSquareIcon,
    KeyIcon,
    ArrowRightFromBracketIcon,
    UserSecretIcon,
    CheckIcon,
    PaletteIcon,
    TrashIcon,
    SubMenuComponent,
    MenuTriggerDirective,
    SidebarItemDirective,
    TooltipDirective
  ],
  templateUrl: "./sidebar-user-menu.html",
  providers: [provideTranslocoScope("user-menu")]
})
export class SidebarUserMenuComponent {
  // Nom accessible du bouton [menuTrigger] : le contenu projeté (avatar aria-hidden + bloc
  // nom/e-mail) disparaît en sidebar réduite, laissant le bouton sans nom pour un lecteur d'écran.
  readonly ariaLabel = input<string>(undefined, { alias: "aria-label" });

  private readonly sidebarRef = inject(SIDEBAR_REF, { optional: true });
  protected readonly isCollapsed = computed(() => this.sidebarRef?.collapsed() ?? false);

  AllThemes: { name: Theme; icon: Type<unknown> }[] = [
    { name: "light", icon: SunBrightIcon },
    { name: "dark", icon: MoonIcon },
    { name: "system", icon: DesktopIcon }
  ] as const;

  AllLanguages: { code: SupportedLanguage; label: string; icon: Type<unknown> }[] = [
    { code: "en", label: "English", icon: FlagEnglishIcon },
    { code: "fr", label: "Français", icon: FlagFrenchIcon },
    { code: "de", label: "Deutsch", icon: FlagGermanIcon }
  ] as const;

  private readonly injector = inject(Injector);
  private readonly client = injectAtomicClient();
  private readonly userOverride = inject(UserOverrideService);

  protected readonly principalStore = inject(PrincipalStore);
  protected readonly agentsStore = inject(AgentsStore);
  private readonly router = inject(Router);
  private readonly userSettingsStore = inject(UserSettingsStore);
  private readonly appStore = inject(AppStore);
  private readonly transloco = inject(TranslocoService);
  private readonly breakpointService = inject(BreakpointObserverService);
  private readonly isTabletOrMobile = injectTabletBreakpoint().isTabletOrMobile;

  private readonly currentUrl = injectCurrentUrl();
  readonly isAgentRoute = computed(() => this.currentUrl()?.startsWith("/chat") ?? false);
  agentInstanceId = inject(AGENT_INSTANCE_ID);
  allowAgent = computed(() => this.appStore.isAgentAllowed(this.agentInstanceId) && this.isAgentRoute());
  // ES-33420: the debug panel isn't usable on touch viewports (iPad/mobile) — hide the toggle there
  allowAgentDebug = computed(() => this.allowAgent() && !this.isTabletOrMobile());

  /**
   * Determines whether password change functionality should be enabled for the current user.
   *
   * This computed property evaluates two conditions:
   * - The application must be configured to use credentials authentication
   * - The password change feature must be explicitly enabled in the application settings
   *
   * @returns True if both credential authentication is enabled and the password change feature is allowed, false otherwise
   */
  readonly allowChangePassword = computed(() => {
    if (this.enabledUserProfile()) return false;
    const useCredentials = this.client.config.authMode?.kind === "credentials";
    const { allowChangePassword = false } = this.appStore.general()?.features || {};
    const { editablePartition } = getState(this.principalStore);
    return allowChangePassword && useCredentials && editablePartition;
  });

  readonly enabledUserProfile = computed(() => this.appStore.general()?.features?.userProfile?.enabled);
  readonly allowUserOverride = computed(() => this.principalStore.allowUserOverride());
  readonly isOverridingUser = computed(() => this.principalStore.isOverridingUser());

  readonly currentActiveLang = signal(this.transloco.getActiveLang());
  readonly currentTheme = computed(() => this.userSettingsStore.userTheme());
  readonly debug = model(this.userSettingsStore.isDebugMode());

  // Submenu placement (theme, language). The trigger sits in the sidebar footer, flush with the
  // LEFT edge of the viewport — "left-start" opened the submenu into that same edge, with nowhere
  // to go, instead of out into the main content area.
  readonly menuPosition = computed<Placement>(() => (this.breakpointService.isMobile() ? "bottom-start" : "right-start"));

  constructor() {
    // enable agent's debug mode
    effect(() => {
      const debug = this.debug();
      // ES-33420: debug mode isn't usable on touch viewports (iPad/mobile) — force it off in the
      // agent's runtime store regardless of the persisted preference, without overwriting that
      // preference itself (it must come back as-is once the viewport widens again).
      this.agentsStore.setDebugEnabled(debug && !this.isTabletOrMobile());
      untracked(() => {
        this.userSettingsStore.setDebugMode(debug).catch(err => error("set debug mode failed", err));
      });
    });
  }

  handleClick(e: string | undefined) {
    if (!e) return;

    // Thèmes et langues sont testés par appartenance aux tableaux qui alimentent les sous-menus :
    // une entrée ajoutée à AllThemes / AllLanguages est prise en compte ici sans modification.
    if (isTheme(e)) {
      this.switchTheme(e);
      return;
    }
    if (isSupportedLanguage(e)) {
      this.changeLanguage(e);
      return;
    }

    switch (e) {
      case "agent-debug":
        this.debug.update(value => !value);
        break;
      case "profile":
        UserProfile.call(undefined, { injector: this.injector });
        break;
      case "reset-user-settings":
        ResetUserSettings.call(undefined, { injector: this.injector });
        break;
      case "override-user":
        OverrideUser.call(undefined, { injector: this.injector });
        break;
      case "revert-override-user":
        this.userOverride.override();
        break;
      case "about-sinequa":
        this.openSinequa();
        break;
      case "change-password":
        this.onChangePassword();
        break;
      case "logout":
        this.handleLogout();
        break;
    }
  }

  changeLanguage(lang: string) {
    this.userSettingsStore.updateLanguage(lang).catch(err => error("update langugage failed", err));

    if (this.transloco.getActiveLang() !== lang) {
      this.transloco.setActiveLang(lang);
      this.currentActiveLang.set(lang);
    }
  }

  switchTheme(mode: Theme) {
    const userTheme = mode === "dark" || (mode === "system" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.classList.toggle("dark", userTheme);
    this.userSettingsStore.setUserTheme(mode).catch(err => error("set user theme failed", err));
  }

  onChangePassword() {
    this.router.navigate(["/auth", "changepassword"]).catch(err => error("navigation to /auth failed", err));
  }

  handleLogout() {
    this.client.configure({ userOverrideActive: false, userOverride: undefined });
    this.client.auth
      .logout()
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
    window.open("https://sinequa.com", "_blank", "noopener");
  }
}
