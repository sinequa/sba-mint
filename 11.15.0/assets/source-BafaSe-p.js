import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Searching`,description:`Everything a search interface does — text, paging, filters, facets, tabs, autocomplete and the language features on top.`,icon:`Search`},i=`

One call does the searching: \`client.api.query.search(query)\`. The pages here are about everything you build
around it.

\`\`\`ts title="the one call" partial
const result = await client.api.query.search({
  name: "<your-query>",
  text: "quarterly report",
  pageSize: 10,
});
\`\`\`

Documents come back in \`records\`, facet counts in \`aggregations\` — one request, both answers. That is the single
most useful thing to know before reading further.

## The interface, piece by piece [#the-interface-piece-by-piece]

<Cards>
  <Card title="Text and paging" href="/atomic/search/text-and-paging">
    The search box and the pager, including how to read pagination back without arithmetic.
  </Card>

  <Card title="Query syntax" href="/atomic/search/query-syntax">
    What a user can type: exact phrases, concepts, exclusions, patterns.
  </Card>

  <Card title="Filtering results" href="/atomic/search/filters">
    Turning facet clicks, checkboxes and date ranges into a query's filters.
  </Card>

  <Card title="Aggregations" href="/atomic/search/aggregations">
    Rendering facets, loading more items, expanding tree facets.
  </Card>

  <Card title="Tabs, scopes and sorting" href="/atomic/search/tabs-scopes-sorting">
    The three server-configured selectors, and why you should not hardcode their options.
  </Card>

  <Card title="Autocomplete" href="/atomic/search/autocomplete">
    Search-as-you-type suggestions, and cancelling the ones the user outran.
  </Card>
</Cards>

## Beyond keyword search [#beyond-keyword-search]

<Cards>
  <Card title="Language features" href="/atomic/search/nlp-features">
    Answers, passages, spelling correction, query analysis and query intents.
  </Card>

  <Card title="Datasets" href="/atomic/search/datasets">
    Named, parameterised queries for dashboards — and running several searches in one request.
  </Card>

  <Card title="URL state" href="/atomic/search/url-state">
    Making a search shareable and navigable through the address bar.
  </Card>

  <Card title="Export" href="/atomic/search/export">
    Handing the user a CSV or XLSX of a result set.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"One call does the searching: `client.api.query.search(query)`. The pages here are about everything you build\naround it."},{heading:void 0,content:"Documents come back in `records`, facet counts in `aggregations` — one request, both answers. That is the single\nmost useful thing to know before reading further."},{heading:`the-interface-piece-by-piece`,content:`The search box and the pager, including how to read pagination back without arithmetic.`},{heading:`the-interface-piece-by-piece`,content:`What a user can type: exact phrases, concepts, exclusions, patterns.`},{heading:`the-interface-piece-by-piece`,content:`Turning facet clicks, checkboxes and date ranges into a query's filters.`},{heading:`the-interface-piece-by-piece`,content:`Rendering facets, loading more items, expanding tree facets.`},{heading:`the-interface-piece-by-piece`,content:`The three server-configured selectors, and why you should not hardcode their options.`},{heading:`the-interface-piece-by-piece`,content:`Search-as-you-type suggestions, and cancelling the ones the user outran.`},{heading:`beyond-keyword-search`,content:`Answers, passages, spelling correction, query analysis and query intents.`},{heading:`beyond-keyword-search`,content:`Named, parameterised queries for dashboards — and running several searches in one request.`},{heading:`beyond-keyword-search`,content:`Making a search shareable and navigable through the address bar.`},{heading:`beyond-keyword-search`,content:`Handing the user a CSV or XLSX of a result set.`}],headings:[{id:`the-interface-piece-by-piece`,content:`The interface, piece by piece`},{id:`beyond-keyword-search`,content:`Beyond keyword search`}]},o=[{depth:2,url:`#the-interface-piece-by-piece`,title:(0,n.jsx)(n.Fragment,{children:`The interface, piece by piece`})},{depth:2,url:`#beyond-keyword-search`,title:(0,n.jsx)(n.Fragment,{children:`Beyond keyword search`})}];function s(e){let t={code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,...e.components},{Card:r,Cards:i}=t;return r||l(`Card`,!0),i||l(`Cards`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`One call does the searching: `,(0,n.jsx)(t.code,{children:`client.api.query.search(query)`}),`. The pages here are about everything you build
around it.`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`the one call`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` result`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.api.query.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`search`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  name: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"<your-query>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  text: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"quarterly report"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  pageSize: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`10`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`Documents come back in `,(0,n.jsx)(t.code,{children:`records`}),`, facet counts in `,(0,n.jsx)(t.code,{children:`aggregations`}),` — one request, both answers. That is the single
most useful thing to know before reading further.`]}),`
`,(0,n.jsx)(t.h2,{id:`the-interface-piece-by-piece`,children:`The interface, piece by piece`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`Text and paging`,href:`/atomic/search/text-and-paging`,children:(0,n.jsx)(t.p,{children:`The search box and the pager, including how to read pagination back without arithmetic.`})}),(0,n.jsx)(r,{title:`Query syntax`,href:`/atomic/search/query-syntax`,children:(0,n.jsx)(t.p,{children:`What a user can type: exact phrases, concepts, exclusions, patterns.`})}),(0,n.jsx)(r,{title:`Filtering results`,href:`/atomic/search/filters`,children:(0,n.jsx)(t.p,{children:`Turning facet clicks, checkboxes and date ranges into a query's filters.`})}),(0,n.jsx)(r,{title:`Aggregations`,href:`/atomic/search/aggregations`,children:(0,n.jsx)(t.p,{children:`Rendering facets, loading more items, expanding tree facets.`})}),(0,n.jsx)(r,{title:`Tabs, scopes and sorting`,href:`/atomic/search/tabs-scopes-sorting`,children:(0,n.jsx)(t.p,{children:`The three server-configured selectors, and why you should not hardcode their options.`})}),(0,n.jsx)(r,{title:`Autocomplete`,href:`/atomic/search/autocomplete`,children:(0,n.jsx)(t.p,{children:`Search-as-you-type suggestions, and cancelling the ones the user outran.`})})]}),`
`,(0,n.jsx)(t.h2,{id:`beyond-keyword-search`,children:`Beyond keyword search`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`Language features`,href:`/atomic/search/nlp-features`,children:(0,n.jsx)(t.p,{children:`Answers, passages, spelling correction, query analysis and query intents.`})}),(0,n.jsx)(r,{title:`Datasets`,href:`/atomic/search/datasets`,children:(0,n.jsx)(t.p,{children:`Named, parameterised queries for dashboards — and running several searches in one request.`})}),(0,n.jsx)(r,{title:`URL state`,href:`/atomic/search/url-state`,children:(0,n.jsx)(t.p,{children:`Making a search shareable and navigable through the address bar.`})}),(0,n.jsx)(r,{title:`Export`,href:`/atomic/search/export`,children:(0,n.jsx)(t.p,{children:`Handing the user a CSV or XLSX of a result set.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};