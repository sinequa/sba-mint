import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Documents`,description:`Opening a document beside the results — what the server actually returns, how highlights get their colours, and the message protocol that makes the panel work.`,icon:`FileText`},i=`

Clicking a result opens a panel next to the list. That panel is not a renderer: &#x2A;*the server returns a
URL, and Mint puts it in an iframe.** Everything the panel appears to do to the document — colouring
entities, framing a passage, zooming, turning a page — is a \`postMessage\` conversation with a script
running inside that iframe.

<Callout title="The one fact that reframes everything else">
  The previewed document is a **separate document**, in a separate browsing context, served from a
  cached-content URL the query web service hands back. It is same-origin on purpose — Mint fetches that URL
  directly, both to validate it and to read a markdown conversion — and it is not sandboxed. So it shares
  the renderer's main thread, and a heavy document freezes the whole application.

  That boundary is where most of the surprises live, and it is why the protocol has a page of its own.
</Callout>

<Cards>
  <Card title="The preview panel" href="/mint/documents/preview">
    How a document opens, the deep link that only half works, the three layouts and two breakpoints,
    and the conversion that skips the iframe entirely.
  </Card>

  <Card title="Highlights" href="/mint/documents/highlights">
    Declaring highlight categories, where their CSS is really generated, and why entities in the
    document are not clickable.
  </Card>

  <Card title="The iframe protocol" href="/mint/documents/iframe-protocol">
    Where \`preview.js\` comes from, the two message tables, three different origin postures, and what
    the web-worker flag actually switches.
  </Card>

  <Card title="Internals and performance" href="/mint/documents/internals">
    The measured parts: zoom fitting, size containment, passage frames, and why \`scrollIntoView\` is
    unusable here.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`Clicking a result opens a panel next to the list. That panel is not a renderer: &#x2A;*the server returns a
URL, and Mint puts it in an iframe.** Everything the panel appears to do to the document — colouring
entities, framing a passage, zooming, turning a page — is a \`postMessage\` conversation with a script
running inside that iframe.`},{heading:void 0,content:`The previewed document is a **separate document**, in a separate browsing context, served from a
cached-content URL the query web service hands back. It is same-origin on purpose — Mint fetches that URL
directly, both to validate it and to read a markdown conversion — and it is not sandboxed. So it shares
the renderer's main thread, and a heavy document freezes the whole application.`},{heading:void 0,content:`That boundary is where most of the surprises live, and it is why the protocol has a page of its own.`},{heading:void 0,content:`How a document opens, the deep link that only half works, the three layouts and two breakpoints,
and the conversion that skips the iframe entirely.`},{heading:void 0,content:`Declaring highlight categories, where their CSS is really generated, and why entities in the
document are not clickable.`},{heading:void 0,content:"Where `preview.js` comes from, the two message tables, three different origin postures, and what\nthe web-worker flag actually switches."},{heading:void 0,content:"The measured parts: zoom fitting, size containment, passage frames, and why `scrollIntoView` is\nunusable here."}],headings:[]},o=[];function s(e){let t={code:`code`,p:`p`,strong:`strong`,...e.components},{Callout:r,Card:i,Cards:a}=t;return r||l(`Callout`,!0),i||l(`Card`,!0),a||l(`Cards`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`Clicking a result opens a panel next to the list. That panel is not a renderer: `,(0,n.jsx)(t.strong,{children:`the server returns a
URL, and Mint puts it in an iframe.`}),` Everything the panel appears to do to the document — colouring
entities, framing a passage, zooming, turning a page — is a `,(0,n.jsx)(t.code,{children:`postMessage`}),` conversation with a script
running inside that iframe.`]}),`
`,(0,n.jsxs)(r,{title:`The one fact that reframes everything else`,children:[(0,n.jsxs)(t.p,{children:[`The previewed document is a `,(0,n.jsx)(t.strong,{children:`separate document`}),`, in a separate browsing context, served from a
cached-content URL the query web service hands back. It is same-origin on purpose — Mint fetches that URL
directly, both to validate it and to read a markdown conversion — and it is not sandboxed. So it shares
the renderer's main thread, and a heavy document freezes the whole application.`]}),(0,n.jsx)(t.p,{children:`That boundary is where most of the surprises live, and it is why the protocol has a page of its own.`})]}),`
`,(0,n.jsxs)(a,{children:[(0,n.jsx)(i,{title:`The preview panel`,href:`/mint/documents/preview`,children:(0,n.jsx)(t.p,{children:`How a document opens, the deep link that only half works, the three layouts and two breakpoints,
and the conversion that skips the iframe entirely.`})}),(0,n.jsx)(i,{title:`Highlights`,href:`/mint/documents/highlights`,children:(0,n.jsx)(t.p,{children:`Declaring highlight categories, where their CSS is really generated, and why entities in the
document are not clickable.`})}),(0,n.jsx)(i,{title:`The iframe protocol`,href:`/mint/documents/iframe-protocol`,children:(0,n.jsxs)(t.p,{children:[`Where `,(0,n.jsx)(t.code,{children:`preview.js`}),` comes from, the two message tables, three different origin postures, and what
the web-worker flag actually switches.`]})}),(0,n.jsx)(i,{title:`Internals and performance`,href:`/mint/documents/internals`,children:(0,n.jsxs)(t.p,{children:[`The measured parts: zoom fitting, size containment, passage frames, and why `,(0,n.jsx)(t.code,{children:`scrollIntoView`}),` is
unusable here.`]})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};