# Project setup: complete files

Everything needed for a Galactik app to render correctly, as final files. Copy them, then adapt names and paths.

## Contents

- Install
- `.postcssrc.json` (project root)
- `src/styles.css`
- `src/index.html`
- `src/main.ts` and `src/app.config.ts`
- `src/app/theme.service.ts`
- Local development with linked libraries
- `angular.json`: no white flash in production builds

## Install

```bash
npm install @sinequa/galactik @angular/aria cn
npm install tailwindcss @tailwindcss/postcss postcss
```

Copy `assets/galactik-tokens.css` and `assets/galactik-tokens-dark.css` of this skill into `src/`. Also copy the Hanken Grotesk font files into `public/fonts/` (the Angular 18+ `public` folder, served at `/fonts/`) or use the web font import shown below.

**`assets` in `angular.json`, one rule**: the `@font-face` URL must match a folder that is listed in the `assets` array. `ng new` generates `"assets": [{ "glob": "**/*", "input": "public" }]`. Keep that entry (it serves `public/fonts/...` at `/fonts/...` and the favicon) and **add** `"src/assets"` when something else must be served under `/assets/` (for example Transloco files `src/assets/i18n/<lang>.json` in a Sinequa search app): `"assets": [{ "glob": "**/*", "input": "public" }, "src/assets"]`. Never replace the first entry with the second: the `public` files (fonts, favicon) would no longer be served. Verified on a dev server with both entries (`/fonts/HankenGrotesk-Variable-latin.woff2` and `/assets/i18n/fr.json` both 200); a font kept in `src/assets/fonts/` is served at `/assets/fonts/...` and its URL changes accordingly. `ng new` also generates `src/app/app.html`, `app.css` and `app.spec.ts` (a placeholder page): delete them and use an inline `template` as in the examples, otherwise the placeholder markup (and a spec asserting it) stays in the project. Make sure `angular.json` lists `src/styles.css` in the `styles` array of the build options (the default for a new app). Budgets: a new Angular 22 app ships with `initial` 500 kB (warning) / 1 MB (error) and `anyComponentStyle` 4 kB / 8 kB in the `production` configuration (checked in a generated `angular.json`). Galactik alone weighs about 0.75 MB raw in the verified app (warning only); an app that also bundles `@sinequa/atomic-angular` measured 1.61 MB raw, and with the default budgets the production build **fails** (verified: "Budget 1.00 MB was not met by 608.18 kB"). Raise the `initial` budget in the `production` block, for example to 2 MB (warning) and 3 MB (error), and leave `anyComponentStyle` as is.

## `.postcssrc.json` (project root)

**Create it at the ROOT of the project (next to `package.json` and `angular.json`), not in `src/`.** Angular looks for it there (not in `src/`); without it, Tailwind is not processed and every utility class is missing. Verified in a real build on 2026-10-28: without it `ng build` still succeeds with no error or warning, but the output stylesheet keeps the raw `@source` line and contains no utility class (`.flex` is absent).

```json
{ "plugins": { "@tailwindcss/postcss": {} } }
```

## `src/styles.css`

One rule decides the order: every `@import` comes before any other rule, the only things allowed before them being the `@layer` order statement (and `@charset`). So: `@layer` order, then all the `@import`s, then `@plugin` and `@source`, then `@font-face` and your own CSS.

```css
/* src/styles.css */
@layer theme, base, vendor, components, utilities;

/* Optional web font, instead of self-hosting (then delete the @font-face blocks below): */
/* @import url("https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;600;700&display=swap"); */

@import "tailwindcss";
/* Third-party CSS (an icon font, a calendar...) goes in the vendor layer: outside a layer it beats Tailwind
   utilities (a font that declares .sr-only / .not-sr-only would override them). */
/* @import "some-icon-font/css/all.css" layer(vendor); */
@import "./galactik-tokens.css";
@import "./galactik-tokens-dark.css";
/* Your own imports, brand overrides last: */
/* @import "./app-theme.css"; */

/* Only if you use the prose classes: */
/* @plugin "@tailwindcss/typography"; */

/* Required: Tailwind v4 ignores node_modules by default and the components embed their classes in the package JavaScript.
   Paths are relative to this file. If styles are missing, check this first. */
@source "../node_modules/@sinequa/galactik";
/* Sinequa search apps only: */
/* @source "../node_modules/@sinequa/atomic-angular"; */

/* The library does not load the font: without these blocks the app renders in the system font. */
@font-face { font-family: "Hanken Grotesk"; src: url("/fonts/HankenGrotesk-Regular.woff2") format("woff2"); font-weight: 400; font-style: normal; font-display: swap; }
@font-face { font-family: "Hanken Grotesk"; src: url("/fonts/HankenGrotesk-SemiBold.woff2") format("woff2"); font-weight: 600; font-style: normal; font-display: swap; }
@font-face { font-family: "Hanken Grotesk"; src: url("/fonts/HankenGrotesk-Bold.woff2") format("woff2"); font-weight: 700; font-style: normal; font-display: swap; }

/* Native controls, scrollbars and the canvas follow the chosen theme */
:root { color-scheme: light; }
:root.dark { color-scheme: dark; }

@layer base {
  body {
    background: var(--layer-page-layer);
    color: var(--font-primary-base);
    font-family: var(--family-base), var(--family-second), sans-serif;
  }
}
```

`@source "../node_modules/@sinequa/galactik"` verified in a real build on 2026-10-28: without that line the stylesheet is 24 kB instead of 170 kB and Button, InputGroup, Tabs, SelectMenu, Switch and Sidebar render unstyled (see the screenshots of the test app).

Font file names and the `/fonts/` path are yours to match. Hanken Grotesk is a free font (Google Fonts, SIL Open Font License); the token weights are 400, 600 and 700. Google Fonts serves ONE variable `woff2` per script subset (latin) that covers every weight: you do not need three static files, one block with `font-weight: 400 700;` is enough. Three ways were verified in a real build on 2026-10-28 (`document.fonts` loaded, Chrome `getPlatformFontsForNode` reports the custom Hanken Grotesk, not Arial; with an unknown family it falls back to Arial): the three `@font-face` blocks over local `woff2` files, one block over the variable file with `font-weight: 400 700`, and the commented `@import url("https://fonts.googleapis.com/...")` (the Angular build inlines it).

## `src/index.html`

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>My app</title>
  <base href="/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <!-- Lets the browser paint its own canvas, scrollbars and form controls in the OS scheme before the CSS loads
       (no white flash in the first frames). styles.css then pins color-scheme to the app's chosen theme. -->
  <meta name="color-scheme" content="light dark">
  <!-- Sets the dark class before anything is painted; same storage key as ThemeService. Keep it in <head>, before the stylesheets. -->
  <script>
    (function () {
      try {
        var mode = localStorage.getItem("theme");   // "light" | "dark" | "system" | null
        var dark = mode === "dark" || (mode !== "light" && matchMedia("(prefers-color-scheme: dark)").matches);
        if (dark) document.documentElement.classList.add("dark");
      } catch (e) {}
    })();
  </script>
</head>
<body>
  <app-root></app-root>
</body>
</html>
```

## `src/main.ts` and `src/app.config.ts`

```ts
// src/main.ts
import { bootstrapApplication } from "@angular/platform-browser";
import { App } from "./app/app";
import { appConfig } from "./app/app.config";

bootstrapApplication(App, appConfig).catch(err => console.error(err));
```

```ts
// src/app/app.config.ts
import { ApplicationConfig, inject, provideAppInitializer } from "@angular/core";
import { provideRouter } from "@angular/router";
import { provideCallable } from "@sinequa/galactik";
import { routes } from "./app.routes";
import { ThemeService } from "./theme.service";

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),                          // only if the app uses routerLink (Sidebar, Link): without routing delete this
                                                    // line and the `provideRouter` / `./app.routes` imports (that file does not exist then)
    provideCallable(),                              // required for createCallable(...).call(...); keep it first among the
                                                    // initializers, before any one that could open a dialog
    provideAppInitializer(() => void inject(ThemeService)),   // applies the dark class from the first render
  ],
};
```

Nothing else is needed for dialogs opened from code: no module, no host element, no `<router-outlet>`. The dialog component is mounted in `document.body` and must import its own Dialog parts. It resolves services from the root injector: a service provided only on a route or a component is not visible inside it unless you pass `{ injector }` in the call options. Without `provideCallable()`, `X.call(...)` throws "no injector available". The `App` root component must import what its template uses (`RouterOutlet`, Galactik components).

## `src/app/theme.service.ts`

SSR-safe: nothing touches `window`, `localStorage` or `matchMedia` on the server, and storage access is wrapped because it can throw (private mode, blocked storage). Not run in a server-rendering build here.

```ts
import { DOCUMENT, isPlatformBrowser } from "@angular/common";
import { computed, effect, inject, Injectable, PLATFORM_ID, signal } from "@angular/core";

export type ThemeMode = "light" | "dark" | "system";
const KEY = "theme";

@Injectable({ providedIn: "root" })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly media = this.browser ? matchMedia("(prefers-color-scheme: dark)") : null;

  readonly mode = signal<ThemeMode>(this.read());
  private readonly systemDark = signal(this.media?.matches ?? false);
  readonly isDark = computed(() => this.mode() === "dark" || (this.mode() === "system" && this.systemDark()));

  constructor() {
    this.media?.addEventListener("change", e => this.systemDark.set(e.matches));
    effect(() => {
      this.document.documentElement.classList.toggle("dark", this.isDark());
      this.write(this.mode());
    });
  }

  private read(): ThemeMode {
    if (!this.browser) return "system";
    try {
      const v = localStorage.getItem(KEY);
      return v === "light" || v === "dark" || v === "system" ? v : "system";
    } catch {
      return "system";
    }
  }

  private write(mode: ThemeMode): void {
    if (!this.browser) return;
    try {
      localStorage.setItem(KEY, mode);
    } catch {
      /* storage unavailable: the choice is simply not persisted */
    }
  }
}
```

A toggle button calls `theme.mode.set("dark")`, `"light"` or `"system"`. With SSR the server renders the light theme and the inline script in `index.html` plus the service fix the class in the browser (a flash is possible on server-rendered pages: not verified; the production-build flash above is verified).

## `angular.json`: no white flash in production builds

The inline script in `index.html` sets the `dark` class before anything paints, but a **production** `ng build` inlines the "critical" CSS into `index.html` and loads the real stylesheet asynchronously (`media="print"` swap). The inlined copy only keeps rules that match the static HTML, so it contains the light tokens and `body { background }` but **not** the `:root.dark` block: the first paint is light even though the class is `dark`, until `styles.css` arrives. Measured in a real build (stylesheet and script delayed by 1.5 s, first frame sampled): light background `rgb(249, 250, 251)` in all five OS/stored-theme combinations, including dark OS and stored dark. Turn the inlining off for the production configuration, which makes the stylesheet render-blocking:

```json
"configurations": { "production": { "optimization": { "styles": { "inlineCritical": false } } } }
```

(merge it into the existing `production` block; scripts stay minified: same bundle sizes). Same measurement afterwards: first frame `rgb(26, 31, 35)` for OS dark or light with stored dark or no storage and a dark OS, `rgb(249, 250, 251)` for stored light: no flash. `ng serve` is not affected (stylesheet linked synchronously).

## Local development with linked libraries

If the libraries are linked locally (`file:` dependency, `npm link`), set `"preserveSymlinks": true` in the `build` options of `angular.json` and in `compilerOptions` of `tsconfig.json`, otherwise the app loads two copies of Angular (error NG0203). Observed in a real production app, not verified here.
