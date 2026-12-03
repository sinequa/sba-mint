import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Lint and format`,description:`Four tools with a clean division of labour, one of them configured and never run, nothing enforced server-side — and why 34 files look unformatted and are not.`,icon:`Wand`},i=`

<Callout type="warn" title="Nothing is enforced on the server">
  **No CI job runs oxlint, oxfmt, biome or prettier.** The build job runs \`npm ci\` and \`npm run build\`, and
  \`ng build\` does not lint. Pipelines only run on merge requests at all — never on a push.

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

**ESLint is absent** from both \`package.json\` and \`node_modules\`, which is why the \`ng lint\` target cannot
run at all.

<Callout type="warn" title="\`.editorconfig\` contradicts the formatters">
  It declares single quotes for TypeScript; oxfmt and prettier are both configured for double. Nothing
  reconciles them, and neither tool reads \`.editorconfig\` here — so the file is misleading rather than
  authoritative.
</Callout>

## The pre-commit hook [#the-pre-commit-hook]

One line: \`lint-staged\`. Its configuration is inline in \`package.json\`, and it is the whole automatic gate:

| Staged files              | What runs          |
| ------------------------- | ------------------ |
| \`*.{js,ts}\`               | \`oxlint\`           |
| \`*.{js,ts,scss,css,json}\` | \`oxfmt\`            |
| \`*.html\`                  | \`prettier --write\` |

There is **no \`commit-msg\` hook**, so the conventional-commit convention is not enforced locally. Only the
merge-request title is validated, by CI.

Both entries pass \`--no-error-on-unmatched-pattern\`, which is required rather than tidy: those tools exit
non-zero when every path they were given is ignored.

## No bulk reformatting, and the number that misleads [#no-bulk-reformatting-and-the-number-that-misleads]

\`oxfmt --check src\` reports **36 non-conforming files out of 274**. That number is not a backlog.

**34 of the 36 are exactly the files still stored with CRLF in the index.** \`.gitattributes\` declares
\`text=auto eol=lf\` per extension, and that normalises a file only when it is next committed — so the
"non-conformance" is line endings, not content.

Only two are genuinely unformatted.

<Callout type="warn" title="Do not reformat in bulk">
  The convergence is deliberately progressive, and the \`.gitattributes\` comment says so. A sweeping
  reformat would rewrite hundreds of files, destroy \`git blame\`, and conflict with every open branch — for
  a difference that resolves itself as files are touched.

  There is a \`.git-blame-ignore-revs\` file with one entry, and it is **not wired into the git configuration**
  — enable it by hand if you want blame to skip that commit.
</Callout>

## Line endings, measured [#line-endings-measured]

Under \`src/\`: 142 files stored LF, **38 stored CRLF**, 27 binary, 3 unset. Thirty-seven of those 38 carry
the \`eol=lf\` attribute without it having been applied yet — the attribute takes effect on the next commit
of each file.

<Callout type="warn" title="Re-adding a file from the worktree renormalises it">
  Because of \`text=auto\`, staging a file again converts it. If you need to preserve CRLF for a specific file
  — which is rare and deliberate — you have to hash the object without filters and update the index
  directly; a plain \`git add\` will not do it.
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
`,a={contents:[{heading:void 0,content:"**No CI job runs oxlint, oxfmt, biome or prettier.** The build job runs `npm ci` and `npm run build`, and\n`ng build` does not lint. Pipelines only run on merge requests at all — never on a push."},{heading:void 0,content:`So the whole of this page is enforced in **one** place: the pre-commit hook, on your machine. That is the
fact to keep in mind for everything below.`},{heading:`four-tools-one-of-which-never-runs`,content:`<TypeTable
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
/>`},{heading:`four-tools-one-of-which-never-runs`,content:"**ESLint is absent** from both `package.json` and `node_modules`, which is why the `ng lint` target cannot\nrun at all."},{heading:`four-tools-one-of-which-never-runs`,content:`It declares single quotes for TypeScript; oxfmt and prettier are both configured for double. Nothing
reconciles them, and neither tool reads \`.editorconfig\` here — so the file is misleading rather than
authoritative.`},{heading:`the-pre-commit-hook`,content:"One line: `lint-staged`. Its configuration is inline in `package.json`, and it is the whole automatic gate:"},{heading:`the-pre-commit-hook`,content:`Staged files`},{heading:`the-pre-commit-hook`,content:`What runs`},{heading:`the-pre-commit-hook`,content:"`*.{js,ts}`"},{heading:`the-pre-commit-hook`,content:"`oxlint`"},{heading:`the-pre-commit-hook`,content:"`*.{js,ts,scss,css,json}`"},{heading:`the-pre-commit-hook`,content:"`oxfmt`"},{heading:`the-pre-commit-hook`,content:"`*.html`"},{heading:`the-pre-commit-hook`,content:"`prettier --write`"},{heading:`the-pre-commit-hook`,content:"There is **no `commit-msg` hook**, so the conventional-commit convention is not enforced locally. Only the\nmerge-request title is validated, by CI."},{heading:`the-pre-commit-hook`,content:"Both entries pass `--no-error-on-unmatched-pattern`, which is required rather than tidy: those tools exit\nnon-zero when every path they were given is ignored."},{heading:`no-bulk-reformatting-and-the-number-that-misleads`,content:"`oxfmt --check src` reports **36 non-conforming files out of 274**. That number is not a backlog."},{heading:`no-bulk-reformatting-and-the-number-that-misleads`,content:'**34 of the 36 are exactly the files still stored with CRLF in the index.** `.gitattributes` declares\n`text=auto eol=lf` per extension, and that normalises a file only when it is next committed — so the\n"non-conformance" is line endings, not content.'},{heading:`no-bulk-reformatting-and-the-number-that-misleads`,content:`Only two are genuinely unformatted.`},{heading:`no-bulk-reformatting-and-the-number-that-misleads`,content:"The convergence is deliberately progressive, and the `.gitattributes` comment says so. A sweeping\nreformat would rewrite hundreds of files, destroy `git blame`, and conflict with every open branch — for\na difference that resolves itself as files are touched."},{heading:`no-bulk-reformatting-and-the-number-that-misleads`,content:"There is a `.git-blame-ignore-revs` file with one entry, and it is **not wired into the git configuration**\n— enable it by hand if you want blame to skip that commit."},{heading:`line-endings-measured`,content:"Under `src/`: 142 files stored LF, **38 stored CRLF**, 27 binary, 3 unset. Thirty-seven of those 38 carry\nthe `eol=lf` attribute without it having been applied yet — the attribute takes effect on the next commit\nof each file."},{heading:`line-endings-measured`,content:"Because of `text=auto`, staging a file again converts it. If you need to preserve CRLF for a specific file\n— which is rare and deliberate — you have to hash the object without filters and update the index\ndirectly; a plain `git add` will not do it."},{heading:`whats-next`,content:`What else does — and does not — check a change.`},{heading:`whats-next`,content:`The idioms none of these tools enforce.`},{heading:`whats-next`,content:`The commit convention, and what really validates it.`}],headings:[{id:`four-tools-one-of-which-never-runs`,content:`Four tools, one of which never runs`},{id:`the-pre-commit-hook`,content:`The pre-commit hook`},{id:`no-bulk-reformatting-and-the-number-that-misleads`,content:`No bulk reformatting, and the number that misleads`},{id:`line-endings-measured`,content:`Line endings, measured`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#four-tools-one-of-which-never-runs`,title:(0,n.jsx)(n.Fragment,{children:`Four tools, one of which never runs`})},{depth:2,url:`#the-pre-commit-hook`,title:(0,n.jsx)(n.Fragment,{children:`The pre-commit hook`})},{depth:2,url:`#no-bulk-reformatting-and-the-number-that-misleads`,title:(0,n.jsx)(n.Fragment,{children:`No bulk reformatting, and the number that misleads`})},{depth:2,url:`#line-endings-measured`,title:(0,n.jsx)(n.Fragment,{children:`Line endings, measured`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Callout:r,Card:i,Cards:a,TypeTable:o}=t;return r||l(`Callout`,!0),i||l(`Card`,!0),a||l(`Cards`,!0),o||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r,{type:`warn`,title:`Nothing is enforced on the server`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`No CI job runs oxlint, oxfmt, biome or prettier.`}),` The build job runs `,(0,n.jsx)(t.code,{children:`npm ci`}),` and `,(0,n.jsx)(t.code,{children:`npm run build`}),`, and
`,(0,n.jsx)(t.code,{children:`ng build`}),` does not lint. Pipelines only run on merge requests at all — never on a push.`]}),(0,n.jsxs)(t.p,{children:[`So the whole of this page is enforced in `,(0,n.jsx)(t.strong,{children:`one`}),` place: the pre-commit hook, on your machine. That is the
fact to keep in mind for everything below.`]})]}),`
`,(0,n.jsx)(t.h2,{id:`four-tools-one-of-which-never-runs`,children:`Four tools, one of which never runs`}),`
`,(0,n.jsx)(o,{type:{oxlint:{type:`TypeScript and JavaScript only`,description:`Plugins for typescript, unicorn and oxc. Note its correctness category is downgraded from error to WARNING, as are floating promises and unsafe assignment. It ignores docs/ and the synced documentation copies.`},oxfmt:{type:`everything except HTML`,description:`160-column width, double quotes, no trailing comma, LF, and Tailwind class sorting. It ignores *.html globally — which is what defines the division of labour.`},prettier:{type:`HTML, and only HTML`,description:`An override maps *.html to the Angular parser. Its ignore file is one line.`},biome:{type:`configured, never invoked`,description:`Declared over src/ with import organisation enabled — and no script, no hook and no CI job calls it. Whether it is kept for editors or simply forgotten is not recorded anywhere.`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`ESLint is absent`}),` from both `,(0,n.jsx)(t.code,{children:`package.json`}),` and `,(0,n.jsx)(t.code,{children:`node_modules`}),`, which is why the `,(0,n.jsx)(t.code,{children:`ng lint`}),` target cannot
run at all.`]}),`
`,(0,n.jsx)(r,{type:`warn`,title:"`.editorconfig` contradicts the formatters",children:(0,n.jsxs)(t.p,{children:[`It declares single quotes for TypeScript; oxfmt and prettier are both configured for double. Nothing
reconciles them, and neither tool reads `,(0,n.jsx)(t.code,{children:`.editorconfig`}),` here — so the file is misleading rather than
authoritative.`]})}),`
`,(0,n.jsx)(t.h2,{id:`the-pre-commit-hook`,children:`The pre-commit hook`}),`
`,(0,n.jsxs)(t.p,{children:[`One line: `,(0,n.jsx)(t.code,{children:`lint-staged`}),`. Its configuration is inline in `,(0,n.jsx)(t.code,{children:`package.json`}),`, and it is the whole automatic gate:`]}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Staged files`}),(0,n.jsx)(t.th,{children:`What runs`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`*.{js,ts}`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`oxlint`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`*.{js,ts,scss,css,json}`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`oxfmt`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`*.html`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`prettier --write`})})]})]})]}),`
`,(0,n.jsxs)(t.p,{children:[`There is `,(0,n.jsxs)(t.strong,{children:[`no `,(0,n.jsx)(t.code,{children:`commit-msg`}),` hook`]}),`, so the conventional-commit convention is not enforced locally. Only the
merge-request title is validated, by CI.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Both entries pass `,(0,n.jsx)(t.code,{children:`--no-error-on-unmatched-pattern`}),`, which is required rather than tidy: those tools exit
non-zero when every path they were given is ignored.`]}),`
`,(0,n.jsx)(t.h2,{id:`no-bulk-reformatting-and-the-number-that-misleads`,children:`No bulk reformatting, and the number that misleads`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`oxfmt --check src`}),` reports `,(0,n.jsx)(t.strong,{children:`36 non-conforming files out of 274`}),`. That number is not a backlog.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`34 of the 36 are exactly the files still stored with CRLF in the index.`}),` `,(0,n.jsx)(t.code,{children:`.gitattributes`}),` declares
`,(0,n.jsx)(t.code,{children:`text=auto eol=lf`}),` per extension, and that normalises a file only when it is next committed — so the
"non-conformance" is line endings, not content.`]}),`
`,(0,n.jsx)(t.p,{children:`Only two are genuinely unformatted.`}),`
`,(0,n.jsxs)(r,{type:`warn`,title:`Do not reformat in bulk`,children:[(0,n.jsxs)(t.p,{children:[`The convergence is deliberately progressive, and the `,(0,n.jsx)(t.code,{children:`.gitattributes`}),` comment says so. A sweeping
reformat would rewrite hundreds of files, destroy `,(0,n.jsx)(t.code,{children:`git blame`}),`, and conflict with every open branch — for
a difference that resolves itself as files are touched.`]}),(0,n.jsxs)(t.p,{children:[`There is a `,(0,n.jsx)(t.code,{children:`.git-blame-ignore-revs`}),` file with one entry, and it is `,(0,n.jsx)(t.strong,{children:`not wired into the git configuration`}),`
— enable it by hand if you want blame to skip that commit.`]})]}),`
`,(0,n.jsx)(t.h2,{id:`line-endings-measured`,children:`Line endings, measured`}),`
`,(0,n.jsxs)(t.p,{children:[`Under `,(0,n.jsx)(t.code,{children:`src/`}),`: 142 files stored LF, `,(0,n.jsx)(t.strong,{children:`38 stored CRLF`}),`, 27 binary, 3 unset. Thirty-seven of those 38 carry
the `,(0,n.jsx)(t.code,{children:`eol=lf`}),` attribute without it having been applied yet — the attribute takes effect on the next commit
of each file.`]}),`
`,(0,n.jsx)(r,{type:`warn`,title:`Re-adding a file from the worktree renormalises it`,children:(0,n.jsxs)(t.p,{children:[`Because of `,(0,n.jsx)(t.code,{children:`text=auto`}),`, staging a file again converts it. If you need to preserve CRLF for a specific file
— which is rare and deliberate — you have to hash the object without filters and update the index
directly; a plain `,(0,n.jsx)(t.code,{children:`git add`}),` will not do it.`]})}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(a,{children:[(0,n.jsx)(i,{title:`Verifying a change`,href:`/mint/contributing/verifying-a-change`,children:(0,n.jsx)(t.p,{children:`What else does — and does not — check a change.`})}),(0,n.jsx)(i,{title:`Conventions`,href:`/mint/contributing/conventions`,children:(0,n.jsx)(t.p,{children:`The idioms none of these tools enforce.`})}),(0,n.jsx)(i,{title:`Branches and releases`,href:`/mint/contributing/branches-and-releases`,children:(0,n.jsx)(t.p,{children:`The commit convention, and what really validates it.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};