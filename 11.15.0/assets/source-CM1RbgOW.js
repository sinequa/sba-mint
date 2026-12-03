import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Core`,description:`What happens before the first pixel — the startup sequence, the two planes of configuration and state, how requests leave and come back, routing, theming, and where errors go.`,icon:`Boxes`},i=`

Everything on this page happens **before the application renders anything**. Startup blocks on it:
configuration, sign-in, the application configuration, the user settings. By the time the first
component exists, all of that has already succeeded — or the user is on the error page.

That is worth stating up front because it explains a whole class of symptom. If something is missing at
first paint, it is usually not a rendering problem.

<Callout title="Two things to hold on to">
  **Mint defines no store.** Not one. Every store comes from the library, every one is provided at the
  root, and every write goes through a store method. So the question "is this state local or global" has a
  single answer here: global.

  **The configuration object is live and shared by reference.** It is not injected, and that is
  deliberate — three libraries read it directly rather than through Angular. Configuring the application
  means writing to that object, not providing a service.
</Callout>

<Cards>
  <Card title="Bootstrap" href="/mint/core/bootstrap">
    The startup sequence in order, what blocks the first render, what re-runs it, and the three exits
    on failure.
  </Card>

  <Card title="Configuration and state" href="/mint/core/configuration">
    Two planes that look alike and never talk: the live configuration object, and the signal stores.
    Plus the precedence rules that decide who wins.
  </Card>

  <Card title="Request channels" href="/mint/core/request-channels">
    Two disjoint channels, the interceptor chain, the 401 recovery on each side, and the endpoints
    that are deliberately silent.
  </Card>

  <Card title="Routing" href="/mint/core/routing">
    Why the route table you read is not the route table that runs, hash routing, input binding, and
    the reuse strategy.
  </Card>

  <Card title="Theming" href="/mint/core/theming">
    How Mint supplies a theme to three libraries that do not ship one — and why a single Tailwind pass
    is a constraint rather than a choice.
  </Card>

  <Card title="Errors" href="/mint/core/errors">
    Where an error surfaces, where it is swallowed on purpose, and the four HTTP statuses that are the
    only ones anyone hears about.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`Everything on this page happens **before the application renders anything**. Startup blocks on it:
configuration, sign-in, the application configuration, the user settings. By the time the first
component exists, all of that has already succeeded — or the user is on the error page.`},{heading:void 0,content:`That is worth stating up front because it explains a whole class of symptom. If something is missing at
first paint, it is usually not a rendering problem.`},{heading:void 0,content:`**Mint defines no store.** Not one. Every store comes from the library, every one is provided at the
root, and every write goes through a store method. So the question "is this state local or global" has a
single answer here: global.`},{heading:void 0,content:`**The configuration object is live and shared by reference.** It is not injected, and that is
deliberate — three libraries read it directly rather than through Angular. Configuring the application
means writing to that object, not providing a service.`},{heading:void 0,content:`The startup sequence in order, what blocks the first render, what re-runs it, and the three exits
on failure.`},{heading:void 0,content:`Two planes that look alike and never talk: the live configuration object, and the signal stores.
Plus the precedence rules that decide who wins.`},{heading:void 0,content:`Two disjoint channels, the interceptor chain, the 401 recovery on each side, and the endpoints
that are deliberately silent.`},{heading:void 0,content:`Why the route table you read is not the route table that runs, hash routing, input binding, and
the reuse strategy.`},{heading:void 0,content:`How Mint supplies a theme to three libraries that do not ship one — and why a single Tailwind pass
is a constraint rather than a choice.`},{heading:void 0,content:`Where an error surfaces, where it is swallowed on purpose, and the four HTTP statuses that are the
only ones anyone hears about.`}],headings:[]},o=[];function s(e){let t={p:`p`,strong:`strong`,...e.components},{Callout:r,Card:i,Cards:a}=t;return r||l(`Callout`,!0),i||l(`Card`,!0),a||l(`Cards`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`Everything on this page happens `,(0,n.jsx)(t.strong,{children:`before the application renders anything`}),`. Startup blocks on it:
configuration, sign-in, the application configuration, the user settings. By the time the first
component exists, all of that has already succeeded — or the user is on the error page.`]}),`
`,(0,n.jsx)(t.p,{children:`That is worth stating up front because it explains a whole class of symptom. If something is missing at
first paint, it is usually not a rendering problem.`}),`
`,(0,n.jsxs)(r,{title:`Two things to hold on to`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Mint defines no store.`}),` Not one. Every store comes from the library, every one is provided at the
root, and every write goes through a store method. So the question "is this state local or global" has a
single answer here: global.`]}),(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`The configuration object is live and shared by reference.`}),` It is not injected, and that is
deliberate — three libraries read it directly rather than through Angular. Configuring the application
means writing to that object, not providing a service.`]})]}),`
`,(0,n.jsxs)(a,{children:[(0,n.jsx)(i,{title:`Bootstrap`,href:`/mint/core/bootstrap`,children:(0,n.jsx)(t.p,{children:`The startup sequence in order, what blocks the first render, what re-runs it, and the three exits
on failure.`})}),(0,n.jsx)(i,{title:`Configuration and state`,href:`/mint/core/configuration`,children:(0,n.jsx)(t.p,{children:`Two planes that look alike and never talk: the live configuration object, and the signal stores.
Plus the precedence rules that decide who wins.`})}),(0,n.jsx)(i,{title:`Request channels`,href:`/mint/core/request-channels`,children:(0,n.jsx)(t.p,{children:`Two disjoint channels, the interceptor chain, the 401 recovery on each side, and the endpoints
that are deliberately silent.`})}),(0,n.jsx)(i,{title:`Routing`,href:`/mint/core/routing`,children:(0,n.jsx)(t.p,{children:`Why the route table you read is not the route table that runs, hash routing, input binding, and
the reuse strategy.`})}),(0,n.jsx)(i,{title:`Theming`,href:`/mint/core/theming`,children:(0,n.jsx)(t.p,{children:`How Mint supplies a theme to three libraries that do not ship one — and why a single Tailwind pass
is a constraint rather than a choice.`})}),(0,n.jsx)(i,{title:`Errors`,href:`/mint/core/errors`,children:(0,n.jsx)(t.p,{children:`Where an error surfaces, where it is swallowed on purpose, and the four HTTP statuses that are the
only ones anyone hears about.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};