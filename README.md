# Sinequa Mint

A modern Angular 20+ application boilerplate for building scalable, maintainable, and Sinequa-integrated web apps.

---

## 📺 Introduction

- [Introduction video](https://vimeo.com/1025523759/82481a5803?share=copy)
- [Documentation website](https://sinequa.github.io/sba-mint/)

---

## 📁 Project Structure

```ascii
📁 src                 # Source folder
├── 📁 app             # Main application folder (components, pages, config, routes)
│   ├── 📁 components  # App-specific reusable components
│   ├── 📁 pages       # Page-level components (home, search, widgets, etc.)
│   ├── 📁 registry    # Document type registry and related logic
│   ├── 🏷️ tokens.ts   # App-wide tokens
│   ├── ⚙️ app.config.ts      # App configuration and providers
│   ├── 🧩 app.component.ts   # Root component logic
│   ├── 📝 app.component.html # Root component template
│   ├── 🗺️ routes.ts          # Application routes
│   └── 🌐 transloco-loader.ts# i18n loader
├── 📁 assets          # Static assets (images, SVGs, error pages, preview scripts, i18n)
├── 📁 environments    # Environment-specific configuration
├── 🎨 styles.css      # Global styles (Tailwind, custom CSS)
├── 🏠 index.html      # Main HTML entry point
├── 🚀 main.ts         # Angular bootstrap
└── 🧩 polyfills.js    # Polyfills for browser compatibility
```

---

## 🧩 Libraries Used

- [`@sinequa/galactik`](https://www.npmjs.com/package/@sinequa/galactik): Sinequa's design system (UI components and tokens)
- [`@sinequa/atomic`](https://www.npmjs.com/package/@sinequa/atomic): Sinequa's core Atomic library (framework-agnostic logic, services, and utilities)
- [`@sinequa/atomic-angular`](https://www.npmjs.com/package/@sinequa/atomic-angular): Angular-specific Sinequa components and features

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

### Development Server

```sh
ng serve
```

Navigate to [http://localhost:4200/](http://localhost:4200/). The app reloads automatically on file changes.

### Code Scaffolding

```sh
ng generate component component-name
```

You can also use:

- `ng generate directive|pipe|service|class|guard|interface|enum|module`

### Build

```sh
ng build
```

Build artifacts are stored in the `dist/` directory.

---

## 🧩 Features

- Angular 20+ with Signals and Standalone Components
- Modular structure: `/app` for business logic
- Sinequa integration (search, analytics, user settings)
- UI components from `@sinequa/galactik`, core logic from `@sinequa/atomic`, and Angular features from `@sinequa/atomic-angular`
- State management with NgRx Signals and TanStack Query
- Internationalization with Transloco
- TailwindCSS for utility-first styling and custom plugins
- Modern UI components (Drawer, Preview, Bookmarks, etc.)
- Authentication and user management
- Audit and API interaction utilities

---

## 📚 Documentation

- [Full Documentation](https://sinequa.github.io/sba-mint/)

The documentation source lives in `docs/`; the site that renders it lives in `docs-site/`
(Fumadocs on React Router, built as a static SPA). `npm run start:docs` serves it locally
and `npm run docs:build` produces the static output. The site also aggregates the `atomic`
and `atomic-angular` documentation — see `docs-site/scripts/sync-docs.mjs`.

The four bullets that used to point into `docusaurus/docs/mint/` are gone with the folder.
They named `overview.mdx`, `pages.mdx` and `core/stores.mdx`, none of which have existed
since the 11.14.0 content was reorganised — the links were already dead before this
migration touched them.

---

## 🛠️ Technical Stack

- **Framework:** Angular 20+
- **State Management:** NgRx Signals, TanStack Query
- **UI Libraries:** @sinequa/galactik, @sinequa/atomic, @sinequa/atomic-angular, Angular CDK
- **Internationalization:** Transloco
- **Styling:** TailwindCSS, CSS
- **Linting & Formatting:** ESLint, Prettier
- **Build Tools:** Angular CLI, TypeScript
- **Other:** Husky (git hooks), lint-staged, sonner-a11y, RxJS

---

## 🛠️ Further Help

- [Angular CLI Overview and Command Reference](https://angular.io/cli)
- [Sinequa Documentation](https://doc.sinequa.com/)

---

## 📞 Contact Us

Interested in Sinequa?  
Contact us by [email](mailto:info@sinequa.com) or visit our [contact page](https://www.sinequa.com/contact/) and [website](https://www.sinequa.com).

---

© Sinequa. Distributed under the terms of the [MIT license](license.txt).
