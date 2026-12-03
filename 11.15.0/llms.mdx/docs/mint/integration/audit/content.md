# Audit (/mint/integration/audit)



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
  Not by the transport, and not by the service: only the free `notify` function, the aggregation call, the
  export call and the user-settings writes add them.

  So `Search_Text`, `Search_Sort`, `Doc_Preview` and everything going through the audit service arrive
  **without** either field, while `Preview_Close` carries both. The session id is a GUID that regenerates
  after ten minutes of inactivity.

  What the server does with the difference is a backend question this repository cannot answer — but the
  asymmetry is worth knowing before reading a report.
</Callout>

## What Mint actually emits [#what-mint-actually-emits]

| Event                                                      | Triggered by                                            |
| ---------------------------------------------------------- | ------------------------------------------------------- |
| `Search_Text`                                              | **every page** of the infinite scroll, not every search |
| `Search_Sort`                                              | changing the sort                                       |
| `Doc_Preview`                                              | opening a preview                                       |
| `Preview_Close`                                            | the preview component being destroyed                   |
| `Click_ResultLink`, `Navigation_Return`                    | opening a document externally                           |
| `UserFeedback_UserFeedback`                                | the feedback dialog                                     |
| `Search_Like`, `Search_Disike`                             | the thumbs — and yes, that is the spelling              |
| `Login_*`, `Change_Password_*`, `Send_Reset_Password_Link` | the authentication pages                                |

The document events carry a rich detail: the document id, its rank, title, source, collection, result id,
filename, extension, index and the total result count.

<Callout type="warn" title="An event type is just a string">
  The type accepts any string — the union is widened — so a typo compiles. `Search_Disike` is in the shipped
  library and is not in the enumeration; it reaches the server exactly as written.
</Callout>

## Four things that look like audit machinery and are not [#four-things-that-look-like-audit-machinery-and-are-not]

This is the part worth the reading. All four are live code that produces no audit event.

<Accordions>
  <Accordion title="`Navigation_Route` is never emitted">
    The service has a method for it, and its only caller is inside a `shareReplay` observable that is **cold
    until something subscribes**. The one subscriber in the library is a drawer-stack service that Mint never
    uses — Mint has its own preview sheet and dialog.

    So the route-change deduplication logic, which is carefully commented, is dead code as far as this
    application is concerned.
  </Accordion>

  <Accordion title="The `audit` argument on the query-params store does nothing">
    `patch`, `addFilter` and `updateFilter` all accept one, and it goes into the router's navigation **state**
    — which nothing reads back. No `getCurrentNavigation`, no `history.state`, anywhere.

    Consequence worth naming: the sort action works only because it *also* sets the audit record on the query
    service. And `gotoPage`, which relies on the store argument alone, structurally cannot emit
    `Search_GotoPage`.
  </Accordion>

  <Accordion title="`auditInterceptorFn` has no effect in Mint">
    It acts on `api/v1` requests **on the `HttpClient` channel** that carry an audit record. Every producer of
    an audit record uses the atomic client instead, and the two library endpoints that do use `HttpClient`
    carry no audit.

    Keep it — it is a contract for a third-party application — but do not document it as load-bearing here.
  </Accordion>
</Accordions>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The log shows one `Search_Text` per scroll step and never `Search_GotoPage`">
    Both follow from the same design. Each page fetch calls the search with no audit argument, so it falls
    back to the default `Search_Text`. And Mint uses no pager component at all, so the code path that would
    emit `Search_GotoPage` is never reached — see the decoy above for why it could not emit it anyway.
  </Accordion>

  <Accordion title="`visibilitychange` listeners accumulate">
    The external-document helper registers one per call, as `{ once: true }` — which only removes it if it
    fires. Without a tab switch it stays registered.

    A leak rather than a wrong event: a stale listener is guarded by a one-second window, so it does not emit.
  </Accordion>

  <Accordion title="Enriching an audit record mutates the caller's object">
    The helper that adds the session id and URL works on the object it is given, by reference. The library's
    own comment warns about it.
  </Accordion>

  <Accordion title="Overriding `window.fetch` to capture audit traffic sees nothing under SPFx">
    A legitimate technique on the standard build — the client resolves the global `fetch` late, so it can be
    replaced before bootstrap. Under SPFx the client swaps to an adapter and never touches `fetch` again.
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
    Why there is one `Search_Text` per page rather than per search.
  </Card>
</Cards>
