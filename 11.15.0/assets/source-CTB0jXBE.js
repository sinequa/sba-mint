import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Install`,description:`Add the package, pick the right entry point, and know which module format you are getting.`,icon:`Package`},i=`

\`\`\`bash title="npm"
npm install @sinequa/atomic
\`\`\`

Node 18 or later, or any current browser. The package has **no runtime dependencies** — nothing else is
installed with it.

## Entry points [#entry-points]

Two for the client — the difference matters only in SharePoint — and three more for drawing a network graph.

<Files>
  <Folder name="@sinequa/atomic">
    <File name="." />

    <File name="spfx" />

    <Folder name="network">
      <File name="." />

      <File name="vis" />

      <File name="cosmos" />
    </Folder>
  </Folder>
</Files>

| Import from                                                     | Use it when                                                                                                                 |
| --------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| \`@sinequa/atomic\`                                               | Everywhere: browser, Node, Angular, React, a web component.                                                                 |
| \`@sinequa/atomic/spfx\`                                          | Inside a SharePoint Framework web part, where requests must travel through the host's \`AadHttpClient\`.                      |
| \`@sinequa/atomic/network\`                                       | Drawing entities and their co-occurrences as a graph: the model and the aggregation provider.                               |
| \`@sinequa/atomic/network/vis\`, \`@sinequa/atomic/network/cosmos\` | The engine that draws it, each on its own optional peer dependency. See [Network graph](/atomic/integration/network-graph). |

The \`spfx\` entry point **re-exports everything** from the root one and adds the SharePoint transport, so a web
part imports from it exclusively rather than mixing the two.

\`\`\`ts title="src/webpart.ts"
// Everything the root entry point offers, plus the SharePoint transport.
import { createAtomicClient, createSpfxHttpAdapter } from "@sinequa/atomic/spfx";
\`\`\`

Its peer dependency is optional — install it only for that case:

\`\`\`bash title="SharePoint only"
npm install @microsoft/sp-http --save-peer
\`\`\`

See [SharePoint Framework](/atomic/integration/spfx) for the full setup.

## Module formats [#module-formats]

Both are published, and your bundler picks one from the \`exports\` map:

| Format | File              | Chosen by                     |
| ------ | ----------------- | ----------------------------- |
| ESM    | \`dist/atomic.js\`  | Bundlers and \`import\` in Node |
| CJS    | \`dist/atomic.cjs\` | \`require()\`                   |

Type declarations ship alongside, so nothing needs \`@types/*\`.

The library is written as free functions and plain objects, with no side effects at import time beyond module
evaluation — so a bundler drops what you do not use. Importing \`filter\` alone does not pull in the preview or
audit code.

## Verifying the install [#verifying-the-install]

This is the smallest thing that proves the package resolves and the types are visible. It makes no network
call, so it works before any server configuration exists:

\`\`\`ts title="src/check.ts"
import { AuthMode, filter } from "@sinequa/atomic";

// A filter is a plain object — no client, no configuration, no request.
console.log(filter.eq("docformat", "pdf"));
// { field: 'docformat', operator: 'eq', value: 'pdf' }

console.log(AuthMode.credentials().kind);
// 'credentials'
\`\`\`

If your editor resolves \`filter\` and \`AuthMode\` and the script prints those two lines, the install is sound and
everything left to configure is on the server side.

## What's next [#whats-next]

<Cards>
  <Card title="Developing against a remote server" href="/atomic/start/proxy">
    Unless your application is served by the Sinequa server itself, you need a proxy — read this before the
    first request.
  </Card>

  <Card title="Prerequisites" href="/atomic/start/prerequisites">
    What must exist on the server before a request can succeed.
  </Card>

  <Card title="Your first search" href="/atomic/start/first-search">
    From an empty file to rendered results.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`Node 18 or later, or any current browser. The package has **no runtime dependencies** — nothing else is
installed with it.`},{heading:`entry-points`,content:`Two for the client — the difference matters only in SharePoint — and three more for drawing a network graph.`},{heading:`entry-points`,content:`<File name="." />`},{heading:`entry-points`,content:`<File name="spfx" />`},{heading:`entry-points`,content:`<File name="." />`},{heading:`entry-points`,content:`<File name="vis" />`},{heading:`entry-points`,content:`<File name="cosmos" />`},{heading:`entry-points`,content:`Import from`},{heading:`entry-points`,content:`Use it when`},{heading:`entry-points`,content:"`@sinequa/atomic`"},{heading:`entry-points`,content:`Everywhere: browser, Node, Angular, React, a web component.`},{heading:`entry-points`,content:"`@sinequa/atomic/spfx`"},{heading:`entry-points`,content:"Inside a SharePoint Framework web part, where requests must travel through the host's `AadHttpClient`."},{heading:`entry-points`,content:"`@sinequa/atomic/network`"},{heading:`entry-points`,content:`Drawing entities and their co-occurrences as a graph: the model and the aggregation provider.`},{heading:`entry-points`,content:"`@sinequa/atomic/network/vis`, `@sinequa/atomic/network/cosmos`"},{heading:`entry-points`,content:`The engine that draws it, each on its own optional peer dependency. See Network graph.`},{heading:`entry-points`,content:"The `spfx` entry point **re-exports everything** from the root one and adds the SharePoint transport, so a web\npart imports from it exclusively rather than mixing the two."},{heading:`entry-points`,content:`Its peer dependency is optional — install it only for that case:`},{heading:`entry-points`,content:`See SharePoint Framework for the full setup.`},{heading:`module-formats`,content:"Both are published, and your bundler picks one from the `exports` map:"},{heading:`module-formats`,content:`Format`},{heading:`module-formats`,content:`File`},{heading:`module-formats`,content:`Chosen by`},{heading:`module-formats`,content:`ESM`},{heading:`module-formats`,content:"`dist/atomic.js`"},{heading:`module-formats`,content:"Bundlers and `import` in Node"},{heading:`module-formats`,content:`CJS`},{heading:`module-formats`,content:"`dist/atomic.cjs`"},{heading:`module-formats`,content:"`require()`"},{heading:`module-formats`,content:"Type declarations ship alongside, so nothing needs `@types/*`."},{heading:`module-formats`,content:`The library is written as free functions and plain objects, with no side effects at import time beyond module
evaluation — so a bundler drops what you do not use. Importing \`filter\` alone does not pull in the preview or
audit code.`},{heading:`verifying-the-install`,content:`This is the smallest thing that proves the package resolves and the types are visible. It makes no network
call, so it works before any server configuration exists:`},{heading:`verifying-the-install`,content:"If your editor resolves `filter` and `AuthMode` and the script prints those two lines, the install is sound and\neverything left to configure is on the server side."},{heading:`whats-next`,content:`Unless your application is served by the Sinequa server itself, you need a proxy — read this before the
first request.`},{heading:`whats-next`,content:`What must exist on the server before a request can succeed.`},{heading:`whats-next`,content:`From an empty file to rendered results.`}],headings:[{id:`entry-points`,content:`Entry points`},{id:`module-formats`,content:`Module formats`},{id:`verifying-the-install`,content:`Verifying the install`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#entry-points`,title:(0,n.jsx)(n.Fragment,{children:`Entry points`})},{depth:2,url:`#module-formats`,title:(0,n.jsx)(n.Fragment,{children:`Module formats`})},{depth:2,url:`#verifying-the-install`,title:(0,n.jsx)(n.Fragment,{children:`Verifying the install`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Card:r,Cards:i,File:a,Files:o,Folder:s}=t;return r||l(`Card`,!0),i||l(`Cards`,!0),a||l(`File`,!0),o||l(`Files`,!0),s||l(`Folder`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`npm`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`npm`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` install`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` @sinequa/atomic`})]})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Node 18 or later, or any current browser. The package has `,(0,n.jsx)(t.strong,{children:`no runtime dependencies`}),` — nothing else is
installed with it.`]}),`
`,(0,n.jsx)(t.h2,{id:`entry-points`,children:`Entry points`}),`
`,(0,n.jsx)(t.p,{children:`Two for the client — the difference matters only in SharePoint — and three more for drawing a network graph.`}),`
`,(0,n.jsx)(o,{children:(0,n.jsxs)(s,{name:`@sinequa/atomic`,defaultOpen:!0,children:[(0,n.jsx)(a,{name:`.`}),(0,n.jsx)(a,{name:`spfx`}),(0,n.jsxs)(s,{name:`network`,children:[(0,n.jsx)(a,{name:`.`}),(0,n.jsx)(a,{name:`vis`}),(0,n.jsx)(a,{name:`cosmos`})]})]})}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Import from`}),(0,n.jsx)(t.th,{children:`Use it when`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`@sinequa/atomic`})}),(0,n.jsx)(t.td,{children:`Everywhere: browser, Node, Angular, React, a web component.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`@sinequa/atomic/spfx`})}),(0,n.jsxs)(t.td,{children:[`Inside a SharePoint Framework web part, where requests must travel through the host's `,(0,n.jsx)(t.code,{children:`AadHttpClient`}),`.`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`@sinequa/atomic/network`})}),(0,n.jsx)(t.td,{children:`Drawing entities and their co-occurrences as a graph: the model and the aggregation provider.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`@sinequa/atomic/network/vis`}),`, `,(0,n.jsx)(t.code,{children:`@sinequa/atomic/network/cosmos`})]}),(0,n.jsxs)(t.td,{children:[`The engine that draws it, each on its own optional peer dependency. See `,(0,n.jsx)(t.a,{href:`/atomic/integration/network-graph`,children:`Network graph`}),`.`]})]})]})]}),`
`,(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.code,{children:`spfx`}),` entry point `,(0,n.jsx)(t.strong,{children:`re-exports everything`}),` from the root one and adds the SharePoint transport, so a web
part imports from it exclusively rather than mixing the two.`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/webpart.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// Everything the root entry point offers, plus the SharePoint transport.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { createAtomicClient, createSpfxHttpAdapter } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic/spfx"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]})]})})}),`
`,(0,n.jsx)(t.p,{children:`Its peer dependency is optional — install it only for that case:`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`SharePoint only`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`npm`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` install`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` @microsoft/sp-http`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` --save-peer`})]})})})}),`
`,(0,n.jsxs)(t.p,{children:[`See `,(0,n.jsx)(t.a,{href:`/atomic/integration/spfx`,children:`SharePoint Framework`}),` for the full setup.`]}),`
`,(0,n.jsx)(t.h2,{id:`module-formats`,children:`Module formats`}),`
`,(0,n.jsxs)(t.p,{children:[`Both are published, and your bundler picks one from the `,(0,n.jsx)(t.code,{children:`exports`}),` map:`]}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Format`}),(0,n.jsx)(t.th,{children:`File`}),(0,n.jsx)(t.th,{children:`Chosen by`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`ESM`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`dist/atomic.js`})}),(0,n.jsxs)(t.td,{children:[`Bundlers and `,(0,n.jsx)(t.code,{children:`import`}),` in Node`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`CJS`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`dist/atomic.cjs`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`require()`})})]})]})]}),`
`,(0,n.jsxs)(t.p,{children:[`Type declarations ship alongside, so nothing needs `,(0,n.jsx)(t.code,{children:`@types/*`}),`.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The library is written as free functions and plain objects, with no side effects at import time beyond module
evaluation — so a bundler drops what you do not use. Importing `,(0,n.jsx)(t.code,{children:`filter`}),` alone does not pull in the preview or
audit code.`]}),`
`,(0,n.jsx)(t.h2,{id:`verifying-the-install`,children:`Verifying the install`}),`
`,(0,n.jsx)(t.p,{children:`This is the smallest thing that proves the package resolves and the types are visible. It makes no network
call, so it works before any server configuration exists:`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/check.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AuthMode, filter } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// A filter is a plain object — no client, no configuration, no request.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(filter.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`eq`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"docformat"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"pdf"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`));`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// { field: 'docformat', operator: 'eq', value: 'pdf' }`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(AuthMode.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`credentials`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`().kind);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// 'credentials'`})})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`If your editor resolves `,(0,n.jsx)(t.code,{children:`filter`}),` and `,(0,n.jsx)(t.code,{children:`AuthMode`}),` and the script prints those two lines, the install is sound and
everything left to configure is on the server side.`]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`Developing against a remote server`,href:`/atomic/start/proxy`,children:(0,n.jsx)(t.p,{children:`Unless your application is served by the Sinequa server itself, you need a proxy — read this before the
first request.`})}),(0,n.jsx)(r,{title:`Prerequisites`,href:`/atomic/start/prerequisites`,children:(0,n.jsx)(t.p,{children:`What must exist on the server before a request can succeed.`})}),(0,n.jsx)(r,{title:`Your first search`,href:`/atomic/start/first-search`,children:(0,n.jsx)(t.p,{children:`From an empty file to rendered results.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};