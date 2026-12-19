import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`AI agent skill`,description:`Teaching a coding agent how to use the library — what the skill contains, how to install it, and what it needs.`,icon:`Bot`},i=`

An [agent skill](https://skills.sh) is a folder of instructions that a coding agent (Claude Code, Cursor,
Copilot...) loads when it works with a given library. The \`atomic\` skill teaches the agent how to use
\`@sinequa/atomic\` correctly, so it stops guessing at the API.

It targets **consumers of the library** — people building an application on top of \`@sinequa/atomic\` — not
contributors to the library itself.

## Install [#install]

Run this in the project that depends on \`@sinequa/atomic\`:

\`\`\`sh
npx skills add sinequa/sba-mint --skill atomic
\`\`\`

<Callout type="warn">
  The skill is hosted in the public Sinequa Mint repository ([\`sinequa/sba-mint\`](https://github.com/sinequa/sba-mint)),
  not in the npm package. The command above clones it from GitHub, so no extra access is needed.
</Callout>

## What it contains [#what-it-contains]

* **Setup** — configuring the client and the first search.
* **Authentication** — the supported modes and how to choose one.
* **Search** — building a query and reading the result.
* **SharePoint Framework** — the \`./spfx\` entry point.
* **Common pitfalls** — the mistakes that cost the most time.

The detail is split into reference files (API, authentication, SPFx, examples) that the agent reads only when
the task needs them. The source lives in the repository under \`skills/atomic\`.
`,a={contents:[{heading:void 0,content:"An agent skill is a folder of instructions that a coding agent (Claude Code, Cursor,\nCopilot...) loads when it works with a given library. The `atomic` skill teaches the agent how to use\n`@sinequa/atomic` correctly, so it stops guessing at the API."},{heading:void 0,content:"It targets **consumers of the library** — people building an application on top of `@sinequa/atomic` — not\ncontributors to the library itself."},{heading:`install`,content:"Run this in the project that depends on `@sinequa/atomic`:"},{heading:`install`,content:"The skill is hosted in the public Sinequa Mint repository (`sinequa/sba-mint`),\nnot in the npm package. The command above clones it from GitHub, so no extra access is needed."},{heading:`what-it-contains`,content:`**Setup** — configuring the client and the first search.`},{heading:`what-it-contains`,content:`**Authentication** — the supported modes and how to choose one.`},{heading:`what-it-contains`,content:`**Search** — building a query and reading the result.`},{heading:`what-it-contains`,content:"**SharePoint Framework** — the `./spfx` entry point."},{heading:`what-it-contains`,content:`**Common pitfalls** — the mistakes that cost the most time.`},{heading:`what-it-contains`,content:"The detail is split into reference files (API, authentication, SPFx, examples) that the agent reads only when\nthe task needs them. The source lives in the repository under `skills/atomic`."}],headings:[{id:`install`,content:`Install`},{id:`what-it-contains`,content:`What it contains`}]},o=[{depth:2,url:`#install`,title:(0,n.jsx)(n.Fragment,{children:`Install`})},{depth:2,url:`#what-it-contains`,title:(0,n.jsx)(n.Fragment,{children:`What it contains`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components},{Callout:r}=t;return r||l(`Callout`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`An `,(0,n.jsx)(t.a,{href:`https://skills.sh`,children:`agent skill`}),` is a folder of instructions that a coding agent (Claude Code, Cursor,
Copilot...) loads when it works with a given library. The `,(0,n.jsx)(t.code,{children:`atomic`}),` skill teaches the agent how to use
`,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),` correctly, so it stops guessing at the API.`]}),`
`,(0,n.jsxs)(t.p,{children:[`It targets `,(0,n.jsx)(t.strong,{children:`consumers of the library`}),` — people building an application on top of `,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),` — not
contributors to the library itself.`]}),`
`,(0,n.jsx)(t.h2,{id:`install`,children:`Install`}),`
`,(0,n.jsxs)(t.p,{children:[`Run this in the project that depends on `,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),`:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`npx`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` skills`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` add`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` sinequa/sba-mint`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` --skill`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` atomic`})]})})})}),`
`,(0,n.jsx)(r,{type:`warn`,children:(0,n.jsxs)(t.p,{children:[`The skill is hosted in the public Sinequa Mint repository (`,(0,n.jsx)(t.a,{href:`https://github.com/sinequa/sba-mint`,children:(0,n.jsx)(t.code,{children:`sinequa/sba-mint`})}),`),
not in the npm package. The command above clones it from GitHub, so no extra access is needed.`]})}),`
`,(0,n.jsx)(t.h2,{id:`what-it-contains`,children:`What it contains`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Setup`}),` — configuring the client and the first search.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Authentication`}),` — the supported modes and how to choose one.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Search`}),` — building a query and reading the result.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`SharePoint Framework`}),` — the `,(0,n.jsx)(t.code,{children:`./spfx`}),` entry point.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Common pitfalls`}),` — the mistakes that cost the most time.`]}),`
`]}),`
`,(0,n.jsxs)(t.p,{children:[`The detail is split into reference files (API, authentication, SPFx, examples) that the agent reads only when
the task needs them. The source lives in the repository under `,(0,n.jsx)(t.code,{children:`skills/atomic`}),`.`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};