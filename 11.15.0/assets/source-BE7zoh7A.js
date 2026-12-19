import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Install and run`,description:`Get Mint running in a browser against a live demo server, with two commands and no configuration of your own.`,icon:`Rocket`},i=`

Mint ships pointed at a public Sinequa demo server, so the first run needs nothing from you:
install, start, and you get a working search interface. Connecting it to your own server comes
next, and it is easier to do once you have seen it work.

## Prerequisites [#prerequisites]

<TypeTable
  type="{
  &#x22;Node.js&#x22;: {
    type: &#x22;^22.22.3 || ^24.15.0 || >=26&#x22;,
    description:
      &#x22;What \`@angular/core\` declares in its own \`engines\`. Node 20 is out — worth saying, because this repository declares no \`engines\` field of its own, so nothing stops you on an unsupported version and you find out through a build error instead.&#x22;
  },
  npm: {
    type: &#x22;>=10&#x22;,
    description: &#x22;Ships with Node. Yarn and pnpm are not used here; the lock file is npm's.&#x22;
  }
}"
/>

Angular's CLI is **not** a prerequisite: it is a dependency of the project, so \`npm start\` uses
the local one. A globally installed CLI of another major version is a common source of confusing
errors here — prefer not to have one.

The libraries Mint installs depend on the release line: see [Library versions](/mint/reference/library-versions).

## Install and start [#install-and-start]

\`\`\`sh
npm install
npm start
\`\`\`

Then open &#x2A;*[https://localhost:4200](https://localhost:4200)**.

Note the scheme. \`npm start\` is \`ng serve\`, whose default configuration in \`angular.json\` sets
\`ssl: true\`, so the dev server speaks HTTPS with a self-signed certificate. Your browser will ask
you to accept it once.

## What just happened [#what-just-happened]

More than either command suggests, and two parts of it are worth knowing before they surprise you.

**\`npm install\` re-fetches one package after resolving the lock file.** The postinstall installs
\`@sinequa/agent\` with \`--no-save\`, by **dist-tag** rather than by version —
so what lands is whatever that tag points at today, not what \`package.json\` resolved a moment
earlier. It powers the chat page, and the pitfall below is the consequence. (The deprecated
\`@sinequa/assistant\` is no longer installed — see
[Reintegrate the assistant](/mint/integration/reintegrate-assistant).)

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 602.881 225.8&#x22; width=&#x22;602.881&#x22; height=&#x22;225.8&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;271.61525,44.900000000000006 271.61525,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;271.61525,129.8 271.61525,153.8 117.895,153.8 117.895,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;271.61525,129.8 271.61525,153.8 425.3355,153.8 425.3355,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;npm install&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;220.62975&#x22; y=&#x22;8&#x22; width=&#x22;101.971&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;271.61525&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>npm install</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;postinstall&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;221.00025&#x22; y=&#x22;92.9&#x22; width=&#x22;101.22999999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;271.61525&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>postinstall</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;@sinequa/agent, with --no-save&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;177.8&#x22; width=&#x22;219.79&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;117.895&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>@sinequa/agent, with --no-save</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;transloco: extract the libraries' scoped translations&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;255.79000000000002&#x22; y=&#x22;177.8&#x22; width=&#x22;339.09099999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;425.3355&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>transloco: extract the libraries&#39; scoped translations</text>
</g>
</svg>"
  chart="flowchart TD
  A[&#x22;npm install&#x22;] --> B[&#x22;postinstall&#x22;]
  B --> C[&#x22;@sinequa/agent, with --no-save&#x22;]
  B --> D[&#x22;transloco: extract the libraries' scoped translations&#x22;]"
/>

**\`npm start\` proxies the backend.** \`proxy.conf.json\` forwards \`/api\`, \`/xdownload\`,
\`/auth/redirect\`, \`/saml/redirect\`, \`/r\`, \`/endpoints\` and \`/assets\` to
\`https://su-sba.demo.sinequa.com\`. Why a proxy at all is the subject of the next page.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 443.1954999999999 310.70000000000005&#x22; width=&#x22;443.1954999999999&#x22; height=&#x22;310.70000000000005&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;E&#x22; data-to=&#x22;F&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;231.97174999999996,44.900000000000006 231.97174999999996,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;F&#x22; data-to=&#x22;G&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;231.97174999999996,129.8 231.97174999999996,153.8 125.67549999999997,153.8 125.67549999999997,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;F&#x22; data-to=&#x22;H&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;231.97174999999996,129.8 231.97174999999996,153.8 338.2679999999999,153.8 338.2679999999999,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;H&#x22; data-to=&#x22;I&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;338.2679999999999,214.70000000000002 338.2679999999999,262.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;npm start = ng serve&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;152.45774999999995&#x22; y=&#x22;8&#x22; width=&#x22;159.02800000000002&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;231.97174999999996&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>npm start = ng serve</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;F&#x22; data-label=&#x22;configuration development, by default&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;103.92224999999999&#x22; y=&#x22;92.9&#x22; width=&#x22;256.09899999999993&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;231.97174999999996&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>configuration development, by default</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;G&#x22; data-label=&#x22;ssl: true, so https://localhost:4200&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;177.8&#x22; width=&#x22;235.35099999999994&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;125.67549999999997&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>ssl: true, so https://localhost:4200</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;H&#x22; data-label=&#x22;proxy.conf.json&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;271.35099999999994&#x22; y=&#x22;177.8&#x22; width=&#x22;133.834&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;338.2679999999999&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>proxy.conf.json</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;I&#x22; data-label=&#x22;su-sba.demo.sinequa.com&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;241.34049999999996&#x22; y=&#x22;262.70000000000005&#x22; width=&#x22;193.85499999999993&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;338.2679999999999&#x22; y=&#x22;281.15000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>su-sba.demo.sinequa.com</text>
</g>
</svg>"
  chart="flowchart TD
  E[&#x22;npm start = ng serve&#x22;] --> F[&#x22;configuration development, by default&#x22;]
  F --> G[&#x22;ssl: true, so https://localhost:4200&#x22;]
  F --> H[&#x22;proxy.conf.json&#x22;]
  H --> I[&#x22;su-sba.demo.sinequa.com&#x22;]"
/>

## Other ways to start it [#other-ways-to-start-it]

<TypeTable
  type="{
  &#x22;npm start&#x22;: {
    type: &#x22;ng serve&#x22;,
    description:
      &#x22;The development configuration: HTTPS, and \`proxy.conf.json\` pointing at the public demo server.&#x22;
  },
  &#x22;npm run start:backend&#x22;: {
    type: &#x22;node scripts/serve-backend.mjs&#x22;,
    description:
      &#x22;Same, against a backend named in \`backends.json\` or \`backends.local.json\` — \`npm run start:backend -- local\` for a Sinequa server running on your own machine.&#x22;
  },
  &#x22;npm run build&#x22;: {
    type: &#x22;ng build&#x22;,
    description:
      &#x22;A production bundle in \`dist/\`. No proxy is involved: a deployed build is served by the Sinequa server itself, so its API calls are already same-origin.&#x22;
  }
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The chat page is broken after \`npm update\`">
    The package *is* declared in \`package.json\` — that is the trap. \`npm update\` resolves that
    declared range and installs the matching published version, replacing the tagged build the
    postinstall had fetched. So the package is present, at a plausible version, and simply missing the
    exports the application uses: a page failing on an unknown export rather than an absent dependency,
    which sends you looking in the wrong place.

    Re-run \`npm install\`: the postinstall fetches the tagged build again.
  </Accordion>

  <Accordion title="The browser refuses to open https://localhost:4200">
    The certificate is self-signed, so this is expected once per browser profile — accept it and
    continue. What is *not* expected is reaching for \`http://localhost:4200\`: it answers nothing at
    all, because the dev server is only listening on TLS. An empty response there looks exactly like
    a server that failed to start, which is what makes it worth a minute of your time rather than
    twenty.
  </Accordion>

  <Accordion title="Search returns nothing, and the page looks otherwise fine">
    The demo server the default proxy points at is shared and its content changes. Before suspecting
    the application, confirm the request itself: the network tab should show a \`POST\` to
    \`api/v1/query\` answering 200 with a non-zero \`rowCount\`. Bulk requests go to \`api/v1/multi\`.

    If the request never leaves, the parameters do not describe a search the server would run — see
    the empty-search gate in [Filters and facets](/mint/search/filters-and-facets).
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Connect a backend" href="/mint/start/connect-a-backend">
    Point it at your own server, and understand what the proxy is standing in for.
  </Card>

  <Card title="Sinequa in 5 minutes" href="/atomic/start/sinequa-in-5-minutes">
    What an app and a query web service are, if those words are new.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`Mint ships pointed at a public Sinequa demo server, so the first run needs nothing from you:
install, start, and you get a working search interface. Connecting it to your own server comes
next, and it is easier to do once you have seen it work.`},{heading:`prerequisites`,content:`<TypeTable
  type="{
  &#x22;Node.js&#x22;: {
    type: &#x22;^22.22.3 || ^24.15.0 || >=26&#x22;,
    description:
      &#x22;What \`@angular/core\` declares in its own \`engines\`. Node 20 is out — worth saying, because this repository declares no \`engines\` field of its own, so nothing stops you on an unsupported version and you find out through a build error instead.&#x22;
  },
  npm: {
    type: &#x22;>=10&#x22;,
    description: &#x22;Ships with Node. Yarn and pnpm are not used here; the lock file is npm's.&#x22;
  }
}"
/>`},{heading:`prerequisites`,content:`Angular's CLI is **not** a prerequisite: it is a dependency of the project, so \`npm start\` uses
the local one. A globally installed CLI of another major version is a common source of confusing
errors here — prefer not to have one.`},{heading:`prerequisites`,content:`The libraries Mint installs depend on the release line: see Library versions.`},{heading:`install-and-start`,content:`Then open **https\\://localhost:4200**.`},{heading:`install-and-start`,content:"Note the scheme. `npm start` is `ng serve`, whose default configuration in `angular.json` sets\n`ssl: true`, so the dev server speaks HTTPS with a self-signed certificate. Your browser will ask\nyou to accept it once."},{heading:`what-just-happened`,content:`More than either command suggests, and two parts of it are worth knowing before they surprise you.`},{heading:`what-just-happened`,content:"**`npm install` re-fetches one package after resolving the lock file.** The postinstall installs\n`@sinequa/agent` with `--no-save`, by **dist-tag** rather than by version —\nso what lands is whatever that tag points at today, not what `package.json` resolved a moment\nearlier. It powers the chat page, and the pitfall below is the consequence. (The deprecated\n`@sinequa/assistant` is no longer installed — see\nReintegrate the assistant.)"},{heading:`what-just-happened`,content:"**`npm start` proxies the backend.** `proxy.conf.json` forwards `/api`, `/xdownload`,\n`/auth/redirect`, `/saml/redirect`, `/r`, `/endpoints` and `/assets` to\n`https://su-sba.demo.sinequa.com`. Why a proxy at all is the subject of the next page."},{heading:`other-ways-to-start-it`,content:`<TypeTable
  type="{
  &#x22;npm start&#x22;: {
    type: &#x22;ng serve&#x22;,
    description:
      &#x22;The development configuration: HTTPS, and \`proxy.conf.json\` pointing at the public demo server.&#x22;
  },
  &#x22;npm run start:backend&#x22;: {
    type: &#x22;node scripts/serve-backend.mjs&#x22;,
    description:
      &#x22;Same, against a backend named in \`backends.json\` or \`backends.local.json\` — \`npm run start:backend -- local\` for a Sinequa server running on your own machine.&#x22;
  },
  &#x22;npm run build&#x22;: {
    type: &#x22;ng build&#x22;,
    description:
      &#x22;A production bundle in \`dist/\`. No proxy is involved: a deployed build is served by the Sinequa server itself, so its API calls are already same-origin.&#x22;
  }
}"
/>`},{heading:`pitfalls`,content:`The package *is* declared in \`package.json\` — that is the trap. \`npm update\` resolves that
declared range and installs the matching published version, replacing the tagged build the
postinstall had fetched. So the package is present, at a plausible version, and simply missing the
exports the application uses: a page failing on an unknown export rather than an absent dependency,
which sends you looking in the wrong place.`},{heading:`pitfalls`,content:"Re-run `npm install`: the postinstall fetches the tagged build again."},{heading:`pitfalls`,content:`The certificate is self-signed, so this is expected once per browser profile — accept it and
continue. What is *not* expected is reaching for \`http://localhost:4200\`: it answers nothing at
all, because the dev server is only listening on TLS. An empty response there looks exactly like
a server that failed to start, which is what makes it worth a minute of your time rather than
twenty.`},{heading:`pitfalls`,content:"The demo server the default proxy points at is shared and its content changes. Before suspecting\nthe application, confirm the request itself: the network tab should show a `POST` to\n`api/v1/query` answering 200 with a non-zero `rowCount`. Bulk requests go to `api/v1/multi`."},{heading:`pitfalls`,content:`If the request never leaves, the parameters do not describe a search the server would run — see
the empty-search gate in Filters and facets.`},{heading:`whats-next`,content:`Point it at your own server, and understand what the proxy is standing in for.`},{heading:`whats-next`,content:`What an app and a query web service are, if those words are new.`}],headings:[{id:`prerequisites`,content:`Prerequisites`},{id:`install-and-start`,content:`Install and start`},{id:`what-just-happened`,content:`What just happened`},{id:`other-ways-to-start-it`,content:`Other ways to start it`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#prerequisites`,title:(0,n.jsx)(n.Fragment,{children:`Prerequisites`})},{depth:2,url:`#install-and-start`,title:(0,n.jsx)(n.Fragment,{children:`Install and start`})},{depth:2,url:`#what-just-happened`,title:(0,n.jsx)(n.Fragment,{children:`What just happened`})},{depth:2,url:`#other-ways-to-start-it`,title:(0,n.jsx)(n.Fragment,{children:`Other ways to start it`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,Mermaid:s,TypeTable:c}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`Mermaid`,!0),c||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.p,{children:`Mint ships pointed at a public Sinequa demo server, so the first run needs nothing from you:
install, start, and you get a working search interface. Connecting it to your own server comes
next, and it is easier to do once you have seen it work.`}),`
`,(0,n.jsx)(t.h2,{id:`prerequisites`,children:`Prerequisites`}),`
`,(0,n.jsx)(c,{type:{"Node.js":{type:`^22.22.3 || ^24.15.0 || >=26`,description:"What `@angular/core` declares in its own `engines`. Node 20 is out — worth saying, because this repository declares no `engines` field of its own, so nothing stops you on an unsupported version and you find out through a build error instead."},npm:{type:`>=10`,description:`Ships with Node. Yarn and pnpm are not used here; the lock file is npm's.`}}}),`
`,(0,n.jsxs)(t.p,{children:[`Angular's CLI is `,(0,n.jsx)(t.strong,{children:`not`}),` a prerequisite: it is a dependency of the project, so `,(0,n.jsx)(t.code,{children:`npm start`}),` uses
the local one. A globally installed CLI of another major version is a common source of confusing
errors here — prefer not to have one.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The libraries Mint installs depend on the release line: see `,(0,n.jsx)(t.a,{href:`/mint/reference/library-versions`,children:`Library versions`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`install-and-start`,children:`Install and start`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`npm`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` install`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`npm`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` start`})]})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`Then open `,(0,n.jsx)(t.strong,{children:(0,n.jsx)(t.a,{href:`https://localhost:4200`,children:`https://localhost:4200`})}),`.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Note the scheme. `,(0,n.jsx)(t.code,{children:`npm start`}),` is `,(0,n.jsx)(t.code,{children:`ng serve`}),`, whose default configuration in `,(0,n.jsx)(t.code,{children:`angular.json`}),` sets
`,(0,n.jsx)(t.code,{children:`ssl: true`}),`, so the dev server speaks HTTPS with a self-signed certificate. Your browser will ask
you to accept it once.`]}),`
`,(0,n.jsx)(t.h2,{id:`what-just-happened`,children:`What just happened`}),`
`,(0,n.jsx)(t.p,{children:`More than either command suggests, and two parts of it are worth knowing before they surprise you.`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsxs)(t.strong,{children:[(0,n.jsx)(t.code,{children:`npm install`}),` re-fetches one package after resolving the lock file.`]}),` The postinstall installs
`,(0,n.jsx)(t.code,{children:`@sinequa/agent`}),` with `,(0,n.jsx)(t.code,{children:`--no-save`}),`, by `,(0,n.jsx)(t.strong,{children:`dist-tag`}),` rather than by version —
so what lands is whatever that tag points at today, not what `,(0,n.jsx)(t.code,{children:`package.json`}),` resolved a moment
earlier. It powers the chat page, and the pitfall below is the consequence. (The deprecated
`,(0,n.jsx)(t.code,{children:`@sinequa/assistant`}),` is no longer installed — see
`,(0,n.jsx)(t.a,{href:`/mint/integration/reintegrate-assistant`,children:`Reintegrate the assistant`}),`.)`]}),`
`,(0,n.jsx)(s,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 602.881 225.8" width="602.881" height="225.8" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="271.61525,44.900000000000006 271.61525,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="271.61525,129.8 271.61525,153.8 117.895,153.8 117.895,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="271.61525,129.8 271.61525,153.8 425.3355,153.8 425.3355,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="node" data-id="A" data-label="npm install" data-shape="rectangle">
  <rect x="220.62975" y="8" width="101.971" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="271.61525" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">npm install</text>
</g>
<g class="node" data-id="B" data-label="postinstall" data-shape="rectangle">
  <rect x="221.00025" y="92.9" width="101.22999999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="271.61525" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">postinstall</text>
</g>
<g class="node" data-id="C" data-label="@sinequa/agent, with --no-save" data-shape="rectangle">
  <rect x="8" y="177.8" width="219.79" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="117.895" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">@sinequa/agent, with --no-save</text>
</g>
<g class="node" data-id="D" data-label="transloco: extract the libraries' scoped translations" data-shape="rectangle">
  <rect x="255.79000000000002" y="177.8" width="339.09099999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="425.3355" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">transloco: extract the libraries&#39; scoped translations</text>
</g>
</svg>`,chart:`flowchart TD
  A["npm install"] --> B["postinstall"]
  B --> C["@sinequa/agent, with --no-save"]
  B --> D["transloco: extract the libraries' scoped translations"]`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsxs)(t.strong,{children:[(0,n.jsx)(t.code,{children:`npm start`}),` proxies the backend.`]}),` `,(0,n.jsx)(t.code,{children:`proxy.conf.json`}),` forwards `,(0,n.jsx)(t.code,{children:`/api`}),`, `,(0,n.jsx)(t.code,{children:`/xdownload`}),`,
`,(0,n.jsx)(t.code,{children:`/auth/redirect`}),`, `,(0,n.jsx)(t.code,{children:`/saml/redirect`}),`, `,(0,n.jsx)(t.code,{children:`/r`}),`, `,(0,n.jsx)(t.code,{children:`/endpoints`}),` and `,(0,n.jsx)(t.code,{children:`/assets`}),` to
`,(0,n.jsx)(t.code,{children:`https://su-sba.demo.sinequa.com`}),`. Why a proxy at all is the subject of the next page.`]}),`
`,(0,n.jsx)(s,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 443.1954999999999 310.70000000000005" width="443.1954999999999" height="310.70000000000005" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="E" data-to="F" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="231.97174999999996,44.900000000000006 231.97174999999996,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="F" data-to="G" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="231.97174999999996,129.8 231.97174999999996,153.8 125.67549999999997,153.8 125.67549999999997,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="F" data-to="H" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="231.97174999999996,129.8 231.97174999999996,153.8 338.2679999999999,153.8 338.2679999999999,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="H" data-to="I" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="338.2679999999999,214.70000000000002 338.2679999999999,262.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="node" data-id="E" data-label="npm start = ng serve" data-shape="rectangle">
  <rect x="152.45774999999995" y="8" width="159.02800000000002" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="231.97174999999996" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">npm start = ng serve</text>
</g>
<g class="node" data-id="F" data-label="configuration development, by default" data-shape="rectangle">
  <rect x="103.92224999999999" y="92.9" width="256.09899999999993" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="231.97174999999996" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">configuration development, by default</text>
</g>
<g class="node" data-id="G" data-label="ssl: true, so https://localhost:4200" data-shape="rectangle">
  <rect x="8" y="177.8" width="235.35099999999994" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="125.67549999999997" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">ssl: true, so https://localhost:4200</text>
</g>
<g class="node" data-id="H" data-label="proxy.conf.json" data-shape="rectangle">
  <rect x="271.35099999999994" y="177.8" width="133.834" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="338.2679999999999" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">proxy.conf.json</text>
</g>
<g class="node" data-id="I" data-label="su-sba.demo.sinequa.com" data-shape="rectangle">
  <rect x="241.34049999999996" y="262.70000000000005" width="193.85499999999993" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="338.2679999999999" y="281.15000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">su-sba.demo.sinequa.com</text>
</g>
</svg>`,chart:`flowchart TD
  E["npm start = ng serve"] --> F["configuration development, by default"]
  F --> G["ssl: true, so https://localhost:4200"]
  F --> H["proxy.conf.json"]
  H --> I["su-sba.demo.sinequa.com"]`}),`
`,(0,n.jsx)(t.h2,{id:`other-ways-to-start-it`,children:`Other ways to start it`}),`
`,(0,n.jsx)(c,{type:{"npm start":{type:`ng serve`,description:"The development configuration: HTTPS, and `proxy.conf.json` pointing at the public demo server."},"npm run start:backend":{type:`node scripts/serve-backend.mjs`,description:"Same, against a backend named in `backends.json` or `backends.local.json` — `npm run start:backend -- local` for a Sinequa server running on your own machine."},"npm run build":{type:`ng build`,description:"A production bundle in `dist/`. No proxy is involved: a deployed build is served by the Sinequa server itself, so its API calls are already same-origin."}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:"The chat page is broken after `npm update`",children:[(0,n.jsxs)(t.p,{children:[`The package `,(0,n.jsx)(t.em,{children:`is`}),` declared in `,(0,n.jsx)(t.code,{children:`package.json`}),` — that is the trap. `,(0,n.jsx)(t.code,{children:`npm update`}),` resolves that
declared range and installs the matching published version, replacing the tagged build the
postinstall had fetched. So the package is present, at a plausible version, and simply missing the
exports the application uses: a page failing on an unknown export rather than an absent dependency,
which sends you looking in the wrong place.`]}),(0,n.jsxs)(t.p,{children:[`Re-run `,(0,n.jsx)(t.code,{children:`npm install`}),`: the postinstall fetches the tagged build again.`]})]}),(0,n.jsx)(r,{title:`The browser refuses to open https://localhost:4200`,children:(0,n.jsxs)(t.p,{children:[`The certificate is self-signed, so this is expected once per browser profile — accept it and
continue. What is `,(0,n.jsx)(t.em,{children:`not`}),` expected is reaching for `,(0,n.jsx)(t.code,{children:`http://localhost:4200`}),`: it answers nothing at
all, because the dev server is only listening on TLS. An empty response there looks exactly like
a server that failed to start, which is what makes it worth a minute of your time rather than
twenty.`]})}),(0,n.jsxs)(r,{title:`Search returns nothing, and the page looks otherwise fine`,children:[(0,n.jsxs)(t.p,{children:[`The demo server the default proxy points at is shared and its content changes. Before suspecting
the application, confirm the request itself: the network tab should show a `,(0,n.jsx)(t.code,{children:`POST`}),` to
`,(0,n.jsx)(t.code,{children:`api/v1/query`}),` answering 200 with a non-zero `,(0,n.jsx)(t.code,{children:`rowCount`}),`. Bulk requests go to `,(0,n.jsx)(t.code,{children:`api/v1/multi`}),`.`]}),(0,n.jsxs)(t.p,{children:[`If the request never leaves, the parameters do not describe a search the server would run — see
the empty-search gate in `,(0,n.jsx)(t.a,{href:`/mint/search/filters-and-facets`,children:`Filters and facets`}),`.`]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`Connect a backend`,href:`/mint/start/connect-a-backend`,children:(0,n.jsx)(t.p,{children:`Point it at your own server, and understand what the proxy is standing in for.`})}),(0,n.jsx)(a,{title:`Sinequa in 5 minutes`,href:`/atomic/start/sinequa-in-5-minutes`,children:(0,n.jsx)(t.p,{children:`What an app and a query web service are, if those words are new.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};