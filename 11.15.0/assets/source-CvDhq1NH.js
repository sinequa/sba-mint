import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Routes and tabs`,description:`What the routes customisation JSON really controls — the result tabs and nothing else — how it renames, reorders and iconifies them, and why no page can be added without a rebuild.`,icon:`Route`},i=`

<Callout type="warn" title="Read this before anything else on this page">
  The \`routes\` customisation JSON &#x2A;*only ever produces the tabs under \`/search\`**. It cannot create a page
  anywhere else, and it cannot create a route outside that subtree.

  Adding a page means editing the route table and rebuilding. See
  [Adding a page](/mint/customize/adding-a-page). The file's name is the trap.
</Callout>

## Where the tabs come from [#where-the-tabs-come-from]

Tabs exist because the **query web service** declares a tab search. The JSON does not create them; it
renames, reorders and decorates them.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 580.93675 525.869&#x22; width=&#x22;580.93675&#x22; height=&#x22;525.869&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;226.2280833333333,44.900000000000006 226.2280833333333,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;195.59991666666664,246.04083333333332 195.59991666666664,312.669 145.31199999999998,312.669 145.31199999999998,392.96900000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;256.85625,246.0408333333333 256.85625,312.669 342.05774999999994,312.669 342.05774999999994,380.96900000000005 376.9713333333333,380.96900000000005 376.9713333333333,392.96900000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;E&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;478.23224999999996,344.96900000000005 478.23224999999996,380.96900000000005 443.3186666666666,380.96900000000005 443.3186666666666,392.96900000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D&#x22; data-to=&#x22;F&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;410.145,429.869 410.145,477.869&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;130.312&#x22; y=&#x22;319.669&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;145.077&#x22; y=&#x22;334.81899999999996&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;B&#x22; data-to=&#x22;D&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;324.05774999999994&#x22; y=&#x22;319.669&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;341.79274999999996&#x22; y=&#x22;334.81899999999996&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;first query web service: tabSearch, active, with tabs&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;56.682583333333355&#x22; y=&#x22;8&#x22; width=&#x22;339.0909999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;226.2280833333333&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>first query web service: tabSearch, active, with tabs</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;createRoutes runs?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;226.2280833333333,92.9 318.1125833333333,184.7845 226.2280833333333,276.669 134.3435833333333,184.7845&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;226.2280833333333&#x22; y=&#x22;184.7845&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>createRoutes runs?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;the static route table stands, no tabs at all&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;392.96900000000005&#x22; width=&#x22;274.62399999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;145.31199999999998&#x22; y=&#x22;411.41900000000004&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>the static route table stands, no tabs at all</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;one child of /search per tab&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;310.62399999999997&#x22; y=&#x22;392.96900000000005&#x22; width=&#x22;199.042&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;410.145&#x22; y=&#x22;411.41900000000004&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>one child of /search per tab</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;the routes JSON, optional&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;383.52774999999997&#x22; y=&#x22;308.0690000000001&#x22; width=&#x22;189.40899999999993&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;478.2322499999999&#x22; y=&#x22;326.51900000000006&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>the routes JSON, optional</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;F&#x22; data-label=&#x22;navbar-tabs reads the router config&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;285.8005&#x22; y=&#x22;477.869&#x22; width=&#x22;248.68899999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;410.145&#x22; y=&#x22;496.319&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>navbar-tabs reads the router config</text>
</g>
</svg>"
  chart="flowchart TD
  A[&#x22;first query web service: tabSearch, active, with tabs&#x22;] --> B{&#x22;createRoutes runs?&#x22;}
  B -->|&#x22;no&#x22;| C[&#x22;the static route table stands, no tabs at all&#x22;]
  B -->|&#x22;yes&#x22;| D[&#x22;one child of /search per tab&#x22;]
  E[&#x22;the routes JSON, optional&#x22;] --> D
  D --> F[&#x22;navbar-tabs reads the router config&#x22;]"
/>

Two things about that trigger are worth stating plainly. It looks at the **first** query web service —
the one at index zero of the server's response, not a configurable name. And if that query has no active
tab search, route building never runs, so \`/search\` has **no tabs at all**, whatever the JSON says.

## What the JSON can do [#what-the-json-can-do]

\`\`\`json title="routes customisation JSON"
[
  { "path": "all", "wsQueryTab": "all", "display": "Everything", "icon": "fa-globe" },
  { "path": "docs", "wsQueryTab": "documents", "display": "Documents[fr]Documents[de]Dokumente" },
  { "path": "people", "wsName": "people-query", "display": "column.people", "icon": "fa-users" }
]
\`\`\`

Every entry needs **either** a \`wsQueryTab\` **or** a \`wsName\`. Omitting both is rejected outright — see
the pitfalls — so the first entry above states \`wsQueryTab\` even though it repeats the path.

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

\`display\` goes through \`syslang\` first, then Transloco. So the same field accepts either of:

* an **inline multilingual string**, \`"all[fr]tous[de]alle"\` — the Sinequa format, and the only way to
  translate a label without touching the i18n files;
* a **translation key**, \`"column.modified"\`, resolved in the active scope.

A string that is neither passes through unchanged and is rendered as-is.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="/search has no category tabs at all, though the search returns results">
    The first query web service's tab search is inactive or has no tabs, so route building never ran. Nothing
    in the JSON can compensate — this is a query web service setting.
  </Accordion>

  <Accordion title="A side file named \`Routes\` is ignored while \`Filters\` works">
    The \`routes\` lookup compares the name **case-sensitively**; the other five lower-case it first. A side
    file named \`Routes\` or \`ROUTES\` is therefore not found, and resolution falls through to the \`routes\` key
    of the application's own blob — so the effect is silence, not an error.
  </Accordion>

  <Accordion title="An entry is rejected with an \`Invalid route provided\` in the console">
    An entry **without** a \`wsName\` that either omits \`wsQueryTab\` altogether or names a tab the first query
    does not have. Entries that *do* carry a \`wsName\` are not validated at all — one naming a nonexistent tab
    is kept silently and produces a tab that renders nothing.
  </Accordion>

  <Accordion title="A tab left out of the JSON comes back at the end of the bar">
    It comes back — the JSON cannot hide a configured tab — but not in its configured position. Re-added tabs
    are given the first query's name, and everything carrying a \`wsName\` is appended **after** the entries
    that do not. They also get an empty icon.
  </Accordion>

  <Accordion title="A tab renders the default page instead of the component you wrote">
    The \`path\` of the \`ROUTE_COMPONENTS\` entry has to equal the tab's \`path\` exactly, otherwise it falls back
    to the default.

    And \`ROUTE_COMPONENTS\` is not optional at all: an empty list makes route building throw. The bootstrap
    catches that and lands on \`/error?message=No components registered\`, so at least it tells you.
  </Accordion>

  <Accordion title="The tab shows the raw key \`column.modified\`">
    The key does not exist in the active Transloco scope. \`syslang\` let it through untouched, because it is
    not in the multilingual format — so what you see is the key itself.
  </Accordion>

  <Accordion title="An entry repoints a tab and the original is still there">
    Children are deduplicated only against the static children that already existed. An entry that repoints a
    tab with \`wsName\` while keeping the same \`path\` coexists with the re-added original.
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
`,a={contents:[{heading:void 0,content:"The `routes` customisation JSON &#x2A;*only ever produces the tabs under `/search`**. It cannot create a page\nanywhere else, and it cannot create a route outside that subtree."},{heading:void 0,content:`Adding a page means editing the route table and rebuilding. See
Adding a page. The file's name is the trap.`},{heading:`where-the-tabs-come-from`,content:`Tabs exist because the **query web service** declares a tab search. The JSON does not create them; it
renames, reorders and decorates them.`},{heading:`where-the-tabs-come-from`,content:`Two things about that trigger are worth stating plainly. It looks at the **first** query web service —
the one at index zero of the server's response, not a configurable name. And if that query has no active
tab search, route building never runs, so \`/search\` has **no tabs at all**, whatever the JSON says.`},{heading:`what-the-json-can-do`,content:"Every entry needs **either** a `wsQueryTab` **or** a `wsName`. Omitting both is rejected outright — see\nthe pitfalls — so the first entry above states `wsQueryTab` even though it repeats the path."},{heading:`what-the-json-can-do`,content:`<TypeTable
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
/>`},{heading:`labels-two-formats-in-one-field`,content:"`display` goes through `syslang` first, then Transloco. So the same field accepts either of:"},{heading:`labels-two-formats-in-one-field`,content:'an **inline multilingual string**, `"all[fr]tous[de]alle"` — the Sinequa format, and the only way to\ntranslate a label without touching the i18n files;'},{heading:`labels-two-formats-in-one-field`,content:'a **translation key**, `"column.modified"`, resolved in the active scope.'},{heading:`labels-two-formats-in-one-field`,content:`A string that is neither passes through unchanged and is rendered as-is.`},{heading:`pitfalls`,content:`The first query web service's tab search is inactive or has no tabs, so route building never ran. Nothing
in the JSON can compensate — this is a query web service setting.`},{heading:`pitfalls`,content:"The `routes` lookup compares the name **case-sensitively**; the other five lower-case it first. A side\nfile named `Routes` or `ROUTES` is therefore not found, and resolution falls through to the `routes` key\nof the application's own blob — so the effect is silence, not an error."},{heading:`pitfalls`,content:"An entry **without** a `wsName` that either omits `wsQueryTab` altogether or names a tab the first query\ndoes not have. Entries that *do* carry a `wsName` are not validated at all — one naming a nonexistent tab\nis kept silently and produces a tab that renders nothing."},{heading:`pitfalls`,content:`It comes back — the JSON cannot hide a configured tab — but not in its configured position. Re-added tabs
are given the first query's name, and everything carrying a \`wsName\` is appended **after** the entries
that do not. They also get an empty icon.`},{heading:`pitfalls`,content:"The `path` of the `ROUTE_COMPONENTS` entry has to equal the tab's `path` exactly, otherwise it falls back\nto the default."},{heading:`pitfalls`,content:"And `ROUTE_COMPONENTS` is not optional at all: an empty list makes route building throw. The bootstrap\ncatches that and lands on `/error?message=No components registered`, so at least it tells you."},{heading:`pitfalls`,content:"The key does not exist in the active Transloco scope. `syslang` let it through untouched, because it is\nnot in the multilingual format — so what you see is the key itself."},{heading:`pitfalls`,content:"Children are deduplicated only against the static children that already existed. An entry that repoints a\ntab with `wsName` while keeping the same `path` coexists with the re-added original."},{heading:`whats-next`,content:`What a tab click costs, the overflow menu, and the flag that decides whether filters survive it.`},{heading:`whats-next`,content:`What this JSON cannot do.`},{heading:`whats-next`,content:`How the two route tables relate, and what survives the rewrite.`}],headings:[{id:`where-the-tabs-come-from`,content:`Where the tabs come from`},{id:`what-the-json-can-do`,content:`What the JSON can do`},{id:`labels-two-formats-in-one-field`,content:`Labels: two formats in one field`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#where-the-tabs-come-from`,title:(0,n.jsx)(n.Fragment,{children:`Where the tabs come from`})},{depth:2,url:`#what-the-json-can-do`,title:(0,n.jsx)(n.Fragment,{children:`What the JSON can do`})},{depth:2,url:`#labels-two-formats-in-one-field`,title:(0,n.jsx)(n.Fragment,{children:`Labels: two formats in one field`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,Mermaid:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`Mermaid`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(a,{type:`warn`,title:`Read this before anything else on this page`,children:[(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.code,{children:`routes`}),` customisation JSON `,(0,n.jsxs)(t.strong,{children:[`only ever produces the tabs under `,(0,n.jsx)(t.code,{children:`/search`})]}),`. It cannot create a page
anywhere else, and it cannot create a route outside that subtree.`]}),(0,n.jsxs)(t.p,{children:[`Adding a page means editing the route table and rebuilding. See
`,(0,n.jsx)(t.a,{href:`/mint/customize/adding-a-page`,children:`Adding a page`}),`. The file's name is the trap.`]})]}),`
`,(0,n.jsx)(t.h2,{id:`where-the-tabs-come-from`,children:`Where the tabs come from`}),`
`,(0,n.jsxs)(t.p,{children:[`Tabs exist because the `,(0,n.jsx)(t.strong,{children:`query web service`}),` declares a tab search. The JSON does not create them; it
renames, reorders and decorates them.`]}),`
`,(0,n.jsx)(c,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580.93675 525.869" width="580.93675" height="525.869" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="226.2280833333333,44.900000000000006 226.2280833333333,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="195.59991666666664,246.04083333333332 195.59991666666664,312.669 145.31199999999998,312.669 145.31199999999998,392.96900000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="256.85625,246.0408333333333 256.85625,312.669 342.05774999999994,312.669 342.05774999999994,380.96900000000005 376.9713333333333,380.96900000000005 376.9713333333333,392.96900000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="E" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="478.23224999999996,344.96900000000005 478.23224999999996,380.96900000000005 443.3186666666666,380.96900000000005 443.3186666666666,392.96900000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D" data-to="F" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="410.145,429.869 410.145,477.869" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="B" data-to="C" data-label="no">
  <rect x="130.312" y="319.669" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="145.077" y="334.81899999999996" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="B" data-to="D" data-label="yes">
  <rect x="324.05774999999994" y="319.669" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="341.79274999999996" y="334.81899999999996" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="node" data-id="A" data-label="first query web service: tabSearch, active, with tabs" data-shape="rectangle">
  <rect x="56.682583333333355" y="8" width="339.0909999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="226.2280833333333" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">first query web service: tabSearch, active, with tabs</text>
</g>
<g class="node" data-id="B" data-label="createRoutes runs?" data-shape="diamond">
  <polygon points="226.2280833333333,92.9 318.1125833333333,184.7845 226.2280833333333,276.669 134.3435833333333,184.7845" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="226.2280833333333" y="184.7845" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">createRoutes runs?</text>
</g>
<g class="node" data-id="C" data-label="the static route table stands, no tabs at all" data-shape="rectangle">
  <rect x="8" y="392.96900000000005" width="274.62399999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="145.31199999999998" y="411.41900000000004" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">the static route table stands, no tabs at all</text>
</g>
<g class="node" data-id="D" data-label="one child of /search per tab" data-shape="rectangle">
  <rect x="310.62399999999997" y="392.96900000000005" width="199.042" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="410.145" y="411.41900000000004" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">one child of /search per tab</text>
</g>
<g class="node" data-id="E" data-label="the routes JSON, optional" data-shape="rectangle">
  <rect x="383.52774999999997" y="308.0690000000001" width="189.40899999999993" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="478.2322499999999" y="326.51900000000006" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">the routes JSON, optional</text>
</g>
<g class="node" data-id="F" data-label="navbar-tabs reads the router config" data-shape="rectangle">
  <rect x="285.8005" y="477.869" width="248.68899999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="410.145" y="496.319" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">navbar-tabs reads the router config</text>
</g>
</svg>`,chart:`flowchart TD
  A["first query web service: tabSearch, active, with tabs"] --> B{"createRoutes runs?"}
  B -->|"no"| C["the static route table stands, no tabs at all"]
  B -->|"yes"| D["one child of /search per tab"]
  E["the routes JSON, optional"] --> D
  D --> F["navbar-tabs reads the router config"]`}),`
`,(0,n.jsxs)(t.p,{children:[`Two things about that trigger are worth stating plainly. It looks at the `,(0,n.jsx)(t.strong,{children:`first`}),` query web service —
the one at index zero of the server's response, not a configurable name. And if that query has no active
tab search, route building never runs, so `,(0,n.jsx)(t.code,{children:`/search`}),` has `,(0,n.jsx)(t.strong,{children:`no tabs at all`}),`, whatever the JSON says.`]}),`
`,(0,n.jsx)(t.h2,{id:`what-the-json-can-do`,children:`What the JSON can do`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`routes customisation JSON`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"path"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"all"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"wsQueryTab"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"all"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"display"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Everything"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"icon"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"fa-globe"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"path"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"docs"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"wsQueryTab"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"documents"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"display"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Documents[fr]Documents[de]Dokumente"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"path"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"people"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"wsName"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"people-query"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"display"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"column.people"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"icon"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"fa-users"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]`})})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`Every entry needs `,(0,n.jsx)(t.strong,{children:`either`}),` a `,(0,n.jsx)(t.code,{children:`wsQueryTab`}),` `,(0,n.jsx)(t.strong,{children:`or`}),` a `,(0,n.jsx)(t.code,{children:`wsName`}),`. Omitting both is rejected outright — see
the pitfalls — so the first entry above states `,(0,n.jsx)(t.code,{children:`wsQueryTab`}),` even though it repeats the path.`]}),`
`,(0,n.jsx)(u,{type:{path:{type:`string`,description:`The URL segment, /search/<path>. Also the key that matches an entry of ROUTE_COMPONENTS.`},wsQueryTab:{type:`string`,description:`Which tab of the query this entry is. NOT defaulted here — an entry with neither this nor wsName is rejected. The fallback to the path exists further downstream, where the tab bar builds its ?t= from the router config.`},wsName:{type:`string`,description:`Point this tab at a different query web service. Carrying it also changes how the entry is validated and ordered — see the pitfalls.`},display:{type:`string`,description:`The label. Passed through syslang and then Transloco, so it may be an inline multilingual string or a translation key.`},icon:{type:`string`,description:`A FontAwesome class. Without a routes JSON, tabs have no icons at all.`}}}),`
`,(0,n.jsx)(t.h2,{id:`labels-two-formats-in-one-field`,children:`Labels: two formats in one field`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`display`}),` goes through `,(0,n.jsx)(t.code,{children:`syslang`}),` first, then Transloco. So the same field accepts either of:`]}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[`an `,(0,n.jsx)(t.strong,{children:`inline multilingual string`}),`, `,(0,n.jsx)(t.code,{children:`"all[fr]tous[de]alle"`}),` — the Sinequa format, and the only way to
translate a label without touching the i18n files;`]}),`
`,(0,n.jsxs)(t.li,{children:[`a `,(0,n.jsx)(t.strong,{children:`translation key`}),`, `,(0,n.jsx)(t.code,{children:`"column.modified"`}),`, resolved in the active scope.`]}),`
`]}),`
`,(0,n.jsx)(t.p,{children:`A string that is neither passes through unchanged and is rendered as-is.`}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`/search has no category tabs at all, though the search returns results`,children:(0,n.jsx)(t.p,{children:`The first query web service's tab search is inactive or has no tabs, so route building never ran. Nothing
in the JSON can compensate — this is a query web service setting.`})}),(0,n.jsx)(r,{title:"A side file named `Routes` is ignored while `Filters` works",children:(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.code,{children:`routes`}),` lookup compares the name `,(0,n.jsx)(t.strong,{children:`case-sensitively`}),`; the other five lower-case it first. A side
file named `,(0,n.jsx)(t.code,{children:`Routes`}),` or `,(0,n.jsx)(t.code,{children:`ROUTES`}),` is therefore not found, and resolution falls through to the `,(0,n.jsx)(t.code,{children:`routes`}),` key
of the application's own blob — so the effect is silence, not an error.`]})}),(0,n.jsx)(r,{title:"An entry is rejected with an `Invalid route provided` in the console",children:(0,n.jsxs)(t.p,{children:[`An entry `,(0,n.jsx)(t.strong,{children:`without`}),` a `,(0,n.jsx)(t.code,{children:`wsName`}),` that either omits `,(0,n.jsx)(t.code,{children:`wsQueryTab`}),` altogether or names a tab the first query
does not have. Entries that `,(0,n.jsx)(t.em,{children:`do`}),` carry a `,(0,n.jsx)(t.code,{children:`wsName`}),` are not validated at all — one naming a nonexistent tab
is kept silently and produces a tab that renders nothing.`]})}),(0,n.jsx)(r,{title:`A tab left out of the JSON comes back at the end of the bar`,children:(0,n.jsxs)(t.p,{children:[`It comes back — the JSON cannot hide a configured tab — but not in its configured position. Re-added tabs
are given the first query's name, and everything carrying a `,(0,n.jsx)(t.code,{children:`wsName`}),` is appended `,(0,n.jsx)(t.strong,{children:`after`}),` the entries
that do not. They also get an empty icon.`]})}),(0,n.jsxs)(r,{title:`A tab renders the default page instead of the component you wrote`,children:[(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.code,{children:`path`}),` of the `,(0,n.jsx)(t.code,{children:`ROUTE_COMPONENTS`}),` entry has to equal the tab's `,(0,n.jsx)(t.code,{children:`path`}),` exactly, otherwise it falls back
to the default.`]}),(0,n.jsxs)(t.p,{children:[`And `,(0,n.jsx)(t.code,{children:`ROUTE_COMPONENTS`}),` is not optional at all: an empty list makes route building throw. The bootstrap
catches that and lands on `,(0,n.jsx)(t.code,{children:`/error?message=No components registered`}),`, so at least it tells you.`]})]}),(0,n.jsx)(r,{title:"The tab shows the raw key `column.modified`",children:(0,n.jsxs)(t.p,{children:[`The key does not exist in the active Transloco scope. `,(0,n.jsx)(t.code,{children:`syslang`}),` let it through untouched, because it is
not in the multilingual format — so what you see is the key itself.`]})}),(0,n.jsx)(r,{title:`An entry repoints a tab and the original is still there`,children:(0,n.jsxs)(t.p,{children:[`Children are deduplicated only against the static children that already existed. An entry that repoints a
tab with `,(0,n.jsx)(t.code,{children:`wsName`}),` while keeping the same `,(0,n.jsx)(t.code,{children:`path`}),` coexists with the re-added original.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Tabs and sorting`,href:`/mint/search/tabs-and-sorting`,children:(0,n.jsx)(t.p,{children:`What a tab click costs, the overflow menu, and the flag that decides whether filters survive it.`})}),(0,n.jsx)(o,{title:`Adding a page`,href:`/mint/customize/adding-a-page`,children:(0,n.jsx)(t.p,{children:`What this JSON cannot do.`})}),(0,n.jsx)(o,{title:`Routing`,href:`/mint/core/routing`,children:(0,n.jsx)(t.p,{children:`How the two route tables relate, and what survives the rewrite.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};