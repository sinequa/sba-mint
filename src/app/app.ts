import { NgTemplateOutlet } from "@angular/common";
import { afterNextRender, Component, computed, DestroyRef, effect, inject, Injector, viewChild } from "@angular/core";
import { takeUntilDestroyed, toSignal } from "@angular/core/rxjs-interop";
import { NavigationEnd, Router, RouterOutlet } from "@angular/router";
import { TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { ApplicationStore, FeatureFlags, HistoryPanelComponent, KeyboardShortcutsService, Settings, UserSettingsStore } from "@sinequa/atomic-angular";
import { BreakpointObserverService, PanelLeftIcon, SidebarInsetDirective, SidebarTriggerDirective, TooltipDirective } from "@sinequa/galactik";
import { filter } from "rxjs";
import { HeaderExtrasService } from "@core/services/header-extras.service";
import { openSettings } from "@core/utils/open-settings";
import { SETTINGS_SHORTCUT_COMBOS } from "@core/utils/settings-shortcut";
import { injectCurrentUrl } from "../core/utils/routing";
import { AppModeService } from "@core/app-mode.service";
import { HistoryPanelService } from "./shell/history-panel/history-panel.service";
import { MainSidebarComponent } from "./shell/sidebar/sidebar";

@Component({
  selector: "app-root",
  imports: [
    RouterOutlet,
    MainSidebarComponent,
    HistoryPanelComponent,
    SidebarInsetDirective,
    SidebarTriggerDirective,
    PanelLeftIcon,
    TooltipDirective,
    TranslocoPipe,
    NgTemplateOutlet
  ],
  templateUrl: "./app.html"
})
export class AppComponent {
  private readonly transloco = inject(TranslocoService);
  private readonly userSettingsStore = inject(UserSettingsStore);
  private readonly applicationStore = inject(ApplicationStore);
  private readonly destroyRef = inject(DestroyRef);
  private readonly injector = inject(Injector);
  private readonly router = inject(Router);
  private readonly shortcuts = inject(KeyboardShortcutsService);
  protected readonly headerExtras = inject(HeaderExtrasService);
  protected readonly historyPanel = inject(HistoryPanelService);
  protected readonly appMode = inject(AppModeService);
  private readonly breakpointObserver = inject(BreakpointObserverService);

  /**
   * A search re-run from the history panel. Beside the sidebar the panel stays open (it is part of the
   * layout, the way a sidebar is); on mobile it is a sheet over the page, which has to give way to the results.
   */
  protected onHistorySearch(): void {
    if (this.breakpointObserver.isMobile()) this.historyPanel.close();
  }

  /** `MainSidebarComponent` itself exposes its `<Sidebar>` view child — chained here so the mobile
   * header's own trigger (a SIBLING of `<div><app-sidebar/></div>`, not a descendant of `<Sidebar>`)
   * can still reach it: `SIDEBAR_REF` only flows down the tree it's projected into. */
  private readonly appSidebar = viewChild(MainSidebarComponent);
  protected readonly appSidebarRef = computed(() => this.appSidebar()?.sidebarRef());

  private readonly currentUrl = injectCurrentUrl();
  // Active interface language. Every entry point that changes it (the two user menus and the
  // user-profile form in atomic-angular) goes through `TranslocoService.setActiveLang`, so
  // `langChanges$` is the single source of truth. `langChanges$` replays the current value on
  // subscription, so the initialValue is only a typing formality.
  private readonly activeLang = toSignal(this.transloco.langChanges$, { initialValue: this.transloco.getActiveLang() });
  // Routes that render without the application chrome (no sidebar): auth screens and the error page.
  protected readonly isChromelessRoute = computed(() => /^\/(login|logout|auth|error)/.test(this.currentUrl() ?? ""));

  /**
   * Cible du lien d'évitement. Un simple `href="#main-content"` déplace le défilement mais pas le
   * focus sur la plupart des navigateurs — et l'application utilise un routage à hash, où le
   * fragment déclencherait en plus une navigation. On pose donc le focus nous-mêmes.
   */
  protected focusMainContent(event: Event): void {
    event.preventDefault();
    const main = document.getElementById("main-content");
    main?.focus();
    main?.scrollIntoView({ block: "start" });
  }

  /**
   * A navigation that destroys the focused element (a link of the sidebar once the page is replaced...) leaves the focus on <body>: the next Tab restarts from
   * the top of the document and a screen reader announces nothing (WCAG 2.4.3). Once the new page is
   * rendered, the focus goes to <main> — unless something already holds it.
   *
   * The very first navigation is skipped: on load the first Tab stop must stay the skip link.
   */
  private restoreFocusAfterNavigation(): void {
    let firstNavigation = true;
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => {
        if (firstNavigation) {
          firstNavigation = false;
          return;
        }
        afterNextRender(
          () => {
            const active = document.activeElement;
            if (active && active !== document.body) return;
            document.getElementById("main-content")?.focus({ preventScroll: true });
          },
          { injector: this.injector }
        );
      });
  }

  constructor() {
    this.setupApplicationLanguage();
    this.restoreFocusAfterNavigation();
    this.applicationStore.updateReadyState(true);

    const controller = new AbortController();

    // Keep the `dark` class in sync with the persisted theme preference (ES-32024).
    //
    // The class must be applied REACTIVELY, not only once at bootstrap. On a credentials
    // logout → login the stores are re-initialized via `ApplicationService.initialize()` WITHOUT a
    // full page reload (logout does `router.navigate(['/logout'])`, not `location.href`), so the
    // one-shot toggle in `main.ts` never re-runs. Binding to `isDarkMode()` — which tracks the
    // persisted `userTheme` — guarantees the checked mode is always the applied one, on first
    // login, after re-login and after a user override.
    effect(() => {
      document.documentElement.classList.toggle("dark", this.userSettingsStore.isDarkMode());
    });

    // Keep `<html lang>` in sync with the interface language (RGAA 8.4, ES-32640).
    //
    // `index.html` ships a static `lang="en"` that only covers the bootstrap phase; it must not
    // stay "en" once the user picks another language, otherwise screen readers keep applying
    // English pronunciation rules to a French (or German) interface. The language can change
    // without a page reload — and, like the `dark` class above, it is also re-applied after a
    // credentials logout → login, which re-initializes the stores without reloading the page.
    effect(() => {
      document.documentElement.lang = this.activeLang();
    });

    // React to OS scheme changes only when the user defers to the system ("system" mode). In
    // explicit "dark"/"light" mode the user's choice wins and must not be overridden by the OS.
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener(
      "change",
      ({ matches }) => {
        if (this.userSettingsStore.userTheme?.() === "system") {
          document.documentElement.classList.toggle("dark", matches);
        }
      },
      { signal: controller.signal }
    );

    // Ctrl+Shift+F opens the feature-flags dialog. Chosen to avoid browser/OS conflicts: not bound by
    // Chrome/Firefox/Edge (unlike Ctrl+Shift+K = Firefox console), no AltGr (Ctrl+Alt) clash on AZERTY,
    // and not Alt+Shift (Windows keyboard-layout switch). The dialog gates its own content to admins,
    // so the shortcut stays unconditional here — non-admins just see the "admin only" notice.
    //
    // Registered rather than hand-rolled: it inherits the IME and AltGr guards, and shows up in the
    // shortcut help dialog on its own. `global` keeps it alive above a modal — it is a diagnostic
    // tool, and being unable to reach it because something is open would defeat the purpose.
    this.shortcuts.register(
      {
        combo: "Control+Shift+F",
        labelKey: "shortcuts.featureFlags",
        categoryKey: "shortcuts.title",
        global: true,
        run: () => void FeatureFlags.call()
      },
      { destroyRef: this.destroyRef }
    );

    // Alt+0 lists the shortcuts available here (the Keyboard shortcuts panel of the settings dialog). Same family as the zone shortcuts (Alt+digit),
    // compared by physical key so it holds on every layout, and free in every browser — Firefox's
    // own Alt+digit tab switching stops at 9.
    //
    // Shift+? is the second binding, for the convention. It costs nothing: with no modifier beyond
    // Shift it inherits the typing guard, so typing a "?" in the search box does not open it. It no
    // longer collides with the search field either — the libraries stopped advertising `shift+/`,
    // which was in any case a different key (`/` vs `?`) and never fired on a US layout.
    this.shortcuts.register(
      {
        combo: ["Alt+0", "Shift+?"],
        labelKey: "shortcuts.help",
        categoryKey: "shortcuts.title",
        global: true,
        run: () => void Settings.call({ panel: "shortcuts" })
      },
      { destroyRef: this.destroyRef }
    );

    // Ctrl+, (Cmd+, on a Mac) opens the settings — the convention of desktop applications. The user menu
    // advertises it next to its "Settings" entry. Registered here, with the others, so it holds as long
    // as the application does, whether or not the sidebar is rendered (the mobile one is a drawer).
    this.shortcuts.register(
      {
        combo: SETTINGS_SHORTCUT_COMBOS,
        labelKey: "shortcuts.settings",
        categoryKey: "shortcuts.title",
        run: () => void openSettings(this.injector)
      },
      { destroyRef: this.destroyRef }
    );

    this.destroyRef.onDestroy(() => controller.abort());
  }

  private setupApplicationLanguage() {
    if (this.userSettingsStore.language?.() === undefined) this.userSettingsStore.updateLanguage("en");

    this.transloco.setActiveLang(this.userSettingsStore.language?.() ?? "en");
  }
}
