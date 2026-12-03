import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Contributing`,description:`For changing Mint itself rather than integrating it — the shape of the source tree, the idioms actually followed, how to verify a change when there are no tests, and the release lines.`,icon:`GitPullRequestArrow`},i=`

Everything before this section is written for someone building a search application **with** Mint. This
one is for changing Mint itself.

<Callout type="warn" title="Two facts to get out of the way">
  **There are no tests.** Not one spec file, and no \`test\` target that could run any. So "verify a change"
  does not mean "run the suite" here — it means something else, which is why that has a page.

  **\`ng lint\` is dead.** The target is declared in \`angular.json\` and its builder was never installed.
  Linting happens in the pre-commit hook and nowhere else.

  Neither is a temporary state to work around; both shape how a change gets checked.
</Callout>

<Cards>
  <Card title="Project structure" href="/mint/contributing/project-structure">
    What lives where, which way the dependencies point, and why the application folder is called
    \`app\`.
  </Card>

  <Card title="Conventions" href="/mint/contributing/conventions">
    Signals, zoneless, inline templates — and the galactik migration that cannot be finished.
  </Card>

  <Card title="Verifying a change" href="/mint/contributing/verifying-a-change">
    With no tests: what to run, the six build configurations, and the flag that unblocks the dev
    server.
  </Card>

  <Card title="Accessibility" href="/mint/contributing/accessibility">
    The audit harness in this repository, the idioms it enforces, and how much of the application is
    actually covered.
  </Card>

  <Card title="Lint and format" href="/mint/contributing/lint-and-format">
    Four tools, one of which never runs; what the pre-commit hook does; and why 34 files look
    unformatted and are not.
  </Card>

  <Card title="Dependencies" href="/mint/contributing/dependencies">
    Two libraries that escape the lock file, one that is a symlink, and the audit-zero recipe.
  </Card>

  <Card title="Branches and releases" href="/mint/contributing/branches-and-releases">
    Two remotes, a default branch nobody works on, and backports that are rewritten by hand.
  </Card>

  <Card title="Writing docs" href="/mint/contributing/writing-docs">
    Where the pages live, the frontmatter contract, and the ten checks — plus what fails the build and
    what does not.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`Everything before this section is written for someone building a search application **with** Mint. This
one is for changing Mint itself.`},{heading:void 0,content:'**There are no tests.** Not one spec file, and no `test` target that could run any. So "verify a change"\ndoes not mean "run the suite" here — it means something else, which is why that has a page.'},{heading:void 0,content:"**`ng lint` is dead.** The target is declared in `angular.json` and its builder was never installed.\nLinting happens in the pre-commit hook and nowhere else."},{heading:void 0,content:`Neither is a temporary state to work around; both shape how a change gets checked.`},{heading:void 0,content:"What lives where, which way the dependencies point, and why the application folder is called\n`app`."},{heading:void 0,content:`Signals, zoneless, inline templates — and the galactik migration that cannot be finished.`},{heading:void 0,content:`With no tests: what to run, the six build configurations, and the flag that unblocks the dev
server.`},{heading:void 0,content:`The audit harness in this repository, the idioms it enforces, and how much of the application is
actually covered.`},{heading:void 0,content:`Four tools, one of which never runs; what the pre-commit hook does; and why 34 files look
unformatted and are not.`},{heading:void 0,content:`Two libraries that escape the lock file, one that is a symlink, and the audit-zero recipe.`},{heading:void 0,content:`Two remotes, a default branch nobody works on, and backports that are rewritten by hand.`},{heading:void 0,content:`Where the pages live, the frontmatter contract, and the ten checks — plus what fails the build and
what does not.`}],headings:[]},o=[];function s(e){let t={code:`code`,p:`p`,strong:`strong`,...e.components},{Callout:r,Card:i,Cards:a}=t;return r||l(`Callout`,!0),i||l(`Card`,!0),a||l(`Cards`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`Everything before this section is written for someone building a search application `,(0,n.jsx)(t.strong,{children:`with`}),` Mint. This
one is for changing Mint itself.`]}),`
`,(0,n.jsxs)(r,{type:`warn`,title:`Two facts to get out of the way`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`There are no tests.`}),` Not one spec file, and no `,(0,n.jsx)(t.code,{children:`test`}),` target that could run any. So "verify a change"
does not mean "run the suite" here — it means something else, which is why that has a page.`]}),(0,n.jsxs)(t.p,{children:[(0,n.jsxs)(t.strong,{children:[(0,n.jsx)(t.code,{children:`ng lint`}),` is dead.`]}),` The target is declared in `,(0,n.jsx)(t.code,{children:`angular.json`}),` and its builder was never installed.
Linting happens in the pre-commit hook and nowhere else.`]}),(0,n.jsx)(t.p,{children:`Neither is a temporary state to work around; both shape how a change gets checked.`})]}),`
`,(0,n.jsxs)(a,{children:[(0,n.jsx)(i,{title:`Project structure`,href:`/mint/contributing/project-structure`,children:(0,n.jsxs)(t.p,{children:[`What lives where, which way the dependencies point, and why the application folder is called
`,(0,n.jsx)(t.code,{children:`app`}),`.`]})}),(0,n.jsx)(i,{title:`Conventions`,href:`/mint/contributing/conventions`,children:(0,n.jsx)(t.p,{children:`Signals, zoneless, inline templates — and the galactik migration that cannot be finished.`})}),(0,n.jsx)(i,{title:`Verifying a change`,href:`/mint/contributing/verifying-a-change`,children:(0,n.jsx)(t.p,{children:`With no tests: what to run, the six build configurations, and the flag that unblocks the dev
server.`})}),(0,n.jsx)(i,{title:`Accessibility`,href:`/mint/contributing/accessibility`,children:(0,n.jsx)(t.p,{children:`The audit harness in this repository, the idioms it enforces, and how much of the application is
actually covered.`})}),(0,n.jsx)(i,{title:`Lint and format`,href:`/mint/contributing/lint-and-format`,children:(0,n.jsx)(t.p,{children:`Four tools, one of which never runs; what the pre-commit hook does; and why 34 files look
unformatted and are not.`})}),(0,n.jsx)(i,{title:`Dependencies`,href:`/mint/contributing/dependencies`,children:(0,n.jsx)(t.p,{children:`Two libraries that escape the lock file, one that is a symlink, and the audit-zero recipe.`})}),(0,n.jsx)(i,{title:`Branches and releases`,href:`/mint/contributing/branches-and-releases`,children:(0,n.jsx)(t.p,{children:`Two remotes, a default branch nobody works on, and backports that are rewritten by hand.`})}),(0,n.jsx)(i,{title:`Writing docs`,href:`/mint/contributing/writing-docs`,children:(0,n.jsx)(t.p,{children:`Where the pages live, the frontmatter contract, and the ten checks — plus what fails the build and
what does not.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};