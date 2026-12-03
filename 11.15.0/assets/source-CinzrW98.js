import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Audit`,description:`What Mint actually reports to the audit log, by which transport, with what enrichment — plus four things that look like audit machinery and are not, and one event that fires twice per tab round-trip.`,icon:`ScrollText`},i=`

Audit events reach the server three different ways, and the differences are not cosmetic: **two of the
three arrive without the session id and the URL**, which the server reads.

## Three producers, three transports [#three-producers-three-transports]

<TypeTable
  type="{
  &#x22;Riding along on a request&#x22;: {
    type: &#x22;an audit record in the body&#x22;,
    description:
      &#x22;The search, the multi-search, the preview and the export each tuck a record into their own POST. This is the common case — and it is the one where the enrichment below does NOT happen.&#x22;
  },
  &#x22;Standalone, through the service&#x22;: {
    type: &#x22;POST api/v1/audit.notify&#x22;,
    description: &#x22;Guarded on being authenticated. Also unenriched.&#x22;
  },
  &#x22;Standalone, through the free function&#x22;: {
    type: &#x22;POST api/v1/audit.notify&#x22;,
    description:
      &#x22;Used by exactly one caller — closing a preview — and deliberately, because the free function is what adds the session id and the URL. The comment at that call site says so.&#x22;
  }
}"
/>

<Callout type="warn" title="The session id and URL are added on four paths only">
  Not by the transport, and not by the service: only the free \`notify\` function, the aggregation call, the
  export call and the user-settings writes add them.

  So \`Search_Text\`, \`Search_Sort\`, \`Doc_Preview\` and everything going through the audit service arrive
  **without** either field, while \`Preview_Close\` carries both. The session id is a GUID that regenerates
  after ten minutes of inactivity.

  What the server does with the difference is a backend question this repository cannot answer — but the
  asymmetry is worth knowing before reading a report.
</Callout>

## What Mint actually emits [#what-mint-actually-emits]

| Event                                                      | Triggered by                                            |
| ---------------------------------------------------------- | ------------------------------------------------------- |
| \`Search_Text\`                                              | **every page** of the infinite scroll, not every search |
| \`Search_Sort\`                                              | changing the sort                                       |
| \`Doc_Preview\`                                              | opening a preview                                       |
| \`Preview_Close\`                                            | the preview component being destroyed                   |
| \`Click_ResultLink\`, \`Navigation_Return\`                    | opening a document externally                           |
| \`UserFeedback_UserFeedback\`                                | the feedback dialog                                     |
| \`Search_Like\`, \`Search_Disike\`                             | the thumbs — and yes, that is the spelling              |
| \`Login_*\`, \`Change_Password_*\`, \`Send_Reset_Password_Link\` | the authentication pages                                |

The document events carry a rich detail: the document id, its rank, title, source, collection, result id,
filename, extension, index and the total result count.

<Callout type="warn" title="An event type is just a string">
  The type accepts any string — the union is widened — so a typo compiles. \`Search_Disike\` is in the shipped
  library and is not in the enumeration; it reaches the server exactly as written.
</Callout>

## Four things that look like audit machinery and are not [#four-things-that-look-like-audit-machinery-and-are-not]

This is the part worth the reading. All four are live code that produces no audit event.

<Accordions>
  <Accordion title="\`Navigation_Route\` is never emitted">
    The service has a method for it, and its only caller is inside a \`shareReplay\` observable that is **cold
    until something subscribes**. The one subscriber in the library is a drawer-stack service that Mint never
    uses — Mint has its own preview sheet and dialog.

    So the route-change deduplication logic, which is carefully commented, is dead code as far as this
    application is concerned.
  </Accordion>

  <Accordion title="The \`audit\` argument on the query-params store does nothing">
    \`patch\`, \`addFilter\` and \`updateFilter\` all accept one, and it goes into the router's navigation **state**
    — which nothing reads back. No \`getCurrentNavigation\`, no \`history.state\`, anywhere.

    Consequence worth naming: the sort action works only because it *also* sets the audit record on the query
    service. And \`gotoPage\`, which relies on the store argument alone, structurally cannot emit
    \`Search_GotoPage\`.
  </Accordion>

  <Accordion title="\`auditInterceptorFn\` has no effect in Mint">
    It acts on \`api/v1\` requests **on the \`HttpClient\` channel** that carry an audit record. Every producer of
    an audit record uses the atomic client instead, and the two library endpoints that do use \`HttpClient\`
    carry no audit.

    Keep it — it is a contract for a third-party application — but do not document it as load-bearing here.
  </Accordion>
</Accordions>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The log shows one \`Search_Text\` per scroll step and never \`Search_GotoPage\`">
    Both follow from the same design. Each page fetch calls the search with no audit argument, so it falls
    back to the default \`Search_Text\`. And Mint uses no pager component at all, so the code path that would
    emit \`Search_GotoPage\` is never reached — see the decoy above for why it could not emit it anyway.
  </Accordion>

  <Accordion title="\`visibilitychange\` listeners accumulate">
    The external-document helper registers one per call, as \`{ once: true }\` — which only removes it if it
    fires. Without a tab switch it stays registered.

    A leak rather than a wrong event: a stale listener is guarded by a one-second window, so it does not emit.
  </Accordion>

  <Accordion title="Enriching an audit record mutates the caller's object">
    The helper that adds the session id and URL works on the object it is given, by reference. The library's
    own comment warns about it.
  </Accordion>

  <Accordion title="Overriding \`window.fetch\` to capture audit traffic sees nothing under SPFx">
    A legitimate technique on the standard build — the client resolves the global \`fetch\` late, so it can be
    replaced before bootstrap. Under SPFx the client swaps to an adapter and never touches \`fetch\` again.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Request channels" href="/mint/core/request-channels">
    Why the transport decides what an audit record carries.
  </Card>

  <Card title="The preview panel" href="/mint/documents/preview">
    The tab round-trip that doubles two events.
  </Card>

  <Card title="Query and results" href="/mint/search/query-and-results">
    Why there is one \`Search_Text\` per page rather than per search.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`Audit events reach the server three different ways, and the differences are not cosmetic: **two of the
three arrive without the session id and the URL**, which the server reads.`},{heading:`three-producers-three-transports`,content:`<TypeTable
  type="{
  &#x22;Riding along on a request&#x22;: {
    type: &#x22;an audit record in the body&#x22;,
    description:
      &#x22;The search, the multi-search, the preview and the export each tuck a record into their own POST. This is the common case — and it is the one where the enrichment below does NOT happen.&#x22;
  },
  &#x22;Standalone, through the service&#x22;: {
    type: &#x22;POST api/v1/audit.notify&#x22;,
    description: &#x22;Guarded on being authenticated. Also unenriched.&#x22;
  },
  &#x22;Standalone, through the free function&#x22;: {
    type: &#x22;POST api/v1/audit.notify&#x22;,
    description:
      &#x22;Used by exactly one caller — closing a preview — and deliberately, because the free function is what adds the session id and the URL. The comment at that call site says so.&#x22;
  }
}"
/>`},{heading:`three-producers-three-transports`,content:"Not by the transport, and not by the service: only the free `notify` function, the aggregation call, the\nexport call and the user-settings writes add them."},{heading:`three-producers-three-transports`,content:"So `Search_Text`, `Search_Sort`, `Doc_Preview` and everything going through the audit service arrive\n**without** either field, while `Preview_Close` carries both. The session id is a GUID that regenerates\nafter ten minutes of inactivity."},{heading:`three-producers-three-transports`,content:`What the server does with the difference is a backend question this repository cannot answer — but the
asymmetry is worth knowing before reading a report.`},{heading:`what-mint-actually-emits`,content:`Event`},{heading:`what-mint-actually-emits`,content:`Triggered by`},{heading:`what-mint-actually-emits`,content:"`Search_Text`"},{heading:`what-mint-actually-emits`,content:`**every page** of the infinite scroll, not every search`},{heading:`what-mint-actually-emits`,content:"`Search_Sort`"},{heading:`what-mint-actually-emits`,content:`changing the sort`},{heading:`what-mint-actually-emits`,content:"`Doc_Preview`"},{heading:`what-mint-actually-emits`,content:`opening a preview`},{heading:`what-mint-actually-emits`,content:"`Preview_Close`"},{heading:`what-mint-actually-emits`,content:`the preview component being destroyed`},{heading:`what-mint-actually-emits`,content:"`Click_ResultLink`, `Navigation_Return`"},{heading:`what-mint-actually-emits`,content:`opening a document externally`},{heading:`what-mint-actually-emits`,content:"`UserFeedback_UserFeedback`"},{heading:`what-mint-actually-emits`,content:`the feedback dialog`},{heading:`what-mint-actually-emits`,content:"`Search_Like`, `Search_Disike`"},{heading:`what-mint-actually-emits`,content:`the thumbs — and yes, that is the spelling`},{heading:`what-mint-actually-emits`,content:"`Login_*`, `Change_Password_*`, `Send_Reset_Password_Link`"},{heading:`what-mint-actually-emits`,content:`the authentication pages`},{heading:`what-mint-actually-emits`,content:`The document events carry a rich detail: the document id, its rank, title, source, collection, result id,
filename, extension, index and the total result count.`},{heading:`what-mint-actually-emits`,content:"The type accepts any string — the union is widened — so a typo compiles. `Search_Disike` is in the shipped\nlibrary and is not in the enumeration; it reaches the server exactly as written."},{heading:`four-things-that-look-like-audit-machinery-and-are-not`,content:`This is the part worth the reading. All four are live code that produces no audit event.`},{heading:`four-things-that-look-like-audit-machinery-and-are-not`,content:`The service has a method for it, and its only caller is inside a \`shareReplay\` observable that is **cold
until something subscribes**. The one subscriber in the library is a drawer-stack service that Mint never
uses — Mint has its own preview sheet and dialog.`},{heading:`four-things-that-look-like-audit-machinery-and-are-not`,content:`So the route-change deduplication logic, which is carefully commented, is dead code as far as this
application is concerned.`},{heading:`four-things-that-look-like-audit-machinery-and-are-not`,content:"`patch`, `addFilter` and `updateFilter` all accept one, and it goes into the router's navigation **state**\n— which nothing reads back. No `getCurrentNavigation`, no `history.state`, anywhere."},{heading:`four-things-that-look-like-audit-machinery-and-are-not`,content:"Consequence worth naming: the sort action works only because it *also* sets the audit record on the query\nservice. And `gotoPage`, which relies on the store argument alone, structurally cannot emit\n`Search_GotoPage`."},{heading:`four-things-that-look-like-audit-machinery-and-are-not`,content:"It acts on `api/v1` requests **on the `HttpClient` channel** that carry an audit record. Every producer of\nan audit record uses the atomic client instead, and the two library endpoints that do use `HttpClient`\ncarry no audit."},{heading:`four-things-that-look-like-audit-machinery-and-are-not`,content:`Keep it — it is a contract for a third-party application — but do not document it as load-bearing here.`},{heading:`pitfalls`,content:"Both follow from the same design. Each page fetch calls the search with no audit argument, so it falls\nback to the default `Search_Text`. And Mint uses no pager component at all, so the code path that would\nemit `Search_GotoPage` is never reached — see the decoy above for why it could not emit it anyway."},{heading:`pitfalls`,content:"The external-document helper registers one per call, as `{ once: true }` — which only removes it if it\nfires. Without a tab switch it stays registered."},{heading:`pitfalls`,content:`A leak rather than a wrong event: a stale listener is guarded by a one-second window, so it does not emit.`},{heading:`pitfalls`,content:`The helper that adds the session id and URL works on the object it is given, by reference. The library's
own comment warns about it.`},{heading:`pitfalls`,content:"A legitimate technique on the standard build — the client resolves the global `fetch` late, so it can be\nreplaced before bootstrap. Under SPFx the client swaps to an adapter and never touches `fetch` again."},{heading:`whats-next`,content:`Why the transport decides what an audit record carries.`},{heading:`whats-next`,content:`The tab round-trip that doubles two events.`},{heading:`whats-next`,content:"Why there is one `Search_Text` per page rather than per search."}],headings:[{id:`three-producers-three-transports`,content:`Three producers, three transports`},{id:`what-mint-actually-emits`,content:`What Mint actually emits`},{id:`four-things-that-look-like-audit-machinery-and-are-not`,content:`Four things that look like audit machinery and are not`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#three-producers-three-transports`,title:(0,n.jsx)(n.Fragment,{children:`Three producers, three transports`})},{depth:2,url:`#what-mint-actually-emits`,title:(0,n.jsx)(n.Fragment,{children:`What Mint actually emits`})},{depth:2,url:`#four-things-that-look-like-audit-machinery-and-are-not`,title:(0,n.jsx)(n.Fragment,{children:`Four things that look like audit machinery and are not`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,em:`em`,h2:`h2`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,TypeTable:c}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`Audit events reach the server three different ways, and the differences are not cosmetic: `,(0,n.jsx)(t.strong,{children:`two of the
three arrive without the session id and the URL`}),`, which the server reads.`]}),`
`,(0,n.jsx)(t.h2,{id:`three-producers-three-transports`,children:`Three producers, three transports`}),`
`,(0,n.jsx)(c,{type:{"Riding along on a request":{type:`an audit record in the body`,description:`The search, the multi-search, the preview and the export each tuck a record into their own POST. This is the common case — and it is the one where the enrichment below does NOT happen.`},"Standalone, through the service":{type:`POST api/v1/audit.notify`,description:`Guarded on being authenticated. Also unenriched.`},"Standalone, through the free function":{type:`POST api/v1/audit.notify`,description:`Used by exactly one caller — closing a preview — and deliberately, because the free function is what adds the session id and the URL. The comment at that call site says so.`}}}),`
`,(0,n.jsxs)(a,{type:`warn`,title:`The session id and URL are added on four paths only`,children:[(0,n.jsxs)(t.p,{children:[`Not by the transport, and not by the service: only the free `,(0,n.jsx)(t.code,{children:`notify`}),` function, the aggregation call, the
export call and the user-settings writes add them.`]}),(0,n.jsxs)(t.p,{children:[`So `,(0,n.jsx)(t.code,{children:`Search_Text`}),`, `,(0,n.jsx)(t.code,{children:`Search_Sort`}),`, `,(0,n.jsx)(t.code,{children:`Doc_Preview`}),` and everything going through the audit service arrive
`,(0,n.jsx)(t.strong,{children:`without`}),` either field, while `,(0,n.jsx)(t.code,{children:`Preview_Close`}),` carries both. The session id is a GUID that regenerates
after ten minutes of inactivity.`]}),(0,n.jsx)(t.p,{children:`What the server does with the difference is a backend question this repository cannot answer — but the
asymmetry is worth knowing before reading a report.`})]}),`
`,(0,n.jsx)(t.h2,{id:`what-mint-actually-emits`,children:`What Mint actually emits`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Event`}),(0,n.jsx)(t.th,{children:`Triggered by`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`Search_Text`})}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.strong,{children:`every page`}),` of the infinite scroll, not every search`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`Search_Sort`})}),(0,n.jsx)(t.td,{children:`changing the sort`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`Doc_Preview`})}),(0,n.jsx)(t.td,{children:`opening a preview`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`Preview_Close`})}),(0,n.jsx)(t.td,{children:`the preview component being destroyed`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`Click_ResultLink`}),`, `,(0,n.jsx)(t.code,{children:`Navigation_Return`})]}),(0,n.jsx)(t.td,{children:`opening a document externally`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`UserFeedback_UserFeedback`})}),(0,n.jsx)(t.td,{children:`the feedback dialog`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`Search_Like`}),`, `,(0,n.jsx)(t.code,{children:`Search_Disike`})]}),(0,n.jsx)(t.td,{children:`the thumbs — and yes, that is the spelling`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`Login_*`}),`, `,(0,n.jsx)(t.code,{children:`Change_Password_*`}),`, `,(0,n.jsx)(t.code,{children:`Send_Reset_Password_Link`})]}),(0,n.jsx)(t.td,{children:`the authentication pages`})]})]})]}),`
`,(0,n.jsx)(t.p,{children:`The document events carry a rich detail: the document id, its rank, title, source, collection, result id,
filename, extension, index and the total result count.`}),`
`,(0,n.jsx)(a,{type:`warn`,title:`An event type is just a string`,children:(0,n.jsxs)(t.p,{children:[`The type accepts any string — the union is widened — so a typo compiles. `,(0,n.jsx)(t.code,{children:`Search_Disike`}),` is in the shipped
library and is not in the enumeration; it reaches the server exactly as written.`]})}),`
`,(0,n.jsx)(t.h2,{id:`four-things-that-look-like-audit-machinery-and-are-not`,children:`Four things that look like audit machinery and are not`}),`
`,(0,n.jsx)(t.p,{children:`This is the part worth the reading. All four are live code that produces no audit event.`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:"`Navigation_Route` is never emitted",children:[(0,n.jsxs)(t.p,{children:[`The service has a method for it, and its only caller is inside a `,(0,n.jsx)(t.code,{children:`shareReplay`}),` observable that is `,(0,n.jsx)(t.strong,{children:`cold
until something subscribes`}),`. The one subscriber in the library is a drawer-stack service that Mint never
uses — Mint has its own preview sheet and dialog.`]}),(0,n.jsx)(t.p,{children:`So the route-change deduplication logic, which is carefully commented, is dead code as far as this
application is concerned.`})]}),(0,n.jsxs)(r,{title:"The `audit` argument on the query-params store does nothing",children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`patch`}),`, `,(0,n.jsx)(t.code,{children:`addFilter`}),` and `,(0,n.jsx)(t.code,{children:`updateFilter`}),` all accept one, and it goes into the router's navigation `,(0,n.jsx)(t.strong,{children:`state`}),`
— which nothing reads back. No `,(0,n.jsx)(t.code,{children:`getCurrentNavigation`}),`, no `,(0,n.jsx)(t.code,{children:`history.state`}),`, anywhere.`]}),(0,n.jsxs)(t.p,{children:[`Consequence worth naming: the sort action works only because it `,(0,n.jsx)(t.em,{children:`also`}),` sets the audit record on the query
service. And `,(0,n.jsx)(t.code,{children:`gotoPage`}),`, which relies on the store argument alone, structurally cannot emit
`,(0,n.jsx)(t.code,{children:`Search_GotoPage`}),`.`]})]}),(0,n.jsxs)(r,{title:"`auditInterceptorFn` has no effect in Mint",children:[(0,n.jsxs)(t.p,{children:[`It acts on `,(0,n.jsx)(t.code,{children:`api/v1`}),` requests `,(0,n.jsxs)(t.strong,{children:[`on the `,(0,n.jsx)(t.code,{children:`HttpClient`}),` channel`]}),` that carry an audit record. Every producer of
an audit record uses the atomic client instead, and the two library endpoints that do use `,(0,n.jsx)(t.code,{children:`HttpClient`}),`
carry no audit.`]}),(0,n.jsx)(t.p,{children:`Keep it — it is a contract for a third-party application — but do not document it as load-bearing here.`})]})]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:"The log shows one `Search_Text` per scroll step and never `Search_GotoPage`",children:(0,n.jsxs)(t.p,{children:[`Both follow from the same design. Each page fetch calls the search with no audit argument, so it falls
back to the default `,(0,n.jsx)(t.code,{children:`Search_Text`}),`. And Mint uses no pager component at all, so the code path that would
emit `,(0,n.jsx)(t.code,{children:`Search_GotoPage`}),` is never reached — see the decoy above for why it could not emit it anyway.`]})}),(0,n.jsxs)(r,{title:"`visibilitychange` listeners accumulate",children:[(0,n.jsxs)(t.p,{children:[`The external-document helper registers one per call, as `,(0,n.jsx)(t.code,{children:`{ once: true }`}),` — which only removes it if it
fires. Without a tab switch it stays registered.`]}),(0,n.jsx)(t.p,{children:`A leak rather than a wrong event: a stale listener is guarded by a one-second window, so it does not emit.`})]}),(0,n.jsx)(r,{title:`Enriching an audit record mutates the caller's object`,children:(0,n.jsx)(t.p,{children:`The helper that adds the session id and URL works on the object it is given, by reference. The library's
own comment warns about it.`})}),(0,n.jsx)(r,{title:"Overriding `window.fetch` to capture audit traffic sees nothing under SPFx",children:(0,n.jsxs)(t.p,{children:[`A legitimate technique on the standard build — the client resolves the global `,(0,n.jsx)(t.code,{children:`fetch`}),` late, so it can be
replaced before bootstrap. Under SPFx the client swaps to an adapter and never touches `,(0,n.jsx)(t.code,{children:`fetch`}),` again.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Request channels`,href:`/mint/core/request-channels`,children:(0,n.jsx)(t.p,{children:`Why the transport decides what an audit record carries.`})}),(0,n.jsx)(o,{title:`The preview panel`,href:`/mint/documents/preview`,children:(0,n.jsx)(t.p,{children:`The tab round-trip that doubles two events.`})}),(0,n.jsx)(o,{title:`Query and results`,href:`/mint/search/query-and-results`,children:(0,n.jsxs)(t.p,{children:[`Why there is one `,(0,n.jsx)(t.code,{children:`Search_Text`}),` per page rather than per search.`]})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};