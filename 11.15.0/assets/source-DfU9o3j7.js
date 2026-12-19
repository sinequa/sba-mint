import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Branches and releases`,description:`Two remotes, a default branch nobody works on, release lines that share a commit, and backports that are rewritten by hand rather than cherry-picked.`,icon:`GitBranch`},i=`

## Where the code lives [#where-the-code-lives]

Two remotes, with different contents:

<TypeTable
  type="{
  &#x22;The GitLab origin&#x22;: {
    type: &#x22;everything&#x22;,
    description: &#x22;All branches and all tags. This is where the work happens and where merge requests go.&#x22;
  },
  &#x22;The public GitHub mirror&#x22;: {
    type: &#x22;release branches only&#x22;,
    description: &#x22;Four branches, and no development branch at all. Pushing to it is a separate, deliberate operation.&#x22;
  }
}"
/>

<Callout type="warn" title="The default branch is not the working branch">
  Both remotes default to a branch whose last commit is months old, while **all** the work happens on
  \`develop\`.

  Not a mistake to fix casually — the CI build job accepts merge requests targeting \`release/*\`, \`dev/*\` **or**
  \`develop\` — but it is a real trap for anyone cloning and starting from the default.
</Callout>

## The release lines [#the-release-lines]

Two things about them that are surprising if you go by the names.

**Three release branches are the same commit.** The 11.14 branch and both 26.x branches point at one
commit, and its \`package.json\` still says \`11.14.0\`. The 26.x branches are **reserved placeholders**,
without a version bump.

**The 26.x numbering is already in use — as \`develop\`'s build tags.** Roughly 1 700 tags follow a
\`es-<major>.<minor>.<patch>.<build>\` scheme, and the \`es-26.*\` ones are reachable &#x2A;*only from \`develop\`**.
So "26" today means the tag series of the development branch, not the state of the branches named after
it. How those two meet is documented nowhere.

## \`develop\` versus the release line [#develop-versus-the-release-line]

The divergence is large and structural, not a matter of a few commits: hundreds each way, Angular 22
against Angular 20, galactik present on one side and absent on the other, and \`src/app\` still present on
the release line.

That last one is the mechanical reason for the next section.

## Backports go one way, and are rewritten [#backports-go-one-way-and-are-rewritten]

**\`release/*\` → \`develop\`, never the reverse.**

And they are **not cherry-picked**: the whole history contains only two cherry-pick trailers. Each backport
is re-authored by hand, because the release branches carry **two** application folders where this one has a
single \`src/app\` — and, worse, \`src/app\` there is the *legacy* application while \`src/app2\` is the new
one. The same path means opposite things on the two sides. See
[Project structure](/mint/contributing/project-structure).

Conventions in use: a branch named after the ticket and the target, and a \`(11.13.0 backport)\` suffix on the
message.

## Commits and merge requests [#commits-and-merge-requests]

Conventional commits, followed in about three quarters of recent history. The overwhelmingly common
trailer is \`#noJiraCheck\` — used when a change has no ticket.

<Callout type="warn" title="Nothing enforces the commit message locally">
  There is no \`commit-msg\` hook. The only validation is a CI job, and it checks the **merge-request title**,
  not the commits.
</Callout>

There is also **no merge-request template**, on either remote, and the code-owners file exists with every
line commented out — so it is inert.

## Publishing [#publishing]

No pipeline job publishes anything: no artefacts, no pages job.

The documentation site's only publication path is a GitHub workflow whose push trigger is **commented
out** — so it runs on manual dispatch only. The CI configuration says as much in a comment: publishing the
documentation stays manual, and stays on GitHub.

## What's next [#whats-next]

<Cards>
  <Card title="Dependencies" href="/mint/contributing/dependencies">
    Why the two release lines cannot share a lock file.
  </Card>

  <Card title="Project structure" href="/mint/contributing/project-structure">
    Why \`src/app\` means opposite things on the two sides, and what that costs a backport.
  </Card>

  <Card title="Writing docs" href="/mint/contributing/writing-docs">
    What the manual publication step actually runs.
  </Card>
</Cards>
`,a={contents:[{heading:`where-the-code-lives`,content:`Two remotes, with different contents:`},{heading:`where-the-code-lives`,content:`<TypeTable
  type="{
  &#x22;The GitLab origin&#x22;: {
    type: &#x22;everything&#x22;,
    description: &#x22;All branches and all tags. This is where the work happens and where merge requests go.&#x22;
  },
  &#x22;The public GitHub mirror&#x22;: {
    type: &#x22;release branches only&#x22;,
    description: &#x22;Four branches, and no development branch at all. Pushing to it is a separate, deliberate operation.&#x22;
  }
}"
/>`},{heading:`where-the-code-lives`,content:"Both remotes default to a branch whose last commit is months old, while **all** the work happens on\n`develop`."},{heading:`where-the-code-lives`,content:"Not a mistake to fix casually — the CI build job accepts merge requests targeting `release/*`, `dev/*` **or**\n`develop` — but it is a real trap for anyone cloning and starting from the default."},{heading:`the-release-lines`,content:`Two things about them that are surprising if you go by the names.`},{heading:`the-release-lines`,content:"**Three release branches are the same commit.** The 11.14 branch and both 26.x branches point at one\ncommit, and its `package.json` still says `11.14.0`. The 26.x branches are **reserved placeholders**,\nwithout a version bump."},{heading:`the-release-lines`,content:'**The 26.x numbering is already in use — as `develop`\'s build tags.** Roughly 1 700 tags follow a\n`es-<major>.<minor>.<patch>.<build>` scheme, and the `es-26.*` ones are reachable &#x2A;*only from `develop`**.\nSo "26" today means the tag series of the development branch, not the state of the branches named after\nit. How those two meet is documented nowhere.'},{heading:`develop-versus-the-release-line`,content:`The divergence is large and structural, not a matter of a few commits: hundreds each way, Angular 22
against Angular 20, galactik present on one side and absent on the other, and \`src/app\` still present on
the release line.`},{heading:`develop-versus-the-release-line`,content:`That last one is the mechanical reason for the next section.`},{heading:`backports-go-one-way-and-are-rewritten`,content:"**`release/*` → `develop`, never the reverse.**"},{heading:`backports-go-one-way-and-are-rewritten`,content:"And they are **not cherry-picked**: the whole history contains only two cherry-pick trailers. Each backport\nis re-authored by hand, because the release branches carry **two** application folders where this one has a\nsingle `src/app` — and, worse, `src/app` there is the *legacy* application while `src/app2` is the new\none. The same path means opposite things on the two sides. See\nProject structure."},{heading:`backports-go-one-way-and-are-rewritten`,content:"Conventions in use: a branch named after the ticket and the target, and a `(11.13.0 backport)` suffix on the\nmessage."},{heading:`commits-and-merge-requests`,content:"Conventional commits, followed in about three quarters of recent history. The overwhelmingly common\ntrailer is `#noJiraCheck` — used when a change has no ticket."},{heading:`commits-and-merge-requests`,content:"There is no `commit-msg` hook. The only validation is a CI job, and it checks the **merge-request title**,\nnot the commits."},{heading:`commits-and-merge-requests`,content:`There is also **no merge-request template**, on either remote, and the code-owners file exists with every
line commented out — so it is inert.`},{heading:`publishing`,content:`No pipeline job publishes anything: no artefacts, no pages job.`},{heading:`publishing`,content:`The documentation site's only publication path is a GitHub workflow whose push trigger is **commented
out** — so it runs on manual dispatch only. The CI configuration says as much in a comment: publishing the
documentation stays manual, and stays on GitHub.`},{heading:`whats-next`,content:`Why the two release lines cannot share a lock file.`},{heading:`whats-next`,content:"Why `src/app` means opposite things on the two sides, and what that costs a backport."},{heading:`whats-next`,content:`What the manual publication step actually runs.`}],headings:[{id:`where-the-code-lives`,content:`Where the code lives`},{id:`the-release-lines`,content:`The release lines`},{id:`develop-versus-the-release-line`,content:"`develop` versus the release line"},{id:`backports-go-one-way-and-are-rewritten`,content:`Backports go one way, and are rewritten`},{id:`commits-and-merge-requests`,content:`Commits and merge requests`},{id:`publishing`,content:`Publishing`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#where-the-code-lives`,title:(0,n.jsx)(n.Fragment,{children:`Where the code lives`})},{depth:2,url:`#the-release-lines`,title:(0,n.jsx)(n.Fragment,{children:`The release lines`})},{depth:2,url:`#develop-versus-the-release-line`,title:(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(`code`,{children:`develop`}),` versus the release line`]})},{depth:2,url:`#backports-go-one-way-and-are-rewritten`,title:(0,n.jsx)(n.Fragment,{children:`Backports go one way, and are rewritten`})},{depth:2,url:`#commits-and-merge-requests`,title:(0,n.jsx)(n.Fragment,{children:`Commits and merge requests`})},{depth:2,url:`#publishing`,title:(0,n.jsx)(n.Fragment,{children:`Publishing`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,p:`p`,strong:`strong`,...e.components},{Callout:r,Card:i,Cards:a,TypeTable:o}=t;return r||l(`Callout`,!0),i||l(`Card`,!0),a||l(`Cards`,!0),o||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.h2,{id:`where-the-code-lives`,children:`Where the code lives`}),`
`,(0,n.jsx)(t.p,{children:`Two remotes, with different contents:`}),`
`,(0,n.jsx)(o,{type:{"The GitLab origin":{type:`everything`,description:`All branches and all tags. This is where the work happens and where merge requests go.`},"The public GitHub mirror":{type:`release branches only`,description:`Four branches, and no development branch at all. Pushing to it is a separate, deliberate operation.`}}}),`
`,(0,n.jsxs)(r,{type:`warn`,title:`The default branch is not the working branch`,children:[(0,n.jsxs)(t.p,{children:[`Both remotes default to a branch whose last commit is months old, while `,(0,n.jsx)(t.strong,{children:`all`}),` the work happens on
`,(0,n.jsx)(t.code,{children:`develop`}),`.`]}),(0,n.jsxs)(t.p,{children:[`Not a mistake to fix casually — the CI build job accepts merge requests targeting `,(0,n.jsx)(t.code,{children:`release/*`}),`, `,(0,n.jsx)(t.code,{children:`dev/*`}),` `,(0,n.jsx)(t.strong,{children:`or`}),`
`,(0,n.jsx)(t.code,{children:`develop`}),` — but it is a real trap for anyone cloning and starting from the default.`]})]}),`
`,(0,n.jsx)(t.h2,{id:`the-release-lines`,children:`The release lines`}),`
`,(0,n.jsx)(t.p,{children:`Two things about them that are surprising if you go by the names.`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Three release branches are the same commit.`}),` The 11.14 branch and both 26.x branches point at one
commit, and its `,(0,n.jsx)(t.code,{children:`package.json`}),` still says `,(0,n.jsx)(t.code,{children:`11.14.0`}),`. The 26.x branches are `,(0,n.jsx)(t.strong,{children:`reserved placeholders`}),`,
without a version bump.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsxs)(t.strong,{children:[`The 26.x numbering is already in use — as `,(0,n.jsx)(t.code,{children:`develop`}),`'s build tags.`]}),` Roughly 1 700 tags follow a
`,(0,n.jsx)(t.code,{children:`es-<major>.<minor>.<patch>.<build>`}),` scheme, and the `,(0,n.jsx)(t.code,{children:`es-26.*`}),` ones are reachable `,(0,n.jsxs)(t.strong,{children:[`only from `,(0,n.jsx)(t.code,{children:`develop`})]}),`.
So "26" today means the tag series of the development branch, not the state of the branches named after
it. How those two meet is documented nowhere.`]}),`
`,(0,n.jsxs)(t.h2,{id:`develop-versus-the-release-line`,children:[(0,n.jsx)(t.code,{children:`develop`}),` versus the release line`]}),`
`,(0,n.jsxs)(t.p,{children:[`The divergence is large and structural, not a matter of a few commits: hundreds each way, Angular 22
against Angular 20, galactik present on one side and absent on the other, and `,(0,n.jsx)(t.code,{children:`src/app`}),` still present on
the release line.`]}),`
`,(0,n.jsx)(t.p,{children:`That last one is the mechanical reason for the next section.`}),`
`,(0,n.jsx)(t.h2,{id:`backports-go-one-way-and-are-rewritten`,children:`Backports go one way, and are rewritten`}),`
`,(0,n.jsx)(t.p,{children:(0,n.jsxs)(t.strong,{children:[(0,n.jsx)(t.code,{children:`release/*`}),` → `,(0,n.jsx)(t.code,{children:`develop`}),`, never the reverse.`]})}),`
`,(0,n.jsxs)(t.p,{children:[`And they are `,(0,n.jsx)(t.strong,{children:`not cherry-picked`}),`: the whole history contains only two cherry-pick trailers. Each backport
is re-authored by hand, because the release branches carry `,(0,n.jsx)(t.strong,{children:`two`}),` application folders where this one has a
single `,(0,n.jsx)(t.code,{children:`src/app`}),` — and, worse, `,(0,n.jsx)(t.code,{children:`src/app`}),` there is the `,(0,n.jsx)(t.em,{children:`legacy`}),` application while `,(0,n.jsx)(t.code,{children:`src/app2`}),` is the new
one. The same path means opposite things on the two sides. See
`,(0,n.jsx)(t.a,{href:`/mint/contributing/project-structure`,children:`Project structure`}),`.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Conventions in use: a branch named after the ticket and the target, and a `,(0,n.jsx)(t.code,{children:`(11.13.0 backport)`}),` suffix on the
message.`]}),`
`,(0,n.jsx)(t.h2,{id:`commits-and-merge-requests`,children:`Commits and merge requests`}),`
`,(0,n.jsxs)(t.p,{children:[`Conventional commits, followed in about three quarters of recent history. The overwhelmingly common
trailer is `,(0,n.jsx)(t.code,{children:`#noJiraCheck`}),` — used when a change has no ticket.`]}),`
`,(0,n.jsx)(r,{type:`warn`,title:`Nothing enforces the commit message locally`,children:(0,n.jsxs)(t.p,{children:[`There is no `,(0,n.jsx)(t.code,{children:`commit-msg`}),` hook. The only validation is a CI job, and it checks the `,(0,n.jsx)(t.strong,{children:`merge-request title`}),`,
not the commits.`]})}),`
`,(0,n.jsxs)(t.p,{children:[`There is also `,(0,n.jsx)(t.strong,{children:`no merge-request template`}),`, on either remote, and the code-owners file exists with every
line commented out — so it is inert.`]}),`
`,(0,n.jsx)(t.h2,{id:`publishing`,children:`Publishing`}),`
`,(0,n.jsx)(t.p,{children:`No pipeline job publishes anything: no artefacts, no pages job.`}),`
`,(0,n.jsxs)(t.p,{children:[`The documentation site's only publication path is a GitHub workflow whose push trigger is `,(0,n.jsx)(t.strong,{children:`commented
out`}),` — so it runs on manual dispatch only. The CI configuration says as much in a comment: publishing the
documentation stays manual, and stays on GitHub.`]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(a,{children:[(0,n.jsx)(i,{title:`Dependencies`,href:`/mint/contributing/dependencies`,children:(0,n.jsx)(t.p,{children:`Why the two release lines cannot share a lock file.`})}),(0,n.jsx)(i,{title:`Project structure`,href:`/mint/contributing/project-structure`,children:(0,n.jsxs)(t.p,{children:[`Why `,(0,n.jsx)(t.code,{children:`src/app`}),` means opposite things on the two sides, and what that costs a backport.`]})}),(0,n.jsx)(i,{title:`Writing docs`,href:`/mint/contributing/writing-docs`,children:(0,n.jsx)(t.p,{children:`What the manual publication step actually runs.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};