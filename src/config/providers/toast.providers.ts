import { DestroyRef, EnvironmentProviders, inject, makeEnvironmentProviders, provideEnvironmentInitializer } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { TranslocoService } from "@jsverse/transloco";
import { NotificationEvent } from "@sinequa/atomic";
import { switchMap } from "rxjs";
import toast from "sonner-a11y";

/**
 * `sonner-a11y` is plain JavaScript: it writes to `document.body` and renders into a shadow root, so
 * it has no component, no template and nothing to declare in a template. This file is the whole
 * integration — the single place in Mint that imports the library. Everything else raises toasts
 * through `notify` from `@sinequa/atomic`, whose `CustomEvent` this module listens to.
 *
 * The package only exports `toast`; its types are not exported, so anything we need is derived from
 * the function itself.
 *
 * The payload type comes from `@sinequa/atomic`, the side that emits it, rather than being restated
 * here: assigning its `options` straight into the library's own parameter is what makes the compiler
 * check that the two option shapes still line up. The day `NotificationsEventOptions` grows a field
 * the library does not accept, this file stops compiling instead of dropping it at runtime.
 */
type NotificationCustomEvent = CustomEvent<NotificationEvent>;

/**
 * Transposed from the `<ngx-sonner-toaster>` this replaces. Two things moved: `position`,
 * `closeButton`, `richColors` and `duration` live inside `toastOptions` rather than at the root, and
 * `richColors` is now required — without it every toast paints with the neutral palette whatever its
 * type, and the severity tokens of `src/styles/sonner-tokens.css` stay inert.
 *
 * `duration` is stated rather than left to the library's 3000: `ngx-sonner` defaulted to 4000 and
 * nothing in Mint overrode it, so this keeps the timings users are used to.
 */
const BASE_CONFIG = {
  expand: true,
  visibleToasts: 10,
  toastOptions: {
    position: "bottom-right",
    duration: 4000,
    // RGAA 13.11: without a close button a toast can only be dismissed by swiping, and a complex
    // gesture must have a simple equivalent. `sonner-a11y` also answers it from the keyboard, with
    // Delete on the focused toast, but the pointer still needs its own target.
    closeButton: true,
    richColors: true
  }
} as const satisfies Parameters<typeof toast.config>[0];

/**
 * Screen-reader vocabulary: the region's accessible name, the close and action button labels, and the
 * visually hidden severity prefix read before each title. The shipped defaults are English, and they
 * are read out loud, so they have to follow the interface language like any other label.
 *
 * Re-read from the configuration on every toast creation, so reconfiguring is enough for the toasts
 * that come after.
 */
function applyLabels(transloco: TranslocoService): void {
  const t = (key: string) => transloco.translate(key);

  // `config()` merges, so this passes labels only: the theme and the base options above survive.
  toast.config({
    a11y: {
      labels: {
        region: t("toast.region"),
        close: t("toast.close"),
        action: t("toast.action"),
        types: {
          success: t("toast.type.success"),
          error: t("toast.type.error"),
          info: t("toast.type.info"),
          warning: t("toast.type.warning"),
          loading: t("toast.type.loading")
        }
      }
    }
  });
}

/**
 * The toasts live in a shadow root, so the `dark` class on `<html>` cannot reach them — the theme is
 * an option, not a class. We mirror the class rather than recomputing the preference: it is the
 * applied truth, maintained by `app.component.ts` for the persisted `userTheme` AND by its
 * `prefers-color-scheme` listener for "system" mode. `UserSettingsStore.isDarkMode()` is a computed
 * that reads `matchMedia` non-reactively, so an effect on it alone would miss an OS-level change.
 */
function applyTheme(): void {
  toast.config({ theme: document.documentElement.classList.contains("dark") ? "dark" : "light" });
}

export function provideToasts(): EnvironmentProviders {
  return makeEnvironmentProviders([
    // Eager: the notification bridge below has to be listening before anything can fail, and
    // configuring up front also creates the announcement region well before the first toast, which
    // is what makes sure the screen reader has registered it when the first message lands.
    provideEnvironmentInitializer(() => {
      const transloco = inject(TranslocoService);
      const destroyRef = inject(DestroyRef);

      toast.config(BASE_CONFIG);
      applyTheme();

      const observer = new MutationObserver(applyTheme);
      observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
      destroyRef.onDestroy(() => observer.disconnect());

      // `langChanges$` replays the current language on subscription, so this both applies the initial
      // labels and keeps them in step afterwards. The interleaved `load()` matters: `langChanges$`
      // emits as soon as the language changes, before its file is available, and translating then
      // would write unresolved keys into the region's accessible name.
      //
      // Toasts already on screen keep the language they were born in — the severity prefix is written
      // into the DOM at creation. We deliberately do NOT dismiss them on a language change: one of
      // them is the permanent "connection lost" toast carrying a Refresh action, and losing an
      // actionable message costs the user more than a stale hidden prefix.
      transloco.langChanges$
        .pipe(
          switchMap(lang => transloco.load(lang)),
          takeUntilDestroyed(destroyRef)
        )
        .subscribe(() => applyLabels(transloco));

      const controller = new AbortController();

      // The bridge from `notify` (`@sinequa/atomic`) to the library. `NotificationsEventOptions`
      // matches the library's options term for term — `duration`, `description`, `closeButton`,
      // `action`, `important` — so the payload is forwarded as it stands.
      addEventListener(
        "notification",
        (event: Event) => {
          const { type, message, options } = (event as NotificationCustomEvent).detail;
          toast[type](message, options);
        },
        { signal: controller.signal }
      );

      destroyRef.onDestroy(() => controller.abort());
    })
  ]);
}
