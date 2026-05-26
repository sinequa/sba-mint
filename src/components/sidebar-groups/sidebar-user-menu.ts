import { Menu } from "@angular/aria/menu";
import { NgComponentOutlet } from "@angular/common";
import {
  Component,
  computed,
  effect,
  inject,
  model,
  signal,
  Type,
  untracked,
  viewChild
} from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Router } from "@angular/router";
import { Placement } from "@floating-ui/dom";

import {
  MenuComponent,
  MenuContentComponent,
  MenuItemComponent,
  MenuTriggerDirective,
  SubMenuComponent
} from "@galactik/angular";
import { provideTranslocoScope, TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { getState } from "@ngrx/signals";
import { AGENT_INSTANCE_ID, AgentsStore } from "@sinequa/agent";
import { error, globalConfig, logout, setGlobalConfig } from "@sinequa/atomic";
import {
  AppStore,
  OverrideUserDialogComponent,
  PrincipalStore,
  ResetUserSettingsDialogComponent,
  UserProfileDialog,
  UserSettingsStore
} from "@sinequa/atomic-angular";
import {
  ArrowRightFromBracketIcon,
  ArrowUpRightFromSquareIcon,
  BreakpointObserverService,
  CheckIcon,
  ChevronRightIcon,
  DebugIcon,
  DesktopIcon,
  FlagEnglishIconComponent,
  FlagFrenchIconComponent,
  KeyIcon,
  MoonIcon,
  PaletteIcon,
  Separator,
  SunBrightIcon,
  SwitchComponent,
  TrashIcon,
  UserIcon,
  UserSecretIcon
} from "@sinequa/ui";
import { injectCurrentUrl } from "../../utils/routing";

const THEME = ["light", "dark", "system"] as const;
type Theme = (typeof THEME)[number];

const SUPPORTED_LANGUAGES = ["en", "fr"] as const;
type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

@Component({
  selector: "sidebar-user-menu-content",
  imports: [
    FormsModule,
    Menu,
    MenuComponent,
    MenuContentComponent,
    MenuItemComponent,
    TranslocoPipe,
    ChevronRightIcon,
    Separator,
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
    UserProfileDialog,
    OverrideUserDialogComponent,
    ResetUserSettingsDialogComponent
],
  templateUrl: "./sidebar-user-menu.html",
  providers: [provideTranslocoScope("user-menu")]
})
export class SidebarUserMenuComponent {
  AllThemes: { name: Theme; icon: Type<unknown> }[] = [
    { name: "light", icon: SunBrightIcon },
    { name: "dark", icon: MoonIcon },
    { name: "system", icon: DesktopIcon }
  ] as const;

  AllLanguages: { code: SupportedLanguage; label: string; icon: Type<unknown> }[] = [
    { code: "en", label: "English", icon: FlagEnglishIconComponent },
    { code: "fr", label: "Français", icon: FlagFrenchIconComponent }
  ] as const;

  readonly userProfileDialog = viewChild(UserProfileDialog);
  readonly overrideUserDialog = viewChild(OverrideUserDialogComponent);
  readonly resetUserSettingsDialog = viewChild(ResetUserSettingsDialogComponent);

  protected readonly principalStore = inject(PrincipalStore);
  protected readonly agentsStore = inject(AgentsStore);
  private readonly router = inject(Router);
  private readonly userSettingsStore = inject(UserSettingsStore);
  private readonly appStore = inject(AppStore);
  private readonly transloco = inject(TranslocoService);
  private readonly breakpointService = inject(BreakpointObserverService);

  private readonly currentUrl = injectCurrentUrl();
  readonly isAgentRoute = computed(() => this.currentUrl()?.startsWith("/chat") ?? false);
  agentInstanceId = inject(AGENT_INSTANCE_ID);
  allowAgent = computed(() => this.appStore.isAgentAllowed(this.agentInstanceId) && this.isAgentRoute());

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
    const { useCredentials } = globalConfig;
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

  readonly menuPosition = computed<Placement>(() =>
    this.breakpointService.isMobile() ? "bottom-start" : "left-start"
  );

  constructor() {
    // enable agent's debug mode
    effect(() => {
      const debug = this.debug();
      this.agentsStore.setDebugMessages(debug);
      untracked(() => {
        this.userSettingsStore.setDebugMode(debug).catch((err) => error("set debug mode failed", err));
      });
    });
  }

  handleClick(e: string | undefined) {
    switch (e) {
      case "light":
      case "dark":
      case "system":
        this.switchTheme(e);
        break;
      case "en":
      case "fr":
        this.changeLanguage(e);
        break;
      case "profile":
        this.userProfileDialog()?.open();
        break;
      case "reset-user-settings":
        this.resetUserSettingsDialog()?.open();
        break;
      case "override-user":
        this.overrideUserDialog()?.open();
        break;
      case "revert-override-user":
        this.overrideUserDialog()?.handleOverrideUser();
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
    this.userSettingsStore.updateLanguage(lang).catch((err) => error("update langugage failed", err));

    if (this.transloco.getActiveLang() !== lang) {
      this.transloco.setActiveLang(lang);
      this.currentActiveLang.set(lang);
    }
  }

  switchTheme(mode: Theme) {
    const userTheme =
      mode === "dark" ||
      (mode === "system" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.classList.toggle("dark", userTheme);
    this.userSettingsStore.setUserTheme(mode).catch((err) => error("set user theme failed", err));
  }

  onChangePassword() {
    this.router.navigate(["/auth", "changepassword"]).catch((err) => error("navigation to /auth failed", err));
  }

  handleLogout() {
    setGlobalConfig({ userOverrideActive: false, userOverride: undefined });
    logout()
      .then((redirectUrl) => {
        if (redirectUrl) {
          window.location.href = redirectUrl;
        } else {
          this.router.navigate(["/logout"]);
        }
      })
      .catch((err) => error("navigation to /logout failed", err));
  }

  openSinequa() {
    window.open("https://sinequa.com", "_blank", "noopener");
  }
}
