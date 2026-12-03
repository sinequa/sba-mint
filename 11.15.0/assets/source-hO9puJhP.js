import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`The URL as state`,description:`The eight query parameters that describe a search in Mint, how they reach the store and come back, and what breaks when a change bypasses them.`,icon:`Link2`},i=`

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

There is a ninth parameter the sync does not own: \`id\`, which opens a document's preview. It is
preserved rather than managed — see the merge behaviour below.

<Callout type="warn" title="Hash routing">
  The router runs with \`withHashLocation()\`, so a real URL looks like
  \`https://host/#/search?q=report&t=documents\`. The query string lives **after** the hash, which
  matters whenever a link is built by hand or by something outside Angular: everything before the
  \`#\` never reaches the router.
</Callout>

## How it works [#how-it-works]

Two effects, in opposite directions, and a router feature doing the tedious half.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 439.3062499999999 395.6&#x22; width=&#x22;439.3062499999999&#x22; height=&#x22;395.6&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
<style>
  
  text { font-family: inherit; }
  svg {
    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */
    --_text:          var(--fg);
    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) 60%, var(--bg)));
    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) 40%, var(--bg)));
    --_text-faint:    color-mix(in srgb, var(--fg) 25%, var(--bg));
    --_line:          var(--line, color-mix(in srgb, var(--fg) 50%, var(--bg)));
    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg)));
    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) 3%, var(--bg)));
    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) 20%, var(--bg)));
    --_group-fill:    var(--bg);
    --_group-hdr:     color-mix(in srgb, var(--fg) 5%, var(--bg));
    --_inner-stroke:  color-mix(in srgb, var(--fg) 12%, var(--bg));
    --_key-badge:     color-mix(in srgb, var(--fg) 10%, var(--bg));
  }
</style>
<defs>
  <marker id=&#x22;arrowhead&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;7&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto&#x22;>
    <polygon points=&#x22;0 0, 8 2.5, 0 5&#x22; fill=&#x22;var(--_arrow)&#x22; stroke=&#x22;var(--_arrow)&#x22; stroke-width=&#x22;0.75&#x22; stroke-linejoin=&#x22;round&#x22; />
  </marker>
  <marker id=&#x22;arrowhead-start&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;1&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto-start-reverse&#x22;>
    <polygon points=&#x22;8 0, 0 2.5, 8 5&#x22; fill=&#x22;var(--_arrow)&#x22; stroke=&#x22;var(--_arrow)&#x22; stroke-width=&#x22;0.75&#x22; stroke-linejoin=&#x22;round&#x22; />
  </marker>
</defs>
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;219.4480833333333,44.900000000000006 219.4480833333333,80.9 161.98449999999997,80.9 161.98449999999997,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;161.98449999999997,129.8 161.98449999999997,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;161.98449999999997,214.70000000000002 161.98449999999997,262.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D&#x22; data-to=&#x22;E&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;161.98449999999997,299.6 161.98449999999997,335.6 181.5335833333333,335.6 181.5335833333333,347.6&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;E&#x22; data-to=&#x22;A&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;306.4199166666666,347.6 306.4199166666666,335.6 325.96899999999994,335.6 325.96899999999994,80.9 268.50541666666663,80.9 268.50541666666663,44.900000000000006&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;URL — ?q=&amp;t=&amp;f=...&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;170.39074999999997&#x22; y=&#x22;8&#x22; width=&#x22;147.17200000000003&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;243.97674999999998&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>URL — ?q=&amp;t=&amp;f=...</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;input signals, via withComponentInputBinding()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;92.9&#x22; width=&#x22;307.96899999999994&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;161.98449999999997&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>input signals, via withComponentInputBinding()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;Effect 1 — queryParamsStore.patch()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;37.64&#x22; y=&#x22;177.8&#x22; width=&#x22;248.68899999999994&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;161.98449999999997&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Effect 1 — queryParamsStore.patch()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;QueryParamsStore&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;83.21149999999997&#x22; y=&#x22;262.70000000000005&#x22; width=&#x22;157.546&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;161.98449999999997&#x22; y=&#x22;281.15000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>QueryParamsStore</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;Effect 2 — router.navigate(), queryParamsHandling: merge&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;56.647249999999985&#x22; y=&#x22;347.6&#x22; width=&#x22;374.65899999999993&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;243.97674999999995&#x22; y=&#x22;366.05&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Effect 2 — router.navigate(), queryParamsHandling: merge</text>
</g>
</svg>"
  chart="flowchart TD
  A[&#x22;URL — ?q=&t=&f=...&#x22;] --> B[&#x22;input signals, via withComponentInputBinding()&#x22;]
  B --> C[&#x22;Effect 1 — queryParamsStore.patch()&#x22;]
  C --> D[&#x22;QueryParamsStore&#x22;]
  D --> E[&#x22;Effect 2 — router.navigate(), queryParamsHandling: merge&#x22;]
  E --> A"
/>

\`withComponentInputBinding()\` is registered in \`app.config.ts\`, and it maps a query parameter onto
a component input of the same name — \`?q=\` to \`input<string>()\` called \`q\`. No subscription, no
\`ActivatedRoute\` read: the input simply has the value.

\`injectUrlQueryParamsSync\` adds the two effects. The first writes the inputs into
\`QueryParamsStore\`, parsing \`f\` from JSON on the way. The second writes the store back out to the
URL, and it is the one that makes the browser's back button work: each change is a navigation, so
history holds the sequence of searches rather than one entry per page.

**\`queryParamsHandling: "merge"\` is load-bearing.** It preserves parameters the sync does not
manage — \`id\` above all — so opening a preview and then applying a filter does not close the
preview.

## Recipes [#recipes]

### Wire the sync into a page [#wire-the-sync-into-a-page]

Pass only the inputs the component declares; the rest are ignored.

\`\`\`ts title="src/app/pages/search/example.ts" partial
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
\`\`\`

### Read a search without owning it [#read-a-search-without-owning-it]

There is an option for it, \`syncToUrl: false\`, which installs the first effect and not the second:

\`\`\`ts title="src/app/pages/example/example.ts" partial
injectUrlQueryParamsSync({ q: this.q, t: this.t, b: this.b }, { syncToUrl: false });
\`\`\`

<Callout type="warn" title="Provided for the assistant, and now used by nothing">
  The option was added **at the request of the assistant team**: the assistant page was where a one-way read
  belonged, since it needed the search as context and should not change it.

  That page is no longer shipped (see [Reintegrate the assistant](/mint/integration/reintegrate-assistant)),
  so **no code passes the option** any more. The only call site, the search page, passes no options at all,
  so \`syncToUrl\` defaults to \`true\` and it runs the write-back effect.

  When something does use it, mind the reason the option exists: two pages writing the URL from their own
  view of the store would fight, and the last effect to run would win.
</Callout>

### Link to a search from outside the application [#link-to-a-search-from-outside-the-application]

The query string goes after the hash, and \`f\` is JSON that must be URL-encoded:

\`\`\`ts title="src/example.ts"
const filters = [{ field: "docformat", operator: "in", values: ["pdf"] }];
const url = \`https://host/#/search?q=quarterly&t=documents&f=\${encodeURIComponent(JSON.stringify(filters))}\`;
\`\`\`

**The key is \`field\`, not \`column\`** — and the difference is worth holding onto, because both words
are in play and they belong to different objects. \`column\` is a property of an **aggregation**: it
says which indexed column that facet counts. \`field\` is a property of a **filter**, and its *value*
is a column's name. So a filter names a column through \`field\`.

The library's own producers all follow that: a facet click builds
\`{ name: aggregation.name, field: aggregation.column, operator: "in" }\`, and a metadata click in
Mint builds \`{ field, value }\`. Each sets an operator or a plain \`value\`; a leaf carrying \`values\`
with no \`operator\` is not a shape anything in the library emits.

<Callout title="\`LegacyFilter\` here is correct, despite the name">
  \`?f=\` and \`QueryParams.filters\` are typed \`LegacyFilter[]\`, and the instinct that follows — migrate to
  the modern \`Filter\` — is wrong for this path.

  Neither type is deprecated. The "will be removed in a future major" remark sits on \`Query.filters\`,
  the consuming field, not on the type, so nothing flags a variable typed \`LegacyFilter\`. And it is what
  the current APIs *hand back and require*: it is the return type of the URL helpers and of the
  facet-item parser, it appears 149 times in atomic-angular's public types and a dozen times in
  \`@sinequa/agent\` 4.1.0 — the newest package in the set — and the conversion helper runs one way only.
  There is no \`filterToLegacyFilter\`.

  The reason is concrete rather than historical: \`QueryParamsStore\` matches a filter by \`name\` in order
  to *replace* it rather than merge, which is the only way a selection can shrink, and \`display\` carries
  the chip's label. A bare \`Filter\` has neither field.

  So the rule is narrow. **\`Filter\` is what you author** — build it with the \`filter.*&#x60; helpers.
  &#x2A;*\`LegacyFilter\` is what you read.** For the common cases the two coincide on the wire anyway:
  \`{"field":"doctype","operator":"in","values":["pdf"]}\` is valid as either.
</Callout>

When in doubt, the shortest check remains: apply the filter in the interface and read the \`?f=\` it
produces.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A filter applied in code disappears on the next navigation">
    It was written to a store the sync does not read back from, or to component state. The URL is the
    source of truth: the store is patched *from* it on every parameter change, so anything not
    represented there is overwritten the next time the first effect runs.

    Change the URL — or change \`QueryParamsStore\`, which the second effect reflects into the URL for
    you.
  </Accordion>

  <Accordion title="\`?b=\` is ignored while every other parameter works">
    The classic \`??\` for \`||\`. \`QueryParamsStore\` defaults \`basket\` to the empty string, never to
    \`undefined\`, so \`keys.basket ?? this.b()\` keeps \`""\` and the URL value is never consulted.
    \`keys.basket || this.b()\` is the correct form.

    Worth knowing as a class rather than a case: \`??\` is right when absent means undefined, and wrong
    when absent means empty. The stores here do both, field by field.
  </Accordion>

  <Accordion title="Opening a preview and then filtering closes the preview">
    \`queryParamsHandling: "merge"\` was lost. Without it \`router.navigate()\` replaces the whole query
    string with the eight parameters the sync manages, and \`id\` — which it does not manage — is dropped
    on the first filter change.
  </Accordion>

  <Accordion title="The URL says \`?f=%5B%7B...\` and no filter is applied">
    The JSON did not parse. The sync warns to the console and falls back to *no filters* rather than
    throwing, so the symptom is a URL that looks right and a page that ignores it.

    The usual cause is a hand-built link whose JSON was not URL-encoded — an unencoded \`&\` inside the
    filter array ends the parameter early, leaving truncated JSON behind.
  </Accordion>

  <Accordion title="One action produces two \`router.navigate\` calls">
    Worth knowing before it looks like a bug in the profiler. \`QueryParamsStore.patch()\` navigates by
    itself, and the second effect navigates too — so a single parameter change issues two navigations,
    both merged into the same URL.

    Neither loops back. Both target the URL that triggered the first effect, and the router's default
    \`onSameUrlNavigation: "ignore"\` makes them no-ops: the cycle is broken at the router, not by signal
    equality. It is not broken by identity either, and that is worth being precise about — the \`filters\`
    array is rebuilt by \`JSON.parse\` on every run, so its identity changes every single time and the
    sync still settles.

    Nor can it cause a second search. The query is keyed on \`currentKeys()\`, and the effect that fills
    it compares **structurally** before writing (\`JSON.stringify(this.currentKeys()) !== JSON.stringify(r)\`),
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
    Where the contents of \`?f=\` come from, and how a facet click produces one.
  </Card>

  <Card title="URL state, in the library" href="/atomic/search/url-state">
    How atomic serialises a query, for consumers that are not Mint.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`A search in Mint is entirely described by its URL. That is a design decision with consequences in
both directions: any search can be shared, bookmarked and reloaded, and any change that does not
go through the URL appears to work until the next navigation throws it away.`},{heading:`the-parameters`,content:`Eight, all optional, all short — they are typed by hand often enough for the names to matter.`},{heading:`the-parameters`,content:`<TypeTable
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
/>`},{heading:`the-parameters`,content:"There is a ninth parameter the sync does not own: `id`, which opens a document's preview. It is\npreserved rather than managed — see the merge behaviour below."},{heading:`the-parameters`,content:"The router runs with `withHashLocation()`, so a real URL looks like\n`https://host/#/search?q=report&t=documents`. The query string lives **after** the hash, which\nmatters whenever a link is built by hand or by something outside Angular: everything before the\n`#` never reaches the router."},{heading:`how-it-works`,content:`Two effects, in opposite directions, and a router feature doing the tedious half.`},{heading:`how-it-works`,content:"`withComponentInputBinding()` is registered in `app.config.ts`, and it maps a query parameter onto\na component input of the same name — `?q=` to `input<string>()` called `q`. No subscription, no\n`ActivatedRoute` read: the input simply has the value."},{heading:`how-it-works`,content:"`injectUrlQueryParamsSync` adds the two effects. The first writes the inputs into\n`QueryParamsStore`, parsing `f` from JSON on the way. The second writes the store back out to the\nURL, and it is the one that makes the browser's back button work: each change is a navigation, so\nhistory holds the sequence of searches rather than one entry per page."},{heading:`how-it-works`,content:'**`queryParamsHandling: "merge"` is load-bearing.** It preserves parameters the sync does not\nmanage — `id` above all — so opening a preview and then applying a filter does not close the\npreview.'},{heading:`wire-the-sync-into-a-page`,content:`Pass only the inputs the component declares; the rest are ignored.`},{heading:`read-a-search-without-owning-it`,content:"There is an option for it, `syncToUrl: false`, which installs the first effect and not the second:"},{heading:`read-a-search-without-owning-it`,content:`The option was added **at the request of the assistant team**: the assistant page was where a one-way read
belonged, since it needed the search as context and should not change it.`},{heading:`read-a-search-without-owning-it`,content:"That page is no longer shipped (see Reintegrate the assistant),\nso **no code passes the option** any more. The only call site, the search page, passes no options at all,\nso `syncToUrl` defaults to `true` and it runs the write-back effect."},{heading:`read-a-search-without-owning-it`,content:`When something does use it, mind the reason the option exists: two pages writing the URL from their own
view of the store would fight, and the last effect to run would win.`},{heading:`link-to-a-search-from-outside-the-application`,content:"The query string goes after the hash, and `f` is JSON that must be URL-encoded:"},{heading:`link-to-a-search-from-outside-the-application`,content:"**The key is `field`, not `column`** — and the difference is worth holding onto, because both words\nare in play and they belong to different objects. `column` is a property of an **aggregation**: it\nsays which indexed column that facet counts. `field` is a property of a **filter**, and its *value*\nis a column's name. So a filter names a column through `field`."},{heading:`link-to-a-search-from-outside-the-application`,content:'The library\'s own producers all follow that: a facet click builds\n`{ name: aggregation.name, field: aggregation.column, operator: "in" }`, and a metadata click in\nMint builds `{ field, value }`. Each sets an operator or a plain `value`; a leaf carrying `values`\nwith no `operator` is not a shape anything in the library emits.'},{heading:`link-to-a-search-from-outside-the-application`,content:"`?f=` and `QueryParams.filters` are typed `LegacyFilter[]`, and the instinct that follows — migrate to\nthe modern `Filter` — is wrong for this path."},{heading:`link-to-a-search-from-outside-the-application`,content:'Neither type is deprecated. The "will be removed in a future major" remark sits on `Query.filters`,\nthe consuming field, not on the type, so nothing flags a variable typed `LegacyFilter`. And it is what\nthe current APIs *hand back and require*: it is the return type of the URL helpers and of the\nfacet-item parser, it appears 149 times in atomic-angular\'s public types and a dozen times in\n`@sinequa/agent` 4.1.0 — the newest package in the set — and the conversion helper runs one way only.\nThere is no `filterToLegacyFilter`.'},{heading:`link-to-a-search-from-outside-the-application`,content:"The reason is concrete rather than historical: `QueryParamsStore` matches a filter by `name` in order\nto *replace* it rather than merge, which is the only way a selection can shrink, and `display` carries\nthe chip's label. A bare `Filter` has neither field."},{heading:`link-to-a-search-from-outside-the-application`,content:'So the rule is narrow. **`Filter` is what you author** — build it with the `filter.*&#x60; helpers.\n&#x2A;*`LegacyFilter` is what you read.** For the common cases the two coincide on the wire anyway:\n`{"field":"doctype","operator":"in","values":["pdf"]}` is valid as either.'},{heading:`link-to-a-search-from-outside-the-application`,content:"When in doubt, the shortest check remains: apply the filter in the interface and read the `?f=` it\nproduces."},{heading:`pitfalls`,content:`It was written to a store the sync does not read back from, or to component state. The URL is the
source of truth: the store is patched *from* it on every parameter change, so anything not
represented there is overwritten the next time the first effect runs.`},{heading:`pitfalls`,content:"Change the URL — or change `QueryParamsStore`, which the second effect reflects into the URL for\nyou."},{heading:`pitfalls`,content:'The classic `??` for `||`. `QueryParamsStore` defaults `basket` to the empty string, never to\n`undefined`, so `keys.basket ?? this.b()` keeps `""` and the URL value is never consulted.\n`keys.basket || this.b()` is the correct form.'},{heading:`pitfalls`,content:"Worth knowing as a class rather than a case: `??` is right when absent means undefined, and wrong\nwhen absent means empty. The stores here do both, field by field."},{heading:`pitfalls`,content:'`queryParamsHandling: "merge"` was lost. Without it `router.navigate()` replaces the whole query\nstring with the eight parameters the sync manages, and `id` — which it does not manage — is dropped\non the first filter change.'},{heading:`pitfalls`,content:`The JSON did not parse. The sync warns to the console and falls back to *no filters* rather than
throwing, so the symptom is a URL that looks right and a page that ignores it.`},{heading:`pitfalls`,content:"The usual cause is a hand-built link whose JSON was not URL-encoded — an unencoded `&` inside the\nfilter array ends the parameter early, leaving truncated JSON behind."},{heading:`pitfalls`,content:`Worth knowing before it looks like a bug in the profiler. \`QueryParamsStore.patch()\` navigates by
itself, and the second effect navigates too — so a single parameter change issues two navigations,
both merged into the same URL.`},{heading:`pitfalls`,content:'Neither loops back. Both target the URL that triggered the first effect, and the router\'s default\n`onSameUrlNavigation: "ignore"` makes them no-ops: the cycle is broken at the router, not by signal\nequality. It is not broken by identity either, and that is worth being precise about — the `filters`\narray is rebuilt by `JSON.parse` on every run, so its identity changes every single time and the\nsync still settles.'},{heading:`pitfalls`,content:"Nor can it cause a second search. The query is keyed on `currentKeys()`, and the effect that fills\nit compares **structurally** before writing (`JSON.stringify(this.currentKeys()) !== JSON.stringify(r)`),\nso a new-identity-but-equal array never changes the key. TanStack hashes keys structurally as well."},{heading:`whats-next`,content:`What the store's contents become: the gate, the infinite query, and the failures that look
like success.`},{heading:`whats-next`,content:"Where the contents of `?f=` come from, and how a facet click produces one."},{heading:`whats-next`,content:`How atomic serialises a query, for consumers that are not Mint.`}],headings:[{id:`the-parameters`,content:`The parameters`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`wire-the-sync-into-a-page`,content:`Wire the sync into a page`},{id:`read-a-search-without-owning-it`,content:`Read a search without owning it`},{id:`link-to-a-search-from-outside-the-application`,content:`Link to a search from outside the application`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#the-parameters`,title:(0,n.jsx)(n.Fragment,{children:`The parameters`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#wire-the-sync-into-a-page`,title:(0,n.jsx)(n.Fragment,{children:`Wire the sync into a page`})},{depth:3,url:`#read-a-search-without-owning-it`,title:(0,n.jsx)(n.Fragment,{children:`Read a search without owning it`})},{depth:3,url:`#link-to-a-search-from-outside-the-application`,title:(0,n.jsx)(n.Fragment,{children:`Link to a search from outside the application`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,Mermaid:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`Mermaid`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.p,{children:`A search in Mint is entirely described by its URL. That is a design decision with consequences in
both directions: any search can be shared, bookmarked and reloaded, and any change that does not
go through the URL appears to work until the next navigation throws it away.`}),`
`,(0,n.jsx)(t.h2,{id:`the-parameters`,children:`The parameters`}),`
`,(0,n.jsx)(t.p,{children:`Eight, all optional, all short — they are typed by hand often enough for the names to matter.`}),`
`,(0,n.jsx)(u,{type:{q:{type:`string`,description:`The search text.`},t:{type:`string`,description:`The active tab, by name.`},b:{type:`string`,description:`The basket, or collection, the search is scoped to. Note that the store defaults it to the empty string rather than to undefined — see the pitfalls.`},s:{type:`string`,description:`The sort order, by name as the query web service declares it.`},f:{type:`string`,description:`The applied filters, JSON-serialised, because a query parameter is a flat string. Malformed JSON is warned about and treated as no filters.`},n:{type:`string`,description:`The query web service to use, when it is not the route's default.`},c:{type:`SpellingCorrectionMode`,description:`Whether and how the server corrects spelling.`},p:{type:`number`,description:`The page, for an infinite query resumed from a link rather than from the top.`}}}),`
`,(0,n.jsxs)(t.p,{children:[`There is a ninth parameter the sync does not own: `,(0,n.jsx)(t.code,{children:`id`}),`, which opens a document's preview. It is
preserved rather than managed — see the merge behaviour below.`]}),`
`,(0,n.jsx)(a,{type:`warn`,title:`Hash routing`,children:(0,n.jsxs)(t.p,{children:[`The router runs with `,(0,n.jsx)(t.code,{children:`withHashLocation()`}),`, so a real URL looks like
`,(0,n.jsx)(t.code,{children:`https://host/#/search?q=report&t=documents`}),`. The query string lives `,(0,n.jsx)(t.strong,{children:`after`}),` the hash, which
matters whenever a link is built by hand or by something outside Angular: everything before the
`,(0,n.jsx)(t.code,{children:`#`}),` never reaches the router.`]})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(t.p,{children:`Two effects, in opposite directions, and a router feature doing the tedious half.`}),`
`,(0,n.jsx)(c,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 439.3062499999999 395.6" width="439.3062499999999" height="395.6" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
<style>
  
  text { font-family: inherit; }
  svg {
    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */
    --_text:          var(--fg);
    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) 60%, var(--bg)));
    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) 40%, var(--bg)));
    --_text-faint:    color-mix(in srgb, var(--fg) 25%, var(--bg));
    --_line:          var(--line, color-mix(in srgb, var(--fg) 50%, var(--bg)));
    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg)));
    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) 3%, var(--bg)));
    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) 20%, var(--bg)));
    --_group-fill:    var(--bg);
    --_group-hdr:     color-mix(in srgb, var(--fg) 5%, var(--bg));
    --_inner-stroke:  color-mix(in srgb, var(--fg) 12%, var(--bg));
    --_key-badge:     color-mix(in srgb, var(--fg) 10%, var(--bg));
  }
</style>
<defs>
  <marker id="arrowhead" markerWidth="8" markerHeight="5" refX="7" refY="2.5" orient="auto">
    <polygon points="0 0, 8 2.5, 0 5" fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="0.75" stroke-linejoin="round" />
  </marker>
  <marker id="arrowhead-start" markerWidth="8" markerHeight="5" refX="1" refY="2.5" orient="auto-start-reverse">
    <polygon points="8 0, 0 2.5, 8 5" fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="0.75" stroke-linejoin="round" />
  </marker>
</defs>
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="219.4480833333333,44.900000000000006 219.4480833333333,80.9 161.98449999999997,80.9 161.98449999999997,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="161.98449999999997,129.8 161.98449999999997,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="161.98449999999997,214.70000000000002 161.98449999999997,262.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D" data-to="E" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="161.98449999999997,299.6 161.98449999999997,335.6 181.5335833333333,335.6 181.5335833333333,347.6" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="E" data-to="A" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="306.4199166666666,347.6 306.4199166666666,335.6 325.96899999999994,335.6 325.96899999999994,80.9 268.50541666666663,80.9 268.50541666666663,44.900000000000006" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="node" data-id="A" data-label="URL — ?q=&amp;t=&amp;f=..." data-shape="rectangle">
  <rect x="170.39074999999997" y="8" width="147.17200000000003" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="243.97674999999998" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">URL — ?q=&amp;t=&amp;f=...</text>
</g>
<g class="node" data-id="B" data-label="input signals, via withComponentInputBinding()" data-shape="rectangle">
  <rect x="8" y="92.9" width="307.96899999999994" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="161.98449999999997" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">input signals, via withComponentInputBinding()</text>
</g>
<g class="node" data-id="C" data-label="Effect 1 — queryParamsStore.patch()" data-shape="rectangle">
  <rect x="37.64" y="177.8" width="248.68899999999994" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="161.98449999999997" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Effect 1 — queryParamsStore.patch()</text>
</g>
<g class="node" data-id="D" data-label="QueryParamsStore" data-shape="rectangle">
  <rect x="83.21149999999997" y="262.70000000000005" width="157.546" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="161.98449999999997" y="281.15000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">QueryParamsStore</text>
</g>
<g class="node" data-id="E" data-label="Effect 2 — router.navigate(), queryParamsHandling: merge" data-shape="rectangle">
  <rect x="56.647249999999985" y="347.6" width="374.65899999999993" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="243.97674999999995" y="366.05" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Effect 2 — router.navigate(), queryParamsHandling: merge</text>
</g>
</svg>`,chart:`flowchart TD
  A["URL — ?q=&t=&f=..."] --> B["input signals, via withComponentInputBinding()"]
  B --> C["Effect 1 — queryParamsStore.patch()"]
  C --> D["QueryParamsStore"]
  D --> E["Effect 2 — router.navigate(), queryParamsHandling: merge"]
  E --> A`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`withComponentInputBinding()`}),` is registered in `,(0,n.jsx)(t.code,{children:`app.config.ts`}),`, and it maps a query parameter onto
a component input of the same name — `,(0,n.jsx)(t.code,{children:`?q=`}),` to `,(0,n.jsx)(t.code,{children:`input<string>()`}),` called `,(0,n.jsx)(t.code,{children:`q`}),`. No subscription, no
`,(0,n.jsx)(t.code,{children:`ActivatedRoute`}),` read: the input simply has the value.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`injectUrlQueryParamsSync`}),` adds the two effects. The first writes the inputs into
`,(0,n.jsx)(t.code,{children:`QueryParamsStore`}),`, parsing `,(0,n.jsx)(t.code,{children:`f`}),` from JSON on the way. The second writes the store back out to the
URL, and it is the one that makes the browser's back button work: each change is a navigation, so
history holds the sequence of searches rather than one entry per page.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsxs)(t.strong,{children:[(0,n.jsx)(t.code,{children:`queryParamsHandling: "merge"`}),` is load-bearing.`]}),` It preserves parameters the sync does not
manage — `,(0,n.jsx)(t.code,{children:`id`}),` above all — so opening a preview and then applying a filter does not close the
preview.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`wire-the-sync-into-a-page`,children:`Wire the sync into a page`}),`
`,(0,n.jsx)(t.p,{children:`Pass only the inputs the component declares; the rest are ignored.`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/app/pages/search/example.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// In the component's constructor, or any injection context.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`injectUrlQueryParamsSync`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  q: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.q,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  t: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.t,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  b: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.b,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  s: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.s,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  f: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.f,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  n: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.n,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  c: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.c,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  p: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.p`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})})]})})}),`
`,(0,n.jsx)(t.h3,{id:`read-a-search-without-owning-it`,children:`Read a search without owning it`}),`
`,(0,n.jsxs)(t.p,{children:[`There is an option for it, `,(0,n.jsx)(t.code,{children:`syncToUrl: false`}),`, which installs the first effect and not the second:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/app/pages/example/example.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`injectUrlQueryParamsSync`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ q: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.q, t: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.t, b: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.b }, { syncToUrl: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]})})})}),`
`,(0,n.jsxs)(a,{type:`warn`,title:`Provided for the assistant, and now used by nothing`,children:[(0,n.jsxs)(t.p,{children:[`The option was added `,(0,n.jsx)(t.strong,{children:`at the request of the assistant team`}),`: the assistant page was where a one-way read
belonged, since it needed the search as context and should not change it.`]}),(0,n.jsxs)(t.p,{children:[`That page is no longer shipped (see `,(0,n.jsx)(t.a,{href:`/mint/integration/reintegrate-assistant`,children:`Reintegrate the assistant`}),`),
so `,(0,n.jsx)(t.strong,{children:`no code passes the option`}),` any more. The only call site, the search page, passes no options at all,
so `,(0,n.jsx)(t.code,{children:`syncToUrl`}),` defaults to `,(0,n.jsx)(t.code,{children:`true`}),` and it runs the write-back effect.`]}),(0,n.jsx)(t.p,{children:`When something does use it, mind the reason the option exists: two pages writing the URL from their own
view of the store would fight, and the last effect to run would win.`})]}),`
`,(0,n.jsx)(t.h3,{id:`link-to-a-search-from-outside-the-application`,children:`Link to a search from outside the application`}),`
`,(0,n.jsxs)(t.p,{children:[`The query string goes after the hash, and `,(0,n.jsx)(t.code,{children:`f`}),` is JSON that must be URL-encoded:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/example.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` filters`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [{ field: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"docformat"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, operator: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"in"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, values: [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"pdf"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`] }];`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` url`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:" `https://host/#/search?q=quarterly&t=documents&f=${"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`encodeURIComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`JSON`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`stringify`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`filters`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`))`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"}`"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]})]})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsxs)(t.strong,{children:[`The key is `,(0,n.jsx)(t.code,{children:`field`}),`, not `,(0,n.jsx)(t.code,{children:`column`})]}),` — and the difference is worth holding onto, because both words
are in play and they belong to different objects. `,(0,n.jsx)(t.code,{children:`column`}),` is a property of an `,(0,n.jsx)(t.strong,{children:`aggregation`}),`: it
says which indexed column that facet counts. `,(0,n.jsx)(t.code,{children:`field`}),` is a property of a `,(0,n.jsx)(t.strong,{children:`filter`}),`, and its `,(0,n.jsx)(t.em,{children:`value`}),`
is a column's name. So a filter names a column through `,(0,n.jsx)(t.code,{children:`field`}),`.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The library's own producers all follow that: a facet click builds
`,(0,n.jsx)(t.code,{children:`{ name: aggregation.name, field: aggregation.column, operator: "in" }`}),`, and a metadata click in
Mint builds `,(0,n.jsx)(t.code,{children:`{ field, value }`}),`. Each sets an operator or a plain `,(0,n.jsx)(t.code,{children:`value`}),`; a leaf carrying `,(0,n.jsx)(t.code,{children:`values`}),`
with no `,(0,n.jsx)(t.code,{children:`operator`}),` is not a shape anything in the library emits.`]}),`
`,(0,n.jsxs)(a,{title:"`LegacyFilter` here is correct, despite the name",children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`?f=`}),` and `,(0,n.jsx)(t.code,{children:`QueryParams.filters`}),` are typed `,(0,n.jsx)(t.code,{children:`LegacyFilter[]`}),`, and the instinct that follows — migrate to
the modern `,(0,n.jsx)(t.code,{children:`Filter`}),` — is wrong for this path.`]}),(0,n.jsxs)(t.p,{children:[`Neither type is deprecated. The "will be removed in a future major" remark sits on `,(0,n.jsx)(t.code,{children:`Query.filters`}),`,
the consuming field, not on the type, so nothing flags a variable typed `,(0,n.jsx)(t.code,{children:`LegacyFilter`}),`. And it is what
the current APIs `,(0,n.jsx)(t.em,{children:`hand back and require`}),`: it is the return type of the URL helpers and of the
facet-item parser, it appears 149 times in atomic-angular's public types and a dozen times in
`,(0,n.jsx)(t.code,{children:`@sinequa/agent`}),` 4.1.0 — the newest package in the set — and the conversion helper runs one way only.
There is no `,(0,n.jsx)(t.code,{children:`filterToLegacyFilter`}),`.`]}),(0,n.jsxs)(t.p,{children:[`The reason is concrete rather than historical: `,(0,n.jsx)(t.code,{children:`QueryParamsStore`}),` matches a filter by `,(0,n.jsx)(t.code,{children:`name`}),` in order
to `,(0,n.jsx)(t.em,{children:`replace`}),` it rather than merge, which is the only way a selection can shrink, and `,(0,n.jsx)(t.code,{children:`display`}),` carries
the chip's label. A bare `,(0,n.jsx)(t.code,{children:`Filter`}),` has neither field.`]}),(0,n.jsxs)(t.p,{children:[`So the rule is narrow. `,(0,n.jsxs)(t.strong,{children:[(0,n.jsx)(t.code,{children:`Filter`}),` is what you author`]}),` — build it with the `,(0,n.jsx)(t.code,{children:`filter.*`}),` helpers.
`,(0,n.jsxs)(t.strong,{children:[(0,n.jsx)(t.code,{children:`LegacyFilter`}),` is what you read.`]}),` For the common cases the two coincide on the wire anyway:
`,(0,n.jsx)(t.code,{children:`{"field":"doctype","operator":"in","values":["pdf"]}`}),` is valid as either.`]})]}),`
`,(0,n.jsxs)(t.p,{children:[`When in doubt, the shortest check remains: apply the filter in the interface and read the `,(0,n.jsx)(t.code,{children:`?f=`}),` it
produces.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`A filter applied in code disappears on the next navigation`,children:[(0,n.jsxs)(t.p,{children:[`It was written to a store the sync does not read back from, or to component state. The URL is the
source of truth: the store is patched `,(0,n.jsx)(t.em,{children:`from`}),` it on every parameter change, so anything not
represented there is overwritten the next time the first effect runs.`]}),(0,n.jsxs)(t.p,{children:[`Change the URL — or change `,(0,n.jsx)(t.code,{children:`QueryParamsStore`}),`, which the second effect reflects into the URL for
you.`]})]}),(0,n.jsxs)(r,{title:"`?b=` is ignored while every other parameter works",children:[(0,n.jsxs)(t.p,{children:[`The classic `,(0,n.jsx)(t.code,{children:`??`}),` for `,(0,n.jsx)(t.code,{children:`||`}),`. `,(0,n.jsx)(t.code,{children:`QueryParamsStore`}),` defaults `,(0,n.jsx)(t.code,{children:`basket`}),` to the empty string, never to
`,(0,n.jsx)(t.code,{children:`undefined`}),`, so `,(0,n.jsx)(t.code,{children:`keys.basket ?? this.b()`}),` keeps `,(0,n.jsx)(t.code,{children:`""`}),` and the URL value is never consulted.
`,(0,n.jsx)(t.code,{children:`keys.basket || this.b()`}),` is the correct form.`]}),(0,n.jsxs)(t.p,{children:[`Worth knowing as a class rather than a case: `,(0,n.jsx)(t.code,{children:`??`}),` is right when absent means undefined, and wrong
when absent means empty. The stores here do both, field by field.`]})]}),(0,n.jsx)(r,{title:`Opening a preview and then filtering closes the preview`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`queryParamsHandling: "merge"`}),` was lost. Without it `,(0,n.jsx)(t.code,{children:`router.navigate()`}),` replaces the whole query
string with the eight parameters the sync manages, and `,(0,n.jsx)(t.code,{children:`id`}),` — which it does not manage — is dropped
on the first filter change.`]})}),(0,n.jsxs)(r,{title:"The URL says `?f=%5B%7B...` and no filter is applied",children:[(0,n.jsxs)(t.p,{children:[`The JSON did not parse. The sync warns to the console and falls back to `,(0,n.jsx)(t.em,{children:`no filters`}),` rather than
throwing, so the symptom is a URL that looks right and a page that ignores it.`]}),(0,n.jsxs)(t.p,{children:[`The usual cause is a hand-built link whose JSON was not URL-encoded — an unencoded `,(0,n.jsx)(t.code,{children:`&`}),` inside the
filter array ends the parameter early, leaving truncated JSON behind.`]})]}),(0,n.jsxs)(r,{title:"One action produces two `router.navigate` calls",children:[(0,n.jsxs)(t.p,{children:[`Worth knowing before it looks like a bug in the profiler. `,(0,n.jsx)(t.code,{children:`QueryParamsStore.patch()`}),` navigates by
itself, and the second effect navigates too — so a single parameter change issues two navigations,
both merged into the same URL.`]}),(0,n.jsxs)(t.p,{children:[`Neither loops back. Both target the URL that triggered the first effect, and the router's default
`,(0,n.jsx)(t.code,{children:`onSameUrlNavigation: "ignore"`}),` makes them no-ops: the cycle is broken at the router, not by signal
equality. It is not broken by identity either, and that is worth being precise about — the `,(0,n.jsx)(t.code,{children:`filters`}),`
array is rebuilt by `,(0,n.jsx)(t.code,{children:`JSON.parse`}),` on every run, so its identity changes every single time and the
sync still settles.`]}),(0,n.jsxs)(t.p,{children:[`Nor can it cause a second search. The query is keyed on `,(0,n.jsx)(t.code,{children:`currentKeys()`}),`, and the effect that fills
it compares `,(0,n.jsx)(t.strong,{children:`structurally`}),` before writing (`,(0,n.jsx)(t.code,{children:`JSON.stringify(this.currentKeys()) !== JSON.stringify(r)`}),`),
so a new-identity-but-equal array never changes the key. TanStack hashes keys structurally as well.`]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Query and results`,href:`/mint/search/query-and-results`,children:(0,n.jsx)(t.p,{children:`What the store's contents become: the gate, the infinite query, and the failures that look
like success.`})}),(0,n.jsx)(o,{title:`Filters and facets`,href:`/mint/search/filters-and-facets`,children:(0,n.jsxs)(t.p,{children:[`Where the contents of `,(0,n.jsx)(t.code,{children:`?f=`}),` come from, and how a facet click produces one.`]})}),(0,n.jsx)(o,{title:`URL state, in the library`,href:`/atomic/search/url-state`,children:(0,n.jsx)(t.p,{children:`How atomic serialises a query, for consumers that are not Mint.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};