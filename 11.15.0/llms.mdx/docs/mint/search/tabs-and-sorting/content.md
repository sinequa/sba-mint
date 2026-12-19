# Tabs and sorting (/mint/search/tabs-and-sorting)



Tabs look like a client feature and are almost entirely a server one: the application sends a single
tab name and renders what comes back. Sorting is the same — one name on the wire. What Mint decides is
narrower than it appears, and knowing which side owns what saves most of the debugging.

<Callout title="Concept — tab distribution">
  A **tab search** is a distribution the server evaluates alongside the results: it groups them by the
  values of one column and returns a count per group. Selecting a tab sends its name back, and the
  server filters by the values behind it. So a tab is a scope, computed by the query web service —
  declared in `CCQuery.tabSearch`, never in the customisation JSON.
</Callout>

## How the tab bar is built [#how-the-tab-bar-is-built]

Not from the configuration at render time. From the **router**.

```mermaid
flowchart TD
  A["CCQuery.tabSearch.tabs, first query only"] --> B["createRoutes, at initialisation"]
  C["routes customisation JSON, optional"] --> B
  B --> D["children of /search in the router config"]
  D --> E["navbar-tabs lists router.config"]
  F["the per-tab count, echoed in the result"] --> E
```

`createRoutes()` turns the tabs of the **first** query web service into children of `/search`, and
`<navbar-tabs>` then lists the router's own configuration — which is why a tab is a real route,
`/search/<path>`, rather than a parameter. Both sides agree on "first": the gate that decides whether
to build routes at all asks for the default query, and the default query is the one at index 0.

It runs at bootstrap, and **not only** at bootstrap: signing in with credentials, changing a password
and overriding the user each re-run initialisation, so the tab bar is rebuilt then too.

### What the `routes` JSON can and cannot do [#what-the-routes-json-can-and-cannot-do]

The optional `routes` customisation JSON sits in the middle of that. It can rename a tab, point it at
another query web service, and give it an icon. It **cannot hide one**: any configured tab the JSON
omits is added back.

Two details in that machinery are easy to get wrong, and both hinge on whether an entry carries a
`wsName`:

* **Order.** Entries *without* a `wsName` are sorted into the query's order. Everything with one —
  including every re-added tab, which is given the first query's name — is appended after them. So a
  tab you leave out of the JSON does not come back in its configured position: &#x2A;*it comes back at the
  end of the bar.**
* **Validation.** Only entries without a `wsName` are checked against the query's tabs. An entry that
  carries a `wsName` and names a tab that does not exist is kept, silently.

There is also a duplicate-path risk: children are deduplicated only against the static children that
already exist. An entry that repoints a tab with `wsName` while keeping the same `path` therefore
coexists with the re-added original.

One consequence worth knowing before you go looking for the setting: &#x2A;*without a `routes` JSON, tabs
have no icons.** The fallback builds only a query name and a label. Re-added tabs get an empty icon
too, even when the JSON is present.

### Labels, counts, and the overflow menu [#labels-counts-and-the-overflow-menu]

Labels pass through `syslang` and then Transloco, so a `display` may be either a multilingual string
from the server or an i18n key — there is a `navbar-tabs` translation scope for the latter.

The count badge renders only above zero, and `showCount` (on by default) turns both the badge and the
disabling described in the pitfalls off entirely.

Tabs that do not fit collapse into a `…` menu which is itself a tab. Its entries carry the same query
parameters and the same handling as the bar, and a disabled tab stays disabled inside it. Mint passes
`noTruncate`, so labels are never shortened — the bar overflows into that menu instead.

## What a tab click actually does [#what-a-tab-click-actually-does]

A `router.navigate` to the tab's path — so the page component is destroyed and rebuilt, the
aggregations store is cleared, and the search runs again from scratch. That is literal: the query
client is configured with `gcTime: 0`, so nothing is served from cache. Nothing is preserved by being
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

The flag selects both the `queryParamsHandling` and the parameters object handed to the navigation.
Behaviourally the second half is inert — the values the replace branch clears are already absent under
`replace` — but it is not a single switch. It is also not a broader preference: `<navbar-tabs>` is its
only reader. It is reachable from Mint's own feature-flags dialog, which is admin-gated and bound to
`Ctrl+Shift+F`, and where it applies in memory only and is never persisted to the server.

<Callout title="What a tab click does *not* drop">
  The open preview. Only the `?id=` parameter goes; the panel itself is driven by a root selection store
  that nothing clears on a tab switch. So the preview stays open, on the same document, with the flag
  either way — see the pitfalls for why that matters.
</Callout>

## Sorting [#sorting]

The sort selector appears in the options bar, and only once there are results.

**Only the name travels.** The server does the sorting from the name alone; nothing ever sets an
`orderBy` on the query. The selected choice's `orderByClause` is used for three things client-side:

1. the ascending/descending icon,
2. the audit record,
3. and — the one that surprises people — **filtering the option list itself**. Any choice whose
   `orderByClause` mentions `globalrelevance` is removed when the result reports no relevance. So a
   relevance sort can simply disappear from the selector.

**Per-tab sort options are genuinely honoured.** The selector prefers the current tab's own
`sortingChoices` and falls back to the query's when the tab declares none. Two details in that lookup:
it matches the tab by *name* against what the result echoed back, and it is guarded by the library's
strict tab-search test — which needs a column and a non-empty tab list, not just `isActive`. This is
the only place in the whole frontend that reads `tabSearch.column`.

`sortingChoices` can also arrive as an empty **string** rather than an array. The code guards for it
and yields zero options.

**There is no client-side default.** Nothing sends a sort until the user picks one; the applied default
is the server's, and the UI learns which option is selected only from the value echoed in the result.
`isDefaultWithRelevance` and `isDefaultNoRelevance` exist in the type and have no reader anywhere.

<Callout type="warn" title="Two things this repository cannot settle">
  Whether the server echoes the applied sort back when the request carried none. The code depends on it
  — that is how the selector labels itself — but there is no backend here to confirm it. If it comes back
  empty, the trigger renders without a label.

  And whether the result's `tab` is a tab *name* or a tab *value*. Every reader in the library treats it
  as a name; atomic's own documentation renders tabs by matching on `value`. Both cannot be right, and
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

`CCTabSearch` is the same story: `isActive` and `tabs` are read, `column` only for truthiness and only
by the sort selector, and `loadAggregationsForSelectedTab`, `totalIsSumOfTabTotals`, `columnIsTree`,
`valueLevels`, `postGroupBy` and `mergeGroups` have no frontend reader at all — searched across
`@sinequa/atomic`, `@sinequa/atomic-angular`, `@sinequa/galactik` and this repository.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A tab is greyed out and cannot be clicked">
    A tab whose distribution count is `0` is disabled, so the user cannot navigate into it to see for
    themselves that it holds nothing.

    The confusing part is that it is not consistent. Counts only arrive when the result came from the same
    query web service the tab points at — so a tab aimed at a *different* query gets no count at all,
    never `0`, and stays perfectly clickable.
  </Accordion>

  <Accordion title="Switching tabs emptied the page and raised an empty-search toast">
    With the flag off, a tab click keeps only the query name, the text and the tab. The **basket** goes
    with the rest — and a basket is one of the things that make a text-less search legitimate.

    So a `?b=<collection>` search with no text becomes a search with nothing at all. Whether that is
    refused depends on the query web service: the gate accepts text, a basket, filters, *or* the service's
    own "allow empty search" setting. With that setting off, the page renders nothing and says so. See
    [Query and results](/mint/search/query-and-results) for that gate.
  </Accordion>

  <Accordion title="The preview stays open on a document the new tab does not contain">
    Not a flag pitfall — it happens either way, which is what makes it confusing. A tab click drops the
    `?id=` from the URL but not the selection itself: the panel is driven by a root store that nothing
    clears on a tab switch.

    So the preview keeps showing the previous document while the result list beside it no longer contains
    it. And because `?id=` is gone, reloading the page does *not* reproduce the state you are looking at.
  </Accordion>

  <Accordion title="With the flag on, a shared link lands on an empty page">
    Merging keeps the page number, and nothing resets it. Mint's own result list is infinite-scrolled and
    never writes `p`, so this only bites on a URL that arrived with one — a link shared from a resumed
    page. Follow it, switch to a tab with fewer pages, and the answer is an empty page for a tab that is
    not empty.
  </Accordion>

  <Accordion title="With the flag on, the sort button loses its label">
    The sort also survives the switch — into a tab that may not offer it. Per-tab `sortingChoices` mean the
    carried-over name can be absent from the new list, and the selector then has nothing to match: no
    label, and the icon falls back to ascending, while the server is still sorting by the old name.
  </Accordion>

  <Accordion title="Typing a new search from a tab loses the tab entirely">
    The search field navigates to `/search`, without a tab segment. The current filters are deliberately
    carried over; the basket, the sort, the page and the URL's `id` are not.

    What the bar does then is worth being precise about, because it is not "fall back to the first tab":
    the selected path is the child segment, then the store's tab — which the URL sync has just cleared —
    and then the &#x2A;*literal string `all`**. If no tab is named `all`, no tab is selected at all.

    The navigation does carry an empty `?f=[]`, but the store-to-URL effect re-navigates a tick later with
    it removed, so the address bar does not keep it.
  </Accordion>

  <Accordion title="An empty Result categories region is announced">
    The zone is gated on the search being runnable and the tab search being active; the component that
    fills it gates on a non-empty **router** tab list. No column is tested anywhere on that path — that is
    the sort selector's test only.

    So the landmark, the skip link and the F6 zone render around a bar that draws nothing in two cases:
    `isActive` is true with an empty or absent `tabs` array, so route building never ran at all; or the
    zone is reading the `isActive` of the query named by `?n=` while the routes were built from the first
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
