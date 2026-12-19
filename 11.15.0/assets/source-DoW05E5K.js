import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Mint`,description:`The Angular application you start from to build a Sinequa search interface — what it gives you, what it does not, and where to begin.`,icon:`LayoutDashboard`},i=`

Mint is a complete Angular search application for Sinequa: authentication, a search page with
facets and tabs, document preview, an agent chat, and the personal-data pages that
go with them. You clone it, point it at a server, and change it.

<Callout title="Not a library">
  Nothing here is installed as a dependency. Mint **is** the application — the code becomes yours
  the moment you copy it, and there is no upgrade path back to an upstream. That is the trade: total
  freedom over the result, and no framework to hide behind when something has to change.

  The libraries underneath it *are* dependencies, and they are documented separately —
  \`@sinequa/atomic\` for everything that talks to the server, \`@sinequa/atomic-angular\` for the
  Angular layer above it. Use the documentation selector at the top of the sidebar to reach them.
</Callout>

## Where to start [#where-to-start]

<Cards>
  <Card title="Install and run" href="/mint/start/install-and-run">
    Two commands and a browser, against a live demo server, before any configuration of your own.
  </Card>

  <Card title="Connect a backend" href="/mint/start/connect-a-backend">
    Point it at your own Sinequa server, and understand what the development proxy stands in for.
  </Card>

  <Card title="Your first change" href="/mint/start/first-customization">
    Replace the logo — the shortest path through the layering every other customisation follows.
  </Card>

  <Card title="Filters and facets" href="/mint/search/filters-and-facets">
    The customisation most integrations need first: which columns the user can narrow results by.
  </Card>
</Cards>

## What you get [#what-you-get]

|                   |                                                                                                                                                             |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Search**        | Full text with facets, tabs, sorting, a search field with suggestions and saved searches, infinite scroll, and the URL as the source of truth for all of it |
| **Documents**     | Preview with entity highlighting, metadata panels, extracts, and multi-selection                                                                            |
| **Agent**         | The \`/chat\` page, backed by \`@sinequa/agent\`, with its own saved conversations                                                                              |
| **Personal data** | Recent searches (the History panel), saved searches (the search field), bookmarks and collections (starred from a result card), and quick filters           |
| **Accessibility** | Landmark zones, skip links, a site map as a second navigation system, and a keyboard shortcut engine                                                        |

## Built on [#built-on]

Angular 22, zoneless, with signals throughout. TypeScript 6.

|                           |                                                                                                                                                                                                               |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| \`@sinequa/atomic\`         | The Sinequa client: authentication, queries, everything that reaches the server                                                                                                                               |
| \`@sinequa/atomic-angular\` | The Angular layer — stores, components, the injection tokens Mint configures                                                                                                                                  |
| \`@sinequa/galactik\`       | The design system and its tokens: every component, icon and token Mint uses                                                                                                                                   |
| \`@sinequa/agent\`          | The chat product, installed by the postinstall rather than the lock file. The deprecated \`@sinequa/assistant\` is no longer shipped — see [Reintegrate the assistant](/mint/integration/reintegrate-assistant) |
| \`@ngrx/signals\`           | Signal stores, for state that outlives a component                                                                                                                                                            |
| TanStack Query            | Server state: the search itself, and its caching                                                                                                                                                              |
| Transloco                 | Translations, including the libraries' own scoped ones                                                                                                                                                        |
| Tailwind CSS 4            | Styling, driven by galactik's tokens rather than by literal values                                                                                                                                            |

Which version of each library goes with which release line: [Library versions](/mint/reference/library-versions).

## What it is not [#what-it-is-not]

* **Not a product.** There is no version of Mint to upgrade to. It is a starting point, and it
  expects to be edited.
* **Not configurable into everything.** A good deal is driven by the app's customisation JSON —
  filters, tabs, logos, feature flags — but anything past that is a code change, and this
  documentation says which is which.
* **Not the libraries.** When a behaviour surprises you, the question is usually which of the two
  layers owns it. The pages here name the boundary each time it matters.

<Callout type="info" title="Galactik only">
  Mint's code imports nothing from \`@sinequa/ui\` any more, and neither does \`@sinequa/atomic-angular\`:
  galactik is the only component library. The older package may still be installed, because
  \`@sinequa/agent\` — added by the postinstall — references it in its type declarations. Do not import it.
</Callout>

<Callout type="info" title="This documentation is being rewritten">
  The sections above are new. \`Configurations\`, \`Features\` and \`In depth\`, further down the sidebar,
  are the previous documentation: still accurate in places, stale in others, and being replaced
  section by section. Where the two disagree, trust the new one — it is written from the source and
  its examples are compiled.
</Callout>
`,a={contents:[{heading:void 0,content:`Mint is a complete Angular search application for Sinequa: authentication, a search page with
facets and tabs, document preview, an agent chat, and the personal-data pages that
go with them. You clone it, point it at a server, and change it.`},{heading:void 0,content:`Nothing here is installed as a dependency. Mint **is** the application — the code becomes yours
the moment you copy it, and there is no upgrade path back to an upstream. That is the trade: total
freedom over the result, and no framework to hide behind when something has to change.`},{heading:void 0,content:"The libraries underneath it *are* dependencies, and they are documented separately —\n`@sinequa/atomic` for everything that talks to the server, `@sinequa/atomic-angular` for the\nAngular layer above it. Use the documentation selector at the top of the sidebar to reach them."},{heading:`where-to-start`,content:`Two commands and a browser, against a live demo server, before any configuration of your own.`},{heading:`where-to-start`,content:`Point it at your own Sinequa server, and understand what the development proxy stands in for.`},{heading:`where-to-start`,content:`Replace the logo — the shortest path through the layering every other customisation follows.`},{heading:`where-to-start`,content:`The customisation most integrations need first: which columns the user can narrow results by.`},{heading:`what-you-get`,content:`**Search**`},{heading:`what-you-get`,content:`Full text with facets, tabs, sorting, a search field with suggestions and saved searches, infinite scroll, and the URL as the source of truth for all of it`},{heading:`what-you-get`,content:`**Documents**`},{heading:`what-you-get`,content:`Preview with entity highlighting, metadata panels, extracts, and multi-selection`},{heading:`what-you-get`,content:`**Agent**`},{heading:`what-you-get`,content:"The `/chat` page, backed by `@sinequa/agent`, with its own saved conversations"},{heading:`what-you-get`,content:`**Personal data**`},{heading:`what-you-get`,content:`Recent searches (the History panel), saved searches (the search field), bookmarks and collections (starred from a result card), and quick filters`},{heading:`what-you-get`,content:`**Accessibility**`},{heading:`what-you-get`,content:`Landmark zones, skip links, a site map as a second navigation system, and a keyboard shortcut engine`},{heading:`built-on`,content:`Angular 22, zoneless, with signals throughout. TypeScript 6.`},{heading:`built-on`,content:"`@sinequa/atomic`"},{heading:`built-on`,content:`The Sinequa client: authentication, queries, everything that reaches the server`},{heading:`built-on`,content:"`@sinequa/atomic-angular`"},{heading:`built-on`,content:`The Angular layer — stores, components, the injection tokens Mint configures`},{heading:`built-on`,content:"`@sinequa/galactik`"},{heading:`built-on`,content:`The design system and its tokens: every component, icon and token Mint uses`},{heading:`built-on`,content:"`@sinequa/agent`"},{heading:`built-on`,content:"The chat product, installed by the postinstall rather than the lock file. The deprecated `@sinequa/assistant` is no longer shipped — see Reintegrate the assistant"},{heading:`built-on`,content:"`@ngrx/signals`"},{heading:`built-on`,content:`Signal stores, for state that outlives a component`},{heading:`built-on`,content:`TanStack Query`},{heading:`built-on`,content:`Server state: the search itself, and its caching`},{heading:`built-on`,content:`Transloco`},{heading:`built-on`,content:`Translations, including the libraries' own scoped ones`},{heading:`built-on`,content:`Tailwind CSS 4`},{heading:`built-on`,content:`Styling, driven by galactik's tokens rather than by literal values`},{heading:`built-on`,content:`Which version of each library goes with which release line: Library versions.`},{heading:`what-it-is-not`,content:`**Not a product.** There is no version of Mint to upgrade to. It is a starting point, and it
expects to be edited.`},{heading:`what-it-is-not`,content:`**Not configurable into everything.** A good deal is driven by the app's customisation JSON —
filters, tabs, logos, feature flags — but anything past that is a code change, and this
documentation says which is which.`},{heading:`what-it-is-not`,content:`**Not the libraries.** When a behaviour surprises you, the question is usually which of the two
layers owns it. The pages here name the boundary each time it matters.`},{heading:`what-it-is-not`,content:"Mint's code imports nothing from `@sinequa/ui` any more, and neither does `@sinequa/atomic-angular`:\ngalactik is the only component library. The older package may still be installed, because\n`@sinequa/agent` — added by the postinstall — references it in its type declarations. Do not import it."},{heading:`what-it-is-not`,content:"The sections above are new. `Configurations`, `Features` and `In depth`, further down the sidebar,\nare the previous documentation: still accurate in places, stale in others, and being replaced\nsection by section. Where the two disagree, trust the new one — it is written from the source and\nits examples are compiled."}],headings:[{id:`where-to-start`,content:`Where to start`},{id:`what-you-get`,content:`What you get`},{id:`built-on`,content:`Built on`},{id:`what-it-is-not`,content:`What it is not`}]},o=[{depth:2,url:`#where-to-start`,title:(0,n.jsx)(n.Fragment,{children:`Where to start`})},{depth:2,url:`#what-you-get`,title:(0,n.jsx)(n.Fragment,{children:`What you get`})},{depth:2,url:`#built-on`,title:(0,n.jsx)(n.Fragment,{children:`Built on`})},{depth:2,url:`#what-it-is-not`,title:(0,n.jsx)(n.Fragment,{children:`What it is not`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Card:i,Cards:a}=t;return r||l(`Callout`,!0),i||l(`Card`,!0),a||l(`Cards`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.p,{children:`Mint is a complete Angular search application for Sinequa: authentication, a search page with
facets and tabs, document preview, an agent chat, and the personal-data pages that
go with them. You clone it, point it at a server, and change it.`}),`
`,(0,n.jsxs)(r,{title:`Not a library`,children:[(0,n.jsxs)(t.p,{children:[`Nothing here is installed as a dependency. Mint `,(0,n.jsx)(t.strong,{children:`is`}),` the application — the code becomes yours
the moment you copy it, and there is no upgrade path back to an upstream. That is the trade: total
freedom over the result, and no framework to hide behind when something has to change.`]}),(0,n.jsxs)(t.p,{children:[`The libraries underneath it `,(0,n.jsx)(t.em,{children:`are`}),` dependencies, and they are documented separately —
`,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),` for everything that talks to the server, `,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular`}),` for the
Angular layer above it. Use the documentation selector at the top of the sidebar to reach them.`]})]}),`
`,(0,n.jsx)(t.h2,{id:`where-to-start`,children:`Where to start`}),`
`,(0,n.jsxs)(a,{children:[(0,n.jsx)(i,{title:`Install and run`,href:`/mint/start/install-and-run`,children:(0,n.jsx)(t.p,{children:`Two commands and a browser, against a live demo server, before any configuration of your own.`})}),(0,n.jsx)(i,{title:`Connect a backend`,href:`/mint/start/connect-a-backend`,children:(0,n.jsx)(t.p,{children:`Point it at your own Sinequa server, and understand what the development proxy stands in for.`})}),(0,n.jsx)(i,{title:`Your first change`,href:`/mint/start/first-customization`,children:(0,n.jsx)(t.p,{children:`Replace the logo — the shortest path through the layering every other customisation follows.`})}),(0,n.jsx)(i,{title:`Filters and facets`,href:`/mint/search/filters-and-facets`,children:(0,n.jsx)(t.p,{children:`The customisation most integrations need first: which columns the user can narrow results by.`})})]}),`
`,(0,n.jsx)(t.h2,{id:`what-you-get`,children:`What you get`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{}),(0,n.jsx)(t.th,{})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.strong,{children:`Search`})}),(0,n.jsx)(t.td,{children:`Full text with facets, tabs, sorting, a search field with suggestions and saved searches, infinite scroll, and the URL as the source of truth for all of it`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.strong,{children:`Documents`})}),(0,n.jsx)(t.td,{children:`Preview with entity highlighting, metadata panels, extracts, and multi-selection`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.strong,{children:`Agent`})}),(0,n.jsxs)(t.td,{children:[`The `,(0,n.jsx)(t.code,{children:`/chat`}),` page, backed by `,(0,n.jsx)(t.code,{children:`@sinequa/agent`}),`, with its own saved conversations`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.strong,{children:`Personal data`})}),(0,n.jsx)(t.td,{children:`Recent searches (the History panel), saved searches (the search field), bookmarks and collections (starred from a result card), and quick filters`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.strong,{children:`Accessibility`})}),(0,n.jsx)(t.td,{children:`Landmark zones, skip links, a site map as a second navigation system, and a keyboard shortcut engine`})]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`built-on`,children:`Built on`}),`
`,(0,n.jsx)(t.p,{children:`Angular 22, zoneless, with signals throughout. TypeScript 6.`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{}),(0,n.jsx)(t.th,{})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`@sinequa/atomic`})}),(0,n.jsx)(t.td,{children:`The Sinequa client: authentication, queries, everything that reaches the server`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular`})}),(0,n.jsx)(t.td,{children:`The Angular layer — stores, components, the injection tokens Mint configures`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`@sinequa/galactik`})}),(0,n.jsx)(t.td,{children:`The design system and its tokens: every component, icon and token Mint uses`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`@sinequa/agent`})}),(0,n.jsxs)(t.td,{children:[`The chat product, installed by the postinstall rather than the lock file. The deprecated `,(0,n.jsx)(t.code,{children:`@sinequa/assistant`}),` is no longer shipped — see `,(0,n.jsx)(t.a,{href:`/mint/integration/reintegrate-assistant`,children:`Reintegrate the assistant`})]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`@ngrx/signals`})}),(0,n.jsx)(t.td,{children:`Signal stores, for state that outlives a component`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`TanStack Query`}),(0,n.jsx)(t.td,{children:`Server state: the search itself, and its caching`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Transloco`}),(0,n.jsx)(t.td,{children:`Translations, including the libraries' own scoped ones`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Tailwind CSS 4`}),(0,n.jsx)(t.td,{children:`Styling, driven by galactik's tokens rather than by literal values`})]})]})]}),`
`,(0,n.jsxs)(t.p,{children:[`Which version of each library goes with which release line: `,(0,n.jsx)(t.a,{href:`/mint/reference/library-versions`,children:`Library versions`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`what-it-is-not`,children:`What it is not`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Not a product.`}),` There is no version of Mint to upgrade to. It is a starting point, and it
expects to be edited.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Not configurable into everything.`}),` A good deal is driven by the app's customisation JSON —
filters, tabs, logos, feature flags — but anything past that is a code change, and this
documentation says which is which.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Not the libraries.`}),` When a behaviour surprises you, the question is usually which of the two
layers owns it. The pages here name the boundary each time it matters.`]}),`
`]}),`
`,(0,n.jsx)(r,{type:`info`,title:`Galactik only`,children:(0,n.jsxs)(t.p,{children:[`Mint's code imports nothing from `,(0,n.jsx)(t.code,{children:`@sinequa/ui`}),` any more, and neither does `,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular`}),`:
galactik is the only component library. The older package may still be installed, because
`,(0,n.jsx)(t.code,{children:`@sinequa/agent`}),` — added by the postinstall — references it in its type declarations. Do not import it.`]})}),`
`,(0,n.jsx)(r,{type:`info`,title:`This documentation is being rewritten`,children:(0,n.jsxs)(t.p,{children:[`The sections above are new. `,(0,n.jsx)(t.code,{children:`Configurations`}),`, `,(0,n.jsx)(t.code,{children:`Features`}),` and `,(0,n.jsx)(t.code,{children:`In depth`}),`, further down the sidebar,
are the previous documentation: still accurate in places, stale in others, and being replaced
section by section. Where the two disagree, trust the new one — it is written from the source and
its examples are compiled.`]})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};