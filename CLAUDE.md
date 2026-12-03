# Mint — conventions for Claude Code (`release/11.15.0`)

This is the **Angular 22 / galactik** line of Mint (same stack and content as `develop`). It is **not**
`release/11.14.0` (Angular 20, `src/app` + `src/app2`, `@sinequa/ui`): do not port paths, patterns or
instructions from that line without checking them here first.

Read [`CONTRIBUTING.md`](CONTRIBUTING.md) before your first change — it has the architecture, the
commands, the CI jobs and the traps. This file only holds the rules you must not break.

## Branch naming

Kebab-case, with the Jira ticket number right after the `type/` prefix (not at the end):

```
fix/ES-30542-ipad-preview-floating-box       # correct
fix/ipad-preview-floating-box-ES-30542       # wrong — ticket must come first
```

No ticket: `chore/<kebab-case-description>` and `#noJiraCheck` in the MR title.

## Merge requests

- Target `release/11.15.0`. Open the MR against that branch, never commit directly on it.
- **Title**: `ES-XXXXX #done type(scope): description`, or `#noJiraCheck` when there is no ticket
  (the `jira-check` job validates the title, not the commits).
- **Upmerge MR** (branch `upmerge/<TICKET>-on-release-X.Y.Z`, opened to clear a `forward-conflict-blocked`
  check): keep the usual title and add `#upmerge` at the end, e.g.
  `ES-28520 #done fix(saved-searches): keep the collection when opening a saved search (upmerge on 11.14.0) #upmerge`.
- **Title and description in English.** Write the description with real line breaks (Markdown),
  never `<br>`.
- One reviewer per MR.

## Changesets

Every MR into `release/11.15.0` that changes actual application behavior — not pure config/tooling/
docs, not something unrelated to the app — needs a `.changeset/<name>.md` file. The `changeset-check`
CI job blocks the MR otherwise.

`npm run changeset` is interactive, so create the file by hand instead: see
[`CONTRIBUTING-changesets.md`](CONTRIBUTING-changesets.md) for the exact format, the bump-type
guidance, and the `#skip-changeset` MR-title escape hatch for MRs that don't need one.

An accessibility fix, a visual fix or any user-visible change counts as a behavior change.

Never edit `version` or `buildVersion` in `package.json`: the first is owned by the product team,
the second by the `changeset-release` CI job.

## Lint / format (oxlint + oxfmt)

"No bulk reformat" only means: don't reformat files you're not otherwise touching (no drive-by
whole-repo/whole-directory sweeps — see `.oxfmtrc.json`).

Running `oxfmt` on a file you're genuinely editing for the task at hand is fine, even if the
formatter ends up rewriting the whole file. No need to revert or hand-edit around it — `lint-staged`
does the same on commit via the pre-commit hook. `*.html` is formatted by prettier, not oxfmt.

LF everywhere (`.gitattributes`, `.editorconfig`). See README.md's "Windows setup" section for the
`core.autocrlf` prerequisite — without it, Windows checkouts reintroduce CRLF and the `eol-check`
job fails the MR (ES-33695).

## Code conventions (short list — details in `docs/mint/contributing/conventions.mdx`)

- Signals, standalone, zoneless. No `@Input`/`@Output`/`@ViewChild`/`@HostListener`, no lifecycle
  hooks, no `| async`: use `input()`, `output()`, `viewChild()`, `computed()`, `effect()`.
- New components get an inline `template:`, no `styles:` block (Tailwind only). Do not put a
  backtick inside a comment in an inline template: it closes the string.
- UI comes from `@sinequa/galactik`. Never import from `@sinequa/ui` (being removed).
- Colors, spacing, radii: galactik tokens as direct variables (`bg-(--bg-primary-base)`), never raw
  values and never legacy utilities such as `bg-primary` / `text-foreground` (they emit no CSS any
  more — see `GALACTIK_TOKENS_MIGRATION.md`).
- Static attribute bindings: `variant="ghost"`, not `[variant]="'ghost'"`.
- Path aliases: `@app/*`, `@core/*`, `@pages/*`, `@shared/*`, `@styles/*` (see `tsconfig.json`).

## Verifying a change

There is no test suite and `ng lint` cannot run. Verify with `npm run build` and, for anything
visible, in a real browser (`npm start` is **HTTPS**; routes are hash-based). Accessibility changes:
use the `a11y-audit` skill / `a11y-auditor` agent in `.claude/`. Details in `CONTRIBUTING.md`.

## Do not

- Run a bare `npm update`, `npm audit fix --force`, or regenerate `package-lock.json` casually
  (see `CONTRIBUTING.md` — dependencies).
- Add `app: "spfx"` tweaks or other local-only values to `src/environments/environment.ts`.
