import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Reference`,description:`Five inventories — the admin JSON files, the CSS token layers, the injection tokens Mint sets, the environment keys and the library versions — each listing what is actually read or used.`,icon:`Library`},i=`

Five short inventories. They exist for one reason: to tell you whether something you can *write* is
something anything **reads**.

<Callout title="Why these pages are short on purpose">
  The \`.d.ts\` files in your editor are the exhaustive reference, and they are always current. Duplicating
  them here would produce a second version of the truth that drifts.

  So these pages carry only what a type cannot tell you: which keys have a reader, what a value falls back
  to when you leave it out, and which entries are declared and inert. That last category is the point —
  a typed key that nothing reads looks exactly like a feature until you go looking.
</Callout>

<Cards>
  <Card title="Admin JSON files" href="/mint/reference/admin-json-files">
    The six customisation files, the keys each one really uses, what the \`routes\` file produces — and
    six typed keys that nothing reads.
  </Card>

  <Card title="CSS token layers" href="/mint/reference/css-tokens">
    Three concentric layers, and which one is the override surface. The other two are not yours.
  </Card>

  <Card title="Injection tokens" href="/mint/reference/injection-tokens">
    What Mint sets and how it differs from the default, what is worth overriding, and three tokens that
    nothing injects.
  </Card>

  <Card title="Environment keys" href="/mint/reference/environment-keys">
    Five files, and for each key the fallback that applies when you leave it out — which is most of
    them.
  </Card>

  <Card title="Library versions" href="/mint/reference/library-versions">
    Which version of each Sinequa library the 11.14 and 11.15 lines use, and what is deprecated.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`Five short inventories. They exist for one reason: to tell you whether something you can *write* is
something anything **reads**.`},{heading:void 0,content:"The `.d.ts` files in your editor are the exhaustive reference, and they are always current. Duplicating\nthem here would produce a second version of the truth that drifts."},{heading:void 0,content:`So these pages carry only what a type cannot tell you: which keys have a reader, what a value falls back
to when you leave it out, and which entries are declared and inert. That last category is the point —
a typed key that nothing reads looks exactly like a feature until you go looking.`},{heading:void 0,content:"The six customisation files, the keys each one really uses, what the `routes` file produces — and\nsix typed keys that nothing reads."},{heading:void 0,content:`Three concentric layers, and which one is the override surface. The other two are not yours.`},{heading:void 0,content:`What Mint sets and how it differs from the default, what is worth overriding, and three tokens that
nothing injects.`},{heading:void 0,content:`Five files, and for each key the fallback that applies when you leave it out — which is most of
them.`},{heading:void 0,content:`Which version of each Sinequa library the 11.14 and 11.15 lines use, and what is deprecated.`}],headings:[]},o=[];function s(e){let t={code:`code`,em:`em`,p:`p`,strong:`strong`,...e.components},{Callout:r,Card:i,Cards:a}=t;return r||l(`Callout`,!0),i||l(`Card`,!0),a||l(`Cards`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`Five short inventories. They exist for one reason: to tell you whether something you can `,(0,n.jsx)(t.em,{children:`write`}),` is
something anything `,(0,n.jsx)(t.strong,{children:`reads`}),`.`]}),`
`,(0,n.jsxs)(r,{title:`Why these pages are short on purpose`,children:[(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.code,{children:`.d.ts`}),` files in your editor are the exhaustive reference, and they are always current. Duplicating
them here would produce a second version of the truth that drifts.`]}),(0,n.jsx)(t.p,{children:`So these pages carry only what a type cannot tell you: which keys have a reader, what a value falls back
to when you leave it out, and which entries are declared and inert. That last category is the point —
a typed key that nothing reads looks exactly like a feature until you go looking.`})]}),`
`,(0,n.jsxs)(a,{children:[(0,n.jsx)(i,{title:`Admin JSON files`,href:`/mint/reference/admin-json-files`,children:(0,n.jsxs)(t.p,{children:[`The six customisation files, the keys each one really uses, what the `,(0,n.jsx)(t.code,{children:`routes`}),` file produces — and
six typed keys that nothing reads.`]})}),(0,n.jsx)(i,{title:`CSS token layers`,href:`/mint/reference/css-tokens`,children:(0,n.jsx)(t.p,{children:`Three concentric layers, and which one is the override surface. The other two are not yours.`})}),(0,n.jsx)(i,{title:`Injection tokens`,href:`/mint/reference/injection-tokens`,children:(0,n.jsx)(t.p,{children:`What Mint sets and how it differs from the default, what is worth overriding, and three tokens that
nothing injects.`})}),(0,n.jsx)(i,{title:`Environment keys`,href:`/mint/reference/environment-keys`,children:(0,n.jsx)(t.p,{children:`Five files, and for each key the fallback that applies when you leave it out — which is most of
them.`})}),(0,n.jsx)(i,{title:`Library versions`,href:`/mint/reference/library-versions`,children:(0,n.jsx)(t.p,{children:`Which version of each Sinequa library the 11.14 and 11.15 lines use, and what is deprecated.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};