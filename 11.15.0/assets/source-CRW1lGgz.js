import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Routing`,description:`Why the route table you read is not the route table that runs, what hash routing costs, how query parameters reach components without a subscription, and the reuse strategy.`,icon:`Signpost`},i=`

\`src/app/routes.ts\` is not the route table the application runs. At startup the library **rewrites
it** — and specifically, it rewrites the children of \`/search\`.

## The two tables [#the-two-tables]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 495.4359999999999 717.473&#x22; width=&#x22;495.4359999999999&#x22; height=&#x22;717.473&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;226.97,44.900000000000006 226.97,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;178.55783333333335,334.9608333333333 178.55783333333335,419.37299999999993 100.11099999999999,419.37299999999993 100.11099999999999,499.673&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;275.38216666666665,334.9608333333333 275.38216666666665,419.37299999999993 353.82899999999995,419.37299999999993 353.82899999999995,499.673&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D&#x22; data-to=&#x22;E&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;353.82899999999995,536.573 353.82899999999995,584.573&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;E&#x22; data-to=&#x22;F&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;353.82899999999995,621.473 353.82899999999995,669.473&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;85.11099999999999&#x22; y=&#x22;426.37299999999993&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;99.87599999999999&#x22; y=&#x22;441.5229999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;B&#x22; data-to=&#x22;D&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;335.82899999999995&#x22; y=&#x22;426.37299999999993&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;353.56399999999996&#x22; y=&#x22;441.5229999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;routes.ts, the static table&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;136.7115&#x22; y=&#x22;8&#x22; width=&#x22;180.517&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;226.97&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>routes.ts, the static table</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;first query: tabSearch active with tabs?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;226.97,92.9 372.2065,238.13649999999998 226.97,383.37299999999993 81.73350000000002,238.13649999999998&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;226.97&#x22; y=&#x22;238.13649999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>first query: tabSearch active with tabs?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;routes.ts IS the final table&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;499.673&#x22; width=&#x22;184.22199999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;100.11099999999999&#x22; y=&#x22;518.123&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>routes.ts IS the final table</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;createRoutes mutates the search entry&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;220.22199999999998&#x22; y=&#x22;499.673&#x22; width=&#x22;267.214&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;353.82899999999995&#x22; y=&#x22;518.123&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>createRoutes mutates the search entry</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;router.resetConfig&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;278.761&#x22; y=&#x22;584.573&#x22; width=&#x22;150.13599999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;353.829&#x22; y=&#x22;603.023&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>router.resetConfig</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;F&#x22; data-label=&#x22;search moves to index 0&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;262.459&#x22; y=&#x22;669.473&#x22; width=&#x22;182.74&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;353.829&#x22; y=&#x22;687.923&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>search moves to index 0</text>
</g>
</svg>"
  chart="flowchart TD
  A[&#x22;routes.ts, the static table&#x22;] --> B{&#x22;first query: tabSearch active with tabs?&#x22;}
  B -->|&#x22;no&#x22;| C[&#x22;routes.ts IS the final table&#x22;]
  B -->|&#x22;yes&#x22;| D[&#x22;createRoutes mutates the search entry&#x22;]
  D --> E[&#x22;router.resetConfig&#x22;]
  E --> F[&#x22;search moves to index 0&#x22;]"
/>

The rewrite is **conditional**: the default query — which is the query at index 0, not a configurable
name — must have an active tab search with at least one tab. Otherwise nothing happens and the static
table stands.

What survives the rewrite and what does not is worth knowing precisely. The \`search\` entry is **mutated
in place**, so its guard and its \`data.display\` survive; its component and children are replaced. Its
own \`**\` child is kept as written and re-appended last. And \`search\` moves to index 0 — which is why the
site map explicitly reorders before rendering.

<Callout type="warn" title="No admin JSON can create a page">
  \`createRoutes\` only ever builds children of \`/search\`. The \`routes\` customisation JSON renames,
  repoints and iconifies **tabs**; it cannot add a page anywhere else.

  Adding a page means editing \`routes.ts\` and rebuilding. See
  [Adding a page](/mint/customize/adding-a-page).
</Callout>

## Hash routing [#hash-routing]

The router runs with \`withHashLocation()\`, so a real URL is \`https://host/#/search?q=report\`. There is no
\`<base href>\` in \`index.html\`, consistently.

The consequence bites whenever a link is built outside Angular: **everything before the \`#\` never reaches
the router**. It is also why the per-zone skip links are \`<button>\` elements rather than
\`<a href="#id">\` — a fragment there would be read as a navigation. (The shell's own skip-to-content link
is an anchor, with a click handler that moves focus.)

## Query parameters without a subscription [#query-parameters-without-a-subscription]

\`withComponentInputBinding()\` maps a query parameter onto a component input of the same name. No
\`ActivatedRoute\` read, no subscription: \`?q=\` simply becomes the value of an input called \`q\`.

Two components use it — the auth page and the search page. The full round trip,
including the effect that writes the store back to the URL, is on
[The URL as state](/mint/search/url-state).

<Callout type="warn" title="\`resolve\` and \`input()\` never meet">
  \`resolve: { queryName: queryNameResolver }\` does **not** feed an input — no component declares an input
  by that name. It is read from the route snapshot instead.

  And the resolver ignores the route entirely: it returns the default query's name, whatever route it is
  attached to. So a static \`data.queryName\` on a route that also has that resolver would be silently
  overwritten, because Angular merges resolved values over static data.
</Callout>

## The reuse strategy [#the-reuse-strategy]

\`CustomReuseStrategy\` keeps a component alive across navigations when its route declares
\`data.reuse\` — which **no route does any more**: only \`/assistant\` did, and that route is gone with the
assistant (retired by default — see [Reintegrate the assistant](/mint/integration/reintegrate-assistant)).
On re-attach it calls \`onRouteAttached()\` on the component, if it implements it.

\`reuse\` is a Mint convention: the key appears nowhere in the library.

## Route \`data\`, and what reads it [#route-data-and-what-reads-it]

| Key          | Written where                                                    | Read by                                                                 |
| ------------ | ---------------------------------------------------------------- | ----------------------------------------------------------------------- |
| \`display\`    | \`routes.ts\`, and the library for generated tabs                  | the **site map** — the key's presence is the opt-in — and the tab label |
| \`queryName\`  | a resolver, on two routes (the home page, \`/\`, and \`/search/**\`) | the filters, the query store, the tab links                             |
| \`wsQueryTab\` | **only** the \`routes\` JSON                                       | the tab count lookup                                                    |
| \`icon\`       | **only** the \`routes\` JSON                                       | the tab icon and its minimum width                                      |
| \`reuse\`      | no route sets it by default                                      | \`CustomReuseStrategy\`                                                   |

So on a hand-written route, only \`display\` and \`reuse\` do anything. \`wsQueryTab\` and \`icon\` are declared
in the type and inert there — they exist for the routes the library synthesises.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A new route redirects straight to the home page">
    It was added **after** the catch-all \`{ path: "**", … }\` at the end of the table, which sends any unknown URL — the former \`#/home\` included — back to the root (\`#/\`).
    Route order is match order.
  </Accordion>

  <Accordion title="A parameter before the \`#\` breaks the library's URL parser">
    A real defect, verified by running it. The library's query-parameter parser splits the **whole URL** on
    the first \`?\`, without accounting for the hash:

    | URL                                           | what it parses             |
    | --------------------------------------------- | -------------------------- |
    | \`https://host/#/search/all?q=hello&p=2\`       | \`{ q: "hello", p: "2" }\`   |
    | \`https://host/?utm=x#/search/all?q=hello&p=2\` | \`{ utm: "x#/search/all" }\` |

    **The search page survives it**, and it is worth knowing why rather than assuming the worst. The page
    does not read the URL through that parser: it reads it through Angular's input binding, which handles
    the hash correctly. And the one place that does use the parser spreads the store's own values — text,
    tab, filters, sort, basket — **over** the parsed ones.

    So only \`path\` and \`page\` come from the parse, and the search page overwrites \`page\` from its own paging
    state. The exposure is elsewhere: any future consumer that trusts that parser on a full URL.
  </Accordion>

  <Accordion title="\`/chat/anything\` renders an empty chat instead of redirecting">
    The chat route declares \`:id\` before its \`** → new\` redirect, and \`:id\` matches any single segment. So
    the redirect is unreachable for a one-segment URL: the id page validates the id, fails, and renders as a
    new chat.
  </Accordion>

  <Accordion title="A page renders with no sidebar and no skip links">
    Its path starts with \`login\`, \`logout\`, \`auth\` or \`error\`. The shell tests for those and renders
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
    What the rewritten children of \`/search\` become in the interface.
  </Card>

  <Card title="Adding a page" href="/mint/customize/adding-a-page">
    The checklist, and the six other files a page usually touches.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`src/app/routes.ts` is not the route table the application runs. At startup the library **rewrites\nit** — and specifically, it rewrites the children of `/search`."},{heading:`the-two-tables`,content:`The rewrite is **conditional**: the default query — which is the query at index 0, not a configurable
name — must have an active tab search with at least one tab. Otherwise nothing happens and the static
table stands.`},{heading:`the-two-tables`,content:"What survives the rewrite and what does not is worth knowing precisely. The `search` entry is **mutated\nin place**, so its guard and its `data.display` survive; its component and children are replaced. Its\nown `**` child is kept as written and re-appended last. And `search` moves to index 0 — which is why the\nsite map explicitly reorders before rendering."},{heading:`the-two-tables`,content:"`createRoutes` only ever builds children of `/search`. The `routes` customisation JSON renames,\nrepoints and iconifies **tabs**; it cannot add a page anywhere else."},{heading:`the-two-tables`,content:"Adding a page means editing `routes.ts` and rebuilding. See\nAdding a page."},{heading:`hash-routing`,content:"The router runs with `withHashLocation()`, so a real URL is `https://host/#/search?q=report`. There is no\n`<base href>` in `index.html`, consistently."},{heading:`hash-routing`,content:'The consequence bites whenever a link is built outside Angular: **everything before the `#` never reaches\nthe router**. It is also why the per-zone skip links are `<button>` elements rather than\n`<a href="#id">` — a fragment there would be read as a navigation. (The shell\'s own skip-to-content link\nis an anchor, with a click handler that moves focus.)'},{heading:`query-parameters-without-a-subscription`,content:"`withComponentInputBinding()` maps a query parameter onto a component input of the same name. No\n`ActivatedRoute` read, no subscription: `?q=` simply becomes the value of an input called `q`."},{heading:`query-parameters-without-a-subscription`,content:`Two components use it — the auth page and the search page. The full round trip,
including the effect that writes the store back to the URL, is on
The URL as state.`},{heading:`query-parameters-without-a-subscription`,content:"`resolve: { queryName: queryNameResolver }` does **not** feed an input — no component declares an input\nby that name. It is read from the route snapshot instead."},{heading:`query-parameters-without-a-subscription`,content:`And the resolver ignores the route entirely: it returns the default query's name, whatever route it is
attached to. So a static \`data.queryName\` on a route that also has that resolver would be silently
overwritten, because Angular merges resolved values over static data.`},{heading:`the-reuse-strategy`,content:"`CustomReuseStrategy` keeps a component alive across navigations when its route declares\n`data.reuse` — which **no route does any more**: only `/assistant` did, and that route is gone with the\nassistant (retired by default — see Reintegrate the assistant).\nOn re-attach it calls `onRouteAttached()` on the component, if it implements it."},{heading:`the-reuse-strategy`,content:"`reuse` is a Mint convention: the key appears nowhere in the library."},{heading:`route-data-and-what-reads-it`,content:`Key`},{heading:`route-data-and-what-reads-it`,content:`Written where`},{heading:`route-data-and-what-reads-it`,content:`Read by`},{heading:`route-data-and-what-reads-it`,content:"`display`"},{heading:`route-data-and-what-reads-it`,content:"`routes.ts`, and the library for generated tabs"},{heading:`route-data-and-what-reads-it`,content:`the **site map** — the key's presence is the opt-in — and the tab label`},{heading:`route-data-and-what-reads-it`,content:"`queryName`"},{heading:`route-data-and-what-reads-it`,content:"a resolver, on two routes (the home page, `/`, and `/search/**`)"},{heading:`route-data-and-what-reads-it`,content:`the filters, the query store, the tab links`},{heading:`route-data-and-what-reads-it`,content:"`wsQueryTab`"},{heading:`route-data-and-what-reads-it`,content:"**only** the `routes` JSON"},{heading:`route-data-and-what-reads-it`,content:`the tab count lookup`},{heading:`route-data-and-what-reads-it`,content:"`icon`"},{heading:`route-data-and-what-reads-it`,content:"**only** the `routes` JSON"},{heading:`route-data-and-what-reads-it`,content:`the tab icon and its minimum width`},{heading:`route-data-and-what-reads-it`,content:"`reuse`"},{heading:`route-data-and-what-reads-it`,content:`no route sets it by default`},{heading:`route-data-and-what-reads-it`,content:"`CustomReuseStrategy`"},{heading:`route-data-and-what-reads-it`,content:"So on a hand-written route, only `display` and `reuse` do anything. `wsQueryTab` and `icon` are declared\nin the type and inert there — they exist for the routes the library synthesises."},{heading:`pitfalls`,content:'It was added **after** the catch-all `{ path: "**", … }` at the end of the table, which sends any unknown URL — the former `#/home` included — back to the root (`#/`).\nRoute order is match order.'},{heading:`pitfalls`,content:"A real defect, verified by running it. The library's query-parameter parser splits the **whole URL** on\nthe first `?`, without accounting for the hash:"},{heading:`pitfalls`,content:`URL`},{heading:`pitfalls`,content:`what it parses`},{heading:`pitfalls`,content:"`https://host/#/search/all?q=hello&p=2`"},{heading:`pitfalls`,content:'`{ q: "hello", p: "2" }`'},{heading:`pitfalls`,content:"`https://host/?utm=x#/search/all?q=hello&p=2`"},{heading:`pitfalls`,content:'`{ utm: "x#/search/all" }`'},{heading:`pitfalls`,content:`**The search page survives it**, and it is worth knowing why rather than assuming the worst. The page
does not read the URL through that parser: it reads it through Angular's input binding, which handles
the hash correctly. And the one place that does use the parser spreads the store's own values — text,
tab, filters, sort, basket — **over** the parsed ones.`},{heading:`pitfalls`,content:"So only `path` and `page` come from the parse, and the search page overwrites `page` from its own paging\nstate. The exposure is elsewhere: any future consumer that trusts that parser on a full URL."},{heading:`pitfalls`,content:"The chat route declares `:id` before its `** → new` redirect, and `:id` matches any single segment. So\nthe redirect is unreachable for a one-segment URL: the id page validates the id, fails, and renders as a\nnew chat."},{heading:`pitfalls`,content:"Its path starts with `login`, `logout`, `auth` or `error`. The shell tests for those and renders\nchromeless. Adding a fifth chromeless route means editing that test."},{heading:`pitfalls`,content:`No symptom today — there is exactly one route using it. The day two branches share a path segment, you
get the other branch's instance.`},{heading:`whats-next`,content:`The full round trip between the URL and the store.`},{heading:`whats-next`,content:"What the rewritten children of `/search` become in the interface."},{heading:`whats-next`,content:`The checklist, and the six other files a page usually touches.`}],headings:[{id:`the-two-tables`,content:`The two tables`},{id:`hash-routing`,content:`Hash routing`},{id:`query-parameters-without-a-subscription`,content:`Query parameters without a subscription`},{id:`the-reuse-strategy`,content:`The reuse strategy`},{id:`route-data-and-what-reads-it`,content:"Route `data`, and what reads it"},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#the-two-tables`,title:(0,n.jsx)(n.Fragment,{children:`The two tables`})},{depth:2,url:`#hash-routing`,title:(0,n.jsx)(n.Fragment,{children:`Hash routing`})},{depth:2,url:`#query-parameters-without-a-subscription`,title:(0,n.jsx)(n.Fragment,{children:`Query parameters without a subscription`})},{depth:2,url:`#the-reuse-strategy`,title:(0,n.jsx)(n.Fragment,{children:`The reuse strategy`})},{depth:2,url:`#route-data-and-what-reads-it`,title:(0,n.jsxs)(n.Fragment,{children:[`Route `,(0,n.jsx)(`code`,{children:`data`}),`, and what reads it`]})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,Mermaid:c}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`Mermaid`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`src/app/routes.ts`}),` is not the route table the application runs. At startup the library `,(0,n.jsx)(t.strong,{children:`rewrites
it`}),` — and specifically, it rewrites the children of `,(0,n.jsx)(t.code,{children:`/search`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`the-two-tables`,children:`The two tables`}),`
`,(0,n.jsx)(c,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 495.4359999999999 717.473" width="495.4359999999999" height="717.473" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="226.97,44.900000000000006 226.97,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="178.55783333333335,334.9608333333333 178.55783333333335,419.37299999999993 100.11099999999999,419.37299999999993 100.11099999999999,499.673" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="275.38216666666665,334.9608333333333 275.38216666666665,419.37299999999993 353.82899999999995,419.37299999999993 353.82899999999995,499.673" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D" data-to="E" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="353.82899999999995,536.573 353.82899999999995,584.573" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="E" data-to="F" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="353.82899999999995,621.473 353.82899999999995,669.473" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="B" data-to="C" data-label="no">
  <rect x="85.11099999999999" y="426.37299999999993" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="99.87599999999999" y="441.5229999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="B" data-to="D" data-label="yes">
  <rect x="335.82899999999995" y="426.37299999999993" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="353.56399999999996" y="441.5229999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="node" data-id="A" data-label="routes.ts, the static table" data-shape="rectangle">
  <rect x="136.7115" y="8" width="180.517" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="226.97" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">routes.ts, the static table</text>
</g>
<g class="node" data-id="B" data-label="first query: tabSearch active with tabs?" data-shape="diamond">
  <polygon points="226.97,92.9 372.2065,238.13649999999998 226.97,383.37299999999993 81.73350000000002,238.13649999999998" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="226.97" y="238.13649999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">first query: tabSearch active with tabs?</text>
</g>
<g class="node" data-id="C" data-label="routes.ts IS the final table" data-shape="rectangle">
  <rect x="8" y="499.673" width="184.22199999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="100.11099999999999" y="518.123" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">routes.ts IS the final table</text>
</g>
<g class="node" data-id="D" data-label="createRoutes mutates the search entry" data-shape="rectangle">
  <rect x="220.22199999999998" y="499.673" width="267.214" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="353.82899999999995" y="518.123" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">createRoutes mutates the search entry</text>
</g>
<g class="node" data-id="E" data-label="router.resetConfig" data-shape="rectangle">
  <rect x="278.761" y="584.573" width="150.13599999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="353.829" y="603.023" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">router.resetConfig</text>
</g>
<g class="node" data-id="F" data-label="search moves to index 0" data-shape="rectangle">
  <rect x="262.459" y="669.473" width="182.74" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="353.829" y="687.923" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">search moves to index 0</text>
</g>
</svg>`,chart:`flowchart TD
  A["routes.ts, the static table"] --> B{"first query: tabSearch active with tabs?"}
  B -->|"no"| C["routes.ts IS the final table"]
  B -->|"yes"| D["createRoutes mutates the search entry"]
  D --> E["router.resetConfig"]
  E --> F["search moves to index 0"]`}),`
`,(0,n.jsxs)(t.p,{children:[`The rewrite is `,(0,n.jsx)(t.strong,{children:`conditional`}),`: the default query — which is the query at index 0, not a configurable
name — must have an active tab search with at least one tab. Otherwise nothing happens and the static
table stands.`]}),`
`,(0,n.jsxs)(t.p,{children:[`What survives the rewrite and what does not is worth knowing precisely. The `,(0,n.jsx)(t.code,{children:`search`}),` entry is `,(0,n.jsx)(t.strong,{children:`mutated
in place`}),`, so its guard and its `,(0,n.jsx)(t.code,{children:`data.display`}),` survive; its component and children are replaced. Its
own `,(0,n.jsx)(t.code,{children:`**`}),` child is kept as written and re-appended last. And `,(0,n.jsx)(t.code,{children:`search`}),` moves to index 0 — which is why the
site map explicitly reorders before rendering.`]}),`
`,(0,n.jsxs)(a,{type:`warn`,title:`No admin JSON can create a page`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`createRoutes`}),` only ever builds children of `,(0,n.jsx)(t.code,{children:`/search`}),`. The `,(0,n.jsx)(t.code,{children:`routes`}),` customisation JSON renames,
repoints and iconifies `,(0,n.jsx)(t.strong,{children:`tabs`}),`; it cannot add a page anywhere else.`]}),(0,n.jsxs)(t.p,{children:[`Adding a page means editing `,(0,n.jsx)(t.code,{children:`routes.ts`}),` and rebuilding. See
`,(0,n.jsx)(t.a,{href:`/mint/customize/adding-a-page`,children:`Adding a page`}),`.`]})]}),`
`,(0,n.jsx)(t.h2,{id:`hash-routing`,children:`Hash routing`}),`
`,(0,n.jsxs)(t.p,{children:[`The router runs with `,(0,n.jsx)(t.code,{children:`withHashLocation()`}),`, so a real URL is `,(0,n.jsx)(t.code,{children:`https://host/#/search?q=report`}),`. There is no
`,(0,n.jsx)(t.code,{children:`<base href>`}),` in `,(0,n.jsx)(t.code,{children:`index.html`}),`, consistently.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The consequence bites whenever a link is built outside Angular: `,(0,n.jsxs)(t.strong,{children:[`everything before the `,(0,n.jsx)(t.code,{children:`#`}),` never reaches
the router`]}),`. It is also why the per-zone skip links are `,(0,n.jsx)(t.code,{children:`<button>`}),` elements rather than
`,(0,n.jsx)(t.code,{children:`<a href="#id">`}),` — a fragment there would be read as a navigation. (The shell's own skip-to-content link
is an anchor, with a click handler that moves focus.)`]}),`
`,(0,n.jsx)(t.h2,{id:`query-parameters-without-a-subscription`,children:`Query parameters without a subscription`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`withComponentInputBinding()`}),` maps a query parameter onto a component input of the same name. No
`,(0,n.jsx)(t.code,{children:`ActivatedRoute`}),` read, no subscription: `,(0,n.jsx)(t.code,{children:`?q=`}),` simply becomes the value of an input called `,(0,n.jsx)(t.code,{children:`q`}),`.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Two components use it — the auth page and the search page. The full round trip,
including the effect that writes the store back to the URL, is on
`,(0,n.jsx)(t.a,{href:`/mint/search/url-state`,children:`The URL as state`}),`.`]}),`
`,(0,n.jsxs)(a,{type:`warn`,title:"`resolve` and `input()` never meet",children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`resolve: { queryName: queryNameResolver }`}),` does `,(0,n.jsx)(t.strong,{children:`not`}),` feed an input — no component declares an input
by that name. It is read from the route snapshot instead.`]}),(0,n.jsxs)(t.p,{children:[`And the resolver ignores the route entirely: it returns the default query's name, whatever route it is
attached to. So a static `,(0,n.jsx)(t.code,{children:`data.queryName`}),` on a route that also has that resolver would be silently
overwritten, because Angular merges resolved values over static data.`]})]}),`
`,(0,n.jsx)(t.h2,{id:`the-reuse-strategy`,children:`The reuse strategy`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`CustomReuseStrategy`}),` keeps a component alive across navigations when its route declares
`,(0,n.jsx)(t.code,{children:`data.reuse`}),` — which `,(0,n.jsx)(t.strong,{children:`no route does any more`}),`: only `,(0,n.jsx)(t.code,{children:`/assistant`}),` did, and that route is gone with the
assistant (retired by default — see `,(0,n.jsx)(t.a,{href:`/mint/integration/reintegrate-assistant`,children:`Reintegrate the assistant`}),`).
On re-attach it calls `,(0,n.jsx)(t.code,{children:`onRouteAttached()`}),` on the component, if it implements it.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`reuse`}),` is a Mint convention: the key appears nowhere in the library.`]}),`
`,(0,n.jsxs)(t.h2,{id:`route-data-and-what-reads-it`,children:[`Route `,(0,n.jsx)(t.code,{children:`data`}),`, and what reads it`]}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Key`}),(0,n.jsx)(t.th,{children:`Written where`}),(0,n.jsx)(t.th,{children:`Read by`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`display`})}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`routes.ts`}),`, and the library for generated tabs`]}),(0,n.jsxs)(t.td,{children:[`the `,(0,n.jsx)(t.strong,{children:`site map`}),` — the key's presence is the opt-in — and the tab label`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`queryName`})}),(0,n.jsxs)(t.td,{children:[`a resolver, on two routes (the home page, `,(0,n.jsx)(t.code,{children:`/`}),`, and `,(0,n.jsx)(t.code,{children:`/search/**`}),`)`]}),(0,n.jsx)(t.td,{children:`the filters, the query store, the tab links`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`wsQueryTab`})}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.strong,{children:`only`}),` the `,(0,n.jsx)(t.code,{children:`routes`}),` JSON`]}),(0,n.jsx)(t.td,{children:`the tab count lookup`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`icon`})}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.strong,{children:`only`}),` the `,(0,n.jsx)(t.code,{children:`routes`}),` JSON`]}),(0,n.jsx)(t.td,{children:`the tab icon and its minimum width`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`reuse`})}),(0,n.jsx)(t.td,{children:`no route sets it by default`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`CustomReuseStrategy`})})]})]})]}),`
`,(0,n.jsxs)(t.p,{children:[`So on a hand-written route, only `,(0,n.jsx)(t.code,{children:`display`}),` and `,(0,n.jsx)(t.code,{children:`reuse`}),` do anything. `,(0,n.jsx)(t.code,{children:`wsQueryTab`}),` and `,(0,n.jsx)(t.code,{children:`icon`}),` are declared
in the type and inert there — they exist for the routes the library synthesises.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`A new route redirects straight to the home page`,children:(0,n.jsxs)(t.p,{children:[`It was added `,(0,n.jsx)(t.strong,{children:`after`}),` the catch-all `,(0,n.jsx)(t.code,{children:`{ path: "**", … }`}),` at the end of the table, which sends any unknown URL — the former `,(0,n.jsx)(t.code,{children:`#/home`}),` included — back to the root (`,(0,n.jsx)(t.code,{children:`#/`}),`).
Route order is match order.`]})}),(0,n.jsxs)(r,{title:"A parameter before the `#` breaks the library's URL parser",children:[(0,n.jsxs)(t.p,{children:[`A real defect, verified by running it. The library's query-parameter parser splits the `,(0,n.jsx)(t.strong,{children:`whole URL`}),` on
the first `,(0,n.jsx)(t.code,{children:`?`}),`, without accounting for the hash:`]}),(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`URL`}),(0,n.jsx)(t.th,{children:`what it parses`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`https://host/#/search/all?q=hello&p=2`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`{ q: "hello", p: "2" }`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`https://host/?utm=x#/search/all?q=hello&p=2`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`{ utm: "x#/search/all" }`})})]})]})]}),(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`The search page survives it`}),`, and it is worth knowing why rather than assuming the worst. The page
does not read the URL through that parser: it reads it through Angular's input binding, which handles
the hash correctly. And the one place that does use the parser spreads the store's own values — text,
tab, filters, sort, basket — `,(0,n.jsx)(t.strong,{children:`over`}),` the parsed ones.`]}),(0,n.jsxs)(t.p,{children:[`So only `,(0,n.jsx)(t.code,{children:`path`}),` and `,(0,n.jsx)(t.code,{children:`page`}),` come from the parse, and the search page overwrites `,(0,n.jsx)(t.code,{children:`page`}),` from its own paging
state. The exposure is elsewhere: any future consumer that trusts that parser on a full URL.`]})]}),(0,n.jsx)(r,{title:"`/chat/anything` renders an empty chat instead of redirecting",children:(0,n.jsxs)(t.p,{children:[`The chat route declares `,(0,n.jsx)(t.code,{children:`:id`}),` before its `,(0,n.jsx)(t.code,{children:`** → new`}),` redirect, and `,(0,n.jsx)(t.code,{children:`:id`}),` matches any single segment. So
the redirect is unreachable for a one-segment URL: the id page validates the id, fails, and renders as a
new chat.`]})}),(0,n.jsx)(r,{title:`A page renders with no sidebar and no skip links`,children:(0,n.jsxs)(t.p,{children:[`Its path starts with `,(0,n.jsx)(t.code,{children:`login`}),`, `,(0,n.jsx)(t.code,{children:`logout`}),`, `,(0,n.jsx)(t.code,{children:`auth`}),` or `,(0,n.jsx)(t.code,{children:`error`}),`. The shell tests for those and renders
chromeless. Adding a fifth chromeless route means editing that test.`]})}),(0,n.jsx)(r,{title:`The reuse cache is keyed on the path alone and never purged`,children:(0,n.jsx)(t.p,{children:`No symptom today — there is exactly one route using it. The day two branches share a path segment, you
get the other branch's instance.`})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`The URL as state`,href:`/mint/search/url-state`,children:(0,n.jsx)(t.p,{children:`The full round trip between the URL and the store.`})}),(0,n.jsx)(o,{title:`Tabs and sorting`,href:`/mint/search/tabs-and-sorting`,children:(0,n.jsxs)(t.p,{children:[`What the rewritten children of `,(0,n.jsx)(t.code,{children:`/search`}),` become in the interface.`]})}),(0,n.jsx)(o,{title:`Adding a page`,href:`/mint/customize/adding-a-page`,children:(0,n.jsx)(t.p,{children:`The checklist, and the six other files a page usually touches.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};