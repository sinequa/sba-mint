# Documentation site

Fumadocs on React Router, built as a fully static SPA. It serves three modules from one
version at the root of the site — Mint, Atomic and Atomic for Angular.

```
npm ci                 # never npm install: this folder has its own lockfile
npm run dev            # dev server, syncs content first
npm run build          # sync -> build -> postbuild, into build/client
npm start              # serve build/client locally
npm run types:check
```

## Where the content lives

| Module | Source of truth | In this folder |
|---|---|---|
| Mint | `../docs/` — in this repository | `content/docs/` (gitignored) |
| Atomic | `../../atomic/docs/` | `content/docs/atomic/` (committed) |
| Atomic for Angular | `../../atomic-angular/projects/atomic-angular/docs/` | `content/docs/atomic-angular/` (committed) |

`scripts/sync-docs.mjs` fills `content/docs/` from those three. It runs automatically before
`dev` and `build`.

**Edit the source, never `content/docs/`.** The sync overwrites it.

Why the two regimes. Mint's source is in this repository, so committing the copy as well
would put the same text twice in git — the copy is ignored, exactly as `docusaurus/docs/`
was before it. The libraries live in other repositories, which a CI runner does not clone, so
their copies are committed and the sync keeps them when it cannot find the sources. Every
`meta.json` is committed, beside whichever copy git tracks: Mint's under `../docs/`, the
libraries' here.

Refreshing the libraries' documentation therefore means running `npm run sync` on a machine
that has all three repositories side by side, and committing the result.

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

`type` is one of `info`, `warn`, `error`, `success`, `idea`. Mermaid works from a
` ```mermaid ` fence and renders in the browser, so it is absent from the prerendered HTML —
intentionally, since it depends on the resolved theme.

**Links between pages** must be relative *and* carry the extension: `./connection.mdx`,
`../api/app.md`. `createRelativeLink` only rewrites an href starting with `./` or `../` that
resolves to a real file, and passes anything else through in silence. The sync normalises the
libraries' links; Mint's are expected to be correct at the source, and the sync reports how
many it had to touch per module — a non-zero count for Mint means a page needs fixing.

**Ordering** comes from `meta.json`, not from a `sidebar_position` frontmatter, which Fumadocs
ignores. Do not put a number prefix in a filename: Docusaurus stripped those from slugs and
Fumadocs does not, so `020_connection.md` would change a published URL.

## Navigation

One `meta.json` per folder. `{"root": true}` makes a folder a top-level tab — that is how
`atomic` and `atomic-angular` become the two tabs the Docusaurus navbar used to hold. Mint is
the default tree, pulled up to the root by `"...mint"` in `content/docs/meta.json`.

## Two things that will bite

**The search index has a size ceiling.** Past roughly 7MB, React Router cannot serialise the
`.data` form of the search route and the prerender fails with an empty message, before any
page, aborting the whole run — nothing in the error mentions search. It sits at 6.40MB thanks
to `sort: { enabled: false }` in `app/routes/search.ts`; `scripts/postbuild.mjs` warns past
6.5MB. The next lever is `buildIndex`: index titles and headings rather than every paragraph.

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
prerendered page and `/api/search` come back as the 3KB fallback and the site renders only
its error boundary.

## Versioning

There is none in the site: it serves the current version only. Older versions live in the
release branches. `docs-overlay` remains the tool for cutting a release — `git mv` moves a
whole tree with no content change — but nothing in this site reads it.
