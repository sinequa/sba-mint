# Filters and facets (/mint/search/filters-and-facets)



A search rarely stays a plain text query. The user ticks "PDF only", opens a folder in a tree, picks
a date range — and each of those has to reach the server as a condition on the results. In Mint you
do not write those conditions: you declare which columns are offered, and the library turns clicks
into query filters.

<Callout title="Concept — aggregation">
  A Sinequa index stores documents as rows with typed **columns** (`docformat`, `treepath`, `modified`,
  `authors`, and whatever the administrator mapped from the source). An **aggregation** is the count of
  documents per distinct value of one column, computed by the server alongside the results — that is
  what fills a facet's list of choices. A filter always names a column, never a display label.
</Callout>

## Minimal example [#minimal-example]

Filters are configuration, not code: they live in the **customization JSON** of the application, in
the Sinequa administration, under the `filters` key. Nothing needs to be rebuilt to add one.

```json title="customization JSON"
{
  "filters": [
    { "name": "Treepath", "column": "treepath", "display": "Sources", "icon": "fa-folder-tree" },
    { "name": "Docformat", "column": "docformat", "display": "File type", "icon": "fa-file" },
    { "name": "Authors", "column": "authors", "display": "Authors", "searchable": true }
  ]
}
```

**Nothing is needed on the application side.** No provider, no token, no code: the search page
already renders whatever the configuration declares and the server returns. That is worth stating
plainly, because it is the part people look for and do not find.

What does have to be true lives on the server, and there are two conditions: the column must be
**indexed**, and the query web service must **return the matching aggregation**. Declaring a filter
never causes an aggregation to be computed.

<Callout type="warn" title="This file is a whitelist, not decoration">
  An aggregation is offered to the user **only if an entry here names it**. With no `filters` file, or an
  empty one, the list of declared filters is empty and every match test fails — so the filter bar renders
  **nothing at all**, however many aggregations the server returned.

  That is the single most common cause of an empty filter bar, and it looks nothing like a configuration
  problem: the request is fine, the response is full, and the interface is blank.
</Callout>

## How it works [#how-it-works]

A declared filter is a *request*, not a guarantee. Four conditions decide whether the user ever sees
it, and three of them are outside this repository.

```mermaid
flowchart TD
  A["filters entry in the customization JSON"] --> B{"column indexed on the server?"}
  B -->|"no"| Z["nothing renders"]
  B -->|"yes"| C{"query web service returns the aggregation?"}
  C -->|"no"| Z
  C -->|"yes"| D{"authorized for this user?"}
  D -->|"no"| Z
  D -->|"yes"| E{"position?"}
  E -->|"absent"| F["filter bar"]
  E -->|"left"| G["left drawer"]
  E -->|"both"| H["filter bar and left drawer"]
```

The authorization step is `appStore.getAuthorized()`, which takes what was declared and returns only
the aggregations the current user may see — so the same configuration renders differently for two
users, by design.

Where a filter lands is `position`. There is no `"bar"` value: **absence means the bar**, `"left"`
puts it in the drawer instead, and `"both"` puts it in each. The left drawer itself is Mint's own —
a floating, non-modal panel, collapsed by default, which closes again when the pointer leaves it. It
exists only if at least one authorized filter asks for it.

## Recipes [#recipes]

### Put a permanent Sources filter on the left [#put-a-permanent-sources-filter-on-the-left]

The common arrangement: file type and authors stay in the bar, while the source tree gets the room a
tree needs.

```json title="customization JSON"
{
  "filters": [
    { "name": "Treepath", "column": "treepath", "display": "Sources", "position": "left", "expandedLevel": 1 },
    { "name": "Docformat", "column": "docformat", "display": "File type" }
  ]
}
```

`expandedLevel` only means anything for a tree column: it is how many levels are open when the facet
first renders.

### Show a different set of facets per tab [#show-a-different-set-of-facets-per-tab]

This one exists, and it is a backend setting rather than a key of the customisation JSON — which is
where everyone looks for it first.

A tab is a value of the tab distribution declared on the query web service, `CCQuery.tabSearch&#x60;, and
each tab item carries an &#x2A;*`excludedAggregations`** field — with, above it,
`CCTabSearch.loadAggregationsForSelectedTab`. Since a facet only renders when its aggregation comes
back, excluding it per tab is the lever. Nothing to declare on this side.

<Callout type="warn" title="Server-side, and therefore unverified here">
  Those two fields have **no reader anywhere in the frontend** — searched across `@sinequa/atomic`,
  `@sinequa/atomic-angular` and this repository. That is consistent with them being server settings: the
  client sends one tab name and renders whatever aggregations come back. But it also means the exact
  behaviour is the query web service's, and this repository cannot demonstrate it.

  Confirm against Sinequa's server documentation before relying on it, and treat what follows as the
  shape rather than the guarantee.
</Callout>

If it has to be decided by the application rather than by the administration, `FiltersBarComponent`
takes `includeFilters` and `excludeFilters` inputs — a template change, and the choice can then
depend on anything the component knows.

### Turn a facet's search field off [#turn-a-facets-search-field-off]

Facets are searchable by default, which is right for a column with hundreds of values and noise on
one with five. `searchable: false` removes the field.

```json title="customization JSON"
{
  "filters": [{ "name": "Docformat", "column": "docformat", "display": "File type", "searchable": false }]
}
```

Two columns are non-searchable whatever you declare — `concepts` and `size` — because a search
field over them answers nothing useful. That list is the `NON_SEARCHABLE_COLUMNS` token, so an
application can change it.

### Give one value its own icon [#give-one-value-its-own-icon]

`items` maps a value of the column to an icon, leaving the others alone.

```json title="customization JSON"
{
  "filters": [
    {
      "name": "Docformat",
      "column": "docformat",
      "items": [
        { "value": "pdf", "icon": "fa-file-pdf" },
        { "value": "html", "icon": "fa-file-code" }
      ]
    }
  ]
}
```

Icons only. A `CFilterItem` is a `value` and an `icon`, so there is no per-value label to override
here — the labels come from the index.

## Options [#options]

Every key of one `filters` entry.

<TypeTable
  type="{
  name: {
    type: &#x22;string&#x22;,
    description:
      &#x22;The aggregation's name, as the query web service returns it. This is the join with the server: an entry naming an aggregation nobody returns is indistinguishable from one the user may not see.&#x22;
  },
  column: {
    type: &#x22;string&#x22;,
    description: &#x22;The indexed column the filter constrains. Never a display label.&#x22;
  },
  display: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Label shown to the user. Absent, the name is shown as-is. It is a translation key, so it can be localised like any other label.&#x22;
  },
  icon: {
    type: &#x22;string&#x22;,
    description: &#x22;A FontAwesome class, shown before the label.&#x22;
  },
  searchable: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description:
      &#x22;A search field inside the facet. On by default — set it to false to remove it. The columns listed in NON_SEARCHABLE_COLUMNS (concepts and size) are forced off whatever this says.&#x22;
  },
  expandedLevel: {
    type: &#x22;number&#x22;,
    description:
      &#x22;Tree columns only — it is applied under an isTree test, so it does nothing on a flat facet. Also ignored when 0, because the check is on truthiness: there is no way to ask for a fully collapsed tree through this key.&#x22;
  },
  position: {
    type: '&#x22;left&#x22; | &#x22;both&#x22;',
    description:
      &#x22;Where the filter renders. Absent means the filter bar; \&#x22;left\&#x22; the drawer instead; \&#x22;both\&#x22; each of them. There is no \&#x22;bar\&#x22; value.&#x22;
  },
  hidden: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description:
      &#x22;Keeps the filter out of the interface while leaving it declared — useful to apply it from a URL or a link without offering it as a control.&#x22;
  },
  homepage: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;Also surfaces the facet on the home page.&#x22;
  },
  items: {
    type: &#x22;CFilterItem[]&#x22;,
    description:
      &#x22;Per-value icons, matched on the value. A CFilterItem is a value and an icon and nothing else, so this cannot relabel a value.&#x22;
  }
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A filter is declared and absolutely nothing renders">
    The usual cause is not in this repository. A filter is only a request: the column must be indexed,
    the **query web service must return its aggregation**, and the user must be authorized for it.
    Declaring `filters` never makes the server compute an aggregation.

    Check in that order — server first, configuration second. Inspect the result of a search and look
    for the aggregation under the exact `name` you declared; a mismatch there is silent, since an entry
    naming an aggregation nobody returns is indistinguishable from one the user may not see.
  </Accordion>

  <Accordion title="Below 1024px the filter bar is gone, not just narrower">
    There is no compact filter bar on mobile. The mobile branch renders none at all: the zone holds the
    drawer toggle alone, and every filter reaches the user through the drawer.

    The consequence to design for: a filter left at its default `position` — bar only — is reachable on
    a desktop and **not reachable at all** on a phone. If it matters on mobile, it needs `"both"`.
  </Accordion>

  <Accordion title="Nothing at all renders under the search field — no filters, no results, no message">
    Not a filter problem: the whole page below the search field is gated on whether the parameters
    describe a search the server would actually run. Landing on `/search` with no text is that case
    whenever the query web service in play does not allow an empty search — a backend setting,
    `CCApp.queries[<query-name>].allowEmptySearch`, not anything in this repository.

    A toast says so, once per arrival. Before that gate existed, the page rendered in full around a
    result that never existed — down to a "no results found" message blaming a search nobody had run,
    which is the worse failure of the two.
  </Accordion>

  <Accordion title="I listed filters under `tabs` and every tab shows the same ones">
    `CJsonMint` declares `tabs.<name>.filters` as a `string[]`, so it reads like a way to give each tab
    its own set of facets. &#x2A;*Nothing consumes it.** Searched across `@sinequa/atomic`,
    `@sinequa/atomic-angular` — both bundles — and this repository: no code reads that array. Declaring
    it is silent, and every tab keeps showing the facets the query returned aggregations for.

    That is worth naming rather than leaving to be rediscovered, and it is more than a curiosity: the
    customisation JSON is *meant* to be fully typed, `CJsonMint` being the reference for its shape. So
    this is a gap between the type and the code rather than an undocumented corner — the shape promises
    a feature the code never grew. It is recorded as a defect to report upstream.

    The facet set per tab is configured on the server instead — `excludedAggregations` on the tab, as
    the recipe above describes.

    And do not mistake it for the neighbouring feature flag:
    `features.persistFiltersAcrossTabs` keeps the filters the *user* has selected when they switch
    tabs, instead of clearing them. That is about the selection, not about which facets are offered.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Typed filters, in code" href="/atomic/search/filters">
    What the library builds from those clicks: the `filter` helper, its operators, and the collapsing
    rules that surprise everyone once.
  </Card>

  <Card title="Where facet items come from" href="/atomic/search/aggregations">
    Aggregations themselves — paging through a long facet, and how tree facets expand.
  </Card>

  <Card title="Adding a filter, step by step" href="/mint/tutorial/filters">
    The tutorial's walkthrough, including the administration side.
  </Card>
</Cards>
