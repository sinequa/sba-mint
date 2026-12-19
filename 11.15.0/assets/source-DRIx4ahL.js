import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Attachments and upload`,description:`Three mechanisms that share a name and nothing else — attaching an already-indexed document, uploading a file into the index, and the Sources facet that attaches nothing.`,icon:`Paperclip`},i=`

<Callout type="warn" title="Only present once the assistant is reintegrated">
  The assistant is not in Mint's default build any more. Everything on this page applies after
  [\`npm run assistant:enable\`](/mint/integration/reintegrate-assistant).
</Callout>

<Callout type="warn" title="Three different things, and naming them is most of the work">
  **Attaching a document** takes an already-indexed document and routes its id into the conversation as a
  hidden message. Per-conversation.

  **Uploading a file** indexes a new file into the Sinequa index. **Not** per-conversation, not tied to any
  chat, and it outlives every conversation.

  **The Sources facet** — the tree beside the assistant — narrows the *query* the assistant receives. It
  attaches nothing at all.

  Conflating them is the most likely error on this page, so each has its own section.
</Callout>

## Attaching a document [#attaching-a-document]

Two entry points: the kebab menu on a result card, and the multi-selection toolbar. Both write the same
list of ids into the selection store, which the assistant wrapper reads and turns into a hidden message.

That message carries the ids as **forced workflow properties**, and it requires an action to be
configured on the server. There is no attachment endpoint — it travels inside the ordinary chat
invocation.

<Callout type="warn" title="Where this is unconfigured, the feature looks fully available">
  The menu entry is gated on whether AI is allowed and user input is enabled — neither of which says
  anything about the required server-side action. The real requirement is checked far downstream, and
  failing it produces a console line and nothing else.

  That action name appears nowhere in this repository: it is pure server configuration with no
  client-side surfacing.
</Callout>

## Uploading a file [#uploading-a-file]

Mint issues **no requests here at all**. Everything goes to a single plugin endpoint, dispatched by an
action name: get the configuration, upload, poll the status, list, delete, delete all.

<TypeTable
  type="{
  &#x22;What happens to the file&#x22;: {
    type: &#x22;it is indexed&#x22;,
    description:
      &#x22;The response carries a collection and a status of Indexing, Indexed or Error. Nothing in the upload path reads a chat id or an instance id — the file belongs to the application, not to a conversation.&#x22;
  },
  &#x22;How long it lives&#x22;: {
    type: &#x22;until someone deletes it&#x22;,
    description:
      &#x22;Deletion is explicit and user-driven; the list is scoped by application name alone and groups results into date buckets including past days. Whether the server enforces any retention is not expressed anywhere in the client.&#x22;
  },
  &#x22;File count and types&#x22;: {
    type: &#x22;the server decides&#x22;,
    description:
      &#x22;Both come from the fetched configuration. Types are checked by FILE EXTENSION, not MIME type — and the file input carries no accept attribute at all.&#x22;
  },
  &#x22;Total size&#x22;: {
    type: &#x22;hybrid&#x22;,
    description: &#x22;The smaller of 128 MB — hardcoded in the library — and the server's remaining allowance. There is no per-file limit, only the aggregate.&#x22;
  }
}"
/>

**Nothing in Mint hardcodes or reads any upload limit.** All of them are the library's or the server's.

The gate that shows the panel at all *is* Mint's: one key in the application's customisation JSON,
ANDed with the assistant being connected and ready. The library knows nothing about that key.

## The image limits on the agent page [#the-image-limits-on-the-agent-page]

A separate, purely hardcoded set that applies only to \`/chat\`: three images per message, 1 MiB each, a
maximum edge of 1568 pixels, PNG and JPEG only. No token, no configuration key, and **Mint neither reads
nor overrides any of them**.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A user selects 30 valid files, is told the limit is 5, and loses all 30">
    The count check removes **every** queued file, not the surplus. Same for the size check.

    Compounded by the checks being chained as if-else-if: the extension check only runs when both the count
    and size checks pass, so a queue that is too large is never told which files were also the wrong type.
  </Accordion>

  <Accordion title="An executable or a 900 MB video is accepted by the file picker">
    There is no \`accept\` attribute on the input, so the operating system's picker offers everything.
    Validation happens only after selection.
  </Accordion>

  <Accordion title="The Refresh button in the upload dialog does nothing, ever">
    It has a variant, an icon, a title and an ARIA label — and **no click handler**. The Delete-all button
    right beside it has one.

    A screen-reader user is told "Refresh"; nothing is refreshed. The list does refresh on its own after an
    indexing cycle, which is what hides this.
  </Accordion>

  <Accordion title="The Delete-all button does not delete">
    It only sets a flag. The actual request needs the confirmation button inside the library's own alert
    band — which Mint restyles, so it looks native.

    Anyone reading only Mint's handler will expect a deletion to have happened.
  </Accordion>

  <Accordion title="Add-to-AI-overview on a result card can do nothing at all">
    No message, no error, no console output. The assistant inside the AI-overview block only exists once the
    user has expanded it — so if they never did, the component and its effect do not exist, and the store
    write lands with no listener.
  </Accordion>

  <Accordion title="Attaching a second document silently re-attaches the first">
    The list accumulates and nothing resets it. It *is* cleared — on closing a document preview, and on
    entering the assistant page — so whether the previous attachment is still there depends on whether the
    user happened to open and close a preview in between.

    The same clearing is why attaching on the search page and then navigating to \`/assistant\` attaches
    nothing: entering that page wipes the pending ids before its effect can read them.
  </Accordion>

  <Accordion title="Attaching while the assistant is answering is ignored, silently">
    The library returns early while streaming, with no log and no UI signal. And re-clicking the same card is
    deduplicated away, so the second attempt does nothing either.
  </Accordion>

  <Accordion title="An upload-configuration failure shows a raw error object">
    Two call sites pass the caught **Error** to a notification method typed for a string, so the toast reads
    \`Error: Error invoking …\` rather than a message.
  </Accordion>

  <Accordion title="Documents from previous days are already listed the first time you open the panel">
    Correct — uploads are application-scoped, not per-conversation. But the panel sits next to
    per-conversation UI, which invites the wrong mental model. The "My documents" label is the only thing
    saying otherwise.
  </Accordion>

  <Accordion title="\`instanceId\` on the upload panel is required and unread">
    It is a required input, it is passed, and **nothing reads it**. Changing it to scope uploads per
    assistant instance produces no effect whatsoever.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="The assistant page" href="/mint/assistant/assistant-page">
    Where an attachment ends up, and the search context around it.
  </Card>

  <Card title="Filters and facets" href="/mint/search/filters-and-facets">
    What the Sources facet really is.
  </Card>

  <Card title="The agent page" href="/mint/assistant/agent-page">
    The image limits that apply only there.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"The assistant is not in Mint's default build any more. Everything on this page applies after\n`npm run assistant:enable`."},{heading:void 0,content:`**Attaching a document** takes an already-indexed document and routes its id into the conversation as a
hidden message. Per-conversation.`},{heading:void 0,content:`**Uploading a file** indexes a new file into the Sinequa index. **Not** per-conversation, not tied to any
chat, and it outlives every conversation.`},{heading:void 0,content:`**The Sources facet** — the tree beside the assistant — narrows the *query* the assistant receives. It
attaches nothing at all.`},{heading:void 0,content:`Conflating them is the most likely error on this page, so each has its own section.`},{heading:`attaching-a-document`,content:`Two entry points: the kebab menu on a result card, and the multi-selection toolbar. Both write the same
list of ids into the selection store, which the assistant wrapper reads and turns into a hidden message.`},{heading:`attaching-a-document`,content:`That message carries the ids as **forced workflow properties**, and it requires an action to be
configured on the server. There is no attachment endpoint — it travels inside the ordinary chat
invocation.`},{heading:`attaching-a-document`,content:`The menu entry is gated on whether AI is allowed and user input is enabled — neither of which says
anything about the required server-side action. The real requirement is checked far downstream, and
failing it produces a console line and nothing else.`},{heading:`attaching-a-document`,content:`That action name appears nowhere in this repository: it is pure server configuration with no
client-side surfacing.`},{heading:`uploading-a-file`,content:`Mint issues **no requests here at all**. Everything goes to a single plugin endpoint, dispatched by an
action name: get the configuration, upload, poll the status, list, delete, delete all.`},{heading:`uploading-a-file`,content:`<TypeTable
  type="{
  &#x22;What happens to the file&#x22;: {
    type: &#x22;it is indexed&#x22;,
    description:
      &#x22;The response carries a collection and a status of Indexing, Indexed or Error. Nothing in the upload path reads a chat id or an instance id — the file belongs to the application, not to a conversation.&#x22;
  },
  &#x22;How long it lives&#x22;: {
    type: &#x22;until someone deletes it&#x22;,
    description:
      &#x22;Deletion is explicit and user-driven; the list is scoped by application name alone and groups results into date buckets including past days. Whether the server enforces any retention is not expressed anywhere in the client.&#x22;
  },
  &#x22;File count and types&#x22;: {
    type: &#x22;the server decides&#x22;,
    description:
      &#x22;Both come from the fetched configuration. Types are checked by FILE EXTENSION, not MIME type — and the file input carries no accept attribute at all.&#x22;
  },
  &#x22;Total size&#x22;: {
    type: &#x22;hybrid&#x22;,
    description: &#x22;The smaller of 128 MB — hardcoded in the library — and the server's remaining allowance. There is no per-file limit, only the aggregate.&#x22;
  }
}"
/>`},{heading:`uploading-a-file`,content:`**Nothing in Mint hardcodes or reads any upload limit.** All of them are the library's or the server's.`},{heading:`uploading-a-file`,content:`The gate that shows the panel at all *is* Mint's: one key in the application's customisation JSON,
ANDed with the assistant being connected and ready. The library knows nothing about that key.`},{heading:`the-image-limits-on-the-agent-page`,content:`A separate, purely hardcoded set that applies only to \`/chat\`: three images per message, 1 MiB each, a
maximum edge of 1568 pixels, PNG and JPEG only. No token, no configuration key, and **Mint neither reads
nor overrides any of them**.`},{heading:`pitfalls`,content:`The count check removes **every** queued file, not the surplus. Same for the size check.`},{heading:`pitfalls`,content:`Compounded by the checks being chained as if-else-if: the extension check only runs when both the count
and size checks pass, so a queue that is too large is never told which files were also the wrong type.`},{heading:`pitfalls`,content:"There is no `accept` attribute on the input, so the operating system's picker offers everything.\nValidation happens only after selection."},{heading:`pitfalls`,content:`It has a variant, an icon, a title and an ARIA label — and **no click handler**. The Delete-all button
right beside it has one.`},{heading:`pitfalls`,content:`A screen-reader user is told "Refresh"; nothing is refreshed. The list does refresh on its own after an
indexing cycle, which is what hides this.`},{heading:`pitfalls`,content:`It only sets a flag. The actual request needs the confirmation button inside the library's own alert
band — which Mint restyles, so it looks native.`},{heading:`pitfalls`,content:`Anyone reading only Mint's handler will expect a deletion to have happened.`},{heading:`pitfalls`,content:`No message, no error, no console output. The assistant inside the AI-overview block only exists once the
user has expanded it — so if they never did, the component and its effect do not exist, and the store
write lands with no listener.`},{heading:`pitfalls`,content:`The list accumulates and nothing resets it. It *is* cleared — on closing a document preview, and on
entering the assistant page — so whether the previous attachment is still there depends on whether the
user happened to open and close a preview in between.`},{heading:`pitfalls`,content:"The same clearing is why attaching on the search page and then navigating to `/assistant` attaches\nnothing: entering that page wipes the pending ids before its effect can read them."},{heading:`pitfalls`,content:`The library returns early while streaming, with no log and no UI signal. And re-clicking the same card is
deduplicated away, so the second attempt does nothing either.`},{heading:`pitfalls`,content:"Two call sites pass the caught **Error** to a notification method typed for a string, so the toast reads\n`Error: Error invoking …` rather than a message."},{heading:`pitfalls`,content:`Correct — uploads are application-scoped, not per-conversation. But the panel sits next to
per-conversation UI, which invites the wrong mental model. The "My documents" label is the only thing
saying otherwise.`},{heading:`pitfalls`,content:`It is a required input, it is passed, and **nothing reads it**. Changing it to scope uploads per
assistant instance produces no effect whatsoever.`},{heading:`whats-next`,content:`Where an attachment ends up, and the search context around it.`},{heading:`whats-next`,content:`What the Sources facet really is.`},{heading:`whats-next`,content:`The image limits that apply only there.`}],headings:[{id:`attaching-a-document`,content:`Attaching a document`},{id:`uploading-a-file`,content:`Uploading a file`},{id:`the-image-limits-on-the-agent-page`,content:`The image limits on the agent page`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#attaching-a-document`,title:(0,n.jsx)(n.Fragment,{children:`Attaching a document`})},{depth:2,url:`#uploading-a-file`,title:(0,n.jsx)(n.Fragment,{children:`Uploading a file`})},{depth:2,url:`#the-image-limits-on-the-agent-page`,title:(0,n.jsx)(n.Fragment,{children:`The image limits on the agent page`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,p:`p`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,TypeTable:c}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(a,{type:`warn`,title:`Only present once the assistant is reintegrated`,children:(0,n.jsxs)(t.p,{children:[`The assistant is not in Mint's default build any more. Everything on this page applies after
`,(0,n.jsx)(t.a,{href:`/mint/integration/reintegrate-assistant`,children:(0,n.jsx)(t.code,{children:`npm run assistant:enable`})}),`.`]})}),`
`,(0,n.jsxs)(a,{type:`warn`,title:`Three different things, and naming them is most of the work`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Attaching a document`}),` takes an already-indexed document and routes its id into the conversation as a
hidden message. Per-conversation.`]}),(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Uploading a file`}),` indexes a new file into the Sinequa index. `,(0,n.jsx)(t.strong,{children:`Not`}),` per-conversation, not tied to any
chat, and it outlives every conversation.`]}),(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`The Sources facet`}),` — the tree beside the assistant — narrows the `,(0,n.jsx)(t.em,{children:`query`}),` the assistant receives. It
attaches nothing at all.`]}),(0,n.jsx)(t.p,{children:`Conflating them is the most likely error on this page, so each has its own section.`})]}),`
`,(0,n.jsx)(t.h2,{id:`attaching-a-document`,children:`Attaching a document`}),`
`,(0,n.jsx)(t.p,{children:`Two entry points: the kebab menu on a result card, and the multi-selection toolbar. Both write the same
list of ids into the selection store, which the assistant wrapper reads and turns into a hidden message.`}),`
`,(0,n.jsxs)(t.p,{children:[`That message carries the ids as `,(0,n.jsx)(t.strong,{children:`forced workflow properties`}),`, and it requires an action to be
configured on the server. There is no attachment endpoint — it travels inside the ordinary chat
invocation.`]}),`
`,(0,n.jsxs)(a,{type:`warn`,title:`Where this is unconfigured, the feature looks fully available`,children:[(0,n.jsx)(t.p,{children:`The menu entry is gated on whether AI is allowed and user input is enabled — neither of which says
anything about the required server-side action. The real requirement is checked far downstream, and
failing it produces a console line and nothing else.`}),(0,n.jsx)(t.p,{children:`That action name appears nowhere in this repository: it is pure server configuration with no
client-side surfacing.`})]}),`
`,(0,n.jsx)(t.h2,{id:`uploading-a-file`,children:`Uploading a file`}),`
`,(0,n.jsxs)(t.p,{children:[`Mint issues `,(0,n.jsx)(t.strong,{children:`no requests here at all`}),`. Everything goes to a single plugin endpoint, dispatched by an
action name: get the configuration, upload, poll the status, list, delete, delete all.`]}),`
`,(0,n.jsx)(c,{type:{"What happens to the file":{type:`it is indexed`,description:`The response carries a collection and a status of Indexing, Indexed or Error. Nothing in the upload path reads a chat id or an instance id — the file belongs to the application, not to a conversation.`},"How long it lives":{type:`until someone deletes it`,description:`Deletion is explicit and user-driven; the list is scoped by application name alone and groups results into date buckets including past days. Whether the server enforces any retention is not expressed anywhere in the client.`},"File count and types":{type:`the server decides`,description:`Both come from the fetched configuration. Types are checked by FILE EXTENSION, not MIME type — and the file input carries no accept attribute at all.`},"Total size":{type:`hybrid`,description:`The smaller of 128 MB — hardcoded in the library — and the server's remaining allowance. There is no per-file limit, only the aggregate.`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Nothing in Mint hardcodes or reads any upload limit.`}),` All of them are the library's or the server's.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The gate that shows the panel at all `,(0,n.jsx)(t.em,{children:`is`}),` Mint's: one key in the application's customisation JSON,
ANDed with the assistant being connected and ready. The library knows nothing about that key.`]}),`
`,(0,n.jsx)(t.h2,{id:`the-image-limits-on-the-agent-page`,children:`The image limits on the agent page`}),`
`,(0,n.jsxs)(t.p,{children:[`A separate, purely hardcoded set that applies only to `,(0,n.jsx)(t.code,{children:`/chat`}),`: three images per message, 1 MiB each, a
maximum edge of 1568 pixels, PNG and JPEG only. No token, no configuration key, and `,(0,n.jsx)(t.strong,{children:`Mint neither reads
nor overrides any of them`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`A user selects 30 valid files, is told the limit is 5, and loses all 30`,children:[(0,n.jsxs)(t.p,{children:[`The count check removes `,(0,n.jsx)(t.strong,{children:`every`}),` queued file, not the surplus. Same for the size check.`]}),(0,n.jsx)(t.p,{children:`Compounded by the checks being chained as if-else-if: the extension check only runs when both the count
and size checks pass, so a queue that is too large is never told which files were also the wrong type.`})]}),(0,n.jsx)(r,{title:`An executable or a 900 MB video is accepted by the file picker`,children:(0,n.jsxs)(t.p,{children:[`There is no `,(0,n.jsx)(t.code,{children:`accept`}),` attribute on the input, so the operating system's picker offers everything.
Validation happens only after selection.`]})}),(0,n.jsxs)(r,{title:`The Refresh button in the upload dialog does nothing, ever`,children:[(0,n.jsxs)(t.p,{children:[`It has a variant, an icon, a title and an ARIA label — and `,(0,n.jsx)(t.strong,{children:`no click handler`}),`. The Delete-all button
right beside it has one.`]}),(0,n.jsx)(t.p,{children:`A screen-reader user is told "Refresh"; nothing is refreshed. The list does refresh on its own after an
indexing cycle, which is what hides this.`})]}),(0,n.jsxs)(r,{title:`The Delete-all button does not delete`,children:[(0,n.jsx)(t.p,{children:`It only sets a flag. The actual request needs the confirmation button inside the library's own alert
band — which Mint restyles, so it looks native.`}),(0,n.jsx)(t.p,{children:`Anyone reading only Mint's handler will expect a deletion to have happened.`})]}),(0,n.jsx)(r,{title:`Add-to-AI-overview on a result card can do nothing at all`,children:(0,n.jsx)(t.p,{children:`No message, no error, no console output. The assistant inside the AI-overview block only exists once the
user has expanded it — so if they never did, the component and its effect do not exist, and the store
write lands with no listener.`})}),(0,n.jsxs)(r,{title:`Attaching a second document silently re-attaches the first`,children:[(0,n.jsxs)(t.p,{children:[`The list accumulates and nothing resets it. It `,(0,n.jsx)(t.em,{children:`is`}),` cleared — on closing a document preview, and on
entering the assistant page — so whether the previous attachment is still there depends on whether the
user happened to open and close a preview in between.`]}),(0,n.jsxs)(t.p,{children:[`The same clearing is why attaching on the search page and then navigating to `,(0,n.jsx)(t.code,{children:`/assistant`}),` attaches
nothing: entering that page wipes the pending ids before its effect can read them.`]})]}),(0,n.jsx)(r,{title:`Attaching while the assistant is answering is ignored, silently`,children:(0,n.jsx)(t.p,{children:`The library returns early while streaming, with no log and no UI signal. And re-clicking the same card is
deduplicated away, so the second attempt does nothing either.`})}),(0,n.jsx)(r,{title:`An upload-configuration failure shows a raw error object`,children:(0,n.jsxs)(t.p,{children:[`Two call sites pass the caught `,(0,n.jsx)(t.strong,{children:`Error`}),` to a notification method typed for a string, so the toast reads
`,(0,n.jsx)(t.code,{children:`Error: Error invoking …`}),` rather than a message.`]})}),(0,n.jsx)(r,{title:`Documents from previous days are already listed the first time you open the panel`,children:(0,n.jsx)(t.p,{children:`Correct — uploads are application-scoped, not per-conversation. But the panel sits next to
per-conversation UI, which invites the wrong mental model. The "My documents" label is the only thing
saying otherwise.`})}),(0,n.jsx)(r,{title:"`instanceId` on the upload panel is required and unread",children:(0,n.jsxs)(t.p,{children:[`It is a required input, it is passed, and `,(0,n.jsx)(t.strong,{children:`nothing reads it`}),`. Changing it to scope uploads per
assistant instance produces no effect whatsoever.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`The assistant page`,href:`/mint/assistant/assistant-page`,children:(0,n.jsx)(t.p,{children:`Where an attachment ends up, and the search context around it.`})}),(0,n.jsx)(o,{title:`Filters and facets`,href:`/mint/search/filters-and-facets`,children:(0,n.jsx)(t.p,{children:`What the Sources facet really is.`})}),(0,n.jsx)(o,{title:`The agent page`,href:`/mint/assistant/agent-page`,children:(0,n.jsx)(t.p,{children:`The image limits that apply only there.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};