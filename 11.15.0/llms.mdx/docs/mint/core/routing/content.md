# Routing (/mint/core/routing)



`src/app/routes.ts` is not the route table the application runs. At startup the library **rewrites
it** — and specifically, it rewrites the children of `/search`.

## The two tables [#the-two-tables]

```mermaid
flowchart TD
  A["routes.ts, the static table"] --> B{"first query: tabSearch active with tabs?"}
  B -->|"no"| C["routes.ts IS the final table"]
  B -->|"yes"| D["createRoutes mutates the search entry"]
  D --> E["router.resetConfig"]
  E --> F["search moves to index 0"]
```

The rewrite is **conditional**: the default query — which is the query at index 0, not a configurable
name — must have an active tab search with at least one tab. Otherwise nothing happens and the static
table stands.

What survives the rewrite and what does not is worth knowing precisely. The `search` entry is **mutated
in place**, so its guard and its `data.display` survive; its component and children are replaced. Its
own `**` child is kept as written and re-appended last. And `search` moves to index 0 — which is why the
site map explicitly reorders before rendering.

<Callout type="warn" title="No admin JSON can create a page">
  `createRoutes` only ever builds children of `/search`. The `routes` customisation JSON renames,
  repoints and iconifies **tabs**; it cannot add a page anywhere else.

  Adding a page means editing `routes.ts` and rebuilding. See
  [Adding a page](/mint/customize/adding-a-page).
</Callout>

## Hash routing [#hash-routing]

The router runs with `withHashLocation()`, so a real URL is `https://host/#/search?q=report`. There is no
`<base href>` in `index.html`, consistently.

The consequence bites whenever a link is built outside Angular: **everything before the `#` never reaches
the router**. It is also why the per-zone skip links are `<button>` elements rather than
`<a href="#id">` — a fragment there would be read as a navigation. (The shell's own skip-to-content link
is an anchor, with a click handler that moves focus.)

## Query parameters without a subscription [#query-parameters-without-a-subscription]

`withComponentInputBinding()` maps a query parameter onto a component input of the same name. No
`ActivatedRoute` read, no subscription: `?q=` simply becomes the value of an input called `q`.

Two components use it — the auth page and the search page. The full round trip,
including the effect that writes the store back to the URL, is on
[The URL as state](/mint/search/url-state).

<Callout type="warn" title="`resolve` and `input()` never meet">
  `resolve: { queryName: queryNameResolver }` does **not** feed an input — no component declares an input
  by that name. It is read from the route snapshot instead.

  And the resolver ignores the route entirely: it returns the default query's name, whatever route it is
  attached to. So a static `data.queryName` on a route that also has that resolver would be silently
  overwritten, because Angular merges resolved values over static data.
</Callout>

## The reuse strategy [#the-reuse-strategy]

`CustomReuseStrategy` keeps a component alive across navigations when its route declares
`data.reuse` — which **no route does any more**: only `/assistant` did, and that route is gone with the
assistant (retired by default — see [Reintegrate the assistant](/mint/integration/reintegrate-assistant)).
On re-attach it calls `onRouteAttached()` on the component, if it implements it.

`reuse` is a Mint convention: the key appears nowhere in the library.

## Route `data`, and what reads it [#route-data-and-what-reads-it]

| Key          | Written where                                                    | Read by                                                                 |
| ------------ | ---------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `display`    | `routes.ts`, and the library for generated tabs                  | the **site map** — the key's presence is the opt-in — and the tab label |
| `queryName`  | a resolver, on two routes (the home page, `/`, and `/search/**`) | the filters, the query store, the tab links                             |
| `wsQueryTab` | **only** the `routes` JSON                                       | the tab count lookup                                                    |
| `icon`       | **only** the `routes` JSON                                       | the tab icon and its minimum width                                      |
| `reuse`      | no route sets it by default                                      | `CustomReuseStrategy`                                                   |

So on a hand-written route, only `display` and `reuse` do anything. `wsQueryTab` and `icon` are declared
in the type and inert there — they exist for the routes the library synthesises.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A new route redirects straight to the home page">
    It was added **after** the catch-all `{ path: "**", … }` at the end of the table, which sends any unknown URL — the former `#/home` included — back to the root (`#/`).
    Route order is match order.
  </Accordion>

  <Accordion title="A parameter before the `#` breaks the library's URL parser">
    A real defect, verified by running it. The library's query-parameter parser splits the **whole URL** on
    the first `?`, without accounting for the hash:

    | URL                                           | what it parses             |
    | --------------------------------------------- | -------------------------- |
    | `https://host/#/search/all?q=hello&p=2`       | `{ q: "hello", p: "2" }`   |
    | `https://host/?utm=x#/search/all?q=hello&p=2` | `{ utm: "x#/search/all" }` |

    **The search page survives it**, and it is worth knowing why rather than assuming the worst. The page
    does not read the URL through that parser: it reads it through Angular's input binding, which handles
    the hash correctly. And the one place that does use the parser spreads the store's own values — text,
    tab, filters, sort, basket — **over** the parsed ones.

    So only `path` and `page` come from the parse, and the search page overwrites `page` from its own paging
    state. The exposure is elsewhere: any future consumer that trusts that parser on a full URL.
  </Accordion>

  <Accordion title="`/chat/anything` renders an empty chat instead of redirecting">
    The chat route declares `:id` before its `** → new` redirect, and `:id` matches any single segment. So
    the redirect is unreachable for a one-segment URL: the id page validates the id, fails, and renders as a
    new chat.
  </Accordion>

  <Accordion title="A page renders with no sidebar and no skip links">
    Its path starts with `login`, `logout`, `auth` or `error`. The shell tests for those and renders
    chromeless. Adding a fifth chromeless route means editing that test.
  </Accordion>

  <Accordion title="The reuse cache is keyed on the path alone and never purged">
    No symptom today — there is exactly one route using it. The day two branches share a path segment, you
    get the other branch's instance.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="The URL as state" href="/mint/search/url-state">
    The full round trip between the URL and the store.
  </Card>

  <Card title="Tabs and sorting" href="/mint/search/tabs-and-sorting">
    What the rewritten children of `/search` become in the interface.
  </Card>

  <Card title="Adding a page" href="/mint/customize/adding-a-page">
    The checklist, and the six other files a page usually touches.
  </Card>
</Cards>
