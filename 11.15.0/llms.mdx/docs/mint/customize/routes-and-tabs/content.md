# Routes and tabs (/mint/customize/routes-and-tabs)



<Callout type="warn" title="Read this before anything else on this page">
  The `routes` customisation JSON &#x2A;*only ever produces the tabs under `/search`**. It cannot create a page
  anywhere else, and it cannot create a route outside that subtree.

  Adding a page means editing the route table and rebuilding. See
  [Adding a page](/mint/customize/adding-a-page). The file's name is the trap.
</Callout>

## Where the tabs come from [#where-the-tabs-come-from]

Tabs exist because the **query web service** declares a tab search. The JSON does not create them; it
renames, reorders and decorates them.

```mermaid
flowchart TD
  A["first query web service: tabSearch, active, with tabs"] --> B{"createRoutes runs?"}
  B -->|"no"| C["the static route table stands, no tabs at all"]
  B -->|"yes"| D["one child of /search per tab"]
  E["the routes JSON, optional"] --> D
  D --> F["navbar-tabs reads the router config"]
```

Two things about that trigger are worth stating plainly. It looks at the **first** query web service —
the one at index zero of the server's response, not a configurable name. And if that query has no active
tab search, route building never runs, so `/search` has **no tabs at all**, whatever the JSON says.

## What the JSON can do [#what-the-json-can-do]

```json title="routes customisation JSON"
[
  { "path": "all", "wsQueryTab": "all", "display": "Everything", "icon": "fa-globe" },
  { "path": "docs", "wsQueryTab": "documents", "display": "Documents[fr]Documents[de]Dokumente" },
  { "path": "people", "wsName": "people-query", "display": "column.people", "icon": "fa-users" }
]
```

Every entry needs **either** a `wsQueryTab` **or** a `wsName`. Omitting both is rejected outright — see
the pitfalls — so the first entry above states `wsQueryTab` even though it repeats the path.

<TypeTable
  type="{
  path: {
    type: &#x22;string&#x22;,
    description: &#x22;The URL segment, /search/<path>. Also the key that matches an entry of ROUTE_COMPONENTS.&#x22;
  },
  wsQueryTab: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Which tab of the query this entry is. NOT defaulted here — an entry with neither this nor wsName is rejected. The fallback to the path exists further downstream, where the tab bar builds its ?t= from the router config.&#x22;
  },
  wsName: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Point this tab at a different query web service. Carrying it also changes how the entry is validated and ordered — see the pitfalls.&#x22;
  },
  display: {
    type: &#x22;string&#x22;,
    description:
      &#x22;The label. Passed through syslang and then Transloco, so it may be an inline multilingual string or a translation key.&#x22;
  },
  icon: {
    type: &#x22;string&#x22;,
    description: &#x22;A FontAwesome class. Without a routes JSON, tabs have no icons at all.&#x22;
  }
}"
/>

## Labels: two formats in one field [#labels-two-formats-in-one-field]

`display` goes through `syslang` first, then Transloco. So the same field accepts either of:

* an **inline multilingual string**, `"all[fr]tous[de]alle"` — the Sinequa format, and the only way to
  translate a label without touching the i18n files;
* a **translation key**, `"column.modified"`, resolved in the active scope.

A string that is neither passes through unchanged and is rendered as-is.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="/search has no category tabs at all, though the search returns results">
    The first query web service's tab search is inactive or has no tabs, so route building never ran. Nothing
    in the JSON can compensate — this is a query web service setting.
  </Accordion>

  <Accordion title="A side file named `Routes` is ignored while `Filters` works">
    The `routes` lookup compares the name **case-sensitively**; the other five lower-case it first. A side
    file named `Routes` or `ROUTES` is therefore not found, and resolution falls through to the `routes` key
    of the application's own blob — so the effect is silence, not an error.
  </Accordion>

  <Accordion title="An entry is rejected with an `Invalid route provided` in the console">
    An entry **without** a `wsName` that either omits `wsQueryTab` altogether or names a tab the first query
    does not have. Entries that *do* carry a `wsName` are not validated at all — one naming a nonexistent tab
    is kept silently and produces a tab that renders nothing.
  </Accordion>

  <Accordion title="A tab left out of the JSON comes back at the end of the bar">
    It comes back — the JSON cannot hide a configured tab — but not in its configured position. Re-added tabs
    are given the first query's name, and everything carrying a `wsName` is appended **after** the entries
    that do not. They also get an empty icon.
  </Accordion>

  <Accordion title="A tab renders the default page instead of the component you wrote">
    The `path` of the `ROUTE_COMPONENTS` entry has to equal the tab's `path` exactly, otherwise it falls back
    to the default.

    And `ROUTE_COMPONENTS` is not optional at all: an empty list makes route building throw. The bootstrap
    catches that and lands on `/error?message=No components registered`, so at least it tells you.
  </Accordion>

  <Accordion title="The tab shows the raw key `column.modified`">
    The key does not exist in the active Transloco scope. `syslang` let it through untouched, because it is
    not in the multilingual format — so what you see is the key itself.
  </Accordion>

  <Accordion title="An entry repoints a tab and the original is still there">
    Children are deduplicated only against the static children that already existed. An entry that repoints a
    tab with `wsName` while keeping the same `path` coexists with the re-added original.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Tabs and sorting" href="/mint/search/tabs-and-sorting">
    What a tab click costs, the overflow menu, and the flag that decides whether filters survive it.
  </Card>

  <Card title="Adding a page" href="/mint/customize/adding-a-page">
    What this JSON cannot do.
  </Card>

  <Card title="Routing" href="/mint/core/routing">
    How the two route tables relate, and what survives the rewrite.
  </Card>
</Cards>
