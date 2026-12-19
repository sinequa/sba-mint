# Documents (/atomic/documents)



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
  A document preview is rendered by the **browser**, in an `<iframe>`, from a URL the server hands you. An
  `<iframe>` cannot carry an `Authorization` header — it authenticates with the session cookie or not at all.
  That is why token-authenticated deployments need the cookie too; see [Bearer token](/atomic/auth/bearer).
</Callout>
