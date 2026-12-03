# Attachments and upload (/mint/assistant/attachments-and-upload)



<Callout type="warn" title="Only present once the assistant is reintegrated">
  The assistant is not in Mint's default build any more. Everything on this page applies after
  [`npm run assistant:enable`](/mint/integration/reintegrate-assistant).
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

A separate, purely hardcoded set that applies only to `/chat`: three images per message, 1 MiB each, a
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
    There is no `accept` attribute on the input, so the operating system's picker offers everything.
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

    The same clearing is why attaching on the search page and then navigating to `/assistant` attaches
    nothing: entering that page wipes the pending ids before its effect can read them.
  </Accordion>

  <Accordion title="Attaching while the assistant is answering is ignored, silently">
    The library returns early while streaming, with no log and no UI signal. And re-clicking the same card is
    deduplicated away, so the second attempt does nothing either.
  </Accordion>

  <Accordion title="An upload-configuration failure shows a raw error object">
    Two call sites pass the caught **Error** to a notification method typed for a string, so the toast reads
    `Error: Error invoking …` rather than a message.
  </Accordion>

  <Accordion title="Documents from previous days are already listed the first time you open the panel">
    Correct — uploads are application-scoped, not per-conversation. But the panel sits next to
    per-conversation UI, which invites the wrong mental model. The "My documents" label is the only thing
    saying otherwise.
  </Accordion>

  <Accordion title="`instanceId` on the upload panel is required and unread">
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
