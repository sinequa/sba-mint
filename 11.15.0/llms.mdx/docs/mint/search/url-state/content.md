# The URL as state (/mint/search/url-state)



A search in Mint is entirely described by its URL. That is a design decision with consequences in
both directions: any search can be shared, bookmarked and reloaded, and any change that does not
go through the URL appears to work until the next navigation throws it away.

## The parameters [#the-parameters]

Eight, all optional, all short — they are typed by hand often enough for the names to matter.

<TypeTable
  type="{
  q: { type: &#x22;string&#x22;, description: &#x22;The search text.&#x22; },
  t: { type: &#x22;string&#x22;, description: &#x22;The active tab, by name.&#x22; },
  b: {
    type: &#x22;string&#x22;,
    description:
      &#x22;The basket, or collection, the search is scoped to. Note that the store defaults it to the empty string rather than to undefined — see the pitfalls.&#x22;
  },
  s: { type: &#x22;string&#x22;, description: &#x22;The sort order, by name as the query web service declares it.&#x22; },
  f: {
    type: &#x22;string&#x22;,
    description:
      &#x22;The applied filters, JSON-serialised, because a query parameter is a flat string. Malformed JSON is warned about and treated as no filters.&#x22;
  },
  n: { type: &#x22;string&#x22;, description: &#x22;The query web service to use, when it is not the route's default.&#x22; },
  c: { type: &#x22;SpellingCorrectionMode&#x22;, description: &#x22;Whether and how the server corrects spelling.&#x22; },
  p: { type: &#x22;number&#x22;, description: &#x22;The page, for an infinite query resumed from a link rather than from the top.&#x22; }
}"
/>

There is a ninth parameter the sync does not own: `id`, which opens a document's preview. It is
preserved rather than managed — see the merge behaviour below.

<Callout type="warn" title="Hash routing">
  The router runs with `withHashLocation()`, so a real URL looks like
  `https://host/#/search?q=report&t=documents`. The query string lives **after** the hash, which
  matters whenever a link is built by hand or by something outside Angular: everything before the
  `#` never reaches the router.
</Callout>

## How it works [#how-it-works]

Two effects, in opposite directions, and a router feature doing the tedious half.

```mermaid
flowchart TD
  A["URL — ?q=&t=&f=..."] --> B["input signals, via withComponentInputBinding()"]
  B --> C["Effect 1 — queryParamsStore.patch()"]
  C --> D["QueryParamsStore"]
  D --> E["Effect 2 — router.navigate(), queryParamsHandling: merge"]
  E --> A
```

`withComponentInputBinding()` is registered in `app.config.ts`, and it maps a query parameter onto
a component input of the same name — `?q=` to `input<string>()` called `q`. No subscription, no
`ActivatedRoute` read: the input simply has the value.

`injectUrlQueryParamsSync` adds the two effects. The first writes the inputs into
`QueryParamsStore`, parsing `f` from JSON on the way. The second writes the store back out to the
URL, and it is the one that makes the browser's back button work: each change is a navigation, so
history holds the sequence of searches rather than one entry per page.

**`queryParamsHandling: "merge"` is load-bearing.** It preserves parameters the sync does not
manage — `id` above all — so opening a preview and then applying a filter does not close the
preview.

## Recipes [#recipes]

### Wire the sync into a page [#wire-the-sync-into-a-page]

Pass only the inputs the component declares; the rest are ignored.

```ts title="src/app/pages/search/example.ts" partial
// In the component's constructor, or any injection context.
injectUrlQueryParamsSync({
  q: this.q,
  t: this.t,
  b: this.b,
  s: this.s,
  f: this.f,
  n: this.n,
  c: this.c,
  p: this.p
});
```

### Read a search without owning it [#read-a-search-without-owning-it]

There is an option for it, `syncToUrl: false`, which installs the first effect and not the second:

```ts title="src/app/pages/example/example.ts" partial
injectUrlQueryParamsSync({ q: this.q, t: this.t, b: this.b }, { syncToUrl: false });
```

<Callout type="warn" title="Provided for the assistant, and now used by nothing">
  The option was added **at the request of the assistant team**: the assistant page was where a one-way read
  belonged, since it needed the search as context and should not change it.

  That page is no longer shipped (see [Reintegrate the assistant](/mint/integration/reintegrate-assistant)),
  so **no code passes the option** any more. The only call site, the search page, passes no options at all,
  so `syncToUrl` defaults to `true` and it runs the write-back effect.

  When something does use it, mind the reason the option exists: two pages writing the URL from their own
  view of the store would fight, and the last effect to run would win.
</Callout>

### Link to a search from outside the application [#link-to-a-search-from-outside-the-application]

The query string goes after the hash, and `f` is JSON that must be URL-encoded:

```ts title="src/example.ts"
const filters = [{ field: "docformat", operator: "in", values: ["pdf"] }];
const url = `https://host/#/search?q=quarterly&t=documents&f=${encodeURIComponent(JSON.stringify(filters))}`;
```

**The key is `field`, not `column`** — and the difference is worth holding onto, because both words
are in play and they belong to different objects. `column` is a property of an **aggregation**: it
says which indexed column that facet counts. `field` is a property of a **filter**, and its *value*
is a column's name. So a filter names a column through `field`.

The library's own producers all follow that: a facet click builds
`{ name: aggregation.name, field: aggregation.column, operator: "in" }`, and a metadata click in
Mint builds `{ field, value }`. Each sets an operator or a plain `value`; a leaf carrying `values`
with no `operator` is not a shape anything in the library emits.

<Callout title="`LegacyFilter` here is correct, despite the name">
  `?f=` and `QueryParams.filters` are typed `LegacyFilter[]`, and the instinct that follows — migrate to
  the modern `Filter` — is wrong for this path.

  Neither type is deprecated. The "will be removed in a future major" remark sits on `Query.filters`,
  the consuming field, not on the type, so nothing flags a variable typed `LegacyFilter`. And it is what
  the current APIs *hand back and require*: it is the return type of the URL helpers and of the
  facet-item parser, it appears 149 times in atomic-angular's public types and a dozen times in
  `@sinequa/agent` 4.1.0 — the newest package in the set — and the conversion helper runs one way only.
  There is no `filterToLegacyFilter`.

  The reason is concrete rather than historical: `QueryParamsStore` matches a filter by `name` in order
  to *replace* it rather than merge, which is the only way a selection can shrink, and `display` carries
  the chip's label. A bare `Filter` has neither field.

  So the rule is narrow. **`Filter` is what you author** — build it with the `filter.*&#x60; helpers.
  &#x2A;*`LegacyFilter` is what you read.** For the common cases the two coincide on the wire anyway:
  `{"field":"doctype","operator":"in","values":["pdf"]}` is valid as either.
</Callout>

When in doubt, the shortest check remains: apply the filter in the interface and read the `?f=` it
produces.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A filter applied in code disappears on the next navigation">
    It was written to a store the sync does not read back from, or to component state. The URL is the
    source of truth: the store is patched *from* it on every parameter change, so anything not
    represented there is overwritten the next time the first effect runs.

    Change the URL — or change `QueryParamsStore`, which the second effect reflects into the URL for
    you.
  </Accordion>

  <Accordion title="`?b=` is ignored while every other parameter works">
    The classic `??` for `||`. `QueryParamsStore` defaults `basket` to the empty string, never to
    `undefined`, so `keys.basket ?? this.b()` keeps `""` and the URL value is never consulted.
    `keys.basket || this.b()` is the correct form.

    Worth knowing as a class rather than a case: `??` is right when absent means undefined, and wrong
    when absent means empty. The stores here do both, field by field.
  </Accordion>

  <Accordion title="Opening a preview and then filtering closes the preview">
    `queryParamsHandling: "merge"` was lost. Without it `router.navigate()` replaces the whole query
    string with the eight parameters the sync manages, and `id` — which it does not manage — is dropped
    on the first filter change.
  </Accordion>

  <Accordion title="The URL says `?f=%5B%7B...` and no filter is applied">
    The JSON did not parse. The sync warns to the console and falls back to *no filters* rather than
    throwing, so the symptom is a URL that looks right and a page that ignores it.

    The usual cause is a hand-built link whose JSON was not URL-encoded — an unencoded `&` inside the
    filter array ends the parameter early, leaving truncated JSON behind.
  </Accordion>

  <Accordion title="One action produces two `router.navigate` calls">
    Worth knowing before it looks like a bug in the profiler. `QueryParamsStore.patch()` navigates by
    itself, and the second effect navigates too — so a single parameter change issues two navigations,
    both merged into the same URL.

    Neither loops back. Both target the URL that triggered the first effect, and the router's default
    `onSameUrlNavigation: "ignore"` makes them no-ops: the cycle is broken at the router, not by signal
    equality. It is not broken by identity either, and that is worth being precise about — the `filters`
    array is rebuilt by `JSON.parse` on every run, so its identity changes every single time and the
    sync still settles.

    Nor can it cause a second search. The query is keyed on `currentKeys()`, and the effect that fills
    it compares **structurally** before writing (`JSON.stringify(this.currentKeys()) !== JSON.stringify(r)`),
    so a new-identity-but-equal array never changes the key. TanStack hashes keys structurally as well.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Query and results" href="/mint/search/query-and-results">
    What the store's contents become: the gate, the infinite query, and the failures that look
    like success.
  </Card>

  <Card title="Filters and facets" href="/mint/search/filters-and-facets">
    Where the contents of `?f=` come from, and how a facet click produces one.
  </Card>

  <Card title="URL state, in the library" href="/atomic/search/url-state">
    How atomic serialises a query, for consumers that are not Mint.
  </Card>
</Cards>
