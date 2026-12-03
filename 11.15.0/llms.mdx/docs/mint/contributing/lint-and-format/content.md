# Lint and format (/mint/contributing/lint-and-format)



<Callout type="warn" title="Nothing is enforced on the server">
  **No CI job runs oxlint, oxfmt, biome or prettier.** The build job runs `npm ci` and `npm run build`, and
  `ng build` does not lint. Pipelines only run on merge requests at all — never on a push.

  So the whole of this page is enforced in **one** place: the pre-commit hook, on your machine. That is the
  fact to keep in mind for everything below.
</Callout>

## Four tools, one of which never runs [#four-tools-one-of-which-never-runs]

<TypeTable
  type="{
  oxlint: {
    type: &#x22;TypeScript and JavaScript only&#x22;,
    description:
      &#x22;Plugins for typescript, unicorn and oxc. Note its correctness category is downgraded from error to WARNING, as are floating promises and unsafe assignment. It ignores docs/ and the synced documentation copies.&#x22;
  },
  oxfmt: {
    type: &#x22;everything except HTML&#x22;,
    description:
      &#x22;160-column width, double quotes, no trailing comma, LF, and Tailwind class sorting. It ignores *.html globally — which is what defines the division of labour.&#x22;
  },
  prettier: {
    type: &#x22;HTML, and only HTML&#x22;,
    description: &#x22;An override maps *.html to the Angular parser. Its ignore file is one line.&#x22;
  },
  biome: {
    type: &#x22;configured, never invoked&#x22;,
    description:
      &#x22;Declared over src/ with import organisation enabled — and no script, no hook and no CI job calls it. Whether it is kept for editors or simply forgotten is not recorded anywhere.&#x22;
  }
}"
/>

**ESLint is absent** from both `package.json` and `node_modules`, which is why the `ng lint` target cannot
run at all.

<Callout type="warn" title="`.editorconfig` contradicts the formatters">
  It declares single quotes for TypeScript; oxfmt and prettier are both configured for double. Nothing
  reconciles them, and neither tool reads `.editorconfig` here — so the file is misleading rather than
  authoritative.
</Callout>

## The pre-commit hook [#the-pre-commit-hook]

One line: `lint-staged`. Its configuration is inline in `package.json`, and it is the whole automatic gate:

| Staged files              | What runs          |
| ------------------------- | ------------------ |
| `*.{js,ts}`               | `oxlint`           |
| `*.{js,ts,scss,css,json}` | `oxfmt`            |
| `*.html`                  | `prettier --write` |

There is **no `commit-msg` hook**, so the conventional-commit convention is not enforced locally. Only the
merge-request title is validated, by CI.

Both entries pass `--no-error-on-unmatched-pattern`, which is required rather than tidy: those tools exit
non-zero when every path they were given is ignored.

## No bulk reformatting, and the number that misleads [#no-bulk-reformatting-and-the-number-that-misleads]

`oxfmt --check src` reports **36 non-conforming files out of 274**. That number is not a backlog.

**34 of the 36 are exactly the files still stored with CRLF in the index.** `.gitattributes` declares
`text=auto eol=lf` per extension, and that normalises a file only when it is next committed — so the
"non-conformance" is line endings, not content.

Only two are genuinely unformatted.

<Callout type="warn" title="Do not reformat in bulk">
  The convergence is deliberately progressive, and the `.gitattributes` comment says so. A sweeping
  reformat would rewrite hundreds of files, destroy `git blame`, and conflict with every open branch — for
  a difference that resolves itself as files are touched.

  There is a `.git-blame-ignore-revs` file with one entry, and it is **not wired into the git configuration**
  — enable it by hand if you want blame to skip that commit.
</Callout>

## Line endings, measured [#line-endings-measured]

Under `src/`: 142 files stored LF, **38 stored CRLF**, 27 binary, 3 unset. Thirty-seven of those 38 carry
the `eol=lf` attribute without it having been applied yet — the attribute takes effect on the next commit
of each file.

<Callout type="warn" title="Re-adding a file from the worktree renormalises it">
  Because of `text=auto`, staging a file again converts it. If you need to preserve CRLF for a specific file
  — which is rare and deliberate — you have to hash the object without filters and update the index
  directly; a plain `git add` will not do it.
</Callout>

## What's next [#whats-next]

<Cards>
  <Card title="Verifying a change" href="/mint/contributing/verifying-a-change">
    What else does — and does not — check a change.
  </Card>

  <Card title="Conventions" href="/mint/contributing/conventions">
    The idioms none of these tools enforce.
  </Card>

  <Card title="Branches and releases" href="/mint/contributing/branches-and-releases">
    The commit convention, and what really validates it.
  </Card>
</Cards>
