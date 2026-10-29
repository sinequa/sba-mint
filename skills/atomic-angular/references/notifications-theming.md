# Notifications, session expiry and theming

Contents: Toast bridge (dependency-free example, real-app variant) - provideAtomicNotifications - toastInterceptorFn - Session expiry - Theming (optional) and dark mode.

## Toast bridge (required to see any toast)

The lib has no toast UI. Everything that notifies (bookmark added/removed, empty search warning, failed requests, session expiry) calls `notify.success|info|warning|error(message, options?)` from `@sinequa/atomic`. Verified in its source: that does `window.dispatchEvent(new CustomEvent("notification", { bubbles: true, cancelable: false, detail }))` with `detail = { type: "success" | "info" | "warning" | "error", message: string, options?: { duration?, description?, closeButton?, action?: { label, onClick }, important? } }` (type `NotificationEvent`, exported by `@sinequa/atomic`). Nothing in atomic-angular or galactik listens to it: the app does. Below is the ONE definition of the bridge used by the rest of this skill (`provideToastBridge()` in `setup.md` and `SKILL.md`). It is app code, dependency-free, in three small files.

```ts
// toast.service.ts
import { Injectable } from "@angular/core";
import type { NotificationEvent } from "@sinequa/atomic";

export type Toast = NotificationEvent & { id: number };

@Injectable({ providedIn: "root" })
export class ToastService {
  private nextId = 0;
  private sink?: (toast: Toast) => void;
  private readonly pending: Toast[] = [];          // toasts emitted before the toaster is mounted

  /** Called once by the environment initializer. The listener lives as long as the app. */
  listen(): void {
    window.addEventListener("notification", e => {
      const toast = { ...(e as CustomEvent<NotificationEvent>).detail, id: this.nextId++ };
      if (this.sink) this.sink(toast);
      else this.pending.push(toast);               // e.g. a start-up failure before <app-toaster> exists
    });
  }

  /** Called by <app-toaster>: receives the buffered toasts first, then the live ones. */
  attach(sink: (toast: Toast) => void): void {
    this.sink = sink;
    this.pending.splice(0).forEach(sink);
  }
}

// toast-bridge.ts
import { inject, provideEnvironmentInitializer } from "@angular/core";
export const provideToastBridge = () => provideEnvironmentInitializer(() => inject(ToastService).listen());
//   environment initializers run before the app initializers (bootstrapApp), so the listener exists before any failure.

// toaster.ts: mount <app-toaster closeLabel="..." /> once in the root template. Galactik tokens only (no raw colors).
import { Component, inject, input, signal } from "@angular/core";
const SURFACE: Record<string, string> = {
  error: "bg-(--bg-error-base-alt) text-(--font-error-base) border-(--stroke-error-base)",
  warning: "bg-(--bg-warning-base-alt) text-(--font-warning-base) border-(--stroke-warning-base)",
  success: "bg-(--bg-success-base-alt) text-(--font-success-base) border-(--stroke-success-base)",
  info: "bg-(--bg-info-base-alt) text-(--font-info-base) border-(--stroke-info-base)",
};
@Component({
  selector: "app-toaster",
  template: `
    <div class="fixed right-(--spacing-md) bottom-(--spacing-md) z-50 flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-(--spacing-2xs)">
      @for (t of toasts(); track t.id) {
        <div class="rounded-(--radius-sm) border p-(--spacing-xs) shadow-(--shadow-2) {{ surface(t.type) }}"
             [attr.role]="t.type === 'error' ? 'alert' : 'status'" [attr.data-type]="t.type">
          <p class="font-(--weight-semibold)">{{ t.message }}</p>
          @if (t.options?.description) { <p class="text-(length:--size-sm)">{{ t.options?.description }}</p> }
          <div class="mt-(--spacing-3xs) flex gap-(--spacing-xs) text-(length:--size-sm)">
            @if (t.options?.action; as a) { <button type="button" class="underline" (click)="a.onClick(); dismiss(t.id)">{{ a.label }}</button> }
            <button type="button" class="underline" (click)="dismiss(t.id)">{{ closeLabel() }}</button>
          </div>
        </div>
      }
    </div>`,
})
export class Toaster {
  readonly closeLabel = input("Close");   // pass your translated label: the text of the close button
  protected readonly toasts = signal<Toast[]>([]);
  constructor() {
    inject(ToastService).attach(toast => {
      this.toasts.update(list => [...list, toast]);
      const duration = toast.options?.duration ?? 4000;   // 4000 is this example's default; 0 = keep until closed
      if (duration > 0) setTimeout(() => this.dismiss(toast.id), duration);
    });
  }
  protected surface(type: string) { return SURFACE[type] ?? SURFACE["info"]; }
  protected dismiss(id: number) { this.toasts.update(list => list.filter(t => t.id !== id)); }
}
```

(The dismissal timer starts when a toast reaches the toaster, so buffered start-up toasts are not lost before they are seen. `important` is ignored here. Every token above exists in the galactik token file (checked against it, light and dark; the `--bg|--font|--stroke-<error|warning|success|info>-base(-alt)` families), and the same toaster was driven in a browser in a French demo app.)

Real production app variant (observed in a real app, not verified here): the same listener in an environment initializer, rendering through the `sonner-a11y` library (it renders inside a shadow root): `toast.config({ expand, visibleToasts: 10, toastOptions: { position, duration: 4000, closeButton, richColors: true } })`. `richColors: true` is required, otherwise every toast is grey. Because of the shadow root the `dark` class of `<html>` is not seen: a `MutationObserver` on the `<html>` class sets the toaster theme, colors are tuned with `--sonner-*` variables, and the a11y labels go through Transloco. `ngx-sonner` is another option the libs' sources mention; either way forward `detail.type`, `message` and `options` (`duration`, `description`, `closeButton`, `action`, `important`). Without any bridge, `provideAtomicNotifications()`, `provideSessionExpiry()` and `<bookmark-button>` show nothing. Convention used by the lib: `duration: 0` means "never closes" (`Infinity` is not valid for sonner-a11y: the timer fires at once); set `expiredDuration` of `provideSessionExpiry` to match your toaster.

## provideAtomicNotifications()

The library's official docs now state the same contract (checked in the working tree): only 400, 403, 500 and 503 raise a toast; every other failure (404, 429, 502, 504, network errors, anything on `api/v1/preview`) is silent; the channel is the atomic client's `requestFailed` event -> `notify.error` -> a `notification` `CustomEvent` on `window`; the library ships no toaster (the app provides the bridge above).

Subscribes to the client's `requestFailed` event and calls `notify.error` ONLY for statuses 400, 403, 500 and 503 (title `Error <status>`, description `<errorCodeText>: <message>`, `closeButton`, 5 s), plus a dedicated message for a rejected impersonation (401 with `errorCode` 6). A plain 401 raises nothing. Silenced: a 400 on `api/v2/user-profile`, any failure on `api/v1/preview` (the preview panel shows its own error). So 404, 429, 502, 504 and everything else are silent; network failures and timeouts raise no `requestFailed` event at all (it fires for HTTP responses only; `QueryService` still puts them in `$error`). It covers every request of the atomic client, not `HttpClient`. It only listens to the client of the injector it is registered in: register it again inside a `provideAtomicScope`. A component that gets `$error` from `QueryService` should still show its own error state; the toast does not replace it.

Verified in a browser (forced answers on `api/v1/query`, toast bridge of this page): 400, 403, 500 and 503 raise one `Error <status>` toast (description `Error <status>: <message>`); 404, 429, 502, 504, 401 and a real network failure (aborted request) raise none, while `queries.failure()` is set for all of them except 401 (the client's 401 recovery runs instead: no alert, no toast). Verified live too (read-only, Sinequa demo backend, 2026-10-28): an unknown query name (`?n=...`, server 500) gave one error toast plus the page's own alert, and an aborted request (network error) gave no toast but the alert. 400, 403 and 404 could not be provoked live without a write: mock only. A failed `bootstrapApp` (`api/v1/app` 500) shows its toast on the `/error` page (the bridge buffers toasts emitted before `<app-toaster>` mounts); a 500 on `usersettings` toasts and the app still starts.

To cover more statuses, add your own listener next to it (same event, same `notify`), for example in an environment initializer:

```ts
provideEnvironmentInitializer(() => {
  const client = injectAtomicClient();
  client.auth.on("requestFailed", ({ endpoint, status, error }) => {       // payload verified in @sinequa/atomic typings
    if ([404, 429, 502, 504].includes(status) && !endpoint.includes("api/v1/preview")) {
      notify.error(`Error ${status}`, { description: error.message, closeButton: true, duration: 5000 });
    }
  });
})
```

(`notify` from `@sinequa/atomic`.) The same can be done for `HttpClient` traffic with your own interceptor. With the default client (no `provideAtomicClient`) `injectAtomicClient()` returns the default client, which is the one `setGlobalConfig` configures.

## toastInterceptorFn

Same job for requests made with Angular `HttpClient` (typically `@sinequa/agent`, `@sinequa/assistant`, your own code): `provideHttpClient(withInterceptors([toastInterceptorFn]))`. The two cover disjoint request sets, so registering both gives one toast per failure, not two. The lib's own requests no longer use `HttpClient`, so most apps do not need it. Same exclusions as above (`audit.notify` passes through).

## Session expiry

`provideSessionExpiry(options?)` (after `provideAtomicNotifications`): a warning toast with an "Extend session" action shortly before expiry, an error toast with a "Sign in again" action when the session is lost. Options: `warnBeforeMs` (300000), `startupGraceMs` (5000, holds a warning already due at start-up until the interface language settled), `expiredDuration` (0), `onReconnect` (default `location.reload()`), `onExtend` (default: one `principal` request, then `onReconnect` if the expiry did not move). Needs `@sinequa/atomic >= 2.8`. Two signals: proactive (expiry read from the `|<epoch seconds>` suffix of the stored token, not a documented contract; no readable suffix means no advance warning) and reactive (the client's `sessionLost` event, not `unauthorized`). With OAuth/SAML/ambient SSO the client re-signs in by itself and the expired toast normally never shows. Texts: `session-expiry` Transloco scope, with built-in English fallback. A proxy-held session that lapses via cross-origin redirect is not detected. Register it again in a scope for a second backend.

## Theming (`ThemeStore`, optional: not needed for a standard galactik app) and dark mode

Colors and dark mode of a galactik app come from galactik CSS tokens (declared by the app: take `assets/galactik-tokens.css` from the `galactik` skill) and a `dark` class on `<html>`. `ThemeStore` is a separate, optional mechanism: predefined color themes applied as `--theme-<name>` CSS variables (HSL triplets like `219 97% 54%`, a light and a dark set) on an element, per named scope. Verified: it does not modify the galactik tokens and does not set the `dark` class; the only consumer of `--theme-*` inside the lib is the stylesheet of the workspaces custom elements (`workspace-elements/styles/lexiq-workspaces.css`). Skip it unless you use those elements or want your own `--theme-*` variables.

If needed: built-in theme `"Default"` (`THEMES`, type `Theme`; copy it to create one). Register custom themes before the body hook:

```ts
bootstrapApplication(App, appConfig)
  .then(app => withThemes(app, [myTheme]))
  .then(app => withThemeBodyHook(app, { scope: "application", theme: "Default" }))   // applies one scope to document.body
  .catch(err => console.error(err));
```

`ThemeStore`: `loadDefaultTheme(scope, dark?)`, `setCurrentTheme(scope, name, dark?)` (throws on an unregistered name), `setDarkMode(scope, dark)` (switches the light/dark variable set only), `scopes()`. Any other scope needs `[themeProvider]="scope"` (`ThemeProviderDirective`) on the element. UI: `<theme-selector scope>` and `<theme-toggle scope>`.

Dark mode of the page (app side, verified in the lib): the lib never applies the stored preference at start-up. `Settings.call({ panel: "appearance" })` saves the choice with `UserSettingsStore.setUserTheme("light" | "dark" | "system")` and toggles `dark` on `document.documentElement` only when the user changes it there. A real app therefore does, after bootstrap: `effect(() => document.documentElement.classList.toggle("dark", inject(UserSettingsStore).isDarkMode()))` (confirmed in a real app; `isDarkMode` resolves `"system"` through `matchMedia("(prefers-color-scheme: dark)")` at that moment), plus a `matchMedia` `change` listener so the `"system"` mode follows the OS. Because the class is set after the app bootstrapped (user settings come from the server), a white flash appears at start-up: an inline script in `index.html`, before Angular, can set the class from `prefers-color-scheme` (a guess: the stored choice is not known yet; example only). The Chart.js components observe the `dark` class of `<html>`.
