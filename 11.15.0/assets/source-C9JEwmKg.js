import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Navbar Tabs`,description:`A tab bar generated from the Angular Router's own child-route configuration, with automatic overflow into a dropdown and optional per-tab result counts.`,icon:`GalleryHorizontal`},i=`

\`<navbar-tabs>\` renders one tab per child route of a given router \`path\` — there is no tab list to pass in,
only a \`data\` object per route. The active tab tracks the current URL, and whatever doesn't fit collapses into
a "⋮" menu instead of clipping.

## Minimal example [#minimal-example]

<CodeSample id="navbar-tabs-basic" title="Tabs generated from a router config">
  <Lang value="angular">
    \`\`\`ts title="app.routes.ts"
    import { Routes } from "@angular/router";

    export const routes: Routes = [
      {
        path: "search",
        children: [
          { path: "all", data: { display: "All", wsQueryTab: "all", icon: "far fa-globe" } },
          { path: "documents", data: { display: "Documents", wsQueryTab: "documents", icon: "far fa-file-alt", queryName: "documents-query" } },
          { path: "people", data: { display: "People", wsQueryTab: "people", icon: "far fa-user" } },
        ],
      },
    ];
    \`\`\`

    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { NavbarTabsComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [NavbarTabsComponent],
      // Tabs come from the "search" route's children above — nothing else to pass.
      template: \`<navbar-tabs path="search" [showCount]="true" />\`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

Renders nothing when \`path\` has no matching child routes in the router config.

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 603.0664999999999 906.8999999999999&#x22; width=&#x22;603.0664999999999&#x22; height=&#x22;906.8999999999999&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;RouterConfig&#x22; data-to=&#x22;InjectNav&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;read by&#x22; points=&#x22;214.64066666666668,589.4 214.64066666666665,693.6999999999999 286.77524999999997,693.6999999999999 286.77524999999997,705.6999999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;InjectNav&#x22; data-to=&#x22;NavbarTabsComponent&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;tabs / currentPath / searchText&#x22; points=&#x22;315.00891666666666,742.5999999999999 315.00891666666666,846.8999999999999 273.12424999999996,846.8999999999999 273.12424999999996,858.8999999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;NavbarTabsComponent&#x22; data-to=&#x22;TabList&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;renders&#x22; points=&#x22;212.21091666666666,858.8999999999999 212.21091666666666,846.8999999999999 32.5,846.8999999999999 32.5,137.20000000000005 220.35614999999996,137.20000000000005 220.35614999999996,44.900000000000006&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;TabList&#x22; data-to=&#x22;Overflow&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;one Tab per entry, overflowItem&#x22; points=&#x22;237.93454999999997,44.900000000000006 237.93454999999997,149.20000000000005 144.1325,149.20000000000005 144.13249999999996,229.50000000000006&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Overflow&#x22; data-to=&#x22;VisibleCount&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;count&#x22; points=&#x22;144.13249999999996,266.4000000000001 144.13249999999996,382.7000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;VisibleCount&#x22; data-to=&#x22;MoreTabs&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;144.13249999999996,419.6000000000001 144.1325,455.6000000000001 201.32166666666663,455.6000000000001 201.32166666666663,467.6000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;TabList&#x22; data-to=&#x22;MoreButton&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;last item, overflowStop&#x22; points=&#x22;255.51294999999996,44.900000000000006 255.51294999999996,80.9 349.315,80.9 349.315,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;MoreButton&#x22; data-to=&#x22;MoreMenu&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;opens&#x22; points=&#x22;349.315,198.10000000000002 349.31499999999994,314.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;MoreMenu&#x22; data-to=&#x22;MoreTabs&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;lists&#x22; points=&#x22;320.7108333333333,351.3 320.7108333333333,387.30000000000007 316.486,387.30000000000007 316.486,455.6000000000001 255.07199999999995,455.6000000000001 255.07199999999995,467.6000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;TabList&#x22; data-to=&#x22;OnSelectTab&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;selectedTabChange&#x22; points=&#x22;273.09135,44.900000000000006 273.09135,68.9 503.12749999999994,68.9 503.12749999999994,229.5&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;MoreMenu&#x22; data-to=&#x22;NavigateToTab&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;MenuItem click&#x22; points=&#x22;377.9191666666666,351.3 377.9191666666666,387.30000000000007 382.144,387.30000000000007 382.144,455.6000000000001 422.68949999999995,455.6000000000001 422.68949999999995,467.6000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;OnSelectTab&#x22; data-to=&#x22;NavigateToTab&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;path changed?&#x22; points=&#x22;503.12749999999994,266.40000000000003 503.12749999999994,455.6000000000001 466.80683333333326,455.6000000000001 466.80683333333326,467.6000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;NavigateToTab&#x22; data-to=&#x22;RouterNav&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;444.74816666666663,504.50000000000006 444.74816666666663,552.5&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;RouterNav&#x22; data-to=&#x22;InjectNav&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;NavigationEnd&#x22; points=&#x22;444.74816666666663,589.4 444.74816666666663,693.6999999999999 343.2425833333333,693.6999999999999 343.2425833333333,705.6999999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;RouterConfig&#x22; data-to=&#x22;InjectNav&#x22; data-label=&#x22;read by&#x22;>
  <rect x=&#x22;187.64066666666665&#x22; y=&#x22;632.4&#x22; width=&#x22;53.884&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;214.58266666666665&#x22; y=&#x22;647.55&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>read by</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;InjectNav&#x22; data-to=&#x22;NavbarTabsComponent&#x22; data-label=&#x22;tabs / currentPath / searchText&#x22;>
  <rect x=&#x22;233.00891666666666&#x22; y=&#x22;785.5999999999999&#x22; width=&#x22;163.77400000000003&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;314.89591666666666&#x22; y=&#x22;800.7499999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>tabs / currentPath / searchText</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;NavbarTabsComponent&#x22; data-to=&#x22;TabList&#x22; data-label=&#x22;renders&#x22;>
  <rect x=&#x22;4&#x22; y=&#x22;809.5999999999999&#x22; width=&#x22;56.854&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;32.427&#x22; y=&#x22;824.7499999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>renders</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;TabList&#x22; data-to=&#x22;Overflow&#x22; data-label=&#x22;one Tab per entry, overflowItem&#x22;>
  <rect x=&#x22;62.13249999999999&#x22; y=&#x22;156.20000000000005&#x22; width=&#x22;163.774&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;144.0195&#x22; y=&#x22;171.35000000000005&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>one Tab per entry, overflowItem</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Overflow&#x22; data-to=&#x22;VisibleCount&#x22; data-label=&#x22;count&#x22;>
  <rect x=&#x22;122.1325&#x22; y=&#x22;309.4000000000001&#x22; width=&#x22;43.786&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;144.0255&#x22; y=&#x22;324.55000000000007&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>count</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;TabList&#x22; data-to=&#x22;MoreButton&#x22; data-label=&#x22;last item, overflowStop&#x22;>
  <rect x=&#x22;289.31500000000005&#x22; y=&#x22;87.9&#x22; width=&#x22;119.81800000000004&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;349.22400000000005&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>last item, overflowStop</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;MoreButton&#x22; data-to=&#x22;MoreMenu&#x22; data-label=&#x22;opens&#x22;>
  <rect x=&#x22;325.315&#x22; y=&#x22;241.1&#x22; width=&#x22;47.35&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;348.99&#x22; y=&#x22;256.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>opens</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;MoreMenu&#x22; data-to=&#x22;MoreTabs&#x22; data-label=&#x22;lists&#x22;>
  <rect x=&#x22;297.986&#x22; y=&#x22;394.30000000000007&#x22; width=&#x22;36.658&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;316.315&#x22; y=&#x22;409.45000000000005&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>lists</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;TabList&#x22; data-to=&#x22;OnSelectTab&#x22; data-label=&#x22;selectedTabChange&#x22;>
  <rect x=&#x22;446.12749999999994&#x22; y=&#x22;156.2&#x22; width=&#x22;113.878&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;503.06649999999996&#x22; y=&#x22;171.35&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>selectedTabChange</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;MoreMenu&#x22; data-to=&#x22;NavigateToTab&#x22; data-label=&#x22;MenuItem click&#x22;>
  <rect x=&#x22;338.64399999999995&#x22; y=&#x22;394.30000000000007&#x22; width=&#x22;86.55400000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;381.92099999999994&#x22; y=&#x22;409.45000000000005&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>MenuItem click</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;OnSelectTab&#x22; data-to=&#x22;NavigateToTab&#x22; data-label=&#x22;path changed?&#x22;>
  <rect x=&#x22;459.12749999999994&#x22; y=&#x22;394.30000000000007&#x22; width=&#x22;87.14800000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;502.70149999999995&#x22; y=&#x22;409.45000000000005&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>path changed?</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;RouterNav&#x22; data-to=&#x22;InjectNav&#x22; data-label=&#x22;NavigationEnd&#x22;>
  <rect x=&#x22;401.24816666666663&#x22; y=&#x22;632.4&#x22; width=&#x22;86.554&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;444.5251666666666&#x22; y=&#x22;647.55&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>NavigationEnd</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;RouterConfig&#x22; data-label=&#x22;Router config children of path&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;109.19166666666666&#x22; y=&#x22;552.5&#x22; width=&#x22;210.898&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;214.64066666666668&#x22; y=&#x22;570.95&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Router config children of path</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;InjectNav&#x22; data-label=&#x22;injectRouteNavigation&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;230.30791666666664&#x22; y=&#x22;705.6999999999999&#x22; width=&#x22;169.402&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;315.00891666666666&#x22; y=&#x22;724.15&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>injectRouteNavigation</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;NavbarTabsComponent&#x22; data-label=&#x22;NavbarTabsComponent&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;151.29758333333334&#x22; y=&#x22;858.8999999999999&#x22; width=&#x22;182.73999999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;242.6675833333333&#x22; y=&#x22;877.3499999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>NavbarTabsComponent</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;TabList&#x22; data-label=&#x22;TabList&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;202.77774999999997&#x22; y=&#x22;8&#x22; width=&#x22;87.892&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;246.72374999999997&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>TabList</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Overflow&#x22; data-label=&#x22;OverflowManagerDirective&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;43.5&#x22; y=&#x22;229.50000000000006&#x22; width=&#x22;201.26499999999993&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;144.13249999999996&#x22; y=&#x22;247.95000000000005&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>OverflowManagerDirective</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;VisibleCount&#x22; data-label=&#x22;visibleTabCount signal&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;56.09699999999998&#x22; y=&#x22;382.7000000000001&#x22; width=&#x22;176.07099999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;144.13249999999996&#x22; y=&#x22;401.1500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>visibleTabCount signal</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;MoreTabs&#x22; data-label=&#x22;moreTabs computed&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;147.57133333333329&#x22; y=&#x22;467.6000000000001&#x22; width=&#x22;161.251&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;228.1968333333333&#x22; y=&#x22;486.05000000000007&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>moreTabs computed</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;MoreButton&#x22; data-label=&#x22;ellipsis more button&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;272.765&#x22; y=&#x22;161.2&#x22; width=&#x22;153.10000000000002&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;349.315&#x22; y=&#x22;179.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>ellipsis more button</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;MoreMenu&#x22; data-label=&#x22;Menu moreTabsMenu&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;263.5025&#x22; y=&#x22;314.40000000000003&#x22; width=&#x22;171.62499999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;349.315&#x22; y=&#x22;332.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Menu moreTabsMenu</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;OnSelectTab&#x22; data-label=&#x22;onSelectTab&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;444.3614999999999&#x22; y=&#x22;229.5&#x22; width=&#x22;117.53200000000001&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;503.12749999999994&#x22; y=&#x22;247.95&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>onSelectTab</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;NavigateToTab&#x22; data-label=&#x22;navigateToTab&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;378.5721666666666&#x22; y=&#x22;467.6000000000001&#x22; width=&#x22;132.35199999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;444.7481666666666&#x22; y=&#x22;486.05000000000007&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>navigateToTab</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;RouterNav&#x22; data-label=&#x22;Router navigate&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;377.4606666666666&#x22; y=&#x22;552.5&#x22; width=&#x22;134.575&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;444.74816666666663&#x22; y=&#x22;570.95&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Router navigate</text>
</g>
</svg>"
  chart="flowchart TD
    RouterConfig[&#x22;Router config children of path&#x22;] -- read by --> InjectNav[injectRouteNavigation]
    InjectNav -- &#x22;tabs / currentPath / searchText&#x22; --> NavbarTabsComponent
    NavbarTabsComponent -- renders --> TabList
    TabList -- &#x22;one Tab per entry, overflowItem&#x22; --> Overflow[OverflowManagerDirective]
    Overflow -- count --> VisibleCount[&#x22;visibleTabCount signal&#x22;]
    VisibleCount --> MoreTabs[&#x22;moreTabs computed&#x22;]
    TabList -- &#x22;last item, overflowStop&#x22; --> MoreButton[&#x22;ellipsis more button&#x22;]
    MoreButton -- opens --> MoreMenu[&#x22;Menu moreTabsMenu&#x22;]
    MoreMenu -- lists --> MoreTabs
    TabList -- selectedTabChange --> OnSelectTab[onSelectTab]
    MoreMenu -- MenuItem click --> NavigateToTab[navigateToTab]
    OnSelectTab -- &#x22;path changed?&#x22; --> NavigateToTab
    NavigateToTab --> RouterNav[&#x22;Router navigate&#x22;]
    RouterNav -- NavigationEnd --> InjectNav"
/>

Selection is a two-way \`model\` (\`selectedTab\`) kept in sync with \`currentPath()\` **one-way only** — an effect
pushes \`currentPath()\` into \`selectedTab\`, never the reverse — so a click (which updates \`selectedTab\` before
the URL actually changes) is not immediately overwritten by that same effect.

### Where the counts and the persisted-filters behavior come from [#where-the-counts-and-the-persisted-filters-behavior-come-from]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 756.7755 515.6000000000001&#x22; width=&#x22;756.7755&#x22; height=&#x22;515.6000000000001&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;QueryParamsStore&#x22; data-to=&#x22;InjectNav&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;text, tab&#x22; points=&#x22;86.773,56.900000000000006 86.77299999999998,149.2 228.48650000000004,149.2 228.48650000000004,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;ApplicationService&#x22; data-to=&#x22;InjectNav&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;routerConfig&#x22; points=&#x22;270.837,56.900000000000006 270.83700000000005,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;QueryService&#x22; data-to=&#x22;InjectNav&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;result tabs, per-tab count&#x22; points=&#x22;439.34,56.900000000000006 439.34,149.2 313.1875,149.2 313.1875,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;InjectNav&#x22; data-to=&#x22;NavbarTabsComponent&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;tabs with count&#x22; points=&#x22;242.60333333333335,198.10000000000002 242.60333333333335,234.10000000000002 191.402,234.10000000000002 191.40200000000002,314.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;AppStore&#x22; data-to=&#x22;Persist&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;general features persistFiltersAcrossTabs&#x22; points=&#x22;620.7260000000001,56.900000000000006 620.7260000000001,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Persist&#x22; data-to=&#x22;QueryParamsHandling&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;merge vs replace&#x22; points=&#x22;620.7260000000001,198.10000000000002 620.7260000000001,314.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;NavbarTabsComponent&#x22; data-to=&#x22;Router&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;router navigate&#x22; points=&#x22;191.40200000000002,351.3 191.402,455.6000000000001 257.17633333333333,455.6000000000001 257.17633333333333,467.6000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Router&#x22; data-to=&#x22;InjectNav&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;NavigationEnd&#x22; points=&#x22;284.4976666666667,467.6000000000001 284.4976666666667,455.6000000000001 350.272,455.6000000000001 350.272,387.30000000000007 299.0706666666667,387.30000000000007 299.0706666666667,198.10000000000002&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;QueryParamsStore&#x22; data-to=&#x22;InjectNav&#x22; data-label=&#x22;text, tab&#x22;>
  <rect x=&#x22;60.27299999999998&#x22; y=&#x22;111.9&#x22; width=&#x22;52.696&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;86.62099999999998&#x22; y=&#x22;127.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>text, tab</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;ApplicationService&#x22; data-to=&#x22;InjectNav&#x22; data-label=&#x22;routerConfig&#x22;>
  <rect x=&#x22;231.83700000000002&#x22; y=&#x22;87.9&#x22; width=&#x22;77.05000000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;270.362&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>routerConfig</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;QueryService&#x22; data-to=&#x22;InjectNav&#x22; data-label=&#x22;result tabs, per-tab count&#x22;>
  <rect x=&#x22;372.84000000000003&#x22; y=&#x22;87.9&#x22; width=&#x22;132.88600000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;439.283&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>result tabs, per-tab count</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;InjectNav&#x22; data-to=&#x22;NavbarTabsComponent&#x22; data-label=&#x22;tabs with count&#x22;>
  <rect x=&#x22;148.402&#x22; y=&#x22;241.1&#x22; width=&#x22;85.36600000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;191.08499999999998&#x22; y=&#x22;256.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>tabs with count</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;AppStore&#x22; data-to=&#x22;Persist&#x22; data-label=&#x22;general features persistFiltersAcrossTabs&#x22;>
  <rect x=&#x22;509.72600000000006&#x22; y=&#x22;87.9&#x22; width=&#x22;221.986&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;620.719&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>general features persistFiltersAcrossTabs</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Persist&#x22; data-to=&#x22;QueryParamsHandling&#x22; data-label=&#x22;merge vs replace&#x22;>
  <rect x=&#x22;570.7260000000001&#x22; y=&#x22;241.1&#x22; width=&#x22;99.62200000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;620.5370000000001&#x22; y=&#x22;256.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>merge vs replace</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;NavbarTabsComponent&#x22; data-to=&#x22;Router&#x22; data-label=&#x22;router navigate&#x22;>
  <rect x=&#x22;146.402&#x22; y=&#x22;394.30000000000007&#x22; width=&#x22;89.524&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;191.164&#x22; y=&#x22;409.45000000000005&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>router navigate</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Router&#x22; data-to=&#x22;InjectNav&#x22; data-label=&#x22;NavigationEnd&#x22;>
  <rect x=&#x22;306.772&#x22; y=&#x22;394.30000000000007&#x22; width=&#x22;86.554&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;350.049&#x22; y=&#x22;409.45000000000005&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>NavigationEnd</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;QueryParamsStore&#x22; data-label=&#x22;QueryParamsStore&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;20&#x22; width=&#x22;157.546&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;86.773&#x22; y=&#x22;38.45&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>QueryParamsStore</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;InjectNav&#x22; data-label=&#x22;injectRouteNavigation&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;186.13600000000002&#x22; y=&#x22;161.2&#x22; width=&#x22;169.402&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;270.837&#x22; y=&#x22;179.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>injectRouteNavigation</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;ApplicationService&#x22; data-label=&#x22;ApplicationService&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;193.546&#x22; y=&#x22;20&#x22; width=&#x22;154.582&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;270.837&#x22; y=&#x22;38.45&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>ApplicationService</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;QueryService&#x22; data-label=&#x22;QueryService&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;376.128&#x22; y=&#x22;20&#x22; width=&#x22;126.424&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;439.34&#x22; y=&#x22;38.45&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>QueryService</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;NavbarTabsComponent&#x22; data-label=&#x22;NavbarTabsComponent&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;100.03200000000004&#x22; y=&#x22;314.40000000000003&#x22; width=&#x22;182.73999999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;191.40200000000002&#x22; y=&#x22;332.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>NavbarTabsComponent</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;AppStore&#x22; data-label=&#x22;AppStore&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;571.5930000000001&#x22; y=&#x22;20&#x22; width=&#x22;98.266&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;620.7260000000001&#x22; y=&#x22;38.45&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>AppStore</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Persist&#x22; data-label=&#x22;persistFiltersAcrossTabs computed&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;492.6765000000001&#x22; y=&#x22;161.2&#x22; width=&#x22;256.099&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;620.7260000000001&#x22; y=&#x22;179.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>persistFiltersAcrossTabs computed</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;QueryParamsHandling&#x22; data-label=&#x22;getQueryParamsHandling&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;523.4280000000001&#x22; y=&#x22;314.40000000000003&#x22; width=&#x22;194.59599999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;620.7260000000001&#x22; y=&#x22;332.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>getQueryParamsHandling</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Router&#x22; data-label=&#x22;Router&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;229.85500000000002&#x22; y=&#x22;467.6000000000001&#x22; width=&#x22;81.964&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;270.837&#x22; y=&#x22;486.05000000000007&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Router</text>
</g>
</svg>"
  chart="flowchart TD
    QueryParamsStore -- &#x22;text, tab&#x22; --> InjectNav[injectRouteNavigation]
    ApplicationService -- routerConfig --> InjectNav
    QueryService -- &#x22;result tabs, per-tab count&#x22; --> InjectNav
    InjectNav -- &#x22;tabs with count&#x22; --> NavbarTabsComponent
    AppStore -- &#x22;general features persistFiltersAcrossTabs&#x22; --> Persist[&#x22;persistFiltersAcrossTabs computed&#x22;]
    Persist -- &#x22;merge vs replace&#x22; --> QueryParamsHandling[getQueryParamsHandling]
    NavbarTabsComponent -- &#x22;router navigate&#x22; --> Router
    Router -- &#x22;NavigationEnd&#x22; --> InjectNav"
/>

A tab shows no badge at all (not a \`0\` badge) unless its \`queryName\` matches the current result's query name;
it is disabled only once the matched count is exactly \`0\` — in the visible bar and in the overflow menu alike.

## Narrow containers: \`collapse\` [#narrow-containers-collapse]

When the tabs do not fit, the ones that do not go to the dropdown. On a container narrower than 28rem the tabs that are
not selected first keep their **icon alone** (their label stays for screen readers, the count badge stays visible), so more
of them fit before the rest moves to the dropdown. That is \`collapse="unselected"\`, the default. \`collapse="never"\` keeps
every label.

\`\`\`html
<!-- the width is measured on this container: the page has to declare one -->
<div class="@container">
  <navbar-tabs path="search" />                    <!-- the tabs that are not selected fold to their icon under 28rem -->
  <navbar-tabs path="search" collapse="never" />   <!-- every tab keeps its label -->
</div>
\`\`\`

Folding is a container query: without a \`@container\` ancestor nothing folds. A tab folds only if it starts with an icon (the
\`icon\` of its route's \`data\`): a tab with no icon keeps its label, whatever the width.

### Migrating from \`noTruncate\` [#migrating-from-notruncate]

\`noTruncate\` and \`minTabWidth\` were removed: tabs are never cut with an ellipsis any more, a label reduced to a few letters
said little. What used to be a truncated tab is now an icon, or goes to the dropdown.

### Truncated tabs: \`[noTruncate]="false"\` [#truncated-tabs-notruncatefalse]

The tabs were cut with an ellipsis. Now the ones that are not selected keep their icon on a narrow container, and what does not
fit goes to the dropdown.

\`\`\`html
<!-- Before -->
<navbar-tabs path="search" [noTruncate]="false" />

<!-- Now: put the tabs in a @container, the default collapse="unselected" does the rest -->
<div class="@container">
  <navbar-tabs path="search" />
</div>
\`\`\`

### A minimum width: \`minTabWidth\` [#a-minimum-width-mintabwidth]

There is no minimum width to set any more: a tab is as wide as its content, and a tab that folds is as wide as its icon.

\`\`\`html
<!-- Before -->
<navbar-tabs path="search" [noTruncate]="false" minTabWidth="120px" />

<!-- Now: drop minTabWidth -->
<div class="@container">
  <navbar-tabs path="search" />
</div>
\`\`\`

### Full labels: \`[noTruncate]="true"\` or nothing [#full-labels-notruncatetrue-or-nothing]

This was the default and it stays the look on a wide container. To keep every label on a narrow one as well, which is what the
tabs did before, opt out of folding.

\`\`\`html
<!-- Before: the default, or the explicit value -->
<navbar-tabs path="search" />
<navbar-tabs path="search" [noTruncate]="true" />

<!-- Now: drop noTruncate, and keep every label on a narrow container with collapse="never" -->
<div class="@container">
  <navbar-tabs path="search" collapse="never" />
</div>
\`\`\`

## Options [#options]

<TypeTable
  type="{
  path: {
    type: &#x22;string&#x22;,
    default: '&#x22;search&#x22;',
    description: &#x22;Router path segment whose child routes become tabs. Each child's data (display, wsQueryTab, icon, queryName) configures the tab.&#x22;,
  },
  variant: {
    type: '&#x22;primary&#x22; | &#x22;secondary&#x22; | &#x22;inner&#x22;',
    default: '&#x22;primary&#x22;',
    description: &#x22;Look of the strip. primary: tabs in a bordered pill strip. secondary: flat row, selected tab underlined, on a white background. inner: the same underline on a transparent background, for a strip inside a page. The two underline variants also use the larger 44px tab.&#x22;,
  },
  showCount: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;Shows a result-count badge per tab, matched by queryName/wsQueryTab. A tab with a matched count of exactly 0 is disabled.&#x22;,
  },
  collapse: {
    type: '&#x22;unselected&#x22; | &#x22;never&#x22;',
    default: '&#x22;unselected&#x22;',
    description: &#x22;In a container narrower than 28rem (it needs a @container ancestor, else nothing folds), a tab with an icon that is not the selected one keeps the icon alone, its label stays for screen readers: more tabs fit before the rest goes to the menu. never keeps every label.&#x22;,
  },
  ariaLabel: {
    type: &#x22;string | undefined&#x22;,
    description: 'Accessible name of the tab list. Defaults to the translated &#x22;navbarTabs.tabs&#x22; — override when a page holds several tab lists.',
  },
}"
/>

No outputs — tab activation navigates through the Angular \`Router\` directly.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The overflow ('⋮') button doesn't respond to arrow keys the way the tabs do">
    Expected: \`Tabs\`/\`TabList\`/\`Tab\` (\`@sinequa/galactik\`) delegate ARIA roles, keyboard navigation and roving
    \`tabindex\` to \`@angular/aria/tabs\` via \`hostDirectives\` — but the "more" button is deliberately never
    registered as a \`Tab\`, so it does not participate in arrow-key navigation between tabs. It is still reachable:
    it is the last child of \`TabList\` (inside the same pill, not floating beside it) and opens its menu on click,
    Enter or Space.
  </Accordion>

  <Accordion title="My tabs keep their labels on a narrow container, or a tab loses its label where I did not expect">
    Folding is a container query and needs a \`@container\` ancestor (the width of the window does not count): without one,
    nothing folds. It only touches a tab that starts with an icon, so a tab whose route has no \`data.icon\` always keeps its
    label. To keep every label on purpose, set \`collapse="never"\`.
  </Accordion>

  <Accordion title="A tab shows a '0' badge instead of no badge at all">
    That only happens when its \`queryName\`/\`wsQueryTab\` genuinely matches the current result and the matched count
    is \`0\` — which also disables it. If you expected no badge instead, check the tab's \`data.queryName\` against
    the query the result actually came from; a mismatch shows no badge (not a \`0\` one), so a \`0\` badge is never a
    false positive.
  </Accordion>

  <Accordion title="Filters/sort disappear after switching tabs">
    Depends on the app-wide \`general.features.persistFiltersAcrossTabs\` flag. When it is off (the default), tab
    navigation replaces the query params from scratch — filters, sort, selected id and page are explicitly cleared. The search
    text (\`q\`) and the collection (\`b\`) are kept, so switching tab from a collection page stays within that collection.
    Turn the flag on to merge instead, keeping every param across a tab change.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Theme" href="/atomic-angular/theming-and-shell/theme">
    Register and apply a color theme, the other piece of the application shell.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:'`<navbar-tabs>` renders one tab per child route of a given router `path` — there is no tab list to pass in,\nonly a `data` object per route. The active tab tracks the current URL, and whatever doesn\'t fit collapses into\na "⋮" menu instead of clipping.'},{heading:`minimal-example`,content:"Renders nothing when `path` has no matching child routes in the router config."},{heading:`how-it-works`,content:"Selection is a two-way `model` (`selectedTab`) kept in sync with `currentPath()` **one-way only** — an effect\npushes `currentPath()` into `selectedTab`, never the reverse — so a click (which updates `selectedTab` before\nthe URL actually changes) is not immediately overwritten by that same effect."},{heading:`where-the-counts-and-the-persisted-filters-behavior-come-from`,content:"A tab shows no badge at all (not a `0` badge) unless its `queryName` matches the current result's query name;\nit is disabled only once the matched count is exactly `0` — in the visible bar and in the overflow menu alike."},{heading:`narrow-containers-collapse`,content:'When the tabs do not fit, the ones that do not go to the dropdown. On a container narrower than 28rem the tabs that are\nnot selected first keep their **icon alone** (their label stays for screen readers, the count badge stays visible), so more\nof them fit before the rest moves to the dropdown. That is `collapse="unselected"`, the default. `collapse="never"` keeps\nevery label.'},{heading:`narrow-containers-collapse`,content:"Folding is a container query: without a `@container` ancestor nothing folds. A tab folds only if it starts with an icon (the\n`icon` of its route's `data`): a tab with no icon keeps its label, whatever the width."},{heading:`migrating-from-notruncate`,content:"`noTruncate` and `minTabWidth` were removed: tabs are never cut with an ellipsis any more, a label reduced to a few letters\nsaid little. What used to be a truncated tab is now an icon, or goes to the dropdown."},{heading:`truncated-tabs-notruncatefalse`,content:`The tabs were cut with an ellipsis. Now the ones that are not selected keep their icon on a narrow container, and what does not
fit goes to the dropdown.`},{heading:`a-minimum-width-mintabwidth`,content:`There is no minimum width to set any more: a tab is as wide as its content, and a tab that folds is as wide as its icon.`},{heading:`full-labels-notruncatetrue-or-nothing`,content:`This was the default and it stays the look on a wide container. To keep every label on a narrow one as well, which is what the
tabs did before, opt out of folding.`},{heading:`options`,content:`<TypeTable
  type="{
  path: {
    type: &#x22;string&#x22;,
    default: '&#x22;search&#x22;',
    description: &#x22;Router path segment whose child routes become tabs. Each child's data (display, wsQueryTab, icon, queryName) configures the tab.&#x22;,
  },
  variant: {
    type: '&#x22;primary&#x22; | &#x22;secondary&#x22; | &#x22;inner&#x22;',
    default: '&#x22;primary&#x22;',
    description: &#x22;Look of the strip. primary: tabs in a bordered pill strip. secondary: flat row, selected tab underlined, on a white background. inner: the same underline on a transparent background, for a strip inside a page. The two underline variants also use the larger 44px tab.&#x22;,
  },
  showCount: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;Shows a result-count badge per tab, matched by queryName/wsQueryTab. A tab with a matched count of exactly 0 is disabled.&#x22;,
  },
  collapse: {
    type: '&#x22;unselected&#x22; | &#x22;never&#x22;',
    default: '&#x22;unselected&#x22;',
    description: &#x22;In a container narrower than 28rem (it needs a @container ancestor, else nothing folds), a tab with an icon that is not the selected one keeps the icon alone, its label stays for screen readers: more tabs fit before the rest goes to the menu. never keeps every label.&#x22;,
  },
  ariaLabel: {
    type: &#x22;string | undefined&#x22;,
    description: 'Accessible name of the tab list. Defaults to the translated &#x22;navbarTabs.tabs&#x22; — override when a page holds several tab lists.',
  },
}"
/>`},{heading:`options`,content:"No outputs — tab activation navigates through the Angular `Router` directly."},{heading:`pitfalls`,content:'Expected: `Tabs`/`TabList`/`Tab` (`@sinequa/galactik`) delegate ARIA roles, keyboard navigation and roving\n`tabindex` to `@angular/aria/tabs` via `hostDirectives` — but the "more" button is deliberately never\nregistered as a `Tab`, so it does not participate in arrow-key navigation between tabs. It is still reachable:\nit is the last child of `TabList` (inside the same pill, not floating beside it) and opens its menu on click,\nEnter or Space.'},{heading:`pitfalls`,content:'Folding is a container query and needs a `@container` ancestor (the width of the window does not count): without one,\nnothing folds. It only touches a tab that starts with an icon, so a tab whose route has no `data.icon` always keeps its\nlabel. To keep every label on purpose, set `collapse="never"`.'},{heading:`pitfalls`,content:"That only happens when its `queryName`/`wsQueryTab` genuinely matches the current result and the matched count\nis `0` — which also disables it. If you expected no badge instead, check the tab's `data.queryName` against\nthe query the result actually came from; a mismatch shows no badge (not a `0` one), so a `0` badge is never a\nfalse positive."},{heading:`pitfalls`,content:"Depends on the app-wide `general.features.persistFiltersAcrossTabs` flag. When it is off (the default), tab\nnavigation replaces the query params from scratch — filters, sort, selected id and page are explicitly cleared. The search\ntext (`q`) and the collection (`b`) are kept, so switching tab from a collection page stays within that collection.\nTurn the flag on to merge instead, keeping every param across a tab change."},{heading:`whats-next`,content:`Register and apply a color theme, the other piece of the application shell.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`where-the-counts-and-the-persisted-filters-behavior-come-from`,content:`Where the counts and the persisted-filters behavior come from`},{id:`narrow-containers-collapse`,content:"Narrow containers: `collapse`"},{id:`migrating-from-notruncate`,content:"Migrating from `noTruncate`"},{id:`truncated-tabs-notruncatefalse`,content:'Truncated tabs: `[noTruncate]="false"`'},{id:`a-minimum-width-mintabwidth`,content:"A minimum width: `minTabWidth`"},{id:`full-labels-notruncatetrue-or-nothing`,content:'Full labels: `[noTruncate]="true"` or nothing'},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:3,url:`#where-the-counts-and-the-persisted-filters-behavior-come-from`,title:(0,n.jsx)(n.Fragment,{children:`Where the counts and the persisted-filters behavior come from`})},{depth:2,url:`#narrow-containers-collapse`,title:(0,n.jsxs)(n.Fragment,{children:[`Narrow containers: `,(0,n.jsx)(`code`,{children:`collapse`})]})},{depth:3,url:`#migrating-from-notruncate`,title:(0,n.jsxs)(n.Fragment,{children:[`Migrating from `,(0,n.jsx)(`code`,{children:`noTruncate`})]})},{depth:3,url:`#truncated-tabs-notruncatefalse`,title:(0,n.jsxs)(n.Fragment,{children:[`Truncated tabs: `,(0,n.jsx)(`code`,{children:`[noTruncate]="false"`})]})},{depth:3,url:`#a-minimum-width-mintabwidth`,title:(0,n.jsxs)(n.Fragment,{children:[`A minimum width: `,(0,n.jsx)(`code`,{children:`minTabWidth`})]})},{depth:3,url:`#full-labels-notruncatetrue-or-nothing`,title:(0,n.jsxs)(n.Fragment,{children:[`Full labels: `,(0,n.jsx)(`code`,{children:`[noTruncate]="true"`}),` or nothing`]})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<navbar-tabs>`}),` renders one tab per child route of a given router `,(0,n.jsx)(t.code,{children:`path`}),` — there is no tab list to pass in,
only a `,(0,n.jsx)(t.code,{children:`data`}),` object per route. The active tab tracks the current URL, and whatever doesn't fit collapses into
a "⋮" menu instead of clipping.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`navbar-tabs-basic`,title:`Tabs generated from a router config`,children:(0,n.jsxs)(c,{value:`angular`,children:[(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`app.routes.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Routes } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/router"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` routes`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Routes`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  {`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    path: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"search"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    children: [`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      { path: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"all"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, data: { display: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"All"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, wsQueryTab: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"all"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, icon: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"far fa-globe"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` } },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      { path: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"documents"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, data: { display: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Documents"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, wsQueryTab: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"documents"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, icon: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"far fa-file-alt"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, queryName: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"documents-query"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` } },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      { path: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"people"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, data: { display: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"People"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, wsQueryTab: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"people"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, icon: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"far fa-user"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` } },`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    ],`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  },`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`];`})})]})})}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { NavbarTabsComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [NavbarTabsComponent],`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // Tabs come from the "search" route's children above — nothing else to pass.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<navbar-tabs path="search" [showCount]="true" />`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})]})}),`
`,(0,n.jsxs)(t.p,{children:[`Renders nothing when `,(0,n.jsx)(t.code,{children:`path`}),` has no matching child routes in the router config.`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 603.0664999999999 906.8999999999999" width="603.0664999999999" height="906.8999999999999" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="RouterConfig" data-to="InjectNav" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="read by" points="214.64066666666668,589.4 214.64066666666665,693.6999999999999 286.77524999999997,693.6999999999999 286.77524999999997,705.6999999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="InjectNav" data-to="NavbarTabsComponent" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="tabs / currentPath / searchText" points="315.00891666666666,742.5999999999999 315.00891666666666,846.8999999999999 273.12424999999996,846.8999999999999 273.12424999999996,858.8999999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="NavbarTabsComponent" data-to="TabList" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="renders" points="212.21091666666666,858.8999999999999 212.21091666666666,846.8999999999999 32.5,846.8999999999999 32.5,137.20000000000005 220.35614999999996,137.20000000000005 220.35614999999996,44.900000000000006" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="TabList" data-to="Overflow" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="one Tab per entry, overflowItem" points="237.93454999999997,44.900000000000006 237.93454999999997,149.20000000000005 144.1325,149.20000000000005 144.13249999999996,229.50000000000006" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Overflow" data-to="VisibleCount" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="count" points="144.13249999999996,266.4000000000001 144.13249999999996,382.7000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="VisibleCount" data-to="MoreTabs" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="144.13249999999996,419.6000000000001 144.1325,455.6000000000001 201.32166666666663,455.6000000000001 201.32166666666663,467.6000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="TabList" data-to="MoreButton" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="last item, overflowStop" points="255.51294999999996,44.900000000000006 255.51294999999996,80.9 349.315,80.9 349.315,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="MoreButton" data-to="MoreMenu" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="opens" points="349.315,198.10000000000002 349.31499999999994,314.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="MoreMenu" data-to="MoreTabs" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="lists" points="320.7108333333333,351.3 320.7108333333333,387.30000000000007 316.486,387.30000000000007 316.486,455.6000000000001 255.07199999999995,455.6000000000001 255.07199999999995,467.6000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="TabList" data-to="OnSelectTab" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="selectedTabChange" points="273.09135,44.900000000000006 273.09135,68.9 503.12749999999994,68.9 503.12749999999994,229.5" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="MoreMenu" data-to="NavigateToTab" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="MenuItem click" points="377.9191666666666,351.3 377.9191666666666,387.30000000000007 382.144,387.30000000000007 382.144,455.6000000000001 422.68949999999995,455.6000000000001 422.68949999999995,467.6000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="OnSelectTab" data-to="NavigateToTab" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="path changed?" points="503.12749999999994,266.40000000000003 503.12749999999994,455.6000000000001 466.80683333333326,455.6000000000001 466.80683333333326,467.6000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="NavigateToTab" data-to="RouterNav" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="444.74816666666663,504.50000000000006 444.74816666666663,552.5" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="RouterNav" data-to="InjectNav" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="NavigationEnd" points="444.74816666666663,589.4 444.74816666666663,693.6999999999999 343.2425833333333,693.6999999999999 343.2425833333333,705.6999999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="RouterConfig" data-to="InjectNav" data-label="read by">
  <rect x="187.64066666666665" y="632.4" width="53.884" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="214.58266666666665" y="647.55" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">read by</text>
</g>
<g class="edge-label" data-from="InjectNav" data-to="NavbarTabsComponent" data-label="tabs / currentPath / searchText">
  <rect x="233.00891666666666" y="785.5999999999999" width="163.77400000000003" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="314.89591666666666" y="800.7499999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">tabs / currentPath / searchText</text>
</g>
<g class="edge-label" data-from="NavbarTabsComponent" data-to="TabList" data-label="renders">
  <rect x="4" y="809.5999999999999" width="56.854" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="32.427" y="824.7499999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">renders</text>
</g>
<g class="edge-label" data-from="TabList" data-to="Overflow" data-label="one Tab per entry, overflowItem">
  <rect x="62.13249999999999" y="156.20000000000005" width="163.774" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="144.0195" y="171.35000000000005" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">one Tab per entry, overflowItem</text>
</g>
<g class="edge-label" data-from="Overflow" data-to="VisibleCount" data-label="count">
  <rect x="122.1325" y="309.4000000000001" width="43.786" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="144.0255" y="324.55000000000007" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">count</text>
</g>
<g class="edge-label" data-from="TabList" data-to="MoreButton" data-label="last item, overflowStop">
  <rect x="289.31500000000005" y="87.9" width="119.81800000000004" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="349.22400000000005" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">last item, overflowStop</text>
</g>
<g class="edge-label" data-from="MoreButton" data-to="MoreMenu" data-label="opens">
  <rect x="325.315" y="241.1" width="47.35" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="348.99" y="256.25" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">opens</text>
</g>
<g class="edge-label" data-from="MoreMenu" data-to="MoreTabs" data-label="lists">
  <rect x="297.986" y="394.30000000000007" width="36.658" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="316.315" y="409.45000000000005" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">lists</text>
</g>
<g class="edge-label" data-from="TabList" data-to="OnSelectTab" data-label="selectedTabChange">
  <rect x="446.12749999999994" y="156.2" width="113.878" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="503.06649999999996" y="171.35" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">selectedTabChange</text>
</g>
<g class="edge-label" data-from="MoreMenu" data-to="NavigateToTab" data-label="MenuItem click">
  <rect x="338.64399999999995" y="394.30000000000007" width="86.55400000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="381.92099999999994" y="409.45000000000005" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">MenuItem click</text>
</g>
<g class="edge-label" data-from="OnSelectTab" data-to="NavigateToTab" data-label="path changed?">
  <rect x="459.12749999999994" y="394.30000000000007" width="87.14800000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="502.70149999999995" y="409.45000000000005" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">path changed?</text>
</g>
<g class="edge-label" data-from="RouterNav" data-to="InjectNav" data-label="NavigationEnd">
  <rect x="401.24816666666663" y="632.4" width="86.554" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="444.5251666666666" y="647.55" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">NavigationEnd</text>
</g>
<g class="node" data-id="RouterConfig" data-label="Router config children of path" data-shape="rectangle">
  <rect x="109.19166666666666" y="552.5" width="210.898" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="214.64066666666668" y="570.95" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Router config children of path</text>
</g>
<g class="node" data-id="InjectNav" data-label="injectRouteNavigation" data-shape="rectangle">
  <rect x="230.30791666666664" y="705.6999999999999" width="169.402" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="315.00891666666666" y="724.15" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">injectRouteNavigation</text>
</g>
<g class="node" data-id="NavbarTabsComponent" data-label="NavbarTabsComponent" data-shape="rectangle">
  <rect x="151.29758333333334" y="858.8999999999999" width="182.73999999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="242.6675833333333" y="877.3499999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">NavbarTabsComponent</text>
</g>
<g class="node" data-id="TabList" data-label="TabList" data-shape="rectangle">
  <rect x="202.77774999999997" y="8" width="87.892" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="246.72374999999997" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">TabList</text>
</g>
<g class="node" data-id="Overflow" data-label="OverflowManagerDirective" data-shape="rectangle">
  <rect x="43.5" y="229.50000000000006" width="201.26499999999993" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="144.13249999999996" y="247.95000000000005" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">OverflowManagerDirective</text>
</g>
<g class="node" data-id="VisibleCount" data-label="visibleTabCount signal" data-shape="rectangle">
  <rect x="56.09699999999998" y="382.7000000000001" width="176.07099999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="144.13249999999996" y="401.1500000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">visibleTabCount signal</text>
</g>
<g class="node" data-id="MoreTabs" data-label="moreTabs computed" data-shape="rectangle">
  <rect x="147.57133333333329" y="467.6000000000001" width="161.251" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="228.1968333333333" y="486.05000000000007" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">moreTabs computed</text>
</g>
<g class="node" data-id="MoreButton" data-label="ellipsis more button" data-shape="rectangle">
  <rect x="272.765" y="161.2" width="153.10000000000002" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="349.315" y="179.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">ellipsis more button</text>
</g>
<g class="node" data-id="MoreMenu" data-label="Menu moreTabsMenu" data-shape="rectangle">
  <rect x="263.5025" y="314.40000000000003" width="171.62499999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="349.315" y="332.85" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Menu moreTabsMenu</text>
</g>
<g class="node" data-id="OnSelectTab" data-label="onSelectTab" data-shape="rectangle">
  <rect x="444.3614999999999" y="229.5" width="117.53200000000001" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="503.12749999999994" y="247.95" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">onSelectTab</text>
</g>
<g class="node" data-id="NavigateToTab" data-label="navigateToTab" data-shape="rectangle">
  <rect x="378.5721666666666" y="467.6000000000001" width="132.35199999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="444.7481666666666" y="486.05000000000007" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">navigateToTab</text>
</g>
<g class="node" data-id="RouterNav" data-label="Router navigate" data-shape="rectangle">
  <rect x="377.4606666666666" y="552.5" width="134.575" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="444.74816666666663" y="570.95" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Router navigate</text>
</g>
</svg>`,chart:`flowchart TD
    RouterConfig["Router config children of path"] -- read by --> InjectNav[injectRouteNavigation]
    InjectNav -- "tabs / currentPath / searchText" --> NavbarTabsComponent
    NavbarTabsComponent -- renders --> TabList
    TabList -- "one Tab per entry, overflowItem" --> Overflow[OverflowManagerDirective]
    Overflow -- count --> VisibleCount["visibleTabCount signal"]
    VisibleCount --> MoreTabs["moreTabs computed"]
    TabList -- "last item, overflowStop" --> MoreButton["ellipsis more button"]
    MoreButton -- opens --> MoreMenu["Menu moreTabsMenu"]
    MoreMenu -- lists --> MoreTabs
    TabList -- selectedTabChange --> OnSelectTab[onSelectTab]
    MoreMenu -- MenuItem click --> NavigateToTab[navigateToTab]
    OnSelectTab -- "path changed?" --> NavigateToTab
    NavigateToTab --> RouterNav["Router navigate"]
    RouterNav -- NavigationEnd --> InjectNav`}),`
`,(0,n.jsxs)(t.p,{children:[`Selection is a two-way `,(0,n.jsx)(t.code,{children:`model`}),` (`,(0,n.jsx)(t.code,{children:`selectedTab`}),`) kept in sync with `,(0,n.jsx)(t.code,{children:`currentPath()`}),` `,(0,n.jsx)(t.strong,{children:`one-way only`}),` — an effect
pushes `,(0,n.jsx)(t.code,{children:`currentPath()`}),` into `,(0,n.jsx)(t.code,{children:`selectedTab`}),`, never the reverse — so a click (which updates `,(0,n.jsx)(t.code,{children:`selectedTab`}),` before
the URL actually changes) is not immediately overwritten by that same effect.`]}),`
`,(0,n.jsx)(t.h3,{id:`where-the-counts-and-the-persisted-filters-behavior-come-from`,children:`Where the counts and the persisted-filters behavior come from`}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 756.7755 515.6000000000001" width="756.7755" height="515.6000000000001" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="QueryParamsStore" data-to="InjectNav" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="text, tab" points="86.773,56.900000000000006 86.77299999999998,149.2 228.48650000000004,149.2 228.48650000000004,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="ApplicationService" data-to="InjectNav" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="routerConfig" points="270.837,56.900000000000006 270.83700000000005,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="QueryService" data-to="InjectNav" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="result tabs, per-tab count" points="439.34,56.900000000000006 439.34,149.2 313.1875,149.2 313.1875,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="InjectNav" data-to="NavbarTabsComponent" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="tabs with count" points="242.60333333333335,198.10000000000002 242.60333333333335,234.10000000000002 191.402,234.10000000000002 191.40200000000002,314.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="AppStore" data-to="Persist" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="general features persistFiltersAcrossTabs" points="620.7260000000001,56.900000000000006 620.7260000000001,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Persist" data-to="QueryParamsHandling" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="merge vs replace" points="620.7260000000001,198.10000000000002 620.7260000000001,314.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="NavbarTabsComponent" data-to="Router" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="router navigate" points="191.40200000000002,351.3 191.402,455.6000000000001 257.17633333333333,455.6000000000001 257.17633333333333,467.6000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Router" data-to="InjectNav" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="NavigationEnd" points="284.4976666666667,467.6000000000001 284.4976666666667,455.6000000000001 350.272,455.6000000000001 350.272,387.30000000000007 299.0706666666667,387.30000000000007 299.0706666666667,198.10000000000002" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="QueryParamsStore" data-to="InjectNav" data-label="text, tab">
  <rect x="60.27299999999998" y="111.9" width="52.696" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="86.62099999999998" y="127.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">text, tab</text>
</g>
<g class="edge-label" data-from="ApplicationService" data-to="InjectNav" data-label="routerConfig">
  <rect x="231.83700000000002" y="87.9" width="77.05000000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="270.362" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">routerConfig</text>
</g>
<g class="edge-label" data-from="QueryService" data-to="InjectNav" data-label="result tabs, per-tab count">
  <rect x="372.84000000000003" y="87.9" width="132.88600000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="439.283" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">result tabs, per-tab count</text>
</g>
<g class="edge-label" data-from="InjectNav" data-to="NavbarTabsComponent" data-label="tabs with count">
  <rect x="148.402" y="241.1" width="85.36600000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="191.08499999999998" y="256.25" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">tabs with count</text>
</g>
<g class="edge-label" data-from="AppStore" data-to="Persist" data-label="general features persistFiltersAcrossTabs">
  <rect x="509.72600000000006" y="87.9" width="221.986" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="620.719" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">general features persistFiltersAcrossTabs</text>
</g>
<g class="edge-label" data-from="Persist" data-to="QueryParamsHandling" data-label="merge vs replace">
  <rect x="570.7260000000001" y="241.1" width="99.62200000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="620.5370000000001" y="256.25" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">merge vs replace</text>
</g>
<g class="edge-label" data-from="NavbarTabsComponent" data-to="Router" data-label="router navigate">
  <rect x="146.402" y="394.30000000000007" width="89.524" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="191.164" y="409.45000000000005" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">router navigate</text>
</g>
<g class="edge-label" data-from="Router" data-to="InjectNav" data-label="NavigationEnd">
  <rect x="306.772" y="394.30000000000007" width="86.554" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="350.049" y="409.45000000000005" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">NavigationEnd</text>
</g>
<g class="node" data-id="QueryParamsStore" data-label="QueryParamsStore" data-shape="rectangle">
  <rect x="8" y="20" width="157.546" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="86.773" y="38.45" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">QueryParamsStore</text>
</g>
<g class="node" data-id="InjectNav" data-label="injectRouteNavigation" data-shape="rectangle">
  <rect x="186.13600000000002" y="161.2" width="169.402" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="270.837" y="179.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">injectRouteNavigation</text>
</g>
<g class="node" data-id="ApplicationService" data-label="ApplicationService" data-shape="rectangle">
  <rect x="193.546" y="20" width="154.582" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="270.837" y="38.45" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">ApplicationService</text>
</g>
<g class="node" data-id="QueryService" data-label="QueryService" data-shape="rectangle">
  <rect x="376.128" y="20" width="126.424" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="439.34" y="38.45" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">QueryService</text>
</g>
<g class="node" data-id="NavbarTabsComponent" data-label="NavbarTabsComponent" data-shape="rectangle">
  <rect x="100.03200000000004" y="314.40000000000003" width="182.73999999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="191.40200000000002" y="332.85" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">NavbarTabsComponent</text>
</g>
<g class="node" data-id="AppStore" data-label="AppStore" data-shape="rectangle">
  <rect x="571.5930000000001" y="20" width="98.266" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="620.7260000000001" y="38.45" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">AppStore</text>
</g>
<g class="node" data-id="Persist" data-label="persistFiltersAcrossTabs computed" data-shape="rectangle">
  <rect x="492.6765000000001" y="161.2" width="256.099" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="620.7260000000001" y="179.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">persistFiltersAcrossTabs computed</text>
</g>
<g class="node" data-id="QueryParamsHandling" data-label="getQueryParamsHandling" data-shape="rectangle">
  <rect x="523.4280000000001" y="314.40000000000003" width="194.59599999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="620.7260000000001" y="332.85" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">getQueryParamsHandling</text>
</g>
<g class="node" data-id="Router" data-label="Router" data-shape="rectangle">
  <rect x="229.85500000000002" y="467.6000000000001" width="81.964" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="270.837" y="486.05000000000007" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Router</text>
</g>
</svg>`,chart:`flowchart TD
    QueryParamsStore -- "text, tab" --> InjectNav[injectRouteNavigation]
    ApplicationService -- routerConfig --> InjectNav
    QueryService -- "result tabs, per-tab count" --> InjectNav
    InjectNav -- "tabs with count" --> NavbarTabsComponent
    AppStore -- "general features persistFiltersAcrossTabs" --> Persist["persistFiltersAcrossTabs computed"]
    Persist -- "merge vs replace" --> QueryParamsHandling[getQueryParamsHandling]
    NavbarTabsComponent -- "router navigate" --> Router
    Router -- "NavigationEnd" --> InjectNav`}),`
`,(0,n.jsxs)(t.p,{children:[`A tab shows no badge at all (not a `,(0,n.jsx)(t.code,{children:`0`}),` badge) unless its `,(0,n.jsx)(t.code,{children:`queryName`}),` matches the current result's query name;
it is disabled only once the matched count is exactly `,(0,n.jsx)(t.code,{children:`0`}),` — in the visible bar and in the overflow menu alike.`]}),`
`,(0,n.jsxs)(t.h2,{id:`narrow-containers-collapse`,children:[`Narrow containers: `,(0,n.jsx)(t.code,{children:`collapse`})]}),`
`,(0,n.jsxs)(t.p,{children:[`When the tabs do not fit, the ones that do not go to the dropdown. On a container narrower than 28rem the tabs that are
not selected first keep their `,(0,n.jsx)(t.strong,{children:`icon alone`}),` (their label stays for screen readers, the count badge stays visible), so more
of them fit before the rest moves to the dropdown. That is `,(0,n.jsx)(t.code,{children:`collapse="unselected"`}),`, the default. `,(0,n.jsx)(t.code,{children:`collapse="never"`}),` keeps
every label.`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`<!-- the width is measured on this container: the page has to declare one -->`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`div`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"@container"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`navbar-tabs`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` path`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"search"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />                    `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`<!-- the tabs that are not selected fold to their icon under 28rem -->`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`navbar-tabs`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` path`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"search"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` collapse`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"never"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />   `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`<!-- every tab keeps its label -->`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`div`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`Folding is a container query: without a `,(0,n.jsx)(t.code,{children:`@container`}),` ancestor nothing folds. A tab folds only if it starts with an icon (the
`,(0,n.jsx)(t.code,{children:`icon`}),` of its route's `,(0,n.jsx)(t.code,{children:`data`}),`): a tab with no icon keeps its label, whatever the width.`]}),`
`,(0,n.jsxs)(t.h3,{id:`migrating-from-notruncate`,children:[`Migrating from `,(0,n.jsx)(t.code,{children:`noTruncate`})]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`noTruncate`}),` and `,(0,n.jsx)(t.code,{children:`minTabWidth`}),` were removed: tabs are never cut with an ellipsis any more, a label reduced to a few letters
said little. What used to be a truncated tab is now an icon, or goes to the dropdown.`]}),`
`,(0,n.jsxs)(t.h3,{id:`truncated-tabs-notruncatefalse`,children:[`Truncated tabs: `,(0,n.jsx)(t.code,{children:`[noTruncate]="false"`})]}),`
`,(0,n.jsx)(t.p,{children:`The tabs were cut with an ellipsis. Now the ones that are not selected keep their icon on a narrow container, and what does not
fit goes to the dropdown.`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`<!-- Before -->`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`navbar-tabs`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` path`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"search"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` [noTruncate]`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"false"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`<!-- Now: put the tabs in a @container, the default collapse="unselected" does the rest -->`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`div`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"@container"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`navbar-tabs`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` path`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"search"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`div`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,n.jsxs)(t.h3,{id:`a-minimum-width-mintabwidth`,children:[`A minimum width: `,(0,n.jsx)(t.code,{children:`minTabWidth`})]}),`
`,(0,n.jsx)(t.p,{children:`There is no minimum width to set any more: a tab is as wide as its content, and a tab that folds is as wide as its icon.`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`<!-- Before -->`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`navbar-tabs`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` path`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"search"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` [noTruncate]`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"false"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` minTabWidth`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"120px"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`<!-- Now: drop minTabWidth -->`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`div`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"@container"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`navbar-tabs`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` path`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"search"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`div`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,n.jsxs)(t.h3,{id:`full-labels-notruncatetrue-or-nothing`,children:[`Full labels: `,(0,n.jsx)(t.code,{children:`[noTruncate]="true"`}),` or nothing`]}),`
`,(0,n.jsx)(t.p,{children:`This was the default and it stays the look on a wide container. To keep every label on a narrow one as well, which is what the
tabs did before, opt out of folding.`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`<!-- Before: the default, or the explicit value -->`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`navbar-tabs`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` path`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"search"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`navbar-tabs`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` path`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"search"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` [noTruncate]`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"true"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`<!-- Now: drop noTruncate, and keep every label on a narrow container with collapse="never" -->`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`div`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"@container"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`navbar-tabs`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` path`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"search"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` collapse`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"never"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`div`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{path:{type:`string`,default:`"search"`,description:`Router path segment whose child routes become tabs. Each child's data (display, wsQueryTab, icon, queryName) configures the tab.`},variant:{type:`"primary" | "secondary" | "inner"`,default:`"primary"`,description:`Look of the strip. primary: tabs in a bordered pill strip. secondary: flat row, selected tab underlined, on a white background. inner: the same underline on a transparent background, for a strip inside a page. The two underline variants also use the larger 44px tab.`},showCount:{type:`boolean`,default:`true`,description:`Shows a result-count badge per tab, matched by queryName/wsQueryTab. A tab with a matched count of exactly 0 is disabled.`},collapse:{type:`"unselected" | "never"`,default:`"unselected"`,description:`In a container narrower than 28rem (it needs a @container ancestor, else nothing folds), a tab with an icon that is not the selected one keeps the icon alone, its label stays for screen readers: more tabs fit before the rest goes to the menu. never keeps every label.`},ariaLabel:{type:`string | undefined`,description:`Accessible name of the tab list. Defaults to the translated "navbarTabs.tabs" — override when a page holds several tab lists.`}}}),`
`,(0,n.jsxs)(t.p,{children:[`No outputs — tab activation navigates through the Angular `,(0,n.jsx)(t.code,{children:`Router`}),` directly.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`The overflow ('⋮') button doesn't respond to arrow keys the way the tabs do`,children:(0,n.jsxs)(t.p,{children:[`Expected: `,(0,n.jsx)(t.code,{children:`Tabs`}),`/`,(0,n.jsx)(t.code,{children:`TabList`}),`/`,(0,n.jsx)(t.code,{children:`Tab`}),` (`,(0,n.jsx)(t.code,{children:`@sinequa/galactik`}),`) delegate ARIA roles, keyboard navigation and roving
`,(0,n.jsx)(t.code,{children:`tabindex`}),` to `,(0,n.jsx)(t.code,{children:`@angular/aria/tabs`}),` via `,(0,n.jsx)(t.code,{children:`hostDirectives`}),` — but the "more" button is deliberately never
registered as a `,(0,n.jsx)(t.code,{children:`Tab`}),`, so it does not participate in arrow-key navigation between tabs. It is still reachable:
it is the last child of `,(0,n.jsx)(t.code,{children:`TabList`}),` (inside the same pill, not floating beside it) and opens its menu on click,
Enter or Space.`]})}),(0,n.jsx)(r,{title:`My tabs keep their labels on a narrow container, or a tab loses its label where I did not expect`,children:(0,n.jsxs)(t.p,{children:[`Folding is a container query and needs a `,(0,n.jsx)(t.code,{children:`@container`}),` ancestor (the width of the window does not count): without one,
nothing folds. It only touches a tab that starts with an icon, so a tab whose route has no `,(0,n.jsx)(t.code,{children:`data.icon`}),` always keeps its
label. To keep every label on purpose, set `,(0,n.jsx)(t.code,{children:`collapse="never"`}),`.`]})}),(0,n.jsx)(r,{title:`A tab shows a '0' badge instead of no badge at all`,children:(0,n.jsxs)(t.p,{children:[`That only happens when its `,(0,n.jsx)(t.code,{children:`queryName`}),`/`,(0,n.jsx)(t.code,{children:`wsQueryTab`}),` genuinely matches the current result and the matched count
is `,(0,n.jsx)(t.code,{children:`0`}),` — which also disables it. If you expected no badge instead, check the tab's `,(0,n.jsx)(t.code,{children:`data.queryName`}),` against
the query the result actually came from; a mismatch shows no badge (not a `,(0,n.jsx)(t.code,{children:`0`}),` one), so a `,(0,n.jsx)(t.code,{children:`0`}),` badge is never a
false positive.`]})}),(0,n.jsx)(r,{title:`Filters/sort disappear after switching tabs`,children:(0,n.jsxs)(t.p,{children:[`Depends on the app-wide `,(0,n.jsx)(t.code,{children:`general.features.persistFiltersAcrossTabs`}),` flag. When it is off (the default), tab
navigation replaces the query params from scratch — filters, sort, selected id and page are explicitly cleared. The search
text (`,(0,n.jsx)(t.code,{children:`q`}),`) and the collection (`,(0,n.jsx)(t.code,{children:`b`}),`) are kept, so switching tab from a collection page stays within that collection.
Turn the flag on to merge instead, keeping every param across a tab change.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(a,{title:`Theme`,href:`/atomic-angular/theming-and-shell/theme`,children:(0,n.jsx)(t.p,{children:`Register and apply a color theme, the other piece of the application shell.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};