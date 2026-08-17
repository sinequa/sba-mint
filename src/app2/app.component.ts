import { afterNextRender, Component, DestroyRef, computed, effect, inject } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { RouterOutlet } from "@angular/router";
import { TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { LoggerService } from "@sinequa/agent";
import {
  ApplicationStore,
  FeatureFlags,
  KeyboardShortcutsDialog,
  KeyboardShortcutsService,
  MultiSelectionToolbarComponent,
  UserSettingsStore
} from "@sinequa/atomic-angular";
import { SidebarInsetComponent, SidebarProviderComponent, SidebarTriggerComponent } from "@sinequa/ui";
import { QueryClient } from "@tanstack/angular-query-experimental";
import { ExternalToast, NgxSonnerToaster, toast } from "ngx-sonner";
import { MainSidebarComponent } from "./components/sidebar";
import { UnderDevelopment } from "./components/under-development.dialog";
import { injectCurrentUrl } from "../utils/routing";

@Component({
  selector: "app-root",
  imports: [
    RouterOutlet,
    MainSidebarComponent,
    NgxSonnerToaster,
    MultiSelectionToolbarComponent,
    SidebarProviderComponent,
    SidebarInsetComponent,
    SidebarTriggerComponent,
    TranslocoPipe
  ],
  providers: [LoggerService],
  templateUrl: "./app.component.html"
})
export class AppComponent {
  private readonly transloco = inject(TranslocoService);
  private readonly userSettingsStore = inject(UserSettingsStore);
  private readonly applicationStore = inject(ApplicationStore);
  private readonly destroyRef = inject(DestroyRef);
  private readonly queryClient = inject(QueryClient);
  private readonly shortcuts = inject(KeyboardShortcutsService);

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

  constructor() {
    this.setupApplicationLanguage();
    this.applicationStore.updateReadyState(true);

    // Avertissement « application en cours de développement » affiché une fois au démarrage.
    // `?noDevNotice` le supprime : la modale pose un overlay et piège le focus pendant 10 s, ce qui
    // rend la page inauditable par un outil automatisé (audit a11y, e2e). Le test porte sur `href`
    // et non sur `search`, l'application pouvant être servie avec un routage à hash.
    afterNextRender(() => {
      if (!/[?&]noDevNotice\b/.test(location.href)) void UnderDevelopment.call();
    });

    const controller = new AbortController();

    // Listen for custom notifications and display them using ngx-sonner
    addEventListener(
      "notification",
      (event: Event) => {
        const customEvent = event as CustomEvent<{
          type: "success" | "warning" | "info" | "error";
          title?: string;
          message: string;
          options?: ExternalToast;
        }>;
        const { type, message, options } = customEvent.detail;
        toast[type](message, options);
      },
      { signal: controller.signal }
    );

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

    // Alt+0 lists the shortcuts available here. Same family as the zone shortcuts (Alt+digit),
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
        run: () => void KeyboardShortcutsDialog.call()
      },
      { destroyRef: this.destroyRef }
    );

    this.destroyRef.onDestroy(() => controller.abort());
  }

  private setupApplicationLanguage() {
    if (this.userSettingsStore.language?.() === undefined) this.userSettingsStore.updateLanguage("en");

    this.transloco.setActiveLang(this.userSettingsStore.language?.() ?? "en");
  }

  onUpdatedCollections(): void {
    this.queryClient.invalidateQueries();
  }
}
