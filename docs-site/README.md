# Documentation site

Fumadocs on React Router, built as a fully static SPA. It serves four modules from one
version at the root of the site — Mint, Atomic, Atomic for Angular and Galactik.

```
npm ci                 # never npm install: this folder has its own lockfile
npm run dev            # dev server, syncs Mint's content first
npm run build          # sync -> build -> postbuild, into build/client
npm run sync:libs      # refresh the libraries' docs from GitLab, then commit the result
npm start              # serve build/client locally
npm run types:check
```

## Where the content lives

| Module | Source of truth | In this folder |
|---|---|---|
| Mint | `../docs/` — in this repository | `content/docs/(mint)/` (gitignored) |
| Atomic | `sba-atomic-js` on GitLab, `docs/content/` | `content/docs/atomic/` (committed) |
| Atomic for Angular | `sba-atomic-angular` on GitLab, `projects/atomic-angular/docs/content/` | `content/docs/atomic-angular/` (committed) |
| Galactik | `sba-atomic-angular` on GitLab, `projects/galactik/docs/content/` | `content/docs/galactik/` (committed) |

The libraries' MDX components (`docs/components/`) are copied alongside, into
`app/components/docs/<library>/` (committed).

`scripts/sync-docs.mjs` fills `content/docs/` from those sources.

**Edit the source, never `content/docs/`.** The sync overwrites it.

Why the two regimes. Mint's source is in this repository, so committing the copy as well
would put the same text twice in git, so the copy is ignored. The libraries live in other
repositories, so their copies are committed: the site builds offline, from this repository
alone. Every `meta.json` is committed, beside whichever copy git tracks: Mint's under
`../docs/`, the libraries' here.

Hence two modes:

- `npm run sync` — Mint only. Runs automatically before `dev` and `build`; the libraries'
  committed copies are used as they are.
- `npm run sync:libs` (`npm run docs:sync:libs` from the repository root) — also fetches the
  libraries from the **`develop` branch** of their GitLab repositories (atomic-angular's also
  carries galactik). It needs git access to GitLab (your usual credentials; the clone is
  shallow and sparse). Commit the result, quoting the commits the log prints
  (`sba-atomic-js@develop (<sha>)`). A refused access fails before any copy is touched.

To preview a library's documentation that is not released yet, point the sync at a local clone
instead of GitLab: `DOCS_ATOMIC_DIR=../../atomic` and/or
`DOCS_ATOMIC_ANGULAR_DIR=../../atomic-angular` (repository roots), with `sync:libs`. The log
flags the local source; do not commit that output.

## Writing a page

Plain markdown, with three things to know.

**`title` in the frontmatter is required.** The sync fails on a Mint page without one rather
than inventing it.

**`.mdx` if and only if the page contains JSX.** `fumadocs-mdx` picks the parser from the
extension alone, with no way to override it: in `.md` a `{…}` expression is escaped to
literal text and a component is not resolved — `<Callout>` would reach the browser as an
unknown tag. Lowercase raw HTML (`<details>`, `<kbd>`, `<img>`) is not a reason to switch;
CommonMark passes it through.

**Callouts, cards and code tabs need no import.** They are in Fumadocs'
`defaultMdxComponents`:

````mdx
<Callout type="warn" title="Optional">

Body, with a blank line above and below — MDX only parses markdown inside a JSX block
when blank lines separate it.

</Callout>

```ts tab="First"
// consecutive fences carrying `tab=` become a tab group
```
````

`type` is one of `info`, `warn`, `error`, `success`, `idea`.

**Mermaid works from a ` ```mermaid ` fence and is rendered at build time**, into an SVG that
sits in the prerendered HTML — readable with JavaScript off, indexed by site search, and
printable. `lib/remark-mermaid-svg.ts` does it with `beautiful-mermaid`; the colours are passed
as CSS variables rather than resolved values, so one SVG follows both themes with no redraw.
That replaced client-side `mermaid`, and removed the dependency: 114 fewer JS files, 1.04MB
less JavaScript, for 0.93MB of SVG in the HTML.

Three consequences for whoever writes a diagram.

**A broken diagram now fails the build**, naming the file and the line, instead of showing an error
in one reader's browser.

**A `sequenceDiagram` must keep its messages on one line.** Measured: it is exactly as tall with
three-line messages as with one-line ones, so the extra lines are drawn over the arrows —
`check-content.mjs` fails on it. Flowcharts grow with their labels, so `<br/>` is fine there.

**One fence, one connected graph.** Disconnected components are laid out side by side, so a diagram
holding two unrelated chains comes out wide and short — measured at 1198×311 for one that should
have been two, which the content column then shrinks to well under two thirds. Split it: two
fences, each near full width and twice the size, and each next to the paragraph it illustrates.

**The page template's components need no import either.** `app/components/mdx.tsx` registers
`Tabs`/`Tab`, `Steps`/`Step`, `TypeTable`, `Accordions`/`Accordion`, `Files`/`Folder`/`File`,
`InlineTOC` and `DynamicCodeBlock`, plus the five that travel with atomic's content. There is
deliberately no language switcher for Mint's own pages: Mint is Angular or nothing, so a
multi-file example is consecutive fences carrying `tab=`.

**A `TypeTable` description is not searchable.** Since fumadocs-ui 16.14 each row folds its
description, default and parameters behind a collapsible whose content is *absent from the
prerendered HTML* — measured: ten rows, ten `data-state="closed"`, no description in the output.
No prop opens them. The component is still the right one for an options table, but the
consequence has to be worked around by hand: **any fact a reader might search for has to appear
somewhere else too** — in the prose of `## How it works`, or as a pitfall. "Absence means the
filter bar" belongs in a `TypeTable` cell *and* in a sentence, and that duplication is
deliberate rather than sloppy.

**Links between pages** must be relative *and* carry the extension: `./connection.mdx`,
`../api/app.md`. They are resolved **at build time** by `lib/remark-doc-links.ts`, which rewrites
an href starting with `./` or `../` and passes anything else through in silence.

Deliberately **not** by fumadocs-ui's `createRelativeLink`: that component is Node-only, and in a
prerendered SPA it re-runs on hydration in the browser, throws, and the error boundary replaces
**every** page with "Oops!" — while the prerendered HTML is perfectly correct. No markup check could
see it.

The remark plugin also resolves the `href` of a **JSX** node, not only a markdown link. Before that,
every "What's next" `<Card>` resolved relative to the current page and 404ed.

The sync normalises the libraries' links; Mint's are expected to be correct at the source, and a
non-zero normalisation count for Mint **fails the build** — repairing a link silently would leave the
source wrong.

**Ordering** comes from `meta.json`, not from a `sidebar_position` frontmatter, which Fumadocs
ignores. Do not put a number prefix in a filename: Docusaurus stripped those from slugs and
Fumadocs does not, so `020_connection.md` would change a published URL.

## Navigation

One `meta.json` per folder. `{"root": true}` makes a folder a top-level tab — that is how
`atomic` and `atomic-angular` become the two tabs the Docusaurus navbar used to hold. Mint is
the default tree, pulled up to the root by `"...mint"` in `content/docs/meta.json`.

## The checks

```
npm run docs:check       # content + links, from the repository root — no install needed
npm run docs:check:api   # imports + types — needs the ROOT node_modules
```

They live in `scripts/` and have no dependencies of their own, so the first pair runs on a bare clone.
Both are wired into CI as `allow_failure`, and the deployment workflow runs **neither** — so a red check
blocks nothing. Run them before pushing.

`check-content.mjs` — **ten** checks. Most exist because the defect they catch shipped once:

1. malformed frontmatter YAML, **including an unquoted `: ` inside a value** — YAML reads a nested
   mapping and the build fails with a stack trace that names no file, which is the whole reason this
   check exists;
2. missing `title` / `description` / `icon`;
3. leftover Docusaurus keys, which Fumadocs ignores silently;
4. unconverted `:::` admonitions;
5. an H1 duplicating the `title`;
6. Docusaurus highlight markers, which Shiki renders as comments;
7. multi-line labels in a `sequenceDiagram`;
8. non-canonical Lucide icon names, read from the real alias table — the only check needing
   `docs-site/node_modules`, and it says so rather than skipping silently;
9. square brackets in a mermaid node label: they truncate the label **and** lose the next node's;
10. a double quote nested inside a double-quoted JSX attribute.

That last one is the most expensive to debug, so it earns a note: `title="A red "clear all" button"`
does not compile, and the whole page is replaced by an error boundary while the message names a line and
a column but never a file. It escapes every other check because the syntax is valid Markdown — only the
JSX parser objects. Two related traps to know: inside a JSX attribute a backtick is **not** a code
delimiter, and a table row legitimately carries several JSX elements on one line.

`check-links.mjs` — an internal link carries its `.md`/`.mdx` extension, and links are relative except
into the two library documentations. `tutorial/` is excluded from validation but valid **as a target**.

`check-imports.mjs` — confronts every named import in a code fence with the `.d.ts` surface of the
**installed** `@sinequa/*` packages, entry points read from each package's `exports`. It catches a symbol
that disappeared, not a signature that changed. Fences marked `partial` are excluded.

`check-types.mjs` — compiles each example with `tsc`, in **two passes**. That is not incidental: `tsc`
suppresses *all* semantic diagnostics as soon as any file has a syntax error, so with one unparsable
example a single-pass run reports nothing and looks green. The first pass collects syntax errors, the
offending groups are excluded, and the second pass type-checks the rest.

## Two things that will bite

**The search index has a size ceiling, and that is why there are three of them.** Past roughly 7MB,
React Router cannot serialise the `.data` form of a resource route: the prerender fails with an
**empty message**, before any page, aborting the whole run — and nothing in the error mentions search.

The ceiling applies **per route**, so the index is split by module: `api/search/{mint,atomic,atomic-angular}`,
built by `app/lib/search-index.ts`. A single index had reached 5.09MB with a third of Mint's
documentation still unwritten; the largest of the three is now well under half that.

What the split costs, stated plainly: **relevance ranking is no longer global.** `searchAdvanced`
returns no score at all — it discards relevance before returning — so three lists cannot be re-merged
by score without reimplementing the search. `app/components/search.tsx` interleaves them by rank
instead, which puts each documentation's best answer at the top but is not the order a single index
would have produced.

Three size levers remain applied, and they are result-neutral: `sort: { enabled: false }`, short page
ids, and a `schema` restricted to the fields actually queried. The *result set* is unchanged — same
hit counts, same pages — but the **order of equally-scored results can shift**, because a smaller
schema changes the shape of the radix tree and `groupBy` then breaks ties differently. Measured, and it
is the schema that does it, not the ids.

That schema override is worth knowing about: Fumadocs' hardcoded one tokenises `url`, `type` and
`embeddings` into the radix tree although `searchAdvanced` only ever queries `content`. It is
undocumented and relies on `createDB`'s spread order, so `scripts/postbuild.mjs` **fails** if it ever
stops taking effect — and it fails on a missing index too, since a vanished route would silently
amputate a whole documentation from search.

What Fumadocs itself recommends for a large corpus is hosted search (Orama Cloud, Algolia), which a
static export with no server cannot use. Note that fumadocs.dev is not a model here: it runs a dynamic
FlexSearch route on a server. The engine is ZBSearch since `fumadocs-core@16.14`, not Orama.

**A third thing, if a build fails with an empty message on `/`.** That was a different fault with the
same signature: `preview.host` must stay pinned to an IPv4 literal in `vite.config.ts`. Unpinned, the
prerender addresses `localhost`, Windows resolves it to both `::1` and `127.0.0.1`, and when both
attempts expire Node raises an `AggregateError` whose message is empty by construction. React Router
then reports "Request failed" — its own timeout-versus-failure discriminator tests a signal the request
never carries, so a timeout also reads as a failure.

**The docs route's loader must keep returning `null`.** It exists only to `preload()` the MDX
body, without which the prerender emits a 4KB shell instead of the page. Returning data from
it puts that data in a `.data` file *per page*: the upstream template returns the navigation
tree there, which cost 10.1MB across 232 files. Postbuild warns if the average `.data` grows
past 2KB. See the comment at the top of `app/routes/docs.tsx`.

## Deploying

`.github/workflows/deploy-public.yml`, manual. It builds with `BASE_PATH: /sba-mint` and
publishes `build/client`.

Building that form on Windows needs `MSYS_NO_PATHCONV=1` in front of the command: Git Bash
otherwise rewrites `/sba-mint` into a Windows path before node sees it.

`npm start` reproduces that hosting with no configuration of its own: `serve` returns
`404.html` for anything it cannot find, which is the SPA fallback `postbuild` wrote there, so
an unknown URL boots the application exactly as Pages would. Do not hand it a `serve.json`
with a catch-all rewrite — `serve` applies rewrites ahead of the files themselves, so every
prerendered page and the `/api/search/*` routes come back as the 3KB fallback and the site renders only
its error boundary.

## Versioning

There is none in the site: it serves the current version only. Older versions live in the
release branches. `docs-overlay` remains the tool for cutting a release — `git mv` moves a
whole tree with no content change — but nothing in this site reads it.
