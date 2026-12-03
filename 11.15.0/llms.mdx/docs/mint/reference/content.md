# Reference (/mint/reference)



Five short inventories. They exist for one reason: to tell you whether something you can *write* is
something anything **reads**.

<Callout title="Why these pages are short on purpose">
  The `.d.ts` files in your editor are the exhaustive reference, and they are always current. Duplicating
  them here would produce a second version of the truth that drifts.

  So these pages carry only what a type cannot tell you: which keys have a reader, what a value falls back
  to when you leave it out, and which entries are declared and inert. That last category is the point —
  a typed key that nothing reads looks exactly like a feature until you go looking.
</Callout>

<Cards>
  <Card title="Admin JSON files" href="/mint/reference/admin-json-files">
    The six customisation files, the keys each one really uses, what the `routes` file produces — and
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
