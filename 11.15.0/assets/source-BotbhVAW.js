import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Searching`,description:`How a search runs in Mint — from the URL to the rendered results — and the parts of it you configure rather than write.`,icon:`Search`},i=`

The search page is the largest thing in Mint, and almost none of it is a function you call. A
search is described by the URL, run by a query hook, and rendered from stores — so changing its
behaviour usually means changing what goes into that description, not writing a request.

<Callout title="One rule holds the page together">
  The **URL is the source of truth**. Not a store, not component state: every parameter of a search
  lives in the address bar, and the stores are downstream of it. That is what makes a search
  shareable, bookmarkable and survivable across a reload — and it is why a change that does not go
  through the URL appears to work and then vanishes on the next navigation.
</Callout>

<Cards>
  <Card title="Query and results" href="/mint/search/query-and-results">
    What happens between a URL and a rendered list: the gate that decides whether the server is
    asked at all, the infinite query, and the two failure modes that used to look like success.
  </Card>

  <Card title="The URL as state" href="/mint/search/url-state">
    The eight parameters, how they reach the store and come back, and what breaks when a change
    bypasses them.
  </Card>

  <Card title="Filters and facets" href="/mint/search/filters-and-facets">
    Which columns the user can narrow results by, where each facet renders, and why a declared
    filter sometimes renders nothing.
  </Card>

  <Card title="Tabs and sorting" href="/mint/search/tabs-and-sorting">
    Where the tab bar comes from, what a tab click costs you, and the flag that decides whether your
    filters survive it.
  </Card>

  <Card title="Result cards" href="/mint/search/result-cards">
    How a result is rendered, which file decides that, and the injection token that looks like the
    extension point and is not.
  </Card>

  <Card title="Multi-selection" href="/mint/search/multi-selection">
    Selecting several results and acting on them — and why a selection can outlive the page that
    made it.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`The search page is the largest thing in Mint, and almost none of it is a function you call. A
search is described by the URL, run by a query hook, and rendered from stores — so changing its
behaviour usually means changing what goes into that description, not writing a request.`},{heading:void 0,content:`The **URL is the source of truth**. Not a store, not component state: every parameter of a search
lives in the address bar, and the stores are downstream of it. That is what makes a search
shareable, bookmarkable and survivable across a reload — and it is why a change that does not go
through the URL appears to work and then vanishes on the next navigation.`},{heading:void 0,content:`What happens between a URL and a rendered list: the gate that decides whether the server is
asked at all, the infinite query, and the two failure modes that used to look like success.`},{heading:void 0,content:`The eight parameters, how they reach the store and come back, and what breaks when a change
bypasses them.`},{heading:void 0,content:`Which columns the user can narrow results by, where each facet renders, and why a declared
filter sometimes renders nothing.`},{heading:void 0,content:`Where the tab bar comes from, what a tab click costs you, and the flag that decides whether your
filters survive it.`},{heading:void 0,content:`How a result is rendered, which file decides that, and the injection token that looks like the
extension point and is not.`},{heading:void 0,content:`Selecting several results and acting on them — and why a selection can outlive the page that
made it.`}],headings:[]},o=[];function s(e){let t={p:`p`,strong:`strong`,...e.components},{Callout:r,Card:i,Cards:a}=t;return r||l(`Callout`,!0),i||l(`Card`,!0),a||l(`Cards`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.p,{children:`The search page is the largest thing in Mint, and almost none of it is a function you call. A
search is described by the URL, run by a query hook, and rendered from stores — so changing its
behaviour usually means changing what goes into that description, not writing a request.`}),`
`,(0,n.jsx)(r,{title:`One rule holds the page together`,children:(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.strong,{children:`URL is the source of truth`}),`. Not a store, not component state: every parameter of a search
lives in the address bar, and the stores are downstream of it. That is what makes a search
shareable, bookmarkable and survivable across a reload — and it is why a change that does not go
through the URL appears to work and then vanishes on the next navigation.`]})}),`
`,(0,n.jsxs)(a,{children:[(0,n.jsx)(i,{title:`Query and results`,href:`/mint/search/query-and-results`,children:(0,n.jsx)(t.p,{children:`What happens between a URL and a rendered list: the gate that decides whether the server is
asked at all, the infinite query, and the two failure modes that used to look like success.`})}),(0,n.jsx)(i,{title:`The URL as state`,href:`/mint/search/url-state`,children:(0,n.jsx)(t.p,{children:`The eight parameters, how they reach the store and come back, and what breaks when a change
bypasses them.`})}),(0,n.jsx)(i,{title:`Filters and facets`,href:`/mint/search/filters-and-facets`,children:(0,n.jsx)(t.p,{children:`Which columns the user can narrow results by, where each facet renders, and why a declared
filter sometimes renders nothing.`})}),(0,n.jsx)(i,{title:`Tabs and sorting`,href:`/mint/search/tabs-and-sorting`,children:(0,n.jsx)(t.p,{children:`Where the tab bar comes from, what a tab click costs you, and the flag that decides whether your
filters survive it.`})}),(0,n.jsx)(i,{title:`Result cards`,href:`/mint/search/result-cards`,children:(0,n.jsx)(t.p,{children:`How a result is rendered, which file decides that, and the injection token that looks like the
extension point and is not.`})}),(0,n.jsx)(i,{title:`Multi-selection`,href:`/mint/search/multi-selection`,children:(0,n.jsx)(t.p,{children:`Selecting several results and acting on them — and why a selection can outlive the page that
made it.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};