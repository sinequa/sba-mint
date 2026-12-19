import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Verifying a change`,description:`There are no tests, so verification is manual and the details matter — the five build configurations, the HTTPS dev server, the flag that unblocks the keyboard, and what the pre-commit hook does and does not check.`,icon:`CircleCheck`},i=`

<Callout type="warn" title="Start here: there is no test suite">
  Zero spec files, no \`test\` target, and \`ng lint\` cannot run — its builder was never installed.

  So nothing checks a change automatically except the pre-commit hook and a build. The rest is manual, and
  knowing the details below is the difference between verifying something and thinking you did.
</Callout>

## What actually runs [#what-actually-runs]

<TypeTable
  type="{
  &#x22;Pre-commit&#x22;: {
    type: &#x22;the only automatic gate&#x22;,
    description:
      &#x22;lint-staged: oxlint on staged .js/.ts, oxfmt on staged .js/.ts/.css/.scss/.json, prettier on staged .html. Nothing else, and there is no commit-msg hook.&#x22;
  },
  &#x22;CI&#x22;: {
    type: &#x22;builds, does not lint&#x22;,
    description:
      &#x22;Pipelines run on merge requests only — never on a push. The build job runs npm ci and npm run build. No job runs oxlint, oxfmt, biome or prettier.&#x22;
  },
  &#x22;The documentation checks&#x22;: {
    type: &#x22;allowed to fail&#x22;,
    description: &#x22;Three docs jobs exist and all are allow_failure, one of them manual. A red check does not block anything.&#x22;
  }
}"
/>

## Running the application [#running-the-application]

\`\`\`bash
npm start
\`\`\`

<Callout type="warn" title="The dev server is HTTPS">
  \`ssl: true\` in the development configuration, with a self-signed certificate. A \`curl\` over \`http://\`
  returns an empty response, which reads exactly like a dead server — it is not.
</Callout>

Two more things about it worth knowing before debugging anything in a browser:

* **routes are hash-based**, so a URL is \`https://localhost:4200/#/search\`;
* **\`?noDevNotice=1\` disarms the "under development" dialog**. That dialog traps focus, which quietly makes
  any keyboard or accessibility check look clean.

## The five build configurations [#the-five-build-configurations]

| Configuration           | Notes                                                                         |
| ----------------------- | ----------------------------------------------------------------------------- |
| \`development\` (default) | HTTPS, the dev proxy                                                          |
| \`production\`            | what ships                                                                    |
| \`spfx\`                  | needs provisioning first — see [SharePoint Framework](/mint/integration/spfx) |
| \`spfx-production\`       | the deployable SPFx build, hashing disabled                                   |
| \`insight\`               | **broken** — its environment file and proxy configuration do not exist        |

## Verifying by area [#verifying-by-area]

<Accordions>
  <Accordion title="Anything touching the preview's assets">
    \`preview.js\` and \`preview.css\` are not covered by anything and could not usefully be: every constraint on
    them comes from converter output, which a fixture does not reproduce.

    Verify against **real converted documents**, and against more than one conversion — a page-sheet PDF and a
    flowing document behave differently at almost every point. See
    [Internals and performance](/mint/documents/internals).
  </Accordion>

  <Accordion title="Anything touching startup">
    Watch which failure path you land on, because they say different things. A failure inside the startup
    sequence routes to \`/error\` **with the message in the URL**; a failure of \`bootstrapApplication\` itself
    goes to a static page and hides its reason in \`localStorage\`. See [Bootstrap](/mint/core/bootstrap).
  </Accordion>

  <Accordion title="Anything touching a library boundary">
    The shipped \`@sinequa/atomic-angular\` bundle is **not minified and keeps its comments**, which makes it the
    most reliable source in the repository — more so than several comments in \`src/\`, which have drifted.

    Read it directly rather than inferring from the \`.d.ts\`.
  </Accordion>

  <Accordion title="Anything touching accessibility">
    There is a real harness for this, in \`.claude/\`, and it drives a browser rather than a DOM snapshot. See
    [Accessibility](/mint/contributing/accessibility) — including its list of known false positives.
  </Accordion>

  <Accordion title="Anything touching SPFx">
    Remember the mode un-provisions itself on the next ordinary \`npm install\`, silently. \`npm run spfx:status\`
    is the only way to know where you stand.
  </Accordion>
</Accordions>

## Two traps in the harness itself [#two-traps-in-the-harness-itself]

<Accordions>
  <Accordion title="A green local check does not prove what CI will install">
    \`node_modules/@sinequa/atomic\` is a **symlink to a local checkout**, at a different version from the one
    the lock file pins. So a verification that passes here can pass against code CI will never see.

    Consequence for searching, too: a recursive grep from \`node_modules/@sinequa/\` does **not** descend into
    the symlink. Name the path through it explicitly. See [Dependencies](/mint/contributing/dependencies).
  </Accordion>

  <Accordion title="\`oxfmt --check\` reports 36 unformatted files and 34 are line endings">
    Not a formatting backlog. Those 34 are exactly the files still stored with CRLF in the index, which
    \`.gitattributes\` normalises only when a file is next committed.

    Only two are genuinely unformatted. Do not treat that number as work to do — and do not reformat in bulk;
    see [Lint and format](/mint/contributing/lint-and-format).
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Lint and format" href="/mint/contributing/lint-and-format">
    The four tools, and which one never runs.
  </Card>

  <Card title="Dependencies" href="/mint/contributing/dependencies">
    The symlink, and the two libraries that escape the lock.
  </Card>

  <Card title="Accessibility" href="/mint/contributing/accessibility">
    The one harness in this repository that really checks something.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"Zero spec files, no `test` target, and `ng lint` cannot run — its builder was never installed."},{heading:void 0,content:`So nothing checks a change automatically except the pre-commit hook and a build. The rest is manual, and
knowing the details below is the difference between verifying something and thinking you did.`},{heading:`what-actually-runs`,content:`<TypeTable
  type="{
  &#x22;Pre-commit&#x22;: {
    type: &#x22;the only automatic gate&#x22;,
    description:
      &#x22;lint-staged: oxlint on staged .js/.ts, oxfmt on staged .js/.ts/.css/.scss/.json, prettier on staged .html. Nothing else, and there is no commit-msg hook.&#x22;
  },
  &#x22;CI&#x22;: {
    type: &#x22;builds, does not lint&#x22;,
    description:
      &#x22;Pipelines run on merge requests only — never on a push. The build job runs npm ci and npm run build. No job runs oxlint, oxfmt, biome or prettier.&#x22;
  },
  &#x22;The documentation checks&#x22;: {
    type: &#x22;allowed to fail&#x22;,
    description: &#x22;Three docs jobs exist and all are allow_failure, one of them manual. A red check does not block anything.&#x22;
  }
}"
/>`},{heading:`running-the-application`,content:"`ssl: true` in the development configuration, with a self-signed certificate. A `curl` over `http://`\nreturns an empty response, which reads exactly like a dead server — it is not."},{heading:`running-the-application`,content:`Two more things about it worth knowing before debugging anything in a browser:`},{heading:`running-the-application`,content:"**routes are hash-based**, so a URL is `https://localhost:4200/#/search`;"},{heading:`running-the-application`,content:'**`?noDevNotice=1` disarms the "under development" dialog**. That dialog traps focus, which quietly makes\nany keyboard or accessibility check look clean.'},{heading:`the-five-build-configurations`,content:`Configuration`},{heading:`the-five-build-configurations`,content:`Notes`},{heading:`the-five-build-configurations`,content:"`development` (default)"},{heading:`the-five-build-configurations`,content:`HTTPS, the dev proxy`},{heading:`the-five-build-configurations`,content:"`production`"},{heading:`the-five-build-configurations`,content:`what ships`},{heading:`the-five-build-configurations`,content:"`spfx`"},{heading:`the-five-build-configurations`,content:`needs provisioning first — see SharePoint Framework`},{heading:`the-five-build-configurations`,content:"`spfx-production`"},{heading:`the-five-build-configurations`,content:`the deployable SPFx build, hashing disabled`},{heading:`the-five-build-configurations`,content:"`insight`"},{heading:`the-five-build-configurations`,content:`**broken** — its environment file and proxy configuration do not exist`},{heading:`verifying-by-area`,content:"`preview.js` and `preview.css` are not covered by anything and could not usefully be: every constraint on\nthem comes from converter output, which a fixture does not reproduce."},{heading:`verifying-by-area`,content:`Verify against **real converted documents**, and against more than one conversion — a page-sheet PDF and a
flowing document behave differently at almost every point. See
Internals and performance.`},{heading:`verifying-by-area`,content:"Watch which failure path you land on, because they say different things. A failure inside the startup\nsequence routes to `/error` **with the message in the URL**; a failure of `bootstrapApplication` itself\ngoes to a static page and hides its reason in `localStorage`. See Bootstrap."},{heading:`verifying-by-area`,content:"The shipped `@sinequa/atomic-angular` bundle is **not minified and keeps its comments**, which makes it the\nmost reliable source in the repository — more so than several comments in `src/`, which have drifted."},{heading:`verifying-by-area`,content:"Read it directly rather than inferring from the `.d.ts`."},{heading:`verifying-by-area`,content:"There is a real harness for this, in `.claude/`, and it drives a browser rather than a DOM snapshot. See\nAccessibility — including its list of known false positives."},{heading:`verifying-by-area`,content:"Remember the mode un-provisions itself on the next ordinary `npm install`, silently. `npm run spfx:status`\nis the only way to know where you stand."},{heading:`two-traps-in-the-harness-itself`,content:"`node_modules/@sinequa/atomic` is a **symlink to a local checkout**, at a different version from the one\nthe lock file pins. So a verification that passes here can pass against code CI will never see."},{heading:`two-traps-in-the-harness-itself`,content:"Consequence for searching, too: a recursive grep from `node_modules/@sinequa/` does **not** descend into\nthe symlink. Name the path through it explicitly. See Dependencies."},{heading:`two-traps-in-the-harness-itself`,content:"Not a formatting backlog. Those 34 are exactly the files still stored with CRLF in the index, which\n`.gitattributes` normalises only when a file is next committed."},{heading:`two-traps-in-the-harness-itself`,content:`Only two are genuinely unformatted. Do not treat that number as work to do — and do not reformat in bulk;
see Lint and format.`},{heading:`whats-next`,content:`The four tools, and which one never runs.`},{heading:`whats-next`,content:`The symlink, and the two libraries that escape the lock.`},{heading:`whats-next`,content:`The one harness in this repository that really checks something.`}],headings:[{id:`what-actually-runs`,content:`What actually runs`},{id:`running-the-application`,content:`Running the application`},{id:`the-five-build-configurations`,content:`The five build configurations`},{id:`verifying-by-area`,content:`Verifying by area`},{id:`two-traps-in-the-harness-itself`,content:`Two traps in the harness itself`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#what-actually-runs`,title:(0,n.jsx)(n.Fragment,{children:`What actually runs`})},{depth:2,url:`#running-the-application`,title:(0,n.jsx)(n.Fragment,{children:`Running the application`})},{depth:2,url:`#the-five-build-configurations`,title:(0,n.jsx)(n.Fragment,{children:`The five build configurations`})},{depth:2,url:`#verifying-by-area`,title:(0,n.jsx)(n.Fragment,{children:`Verifying by area`})},{depth:2,url:`#two-traps-in-the-harness-itself`,title:(0,n.jsx)(n.Fragment,{children:`Two traps in the harness itself`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,TypeTable:c}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(a,{type:`warn`,title:`Start here: there is no test suite`,children:[(0,n.jsxs)(t.p,{children:[`Zero spec files, no `,(0,n.jsx)(t.code,{children:`test`}),` target, and `,(0,n.jsx)(t.code,{children:`ng lint`}),` cannot run — its builder was never installed.`]}),(0,n.jsx)(t.p,{children:`So nothing checks a change automatically except the pre-commit hook and a build. The rest is manual, and
knowing the details below is the difference between verifying something and thinking you did.`})]}),`
`,(0,n.jsx)(t.h2,{id:`what-actually-runs`,children:`What actually runs`}),`
`,(0,n.jsx)(c,{type:{"Pre-commit":{type:`the only automatic gate`,description:`lint-staged: oxlint on staged .js/.ts, oxfmt on staged .js/.ts/.css/.scss/.json, prettier on staged .html. Nothing else, and there is no commit-msg hook.`},CI:{type:`builds, does not lint`,description:`Pipelines run on merge requests only — never on a push. The build job runs npm ci and npm run build. No job runs oxlint, oxfmt, biome or prettier.`},"The documentation checks":{type:`allowed to fail`,description:`Three docs jobs exist and all are allow_failure, one of them manual. A red check does not block anything.`}}}),`
`,(0,n.jsx)(t.h2,{id:`running-the-application`,children:`Running the application`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`npm`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` start`})]})})})}),`
`,(0,n.jsx)(a,{type:`warn`,title:`The dev server is HTTPS`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`ssl: true`}),` in the development configuration, with a self-signed certificate. A `,(0,n.jsx)(t.code,{children:`curl`}),` over `,(0,n.jsx)(t.code,{children:`http://`}),`
returns an empty response, which reads exactly like a dead server — it is not.`]})}),`
`,(0,n.jsx)(t.p,{children:`Two more things about it worth knowing before debugging anything in a browser:`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`routes are hash-based`}),`, so a URL is `,(0,n.jsx)(t.code,{children:`https://localhost:4200/#/search`}),`;`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsxs)(t.strong,{children:[(0,n.jsx)(t.code,{children:`?noDevNotice=1`}),` disarms the "under development" dialog`]}),`. That dialog traps focus, which quietly makes
any keyboard or accessibility check look clean.`]}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`the-five-build-configurations`,children:`The five build configurations`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Configuration`}),(0,n.jsx)(t.th,{children:`Notes`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`development`}),` (default)`]}),(0,n.jsx)(t.td,{children:`HTTPS, the dev proxy`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`production`})}),(0,n.jsx)(t.td,{children:`what ships`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`spfx`})}),(0,n.jsxs)(t.td,{children:[`needs provisioning first — see `,(0,n.jsx)(t.a,{href:`/mint/integration/spfx`,children:`SharePoint Framework`})]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`spfx-production`})}),(0,n.jsx)(t.td,{children:`the deployable SPFx build, hashing disabled`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`insight`})}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.strong,{children:`broken`}),` — its environment file and proxy configuration do not exist`]})]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`verifying-by-area`,children:`Verifying by area`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`Anything touching the preview's assets`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`preview.js`}),` and `,(0,n.jsx)(t.code,{children:`preview.css`}),` are not covered by anything and could not usefully be: every constraint on
them comes from converter output, which a fixture does not reproduce.`]}),(0,n.jsxs)(t.p,{children:[`Verify against `,(0,n.jsx)(t.strong,{children:`real converted documents`}),`, and against more than one conversion — a page-sheet PDF and a
flowing document behave differently at almost every point. See
`,(0,n.jsx)(t.a,{href:`/mint/documents/internals`,children:`Internals and performance`}),`.`]})]}),(0,n.jsx)(r,{title:`Anything touching startup`,children:(0,n.jsxs)(t.p,{children:[`Watch which failure path you land on, because they say different things. A failure inside the startup
sequence routes to `,(0,n.jsx)(t.code,{children:`/error`}),` `,(0,n.jsx)(t.strong,{children:`with the message in the URL`}),`; a failure of `,(0,n.jsx)(t.code,{children:`bootstrapApplication`}),` itself
goes to a static page and hides its reason in `,(0,n.jsx)(t.code,{children:`localStorage`}),`. See `,(0,n.jsx)(t.a,{href:`/mint/core/bootstrap`,children:`Bootstrap`}),`.`]})}),(0,n.jsxs)(r,{title:`Anything touching a library boundary`,children:[(0,n.jsxs)(t.p,{children:[`The shipped `,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular`}),` bundle is `,(0,n.jsx)(t.strong,{children:`not minified and keeps its comments`}),`, which makes it the
most reliable source in the repository — more so than several comments in `,(0,n.jsx)(t.code,{children:`src/`}),`, which have drifted.`]}),(0,n.jsxs)(t.p,{children:[`Read it directly rather than inferring from the `,(0,n.jsx)(t.code,{children:`.d.ts`}),`.`]})]}),(0,n.jsx)(r,{title:`Anything touching accessibility`,children:(0,n.jsxs)(t.p,{children:[`There is a real harness for this, in `,(0,n.jsx)(t.code,{children:`.claude/`}),`, and it drives a browser rather than a DOM snapshot. See
`,(0,n.jsx)(t.a,{href:`/mint/contributing/accessibility`,children:`Accessibility`}),` — including its list of known false positives.`]})}),(0,n.jsx)(r,{title:`Anything touching SPFx`,children:(0,n.jsxs)(t.p,{children:[`Remember the mode un-provisions itself on the next ordinary `,(0,n.jsx)(t.code,{children:`npm install`}),`, silently. `,(0,n.jsx)(t.code,{children:`npm run spfx:status`}),`
is the only way to know where you stand.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`two-traps-in-the-harness-itself`,children:`Two traps in the harness itself`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`A green local check does not prove what CI will install`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`node_modules/@sinequa/atomic`}),` is a `,(0,n.jsx)(t.strong,{children:`symlink to a local checkout`}),`, at a different version from the one
the lock file pins. So a verification that passes here can pass against code CI will never see.`]}),(0,n.jsxs)(t.p,{children:[`Consequence for searching, too: a recursive grep from `,(0,n.jsx)(t.code,{children:`node_modules/@sinequa/`}),` does `,(0,n.jsx)(t.strong,{children:`not`}),` descend into
the symlink. Name the path through it explicitly. See `,(0,n.jsx)(t.a,{href:`/mint/contributing/dependencies`,children:`Dependencies`}),`.`]})]}),(0,n.jsxs)(r,{title:"`oxfmt --check` reports 36 unformatted files and 34 are line endings",children:[(0,n.jsxs)(t.p,{children:[`Not a formatting backlog. Those 34 are exactly the files still stored with CRLF in the index, which
`,(0,n.jsx)(t.code,{children:`.gitattributes`}),` normalises only when a file is next committed.`]}),(0,n.jsxs)(t.p,{children:[`Only two are genuinely unformatted. Do not treat that number as work to do — and do not reformat in bulk;
see `,(0,n.jsx)(t.a,{href:`/mint/contributing/lint-and-format`,children:`Lint and format`}),`.`]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Lint and format`,href:`/mint/contributing/lint-and-format`,children:(0,n.jsx)(t.p,{children:`The four tools, and which one never runs.`})}),(0,n.jsx)(o,{title:`Dependencies`,href:`/mint/contributing/dependencies`,children:(0,n.jsx)(t.p,{children:`The symlink, and the two libraries that escape the lock.`})}),(0,n.jsx)(o,{title:`Accessibility`,href:`/mint/contributing/accessibility`,children:(0,n.jsx)(t.p,{children:`The one harness in this repository that really checks something.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};