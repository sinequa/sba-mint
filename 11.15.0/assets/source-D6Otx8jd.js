import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Tabs`,description:`A thin Tailwind styling layer over Angular's official @angular/aria/tabs primitives — roles, focus and keyboard navigation come entirely from Angular.`,icon:`SquareStack`},i=`

\`Tabs\` is a thin styling layer over Angular's official ARIA tabs primitives (\`@angular/aria/tabs\`).\r
\`TabsComponent\`, \`TabListComponent\`, \`TabComponent\` and \`TabPanelComponent\` each apply the matching\r
\`@angular/aria/tabs\` directive as a host directive — roles, focus management, keyboard navigation and ARIA\r
attributes are entirely delegated to \`@angular/aria\`; galactik only contributes visual variants and classes.

## Minimal example [#minimal-example]

\`TabsComponent\` ships **no default layout classes** — always add your own\r
(\`flex flex-col\` for stacked tabs above panels, \`flex flex-row\` for side-by-side vertical tabs).

<CodeSample id="tabs-basic" title="Three tabs, stacked above their panels">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";\r
    import { TabsComponent, TabListComponent, TabComponent, TabPanelComponent } from "@sinequa/galactik";\r
\r
    @Component({\r
      selector: "app-tabs-example",\r
      imports: [TabsComponent, TabListComponent, TabComponent, TabPanelComponent],\r
      template: \`\r
        <Tabs class="flex flex-col">\r
          <TabList selectedTab="overview" (selectedTabChange)="current = $event">\r
            <Tab value="overview">Overview</Tab>\r
            <Tab value="activity">Activity</Tab>\r
          </TabList>\r
\r
          <div class="rounded-b-md border border-t-0 p-3">\r
            <TabPanel value="overview">Overview panel.</TabPanel>\r
            <TabPanel value="activity">Activity panel.</TabPanel>\r
          </div>\r
        </Tabs>\r
      \`,\r
    })\r
    export class TabsExampleComponent {\r
      current = "overview";\r
    }
    \`\`\`
  </Lang>
</CodeSample>

\`selectedTab\` on \`TabList\` sets the initially active tab; selection then becomes user-driven, or bind\r
\`[(selectedTab)]\` for full two-way control from the host.

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 446.9459166666667 1128.2&#x22; width=&#x22;446.9459166666667&#x22; height=&#x22;1128.2&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;User&#x22; data-to=&#x22;Tab&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;click / arrow keys&#x22; points=&#x22;112.32783333333334,44.900000000000006 112.32783333333334,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Tab&#x22; data-to=&#x22;TabList&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;roving focus / selection&#x22; points=&#x22;112.32783333333334,198.10000000000002 112.32783333333337,314.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;TabList&#x22; data-to=&#x22;Pattern&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;selectionMode follow/explicit&#x22; points=&#x22;126.97650000000004,351.3 126.97650000000003,467.6000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Pattern&#x22; data-to=&#x22;SelectedTab&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;updates&#x22; points=&#x22;126.97650000000003,518.5 126.97650000000002,634.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;SelectedTab&#x22; data-to=&#x22;Host&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;selectedTabChange&#x22; points=&#x22;99.47650000000002,799.8 99.47650000000002,835.8 75.28750000000002,835.8 75.28750000000002,916.0999999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Tabs&#x22; data-to=&#x22;TabList&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;264.89133333333336,290.4 264.89133333333336,302.4 126.97650000000004,302.4 126.97650000000004,314.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Tabs&#x22; data-to=&#x22;TabPanel1&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;264.89133333333336,290.4 264.89133333333336,302.4 257.4199166666667,302.4 257.4199166666667,916.0999999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;SelectedTab&#x22; data-to=&#x22;TabPanel1&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;matches value&#x22; points=&#x22;154.47650000000002,799.8 154.47650000000002,835.8 191.2449166666667,835.8 191.2449166666667,904.0999999999999 240.79525000000004,904.0999999999999 240.79525000000004,916.0999999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;TabPanel1&#x22; data-to=&#x22;Class&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;visible() true/false&#x22; points=&#x22;240.79525000000004,952.9999999999999 240.79525000000004,988.9999999999999 167.6109166666667,988.9999999999999 167.6109166666667,1069.3&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;TabPanel1&#x22; data-to=&#x22;Deferred&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;preserveContent&#x22; points=&#x22;274.0445833333334,952.9999999999999 274.0445833333334,988.9999999999999 347.2289166666667,988.9999999999999 347.2289166666667,1069.3&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;User&#x22; data-to=&#x22;Tab&#x22; data-label=&#x22;click / arrow keys&#x22;>
  <rect x=&#x22;61.82783333333335&#x22; y=&#x22;87.9&#x22; width=&#x22;100.81000000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;112.23283333333336&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>click / arrow keys</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Tab&#x22; data-to=&#x22;TabList&#x22; data-label=&#x22;roving focus / selection&#x22;>
  <rect x=&#x22;49.32783333333336&#x22; y=&#x22;241.1&#x22; width=&#x22;125.75800000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;112.20683333333336&#x22; y=&#x22;256.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>roving focus / selection</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;TabList&#x22; data-to=&#x22;Pattern&#x22; data-label=&#x22;selectionMode follow/explicit&#x22;>
  <rect x=&#x22;50.976500000000016&#x22; y=&#x22;394.30000000000007&#x22; width=&#x22;151.3&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;126.62650000000002&#x22; y=&#x22;409.45000000000005&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>selectionMode follow/explicit</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Pattern&#x22; data-to=&#x22;SelectedTab&#x22; data-label=&#x22;updates&#x22;>
  <rect x=&#x22;98.97650000000002&#x22; y=&#x22;561.5&#x22; width=&#x22;55.666000000000004&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;126.80950000000001&#x22; y=&#x22;576.65&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>updates</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;SelectedTab&#x22; data-to=&#x22;Host&#x22; data-label=&#x22;selectedTabChange&#x22;>
  <rect x=&#x22;18.287500000000016&#x22; y=&#x22;842.8&#x22; width=&#x22;113.878&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;75.22650000000002&#x22; y=&#x22;857.9499999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>selectedTabChange</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;SelectedTab&#x22; data-to=&#x22;TabPanel1&#x22; data-label=&#x22;matches value&#x22;>
  <rect x=&#x22;148.7449166666667&#x22; y=&#x22;842.8&#x22; width=&#x22;84.772&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;191.1309166666667&#x22; y=&#x22;857.9499999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>matches value</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;TabPanel1&#x22; data-to=&#x22;Class&#x22; data-label=&#x22;visible() true/false&#x22;>
  <rect x=&#x22;117.11091666666672&#x22; y=&#x22;995.9999999999999&#x22; width=&#x22;100.81000000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;167.51591666666673&#x22; y=&#x22;1011.1499999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>visible() true/false</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;TabPanel1&#x22; data-to=&#x22;Deferred&#x22; data-label=&#x22;preserveContent&#x22;>
  <rect x=&#x22;297.7289166666667&#x22; y=&#x22;995.9999999999999&#x22; width=&#x22;98.43400000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;346.9459166666667&#x22; y=&#x22;1011.1499999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>preserveContent</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;User&#x22; data-label=&#x22;User&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;76.53283333333334&#x22; y=&#x22;8&#x22; width=&#x22;71.59&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;112.32783333333334&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>User</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Tab&#x22; data-label=&#x22;Tab&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;79.49683333333334&#x22; y=&#x22;161.2&#x22; width=&#x22;65.662&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;112.32783333333334&#x22; y=&#x22;179.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Tab</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;TabList&#x22; data-label=&#x22;TabList&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;83.03050000000005&#x22; y=&#x22;314.40000000000003&#x22; width=&#x22;87.892&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;126.97650000000004&#x22; y=&#x22;332.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>TabList</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Pattern&#x22; data-label=&#x22;@angular/aria/tabs pattern&#x22; data-shape=&#x22;cylinder&#x22;>
  <rect x=&#x22;28.567000000000036&#x22; y=&#x22;474.6000000000001&#x22; width=&#x22;196.819&#x22; height=&#x22;36.900000000000006&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;none&#x22; />
  <line x1=&#x22;28.567000000000036&#x22; y1=&#x22;474.6000000000001&#x22; x2=&#x22;28.567000000000036&#x22; y2=&#x22;511.5000000000001&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;225.38600000000002&#x22; y1=&#x22;474.6000000000001&#x22; x2=&#x22;225.38600000000002&#x22; y2=&#x22;511.5000000000001&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <ellipse cx=&#x22;126.97650000000003&#x22; cy=&#x22;511.5000000000001&#x22; rx=&#x22;98.4095&#x22; ry=&#x22;7&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <ellipse cx=&#x22;126.97650000000003&#x22; cy=&#x22;474.6000000000001&#x22; rx=&#x22;98.4095&#x22; ry=&#x22;7&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;126.97650000000003&#x22; y=&#x22;493.05000000000007&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>@angular/aria/tabs pattern</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;SelectedTab&#x22; data-label=&#x22;selectedTab model&#x22; data-shape=&#x22;circle&#x22;>
  <circle cx=&#x22;126.97650000000002&#x22; cy=&#x22;717.3&#x22; r=&#x22;82.5&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;126.97650000000002&#x22; y=&#x22;717.3&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>selectedTab model</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Host&#x22; data-label=&#x22;Host component&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;916.0999999999999&#x22; width=&#x22;134.57500000000002&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;75.28750000000001&#x22; y=&#x22;934.55&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Host component</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Tabs&#x22; data-label=&#x22;Tabs container&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;199.08583333333337&#x22; y=&#x22;253.5&#x22; width=&#x22;131.611&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;264.89133333333336&#x22; y=&#x22;271.95&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Tabs container</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;TabPanel1&#x22; data-label=&#x22;TabPanel&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;207.5459166666667&#x22; y=&#x22;916.0999999999999&#x22; width=&#x22;99.748&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;257.4199166666667&#x22; y=&#x22;934.55&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>TabPanel</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Class&#x22; data-label=&#x22;[class.hidden]&#x22; data-shape=&#x22;subroutine&#x22;>
  <rect x=&#x22;105.1399166666667&#x22; y=&#x22;1069.3&#x22; width=&#x22;124.94200000000001&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;113.1399166666667&#x22; y1=&#x22;1069.3&#x22; x2=&#x22;113.1399166666667&#x22; y2=&#x22;1106.2&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;222.0819166666667&#x22; y1=&#x22;1069.3&#x22; x2=&#x22;222.0819166666667&#x22; y2=&#x22;1106.2&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;167.6109166666667&#x22; y=&#x22;1087.75&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>[class.hidden]</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Deferred&#x22; data-label=&#x22;DeferredContentAware&#x22; data-shape=&#x22;cylinder&#x22;>
  <rect x=&#x22;258.0819166666667&#x22; y=&#x22;1076.3&#x22; width=&#x22;178.29399999999998&#x22; height=&#x22;36.900000000000006&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;none&#x22; />
  <line x1=&#x22;258.0819166666667&#x22; y1=&#x22;1076.3&#x22; x2=&#x22;258.0819166666667&#x22; y2=&#x22;1113.2&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;436.3759166666667&#x22; y1=&#x22;1076.3&#x22; x2=&#x22;436.3759166666667&#x22; y2=&#x22;1113.2&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <ellipse cx=&#x22;347.2289166666667&#x22; cy=&#x22;1113.2&#x22; rx=&#x22;89.14699999999999&#x22; ry=&#x22;7&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <ellipse cx=&#x22;347.2289166666667&#x22; cy=&#x22;1076.3&#x22; rx=&#x22;89.14699999999999&#x22; ry=&#x22;7&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;347.2289166666667&#x22; y=&#x22;1094.75&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>DeferredContentAware</text>
</g>
</svg>"
  chart="flowchart TD\r
    User -- click / arrow keys --> Tab[Tab]\r
    Tab -- roving focus / selection --> TabList[TabList]\r
    TabList -- selectionMode follow/explicit --> Pattern[(&#x22;@angular/aria/tabs pattern&#x22;)]\r
    Pattern -- updates --> SelectedTab((&#x22;selectedTab model&#x22;))\r
    SelectedTab -- selectedTabChange --> Host[Host component]\r
    Tabs[Tabs container] --> TabList\r
    Tabs --> TabPanel1[TabPanel]\r
    SelectedTab -- matches value --> TabPanel1\r
    TabPanel1 -- visible() true/false --> Class[[&#x22;[class.hidden]&#x22;]]\r
    TabPanel1 -- preserveContent --> Deferred[(&#x22;DeferredContentAware&#x22;)]"
/>

\`selectionMode="follow"\` (default) activates a tab as soon as focus reaches it — best for stateless content.\r
\`selectionMode="explicit"\` only highlights the tab on focus; the user must press \`Space\`/\`Enter\` to activate\r
it — best when activation is expensive (a network fetch, a heavy render).

## Recipes [#recipes]

### Narrow containers: the list adapts [#narrow-containers-the-list-adapts]

With no \`orientation\`, \`TabList\` follows the width of **its container** (a sidebar, a dialog, a column — not the window):\r
horizontal while every tab fits on one row, vertical when they no longer do, and back to horizontal as soon as the\r
container is wide enough. Labels wrap, no tab is truncated or hidden, and \`aria-orientation\` and the arrow keys\r
(Left/Right ↔ Up/Down) always match what is drawn. Focus and selection are kept across the switch.

<CodeSample id="tabs-adaptive" title="A list that turns vertical in a narrow container">
  <Lang value="angular">
    \`\`\`ts title="adaptive-tabs.component.ts"
    import { Component } from "@angular/core";\r
    import { TabsComponent, TabListComponent, TabComponent, TabPanelComponent } from "@sinequa/galactik";\r
\r
    @Component({\r
      selector: "app-adaptive-tabs",\r
      imports: [TabsComponent, TabListComponent, TabComponent, TabPanelComponent],\r
      template: \`\r
        <Tabs class="flex flex-col gap-2">\r
          <TabList variant="secondary" aria-label="Case sections" selectedTab="info">\r
            <Tab variant="secondary" value="info">Information</Tab>\r
            <Tab variant="secondary" value="history">History</Tab>\r
            <Tab variant="secondary" value="documents">Attached documents</Tab>\r
          </TabList>\r
          <TabPanel value="info">Information panel.</TabPanel>\r
          <TabPanel value="history">History panel.</TabPanel>\r
          <TabPanel value="documents">Documents panel.</TabPanel>\r
        </Tabs>\r
      \`,\r
    })\r
    export class AdaptiveTabsComponent {}
    \`\`\`
  </Lang>
</CodeSample>

Give the list an accessible name (\`aria-label\`). \`layout="fixed"\` restores the former rendering — one row, labels\r
truncated — for a toolbar that must stay on one line.

### Forcing an orientation [#forcing-an-orientation]

Set \`orientation="vertical"\` (or \`"horizontal"\`) on \`TabList\` to keep it whatever the width: the list never adapts.\r
For vertical tabs, switch the wrapping \`Tabs\` to a row layout so the list and panels sit side by side. Arrow-key\r
navigation switches to Up/Down. A forced horizontal list lets its labels wrap in a narrow container.

<CodeSample id="tabs-vertical" title="Vertical tabs, side by side with their panels">
  <Lang value="angular">
    \`\`\`ts title="vertical-tabs.component.ts"
    import { Component } from "@angular/core";\r
    import { TabsComponent, TabListComponent, TabComponent, TabPanelComponent } from "@sinequa/galactik";\r
\r
    @Component({\r
      selector: "app-vertical-tabs",\r
      imports: [TabsComponent, TabListComponent, TabComponent, TabPanelComponent],\r
      template: \`\r
        <Tabs class="flex flex-row">\r
          <TabList orientation="vertical" variant="secondary" selectedTab="general" class="min-w-40 border-r">\r
            <Tab variant="secondary" value="general">General</Tab>\r
            <Tab variant="secondary" value="advanced">Advanced</Tab>\r
          </TabList>\r
\r
          <div class="grow p-3">\r
            <TabPanel value="general">General settings.</TabPanel>\r
            <TabPanel value="advanced">Advanced settings.</TabPanel>\r
          </div>\r
        </Tabs>\r
      \`,\r
    })\r
    export class VerticalTabsComponent {}
    \`\`\`
  </Lang>
</CodeSample>

### Icons that fold on a narrow container [#icons-that-fold-on-a-narrow-container]

Opt in with \`collapse="unselected"\`: a \`Tab\` that starts with an icon and is not the selected one then keeps **the icon alone**\r
when its container is narrower than 28rem; its label stays in the DOM for screen readers, and a badge stays visible. The\r
selected tab keeps its label, so the row still says where you are. The default is \`never\` — no label is hidden, since a\r
folded label is only available to assistive technology: put the icon first, the label in a \`<span>\`.

<CodeSample id="tabs-collapse" title="Tabs that fold to their icon in a narrow container">
  <Lang value="angular">
    \`\`\`ts title="folding-tabs.component.ts"
    import { Component } from "@angular/core";\r
    import { TabsComponent, TabListComponent, TabComponent, TabPanelComponent, BadgeComponent, FoldersIcon, CrownIcon, EyeIcon } from "@sinequa/galactik";\r
\r
    @Component({\r
      selector: "app-folding-tabs",\r
      imports: [TabsComponent, TabListComponent, TabComponent, TabPanelComponent, BadgeComponent, FoldersIcon, CrownIcon, EyeIcon],\r
      template: \`\r
        <!-- the container is what the width is measured on: it is the page's job to declare one -->\r
        <div class="@container">\r
          <Tabs class="flex flex-col">\r
            <TabList variant="inner" selectedTab="all" collapse="unselected">\r
              <Tab value="all"><folders-icon /><span>All</span><Badge variant="number" size="xs">12</Badge></Tab>\r
              <Tab value="owned"><crown-icon /><span>Owned</span><Badge variant="number" size="xs">3</Badge></Tab>\r
              <Tab value="shared"><eye-icon /><span>Shared</span><Badge variant="number" size="xs">9</Badge></Tab>\r
            </TabList>\r
            <TabPanel value="all">Every workspace.</TabPanel>\r
            <TabPanel value="owned">The ones you own.</TabPanel>\r
            <TabPanel value="shared">The ones shared with you.</TabPanel>\r
          </Tabs>\r
        </div>\r
      \`,\r
    })\r
    export class FoldingTabsComponent {}
    \`\`\`
  </Lang>
</CodeSample>

Folding needs a \`@container\` ancestor (Tailwind's container query): without one the query never matches and every tab keeps\r
its label. \`collapse="never"\` (the default) keeps every label; a \`Tab\` can override its list with its own \`collapse\`.\r
A tab folds only if its **first** child is an icon: a trailing icon, a close button for example, does not count.

### Preserving panel content, and disabled tabs [#preserving-panel-content-and-disabled-tabs]

Set \`preserveContent\` on a \`TabPanel\` to keep it mounted (merely hidden via \`.hidden\`) while inactive —\r
useful for forms that must retain user input. \`softDisabled\` on \`TabList\` (default \`true\`) keeps a\r
\`disabled\` tab reachable by keyboard even though it cannot be activated.

\`\`\`html
<TabPanel value="form" preserveContent>\r
  <input placeholder="Stateful — survives tab switches" />\r
</TabPanel>\r
\r
<Tab value="billing" disabled>Billing</Tab>
\`\`\`

## Options [#options]

<TypeTable
  type="{\r
  &#x22;TabList.variant&#x22;: { type: '&#x22;primary&#x22; | &#x22;secondary&#x22; | &#x22;inner&#x22;', default: '&#x22;primary&#x22;', description: &#x22;Visual style, pairs with Tab's own variant.&#x22; },\r
  &#x22;TabList.selectionMode&#x22;: { type: '&#x22;follow&#x22; | &#x22;explicit&#x22;', default: '&#x22;follow&#x22;', description: &#x22;Whether keyboard focus auto-activates the tab.&#x22; },\r
  &#x22;TabList.selectedTab&#x22;: { type: &#x22;string | undefined&#x22;, description: &#x22;Model. Two-way bindable with [(selectedTab)].&#x22; },\r
  &#x22;TabList.softDisabled&#x22;: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Disabled tabs remain keyboard-reachable when true.&#x22; },\r
  &#x22;TabList.orientation&#x22;: { type: '&#x22;horizontal&#x22; | &#x22;vertical&#x22; | undefined', description: &#x22;Forces the layout direction, the arrow-key axis and aria-orientation. Absent, the list adapts to the width of its container.&#x22; },\r
  &#x22;TabList.layout&#x22;: { type: '&#x22;auto&#x22; | &#x22;fixed&#x22;', default: '&#x22;auto&#x22;', description: &#x22;fixed restores the former rendering: one row, labels truncated (noTruncate exempts a tab).&#x22; },\r
  &#x22;Tab.value&#x22;: { type: &#x22;string&#x22;, description: &#x22;Required. Identifier matching a TabPanel.&#x22; },\r
  &#x22;Tab.variant&#x22;: { type: '&#x22;primary&#x22; | &#x22;secondary&#x22; | &#x22;inner&#x22;', default: '&#x22;primary&#x22;', description: &#x22;Visual style of the tab, pairs with the TabList's variant.&#x22; },\r
  &#x22;Tab.size&#x22;: { type: '&#x22;sm&#x22; | &#x22;md&#x22;', default: '&#x22;md&#x22;', description: &#x22;Height: sm (24px) or md (36px, 44px on a touch screen).&#x22; },\r
  &#x22;Tab.noTruncate&#x22;: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: 'With layout=&#x22;fixed&#x22; only: keeps the label whole instead of truncating it.' },\r
  &#x22;TabList.collapse&#x22;: { type: '&#x22;unselected&#x22; | &#x22;never&#x22;', default: '&#x22;never&#x22;', description: &#x22;In a container narrower than 28rem, a tab that starts with an icon and is not selected keeps the icon alone (the label stays for screen readers). \`never\` keeps every label. Needs a \`@container\` ancestor.&#x22; },\r
  &#x22;Tab.collapse&#x22;: { type: '&#x22;unselected&#x22; | &#x22;never&#x22; | undefined', description: &#x22;Overrides the \`collapse\` of the \`TabList\` for this tab. Absent, the list decides.&#x22; },\r
  &#x22;TabPanel.value&#x22;: { type: &#x22;string&#x22;, description: &#x22;Required. Identifier matching a Tab.&#x22; },\r
  &#x22;TabPanel.preserveContent&#x22;: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Keeps the panel rendered (hidden via .hidden) while inactive.&#x22; },\r
  &#x22;TabPanel.tabindex&#x22;: { type: &#x22;number | undefined&#x22;, description: &#x22;The panel's tab stop while visible (hidden: always -1). Absent, @angular/aria decides (0). Set tabindex=\\&#x22;-1\\&#x22; when the content is reachable on its own (listbox, form, link), so Tab does not stop on an empty panel.&#x22; },\r
}"
/>

\`--tab-max-width\` (fallback \`100%\`) caps a tab's label width on any ancestor. Under \`layout="fixed"\`, \`noTruncate\`\r
exempts a single tab from the truncation.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="My tabs do not fold to their icon any more">
    Folding is opt-in since the list adapts to its container: set \`collapse="unselected"\` on the \`TabList\`. It is a container query:\r
    it needs a \`@container\` ancestor (the width of the window does not count), and it only touches a \`Tab\` whose first child is\r
    an icon and whose label is a \`<span>\`. A folded label is only read by assistive technology, so prefer the adaptive layout.
  </Accordion>

  <Accordion title="My tabs turn vertical (or wrap) where I wanted a single row">
    With no \`orientation\` the list goes vertical when its tabs no longer fit on one row of their container. Set\r
    \`orientation="horizontal"\` to keep it horizontal (labels then wrap), or \`layout="fixed"\` for the former one-row, truncated\r
    rendering.
  </Accordion>

  <Accordion title="Tabs render with no spacing between the list and the panels, or panels overlap the list">
    \`TabsComponent\` applies **no default layout classes at all**. Always add\r
    \`class="flex flex-col"\` (stacked) or \`class="flex flex-row"\` (side by side) yourself.
  </Accordion>

  <Accordion title="ARIA attributes set by hand on Tabs/TabList/Tab/TabPanel have no visible effect, or conflict">
    Don't add ARIA attributes manually on any of these — the underlying \`@angular/aria/tabs\` host directives\r
    already manage \`role\`, \`aria-controls\`, \`aria-labelledby\`, \`aria-orientation\` and the roving \`tabindex\`.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Sidebar" href="/galactik/navigation/sidebar">
    A navigation panel that composes many of the same accessibility patterns.
  </Card>

  <Card title="List" href="/galactik/display/list">
    Another @angular/aria-backed composite widget, for selecting rows instead of switching panels.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`Tabs` is a thin styling layer over Angular's official ARIA tabs primitives (`@angular/aria/tabs`).\r\n`TabsComponent`, `TabListComponent`, `TabComponent` and `TabPanelComponent` each apply the matching\r\n`@angular/aria/tabs` directive as a host directive — roles, focus management, keyboard navigation and ARIA\r\nattributes are entirely delegated to `@angular/aria`; galactik only contributes visual variants and classes."},{heading:`minimal-example`,content:"`TabsComponent` ships **no default layout classes** — always add your own\r\n(`flex flex-col` for stacked tabs above panels, `flex flex-row` for side-by-side vertical tabs)."},{heading:`minimal-example`,content:"`selectedTab` on `TabList` sets the initially active tab; selection then becomes user-driven, or bind\r\n`[(selectedTab)]` for full two-way control from the host."},{heading:`how-it-works`,content:'`selectionMode="follow"` (default) activates a tab as soon as focus reaches it — best for stateless content.\r\n`selectionMode="explicit"` only highlights the tab on focus; the user must press `Space`/`Enter` to activate\r\nit — best when activation is expensive (a network fetch, a heavy render).'},{heading:`narrow-containers-the-list-adapts`,content:"With no `orientation`, `TabList` follows the width of **its container** (a sidebar, a dialog, a column — not the window):\r\nhorizontal while every tab fits on one row, vertical when they no longer do, and back to horizontal as soon as the\r\ncontainer is wide enough. Labels wrap, no tab is truncated or hidden, and `aria-orientation` and the arrow keys\r\n(Left/Right ↔ Up/Down) always match what is drawn. Focus and selection are kept across the switch."},{heading:`narrow-containers-the-list-adapts`,content:'Give the list an accessible name (`aria-label`). `layout="fixed"` restores the former rendering — one row, labels\r\ntruncated — for a toolbar that must stay on one line.'},{heading:`forcing-an-orientation`,content:'Set `orientation="vertical"` (or `"horizontal"`) on `TabList` to keep it whatever the width: the list never adapts.\r\nFor vertical tabs, switch the wrapping `Tabs` to a row layout so the list and panels sit side by side. Arrow-key\r\nnavigation switches to Up/Down. A forced horizontal list lets its labels wrap in a narrow container.'},{heading:`icons-that-fold-on-a-narrow-container`,content:'Opt in with `collapse="unselected"`: a `Tab` that starts with an icon and is not the selected one then keeps **the icon alone**\r\nwhen its container is narrower than 28rem; its label stays in the DOM for screen readers, and a badge stays visible. The\r\nselected tab keeps its label, so the row still says where you are. The default is `never` — no label is hidden, since a\r\nfolded label is only available to assistive technology: put the icon first, the label in a `<span>`.'},{heading:`icons-that-fold-on-a-narrow-container`,content:'Folding needs a `@container` ancestor (Tailwind\'s container query): without one the query never matches and every tab keeps\r\nits label. `collapse="never"` (the default) keeps every label; a `Tab` can override its list with its own `collapse`.\r\nA tab folds only if its **first** child is an icon: a trailing icon, a close button for example, does not count.'},{heading:`preserving-panel-content-and-disabled-tabs`,content:"Set `preserveContent` on a `TabPanel` to keep it mounted (merely hidden via `.hidden`) while inactive —\r\nuseful for forms that must retain user input. `softDisabled` on `TabList` (default `true`) keeps a\r\n`disabled` tab reachable by keyboard even though it cannot be activated."},{heading:`options`,content:`<TypeTable
  type="{\r
  &#x22;TabList.variant&#x22;: { type: '&#x22;primary&#x22; | &#x22;secondary&#x22; | &#x22;inner&#x22;', default: '&#x22;primary&#x22;', description: &#x22;Visual style, pairs with Tab's own variant.&#x22; },\r
  &#x22;TabList.selectionMode&#x22;: { type: '&#x22;follow&#x22; | &#x22;explicit&#x22;', default: '&#x22;follow&#x22;', description: &#x22;Whether keyboard focus auto-activates the tab.&#x22; },\r
  &#x22;TabList.selectedTab&#x22;: { type: &#x22;string | undefined&#x22;, description: &#x22;Model. Two-way bindable with [(selectedTab)].&#x22; },\r
  &#x22;TabList.softDisabled&#x22;: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Disabled tabs remain keyboard-reachable when true.&#x22; },\r
  &#x22;TabList.orientation&#x22;: { type: '&#x22;horizontal&#x22; | &#x22;vertical&#x22; | undefined', description: &#x22;Forces the layout direction, the arrow-key axis and aria-orientation. Absent, the list adapts to the width of its container.&#x22; },\r
  &#x22;TabList.layout&#x22;: { type: '&#x22;auto&#x22; | &#x22;fixed&#x22;', default: '&#x22;auto&#x22;', description: &#x22;fixed restores the former rendering: one row, labels truncated (noTruncate exempts a tab).&#x22; },\r
  &#x22;Tab.value&#x22;: { type: &#x22;string&#x22;, description: &#x22;Required. Identifier matching a TabPanel.&#x22; },\r
  &#x22;Tab.variant&#x22;: { type: '&#x22;primary&#x22; | &#x22;secondary&#x22; | &#x22;inner&#x22;', default: '&#x22;primary&#x22;', description: &#x22;Visual style of the tab, pairs with the TabList's variant.&#x22; },\r
  &#x22;Tab.size&#x22;: { type: '&#x22;sm&#x22; | &#x22;md&#x22;', default: '&#x22;md&#x22;', description: &#x22;Height: sm (24px) or md (36px, 44px on a touch screen).&#x22; },\r
  &#x22;Tab.noTruncate&#x22;: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: 'With layout=&#x22;fixed&#x22; only: keeps the label whole instead of truncating it.' },\r
  &#x22;TabList.collapse&#x22;: { type: '&#x22;unselected&#x22; | &#x22;never&#x22;', default: '&#x22;never&#x22;', description: &#x22;In a container narrower than 28rem, a tab that starts with an icon and is not selected keeps the icon alone (the label stays for screen readers). \`never\` keeps every label. Needs a \`@container\` ancestor.&#x22; },\r
  &#x22;Tab.collapse&#x22;: { type: '&#x22;unselected&#x22; | &#x22;never&#x22; | undefined', description: &#x22;Overrides the \`collapse\` of the \`TabList\` for this tab. Absent, the list decides.&#x22; },\r
  &#x22;TabPanel.value&#x22;: { type: &#x22;string&#x22;, description: &#x22;Required. Identifier matching a Tab.&#x22; },\r
  &#x22;TabPanel.preserveContent&#x22;: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Keeps the panel rendered (hidden via .hidden) while inactive.&#x22; },\r
  &#x22;TabPanel.tabindex&#x22;: { type: &#x22;number | undefined&#x22;, description: &#x22;The panel's tab stop while visible (hidden: always -1). Absent, @angular/aria decides (0). Set tabindex=\\&#x22;-1\\&#x22; when the content is reachable on its own (listbox, form, link), so Tab does not stop on an empty panel.&#x22; },\r
}"
/>`},{heading:`options`,content:'`--tab-max-width` (fallback `100%`) caps a tab\'s label width on any ancestor. Under `layout="fixed"`, `noTruncate`\r\nexempts a single tab from the truncation.'},{heading:`pitfalls`,content:'Folding is opt-in since the list adapts to its container: set `collapse="unselected"` on the `TabList`. It is a container query:\r\nit needs a `@container` ancestor (the width of the window does not count), and it only touches a `Tab` whose first child is\r\nan icon and whose label is a `<span>`. A folded label is only read by assistive technology, so prefer the adaptive layout.'},{heading:`pitfalls`,content:'With no `orientation` the list goes vertical when its tabs no longer fit on one row of their container. Set\r\n`orientation="horizontal"` to keep it horizontal (labels then wrap), or `layout="fixed"` for the former one-row, truncated\r\nrendering.'},{heading:`pitfalls`,content:'`TabsComponent` applies **no default layout classes at all**. Always add\r\n`class="flex flex-col"` (stacked) or `class="flex flex-row"` (side by side) yourself.'},{heading:`pitfalls`,content:"Don't add ARIA attributes manually on any of these — the underlying `@angular/aria/tabs` host directives\r\nalready manage `role`, `aria-controls`, `aria-labelledby`, `aria-orientation` and the roving `tabindex`."},{heading:`whats-next`,content:`A navigation panel that composes many of the same accessibility patterns.`},{heading:`whats-next`,content:`Another @angular/aria-backed composite widget, for selecting rows instead of switching panels.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`narrow-containers-the-list-adapts`,content:`Narrow containers: the list adapts`},{id:`forcing-an-orientation`,content:`Forcing an orientation`},{id:`icons-that-fold-on-a-narrow-container`,content:`Icons that fold on a narrow container`},{id:`preserving-panel-content-and-disabled-tabs`,content:`Preserving panel content, and disabled tabs`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#narrow-containers-the-list-adapts`,title:(0,n.jsx)(n.Fragment,{children:`Narrow containers: the list adapts`})},{depth:3,url:`#forcing-an-orientation`,title:(0,n.jsx)(n.Fragment,{children:`Forcing an orientation`})},{depth:3,url:`#icons-that-fold-on-a-narrow-container`,title:(0,n.jsx)(n.Fragment,{children:`Icons that fold on a narrow container`})},{depth:3,url:`#preserving-panel-content-and-disabled-tabs`,title:(0,n.jsx)(n.Fragment,{children:`Preserving panel content, and disabled tabs`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Tabs`}),` is a thin styling layer over Angular's official ARIA tabs primitives (`,(0,n.jsx)(t.code,{children:`@angular/aria/tabs`}),`).\r
`,(0,n.jsx)(t.code,{children:`TabsComponent`}),`, `,(0,n.jsx)(t.code,{children:`TabListComponent`}),`, `,(0,n.jsx)(t.code,{children:`TabComponent`}),` and `,(0,n.jsx)(t.code,{children:`TabPanelComponent`}),` each apply the matching\r
`,(0,n.jsx)(t.code,{children:`@angular/aria/tabs`}),` directive as a host directive — roles, focus management, keyboard navigation and ARIA\r
attributes are entirely delegated to `,(0,n.jsx)(t.code,{children:`@angular/aria`}),`; galactik only contributes visual variants and classes.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`TabsComponent`}),` ships `,(0,n.jsx)(t.strong,{children:`no default layout classes`}),` — always add your own\r
(`,(0,n.jsx)(t.code,{children:`flex flex-col`}),` for stacked tabs above panels, `,(0,n.jsx)(t.code,{children:`flex flex-row`}),` for side-by-side vertical tabs).`]}),`
`,(0,n.jsx)(s,{id:`tabs-basic`,title:`Three tabs, stacked above their panels`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { TabsComponent, TabListComponent, TabComponent, TabPanelComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"app-tabs-example"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [TabsComponent, TabListComponent, TabComponent, TabPanelComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <Tabs class="flex flex-col">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <TabList selectedTab="overview" (selectedTabChange)="current = $event">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <Tab value="overview">Overview</Tab>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <Tab value="activity">Activity</Tab>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </TabList>`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <div class="rounded-b-md border border-t-0 p-3">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <TabPanel value="overview">Overview panel.</TabPanel>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <TabPanel value="activity">Activity panel.</TabPanel>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </div>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </Tabs>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` TabsExampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  current`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "overview"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`selectedTab`}),` on `,(0,n.jsx)(t.code,{children:`TabList`}),` sets the initially active tab; selection then becomes user-driven, or bind\r
`,(0,n.jsx)(t.code,{children:`[(selectedTab)]`}),` for full two-way control from the host.`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 446.9459166666667 1128.2" width="446.9459166666667" height="1128.2" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="User" data-to="Tab" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="click / arrow keys" points="112.32783333333334,44.900000000000006 112.32783333333334,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Tab" data-to="TabList" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="roving focus / selection" points="112.32783333333334,198.10000000000002 112.32783333333337,314.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="TabList" data-to="Pattern" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="selectionMode follow/explicit" points="126.97650000000004,351.3 126.97650000000003,467.6000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Pattern" data-to="SelectedTab" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="updates" points="126.97650000000003,518.5 126.97650000000002,634.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="SelectedTab" data-to="Host" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="selectedTabChange" points="99.47650000000002,799.8 99.47650000000002,835.8 75.28750000000002,835.8 75.28750000000002,916.0999999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Tabs" data-to="TabList" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="264.89133333333336,290.4 264.89133333333336,302.4 126.97650000000004,302.4 126.97650000000004,314.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Tabs" data-to="TabPanel1" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="264.89133333333336,290.4 264.89133333333336,302.4 257.4199166666667,302.4 257.4199166666667,916.0999999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="SelectedTab" data-to="TabPanel1" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="matches value" points="154.47650000000002,799.8 154.47650000000002,835.8 191.2449166666667,835.8 191.2449166666667,904.0999999999999 240.79525000000004,904.0999999999999 240.79525000000004,916.0999999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="TabPanel1" data-to="Class" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="visible() true/false" points="240.79525000000004,952.9999999999999 240.79525000000004,988.9999999999999 167.6109166666667,988.9999999999999 167.6109166666667,1069.3" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="TabPanel1" data-to="Deferred" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="preserveContent" points="274.0445833333334,952.9999999999999 274.0445833333334,988.9999999999999 347.2289166666667,988.9999999999999 347.2289166666667,1069.3" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="User" data-to="Tab" data-label="click / arrow keys">
  <rect x="61.82783333333335" y="87.9" width="100.81000000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="112.23283333333336" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">click / arrow keys</text>
</g>
<g class="edge-label" data-from="Tab" data-to="TabList" data-label="roving focus / selection">
  <rect x="49.32783333333336" y="241.1" width="125.75800000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="112.20683333333336" y="256.25" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">roving focus / selection</text>
</g>
<g class="edge-label" data-from="TabList" data-to="Pattern" data-label="selectionMode follow/explicit">
  <rect x="50.976500000000016" y="394.30000000000007" width="151.3" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="126.62650000000002" y="409.45000000000005" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">selectionMode follow/explicit</text>
</g>
<g class="edge-label" data-from="Pattern" data-to="SelectedTab" data-label="updates">
  <rect x="98.97650000000002" y="561.5" width="55.666000000000004" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="126.80950000000001" y="576.65" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">updates</text>
</g>
<g class="edge-label" data-from="SelectedTab" data-to="Host" data-label="selectedTabChange">
  <rect x="18.287500000000016" y="842.8" width="113.878" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="75.22650000000002" y="857.9499999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">selectedTabChange</text>
</g>
<g class="edge-label" data-from="SelectedTab" data-to="TabPanel1" data-label="matches value">
  <rect x="148.7449166666667" y="842.8" width="84.772" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="191.1309166666667" y="857.9499999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">matches value</text>
</g>
<g class="edge-label" data-from="TabPanel1" data-to="Class" data-label="visible() true/false">
  <rect x="117.11091666666672" y="995.9999999999999" width="100.81000000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="167.51591666666673" y="1011.1499999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">visible() true/false</text>
</g>
<g class="edge-label" data-from="TabPanel1" data-to="Deferred" data-label="preserveContent">
  <rect x="297.7289166666667" y="995.9999999999999" width="98.43400000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="346.9459166666667" y="1011.1499999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">preserveContent</text>
</g>
<g class="node" data-id="User" data-label="User" data-shape="rectangle">
  <rect x="76.53283333333334" y="8" width="71.59" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="112.32783333333334" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">User</text>
</g>
<g class="node" data-id="Tab" data-label="Tab" data-shape="rectangle">
  <rect x="79.49683333333334" y="161.2" width="65.662" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="112.32783333333334" y="179.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Tab</text>
</g>
<g class="node" data-id="TabList" data-label="TabList" data-shape="rectangle">
  <rect x="83.03050000000005" y="314.40000000000003" width="87.892" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="126.97650000000004" y="332.85" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">TabList</text>
</g>
<g class="node" data-id="Pattern" data-label="@angular/aria/tabs pattern" data-shape="cylinder">
  <rect x="28.567000000000036" y="474.6000000000001" width="196.819" height="36.900000000000006" fill="var(--_node-fill)" stroke="none" />
  <line x1="28.567000000000036" y1="474.6000000000001" x2="28.567000000000036" y2="511.5000000000001" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="225.38600000000002" y1="474.6000000000001" x2="225.38600000000002" y2="511.5000000000001" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <ellipse cx="126.97650000000003" cy="511.5000000000001" rx="98.4095" ry="7" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <ellipse cx="126.97650000000003" cy="474.6000000000001" rx="98.4095" ry="7" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="126.97650000000003" y="493.05000000000007" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">@angular/aria/tabs pattern</text>
</g>
<g class="node" data-id="SelectedTab" data-label="selectedTab model" data-shape="circle">
  <circle cx="126.97650000000002" cy="717.3" r="82.5" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="126.97650000000002" y="717.3" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">selectedTab model</text>
</g>
<g class="node" data-id="Host" data-label="Host component" data-shape="rectangle">
  <rect x="8" y="916.0999999999999" width="134.57500000000002" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="75.28750000000001" y="934.55" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Host component</text>
</g>
<g class="node" data-id="Tabs" data-label="Tabs container" data-shape="rectangle">
  <rect x="199.08583333333337" y="253.5" width="131.611" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="264.89133333333336" y="271.95" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Tabs container</text>
</g>
<g class="node" data-id="TabPanel1" data-label="TabPanel" data-shape="rectangle">
  <rect x="207.5459166666667" y="916.0999999999999" width="99.748" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="257.4199166666667" y="934.55" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">TabPanel</text>
</g>
<g class="node" data-id="Class" data-label="[class.hidden]" data-shape="subroutine">
  <rect x="105.1399166666667" y="1069.3" width="124.94200000000001" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="113.1399166666667" y1="1069.3" x2="113.1399166666667" y2="1106.2" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="222.0819166666667" y1="1069.3" x2="222.0819166666667" y2="1106.2" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="167.6109166666667" y="1087.75" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">[class.hidden]</text>
</g>
<g class="node" data-id="Deferred" data-label="DeferredContentAware" data-shape="cylinder">
  <rect x="258.0819166666667" y="1076.3" width="178.29399999999998" height="36.900000000000006" fill="var(--_node-fill)" stroke="none" />
  <line x1="258.0819166666667" y1="1076.3" x2="258.0819166666667" y2="1113.2" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="436.3759166666667" y1="1076.3" x2="436.3759166666667" y2="1113.2" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <ellipse cx="347.2289166666667" cy="1113.2" rx="89.14699999999999" ry="7" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <ellipse cx="347.2289166666667" cy="1076.3" rx="89.14699999999999" ry="7" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="347.2289166666667" y="1094.75" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">DeferredContentAware</text>
</g>
</svg>`,chart:`flowchart TD\r
    User -- click / arrow keys --> Tab[Tab]\r
    Tab -- roving focus / selection --> TabList[TabList]\r
    TabList -- selectionMode follow/explicit --> Pattern[("@angular/aria/tabs pattern")]\r
    Pattern -- updates --> SelectedTab(("selectedTab model"))\r
    SelectedTab -- selectedTabChange --> Host[Host component]\r
    Tabs[Tabs container] --> TabList\r
    Tabs --> TabPanel1[TabPanel]\r
    SelectedTab -- matches value --> TabPanel1\r
    TabPanel1 -- visible() true/false --> Class[["[class.hidden]"]]\r
    TabPanel1 -- preserveContent --> Deferred[("DeferredContentAware")]`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`selectionMode="follow"`}),` (default) activates a tab as soon as focus reaches it — best for stateless content.\r
`,(0,n.jsx)(t.code,{children:`selectionMode="explicit"`}),` only highlights the tab on focus; the user must press `,(0,n.jsx)(t.code,{children:`Space`}),`/`,(0,n.jsx)(t.code,{children:`Enter`}),` to activate\r
it — best when activation is expensive (a network fetch, a heavy render).`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`narrow-containers-the-list-adapts`,children:`Narrow containers: the list adapts`}),`
`,(0,n.jsxs)(t.p,{children:[`With no `,(0,n.jsx)(t.code,{children:`orientation`}),`, `,(0,n.jsx)(t.code,{children:`TabList`}),` follows the width of `,(0,n.jsx)(t.strong,{children:`its container`}),` (a sidebar, a dialog, a column — not the window):\r
horizontal while every tab fits on one row, vertical when they no longer do, and back to horizontal as soon as the\r
container is wide enough. Labels wrap, no tab is truncated or hidden, and `,(0,n.jsx)(t.code,{children:`aria-orientation`}),` and the arrow keys\r
(Left/Right ↔ Up/Down) always match what is drawn. Focus and selection are kept across the switch.`]}),`
`,(0,n.jsx)(s,{id:`tabs-adaptive`,title:`A list that turns vertical in a narrow container`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`adaptive-tabs.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { TabsComponent, TabListComponent, TabComponent, TabPanelComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"app-adaptive-tabs"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [TabsComponent, TabListComponent, TabComponent, TabPanelComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <Tabs class="flex flex-col gap-2">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <TabList variant="secondary" aria-label="Case sections" selectedTab="info">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <Tab variant="secondary" value="info">Information</Tab>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <Tab variant="secondary" value="history">History</Tab>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <Tab variant="secondary" value="documents">Attached documents</Tab>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </TabList>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <TabPanel value="info">Information panel.</TabPanel>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <TabPanel value="history">History panel.</TabPanel>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <TabPanel value="documents">Documents panel.</TabPanel>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </Tabs>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` AdaptiveTabsComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Give the list an accessible name (`,(0,n.jsx)(t.code,{children:`aria-label`}),`). `,(0,n.jsx)(t.code,{children:`layout="fixed"`}),` restores the former rendering — one row, labels\r
truncated — for a toolbar that must stay on one line.`]}),`
`,(0,n.jsx)(t.h3,{id:`forcing-an-orientation`,children:`Forcing an orientation`}),`
`,(0,n.jsxs)(t.p,{children:[`Set `,(0,n.jsx)(t.code,{children:`orientation="vertical"`}),` (or `,(0,n.jsx)(t.code,{children:`"horizontal"`}),`) on `,(0,n.jsx)(t.code,{children:`TabList`}),` to keep it whatever the width: the list never adapts.\r
For vertical tabs, switch the wrapping `,(0,n.jsx)(t.code,{children:`Tabs`}),` to a row layout so the list and panels sit side by side. Arrow-key\r
navigation switches to Up/Down. A forced horizontal list lets its labels wrap in a narrow container.`]}),`
`,(0,n.jsx)(s,{id:`tabs-vertical`,title:`Vertical tabs, side by side with their panels`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`vertical-tabs.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { TabsComponent, TabListComponent, TabComponent, TabPanelComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"app-vertical-tabs"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [TabsComponent, TabListComponent, TabComponent, TabPanelComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <Tabs class="flex flex-row">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <TabList orientation="vertical" variant="secondary" selectedTab="general" class="min-w-40 border-r">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <Tab variant="secondary" value="general">General</Tab>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <Tab variant="secondary" value="advanced">Advanced</Tab>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </TabList>`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <div class="grow p-3">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <TabPanel value="general">General settings.</TabPanel>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <TabPanel value="advanced">Advanced settings.</TabPanel>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </div>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </Tabs>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` VerticalTabsComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`icons-that-fold-on-a-narrow-container`,children:`Icons that fold on a narrow container`}),`
`,(0,n.jsxs)(t.p,{children:[`Opt in with `,(0,n.jsx)(t.code,{children:`collapse="unselected"`}),`: a `,(0,n.jsx)(t.code,{children:`Tab`}),` that starts with an icon and is not the selected one then keeps `,(0,n.jsx)(t.strong,{children:`the icon alone`}),`\r
when its container is narrower than 28rem; its label stays in the DOM for screen readers, and a badge stays visible. The\r
selected tab keeps its label, so the row still says where you are. The default is `,(0,n.jsx)(t.code,{children:`never`}),` — no label is hidden, since a\r
folded label is only available to assistive technology: put the icon first, the label in a `,(0,n.jsx)(t.code,{children:`<span>`}),`.`]}),`
`,(0,n.jsx)(s,{id:`tabs-collapse`,title:`Tabs that fold to their icon in a narrow container`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`folding-tabs.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { TabsComponent, TabListComponent, TabComponent, TabPanelComponent, BadgeComponent, FoldersIcon, CrownIcon, EyeIcon } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"app-folding-tabs"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [TabsComponent, TabListComponent, TabComponent, TabPanelComponent, BadgeComponent, FoldersIcon, CrownIcon, EyeIcon],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <!-- the container is what the width is measured on: it is the page's job to declare one -->`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div class="@container">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <Tabs class="flex flex-col">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <TabList variant="inner" selectedTab="all" collapse="unselected">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <Tab value="all"><folders-icon /><span>All</span><Badge variant="number" size="xs">12</Badge></Tab>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <Tab value="owned"><crown-icon /><span>Owned</span><Badge variant="number" size="xs">3</Badge></Tab>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <Tab value="shared"><eye-icon /><span>Shared</span><Badge variant="number" size="xs">9</Badge></Tab>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </TabList>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <TabPanel value="all">Every workspace.</TabPanel>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <TabPanel value="owned">The ones you own.</TabPanel>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <TabPanel value="shared">The ones shared with you.</TabPanel>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </Tabs>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` FoldingTabsComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Folding needs a `,(0,n.jsx)(t.code,{children:`@container`}),` ancestor (Tailwind's container query): without one the query never matches and every tab keeps\r
its label. `,(0,n.jsx)(t.code,{children:`collapse="never"`}),` (the default) keeps every label; a `,(0,n.jsx)(t.code,{children:`Tab`}),` can override its list with its own `,(0,n.jsx)(t.code,{children:`collapse`}),`.\r
A tab folds only if its `,(0,n.jsx)(t.strong,{children:`first`}),` child is an icon: a trailing icon, a close button for example, does not count.`]}),`
`,(0,n.jsx)(t.h3,{id:`preserving-panel-content-and-disabled-tabs`,children:`Preserving panel content, and disabled tabs`}),`
`,(0,n.jsxs)(t.p,{children:[`Set `,(0,n.jsx)(t.code,{children:`preserveContent`}),` on a `,(0,n.jsx)(t.code,{children:`TabPanel`}),` to keep it mounted (merely hidden via `,(0,n.jsx)(t.code,{children:`.hidden`}),`) while inactive —\r
useful for forms that must retain user input. `,(0,n.jsx)(t.code,{children:`softDisabled`}),` on `,(0,n.jsx)(t.code,{children:`TabList`}),` (default `,(0,n.jsx)(t.code,{children:`true`}),`) keeps a\r
`,(0,n.jsx)(t.code,{children:`disabled`}),` tab reachable by keyboard even though it cannot be activated.`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`},children:`TabPanel`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` value`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"form"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` preserveContent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`input`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` placeholder`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Stateful — survives tab switches"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`},children:`TabPanel`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`},children:`Tab`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` value`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"billing"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` disabled`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>Billing</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`},children:`Tab`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{"TabList.variant":{type:`"primary" | "secondary" | "inner"`,default:`"primary"`,description:`Visual style, pairs with Tab's own variant.`},"TabList.selectionMode":{type:`"follow" | "explicit"`,default:`"follow"`,description:`Whether keyboard focus auto-activates the tab.`},"TabList.selectedTab":{type:`string | undefined`,description:`Model. Two-way bindable with [(selectedTab)].`},"TabList.softDisabled":{type:`boolean`,default:`true`,description:`Disabled tabs remain keyboard-reachable when true.`},"TabList.orientation":{type:`"horizontal" | "vertical" | undefined`,description:`Forces the layout direction, the arrow-key axis and aria-orientation. Absent, the list adapts to the width of its container.`},"TabList.layout":{type:`"auto" | "fixed"`,default:`"auto"`,description:`fixed restores the former rendering: one row, labels truncated (noTruncate exempts a tab).`},"Tab.value":{type:`string`,description:`Required. Identifier matching a TabPanel.`},"Tab.variant":{type:`"primary" | "secondary" | "inner"`,default:`"primary"`,description:`Visual style of the tab, pairs with the TabList's variant.`},"Tab.size":{type:`"sm" | "md"`,default:`"md"`,description:`Height: sm (24px) or md (36px, 44px on a touch screen).`},"Tab.noTruncate":{type:`boolean`,default:`false`,description:`With layout="fixed" only: keeps the label whole instead of truncating it.`},"TabList.collapse":{type:`"unselected" | "never"`,default:`"never"`,description:"In a container narrower than 28rem, a tab that starts with an icon and is not selected keeps the icon alone (the label stays for screen readers). `never` keeps every label. Needs a `@container` ancestor."},"Tab.collapse":{type:`"unselected" | "never" | undefined`,description:"Overrides the `collapse` of the `TabList` for this tab. Absent, the list decides."},"TabPanel.value":{type:`string`,description:`Required. Identifier matching a Tab.`},"TabPanel.preserveContent":{type:`boolean`,default:`false`,description:`Keeps the panel rendered (hidden via .hidden) while inactive.`},"TabPanel.tabindex":{type:`number | undefined`,description:`The panel's tab stop while visible (hidden: always -1). Absent, @angular/aria decides (0). Set tabindex="-1" when the content is reachable on its own (listbox, form, link), so Tab does not stop on an empty panel.`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`--tab-max-width`}),` (fallback `,(0,n.jsx)(t.code,{children:`100%`}),`) caps a tab's label width on any ancestor. Under `,(0,n.jsx)(t.code,{children:`layout="fixed"`}),`, `,(0,n.jsx)(t.code,{children:`noTruncate`}),`\r
exempts a single tab from the truncation.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`My tabs do not fold to their icon any more`,children:(0,n.jsxs)(t.p,{children:[`Folding is opt-in since the list adapts to its container: set `,(0,n.jsx)(t.code,{children:`collapse="unselected"`}),` on the `,(0,n.jsx)(t.code,{children:`TabList`}),`. It is a container query:\r
it needs a `,(0,n.jsx)(t.code,{children:`@container`}),` ancestor (the width of the window does not count), and it only touches a `,(0,n.jsx)(t.code,{children:`Tab`}),` whose first child is\r
an icon and whose label is a `,(0,n.jsx)(t.code,{children:`<span>`}),`. A folded label is only read by assistive technology, so prefer the adaptive layout.`]})}),(0,n.jsx)(r,{title:`My tabs turn vertical (or wrap) where I wanted a single row`,children:(0,n.jsxs)(t.p,{children:[`With no `,(0,n.jsx)(t.code,{children:`orientation`}),` the list goes vertical when its tabs no longer fit on one row of their container. Set\r
`,(0,n.jsx)(t.code,{children:`orientation="horizontal"`}),` to keep it horizontal (labels then wrap), or `,(0,n.jsx)(t.code,{children:`layout="fixed"`}),` for the former one-row, truncated\r
rendering.`]})}),(0,n.jsx)(r,{title:`Tabs render with no spacing between the list and the panels, or panels overlap the list`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`TabsComponent`}),` applies `,(0,n.jsx)(t.strong,{children:`no default layout classes at all`}),`. Always add\r
`,(0,n.jsx)(t.code,{children:`class="flex flex-col"`}),` (stacked) or `,(0,n.jsx)(t.code,{children:`class="flex flex-row"`}),` (side by side) yourself.`]})}),(0,n.jsx)(r,{title:`ARIA attributes set by hand on Tabs/TabList/Tab/TabPanel have no visible effect, or conflict`,children:(0,n.jsxs)(t.p,{children:[`Don't add ARIA attributes manually on any of these — the underlying `,(0,n.jsx)(t.code,{children:`@angular/aria/tabs`}),` host directives\r
already manage `,(0,n.jsx)(t.code,{children:`role`}),`, `,(0,n.jsx)(t.code,{children:`aria-controls`}),`, `,(0,n.jsx)(t.code,{children:`aria-labelledby`}),`, `,(0,n.jsx)(t.code,{children:`aria-orientation`}),` and the roving `,(0,n.jsx)(t.code,{children:`tabindex`}),`.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`Sidebar`,href:`/galactik/navigation/sidebar`,children:(0,n.jsx)(t.p,{children:`A navigation panel that composes many of the same accessibility patterns.`})}),(0,n.jsx)(a,{title:`List`,href:`/galactik/display/list`,children:(0,n.jsx)(t.p,{children:`Another @angular/aria-backed composite widget, for selecting rows instead of switching panels.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};