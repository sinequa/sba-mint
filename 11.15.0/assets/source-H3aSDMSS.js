import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Sinequa in 5 minutes`,description:`The seven backend concepts every example in this documentation relies on, for developers who have never touched Sinequa.`,icon:`Compass`},i=`

You do not need to administer Sinequa to build an interface on it, but you do need to know what the words mean.
Seven concepts cover everything in this documentation. None of them is a client-side idea — they all describe
things configured on the server, which is exactly why they keep appearing in your code.

## The shape of the system [#the-shape-of-the-system]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 580.761 564.6&#x22; width=&#x22;580.761&#x22; height=&#x22;564.6&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<g class=&#x22;subgraph&#x22; data-id=&#x22;server&#x22; data-label=&#x22;Sinequa server&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;167.2&#x22; width=&#x22;394.358&#x22; height=&#x22;331.40000000000003&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_group-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <rect x=&#x22;8&#x22; y=&#x22;167.2&#x22; width=&#x22;394.358&#x22; height=&#x22;28&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_group-hdr)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;20&#x22; y=&#x22;181.2&#x22; font-size=&#x22;12&#x22; font-weight=&#x22;600&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;4.199999999999999&#x22;>Sinequa server</text>
</g>
<polyline class=&#x22;edge&#x22; data-from=&#x22;client&#x22; data-to=&#x22;app&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;GET api/v1/app&#x22; points=&#x22;325.24725,44.900000000000006 325.24725,80.9 259.984,80.9 259.984,149.2 271.34950000000003,149.2 271.3495,211.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;client&#x22; data-to=&#x22;ws&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;POST api/v1/query&#x22; points=&#x22;359.632,44.900000000000006 359.632,149.2 348.26649999999995,149.2 348.26649999999995,277 335.32466666666664,277 335.32466666666664,313&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;ws&#x22; data-to=&#x22;client&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;records + aggregations&#x22; points=&#x22;335.32466666666664,366.8 335.32466666666664,516.6 481.1,516.6 481.1,80.89999999999998 394.01675,80.89999999999998 394.01675,44.89999999999998&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;connectors&#x22; data-to=&#x22;index&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;114.62899999999999,366.8 114.62899999999999,390.8 146.19716666666665,390.8 146.19716666666665,414.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;app&#x22; data-to=&#x22;ws&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;271.3495,265 271.3495,277 284.29133333333334,277 284.29133333333334,313&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;ws&#x22; data-to=&#x22;index&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;309.808,366.8 309.808,390.8 146.19716666666665,390.8 146.19716666666665,414.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;client&#x22; data-to=&#x22;app&#x22; data-label=&#x22;GET api/v1/app&#x22;>
  <rect x=&#x22;215.98399999999998&#x22; y=&#x22;87.9&#x22; width=&#x22;87.14800000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;259.558&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>GET api/v1/app</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;client&#x22; data-to=&#x22;ws&#x22; data-label=&#x22;POST api/v1/query&#x22;>
  <rect x=&#x22;307.13199999999995&#x22; y=&#x22;87.9&#x22; width=&#x22;104.96800000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;359.616&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>POST api/v1/query</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;ws&#x22; data-to=&#x22;client&#x22; data-label=&#x22;records + aggregations&#x22;>
  <rect x=&#x22;416.1&#x22; y=&#x22;479.3&#x22; width=&#x22;129.322&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;480.761&#x22; y=&#x22;494.45&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>records + aggregations</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;client&#x22; data-label=&#x22;Your application&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;290.8625&#x22; y=&#x22;8&#x22; width=&#x22;137.539&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;359.632&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Your application</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;connectors&#x22; data-label=&#x22;Connectors
(SharePoint, mail, DBs…)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;24&#x22; y=&#x22;313&#x22; width=&#x22;181.25799999999998&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;114.62899999999999&#x22; y=&#x22;339.9&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;114.62899999999999&#x22; dy=&#x22;-3.9000000000000012&#x22;>Connectors</tspan><tspan x=&#x22;114.62899999999999&#x22; dy=&#x22;16.900000000000002&#x22;>(SharePoint, mail, DBs…)</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;index&#x22; data-label=&#x22;Index
documents as typed rows&#x22; data-shape=&#x22;cylinder&#x22;>
  <rect x=&#x22;51.49266666666665&#x22; y=&#x22;421.8&#x22; width=&#x22;189.409&#x22; height=&#x22;53.80000000000001&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;none&#x22; />
  <line x1=&#x22;51.49266666666665&#x22; y1=&#x22;421.8&#x22; x2=&#x22;51.49266666666665&#x22; y2=&#x22;475.6&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;240.90166666666664&#x22; y1=&#x22;421.8&#x22; x2=&#x22;240.90166666666664&#x22; y2=&#x22;475.6&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <ellipse cx=&#x22;146.19716666666665&#x22; cy=&#x22;475.6&#x22; rx=&#x22;94.7045&#x22; ry=&#x22;7&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <ellipse cx=&#x22;146.19716666666665&#x22; cy=&#x22;421.8&#x22; rx=&#x22;94.7045&#x22; ry=&#x22;7&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;146.19716666666665&#x22; y=&#x22;448.70000000000005&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;146.19716666666665&#x22; dy=&#x22;-3.9000000000000012&#x22;>Index</tspan><tspan x=&#x22;146.19716666666665&#x22; dy=&#x22;16.900000000000002&#x22;>documents as typed rows</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;app&#x22; data-label=&#x22;Web application
&lt;i&gt;your app name&lt;/i&gt;&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;204.43249999999998&#x22; y=&#x22;211.2&#x22; width=&#x22;133.834&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;271.3495&#x22; y=&#x22;238.1&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;271.3495&#x22; dy=&#x22;-3.9000000000000012&#x22;>Web application</tspan><tspan x=&#x22;271.3495&#x22; dy=&#x22;16.900000000000002&#x22;><tspan font-style=&#x22;italic&#x22;>your app name</tspan></tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;ws&#x22; data-label=&#x22;Query web service
&lt;i&gt;_query&lt;/i&gt;&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;233.25799999999998&#x22; y=&#x22;313&#x22; width=&#x22;153.10000000000002&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;309.808&#x22; y=&#x22;339.9&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;309.808&#x22; dy=&#x22;-3.9000000000000012&#x22;>Query web service</tspan><tspan x=&#x22;309.808&#x22; dy=&#x22;16.900000000000002&#x22;><tspan font-style=&#x22;italic&#x22;>_query</tspan></tspan></text>
</g>
</svg>"
  chart="flowchart TB
  subgraph server[&#x22;Sinequa server&#x22;]
    connectors[&#x22;Connectors<br/>(SharePoint, mail, DBs…)&#x22;] --> index[(&#x22;Index<br/>documents as typed rows&#x22;)]
    app[&#x22;Web application<br/><i>your app name</i>&#x22;] --> ws[&#x22;Query web service<br/><i>_query</i>&#x22;]
    ws --> index
  end

  client[&#x22;Your application&#x22;] -->|&#x22;GET api/v1/app&#x22;| app
  client -->|&#x22;POST api/v1/query&#x22;| ws
  ws -->|&#x22;records + aggregations&#x22;| client"
/>

## 1. The index [#1-the-index]

Sinequa crawls your content and stores it as **rows with typed columns** — much like a database table. A row is
a document; columns are \`title\`, \`modified\`, \`size\`, \`docformat\`, \`treepath\`, \`authors\`, plus whatever the
administrator mapped from the source (often into generic slots named \`sourcestr1\`, \`sourcecsv2\`…).

This is why filtering always names a column, and why a *display* label is not usable as a filter field. See
[Filtering results](/atomic/search/filters).

## 2. The connectors [#2-the-connectors]

What fills the index. Irrelevant to your code, with one consequence worth knowing: which metadata exists is a
property of the deployment, not of this library. A field your colleague uses may not exist in your index.

## 3. The web application — your \`app\` [#3-the-web-application--your-app]

An administrator declares a **web application** on the server: a named configuration for one front end. Its
name is the \`app\` value you pass to the client, and every request carries it.

It is not a namespace for your code — it is a set of decisions already made for you: which query web services
exist, which facets they expose, which tabs and sort options are offered, which index columns are searchable.

Read it with a single call, and your interface can build itself from it:

<CodeSample id="five-minutes-app" title="Ask the server what it offers">
  <Lang value="js">
    \`\`\`ts title="src/discover.ts"
    import { createAtomicClient } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    await client.initializeConfig();
    await client.auth.login();

    const app = await client.api.app.get();

    // Query web services available to this application.
    console.log("queries:", Object.keys(app.queries));

    const query = app.queries[app.defaultQueryName ?? "<your-query>"];

    console.log("page size:", query.pageSize);
    console.log("facets:", query.aggregations?.map((a) => \`\${a.name} (\${a.column})\`));
    console.log("sort options:", query.sortingChoices?.map((s) => s.name));
    console.log("tabs:", query.tabSearch?.tabs?.map((t) => t.value));
    \`\`\`
  </Lang>

  <Lang value="angular">
    \`\`\`ts title="src/app/server-config.service.ts"
    import { Injectable, inject, resource } from "@angular/core";
    import { SINEQUA } from "./sinequa";

    /**
     * The server's own configuration, fetched once. Facets, tabs and sort options all
     * come from here — the interface should not hardcode a list the administrator owns.
     */
    @Injectable({ providedIn: "root" })
    export class ServerConfigService {
      private readonly client = inject(SINEQUA);

      readonly app = resource({
        loader: () => this.client.api.app.get(),
      });

      /** The query web service configuration this interface searches through. */
      readonly query = () => {
        const app = this.app.value();
        return app?.queries[app.defaultQueryName ?? "<your-query>"];
      };
    }
    \`\`\`
  </Lang>

  <Lang value="react">
    \`\`\`ts title="src/useServerConfig.ts"
    import type { CCApp, CCQuery } from "@sinequa/atomic";
    import { useEffect, useState } from "react";
    import { ready, sinequa } from "./sinequa";

    /**
     * The server's own configuration. Facets, tabs and sort options come from here —
     * the interface should not hardcode a list the administrator owns.
     */
    export function useServerConfig() {
      const [app, setApp] = useState<CCApp>();

      useEffect(() => {
        let active = true;
        ready
          .then(() => sinequa.api.app.get())
          .then((next) => {
            if (active) setApp(next);
          });
        return () => {
          active = false;
        };
      }, []);

      const query: CCQuery | undefined = app?.queries[app.defaultQueryName ?? "<your-query>"];

      return { app, query };
    }
    \`\`\`
  </Lang>
</CodeSample>

## 4. The web services — \`_query\` and friends [#4-the-web-services--_query-and-friends]

A **web service** is one configured operation. The library's calls always name the one they use, which is why
\`name: "<your-query>"\` appears in every search: it identifies the *query web service* to run, not the query itself.

| Kind             | What it configures                                        | Where it appears                                     |
| ---------------- | --------------------------------------------------------- | ---------------------------------------------------- |
| \`query\`          | Search: index selection, facets, tabs, sorting, relevance | \`name\` of every [query](/atomic/core/query)          |
| \`preview\`        | The cached, highlightable rendition of a document         | [Document preview](/atomic/documents/preview)        |
| \`autocomplete\`   | Suggestion sources for search-as-you-type                 | [Autocomplete](/atomic/search/autocomplete)          |
| \`labels\`         | User-applied tags, public and private                     | [Labels](/atomic/documents/labels)                   |
| \`dataset\`        | Named, parameterised queries — dashboards, analytics      | [Datasets](/atomic/search/datasets)                  |
| \`queryexport\`    | CSV/XLSX export of a result set                           | [Export](/atomic/search/export)                      |
| \`sponsoredlinks\` | Editorially promoted links, outside the engine's ranking  | [Sponsored links](/atomic/documents/sponsored-links) |

<Callout title="The default query name is not always \`_query\`">
  \`_query\` is the conventional name and the one used throughout this documentation, but it is only a default.
  Read \`app.defaultQueryName\`, or list \`app.queries\`, rather than assuming it.
</Callout>

## 5. Aggregations — what a facet really is [#5-aggregations--what-a-facet-really-is]

An **aggregation** counts documents per value of a column, computed over the whole result set and returned
*alongside* the results. "PDF (412), Word (87)" in a sidebar is an aggregation on \`docformat\`.

Three things follow, and each one has bitten someone:

* Aggregations come back **with the search response**, in \`result.aggregations\`. You do not request them
  separately for a normal search.
* Which aggregations exist is decided by the query web service, not by your code.
* Some aggregations are **distributions**: their items are ranges (dates, sizes), and the item's value is an
  expression rather than a value. Filtering on one needs a dedicated helper — see
  [Filtering results](/atomic/search/filters).

## 6. The principal — who is asking [#6-the-principal--who-is-asking]

A **principal** is the authenticated identity: the user, their groups, and their administrative flags. Security
is applied **in the index**, per document, from the access lists captured at crawl time.

The practical consequence is the one to remember: **results are already filtered by the user's rights**. Two
users running the identical query legitimately get different counts. There is nothing to check client-side, and
a document missing from the results may simply be one this user cannot see.

## 7. The session — a cookie and a token [#7-the-session--a-cookie-and-a-token]

Signing in exchanges credentials for two things: a **JWT in an HTTP-only cookie**, which JavaScript never sees,
and a **CSRF token**, which the library stores and sends back on every request. Any response may carry a
refreshed token, so an active user's session slides forward and does not expire under them.

You rarely deal with this directly — \`login()\` covers every mode the server supports — but it explains two
observable behaviours: requests need \`credentials: "include"\` (the default), and a document preview shown in an
\`<iframe>\` relies on the cookie rather than on any header your code sets. See
[How authentication works](/atomic/auth/how-it-works).

## That is the whole vocabulary [#that-is-the-whole-vocabulary]

<Cards>
  <Card title="Prerequisites" href="/atomic/start/prerequisites">
    What must exist on the server before your first request can succeed.
  </Card>

  <Card title="Your first search" href="/atomic/start/first-search">
    Put all seven concepts to work, step by step.
  </Card>

  <Card title="Glossary" href="/atomic/start/glossary">
    The same terms, in one page, for looking up later.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`You do not need to administer Sinequa to build an interface on it, but you do need to know what the words mean.
Seven concepts cover everything in this documentation. None of them is a client-side idea — they all describe
things configured on the server, which is exactly why they keep appearing in your code.`},{heading:`1-the-index`,content:"Sinequa crawls your content and stores it as **rows with typed columns** — much like a database table. A row is\na document; columns are `title`, `modified`, `size`, `docformat`, `treepath`, `authors`, plus whatever the\nadministrator mapped from the source (often into generic slots named `sourcestr1`, `sourcecsv2`…)."},{heading:`1-the-index`,content:`This is why filtering always names a column, and why a *display* label is not usable as a filter field. See
Filtering results.`},{heading:`2-the-connectors`,content:`What fills the index. Irrelevant to your code, with one consequence worth knowing: which metadata exists is a
property of the deployment, not of this library. A field your colleague uses may not exist in your index.`},{heading:`3-the-web-application--your-app`,content:"An administrator declares a **web application** on the server: a named configuration for one front end. Its\nname is the `app` value you pass to the client, and every request carries it."},{heading:`3-the-web-application--your-app`,content:`It is not a namespace for your code — it is a set of decisions already made for you: which query web services
exist, which facets they expose, which tabs and sort options are offered, which index columns are searchable.`},{heading:`3-the-web-application--your-app`,content:`Read it with a single call, and your interface can build itself from it:`},{heading:`4-the-web-services--_query-and-friends`,content:`A **web service** is one configured operation. The library's calls always name the one they use, which is why
\`name: "<your-query>"\` appears in every search: it identifies the *query web service* to run, not the query itself.`},{heading:`4-the-web-services--_query-and-friends`,content:`Kind`},{heading:`4-the-web-services--_query-and-friends`,content:`What it configures`},{heading:`4-the-web-services--_query-and-friends`,content:`Where it appears`},{heading:`4-the-web-services--_query-and-friends`,content:"`query`"},{heading:`4-the-web-services--_query-and-friends`,content:`Search: index selection, facets, tabs, sorting, relevance`},{heading:`4-the-web-services--_query-and-friends`,content:"`name` of every query"},{heading:`4-the-web-services--_query-and-friends`,content:"`preview`"},{heading:`4-the-web-services--_query-and-friends`,content:`The cached, highlightable rendition of a document`},{heading:`4-the-web-services--_query-and-friends`,content:`Document preview`},{heading:`4-the-web-services--_query-and-friends`,content:"`autocomplete`"},{heading:`4-the-web-services--_query-and-friends`,content:`Suggestion sources for search-as-you-type`},{heading:`4-the-web-services--_query-and-friends`,content:`Autocomplete`},{heading:`4-the-web-services--_query-and-friends`,content:"`labels`"},{heading:`4-the-web-services--_query-and-friends`,content:`User-applied tags, public and private`},{heading:`4-the-web-services--_query-and-friends`,content:`Labels`},{heading:`4-the-web-services--_query-and-friends`,content:"`dataset`"},{heading:`4-the-web-services--_query-and-friends`,content:`Named, parameterised queries — dashboards, analytics`},{heading:`4-the-web-services--_query-and-friends`,content:`Datasets`},{heading:`4-the-web-services--_query-and-friends`,content:"`queryexport`"},{heading:`4-the-web-services--_query-and-friends`,content:`CSV/XLSX export of a result set`},{heading:`4-the-web-services--_query-and-friends`,content:`Export`},{heading:`4-the-web-services--_query-and-friends`,content:"`sponsoredlinks`"},{heading:`4-the-web-services--_query-and-friends`,content:`Editorially promoted links, outside the engine's ranking`},{heading:`4-the-web-services--_query-and-friends`,content:`Sponsored links`},{heading:`4-the-web-services--_query-and-friends`,content:"`_query` is the conventional name and the one used throughout this documentation, but it is only a default.\nRead `app.defaultQueryName`, or list `app.queries`, rather than assuming it."},{heading:`5-aggregations--what-a-facet-really-is`,content:'An **aggregation** counts documents per value of a column, computed over the whole result set and returned\n*alongside* the results. "PDF (412), Word (87)" in a sidebar is an aggregation on `docformat`.'},{heading:`5-aggregations--what-a-facet-really-is`,content:`Three things follow, and each one has bitten someone:`},{heading:`5-aggregations--what-a-facet-really-is`,content:"Aggregations come back **with the search response**, in `result.aggregations`. You do not request them\nseparately for a normal search."},{heading:`5-aggregations--what-a-facet-really-is`,content:`Which aggregations exist is decided by the query web service, not by your code.`},{heading:`5-aggregations--what-a-facet-really-is`,content:`Some aggregations are **distributions**: their items are ranges (dates, sizes), and the item's value is an
expression rather than a value. Filtering on one needs a dedicated helper — see
Filtering results.`},{heading:`6-the-principal--who-is-asking`,content:`A **principal** is the authenticated identity: the user, their groups, and their administrative flags. Security
is applied **in the index**, per document, from the access lists captured at crawl time.`},{heading:`6-the-principal--who-is-asking`,content:`The practical consequence is the one to remember: **results are already filtered by the user's rights**. Two
users running the identical query legitimately get different counts. There is nothing to check client-side, and
a document missing from the results may simply be one this user cannot see.`},{heading:`7-the-session--a-cookie-and-a-token`,content:`Signing in exchanges credentials for two things: a **JWT in an HTTP-only cookie**, which JavaScript never sees,
and a **CSRF token**, which the library stores and sends back on every request. Any response may carry a
refreshed token, so an active user's session slides forward and does not expire under them.`},{heading:`7-the-session--a-cookie-and-a-token`,content:'You rarely deal with this directly — `login()` covers every mode the server supports — but it explains two\nobservable behaviours: requests need `credentials: "include"` (the default), and a document preview shown in an\n`<iframe>` relies on the cookie rather than on any header your code sets. See\nHow authentication works.'},{heading:`that-is-the-whole-vocabulary`,content:`What must exist on the server before your first request can succeed.`},{heading:`that-is-the-whole-vocabulary`,content:`Put all seven concepts to work, step by step.`},{heading:`that-is-the-whole-vocabulary`,content:`The same terms, in one page, for looking up later.`}],headings:[{id:`the-shape-of-the-system`,content:`The shape of the system`},{id:`1-the-index`,content:`1\\. The index`},{id:`2-the-connectors`,content:`2\\. The connectors`},{id:`3-the-web-application--your-app`,content:"3\\. The web application — your `app`"},{id:`4-the-web-services--_query-and-friends`,content:"4\\. The web services — `_query` and friends"},{id:`5-aggregations--what-a-facet-really-is`,content:`5\\. Aggregations — what a facet really is`},{id:`6-the-principal--who-is-asking`,content:`6\\. The principal — who is asking`},{id:`7-the-session--a-cookie-and-a-token`,content:`7\\. The session — a cookie and a token`},{id:`that-is-the-whole-vocabulary`,content:`That is the whole vocabulary`}]},o=[{depth:2,url:`#the-shape-of-the-system`,title:(0,n.jsx)(n.Fragment,{children:`The shape of the system`})},{depth:2,url:`#1-the-index`,title:(0,n.jsx)(n.Fragment,{children:`1. The index`})},{depth:2,url:`#2-the-connectors`,title:(0,n.jsx)(n.Fragment,{children:`2. The connectors`})},{depth:2,url:`#3-the-web-application--your-app`,title:(0,n.jsxs)(n.Fragment,{children:[`3. The web application — your `,(0,n.jsx)(`code`,{children:`app`})]})},{depth:2,url:`#4-the-web-services--_query-and-friends`,title:(0,n.jsxs)(n.Fragment,{children:[`4. The web services — `,(0,n.jsx)(`code`,{children:`_query`}),` and friends`]})},{depth:2,url:`#5-aggregations--what-a-facet-really-is`,title:(0,n.jsx)(n.Fragment,{children:`5. Aggregations — what a facet really is`})},{depth:2,url:`#6-the-principal--who-is-asking`,title:(0,n.jsx)(n.Fragment,{children:`6. The principal — who is asking`})},{depth:2,url:`#7-the-session--a-cookie-and-a-token`,title:(0,n.jsx)(n.Fragment,{children:`7. The session — a cookie and a token`})},{depth:2,url:`#that-is-the-whole-vocabulary`,title:(0,n.jsx)(n.Fragment,{children:`That is the whole vocabulary`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Card:i,Cards:a,CodeSample:o,Lang:s,Mermaid:c}=t;return r||l(`Callout`,!0),i||l(`Card`,!0),a||l(`Cards`,!0),o||l(`CodeSample`,!0),s||l(`Lang`,!0),c||l(`Mermaid`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.p,{children:`You do not need to administer Sinequa to build an interface on it, but you do need to know what the words mean.
Seven concepts cover everything in this documentation. None of them is a client-side idea — they all describe
things configured on the server, which is exactly why they keep appearing in your code.`}),`
`,(0,n.jsx)(t.h2,{id:`the-shape-of-the-system`,children:`The shape of the system`}),`
`,(0,n.jsx)(c,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580.761 564.6" width="580.761" height="564.6" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<g class="subgraph" data-id="server" data-label="Sinequa server">
  <rect x="8" y="167.2" width="394.358" height="331.40000000000003" rx="0" ry="0" fill="var(--_group-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <rect x="8" y="167.2" width="394.358" height="28" rx="0" ry="0" fill="var(--_group-hdr)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="20" y="181.2" font-size="12" font-weight="600" fill="var(--_text-sec)" dy="4.199999999999999">Sinequa server</text>
</g>
<polyline class="edge" data-from="client" data-to="app" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="GET api/v1/app" points="325.24725,44.900000000000006 325.24725,80.9 259.984,80.9 259.984,149.2 271.34950000000003,149.2 271.3495,211.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="client" data-to="ws" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="POST api/v1/query" points="359.632,44.900000000000006 359.632,149.2 348.26649999999995,149.2 348.26649999999995,277 335.32466666666664,277 335.32466666666664,313" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="ws" data-to="client" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="records + aggregations" points="335.32466666666664,366.8 335.32466666666664,516.6 481.1,516.6 481.1,80.89999999999998 394.01675,80.89999999999998 394.01675,44.89999999999998" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="connectors" data-to="index" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="114.62899999999999,366.8 114.62899999999999,390.8 146.19716666666665,390.8 146.19716666666665,414.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="app" data-to="ws" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="271.3495,265 271.3495,277 284.29133333333334,277 284.29133333333334,313" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="ws" data-to="index" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="309.808,366.8 309.808,390.8 146.19716666666665,390.8 146.19716666666665,414.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="client" data-to="app" data-label="GET api/v1/app">
  <rect x="215.98399999999998" y="87.9" width="87.14800000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="259.558" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">GET api/v1/app</text>
</g>
<g class="edge-label" data-from="client" data-to="ws" data-label="POST api/v1/query">
  <rect x="307.13199999999995" y="87.9" width="104.96800000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="359.616" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">POST api/v1/query</text>
</g>
<g class="edge-label" data-from="ws" data-to="client" data-label="records + aggregations">
  <rect x="416.1" y="479.3" width="129.322" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="480.761" y="494.45" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">records + aggregations</text>
</g>
<g class="node" data-id="client" data-label="Your application" data-shape="rectangle">
  <rect x="290.8625" y="8" width="137.539" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="359.632" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Your application</text>
</g>
<g class="node" data-id="connectors" data-label="Connectors
(SharePoint, mail, DBs…)" data-shape="rectangle">
  <rect x="24" y="313" width="181.25799999999998" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="114.62899999999999" y="339.9" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="114.62899999999999" dy="-3.9000000000000012">Connectors</tspan><tspan x="114.62899999999999" dy="16.900000000000002">(SharePoint, mail, DBs…)</tspan></text>
</g>
<g class="node" data-id="index" data-label="Index
documents as typed rows" data-shape="cylinder">
  <rect x="51.49266666666665" y="421.8" width="189.409" height="53.80000000000001" fill="var(--_node-fill)" stroke="none" />
  <line x1="51.49266666666665" y1="421.8" x2="51.49266666666665" y2="475.6" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="240.90166666666664" y1="421.8" x2="240.90166666666664" y2="475.6" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <ellipse cx="146.19716666666665" cy="475.6" rx="94.7045" ry="7" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <ellipse cx="146.19716666666665" cy="421.8" rx="94.7045" ry="7" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="146.19716666666665" y="448.70000000000005" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="146.19716666666665" dy="-3.9000000000000012">Index</tspan><tspan x="146.19716666666665" dy="16.900000000000002">documents as typed rows</tspan></text>
</g>
<g class="node" data-id="app" data-label="Web application
&lt;i&gt;your app name&lt;/i&gt;" data-shape="rectangle">
  <rect x="204.43249999999998" y="211.2" width="133.834" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="271.3495" y="238.1" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="271.3495" dy="-3.9000000000000012">Web application</tspan><tspan x="271.3495" dy="16.900000000000002"><tspan font-style="italic">your app name</tspan></tspan></text>
</g>
<g class="node" data-id="ws" data-label="Query web service
&lt;i&gt;_query&lt;/i&gt;" data-shape="rectangle">
  <rect x="233.25799999999998" y="313" width="153.10000000000002" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="309.808" y="339.9" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="309.808" dy="-3.9000000000000012">Query web service</tspan><tspan x="309.808" dy="16.900000000000002"><tspan font-style="italic">_query</tspan></tspan></text>
</g>
</svg>`,chart:`flowchart TB
  subgraph server["Sinequa server"]
    connectors["Connectors<br/>(SharePoint, mail, DBs…)"] --> index[("Index<br/>documents as typed rows")]
    app["Web application<br/><i>your app name</i>"] --> ws["Query web service<br/><i>_query</i>"]
    ws --> index
  end

  client["Your application"] -->|"GET api/v1/app"| app
  client -->|"POST api/v1/query"| ws
  ws -->|"records + aggregations"| client`}),`
`,(0,n.jsx)(t.h2,{id:`1-the-index`,children:`1. The index`}),`
`,(0,n.jsxs)(t.p,{children:[`Sinequa crawls your content and stores it as `,(0,n.jsx)(t.strong,{children:`rows with typed columns`}),` — much like a database table. A row is
a document; columns are `,(0,n.jsx)(t.code,{children:`title`}),`, `,(0,n.jsx)(t.code,{children:`modified`}),`, `,(0,n.jsx)(t.code,{children:`size`}),`, `,(0,n.jsx)(t.code,{children:`docformat`}),`, `,(0,n.jsx)(t.code,{children:`treepath`}),`, `,(0,n.jsx)(t.code,{children:`authors`}),`, plus whatever the
administrator mapped from the source (often into generic slots named `,(0,n.jsx)(t.code,{children:`sourcestr1`}),`, `,(0,n.jsx)(t.code,{children:`sourcecsv2`}),`…).`]}),`
`,(0,n.jsxs)(t.p,{children:[`This is why filtering always names a column, and why a `,(0,n.jsx)(t.em,{children:`display`}),` label is not usable as a filter field. See
`,(0,n.jsx)(t.a,{href:`/atomic/search/filters`,children:`Filtering results`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`2-the-connectors`,children:`2. The connectors`}),`
`,(0,n.jsx)(t.p,{children:`What fills the index. Irrelevant to your code, with one consequence worth knowing: which metadata exists is a
property of the deployment, not of this library. A field your colleague uses may not exist in your index.`}),`
`,(0,n.jsxs)(t.h2,{id:`3-the-web-application--your-app`,children:[`3. The web application — your `,(0,n.jsx)(t.code,{children:`app`})]}),`
`,(0,n.jsxs)(t.p,{children:[`An administrator declares a `,(0,n.jsx)(t.strong,{children:`web application`}),` on the server: a named configuration for one front end. Its
name is the `,(0,n.jsx)(t.code,{children:`app`}),` value you pass to the client, and every request carries it.`]}),`
`,(0,n.jsx)(t.p,{children:`It is not a namespace for your code — it is a set of decisions already made for you: which query web services
exist, which facets they expose, which tabs and sort options are offered, which index columns are searchable.`}),`
`,(0,n.jsx)(t.p,{children:`Read it with a single call, and your interface can build itself from it:`}),`
`,(0,n.jsxs)(o,{id:`five-minutes-app`,title:`Ask the server what it offers`,children:[(0,n.jsx)(s,{value:`js`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/discover.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { createAtomicClient } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` client`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` createAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  app: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"<your-app>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  backendUrl: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"https://<your-sinequa-server>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`initializeConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`login`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` app`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.api.app.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`get`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// Query web services available to this application.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"queries:"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, Object.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`keys`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(app.queries));`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` query`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` app.queries[app.defaultQueryName `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`??`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "<your-query>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`];`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"page size:"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, query.pageSize);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"facets:"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, query.aggregations?.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`map`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`((`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`a`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:" `${"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`a`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`name`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"} (${"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`a`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`column`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"})`"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`));`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sort options:"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, query.sortingChoices?.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`map`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`((`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`s`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` s.name));`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"tabs:"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, query.tabSearch?.tabs?.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`map`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`((`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`t`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` t.value));`})]})]})})})}),(0,n.jsx)(s,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/app/server-config.service.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Injectable, inject, resource } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SINEQUA } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "./sinequa"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`/**`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` * The server's own configuration, fetched once. Facets, tabs and sort options all`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` * come from here — the interface should not hardcode a list the administrator owns.`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` */`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Injectable`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ providedIn: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"root"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` })`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ServerConfigService`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` client`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`SINEQUA`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` app`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` resource`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    loader`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.client.api.app.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`get`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(),`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  });`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  /** The query web service configuration this interface searches through. */`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` query`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` app`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.app.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`value`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` app?.queries[app.defaultQueryName `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`??`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "<your-query>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`];`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  };`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})}),(0,n.jsx)(s,{value:`react`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/useServerConfig.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { CCApp, CCQuery } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { useEffect, useState } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "react"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ready, sinequa } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "./sinequa"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`/**`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` * The server's own configuration. Facets, tabs and sort options come from here —`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` * the interface should not hardcode a list the administrator owns.`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` */`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` function`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` useServerConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`app`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`setApp`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`] `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` useState`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`CCApp`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  useEffect`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    let`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` active `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    ready`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      .`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`then`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` sinequa.api.app.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`get`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`())`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      .`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`then`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`((`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`next`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`        if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (active) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`setApp`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(next);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      });`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      active `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    };`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }, []);`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` query`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` CCQuery`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` app?.queries[app.defaultQueryName `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`??`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "<your-query>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`];`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { app, query };`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})]}),`
`,(0,n.jsxs)(t.h2,{id:`4-the-web-services--_query-and-friends`,children:[`4. The web services — `,(0,n.jsx)(t.code,{children:`_query`}),` and friends`]}),`
`,(0,n.jsxs)(t.p,{children:[`A `,(0,n.jsx)(t.strong,{children:`web service`}),` is one configured operation. The library's calls always name the one they use, which is why
`,(0,n.jsx)(t.code,{children:`name: "<your-query>"`}),` appears in every search: it identifies the `,(0,n.jsx)(t.em,{children:`query web service`}),` to run, not the query itself.`]}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Kind`}),(0,n.jsx)(t.th,{children:`What it configures`}),(0,n.jsx)(t.th,{children:`Where it appears`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`query`})}),(0,n.jsx)(t.td,{children:`Search: index selection, facets, tabs, sorting, relevance`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`name`}),` of every `,(0,n.jsx)(t.a,{href:`/atomic/core/query`,children:`query`})]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`preview`})}),(0,n.jsx)(t.td,{children:`The cached, highlightable rendition of a document`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.a,{href:`/atomic/documents/preview`,children:`Document preview`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`autocomplete`})}),(0,n.jsx)(t.td,{children:`Suggestion sources for search-as-you-type`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.a,{href:`/atomic/search/autocomplete`,children:`Autocomplete`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`labels`})}),(0,n.jsx)(t.td,{children:`User-applied tags, public and private`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.a,{href:`/atomic/documents/labels`,children:`Labels`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`dataset`})}),(0,n.jsx)(t.td,{children:`Named, parameterised queries — dashboards, analytics`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.a,{href:`/atomic/search/datasets`,children:`Datasets`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`queryexport`})}),(0,n.jsx)(t.td,{children:`CSV/XLSX export of a result set`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.a,{href:`/atomic/search/export`,children:`Export`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`sponsoredlinks`})}),(0,n.jsx)(t.td,{children:`Editorially promoted links, outside the engine's ranking`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.a,{href:`/atomic/documents/sponsored-links`,children:`Sponsored links`})})]})]})]}),`
`,(0,n.jsx)(r,{title:"The default query name is not always `_query`",children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`_query`}),` is the conventional name and the one used throughout this documentation, but it is only a default.
Read `,(0,n.jsx)(t.code,{children:`app.defaultQueryName`}),`, or list `,(0,n.jsx)(t.code,{children:`app.queries`}),`, rather than assuming it.`]})}),`
`,(0,n.jsx)(t.h2,{id:`5-aggregations--what-a-facet-really-is`,children:`5. Aggregations — what a facet really is`}),`
`,(0,n.jsxs)(t.p,{children:[`An `,(0,n.jsx)(t.strong,{children:`aggregation`}),` counts documents per value of a column, computed over the whole result set and returned
`,(0,n.jsx)(t.em,{children:`alongside`}),` the results. "PDF (412), Word (87)" in a sidebar is an aggregation on `,(0,n.jsx)(t.code,{children:`docformat`}),`.`]}),`
`,(0,n.jsx)(t.p,{children:`Three things follow, and each one has bitten someone:`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[`Aggregations come back `,(0,n.jsx)(t.strong,{children:`with the search response`}),`, in `,(0,n.jsx)(t.code,{children:`result.aggregations`}),`. You do not request them
separately for a normal search.`]}),`
`,(0,n.jsx)(t.li,{children:`Which aggregations exist is decided by the query web service, not by your code.`}),`
`,(0,n.jsxs)(t.li,{children:[`Some aggregations are `,(0,n.jsx)(t.strong,{children:`distributions`}),`: their items are ranges (dates, sizes), and the item's value is an
expression rather than a value. Filtering on one needs a dedicated helper — see
`,(0,n.jsx)(t.a,{href:`/atomic/search/filters`,children:`Filtering results`}),`.`]}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`6-the-principal--who-is-asking`,children:`6. The principal — who is asking`}),`
`,(0,n.jsxs)(t.p,{children:[`A `,(0,n.jsx)(t.strong,{children:`principal`}),` is the authenticated identity: the user, their groups, and their administrative flags. Security
is applied `,(0,n.jsx)(t.strong,{children:`in the index`}),`, per document, from the access lists captured at crawl time.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The practical consequence is the one to remember: `,(0,n.jsx)(t.strong,{children:`results are already filtered by the user's rights`}),`. Two
users running the identical query legitimately get different counts. There is nothing to check client-side, and
a document missing from the results may simply be one this user cannot see.`]}),`
`,(0,n.jsx)(t.h2,{id:`7-the-session--a-cookie-and-a-token`,children:`7. The session — a cookie and a token`}),`
`,(0,n.jsxs)(t.p,{children:[`Signing in exchanges credentials for two things: a `,(0,n.jsx)(t.strong,{children:`JWT in an HTTP-only cookie`}),`, which JavaScript never sees,
and a `,(0,n.jsx)(t.strong,{children:`CSRF token`}),`, which the library stores and sends back on every request. Any response may carry a
refreshed token, so an active user's session slides forward and does not expire under them.`]}),`
`,(0,n.jsxs)(t.p,{children:[`You rarely deal with this directly — `,(0,n.jsx)(t.code,{children:`login()`}),` covers every mode the server supports — but it explains two
observable behaviours: requests need `,(0,n.jsx)(t.code,{children:`credentials: "include"`}),` (the default), and a document preview shown in an
`,(0,n.jsx)(t.code,{children:`<iframe>`}),` relies on the cookie rather than on any header your code sets. See
`,(0,n.jsx)(t.a,{href:`/atomic/auth/how-it-works`,children:`How authentication works`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`that-is-the-whole-vocabulary`,children:`That is the whole vocabulary`}),`
`,(0,n.jsxs)(a,{children:[(0,n.jsx)(i,{title:`Prerequisites`,href:`/atomic/start/prerequisites`,children:(0,n.jsx)(t.p,{children:`What must exist on the server before your first request can succeed.`})}),(0,n.jsx)(i,{title:`Your first search`,href:`/atomic/start/first-search`,children:(0,n.jsx)(t.p,{children:`Put all seven concepts to work, step by step.`})}),(0,n.jsx)(i,{title:`Glossary`,href:`/atomic/start/glossary`,children:(0,n.jsx)(t.p,{children:`The same terms, in one page, for looking up later.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};