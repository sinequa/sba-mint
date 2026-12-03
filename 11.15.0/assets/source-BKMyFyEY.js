import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Documents`,description:`Going beyond the hit list — previewing a document, extracting its text, finding similar ones, and tagging it.`,icon:`FileText`},i=`

A search returns records. These pages are about what an interface does with one of them once the user picks it.

<Cards>
  <Card title="Preview" href="/atomic/documents/preview">
    The cached, highlightable rendition of a document, with entity and term highlights addressable by category
    and by position.
  </Card>

  <Card title="Text chunks" href="/atomic/documents/text-chunks">
    Extracting spans of a document's text by offset — the building block for retrieval-augmented generation.
  </Card>

  <Card title="Similar documents" href="/atomic/documents/similar-documents">
    "More like this", from one document rather than from a query.
  </Card>

  <Card title="Sponsored links" href="/atomic/documents/sponsored-links">
    Editorially promoted links, returned outside the engine's ranking.
  </Card>

  <Card title="Labels" href="/atomic/documents/labels">
    User-applied tags, public and private, with their own rights model.
  </Card>
</Cards>

<Callout title="One thing to know before you start">
  A document preview is rendered by the **browser**, in an \`<iframe>\`, from a URL the server hands you. An
  \`<iframe>\` cannot carry an \`Authorization\` header — it authenticates with the session cookie or not at all.
  That is why token-authenticated deployments need the cookie too; see [Bearer token](/atomic/auth/bearer).
</Callout>
`,a={contents:[{heading:void 0,content:`A search returns records. These pages are about what an interface does with one of them once the user picks it.`},{heading:void 0,content:`The cached, highlightable rendition of a document, with entity and term highlights addressable by category
and by position.`},{heading:void 0,content:`Extracting spans of a document's text by offset — the building block for retrieval-augmented generation.`},{heading:void 0,content:`"More like this", from one document rather than from a query.`},{heading:void 0,content:`Editorially promoted links, returned outside the engine's ranking.`},{heading:void 0,content:`User-applied tags, public and private, with their own rights model.`},{heading:void 0,content:"A document preview is rendered by the **browser**, in an `<iframe>`, from a URL the server hands you. An\n`<iframe>` cannot carry an `Authorization` header — it authenticates with the session cookie or not at all.\nThat is why token-authenticated deployments need the cookie too; see Bearer token."}],headings:[]},o=[];function s(e){let t={a:`a`,code:`code`,p:`p`,strong:`strong`,...e.components},{Callout:r,Card:i,Cards:a}=t;return r||l(`Callout`,!0),i||l(`Card`,!0),a||l(`Cards`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.p,{children:`A search returns records. These pages are about what an interface does with one of them once the user picks it.`}),`
`,(0,n.jsxs)(a,{children:[(0,n.jsx)(i,{title:`Preview`,href:`/atomic/documents/preview`,children:(0,n.jsx)(t.p,{children:`The cached, highlightable rendition of a document, with entity and term highlights addressable by category
and by position.`})}),(0,n.jsx)(i,{title:`Text chunks`,href:`/atomic/documents/text-chunks`,children:(0,n.jsx)(t.p,{children:`Extracting spans of a document's text by offset — the building block for retrieval-augmented generation.`})}),(0,n.jsx)(i,{title:`Similar documents`,href:`/atomic/documents/similar-documents`,children:(0,n.jsx)(t.p,{children:`"More like this", from one document rather than from a query.`})}),(0,n.jsx)(i,{title:`Sponsored links`,href:`/atomic/documents/sponsored-links`,children:(0,n.jsx)(t.p,{children:`Editorially promoted links, returned outside the engine's ranking.`})}),(0,n.jsx)(i,{title:`Labels`,href:`/atomic/documents/labels`,children:(0,n.jsx)(t.p,{children:`User-applied tags, public and private, with their own rights model.`})})]}),`
`,(0,n.jsx)(r,{title:`One thing to know before you start`,children:(0,n.jsxs)(t.p,{children:[`A document preview is rendered by the `,(0,n.jsx)(t.strong,{children:`browser`}),`, in an `,(0,n.jsx)(t.code,{children:`<iframe>`}),`, from a URL the server hands you. An
`,(0,n.jsx)(t.code,{children:`<iframe>`}),` cannot carry an `,(0,n.jsx)(t.code,{children:`Authorization`}),` header — it authenticates with the session cookie or not at all.
That is why token-authenticated deployments need the cookie too; see `,(0,n.jsx)(t.a,{href:`/atomic/auth/bearer`,children:`Bearer token`}),`.`]})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};