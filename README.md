# Sinequa Mint

A modern Angular 22 application boilerplate for building scalable, maintainable, and Sinequa-integrated web apps.

> This is the `release/11.15.0` line (Angular 22, `@sinequa/galactik`). Contributing? Start with [`CONTRIBUTING.md`](CONTRIBUTING.md).

---

## 📺 Introduction

- [Introduction video](https://vimeo.com/1025523759/82481a5803?share=copy)
- [Documentation website](https://sinequa.github.io/sba-mint/)

---

## 📁 Project Structure

```ascii
📁 src                 # Source folder
├── 📁 app             # Application shell only
│   ├── ⚙️ app.config.ts  # App configuration and providers
│   ├── 🧩 app.ts         # Root component
│   ├── 📝 app.html       # Root template (hosts main#main-content)
│   ├── 🗺️ routes.ts      # Application routes
│   └── 📁 shell          # Sidebar and shell dialogs
├── 📁 core            # Cross-cutting technical code (bootstrap, http, i18n, providers, registry, services, composables, spfx, utils)
├── 📁 pages           # One folder per page: home, search, agent, sitemap, widgets
├── 📁 shared          # Reusable UI without business logic (preview, cards, row grid)
├── 📁 styles          # Galactik tokens, brand theme and third-party CSS overrides
├── 📁 assets          # Static assets (images, SVGs, error pages, preview scripts, i18n)
├── 📁 environments    # Environment-specific configuration
├── 🎨 styles.css      # Global styles (Tailwind, custom CSS)
├── 🏠 index.html      # Main HTML entry point
├── 🚀 main.ts         # Angular bootstrap (main.spfx.ts for SharePoint Framework)
└── 🧩 polyfills.js    # Polyfills for browser compatibility
```

Path aliases: `@app/*`, `@core/*`, `@pages/*`, `@shared/*`, `@styles/*` (see `tsconfig.json`).

---

## 🧩 Libraries Used

- [`@sinequa/galactik`](https://www.npmjs.com/package/@sinequa/galactik): Sinequa's design system (UI components and tokens)
- [`@sinequa/atomic`](https://www.npmjs.com/package/@sinequa/atomic): Sinequa's core Atomic library (framework-agnostic logic, services, and utilities)
- [`@sinequa/atomic-angular`](https://www.npmjs.com/package/@sinequa/atomic-angular): Angular-specific Sinequa components and features
- [`@sinequa/agent`](https://www.npmjs.com/package/@sinequa/agent): the Agent chat (`/chat`), installed by the `postinstall` from the `latest_11.15.0` dist-tag

---

## 🚀 Getting Started

### Windows setup — line endings

This repo enforces LF line endings (`.gitattributes`, `.editorconfig`,
oxfmt/prettier are all configured `eol: lf` / `endOfLine: "lf"`). On Windows,
Git's own `core.autocrlf=true` default actively fights this — it rewrites LF
files back to CRLF on checkout, which then gets re-committed as CRLF the next
time you save, even with the pre-commit hook installed correctly. This has
already happened once in this repo's history (`package-lock.json`, commit
a6771c4a).

Before your first commit:

```sh
git config --global core.autocrlf false
```

(or `input` if you also work on Unix-style repos elsewhere).

### Install

```sh
npm ci
```

`@sinequa/*` packages come from `https://npm.sinequa.com` (see `.npmrc`). The `postinstall` script also
installs `@sinequa/agent` from the `latest_11.15.0` dist-tag (without saving it in `package.json`) and
extracts the scoped translations of the Sinequa libraries.

### Development Server

```sh
npm start
```

Navigate to [https://localhost:4200/](https://localhost:4200/). The dev server uses **HTTPS** with a
self-signed certificate, and routes are hash-based (for example `https://localhost:4200/#/search`). The app
reloads automatically on file changes. API calls are proxied to the backend set in `proxy.conf.json`.

### Code Scaffolding

```sh
ng generate component component-name
```

You can also use:

- `ng generate directive|pipe|service|class|guard|interface|enum`

### Build

```sh
npm run build
```

Build artifacts are stored in the `dist/` directory. `npm run build:spfx` builds the SharePoint Framework
bundle.

### Lint and format

```sh
npm run lint     # oxlint
npm run fmt      # oxfmt
```

The pre-commit hook runs `oxlint`, `oxfmt` (scripts, styles, JSON) and `prettier` (HTML) on staged files.
There is no test suite.

---

## 🧩 Features

- Angular 22 with Signals, Standalone Components and zoneless change detection
- Structure by layer: `app` (shell), `core`, `pages`, `shared`
- Sinequa integration (search, analytics, user settings)
- UI components and tokens from `@sinequa/galactik`, core logic from `@sinequa/atomic`, and Angular features from `@sinequa/atomic-angular`
- Agent chat page backed by `@sinequa/agent`
- State management with NgRx Signals and TanStack Query
- Internationalization with Transloco
- TailwindCSS 4 for utility-first styling
- Preview of converted documents, bookmarks, saved searches and collections
- Authentication and user management
- Optional SharePoint Framework build (`npm run spfx:enable`) and optional Assistant kit (`npm run assistant:enable`)

---

## 📚 Documentation

- [Full Documentation](https://sinequa.github.io/sba-mint/)

The documentation source lives in `docs/`. The site that renders and publishes it (Fumadocs on React
Router, built as a static SPA) lives in its own repository, `mint-docs`, which fetches `docs/` from here
at build time, together with the `atomic`, `atomic-angular` and `galactik` documentation. `npm run docs:check`
runs the content and link checks on `docs/`.

Useful entry points in the source:

- [Getting started](docs/mint/start/index.mdx) — install, run, connect a backend
- [Reference](docs/mint/reference/index.mdx) — environment keys, injection tokens, CSS tokens, library versions
- [Contributing](docs/mint/contributing/index.mdx) — changing Mint itself

---

## 🛠️ Technical Stack

- **Framework:** Angular 22, TypeScript 6
- **State Management:** NgRx Signals, TanStack Query
- **UI Libraries:** @sinequa/galactik, @sinequa/atomic, @sinequa/atomic-angular, Angular CDK
- **Internationalization:** Transloco
- **Styling:** TailwindCSS 4, CSS
- **Linting & Formatting:** oxlint, oxfmt, Prettier (HTML only)
- **Build Tools:** Angular CLI
- **Other:** Husky (git hooks), lint-staged, Changesets (changelog), sonner-a11y, RxJS

---

## 🛠️ Further Help

- [Angular CLI Overview and Command Reference](https://angular.dev/cli)
- [Sinequa Documentation](https://doc.sinequa.com/)

---

## 📞 Contact Us

Interested in Sinequa?  
Contact us by [email](mailto:info@sinequa.com) or visit our [contact page](https://www.sinequa.com/contact/) and [website](https://www.sinequa.com).

---

© Sinequa. Distributed under the terms of the [MIT license](license.txt).
