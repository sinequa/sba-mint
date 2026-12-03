# The home page (/mint/user-data/home-and-widgets)



The home page is the root route of the application (`#/`; the former `#/home` falls back on it). It is short, and knowing exactly what is on it saves looking for things that are not.

## What is actually on it [#what-is-actually-on-it]

In DOM order: a screen-reader-only heading; the greeting; a search landmark holding the
search field; a **filters section**, which always exists; and the preview sheet.

That is all. There is no carousel, no "recent documents" and **no widget tabs**: the four lists the page
used to show are gone from it (see [Where the four lists went](#where-the-four-lists-went)).

The page is a grid of three rows: the search field is the middle one, so it sits at the very middle of the page, the
greeting is at the bottom of the row above it and the filters hang from the top of the row under it. The field stays put
when its popup opens (the filters become invisible and the popup takes their place), whatever the height of the window;
a window too short for all three scrolls.

## New search [#new-search]

The "New search" entry of the sidebar (Alt+N) starts over: it goes to the home page and empties the search text, the
filters and the page, tab and sort that went with them. It does so once the home page is shown, so that the results page does
not send an empty query while it is still on screen. Already on the home page, it empties the filters that were picked
from the pills.

<TypeTable
  type="{
  &#x22;The greeting&#x22;: {
    type: &#x22;<welcome-message>&#x22;,
    description:
      &#x22;The library's greeting, \&#x22;Hi, <name>.\&#x22;, where the name is the full name of the user profile, then of the principal, then the user id without its domain prefix. The name is painted with a gradient that slides while the page is open (not under reduced motion, and a plain colour in forced-colors mode). It rises into place from below the search field when the page opens (not under reduced motion). Nothing is shown until the name is known, and a user with no name at all reads \&#x22;Welcome.\&#x22;.&#x22;
  },
  &#x22;The search field&#x22;: {
    type: &#x22;<search-box size=\&#x22;hero\&#x22; popup=\&#x22;inline\&#x22;>&#x22;,
    description:
      &#x22;The library's search box. Its popup is flat, under the field, with two tabs: Suggestions and Saved. The company logo is no longer drawn on this page.&#x22;
  },
  &#x22;The filters section&#x22;: {
    type: &#x22;pill filters, then Quick Filters&#x22;,
    description:
      &#x22;A centred row of pill filters, led by the Quick Filters pill. While the search popup is open the section is made invisible rather than removed: the popup takes its place under the field, and the field does not move.&#x22;
  }
}"
/>

The whole block is centred in the height of the page, because `<main>` is a column that fills it. Two page
zones exist for `F6`: the query and the filters.

<Callout title="The home page issues a search you never asked for">
  After first render it runs a first-page query with no text, for one purpose: to populate the
  aggregations store so the facets have something to show. Without it there are no facet pills on the home
  page at all.
</Callout>

## Where the four lists went [#where-the-four-lists-went]

The sidebar no longer has a widgets group, the home page no longer has tabs, and the `/widgets/*` pages have
been **deleted**, with their routes. Each list kept the places below, and nothing else.

<TypeTable
  type="{
  &#x22;Recent searches&#x22;: {
    type: &#x22;the History panel&#x22;,
    description: &#x22;The History entry of the sidebar (Alt+S) opens a panel beside it. See Saved and recent searches.&#x22;
  },
  &#x22;Saved searches&#x22;: {
    type: &#x22;the Saved tab of the search field&#x22;,
    description: &#x22;Opening the field shows Suggestions and Saved. The star that saves the current search is in the field itself.&#x22;
  },
  &#x22;Bookmarks&#x22;: {
    type: &#x22;suggestions, and the card star&#x22;,
    description:
      &#x22;They appear as the Bookmarks category of the Suggestions tab. They are created by the star of a result card. There is no screen that lists, opens or deletes them any more.&#x22;
  },
  &#x22;Collections&#x22;: {
    type: &#x22;the card menu, and ?b=<name>&#x22;,
    description:
      &#x22;Adding a document to a collection, or creating one, is done from the menu of a result card. A collection is opened by a search link carrying ?b=<name>. There is no screen to rename, reorder or delete one any more.&#x22;
  },
  &#x22;Alerts&#x22;: {
    type: &#x22;nothing&#x22;,
    description:
      &#x22;The alerts list had no route: it was a popover of the sidebar's widgets group. It is not reachable from the interface at the moment.&#x22;
  }
}"
/>

<Callout type="warn" title="Bookmarks and collections can be created and no longer managed">
  The pages that renamed, reordered and deleted them went with the widgets. The data is still in the user
  settings and still works (the star, the card menu, `?b=`), but with the current screens a user cannot remove a
  bookmark or a collection. That is expected for now: bookmarks and collections are to be reworked as part of
  **Workspaces**, whose sidebar entry is disabled ("Coming soon") until its component exists. Favourites are another case: they
  are managed in the History panel, where the star of an entry adds or removes one.
</Callout>

## Putting a facet on the home page [#putting-a-facet-on-the-home-page]

One flag, per filter, in the `filters` customisation JSON:

```json title="filters customisation JSON"
{
  "filters": [{ "name": "Treepath", "column": "treepath", "display": "Sources", "homepage": true }]
}
```

It is an **opt-in per facet**, not a global switch. The bar of the home page shows only the filters carrying
it. With none flagged the bar shows no filter pill — but the section still exists, because the Quick Filters
pill leads it whether or not there is anything to filter on. That is a change: the section used to be left
out when no facet was flagged.

<Callout type="warn" title="`features.filters.homepage` does nothing">
  There is a feature flag by that name, it appears in the flags dialog labelled "Filters on homepage", and
  **nothing reads it**. The home page hardcodes the attribute; the per-facet `homepage` key above is the
  real control.
</Callout>

## What an integrator can change [#what-an-integrator-can-change]

|                                             | Without a rebuild                                                                       |
| ------------------------------------------- | --------------------------------------------------------------------------------------- |
| Which facets appear on the home page        | **yes** — `homepage: true` per filter                                                   |
| Autocomplete suggestion counts per category | **yes** — the `autocomplete` key                                                        |
| The logo and its alt text                   | **yes**, in the sidebar; the home page no longer shows it                               |
| The size and colours of the greeting        | no — the `--home-greeting-size`, `--home-greeting-from` and `--home-greeting-to` tokens |
| Which lists exist, and where                | no — hardcoded                                                                          |

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The home page has no facets while /search has ten">
    No entry in the `filters` JSON carries `homepage: true`. And note the flag above is not it. The page is not
    broken: the Quick Filters pill is there, alone.
  </Accordion>

  <Accordion title="Filters chosen on /search are still active on the home page, with no way to clear them there">
    The filter state survives navigating back from `/search`, so the pills of the home page show it. The bar is
    rendered without its clear-all and clear-basket buttons — the page asks the library to hide them — so the
    way out is to apply a quick filter, which **replaces** the active filters, or to clear them on `/search`.
  </Accordion>

  <Accordion title="The facet order never matches the current tab's query">
    The authorised-filters lookup sorts by the query name it reads from route data — but it reads it from a
    store provided at the **root**, so the route is the root route, whose data is empty. The query name
    therefore always falls back to the first query.

    Mechanism confirmed; the visible consequence was not run.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Bookmarks and collections" href="/mint/user-data/bookmarks-and-collections">
    Two of the four lists, now without a screen of their own.
  </Card>

  <Card title="Saved and recent searches" href="/mint/user-data/saved-and-recent-searches">
    The History panel, the Saved tab, favorites and the quick filters.
  </Card>

  <Card title="Filters and facets" href="/mint/search/filters-and-facets">
    The `filters` JSON in full, including the whitelist rule.
  </Card>

  <Card title="Where user data lives" href="/mint/user-data/storage">
    What all of them read from.
  </Card>
</Cards>
