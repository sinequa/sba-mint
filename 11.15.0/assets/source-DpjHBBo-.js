import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Assistant and agent`,description:`Two generations of the same feature — the agent, shipped with Mint, and the deprecated assistant, which is opt-in. What each one reads, and what they do not share.`,icon:`Sparkles`},i=`

Mint knows **two generations of conversational search**. The **agent** is the agentic version and is part
of Mint. The **assistant** is the original: it is deprecated and **no longer in Mint's default build**, but it can be put back with one command — see
[Reintegrate the assistant](/mint/integration/reintegrate-assistant).

They share almost nothing in the code — different libraries, different configuration, different theming,
different translations. So this section describes them separately, and the table below is what tells you
which one you are looking at.

<Callout title="Which one to build on">
  New work belongs on the **agent**. The assistant is documented here because deployments that reintegrate
  it still need to understand it, not because it is the target.

  Nothing is shared between them, so nothing carries over: a change to one is not a change to the other.
</Callout>

## Telling them apart [#telling-them-apart]

|                    | Assistant                                                      | Agent                                    |
| ------------------ | -------------------------------------------------------------- | ---------------------------------------- |
| Status             | the original — deprecated, opt-in (\`npm run assistant:enable\`) | the agentic version, the target, shipped |
| Route              | \`/assistant\`                                                   | **\`/chat\`**                              |
| Library            | \`@sinequa/assistant\`                                           | \`@sinequa/agent\`                         |
| Configuration      | the \`assistants\` JSON                                          | the \`agents\` JSON                        |
| Instance name      | \`standalone-assistant\`                                         | \`chatSearchInstance\`                     |
| Theme contract     | \`--ast-*\` on \`:root\`                                           | a gated bridge onto galactik tokens      |
| i18n scopes        | \`chat*\`, \`saved-chats\`, …                                      | \`agt-*\`                                  |
| Saved chats        | a column inside the page                                       | the application sidebar                  |
| Opening a document | a modal sheet **over** the page                                | splits the page 60/40, draggable         |

<Callout type="warn" title="The names are crossed, and it trips everyone">
  The **assistant*&#x2A; is the one labelled &#x2A;*"Chats"** in the navigation. The **agent*&#x2A; is the one whose route
  is &#x2A;*\`/chat\`**.

  So the sidebar entry named "Chats" does *not* lead to \`/chat\`. Read the table above before mapping
  anything by name.
</Callout>

## What Mint owns [#what-mint-owns]

Very little in both cases, and knowing the boundary saves looking in the wrong repository.

For the **assistant** (once reintegrated), Mint owns one wrapper component — which serves four call sites, only one of which
is the page — plus the theme token bridge and the search context it passes in.

For the **agent**, Mint mounts **one** library component on the page. Everything below it — the composer,
message rendering, tool cards, the state machine, the SignalR transport, saved-chat persistence, the
settings modal — is the library's, and not Mint's to configure.

<Cards>
  <Card title="The assistant page" href="/mint/assistant/assistant-page">
    The wrapper, the search context that flows in from the URL, and the chain that opens a cited
    document.
  </Card>

  <Card title="The agent page" href="/mint/assistant/agent-page">
    The newer generation: its own configuration, its own theme gate, a resizable split, and the
    connection toasts Mint wires by hand.
  </Card>

  <Card title="Attachments and upload" href="/mint/assistant/attachments-and-upload">
    Three things that share a name and nothing else — attaching an indexed document, uploading a file,
    and the Sources facet.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`Mint knows **two generations of conversational search**. The **agent** is the agentic version and is part
of Mint. The **assistant** is the original: it is deprecated and **no longer in Mint's default build**, but it can be put back with one command — see
Reintegrate the assistant.`},{heading:void 0,content:`They share almost nothing in the code — different libraries, different configuration, different theming,
different translations. So this section describes them separately, and the table below is what tells you
which one you are looking at.`},{heading:void 0,content:`New work belongs on the **agent**. The assistant is documented here because deployments that reintegrate
it still need to understand it, not because it is the target.`},{heading:void 0,content:`Nothing is shared between them, so nothing carries over: a change to one is not a change to the other.`},{heading:`telling-them-apart`,content:`Assistant`},{heading:`telling-them-apart`,content:`Agent`},{heading:`telling-them-apart`,content:`Status`},{heading:`telling-them-apart`,content:"the original — deprecated, opt-in (`npm run assistant:enable`)"},{heading:`telling-them-apart`,content:`the agentic version, the target, shipped`},{heading:`telling-them-apart`,content:`Route`},{heading:`telling-them-apart`,content:"`/assistant`"},{heading:`telling-them-apart`,content:"**`/chat`**"},{heading:`telling-them-apart`,content:`Library`},{heading:`telling-them-apart`,content:"`@sinequa/assistant`"},{heading:`telling-them-apart`,content:"`@sinequa/agent`"},{heading:`telling-them-apart`,content:`Configuration`},{heading:`telling-them-apart`,content:"the `assistants` JSON"},{heading:`telling-them-apart`,content:"the `agents` JSON"},{heading:`telling-them-apart`,content:`Instance name`},{heading:`telling-them-apart`,content:"`standalone-assistant`"},{heading:`telling-them-apart`,content:"`chatSearchInstance`"},{heading:`telling-them-apart`,content:`Theme contract`},{heading:`telling-them-apart`,content:"`--ast-*` on `:root`"},{heading:`telling-them-apart`,content:`a gated bridge onto galactik tokens`},{heading:`telling-them-apart`,content:`i18n scopes`},{heading:`telling-them-apart`,content:"`chat*`, `saved-chats`, …"},{heading:`telling-them-apart`,content:"`agt-*`"},{heading:`telling-them-apart`,content:`Saved chats`},{heading:`telling-them-apart`,content:`a column inside the page`},{heading:`telling-them-apart`,content:`the application sidebar`},{heading:`telling-them-apart`,content:`Opening a document`},{heading:`telling-them-apart`,content:`a modal sheet **over** the page`},{heading:`telling-them-apart`,content:`splits the page 60/40, draggable`},{heading:`telling-them-apart`,content:'The **assistant*&#x2A; is the one labelled &#x2A;*"Chats"** in the navigation. The **agent*&#x2A; is the one whose route\nis &#x2A;*`/chat`**.'},{heading:`telling-them-apart`,content:'So the sidebar entry named "Chats" does *not* lead to `/chat`. Read the table above before mapping\nanything by name.'},{heading:`what-mint-owns`,content:`Very little in both cases, and knowing the boundary saves looking in the wrong repository.`},{heading:`what-mint-owns`,content:`For the **assistant** (once reintegrated), Mint owns one wrapper component — which serves four call sites, only one of which
is the page — plus the theme token bridge and the search context it passes in.`},{heading:`what-mint-owns`,content:`For the **agent**, Mint mounts **one** library component on the page. Everything below it — the composer,
message rendering, tool cards, the state machine, the SignalR transport, saved-chat persistence, the
settings modal — is the library's, and not Mint's to configure.`},{heading:`what-mint-owns`,content:`The wrapper, the search context that flows in from the URL, and the chain that opens a cited
document.`},{heading:`what-mint-owns`,content:`The newer generation: its own configuration, its own theme gate, a resizable split, and the
connection toasts Mint wires by hand.`},{heading:`what-mint-owns`,content:`Three things that share a name and nothing else — attaching an indexed document, uploading a file,
and the Sources facet.`}],headings:[{id:`telling-them-apart`,content:`Telling them apart`},{id:`what-mint-owns`,content:`What Mint owns`}]},o=[{depth:2,url:`#telling-them-apart`,title:(0,n.jsx)(n.Fragment,{children:`Telling them apart`})},{depth:2,url:`#what-mint-owns`,title:(0,n.jsx)(n.Fragment,{children:`What Mint owns`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Callout:r,Card:i,Cards:a}=t;return r||l(`Callout`,!0),i||l(`Card`,!0),a||l(`Cards`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`Mint knows `,(0,n.jsx)(t.strong,{children:`two generations of conversational search`}),`. The `,(0,n.jsx)(t.strong,{children:`agent`}),` is the agentic version and is part
of Mint. The `,(0,n.jsx)(t.strong,{children:`assistant`}),` is the original: it is deprecated and `,(0,n.jsx)(t.strong,{children:`no longer in Mint's default build`}),`, but it can be put back with one command — see
`,(0,n.jsx)(t.a,{href:`/mint/integration/reintegrate-assistant`,children:`Reintegrate the assistant`}),`.`]}),`
`,(0,n.jsx)(t.p,{children:`They share almost nothing in the code — different libraries, different configuration, different theming,
different translations. So this section describes them separately, and the table below is what tells you
which one you are looking at.`}),`
`,(0,n.jsxs)(r,{title:`Which one to build on`,children:[(0,n.jsxs)(t.p,{children:[`New work belongs on the `,(0,n.jsx)(t.strong,{children:`agent`}),`. The assistant is documented here because deployments that reintegrate
it still need to understand it, not because it is the target.`]}),(0,n.jsx)(t.p,{children:`Nothing is shared between them, so nothing carries over: a change to one is not a change to the other.`})]}),`
`,(0,n.jsx)(t.h2,{id:`telling-them-apart`,children:`Telling them apart`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{}),(0,n.jsx)(t.th,{children:`Assistant`}),(0,n.jsx)(t.th,{children:`Agent`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Status`}),(0,n.jsxs)(t.td,{children:[`the original — deprecated, opt-in (`,(0,n.jsx)(t.code,{children:`npm run assistant:enable`}),`)`]}),(0,n.jsx)(t.td,{children:`the agentic version, the target, shipped`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Route`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`/assistant`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.strong,{children:(0,n.jsx)(t.code,{children:`/chat`})})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Library`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`@sinequa/assistant`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`@sinequa/agent`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Configuration`}),(0,n.jsxs)(t.td,{children:[`the `,(0,n.jsx)(t.code,{children:`assistants`}),` JSON`]}),(0,n.jsxs)(t.td,{children:[`the `,(0,n.jsx)(t.code,{children:`agents`}),` JSON`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Instance name`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`standalone-assistant`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`chatSearchInstance`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Theme contract`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`--ast-*`}),` on `,(0,n.jsx)(t.code,{children:`:root`})]}),(0,n.jsx)(t.td,{children:`a gated bridge onto galactik tokens`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`i18n scopes`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`chat*`}),`, `,(0,n.jsx)(t.code,{children:`saved-chats`}),`, …`]}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`agt-*`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Saved chats`}),(0,n.jsx)(t.td,{children:`a column inside the page`}),(0,n.jsx)(t.td,{children:`the application sidebar`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Opening a document`}),(0,n.jsxs)(t.td,{children:[`a modal sheet `,(0,n.jsx)(t.strong,{children:`over`}),` the page`]}),(0,n.jsx)(t.td,{children:`splits the page 60/40, draggable`})]})]})]}),`
`,(0,n.jsxs)(r,{type:`warn`,title:`The names are crossed, and it trips everyone`,children:[(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.strong,{children:`assistant`}),` is the one labelled `,(0,n.jsx)(t.strong,{children:`"Chats"`}),` in the navigation. The `,(0,n.jsx)(t.strong,{children:`agent`}),` is the one whose route
is `,(0,n.jsx)(t.strong,{children:(0,n.jsx)(t.code,{children:`/chat`})}),`.`]}),(0,n.jsxs)(t.p,{children:[`So the sidebar entry named "Chats" does `,(0,n.jsx)(t.em,{children:`not`}),` lead to `,(0,n.jsx)(t.code,{children:`/chat`}),`. Read the table above before mapping
anything by name.`]})]}),`
`,(0,n.jsx)(t.h2,{id:`what-mint-owns`,children:`What Mint owns`}),`
`,(0,n.jsx)(t.p,{children:`Very little in both cases, and knowing the boundary saves looking in the wrong repository.`}),`
`,(0,n.jsxs)(t.p,{children:[`For the `,(0,n.jsx)(t.strong,{children:`assistant`}),` (once reintegrated), Mint owns one wrapper component — which serves four call sites, only one of which
is the page — plus the theme token bridge and the search context it passes in.`]}),`
`,(0,n.jsxs)(t.p,{children:[`For the `,(0,n.jsx)(t.strong,{children:`agent`}),`, Mint mounts `,(0,n.jsx)(t.strong,{children:`one`}),` library component on the page. Everything below it — the composer,
message rendering, tool cards, the state machine, the SignalR transport, saved-chat persistence, the
settings modal — is the library's, and not Mint's to configure.`]}),`
`,(0,n.jsxs)(a,{children:[(0,n.jsx)(i,{title:`The assistant page`,href:`/mint/assistant/assistant-page`,children:(0,n.jsx)(t.p,{children:`The wrapper, the search context that flows in from the URL, and the chain that opens a cited
document.`})}),(0,n.jsx)(i,{title:`The agent page`,href:`/mint/assistant/agent-page`,children:(0,n.jsx)(t.p,{children:`The newer generation: its own configuration, its own theme gate, a resizable split, and the
connection toasts Mint wires by hand.`})}),(0,n.jsx)(i,{title:`Attachments and upload`,href:`/mint/assistant/attachments-and-upload`,children:(0,n.jsx)(t.p,{children:`Three things that share a name and nothing else — attaching an indexed document, uploading a file,
and the Sources facet.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};