# Contributing to Mint — `release/11.15.0`

Everything a new developer (or an LLM agent) needs to know before touching this branch. It is a
map, not a manual: each section points to the file that holds the detail.

- Rules you must not break, in a short form: [`CLAUDE.md`](CLAUDE.md)
- Changelog / changeset procedure: [`CONTRIBUTING-changesets.md`](CONTRIBUTING-changesets.md)
- Published documentation (source in `docs/mint/`, with a `contributing/` section): `npm run start:docs`

> **Trust order when two sources disagree:** the code and `package.json` / `.gitlab-ci.yml`, then
> this file, then `docs/mint/contributing/*` (parts of it pre-date the `core/pages/shared` split and
> still describe `src/components` and `src/config`), then `README.md` (still says "Angular 20+" and
> "ESLint"), then `PROPOSED-FILE-STRUCTURE.md` (a proposal, partly already done).

---

## 1. What this branch is

| | |
|---|---|
| Product | Mint — the Sinequa Business Application starter (Angular app consuming Sinequa search) |
| Branch | `release/11.15.0`, `package.json` `version` frozen at `11.15.0` (owned by the product team) |
| Stack | Angular 22, TypeScript 6, Tailwind 4, zoneless, signals, NgRx Signals, TanStack Query, Transloco |
| UI | `@sinequa/galactik` (design system) — not `@sinequa/ui` |
| Sinequa libs | `@sinequa/atomic`, `@sinequa/atomic-angular`, `@sinequa/agent`, `@sinequa/galactik` |
| Relation to `develop` | Same content and stack. `release/11.15.0` was aligned on `develop` (architecture rupture, MR !962); it **shares `develop`'s CI instance** but has its own `CHANGELOG.md` and `buildVersion` |
| Not this branch | `release/11.14.0` — Angular 20, `src/app` (dead) + `src/app2` (live), `@sinequa/ui`, `keyux`. Never copy a path, snippet or fix from there without checking it still applies |

Where to open an MR: **`release/11.15.0`**. Fixes then reach `develop` through the usual forward merge
(`release/11.15.0` → `develop`), never the opposite. Backports from a lower release line are rewritten by
hand, not cherry-picked, because the folder layout differs (see the migration guide below).

Useful background documents at the repository root:

| File | What it is |
|---|---|
| `MIGRATION-11.14.0.md` | What changed between 11.14.0 and this line (folders, theming, dialogs, shortcuts, build) — the table of path correspondences lives here |
| `GALACTIK_TOKENS_MIGRATION.md` | Why legacy theme utilities (`bg-primary`, `text-foreground`…) emit no CSS any more and how to replace them |
| `DESIGN_SYSTEM.md` | A copy of galactik's component decision guide — can lag behind the library; the library's own file wins |
| `SECURITY-NOTES.md` | Why each `overrides` entry exists and when it can be dropped |
| `MINT-DEFECTS.md` | Findings made while writing the docs, with their status |
| `PROPOSED-FILE-STRUCTURE.md` | Target `src/` layout — a proposal, mostly realised already |

---

## 2. First-time setup

1. **Git, on Windows — before your first commit:** `git config --global core.autocrlf false`
   (or `input`). The repo is LF-only; with `autocrlf=true` your checkout and commits reintroduce CRLF
   and the `eol-check` CI job fails your MR (ES-33695). See the "Windows setup" section of `README.md`.
2. **Registry access.** `@sinequa/*` packages come from `https://npm.sinequa.com` (`.npmrc`,
   helper scripts in `scripts/get-npmrc*.ps1`). Without access, `npm ci` fails.
3. `npm ci` (or `npm install`). The `postinstall` does two things you should know about:
   - it **re-installs `@sinequa/agent` from the dist-tag `latest_11.15.0`**, with `--no-save` — so the
     range in `package.json` is **not** the installed version, and any later `npm install --no-save` /
     `npm update` undoes it (just run `npm install` again);
   - it extracts the scoped i18n files of the Sinequa libs (`transloco-scoped-libs`).
4. Node: CI builds on `node:22`; Node 24 works locally. There is no `engines` field, and a wrong Node
   fails without naming Node as the cause.
5. `npm start` — **HTTPS** (`ssl: true`, self-signed certificate) on `https://localhost:4200/`. Routes
   are **hash-based** (`withHashLocation()`), so a URL is `https://localhost:4200/#/search`. A `curl` over
   `http://` returns an empty answer that looks like a dead server — it is not. API calls are proxied to
   the backend in `proxy.conf.json` (`npm run start:backend -- local`: your own backend).
   `npm run start:backend -- <name>` serves against a backend named in `backends.json` or your untracked
   `backends.local.json` (app, auth mode and proxy target together) without touching
   `src/environments/environment.ts` or `proxy.conf.json`; with no name it lists them.

Other scripts: `npm run build`, `npm run watch`, `npm run start:backend`,
`npm run fmt` / `fmt:check`, `npm run lint` / `lint:fix`, `npm run changeset:status`.
All of them are in `package.json`.

---

## 3. Architecture in five minutes

```
src/
├── app/       Shell only: app.ts / app.html (root), app.config.ts (providers), routes.ts, shell/ (sidebar, dialogs)
├── core/      Technical, cross-cutting: bootstrap/, http/ (interceptors), i18n/, providers/, registry/, services/,
│              composables/, spfx/, utils/
├── pages/     One folder per business page: home, search, agent, sitemap, widgets (public surface = index.ts)
├── shared/    Reusable UI without business logic: preview/, cards/, page-zone-skip-links.ts
├── styles/    tokens/ (galactik tokens, brand, theme) and overrides/ (third-party CSS bridges)
├── environments/, assets/, styles.css, main.ts, main.spfx.ts, index.html, polyfills.js
```

- **Aliases** (`tsconfig.json`): `@app/*`, `@core/*`, `@pages/*`, `@shared/*`, `@styles/*`. Pages import
  each other through their `index.ts`; `routes.ts` lazy-loads (`/chat` → `@pages/agent/agent.routes`, so
  `@sinequa/agent` stays out of the initial bundle).
- **Dependency direction:** `app` → `pages` → `shared` / `core`. `core` and `shared` never import a page.
- **Pages:** `home`, `search` (desktop/mobile layouts split — see `search-layout-state.ts`), `agent`
  (`/chat`, `/chat/new`, `/chat/:id`), `sitemap`, `widgets` (bookmarks, collections, recent/saved searches).
- **The Assistant is removed** from Mint, but it can be put back with `npm run assistant:enable`
  (kit under `scripts/assistant/`, text patches in `patches.json`). The `assistant-kit-check` CI job
  warns when a file touched by the kit was edited so a patch can no longer be applied — if it fails on your
  MR, regenerate the patches with `scripts/assistant/generate-patches.mjs` (it is `allow_failure`).
- **SharePoint Framework:** `npm run spfx:enable | disable | status`, `main.spfx.ts`, `spfx-host/`. There is
  no SPFx-only test environment: keep `src/environments/environment.ts` at standard dev values and never
  commit `app: "spfx"` tweaks. SPFx mode un-provisions itself on the next ordinary `npm install`.

### Conventions that are actually followed

- **Signals everywhere, zoneless.** `input()`, `output()`, `viewChild()`, `computed()`, `effect()`,
  `model()`. No `@Input`/`@Output`/`@ViewChild`/`@HostListener`/`@HostBinding`, no `ngOnInit` /
  `ngOnDestroy`, no `BehaviorSubject`, no `| async`. RxJS only to bridge library observables
  (`takeUntilDestroyed`).
- **Components:** standalone (do not write `standalone: true`), inline `template:`, no `styles:` block
  (Tailwind), `OnPush` not needed. File names are bare (`sidebar.ts`); a suffix marks a cross-cutting role
  (`.layout`, `.page`, `.providers`, `.dialog`, `.directive`, `.service`, `.pipe`).
- **Inline template pitfall:** a backtick inside a comment in a `template:` string closes the string and
  produces misleading decorator errors.
- **Static bindings:** `variant="ghost"`, not `[variant]="'ghost'"`.
- **Design system:** galactik only; never `@sinequa/ui`. There is no `Card` in galactik: native markup +
  tokens. Prefer the galactik component even when the old `ui` one still works.
- **Tokens:** use galactik tokens as direct variables — `bg-(--bg-primary-base)`,
  `rounded-(--radius-sm)` (the `suggestCanonicalClasses` warning can be ignored). Never raw colors, and
  never the legacy theme utilities. Overriding a galactik component's classes goes through `cn()`
  (tailwind-merge dedupes `bg-(--x)` but not `w-8` vs `w-(--row-height-md)`).
- **Dark mode:** the `dark` class on the root drives the tokens; some token pairs are *both* lightened in
  dark, so verify contrast in both themes instead of assuming.
- **i18n:** Transloco, `| transloco` pipe, scopes declared in the component providers. Use
  `selectTranslate`, not the signal helper, in a component that provides its own scope.
- **Custom elements are `display: inline`** by default: `overflow`, `max-height` etc. do nothing on a
  component host without a `display`.
- **Toasts:** `sonner-a11y` via the `shims/ngx-sonner` compatibility shim (`@sinequa/agent` imports
  `ngx-sonner`). Dialogs follow the callable pattern (`provideCallable` / `createCallable`) — a native
  `<dialog>` goes in the top layer and hides toasts, so existing dialogs keep a `<div dialog>`.
- **Preview:** `src/assets/preview.js` / `preview.css` run inside the document iframe; their `postMessage`
  messages have consumers **outside this repository** — never remove an outbound message, only dedupe or
  throttle it. Markdown/preview content comes from a trusted source (document conversion) and goes through
  `bypassSecurityTrustHtml` by design.
- **Agent page:** keep close to the `@sinequa/agent` demo's chat layout, except two deliberate product
  differences (floating in-page saved-chats panel; richer `agent-preview`). The lib's own sources and demo
  theme (`projects/demo/src/theme.css`) are the contract the theme must satisfy.

More detail: `docs/mint/contributing/conventions.mdx`, `docs/mint/core/`.

---

## 4. Day-to-day workflow

### Branch and commit

```
fix/ES-30542-ipad-preview-floating-box       # type/TICKET-description, kebab-case, ticket first
chore/release-11-15-0-something              # no ticket
```

Commit messages follow conventional commits (`fix(agent): …`); nothing enforces them locally — there is no
`commit-msg` hook. The pre-commit hook (husky → `lint-staged`) runs `oxlint` on staged `.js/.ts`, `oxfmt` on
`.js/.ts/.css/.scss/.json`, `prettier` on `.html`. That hook is the only linting that runs automatically.

### Merge request

| | |
|---|---|
| Target | `release/11.15.0` |
| Title | `ES-XXXXX #done type(scope): description` — or `#noJiraCheck` when there is no ticket (checked by `jira-check`) |
| Language | Title, description and review comments in **English** |
| Description | Markdown with real line breaks (never `<br>`): what / problem / changes / not in this MR / how to test / Jira link |
| Reviewers | One reviewer per MR |
| Changeset | One `.changeset/<name>.md` per user-visible change, **or** `#skip-changeset` in the title (docs / CI / tooling only) |

The `#skip-changeset` / `#noJiraCheck` tags are evaluated when the pipeline is **created**: after editing the
title, use "Run pipeline" (or push a commit) — retrying the failed job reuses the old title.

### Jira

Project `ES`. Tickets are resolved with the *Resolve Issue* transition (fields: Product Impact, Component,
Doc Required, Release Notes, worklog…). Comments are in English.

---

## 5. CI (`.gitlab-ci.yml`) — what runs on an MR

| Job | Blocks the MR? | What it checks |
|---|---|---|
| `jira-check` | yes | Title has `ES-XXXX #done` or `#noJiraCheck` |
| `changeset-check` | yes (targets `develop` and `release/11.15.0`) | A `.changeset/*.md` was **added** in the MR (the `README.md` there does not count), unless `#skip-changeset` is in the title or the source branch is `changeset-release/*` |
| `eol-check` | yes | No CRLF in files whose extension is `eol=lf` (`.ts .js .css .scss .json .html .md .mdx`) |
| `build` | yes | `npm ci` + `npm run build` |
| `assistant-kit-check` | no (`allow_failure`) | The Assistant kit patches still apply |

On a push to `develop` / `release/11.15.0`:

- `changeset-release` consumes pending changesets into `CHANGELOG.md` and opens/updates an MR
  `changeset-release/release/11.15.0` → `release/11.15.0` ("chore: version packages", bumps `buildVersion`
  only). Merge it like any other MR. It needs the CI variable `GITLAB_TOKEN`.
- `sync-github` mirrors the branch to the GitHub repository (`.gitlab/ci/sync-github.yml`).

Runner facts you will hit when editing the CI: jobs that run `npm` need `tags: [sinequa, docker]`; jobs that
only run `git`/`grep` use `tags: [sinequa, shell]`; **never a bare `shell` tag**. Containers have no direct
internet access: everything external goes through the Squid proxy (`.egress`).

**Nothing in CI lints, formats or tests.** Do it locally before you push.

---

## 6. Verifying a change

There are **no tests** (no `*.spec.ts`), and `ng lint` cannot run (its builder was never installed). So:

1. `npm run build` must pass (it is what CI runs). Also `npm run build:spfx` if you touched SPFx-sensitive
   code.
2. `npx oxlint <files>` and `npx oxfmt --check <files>` on the files you changed. (`oxfmt --check` on the
   whole repo reports ~35 files; nearly all are line endings, not a backlog.)
3. Look at it in a real browser, in light **and** dark, desktop **and** narrow viewport. Remember
   `npm start` is HTTPS with hash routes.
4. Accessibility: use the harness in `.claude/` — skill `a11y-audit` (drives a real Edge through CDP: axe-core,
   accessibility tree, keyboard traversal, both themes, 320 px reflow) and agent `a11y-auditor` (one page per
   run, can be run in parallel). Keep a single `main` landmark: the shell owns `main#main-content`.
5. A green local run proves less than it seems: `node_modules/@sinequa/atomic` (and sometimes
   `atomic-angular`) may be a **symlink to a local checkout** at a different version than the lock. When
   reading a library, prefer the installed bundle — it is not minified and keeps its comments — over the
   `.d.ts`, and name the path through the link explicitly (a recursive grep does not follow it).

---

## 7. Formatting and line endings

- **No bulk reformat.** Do not reformat files you are not otherwise changing. Running `oxfmt` on a file you
  *are* editing is fine, even if it rewrites the whole file — the pre-commit hook does it anyway.
- LF only (`.gitattributes`: `text=auto eol=lf`). A merge conflict on a whole file usually means EOL
  (CRLF in the merge-base, LF on both sides): `git merge -X renormalize`.
- `.editorconfig` says single quotes for TypeScript; oxfmt and prettier use **double quotes**. The formatters
  win.
- `biome.json` is configured but never run.

---

## 8. Dependencies — do not break these

- **Never** run a bare `npm update` (re-resolves everything and drops the `postinstall` pins) or
  `npm audit fix --force`. `npm audit` is at 0; the `overrides` that hold it there are explained in
  `SECURITY-NOTES.md`. Do not port overrides from `release/11.14.0`: its tree is different.
- **`package-lock.json` must carry the native binaries of all platforms** (Linux, Darwin, Windows). A lock
  regenerated on Windows with `node_modules` present keeps only win32 entries and the Linux CI then fails
  (`lightningcss.linux-x64-gnu`). The only reliable recipe: delete `node_modules` **and** the lock, then
  `npm install`.
- `npm ci` fails with `EINTEGRITY` on a `@sinequa` package: it was republished under the same version —
  fix the hash in the lock by hand; do not run `npm install --package-lock-only`.
- A `file:` link survives being replaced by a version range (the lock keeps `link: true`): regenerate the
  lock instead of editing the range.
- `ngx-sonner` resolves to `shims/ngx-sonner` (committed, fine for CI).
- `transloco-scoped-libs` reads the `i18n` array of each Sinequa lib's `package.json`.
- Libraries ship from Verdaccio / `npm.sinequa.com`; a lib change can be tested locally by consuming its
  `dist` (the lib runs in `--watch`) — no publish needed.

---

## 9. Documentation

- Source: `docs/mint/**/*.mdx` (Fumadocs). Site: `docs-site/`. `npm run start:docs` to preview,
  `npm run docs:build` to build, `npm run docs:check` for the checks (content, links; `docs:check:api` for
  imports/types). `docs/**` is excluded from oxfmt/oxlint.
- The `atomic` / `atomic-angular` / `galactik` docs are aggregated by `docs-site/scripts/sync-docs.mjs`.
  Their copies are committed; `npm run docs:sync:libs` refreshes them from the `develop` branch
  of the libraries' GitLab repositories (see `docs-site/README.md`).
- Do not put raw HTML snippets in notes synced to external tools: some strip them.

---

## 10. Working with an LLM agent on this repository

Everything above applies to an agent; in addition:

- Read `CLAUDE.md` first. It is loaded automatically by Claude Code, and it is intentionally short.
- `.mcp.json` declares the `sinequa-docs` MCP server (Claude Code offers it on opening the project): full-text
  search and reading of the published atomic, atomic-angular and galactik documentation — `docs_search`,
  `docs_read`, `docs_index`. No authentication, no Sinequa backend; it runs `tools/sinequa-docs-mcp.mjs` with
  Node. That file is a generated bundle of the `sinequa-docs-mcp` project: never edit it, replace it with a new
  `npm run bundle` output.
- Create changesets **by hand** (`npm run changeset` is interactive). Format in `CONTRIBUTING-changesets.md`.
- Use `git commit -F <file>` for multi-line messages on Windows PowerShell (here-strings break).
- Do not commit on `release/11.15.0` directly; work on a branch and open an MR.
- Before restoring a fix that exists on 11.14.0, check that the lib or the new structure does not already
  carry it, and map the path: `src/app2/…` (11.14.0) became `src/app/…`, and most of the old `src/app/…`
  content was split into `src/core`, `src/pages`, `src/shared` (see `MIGRATION-11.14.0.md` §3).
- When a task spans the app and a Sinequa library (`galactik`, `atomic-angular`, `agent`), decide first
  which side owns the fix; a library fix is not made by patching `node_modules`.
- Never invent a Jira key, a reviewer, an MR number or a token value. Say what you could not verify.
