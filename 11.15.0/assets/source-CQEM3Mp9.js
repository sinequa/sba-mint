import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Trusted HTML`,description:`Four places where Angular's sanitisation is deliberately turned off, where the trust boundary actually sits, and the three Markdown engines that share no configuration.`,icon:`ShieldCheck`},i=`

Mint renders HTML it did not sanitise, in four places, on purpose. This page says where the boundary is —
because nothing else in the repository does: the security notes cover npm overrides only and are silent on
this.

<Callout title="The rule, stated once">
  **The backend is the trust boundary.** Everything bypassed below comes from the Sinequa server: a document
  conversion, or server-side highlight markup. Same origin, same server that already serves the preview
  iframe and the results.

  Anything else — user input, third-party content, a plugin response — is **outside** that boundary, and none
  of these four paths may be pointed at it.
</Callout>

## The four bypasses [#the-four-bypasses]

<TypeTable
  type="{
  &#x22;The Markdown pipe&#x22;: {
    type: &#x22;bypassSecurityTrustHtml&#x22;,
    description:
      &#x22;Renders a document's Markdown conversion. Combined with html: true on the renderer, so raw HTML inside that Markdown is kept and executed. Exactly one call site — see below.&#x22;
  },
  &#x22;The result card's title&#x22;: {
    type: &#x22;bypassSecurityTrustHtml&#x22;,
    description: &#x22;The display title carries the server's own highlight markup, which is the point of it.&#x22;
  },
  &#x22;The preview iframe's src&#x22;: {
    type: &#x22;bypassSecurityTrustResourceUrl&#x22;,
    description: &#x22;Twice — the cached-content URL and its markdown twin, both prefixed with window.location.origin.&#x22;
  }
}"
/>

<Callout type="warn" title="A comment on the card title says the opposite of what the code does">
  It reads &#x2A;"may contain HTML tags, this will be sanitized"*. The call immediately below **disables**
  sanitisation — that is what the bypass is. The comment is not a nuance; it is backwards, and it is
  misleading about the security posture of the file.
</Callout>

## Where the Markdown pipe is actually used [#where-the-markdown-pipe-is-actually-used]

One import, one usage: the preview's Markdown conversion. And that path is **doubly gated** — the
\`previewMultiConversion\` feature flag has to be on, and the selected conversion's format has to be \`md\` or
\`markdown\`.

So the pipe is not a general-purpose renderer, even though nothing in its signature says so. It is
agnostic: it checks neither the origin nor the format of what it is given.

<Callout type="warn" title="The rule for a second caller">
  Any new consumer inherits \`html: true\` **and** the bypass, with no barrier at all. Reserve the pipe for
  document-conversion content served by the backend. Rendering anything else through it is an XSS sink, and
  the pipe will not stop you.
</Callout>

## Two Markdown engines, and they share nothing [#two-markdown-engines-and-they-share-nothing]

| Engine           | Configuration                                 | Highlighting      |
| ---------------- | --------------------------------------------- | ----------------- |
| Mint's own       | \`html: true\`, \`linkify: true\`, **no plugins** | none              |
| \`@sinequa/agent\` | its own, plus plugins                         | Shiki, dual-theme |

They are independent instances. Adding a plugin to Mint's renderer changes nothing in the chat. That is the
single most common wrong assumption here. (The deprecated \`@sinequa/assistant\` brought a third engine, with
Prism; it is no longer shipped — see [Reintegrate the assistant](/mint/integration/reintegrate-assistant).)

<Callout title="The agent's About panel is the counter-example worth knowing">
  The agent library builds a **second, deliberately hardened** instance for that one panel: \`html: false\`,
  and only two plugins. Its comment explains why — Angular custom elements do not re-bootstrap when a sheet
  is reopened, so the panel came back blank.

  A useful reminder that \`html: true\` is a choice per instance, not a house style.
</Callout>

Shiki is in the tree for the agent library, and is not wired to Mint's own renderer.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Markdown renders as unformatted plain text inside the iframe">
    The \`previewMultiConversion\` flag is off, so the conversion selector never offers the Markdown variant and
    the document goes to the iframe as HTML instead.
  </Accordion>

  <Accordion title="The Markdown area is empty, with only a preview-unavailable message">
    The fetch for the raw text failed. That path is **not** the preview endpoint, so it is not covered by that
    endpoint's deliberate silence — but it does not notify either. The empty state is all you get.
  </Accordion>

  <Accordion title="The rendered Markdown has no styling at all">
    The pipe emits bare HTML. Typography comes from a \`prose\` container, so a new usage needs that class too.
  </Accordion>

  <Accordion title="A plugin added to one renderer changes nothing in the others">
    Three independent instances, as above. Check which engine renders the surface you are looking at before
    configuring anything.
  </Accordion>

  <Accordion title="A backtick inside an inline template comment breaks the file">
    Not Markdown-specific, but it bites hardest here, because these files quote Markdown. A backtick inside a
    comment in a \`template:\` string closes the string, and the error points at the decorator rather than the
    comment.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="The preview panel" href="/mint/documents/preview">
    The conversion that goes through the pipe rather than the iframe.
  </Card>

  <Card title="Result cards" href="/mint/search/result-cards">
    Where the highlighted title is rendered.
  </Card>

  <Card title="The iframe protocol" href="/mint/documents/iframe-protocol">
    The other side of the same trust boundary.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`Mint renders HTML it did not sanitise, in four places, on purpose. This page says where the boundary is —
because nothing else in the repository does: the security notes cover npm overrides only and are silent on
this.`},{heading:void 0,content:`**The backend is the trust boundary.** Everything bypassed below comes from the Sinequa server: a document
conversion, or server-side highlight markup. Same origin, same server that already serves the preview
iframe and the results.`},{heading:void 0,content:`Anything else — user input, third-party content, a plugin response — is **outside** that boundary, and none
of these four paths may be pointed at it.`},{heading:`the-four-bypasses`,content:`<TypeTable
  type="{
  &#x22;The Markdown pipe&#x22;: {
    type: &#x22;bypassSecurityTrustHtml&#x22;,
    description:
      &#x22;Renders a document's Markdown conversion. Combined with html: true on the renderer, so raw HTML inside that Markdown is kept and executed. Exactly one call site — see below.&#x22;
  },
  &#x22;The result card's title&#x22;: {
    type: &#x22;bypassSecurityTrustHtml&#x22;,
    description: &#x22;The display title carries the server's own highlight markup, which is the point of it.&#x22;
  },
  &#x22;The preview iframe's src&#x22;: {
    type: &#x22;bypassSecurityTrustResourceUrl&#x22;,
    description: &#x22;Twice — the cached-content URL and its markdown twin, both prefixed with window.location.origin.&#x22;
  }
}"
/>`},{heading:`the-four-bypasses`,content:`It reads &#x2A;"may contain HTML tags, this will be sanitized"*. The call immediately below **disables**
sanitisation — that is what the bypass is. The comment is not a nuance; it is backwards, and it is
misleading about the security posture of the file.`},{heading:`where-the-markdown-pipe-is-actually-used`,content:"One import, one usage: the preview's Markdown conversion. And that path is **doubly gated** — the\n`previewMultiConversion` feature flag has to be on, and the selected conversion's format has to be `md` or\n`markdown`."},{heading:`where-the-markdown-pipe-is-actually-used`,content:`So the pipe is not a general-purpose renderer, even though nothing in its signature says so. It is
agnostic: it checks neither the origin nor the format of what it is given.`},{heading:`where-the-markdown-pipe-is-actually-used`,content:`Any new consumer inherits \`html: true\` **and** the bypass, with no barrier at all. Reserve the pipe for
document-conversion content served by the backend. Rendering anything else through it is an XSS sink, and
the pipe will not stop you.`},{heading:`two-markdown-engines-and-they-share-nothing`,content:`Engine`},{heading:`two-markdown-engines-and-they-share-nothing`,content:`Configuration`},{heading:`two-markdown-engines-and-they-share-nothing`,content:`Highlighting`},{heading:`two-markdown-engines-and-they-share-nothing`,content:`Mint's own`},{heading:`two-markdown-engines-and-they-share-nothing`,content:"`html: true`, `linkify: true`, **no plugins**"},{heading:`two-markdown-engines-and-they-share-nothing`,content:`none`},{heading:`two-markdown-engines-and-they-share-nothing`,content:"`@sinequa/agent`"},{heading:`two-markdown-engines-and-they-share-nothing`,content:`its own, plus plugins`},{heading:`two-markdown-engines-and-they-share-nothing`,content:`Shiki, dual-theme`},{heading:`two-markdown-engines-and-they-share-nothing`,content:`They are independent instances. Adding a plugin to Mint's renderer changes nothing in the chat. That is the
single most common wrong assumption here. (The deprecated \`@sinequa/assistant\` brought a third engine, with
Prism; it is no longer shipped — see Reintegrate the assistant.)`},{heading:`two-markdown-engines-and-they-share-nothing`,content:`The agent library builds a **second, deliberately hardened** instance for that one panel: \`html: false\`,
and only two plugins. Its comment explains why — Angular custom elements do not re-bootstrap when a sheet
is reopened, so the panel came back blank.`},{heading:`two-markdown-engines-and-they-share-nothing`,content:"A useful reminder that `html: true` is a choice per instance, not a house style."},{heading:`two-markdown-engines-and-they-share-nothing`,content:`Shiki is in the tree for the agent library, and is not wired to Mint's own renderer.`},{heading:`pitfalls`,content:"The `previewMultiConversion` flag is off, so the conversion selector never offers the Markdown variant and\nthe document goes to the iframe as HTML instead."},{heading:`pitfalls`,content:`The fetch for the raw text failed. That path is **not** the preview endpoint, so it is not covered by that
endpoint's deliberate silence — but it does not notify either. The empty state is all you get.`},{heading:`pitfalls`,content:"The pipe emits bare HTML. Typography comes from a `prose` container, so a new usage needs that class too."},{heading:`pitfalls`,content:`Three independent instances, as above. Check which engine renders the surface you are looking at before
configuring anything.`},{heading:`pitfalls`,content:`Not Markdown-specific, but it bites hardest here, because these files quote Markdown. A backtick inside a
comment in a \`template:\` string closes the string, and the error points at the decorator rather than the
comment.`},{heading:`whats-next`,content:`The conversion that goes through the pipe rather than the iframe.`},{heading:`whats-next`,content:`Where the highlighted title is rendered.`},{heading:`whats-next`,content:`The other side of the same trust boundary.`}],headings:[{id:`the-four-bypasses`,content:`The four bypasses`},{id:`where-the-markdown-pipe-is-actually-used`,content:`Where the Markdown pipe is actually used`},{id:`two-markdown-engines-and-they-share-nothing`,content:`Two Markdown engines, and they share nothing`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#the-four-bypasses`,title:(0,n.jsx)(n.Fragment,{children:`The four bypasses`})},{depth:2,url:`#where-the-markdown-pipe-is-actually-used`,title:(0,n.jsx)(n.Fragment,{children:`Where the Markdown pipe is actually used`})},{depth:2,url:`#two-markdown-engines-and-they-share-nothing`,title:(0,n.jsx)(n.Fragment,{children:`Two Markdown engines, and they share nothing`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,TypeTable:c}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.p,{children:`Mint renders HTML it did not sanitise, in four places, on purpose. This page says where the boundary is —
because nothing else in the repository does: the security notes cover npm overrides only and are silent on
this.`}),`
`,(0,n.jsxs)(a,{title:`The rule, stated once`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`The backend is the trust boundary.`}),` Everything bypassed below comes from the Sinequa server: a document
conversion, or server-side highlight markup. Same origin, same server that already serves the preview
iframe and the results.`]}),(0,n.jsxs)(t.p,{children:[`Anything else — user input, third-party content, a plugin response — is `,(0,n.jsx)(t.strong,{children:`outside`}),` that boundary, and none
of these four paths may be pointed at it.`]})]}),`
`,(0,n.jsx)(t.h2,{id:`the-four-bypasses`,children:`The four bypasses`}),`
`,(0,n.jsx)(c,{type:{"The Markdown pipe":{type:`bypassSecurityTrustHtml`,description:`Renders a document's Markdown conversion. Combined with html: true on the renderer, so raw HTML inside that Markdown is kept and executed. Exactly one call site — see below.`},"The result card's title":{type:`bypassSecurityTrustHtml`,description:`The display title carries the server's own highlight markup, which is the point of it.`},"The preview iframe's src":{type:`bypassSecurityTrustResourceUrl`,description:`Twice — the cached-content URL and its markdown twin, both prefixed with window.location.origin.`}}}),`
`,(0,n.jsx)(a,{type:`warn`,title:`A comment on the card title says the opposite of what the code does`,children:(0,n.jsxs)(t.p,{children:[`It reads `,(0,n.jsx)(t.em,{children:`"may contain HTML tags, this will be sanitized"`}),`. The call immediately below `,(0,n.jsx)(t.strong,{children:`disables`}),`
sanitisation — that is what the bypass is. The comment is not a nuance; it is backwards, and it is
misleading about the security posture of the file.`]})}),`
`,(0,n.jsx)(t.h2,{id:`where-the-markdown-pipe-is-actually-used`,children:`Where the Markdown pipe is actually used`}),`
`,(0,n.jsxs)(t.p,{children:[`One import, one usage: the preview's Markdown conversion. And that path is `,(0,n.jsx)(t.strong,{children:`doubly gated`}),` — the
`,(0,n.jsx)(t.code,{children:`previewMultiConversion`}),` feature flag has to be on, and the selected conversion's format has to be `,(0,n.jsx)(t.code,{children:`md`}),` or
`,(0,n.jsx)(t.code,{children:`markdown`}),`.`]}),`
`,(0,n.jsx)(t.p,{children:`So the pipe is not a general-purpose renderer, even though nothing in its signature says so. It is
agnostic: it checks neither the origin nor the format of what it is given.`}),`
`,(0,n.jsx)(a,{type:`warn`,title:`The rule for a second caller`,children:(0,n.jsxs)(t.p,{children:[`Any new consumer inherits `,(0,n.jsx)(t.code,{children:`html: true`}),` `,(0,n.jsx)(t.strong,{children:`and`}),` the bypass, with no barrier at all. Reserve the pipe for
document-conversion content served by the backend. Rendering anything else through it is an XSS sink, and
the pipe will not stop you.`]})}),`
`,(0,n.jsx)(t.h2,{id:`two-markdown-engines-and-they-share-nothing`,children:`Two Markdown engines, and they share nothing`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Engine`}),(0,n.jsx)(t.th,{children:`Configuration`}),(0,n.jsx)(t.th,{children:`Highlighting`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Mint's own`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`html: true`}),`, `,(0,n.jsx)(t.code,{children:`linkify: true`}),`, `,(0,n.jsx)(t.strong,{children:`no plugins`})]}),(0,n.jsx)(t.td,{children:`none`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`@sinequa/agent`})}),(0,n.jsx)(t.td,{children:`its own, plus plugins`}),(0,n.jsx)(t.td,{children:`Shiki, dual-theme`})]})]})]}),`
`,(0,n.jsxs)(t.p,{children:[`They are independent instances. Adding a plugin to Mint's renderer changes nothing in the chat. That is the
single most common wrong assumption here. (The deprecated `,(0,n.jsx)(t.code,{children:`@sinequa/assistant`}),` brought a third engine, with
Prism; it is no longer shipped — see `,(0,n.jsx)(t.a,{href:`/mint/integration/reintegrate-assistant`,children:`Reintegrate the assistant`}),`.)`]}),`
`,(0,n.jsxs)(a,{title:`The agent's About panel is the counter-example worth knowing`,children:[(0,n.jsxs)(t.p,{children:[`The agent library builds a `,(0,n.jsx)(t.strong,{children:`second, deliberately hardened`}),` instance for that one panel: `,(0,n.jsx)(t.code,{children:`html: false`}),`,
and only two plugins. Its comment explains why — Angular custom elements do not re-bootstrap when a sheet
is reopened, so the panel came back blank.`]}),(0,n.jsxs)(t.p,{children:[`A useful reminder that `,(0,n.jsx)(t.code,{children:`html: true`}),` is a choice per instance, not a house style.`]})]}),`
`,(0,n.jsx)(t.p,{children:`Shiki is in the tree for the agent library, and is not wired to Mint's own renderer.`}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`Markdown renders as unformatted plain text inside the iframe`,children:(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.code,{children:`previewMultiConversion`}),` flag is off, so the conversion selector never offers the Markdown variant and
the document goes to the iframe as HTML instead.`]})}),(0,n.jsx)(r,{title:`The Markdown area is empty, with only a preview-unavailable message`,children:(0,n.jsxs)(t.p,{children:[`The fetch for the raw text failed. That path is `,(0,n.jsx)(t.strong,{children:`not`}),` the preview endpoint, so it is not covered by that
endpoint's deliberate silence — but it does not notify either. The empty state is all you get.`]})}),(0,n.jsx)(r,{title:`The rendered Markdown has no styling at all`,children:(0,n.jsxs)(t.p,{children:[`The pipe emits bare HTML. Typography comes from a `,(0,n.jsx)(t.code,{children:`prose`}),` container, so a new usage needs that class too.`]})}),(0,n.jsx)(r,{title:`A plugin added to one renderer changes nothing in the others`,children:(0,n.jsx)(t.p,{children:`Three independent instances, as above. Check which engine renders the surface you are looking at before
configuring anything.`})}),(0,n.jsx)(r,{title:`A backtick inside an inline template comment breaks the file`,children:(0,n.jsxs)(t.p,{children:[`Not Markdown-specific, but it bites hardest here, because these files quote Markdown. A backtick inside a
comment in a `,(0,n.jsx)(t.code,{children:`template:`}),` string closes the string, and the error points at the decorator rather than the
comment.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`The preview panel`,href:`/mint/documents/preview`,children:(0,n.jsx)(t.p,{children:`The conversion that goes through the pipe rather than the iframe.`})}),(0,n.jsx)(o,{title:`Result cards`,href:`/mint/search/result-cards`,children:(0,n.jsx)(t.p,{children:`Where the highlighted title is rendered.`})}),(0,n.jsx)(o,{title:`The iframe protocol`,href:`/mint/documents/iframe-protocol`,children:(0,n.jsx)(t.p,{children:`The other side of the same trust boundary.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};