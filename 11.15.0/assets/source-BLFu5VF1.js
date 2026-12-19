import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Tabs and sorting`,description:`Where the tab bar comes from, what a tab click does to the URL, and how sort options are chosen — including the flag that decides whether your filters survive.`,icon:`PanelTop`},i=`

Tabs look like a client feature and are almost entirely a server one: the application sends a single
tab name and renders what comes back. Sorting is the same — one name on the wire. What Mint decides is
narrower than it appears, and knowing which side owns what saves most of the debugging.

<Callout title="Concept — tab distribution">
  A **tab search** is a distribution the server evaluates alongside the results: it groups them by the
  values of one column and returns a count per group. Selecting a tab sends its name back, and the
  server filters by the values behind it. So a tab is a scope, computed by the query web service —
  declared in \`CCQuery.tabSearch\`, never in the customisation JSON.
</Callout>

## How the tab bar is built [#how-the-tab-bar-is-built]

Not from the configuration at render time. From the **router**.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 721.5889999999997 310.70000000000005&#x22; width=&#x22;721.5889999999997&#x22; height=&#x22;310.70000000000005&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;149.38749999999993,44.900000000000006 149.38749999999993,68.9 296.99449999999985,68.9 296.99449999999985,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;444.6014999999998,44.900000000000006 444.6014999999998,68.9 296.99449999999985,68.9 296.99449999999985,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;296.99449999999985,129.8 296.99449999999985,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D&#x22; data-to=&#x22;E&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;296.99449999999985,214.70000000000002 296.99449999999985,238.70000000000005 440.89649999999983,238.70000000000005 440.89649999999983,262.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;F&#x22; data-to=&#x22;E&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;584.7984999999998,214.70000000000002 584.7984999999998,238.70000000000005 440.89649999999983,238.70000000000005 440.89649999999983,262.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;CCQuery.tabSearch.tabs, first query only&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;8&#x22; width=&#x22;282.77499999999986&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;149.38749999999993&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>CCQuery.tabSearch.tabs, first query only</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;createRoutes, at initialisation&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;193.02749999999986&#x22; y=&#x22;92.9&#x22; width=&#x22;207.93399999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;296.99449999999985&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>createRoutes, at initialisation</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;routes customisation JSON, optional&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;318.77499999999986&#x22; y=&#x22;8&#x22; width=&#x22;251.65299999999993&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;444.6014999999998&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>routes customisation JSON, optional</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;children of /search in the router config&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;165.98099999999988&#x22; y=&#x22;177.8&#x22; width=&#x22;262.02699999999993&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;296.99449999999985&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>children of /search in the router config</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;navbar-tabs lists router.config&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;332.11299999999983&#x22; y=&#x22;262.70000000000005&#x22; width=&#x22;217.56699999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;440.89649999999983&#x22; y=&#x22;281.15000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>navbar-tabs lists router.config</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;F&#x22; data-label=&#x22;the per-tab count, echoed in the result&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;456.0079999999998&#x22; y=&#x22;177.8&#x22; width=&#x22;257.5809999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;584.7984999999998&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>the per-tab count, echoed in the result</text>
</g>
</svg>"
  chart="flowchart TD
  A[&#x22;CCQuery.tabSearch.tabs, first query only&#x22;] --> B[&#x22;createRoutes, at initialisation&#x22;]
  C[&#x22;routes customisation JSON, optional&#x22;] --> B
  B --> D[&#x22;children of /search in the router config&#x22;]
  D --> E[&#x22;navbar-tabs lists router.config&#x22;]
  F[&#x22;the per-tab count, echoed in the result&#x22;] --> E"
/>

\`createRoutes()\` turns the tabs of the **first** query web service into children of \`/search\`, and
\`<navbar-tabs>\` then lists the router's own configuration — which is why a tab is a real route,
\`/search/<path>\`, rather than a parameter. Both sides agree on "first": the gate that decides whether
to build routes at all asks for the default query, and the default query is the one at index 0.

It runs at bootstrap, and **not only** at bootstrap: signing in with credentials, changing a password
and overriding the user each re-run initialisation, so the tab bar is rebuilt then too.

### What the \`routes\` JSON can and cannot do [#what-the-routes-json-can-and-cannot-do]

The optional \`routes\` customisation JSON sits in the middle of that. It can rename a tab, point it at
another query web service, and give it an icon. It **cannot hide one**: any configured tab the JSON
omits is added back.

Two details in that machinery are easy to get wrong, and both hinge on whether an entry carries a
\`wsName\`:

* **Order.** Entries *without* a \`wsName\` are sorted into the query's order. Everything with one —
  including every re-added tab, which is given the first query's name — is appended after them. So a
  tab you leave out of the JSON does not come back in its configured position: &#x2A;*it comes back at the
  end of the bar.**
* **Validation.** Only entries without a \`wsName\` are checked against the query's tabs. An entry that
  carries a \`wsName\` and names a tab that does not exist is kept, silently.

There is also a duplicate-path risk: children are deduplicated only against the static children that
already exist. An entry that repoints a tab with \`wsName\` while keeping the same \`path\` therefore
coexists with the re-added original.

One consequence worth knowing before you go looking for the setting: &#x2A;*without a \`routes\` JSON, tabs
have no icons.** The fallback builds only a query name and a label. Re-added tabs get an empty icon
too, even when the JSON is present.

### Labels, counts, and the overflow menu [#labels-counts-and-the-overflow-menu]

Labels pass through \`syslang\` and then Transloco, so a \`display\` may be either a multilingual string
from the server or an i18n key — there is a \`navbar-tabs\` translation scope for the latter.

The count badge renders only above zero, and \`showCount\` (on by default) turns both the badge and the
disabling described in the pitfalls off entirely.

Tabs that do not fit collapse into a \`…\` menu which is itself a tab. Its entries carry the same query
parameters and the same handling as the bar, and a disabled tab stays disabled inside it. Mint passes
\`noTruncate\`, so labels are never shortened — the bar overflows into that menu instead.

## What a tab click actually does [#what-a-tab-click-actually-does]

A \`router.navigate\` to the tab's path — so the page component is destroyed and rebuilt, the
aggregations store is cleared, and the search runs again from scratch. That is literal: the query
client is configured with \`gcTime: 0\`, so nothing is served from cache. Nothing is preserved by being
"the same page", because it is not the same page.

Then the URL is rewritten, and how much of it survives is one feature flag:

<TypeTable
  type="{
  &#x22;features.persistFiltersAcrossTabs — off&#x22;: {
    type: &#x22;the default&#x22;,
    description:
      &#x22;The navigation replaces the query string, keeping only the query name, the search text and the tab. Filters, sort, page, the basket and the ?id= of an open document are all dropped. With no search text there is no q at all, since the router strips undefined parameters.&#x22;
  },
  &#x22;features.persistFiltersAcrossTabs — on&#x22;: {
    type: &#x22;in the general JSON&#x22;,
    description:
      &#x22;The query parameters are merged instead, so filters, sort, page and basket survive — including a sort the new tab may not offer. Read the pitfalls before turning it on.&#x22;
  }
}"
/>

The flag selects both the \`queryParamsHandling\` and the parameters object handed to the navigation.
Behaviourally the second half is inert — the values the replace branch clears are already absent under
\`replace\` — but it is not a single switch. It is also not a broader preference: \`<navbar-tabs>\` is its
only reader. It is reachable from Mint's own feature-flags dialog, which is admin-gated and bound to
\`Ctrl+Shift+F\`, and where it applies in memory only and is never persisted to the server.

<Callout title="What a tab click does *not* drop">
  The open preview. Only the \`?id=\` parameter goes; the panel itself is driven by a root selection store
  that nothing clears on a tab switch. So the preview stays open, on the same document, with the flag
  either way — see the pitfalls for why that matters.
</Callout>

## Sorting [#sorting]

The sort selector appears in the options bar, and only once there are results.

**Only the name travels.** The server does the sorting from the name alone; nothing ever sets an
\`orderBy\` on the query. The selected choice's \`orderByClause\` is used for three things client-side:

1. the ascending/descending icon,
2. the audit record,
3. and — the one that surprises people — **filtering the option list itself**. Any choice whose
   \`orderByClause\` mentions \`globalrelevance\` is removed when the result reports no relevance. So a
   relevance sort can simply disappear from the selector.

**Per-tab sort options are genuinely honoured.** The selector prefers the current tab's own
\`sortingChoices\` and falls back to the query's when the tab declares none. Two details in that lookup:
it matches the tab by *name* against what the result echoed back, and it is guarded by the library's
strict tab-search test — which needs a column and a non-empty tab list, not just \`isActive\`. This is
the only place in the whole frontend that reads \`tabSearch.column\`.

\`sortingChoices\` can also arrive as an empty **string** rather than an array. The code guards for it
and yields zero options.

**There is no client-side default.** Nothing sends a sort until the user picks one; the applied default
is the server's, and the UI learns which option is selected only from the value echoed in the result.
\`isDefaultWithRelevance\` and \`isDefaultNoRelevance\` exist in the type and have no reader anywhere.

<Callout type="warn" title="Two things this repository cannot settle">
  Whether the server echoes the applied sort back when the request carried none. The code depends on it
  — that is how the selector labels itself — but there is no backend here to confirm it. If it comes back
  empty, the trigger renders without a label.

  And whether the result's \`tab\` is a tab *name* or a tab *value*. Every reader in the library treats it
  as a name; atomic's own documentation renders tabs by matching on \`value\`. Both cannot be right, and
  the code is what ships.
</Callout>

## Options [#options]

The fields of a tab, and whether anything in the frontend reads them. The second column is the useful
one: the unread fields are not inert — they are the server's. The application *receives* them, in the
application configuration, and never reads them.

<TypeTable
  type="{
  name: {
    type: &#x22;read&#x22;,
    description:
      &#x22;The tab's identity: the wsQueryTab, and what the result echoes back. It becomes the route path only in the no-JSON fallback and for re-added tabs — with a routes JSON, the path is the JSON's own path field.&#x22;
  },
  display: {
    type: &#x22;read&#x22;,
    description: &#x22;The label, falling back to the name. Passed through syslang and Transloco.&#x22;
  },
  sortingChoices: {
    type: &#x22;read&#x22;,
    description: &#x22;This tab's own sort options, preferred over the query's when it declares any.&#x22;
  },
  value: {
    type: &#x22;server only&#x22;,
    description:
      &#x22;The distribution values that contribute to this tab. No reader in the frontend — the client sends a name and the server does the filtering.&#x22;
  },
  isDefault: {
    type: &#x22;server only&#x22;,
    description:
      &#x22;Which tab applies when a query names none. No frontend reader; the fallback the client knows is the literal all.&#x22;
  },
  excludedIndices: {
    type: &#x22;server only&#x22;,
    description: &#x22;Indexes not searched under this tab. No frontend reader.&#x22;
  },
  excludedAggregations: {
    type: &#x22;server only&#x22;,
    description:
      &#x22;Aggregations not computed under this tab — the lever for a per-tab facet set. No frontend reader: the differing facets simply arrive.&#x22;
  }
}"
/>

\`CCTabSearch\` is the same story: \`isActive\` and \`tabs\` are read, \`column\` only for truthiness and only
by the sort selector, and \`loadAggregationsForSelectedTab\`, \`totalIsSumOfTabTotals\`, \`columnIsTree\`,
\`valueLevels\`, \`postGroupBy\` and \`mergeGroups\` have no frontend reader at all — searched across
\`@sinequa/atomic\`, \`@sinequa/atomic-angular\`, \`@sinequa/galactik\` and this repository.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A tab is greyed out and cannot be clicked">
    A tab whose distribution count is \`0\` is disabled, so the user cannot navigate into it to see for
    themselves that it holds nothing.

    The confusing part is that it is not consistent. Counts only arrive when the result came from the same
    query web service the tab points at — so a tab aimed at a *different* query gets no count at all,
    never \`0\`, and stays perfectly clickable.
  </Accordion>

  <Accordion title="Switching tabs emptied the page and raised an empty-search toast">
    With the flag off, a tab click keeps only the query name, the text and the tab. The **basket** goes
    with the rest — and a basket is one of the things that make a text-less search legitimate.

    So a \`?b=<collection>\` search with no text becomes a search with nothing at all. Whether that is
    refused depends on the query web service: the gate accepts text, a basket, filters, *or* the service's
    own "allow empty search" setting. With that setting off, the page renders nothing and says so. See
    [Query and results](/mint/search/query-and-results) for that gate.
  </Accordion>

  <Accordion title="The preview stays open on a document the new tab does not contain">
    Not a flag pitfall — it happens either way, which is what makes it confusing. A tab click drops the
    \`?id=\` from the URL but not the selection itself: the panel is driven by a root store that nothing
    clears on a tab switch.

    So the preview keeps showing the previous document while the result list beside it no longer contains
    it. And because \`?id=\` is gone, reloading the page does *not* reproduce the state you are looking at.
  </Accordion>

  <Accordion title="With the flag on, a shared link lands on an empty page">
    Merging keeps the page number, and nothing resets it. Mint's own result list is infinite-scrolled and
    never writes \`p\`, so this only bites on a URL that arrived with one — a link shared from a resumed
    page. Follow it, switch to a tab with fewer pages, and the answer is an empty page for a tab that is
    not empty.
  </Accordion>

  <Accordion title="With the flag on, the sort button loses its label">
    The sort also survives the switch — into a tab that may not offer it. Per-tab \`sortingChoices\` mean the
    carried-over name can be absent from the new list, and the selector then has nothing to match: no
    label, and the icon falls back to ascending, while the server is still sorting by the old name.
  </Accordion>

  <Accordion title="Typing a new search from a tab loses the tab entirely">
    The search field navigates to \`/search\`, without a tab segment. The current filters are deliberately
    carried over; the basket, the sort, the page and the URL's \`id\` are not.

    What the bar does then is worth being precise about, because it is not "fall back to the first tab":
    the selected path is the child segment, then the store's tab — which the URL sync has just cleared —
    and then the &#x2A;*literal string \`all\`**. If no tab is named \`all\`, no tab is selected at all.

    The navigation does carry an empty \`?f=[]\`, but the store-to-URL effect re-navigates a tick later with
    it removed, so the address bar does not keep it.
  </Accordion>

  <Accordion title="An empty Result categories region is announced">
    The zone is gated on the search being runnable and the tab search being active; the component that
    fills it gates on a non-empty **router** tab list. No column is tested anywhere on that path — that is
    the sort selector's test only.

    So the landmark, the skip link and the F6 zone render around a bar that draws nothing in two cases:
    \`isActive\` is true with an empty or absent \`tabs\` array, so route building never ran at all; or the
    zone is reading the \`isActive\` of the query named by \`?n=\` while the routes were built from the first
    query.

    Worth knowing because it is a repeat: the same failure was already paid for once with the filters zone,
    which is why that one checks its content before announcing itself.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Query and results" href="/mint/search/query-and-results">
    The gate a lost basket runs into, and how the search itself is issued.
  </Card>

  <Card title="The URL as state" href="/mint/search/url-state">
    The eight parameters the sync owns — a tab click writes three of them and wipes the rest.
  </Card>

  <Card title="Filters and facets" href="/mint/search/filters-and-facets">
    Where a per-tab facet set is really configured.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`Tabs look like a client feature and are almost entirely a server one: the application sends a single
tab name and renders what comes back. Sorting is the same — one name on the wire. What Mint decides is
narrower than it appears, and knowing which side owns what saves most of the debugging.`},{heading:void 0,content:`A **tab search** is a distribution the server evaluates alongside the results: it groups them by the
values of one column and returns a count per group. Selecting a tab sends its name back, and the
server filters by the values behind it. So a tab is a scope, computed by the query web service —
declared in \`CCQuery.tabSearch\`, never in the customisation JSON.`},{heading:`how-the-tab-bar-is-built`,content:`Not from the configuration at render time. From the **router**.`},{heading:`how-the-tab-bar-is-built`,content:'`createRoutes()` turns the tabs of the **first** query web service into children of `/search`, and\n`<navbar-tabs>` then lists the router\'s own configuration — which is why a tab is a real route,\n`/search/<path>`, rather than a parameter. Both sides agree on "first": the gate that decides whether\nto build routes at all asks for the default query, and the default query is the one at index 0.'},{heading:`how-the-tab-bar-is-built`,content:`It runs at bootstrap, and **not only** at bootstrap: signing in with credentials, changing a password
and overriding the user each re-run initialisation, so the tab bar is rebuilt then too.`},{heading:`what-the-routes-json-can-and-cannot-do`,content:`The optional \`routes\` customisation JSON sits in the middle of that. It can rename a tab, point it at
another query web service, and give it an icon. It **cannot hide one**: any configured tab the JSON
omits is added back.`},{heading:`what-the-routes-json-can-and-cannot-do`,content:"Two details in that machinery are easy to get wrong, and both hinge on whether an entry carries a\n`wsName`:"},{heading:`what-the-routes-json-can-and-cannot-do`,content:`**Order.** Entries *without* a \`wsName\` are sorted into the query's order. Everything with one —
including every re-added tab, which is given the first query's name — is appended after them. So a
tab you leave out of the JSON does not come back in its configured position: &#x2A;*it comes back at the
end of the bar.**`},{heading:`what-the-routes-json-can-and-cannot-do`,content:"**Validation.** Only entries without a `wsName` are checked against the query's tabs. An entry that\ncarries a `wsName` and names a tab that does not exist is kept, silently."},{heading:`what-the-routes-json-can-and-cannot-do`,content:"There is also a duplicate-path risk: children are deduplicated only against the static children that\nalready exist. An entry that repoints a tab with `wsName` while keeping the same `path` therefore\ncoexists with the re-added original."},{heading:`what-the-routes-json-can-and-cannot-do`,content:`One consequence worth knowing before you go looking for the setting: &#x2A;*without a \`routes\` JSON, tabs
have no icons.** The fallback builds only a query name and a label. Re-added tabs get an empty icon
too, even when the JSON is present.`},{heading:`labels-counts-and-the-overflow-menu`,content:"Labels pass through `syslang` and then Transloco, so a `display` may be either a multilingual string\nfrom the server or an i18n key — there is a `navbar-tabs` translation scope for the latter."},{heading:`labels-counts-and-the-overflow-menu`,content:"The count badge renders only above zero, and `showCount` (on by default) turns both the badge and the\ndisabling described in the pitfalls off entirely."},{heading:`labels-counts-and-the-overflow-menu`,content:"Tabs that do not fit collapse into a `…` menu which is itself a tab. Its entries carry the same query\nparameters and the same handling as the bar, and a disabled tab stays disabled inside it. Mint passes\n`noTruncate`, so labels are never shortened — the bar overflows into that menu instead."},{heading:`what-a-tab-click-actually-does`,content:`A \`router.navigate\` to the tab's path — so the page component is destroyed and rebuilt, the
aggregations store is cleared, and the search runs again from scratch. That is literal: the query
client is configured with \`gcTime: 0\`, so nothing is served from cache. Nothing is preserved by being
"the same page", because it is not the same page.`},{heading:`what-a-tab-click-actually-does`,content:`Then the URL is rewritten, and how much of it survives is one feature flag:`},{heading:`what-a-tab-click-actually-does`,content:`<TypeTable
  type="{
  &#x22;features.persistFiltersAcrossTabs — off&#x22;: {
    type: &#x22;the default&#x22;,
    description:
      &#x22;The navigation replaces the query string, keeping only the query name, the search text and the tab. Filters, sort, page, the basket and the ?id= of an open document are all dropped. With no search text there is no q at all, since the router strips undefined parameters.&#x22;
  },
  &#x22;features.persistFiltersAcrossTabs — on&#x22;: {
    type: &#x22;in the general JSON&#x22;,
    description:
      &#x22;The query parameters are merged instead, so filters, sort, page and basket survive — including a sort the new tab may not offer. Read the pitfalls before turning it on.&#x22;
  }
}"
/>`},{heading:`what-a-tab-click-actually-does`,content:"The flag selects both the `queryParamsHandling` and the parameters object handed to the navigation.\nBehaviourally the second half is inert — the values the replace branch clears are already absent under\n`replace` — but it is not a single switch. It is also not a broader preference: `<navbar-tabs>` is its\nonly reader. It is reachable from Mint's own feature-flags dialog, which is admin-gated and bound to\n`Ctrl+Shift+F`, and where it applies in memory only and is never persisted to the server."},{heading:`what-a-tab-click-actually-does`,content:`The open preview. Only the \`?id=\` parameter goes; the panel itself is driven by a root selection store
that nothing clears on a tab switch. So the preview stays open, on the same document, with the flag
either way — see the pitfalls for why that matters.`},{heading:`sorting`,content:`The sort selector appears in the options bar, and only once there are results.`},{heading:`sorting`,content:"**Only the name travels.** The server does the sorting from the name alone; nothing ever sets an\n`orderBy` on the query. The selected choice's `orderByClause` is used for three things client-side:"},{heading:`sorting`,content:`the ascending/descending icon,`},{heading:`sorting`,content:`the audit record,`},{heading:`sorting`,content:"and — the one that surprises people — **filtering the option list itself**. Any choice whose\n`orderByClause` mentions `globalrelevance` is removed when the result reports no relevance. So a\nrelevance sort can simply disappear from the selector."},{heading:`sorting`,content:"**Per-tab sort options are genuinely honoured.** The selector prefers the current tab's own\n`sortingChoices` and falls back to the query's when the tab declares none. Two details in that lookup:\nit matches the tab by *name* against what the result echoed back, and it is guarded by the library's\nstrict tab-search test — which needs a column and a non-empty tab list, not just `isActive`. This is\nthe only place in the whole frontend that reads `tabSearch.column`."},{heading:`sorting`,content:"`sortingChoices` can also arrive as an empty **string** rather than an array. The code guards for it\nand yields zero options."},{heading:`sorting`,content:"**There is no client-side default.** Nothing sends a sort until the user picks one; the applied default\nis the server's, and the UI learns which option is selected only from the value echoed in the result.\n`isDefaultWithRelevance` and `isDefaultNoRelevance` exist in the type and have no reader anywhere."},{heading:`sorting`,content:`Whether the server echoes the applied sort back when the request carried none. The code depends on it
— that is how the selector labels itself — but there is no backend here to confirm it. If it comes back
empty, the trigger renders without a label.`},{heading:`sorting`,content:"And whether the result's `tab` is a tab *name* or a tab *value*. Every reader in the library treats it\nas a name; atomic's own documentation renders tabs by matching on `value`. Both cannot be right, and\nthe code is what ships."},{heading:`options`,content:`The fields of a tab, and whether anything in the frontend reads them. The second column is the useful
one: the unread fields are not inert — they are the server's. The application *receives* them, in the
application configuration, and never reads them.`},{heading:`options`,content:`<TypeTable
  type="{
  name: {
    type: &#x22;read&#x22;,
    description:
      &#x22;The tab's identity: the wsQueryTab, and what the result echoes back. It becomes the route path only in the no-JSON fallback and for re-added tabs — with a routes JSON, the path is the JSON's own path field.&#x22;
  },
  display: {
    type: &#x22;read&#x22;,
    description: &#x22;The label, falling back to the name. Passed through syslang and Transloco.&#x22;
  },
  sortingChoices: {
    type: &#x22;read&#x22;,
    description: &#x22;This tab's own sort options, preferred over the query's when it declares any.&#x22;
  },
  value: {
    type: &#x22;server only&#x22;,
    description:
      &#x22;The distribution values that contribute to this tab. No reader in the frontend — the client sends a name and the server does the filtering.&#x22;
  },
  isDefault: {
    type: &#x22;server only&#x22;,
    description:
      &#x22;Which tab applies when a query names none. No frontend reader; the fallback the client knows is the literal all.&#x22;
  },
  excludedIndices: {
    type: &#x22;server only&#x22;,
    description: &#x22;Indexes not searched under this tab. No frontend reader.&#x22;
  },
  excludedAggregations: {
    type: &#x22;server only&#x22;,
    description:
      &#x22;Aggregations not computed under this tab — the lever for a per-tab facet set. No frontend reader: the differing facets simply arrive.&#x22;
  }
}"
/>`},{heading:`options`,content:"`CCTabSearch` is the same story: `isActive` and `tabs` are read, `column` only for truthiness and only\nby the sort selector, and `loadAggregationsForSelectedTab`, `totalIsSumOfTabTotals`, `columnIsTree`,\n`valueLevels`, `postGroupBy` and `mergeGroups` have no frontend reader at all — searched across\n`@sinequa/atomic`, `@sinequa/atomic-angular`, `@sinequa/galactik` and this repository."},{heading:`pitfalls`,content:"A tab whose distribution count is `0` is disabled, so the user cannot navigate into it to see for\nthemselves that it holds nothing."},{heading:`pitfalls`,content:`The confusing part is that it is not consistent. Counts only arrive when the result came from the same
query web service the tab points at — so a tab aimed at a *different* query gets no count at all,
never \`0\`, and stays perfectly clickable.`},{heading:`pitfalls`,content:`With the flag off, a tab click keeps only the query name, the text and the tab. The **basket** goes
with the rest — and a basket is one of the things that make a text-less search legitimate.`},{heading:`pitfalls`,content:`So a \`?b=<collection>\` search with no text becomes a search with nothing at all. Whether that is
refused depends on the query web service: the gate accepts text, a basket, filters, *or* the service's
own "allow empty search" setting. With that setting off, the page renders nothing and says so. See
Query and results for that gate.`},{heading:`pitfalls`,content:`Not a flag pitfall — it happens either way, which is what makes it confusing. A tab click drops the
\`?id=\` from the URL but not the selection itself: the panel is driven by a root store that nothing
clears on a tab switch.`},{heading:`pitfalls`,content:"So the preview keeps showing the previous document while the result list beside it no longer contains\nit. And because `?id=` is gone, reloading the page does *not* reproduce the state you are looking at."},{heading:`pitfalls`,content:`Merging keeps the page number, and nothing resets it. Mint's own result list is infinite-scrolled and
never writes \`p\`, so this only bites on a URL that arrived with one — a link shared from a resumed
page. Follow it, switch to a tab with fewer pages, and the answer is an empty page for a tab that is
not empty.`},{heading:`pitfalls`,content:`The sort also survives the switch — into a tab that may not offer it. Per-tab \`sortingChoices\` mean the
carried-over name can be absent from the new list, and the selector then has nothing to match: no
label, and the icon falls back to ascending, while the server is still sorting by the old name.`},{heading:`pitfalls`,content:"The search field navigates to `/search`, without a tab segment. The current filters are deliberately\ncarried over; the basket, the sort, the page and the URL's `id` are not."},{heading:`pitfalls`,content:'What the bar does then is worth being precise about, because it is not "fall back to the first tab":\nthe selected path is the child segment, then the store\'s tab — which the URL sync has just cleared —\nand then the &#x2A;*literal string `all`**. If no tab is named `all`, no tab is selected at all.'},{heading:`pitfalls`,content:"The navigation does carry an empty `?f=[]`, but the store-to-URL effect re-navigates a tick later with\nit removed, so the address bar does not keep it."},{heading:`pitfalls`,content:`The zone is gated on the search being runnable and the tab search being active; the component that
fills it gates on a non-empty **router** tab list. No column is tested anywhere on that path — that is
the sort selector's test only.`},{heading:`pitfalls`,content:"So the landmark, the skip link and the F6 zone render around a bar that draws nothing in two cases:\n`isActive` is true with an empty or absent `tabs` array, so route building never ran at all; or the\nzone is reading the `isActive` of the query named by `?n=` while the routes were built from the first\nquery."},{heading:`pitfalls`,content:`Worth knowing because it is a repeat: the same failure was already paid for once with the filters zone,
which is why that one checks its content before announcing itself.`},{heading:`whats-next`,content:`The gate a lost basket runs into, and how the search itself is issued.`},{heading:`whats-next`,content:`The eight parameters the sync owns — a tab click writes three of them and wipes the rest.`},{heading:`whats-next`,content:`Where a per-tab facet set is really configured.`}],headings:[{id:`how-the-tab-bar-is-built`,content:`How the tab bar is built`},{id:`what-the-routes-json-can-and-cannot-do`,content:"What the `routes` JSON can and cannot do"},{id:`labels-counts-and-the-overflow-menu`,content:`Labels, counts, and the overflow menu`},{id:`what-a-tab-click-actually-does`,content:`What a tab click actually does`},{id:`sorting`,content:`Sorting`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#how-the-tab-bar-is-built`,title:(0,n.jsx)(n.Fragment,{children:`How the tab bar is built`})},{depth:3,url:`#what-the-routes-json-can-and-cannot-do`,title:(0,n.jsxs)(n.Fragment,{children:[`What the `,(0,n.jsx)(`code`,{children:`routes`}),` JSON can and cannot do`]})},{depth:3,url:`#labels-counts-and-the-overflow-menu`,title:(0,n.jsx)(n.Fragment,{children:`Labels, counts, and the overflow menu`})},{depth:2,url:`#what-a-tab-click-actually-does`,title:(0,n.jsx)(n.Fragment,{children:`What a tab click actually does`})},{depth:2,url:`#sorting`,title:(0,n.jsx)(n.Fragment,{children:`Sorting`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,Mermaid:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`Mermaid`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.p,{children:`Tabs look like a client feature and are almost entirely a server one: the application sends a single
tab name and renders what comes back. Sorting is the same — one name on the wire. What Mint decides is
narrower than it appears, and knowing which side owns what saves most of the debugging.`}),`
`,(0,n.jsx)(a,{title:`Concept — tab distribution`,children:(0,n.jsxs)(t.p,{children:[`A `,(0,n.jsx)(t.strong,{children:`tab search`}),` is a distribution the server evaluates alongside the results: it groups them by the
values of one column and returns a count per group. Selecting a tab sends its name back, and the
server filters by the values behind it. So a tab is a scope, computed by the query web service —
declared in `,(0,n.jsx)(t.code,{children:`CCQuery.tabSearch`}),`, never in the customisation JSON.`]})}),`
`,(0,n.jsx)(t.h2,{id:`how-the-tab-bar-is-built`,children:`How the tab bar is built`}),`
`,(0,n.jsxs)(t.p,{children:[`Not from the configuration at render time. From the `,(0,n.jsx)(t.strong,{children:`router`}),`.`]}),`
`,(0,n.jsx)(c,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 721.5889999999997 310.70000000000005" width="721.5889999999997" height="310.70000000000005" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="149.38749999999993,44.900000000000006 149.38749999999993,68.9 296.99449999999985,68.9 296.99449999999985,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="444.6014999999998,44.900000000000006 444.6014999999998,68.9 296.99449999999985,68.9 296.99449999999985,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="296.99449999999985,129.8 296.99449999999985,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D" data-to="E" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="296.99449999999985,214.70000000000002 296.99449999999985,238.70000000000005 440.89649999999983,238.70000000000005 440.89649999999983,262.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="F" data-to="E" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="584.7984999999998,214.70000000000002 584.7984999999998,238.70000000000005 440.89649999999983,238.70000000000005 440.89649999999983,262.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="node" data-id="A" data-label="CCQuery.tabSearch.tabs, first query only" data-shape="rectangle">
  <rect x="8" y="8" width="282.77499999999986" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="149.38749999999993" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">CCQuery.tabSearch.tabs, first query only</text>
</g>
<g class="node" data-id="B" data-label="createRoutes, at initialisation" data-shape="rectangle">
  <rect x="193.02749999999986" y="92.9" width="207.93399999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="296.99449999999985" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">createRoutes, at initialisation</text>
</g>
<g class="node" data-id="C" data-label="routes customisation JSON, optional" data-shape="rectangle">
  <rect x="318.77499999999986" y="8" width="251.65299999999993" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="444.6014999999998" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">routes customisation JSON, optional</text>
</g>
<g class="node" data-id="D" data-label="children of /search in the router config" data-shape="rectangle">
  <rect x="165.98099999999988" y="177.8" width="262.02699999999993" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="296.99449999999985" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">children of /search in the router config</text>
</g>
<g class="node" data-id="E" data-label="navbar-tabs lists router.config" data-shape="rectangle">
  <rect x="332.11299999999983" y="262.70000000000005" width="217.56699999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="440.89649999999983" y="281.15000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">navbar-tabs lists router.config</text>
</g>
<g class="node" data-id="F" data-label="the per-tab count, echoed in the result" data-shape="rectangle">
  <rect x="456.0079999999998" y="177.8" width="257.5809999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="584.7984999999998" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">the per-tab count, echoed in the result</text>
</g>
</svg>`,chart:`flowchart TD
  A["CCQuery.tabSearch.tabs, first query only"] --> B["createRoutes, at initialisation"]
  C["routes customisation JSON, optional"] --> B
  B --> D["children of /search in the router config"]
  D --> E["navbar-tabs lists router.config"]
  F["the per-tab count, echoed in the result"] --> E`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`createRoutes()`}),` turns the tabs of the `,(0,n.jsx)(t.strong,{children:`first`}),` query web service into children of `,(0,n.jsx)(t.code,{children:`/search`}),`, and
`,(0,n.jsx)(t.code,{children:`<navbar-tabs>`}),` then lists the router's own configuration — which is why a tab is a real route,
`,(0,n.jsx)(t.code,{children:`/search/<path>`}),`, rather than a parameter. Both sides agree on "first": the gate that decides whether
to build routes at all asks for the default query, and the default query is the one at index 0.`]}),`
`,(0,n.jsxs)(t.p,{children:[`It runs at bootstrap, and `,(0,n.jsx)(t.strong,{children:`not only`}),` at bootstrap: signing in with credentials, changing a password
and overriding the user each re-run initialisation, so the tab bar is rebuilt then too.`]}),`
`,(0,n.jsxs)(t.h3,{id:`what-the-routes-json-can-and-cannot-do`,children:[`What the `,(0,n.jsx)(t.code,{children:`routes`}),` JSON can and cannot do`]}),`
`,(0,n.jsxs)(t.p,{children:[`The optional `,(0,n.jsx)(t.code,{children:`routes`}),` customisation JSON sits in the middle of that. It can rename a tab, point it at
another query web service, and give it an icon. It `,(0,n.jsx)(t.strong,{children:`cannot hide one`}),`: any configured tab the JSON
omits is added back.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Two details in that machinery are easy to get wrong, and both hinge on whether an entry carries a
`,(0,n.jsx)(t.code,{children:`wsName`}),`:`]}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Order.`}),` Entries `,(0,n.jsx)(t.em,{children:`without`}),` a `,(0,n.jsx)(t.code,{children:`wsName`}),` are sorted into the query's order. Everything with one —
including every re-added tab, which is given the first query's name — is appended after them. So a
tab you leave out of the JSON does not come back in its configured position: `,(0,n.jsx)(t.strong,{children:`it comes back at the
end of the bar.`})]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Validation.`}),` Only entries without a `,(0,n.jsx)(t.code,{children:`wsName`}),` are checked against the query's tabs. An entry that
carries a `,(0,n.jsx)(t.code,{children:`wsName`}),` and names a tab that does not exist is kept, silently.`]}),`
`]}),`
`,(0,n.jsxs)(t.p,{children:[`There is also a duplicate-path risk: children are deduplicated only against the static children that
already exist. An entry that repoints a tab with `,(0,n.jsx)(t.code,{children:`wsName`}),` while keeping the same `,(0,n.jsx)(t.code,{children:`path`}),` therefore
coexists with the re-added original.`]}),`
`,(0,n.jsxs)(t.p,{children:[`One consequence worth knowing before you go looking for the setting: `,(0,n.jsxs)(t.strong,{children:[`without a `,(0,n.jsx)(t.code,{children:`routes`}),` JSON, tabs
have no icons.`]}),` The fallback builds only a query name and a label. Re-added tabs get an empty icon
too, even when the JSON is present.`]}),`
`,(0,n.jsx)(t.h3,{id:`labels-counts-and-the-overflow-menu`,children:`Labels, counts, and the overflow menu`}),`
`,(0,n.jsxs)(t.p,{children:[`Labels pass through `,(0,n.jsx)(t.code,{children:`syslang`}),` and then Transloco, so a `,(0,n.jsx)(t.code,{children:`display`}),` may be either a multilingual string
from the server or an i18n key — there is a `,(0,n.jsx)(t.code,{children:`navbar-tabs`}),` translation scope for the latter.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The count badge renders only above zero, and `,(0,n.jsx)(t.code,{children:`showCount`}),` (on by default) turns both the badge and the
disabling described in the pitfalls off entirely.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Tabs that do not fit collapse into a `,(0,n.jsx)(t.code,{children:`…`}),` menu which is itself a tab. Its entries carry the same query
parameters and the same handling as the bar, and a disabled tab stays disabled inside it. Mint passes
`,(0,n.jsx)(t.code,{children:`noTruncate`}),`, so labels are never shortened — the bar overflows into that menu instead.`]}),`
`,(0,n.jsx)(t.h2,{id:`what-a-tab-click-actually-does`,children:`What a tab click actually does`}),`
`,(0,n.jsxs)(t.p,{children:[`A `,(0,n.jsx)(t.code,{children:`router.navigate`}),` to the tab's path — so the page component is destroyed and rebuilt, the
aggregations store is cleared, and the search runs again from scratch. That is literal: the query
client is configured with `,(0,n.jsx)(t.code,{children:`gcTime: 0`}),`, so nothing is served from cache. Nothing is preserved by being
"the same page", because it is not the same page.`]}),`
`,(0,n.jsx)(t.p,{children:`Then the URL is rewritten, and how much of it survives is one feature flag:`}),`
`,(0,n.jsx)(u,{type:{"features.persistFiltersAcrossTabs — off":{type:`the default`,description:`The navigation replaces the query string, keeping only the query name, the search text and the tab. Filters, sort, page, the basket and the ?id= of an open document are all dropped. With no search text there is no q at all, since the router strips undefined parameters.`},"features.persistFiltersAcrossTabs — on":{type:`in the general JSON`,description:`The query parameters are merged instead, so filters, sort, page and basket survive — including a sort the new tab may not offer. Read the pitfalls before turning it on.`}}}),`
`,(0,n.jsxs)(t.p,{children:[`The flag selects both the `,(0,n.jsx)(t.code,{children:`queryParamsHandling`}),` and the parameters object handed to the navigation.
Behaviourally the second half is inert — the values the replace branch clears are already absent under
`,(0,n.jsx)(t.code,{children:`replace`}),` — but it is not a single switch. It is also not a broader preference: `,(0,n.jsx)(t.code,{children:`<navbar-tabs>`}),` is its
only reader. It is reachable from Mint's own feature-flags dialog, which is admin-gated and bound to
`,(0,n.jsx)(t.code,{children:`Ctrl+Shift+F`}),`, and where it applies in memory only and is never persisted to the server.`]}),`
`,(0,n.jsx)(a,{title:`What a tab click does *not* drop`,children:(0,n.jsxs)(t.p,{children:[`The open preview. Only the `,(0,n.jsx)(t.code,{children:`?id=`}),` parameter goes; the panel itself is driven by a root selection store
that nothing clears on a tab switch. So the preview stays open, on the same document, with the flag
either way — see the pitfalls for why that matters.`]})}),`
`,(0,n.jsx)(t.h2,{id:`sorting`,children:`Sorting`}),`
`,(0,n.jsx)(t.p,{children:`The sort selector appears in the options bar, and only once there are results.`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Only the name travels.`}),` The server does the sorting from the name alone; nothing ever sets an
`,(0,n.jsx)(t.code,{children:`orderBy`}),` on the query. The selected choice's `,(0,n.jsx)(t.code,{children:`orderByClause`}),` is used for three things client-side:`]}),`
`,(0,n.jsxs)(t.ol,{children:[`
`,(0,n.jsx)(t.li,{children:`the ascending/descending icon,`}),`
`,(0,n.jsx)(t.li,{children:`the audit record,`}),`
`,(0,n.jsxs)(t.li,{children:[`and — the one that surprises people — `,(0,n.jsx)(t.strong,{children:`filtering the option list itself`}),`. Any choice whose
`,(0,n.jsx)(t.code,{children:`orderByClause`}),` mentions `,(0,n.jsx)(t.code,{children:`globalrelevance`}),` is removed when the result reports no relevance. So a
relevance sort can simply disappear from the selector.`]}),`
`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Per-tab sort options are genuinely honoured.`}),` The selector prefers the current tab's own
`,(0,n.jsx)(t.code,{children:`sortingChoices`}),` and falls back to the query's when the tab declares none. Two details in that lookup:
it matches the tab by `,(0,n.jsx)(t.em,{children:`name`}),` against what the result echoed back, and it is guarded by the library's
strict tab-search test — which needs a column and a non-empty tab list, not just `,(0,n.jsx)(t.code,{children:`isActive`}),`. This is
the only place in the whole frontend that reads `,(0,n.jsx)(t.code,{children:`tabSearch.column`}),`.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`sortingChoices`}),` can also arrive as an empty `,(0,n.jsx)(t.strong,{children:`string`}),` rather than an array. The code guards for it
and yields zero options.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`There is no client-side default.`}),` Nothing sends a sort until the user picks one; the applied default
is the server's, and the UI learns which option is selected only from the value echoed in the result.
`,(0,n.jsx)(t.code,{children:`isDefaultWithRelevance`}),` and `,(0,n.jsx)(t.code,{children:`isDefaultNoRelevance`}),` exist in the type and have no reader anywhere.`]}),`
`,(0,n.jsxs)(a,{type:`warn`,title:`Two things this repository cannot settle`,children:[(0,n.jsx)(t.p,{children:`Whether the server echoes the applied sort back when the request carried none. The code depends on it
— that is how the selector labels itself — but there is no backend here to confirm it. If it comes back
empty, the trigger renders without a label.`}),(0,n.jsxs)(t.p,{children:[`And whether the result's `,(0,n.jsx)(t.code,{children:`tab`}),` is a tab `,(0,n.jsx)(t.em,{children:`name`}),` or a tab `,(0,n.jsx)(t.em,{children:`value`}),`. Every reader in the library treats it
as a name; atomic's own documentation renders tabs by matching on `,(0,n.jsx)(t.code,{children:`value`}),`. Both cannot be right, and
the code is what ships.`]})]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsxs)(t.p,{children:[`The fields of a tab, and whether anything in the frontend reads them. The second column is the useful
one: the unread fields are not inert — they are the server's. The application `,(0,n.jsx)(t.em,{children:`receives`}),` them, in the
application configuration, and never reads them.`]}),`
`,(0,n.jsx)(u,{type:{name:{type:`read`,description:`The tab's identity: the wsQueryTab, and what the result echoes back. It becomes the route path only in the no-JSON fallback and for re-added tabs — with a routes JSON, the path is the JSON's own path field.`},display:{type:`read`,description:`The label, falling back to the name. Passed through syslang and Transloco.`},sortingChoices:{type:`read`,description:`This tab's own sort options, preferred over the query's when it declares any.`},value:{type:`server only`,description:`The distribution values that contribute to this tab. No reader in the frontend — the client sends a name and the server does the filtering.`},isDefault:{type:`server only`,description:`Which tab applies when a query names none. No frontend reader; the fallback the client knows is the literal all.`},excludedIndices:{type:`server only`,description:`Indexes not searched under this tab. No frontend reader.`},excludedAggregations:{type:`server only`,description:`Aggregations not computed under this tab — the lever for a per-tab facet set. No frontend reader: the differing facets simply arrive.`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`CCTabSearch`}),` is the same story: `,(0,n.jsx)(t.code,{children:`isActive`}),` and `,(0,n.jsx)(t.code,{children:`tabs`}),` are read, `,(0,n.jsx)(t.code,{children:`column`}),` only for truthiness and only
by the sort selector, and `,(0,n.jsx)(t.code,{children:`loadAggregationsForSelectedTab`}),`, `,(0,n.jsx)(t.code,{children:`totalIsSumOfTabTotals`}),`, `,(0,n.jsx)(t.code,{children:`columnIsTree`}),`,
`,(0,n.jsx)(t.code,{children:`valueLevels`}),`, `,(0,n.jsx)(t.code,{children:`postGroupBy`}),` and `,(0,n.jsx)(t.code,{children:`mergeGroups`}),` have no frontend reader at all — searched across
`,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),`, `,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular`}),`, `,(0,n.jsx)(t.code,{children:`@sinequa/galactik`}),` and this repository.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`A tab is greyed out and cannot be clicked`,children:[(0,n.jsxs)(t.p,{children:[`A tab whose distribution count is `,(0,n.jsx)(t.code,{children:`0`}),` is disabled, so the user cannot navigate into it to see for
themselves that it holds nothing.`]}),(0,n.jsxs)(t.p,{children:[`The confusing part is that it is not consistent. Counts only arrive when the result came from the same
query web service the tab points at — so a tab aimed at a `,(0,n.jsx)(t.em,{children:`different`}),` query gets no count at all,
never `,(0,n.jsx)(t.code,{children:`0`}),`, and stays perfectly clickable.`]})]}),(0,n.jsxs)(r,{title:`Switching tabs emptied the page and raised an empty-search toast`,children:[(0,n.jsxs)(t.p,{children:[`With the flag off, a tab click keeps only the query name, the text and the tab. The `,(0,n.jsx)(t.strong,{children:`basket`}),` goes
with the rest — and a basket is one of the things that make a text-less search legitimate.`]}),(0,n.jsxs)(t.p,{children:[`So a `,(0,n.jsx)(t.code,{children:`?b=<collection>`}),` search with no text becomes a search with nothing at all. Whether that is
refused depends on the query web service: the gate accepts text, a basket, filters, `,(0,n.jsx)(t.em,{children:`or`}),` the service's
own "allow empty search" setting. With that setting off, the page renders nothing and says so. See
`,(0,n.jsx)(t.a,{href:`/mint/search/query-and-results`,children:`Query and results`}),` for that gate.`]})]}),(0,n.jsxs)(r,{title:`The preview stays open on a document the new tab does not contain`,children:[(0,n.jsxs)(t.p,{children:[`Not a flag pitfall — it happens either way, which is what makes it confusing. A tab click drops the
`,(0,n.jsx)(t.code,{children:`?id=`}),` from the URL but not the selection itself: the panel is driven by a root store that nothing
clears on a tab switch.`]}),(0,n.jsxs)(t.p,{children:[`So the preview keeps showing the previous document while the result list beside it no longer contains
it. And because `,(0,n.jsx)(t.code,{children:`?id=`}),` is gone, reloading the page does `,(0,n.jsx)(t.em,{children:`not`}),` reproduce the state you are looking at.`]})]}),(0,n.jsx)(r,{title:`With the flag on, a shared link lands on an empty page`,children:(0,n.jsxs)(t.p,{children:[`Merging keeps the page number, and nothing resets it. Mint's own result list is infinite-scrolled and
never writes `,(0,n.jsx)(t.code,{children:`p`}),`, so this only bites on a URL that arrived with one — a link shared from a resumed
page. Follow it, switch to a tab with fewer pages, and the answer is an empty page for a tab that is
not empty.`]})}),(0,n.jsx)(r,{title:`With the flag on, the sort button loses its label`,children:(0,n.jsxs)(t.p,{children:[`The sort also survives the switch — into a tab that may not offer it. Per-tab `,(0,n.jsx)(t.code,{children:`sortingChoices`}),` mean the
carried-over name can be absent from the new list, and the selector then has nothing to match: no
label, and the icon falls back to ascending, while the server is still sorting by the old name.`]})}),(0,n.jsxs)(r,{title:`Typing a new search from a tab loses the tab entirely`,children:[(0,n.jsxs)(t.p,{children:[`The search field navigates to `,(0,n.jsx)(t.code,{children:`/search`}),`, without a tab segment. The current filters are deliberately
carried over; the basket, the sort, the page and the URL's `,(0,n.jsx)(t.code,{children:`id`}),` are not.`]}),(0,n.jsxs)(t.p,{children:[`What the bar does then is worth being precise about, because it is not "fall back to the first tab":
the selected path is the child segment, then the store's tab — which the URL sync has just cleared —
and then the `,(0,n.jsxs)(t.strong,{children:[`literal string `,(0,n.jsx)(t.code,{children:`all`})]}),`. If no tab is named `,(0,n.jsx)(t.code,{children:`all`}),`, no tab is selected at all.`]}),(0,n.jsxs)(t.p,{children:[`The navigation does carry an empty `,(0,n.jsx)(t.code,{children:`?f=[]`}),`, but the store-to-URL effect re-navigates a tick later with
it removed, so the address bar does not keep it.`]})]}),(0,n.jsxs)(r,{title:`An empty Result categories region is announced`,children:[(0,n.jsxs)(t.p,{children:[`The zone is gated on the search being runnable and the tab search being active; the component that
fills it gates on a non-empty `,(0,n.jsx)(t.strong,{children:`router`}),` tab list. No column is tested anywhere on that path — that is
the sort selector's test only.`]}),(0,n.jsxs)(t.p,{children:[`So the landmark, the skip link and the F6 zone render around a bar that draws nothing in two cases:
`,(0,n.jsx)(t.code,{children:`isActive`}),` is true with an empty or absent `,(0,n.jsx)(t.code,{children:`tabs`}),` array, so route building never ran at all; or the
zone is reading the `,(0,n.jsx)(t.code,{children:`isActive`}),` of the query named by `,(0,n.jsx)(t.code,{children:`?n=`}),` while the routes were built from the first
query.`]}),(0,n.jsx)(t.p,{children:`Worth knowing because it is a repeat: the same failure was already paid for once with the filters zone,
which is why that one checks its content before announcing itself.`})]})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Query and results`,href:`/mint/search/query-and-results`,children:(0,n.jsx)(t.p,{children:`The gate a lost basket runs into, and how the search itself is issued.`})}),(0,n.jsx)(o,{title:`The URL as state`,href:`/mint/search/url-state`,children:(0,n.jsx)(t.p,{children:`The eight parameters the sync owns — a tab click writes three of them and wipes the rest.`})}),(0,n.jsx)(o,{title:`Filters and facets`,href:`/mint/search/filters-and-facets`,children:(0,n.jsx)(t.p,{children:`Where a per-tab facet set is really configured.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};