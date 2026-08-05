import { inject, runInInjectionContext } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { getState } from "@ngrx/signals";
import { error, info, setGlobalConfig } from "@sinequa/atomic";
import { UserSettingsStore } from "@sinequa/atomic-angular";
import { focusGroupKeyUX, hiddenKeyUX, hotkeyKeyUX, jumpKeyUX, pressKeyUX, startKeyUX } from "keyux";
// datepicker i18n https://mymth.github.io/vanillajs-datepicker/#/i18n
import Datepicker from "vanillajs-datepicker/Datepicker";
// @ts-expect-error: missing types
import de from "vanillajs-datepicker/locales/de";
// @ts-expect-error: missing types
import fr from "vanillajs-datepicker/locales/fr";
import agent from "../node_modules/@sinequa/agent/package.json";
import atomic from "../node_modules/@sinequa/atomic/package.json";
import atomicAngular from "../node_modules/@sinequa/atomic-angular/package.json";
import galactik from "../node_modules/@sinequa/galactik/package.json";
import atomicUI from "../node_modules/@sinequa/ui/package.json";
import { AppComponent } from "./app2/app.component";
import { appConfig } from "./app2/app.config";
import { environment } from "./environments/environment";

Object.assign(Datepicker.locales, fr, de);

// Configures the client backing the whole application: `ATOMIC_CLIENT` resolves to it (app.config.ts
// deliberately provides no client of its own), and `@sinequa/agent` / `@sinequa/assistant` read this
// same object directly.
// `uiLanguage` is NOT set here: `bootstrapApp` keeps it on the interface language, so it follows the
// language the user picked instead of the "fr" this line used to hard-code.
setGlobalConfig(environment);

/**
 * keyux configuration
 */
startKeyUX(window, [hotkeyKeyUX(), focusGroupKeyUX(), pressKeyUX("is-pressed"), jumpKeyUX(), hiddenKeyUX()]);

bootstrapApplication(AppComponent, appConfig)
  .then(appRef => {
    // Set the dark mode class based on user settings
    runInInjectionContext(appRef.injector, () => {
      const { userTheme } = getState(inject(UserSettingsStore));
      const isDarkMode = userTheme === "dark" || (userTheme === "system" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
      document.documentElement.classList.toggle("dark", isDarkMode);
    });
  })
  .then(() => {
    info("atomic", atomic.version);
    info("atomic-angular", atomicAngular.version);
    info("galactik", galactik.version);
    info("ui", atomicUI.version);
    info("agent", agent.version);
  })
  .catch(err => {
    // this catch is triggered when the bootstrapApplication fails, for example when the appConfig is not valid
    error("bootstrapApplication error:", err);

    localStorage.setItem("errorMessage", JSON.stringify(err));
    // Redirect to the error page with the URL causing the error
    window.location.href = "assets/error/500.html";
  });
