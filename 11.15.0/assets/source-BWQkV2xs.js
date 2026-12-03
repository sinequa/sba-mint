import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`@sinequa/atomic-angular`,description:`The business layer of Sinequa's Angular front-end stack — search features (auth, filters, preview, collections) composed from atomic and galactik.`,icon:`LayoutTemplate`},i=`

\`@sinequa/atomic-angular\` composes Angular search features — sign-in, filtering and aggregations, document
preview, collections, saved searches, and more — on top of two lower-level libraries: \`@sinequa/atomic\` (the
framework-agnostic client that talks to a Sinequa server) and \`@sinequa/galactik\` (the presentation components
this library's UI is built from). It is the only layer in this stack allowed to depend on both a presentation
library and the backend client at once.

<Callout title="Concept — Sinequa search stack">
  A Sinequa application typically layers three things: a **backend** (the search engine and its REST API), a
  **client** (\`@sinequa/atomic\`, which turns REST calls into typed queries and results), and a **UI layer**
  (this library) that renders that data as sign-in screens, facets, result lists and previews. Nothing here talks
  to the backend directly — every network call goes through \`@sinequa/atomic\`.
</Callout>

## What this library is not [#what-this-library-is-not]

\`@sinequa/atomic-angular\` never renders raw presentation markup of its own where an equivalent already exists
in \`@sinequa/galactik\` — new code here composes \`galactik\` components rather than reinventing them. It no
longer depends on \`@sinequa/ui\`, the older presentation library \`galactik\` replaces; see this repository's
\`ARCHITECTURE.md\` for the state of that migration.

## What's next [#whats-next]

<Cards>
  <Card title="Getting started" href="/atomic-angular/start">
    Install the library, connect a Sinequa client, and render a first authenticated search screen.
  </Card>

  <Card title="Filtering results" href="/atomic-angular/filters/aggregation">
    The richest guide in this documentation, and the reference every other page follows.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`@sinequa/atomic-angular` composes Angular search features — sign-in, filtering and aggregations, document\npreview, collections, saved searches, and more — on top of two lower-level libraries: `@sinequa/atomic` (the\nframework-agnostic client that talks to a Sinequa server) and `@sinequa/galactik` (the presentation components\nthis library's UI is built from). It is the only layer in this stack allowed to depend on both a presentation\nlibrary and the backend client at once."},{heading:void 0,content:"A Sinequa application typically layers three things: a **backend** (the search engine and its REST API), a\n**client** (`@sinequa/atomic`, which turns REST calls into typed queries and results), and a **UI layer**\n(this library) that renders that data as sign-in screens, facets, result lists and previews. Nothing here talks\nto the backend directly — every network call goes through `@sinequa/atomic`."},{heading:`what-this-library-is-not`,content:"`@sinequa/atomic-angular` never renders raw presentation markup of its own where an equivalent already exists\nin `@sinequa/galactik` — new code here composes `galactik` components rather than reinventing them. It no\nlonger depends on `@sinequa/ui`, the older presentation library `galactik` replaces; see this repository's\n`ARCHITECTURE.md` for the state of that migration."},{heading:`whats-next`,content:`Install the library, connect a Sinequa client, and render a first authenticated search screen.`},{heading:`whats-next`,content:`The richest guide in this documentation, and the reference every other page follows.`}],headings:[{id:`what-this-library-is-not`,content:`What this library is not`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#what-this-library-is-not`,title:(0,n.jsx)(n.Fragment,{children:`What this library is not`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,p:`p`,strong:`strong`,...e.components},{Callout:r,Card:i,Cards:a}=t;return r||l(`Callout`,!0),i||l(`Card`,!0),a||l(`Cards`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular`}),` composes Angular search features — sign-in, filtering and aggregations, document
preview, collections, saved searches, and more — on top of two lower-level libraries: `,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),` (the
framework-agnostic client that talks to a Sinequa server) and `,(0,n.jsx)(t.code,{children:`@sinequa/galactik`}),` (the presentation components
this library's UI is built from). It is the only layer in this stack allowed to depend on both a presentation
library and the backend client at once.`]}),`
`,(0,n.jsx)(r,{title:`Concept — Sinequa search stack`,children:(0,n.jsxs)(t.p,{children:[`A Sinequa application typically layers three things: a `,(0,n.jsx)(t.strong,{children:`backend`}),` (the search engine and its REST API), a
`,(0,n.jsx)(t.strong,{children:`client`}),` (`,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),`, which turns REST calls into typed queries and results), and a `,(0,n.jsx)(t.strong,{children:`UI layer`}),`
(this library) that renders that data as sign-in screens, facets, result lists and previews. Nothing here talks
to the backend directly — every network call goes through `,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),`.`]})}),`
`,(0,n.jsx)(t.h2,{id:`what-this-library-is-not`,children:`What this library is not`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular`}),` never renders raw presentation markup of its own where an equivalent already exists
in `,(0,n.jsx)(t.code,{children:`@sinequa/galactik`}),` — new code here composes `,(0,n.jsx)(t.code,{children:`galactik`}),` components rather than reinventing them. It no
longer depends on `,(0,n.jsx)(t.code,{children:`@sinequa/ui`}),`, the older presentation library `,(0,n.jsx)(t.code,{children:`galactik`}),` replaces; see this repository's
`,(0,n.jsx)(t.code,{children:`ARCHITECTURE.md`}),` for the state of that migration.`]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(a,{children:[(0,n.jsx)(i,{title:`Getting started`,href:`/atomic-angular/start`,children:(0,n.jsx)(t.p,{children:`Install the library, connect a Sinequa client, and render a first authenticated search screen.`})}),(0,n.jsx)(i,{title:`Filtering results`,href:`/atomic-angular/filters/aggregation`,children:(0,n.jsx)(t.p,{children:`The richest guide in this documentation, and the reference every other page follows.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};