import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Developing against a remote server`,description:`Why a cross-origin backendUrl fails in development, and the proxy configuration that fixes it — for Vite and for Angular.`,icon:`ArrowLeftRight`},i=`

The examples in this documentation set \`backendUrl\` to the Sinequa server. That works when your application is
**served from that server**, and it is the deployed case. In development it usually is not: your application
runs on \`localhost\` and the server is somewhere else — and then it fails.

The fix is a development proxy, and it is not optional.

## Why not just configure CORS [#why-not-just-configure-cors]

Because the session is a cookie, and cookies are harder than headers.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 476.4565 842.0219999999999&#x22; width=&#x22;476.4565&#x22; height=&#x22;842.0219999999999&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;app&#x22; data-to=&#x22;server&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;cross-origin request&#x22; points=&#x22;198.88400000000001,44.900000000000006 198.88400000000001,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;server&#x22; data-to=&#x22;cors&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;198.88400000000001,198.10000000000002 198.88400000000001,246.10000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;cors&#x22; data-to=&#x22;blocked&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;175.41883333333334,363.42583333333334 175.41883333333334,532.422 97.5175,532.422 97.5175,612.722&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;cors&#x22; data-to=&#x22;cookie&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;222.34916666666666,363.42583333333334 222.34916666666666,398.891 300.2505,398.891 300.2505,479.19100000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;cookie&#x22; data-to=&#x22;nosession&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;third-party,
SameSite&#x22; points=&#x22;271.8453333333333,621.2168333333334 271.8453333333333,685.622 223.77949999999998,685.622 223.77949999999998,773.0719999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;cookie&#x22; data-to=&#x22;ok&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;328.65566666666666,621.2168333333334 328.65566666666666,685.622 376.7215,685.622 376.7215,773.0719999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;app&#x22; data-to=&#x22;server&#x22; data-label=&#x22;cross-origin request&#x22;>
  <rect x=&#x22;140.88400000000001&#x22; y=&#x22;87.9&#x22; width=&#x22;115.066&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;198.41700000000003&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>cross-origin request</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;cors&#x22; data-to=&#x22;blocked&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;82.5175&#x22; y=&#x22;539.422&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;97.2825&#x22; y=&#x22;554.572&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;cors&#x22; data-to=&#x22;cookie&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;282.2505&#x22; y=&#x22;405.891&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;299.9855&#x22; y=&#x22;421.041&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;cookie&#x22; data-to=&#x22;nosession&#x22; data-label=&#x22;third-party,
SameSite&#x22;>
  <rect x=&#x22;188.77949999999998&#x22; y=&#x22;692.622&#x22; width=&#x22;69.328&#x22; height=&#x22;44.6&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;223.4435&#x22; y=&#x22;714.9219999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22;><tspan x=&#x22;223.4435&#x22; dy=&#x22;-3.3000000000000007&#x22;>third-party,</tspan><tspan x=&#x22;223.4435&#x22; dy=&#x22;14.3&#x22;>SameSite</tspan></text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;cookie&#x22; data-to=&#x22;ok&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;358.7215&#x22; y=&#x22;692.622&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;376.4565&#x22; y=&#x22;707.7719999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;app&#x22; data-label=&#x22;localhost:4200&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;134.93099999999998&#x22; y=&#x22;8&#x22; width=&#x22;127.906&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;198.884&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>localhost:4200</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;server&#x22; data-label=&#x22;search.example.com&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;117.147&#x22; y=&#x22;161.2&#x22; width=&#x22;163.474&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;198.88400000000001&#x22; y=&#x22;179.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>search.example.com</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;cors&#x22; data-label=&#x22;CORS allows
the origin?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;198.884,246.1 269.2795,316.4955 198.884,386.89099999999996 128.4885,316.4955&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;198.884&#x22; y=&#x22;316.4955&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;198.884&#x22; dy=&#x22;-3.9000000000000012&#x22;>CORS allows</tspan><tspan x=&#x22;198.884&#x22; dy=&#x22;16.900000000000002&#x22;>the origin?</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;blocked&#x22; data-label=&#x22;blocked by the browser&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;612.722&#x22; width=&#x22;179.035&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;97.5175&#x22; y=&#x22;631.172&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>blocked by the browser</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;cookie&#x22; data-label=&#x22;cookie accepted?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;300.2505,479.19100000000003 385.466,564.4065 300.2505,649.6220000000001 215.035,564.4065&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;300.2505&#x22; y=&#x22;564.4065&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>cookie accepted?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;nosession&#x22; data-label=&#x22;request goes through,
&lt;b&gt;no session&lt;/b&gt;&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;138.33750000000003&#x22; y=&#x22;773.0719999999999&#x22; width=&#x22;170.88399999999996&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;223.7795&#x22; y=&#x22;799.9719999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;223.7795&#x22; dy=&#x22;-3.9000000000000012&#x22;>request goes through,</tspan><tspan x=&#x22;223.7795&#x22; dy=&#x22;16.900000000000002&#x22;><tspan font-weight=&#x22;bold&#x22;>no session</tspan></tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;ok&#x22; data-label=&#x22;works&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;337.2215&#x22; y=&#x22;773.0719999999999&#x22; width=&#x22;79&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;376.7215&#x22; y=&#x22;791.5219999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>works</text>
</g>
</svg>"
  chart="flowchart TB
  app[&#x22;localhost:4200&#x22;] -->|&#x22;cross-origin request&#x22;| server[&#x22;search.example.com&#x22;]
  server --> cors{&#x22;CORS allows<br/>the origin?&#x22;}
  cors -->|&#x22;no&#x22;| blocked[&#x22;blocked by the browser&#x22;]
  cors -->|&#x22;yes&#x22;| cookie{&#x22;cookie accepted?&#x22;}
  cookie -->|&#x22;third-party,<br/>SameSite&#x22;| nosession[&#x22;request goes through,<br/><b>no session</b>&#x22;]
  cookie -->|&#x22;yes&#x22;| ok[&#x22;works&#x22;]"
/>

Two obstacles, and CORS only removes the first:

* **CORS.** The server must name your origin explicitly. With credentials in play,
  \`Access-Control-Allow-Origin: *\` is rejected by the browser — a wildcard and cookies are mutually exclusive.
* **The cookie itself.** From \`localhost\` to another origin, the session cookie is a third-party cookie.
  Current browsers restrict those by default, so the requests can succeed while carrying no session at all —
  which surfaces as a login form that reappears after every successful sign-in.

A proxy sidesteps both: the browser only ever talks to your own origin, so nothing is cross-origin and nothing
is third-party.

<Callout title="With a proxy, omit backendUrl">
  Leave it out and the library builds **relative** URLs, which the dev server then forwards. Setting it to the
  remote server defeats the proxy — the browser goes straight there, cross-origin, and you are back to both
  problems.
</Callout>

## What has to be proxied [#what-has-to-be-proxied]

Not just \`/api\`. A search interface reaches the server through several paths, and the ones that are easy to
forget are precisely the ones whose failure is hard to read.

| Path                               | Why                                                                     |
| ---------------------------------- | ----------------------------------------------------------------------- |
| \`/api\`                             | Every call the library makes                                            |
| \`/assets\`                          | Stylesheets and images a document preview's cached rendition references |
| \`/xdownload\`                       | Document downloads and query exports                                    |
| \`/auth/redirect\`, \`/saml/redirect\` | Where an identity provider returns after an OAuth or SAML sign-in       |
| \`/r\`                               | Server-side redirection links                                           |
| \`/endpoints\`                       | Server-declared endpoints                                               |

Miss \`/assets\` and previews render unstyled. Miss the redirect paths and a provider sign-in never comes back —
the loop guard fires and reports that the callback is not authorised for this application, which is technically
true and thoroughly misleading.

<Callout title="API served under a path, such as /sinequa">
  Some deployments expose the API as \`https://host/sinequa/api/v1/...\` rather than \`https://host/api/v1/...\`. Tell
  the library with [\`apiPrefix\`](/atomic/reference/config-keys): \`apiPrefix: "/sinequa"\` makes it request
  \`/sinequa/api/v1/query\`. Behind a dev proxy, proxy \`/sinequa\` **instead of** \`/api\` — the other paths in the table
  stay as they are, unless the server also moves them under the prefix.
</Callout>

## The configuration [#the-configuration]

<Callout title="Where these come from">
  The Angular configuration below is one taken from a working deployment — the path list in particular is what
  practice settled on, not what a specification says. The Vite variant applies that same list, but it has not been
  proven the same way: treat it as a starting point, and add whatever your own deployment turns out to reach.
</Callout>

<CodeSample id="proxy-config" title="A development proxy for a remote Sinequa server">
  <Lang value="js">
    \`\`\`ts title="vite.config.ts" partial
    import basicSsl from "@vitejs/plugin-basic-ssl";
    import { defineConfig } from "vite";

    /** Everything a search interface reaches on the server, not only /api. */
    const PROXIED = ["/api", "/assets", "/xdownload", "/auth/redirect", "/saml/redirect", "/r", "/endpoints"];

    const target = "https://<your-sinequa-server>";

    export default defineConfig({
      // HTTPS is required, not a precaution: the session cookie is \`Secure\`, so it is
      // only kept on an https origin. Unlike the Angular CLI, Vite generates no
      // certificate — this plugin does. \`npm i -D @vitejs/plugin-basic-ssl\`
      plugins: [basicSsl()],

      server: {
        proxy: Object.fromEntries(
          PROXIED.map((path) => [
            path,
            {
              target,
              changeOrigin: true,
              // \`false\` only for a server with a self-signed certificate.
              secure: true,
              ws: true,
            },
          ]),
        ),
      },
    });
    \`\`\`
  </Lang>

  <Lang value="angular">
    <Tabs items="[&#x22;proxy.conf.json&#x22;, &#x22;angular.json&#x22;, &#x22;sinequa.ts&#x22;]">
      <Tab value="proxy.conf.json">
        \`\`\`json title="proxy.conf.json"
        [
          {
            "context": [
              "/api",
              "/xdownload",
              "/auth/redirect",
              "/saml/redirect",
              "/r",
              "/endpoints",
              "/assets"
            ],
            "target": "https://<your-sinequa-server>",
            "secure": true,
            "changeOrigin": true,
            "ws": true
          }
        ]
        \`\`\`
      </Tab>

      <Tab value="angular.json">
        \`\`\`json title="angular.json (excerpt)"
        {
          "projects": {
            "my-app": {
              "architect": {
                "serve": {
                  "options": {
                    "proxyConfig": "proxy.conf.json",
                    "ssl": true
                  }
                }
              }
            }
          }
        }
        \`\`\`

        \`ssl: true\` serves the development application over **HTTPS**, and it belongs with the proxy rather than being
        an extra precaution. The session cookie the server issues is marked \`Secure\`, and the proxied responses carry it
        through to your local origin — so that origin has to be \`https://localhost\`, not \`http://\`. Without it the
        requests succeed and the session quietly does not stick.

        The Angular CLI generates a self-signed certificate on its own, which the browser asks you to accept once.
        \`sslKey\` and \`sslCert\` point at your own certificate when you have one.
      </Tab>

      <Tab value="sinequa.ts">
        \`\`\`ts title="src/app/sinequa.ts" partial
        import { InjectionToken } from "@angular/core";
        import { type AtomicClient, createAtomicClient } from "@sinequa/atomic";

        export const SINEQUA = new InjectionToken<AtomicClient>("Sinequa client", {
          factory: () =>
            createAtomicClient({
              app: "<your-app>",
              // No backendUrl: requests stay relative and the proxy forwards them.
              // In production, the application is served by the Sinequa server, so
              // relative URLs are correct there too — the same build works in both.
            }),
        });
        \`\`\`
      </Tab>
    </Tabs>
  </Lang>

  <Lang value="react">
    \`\`\`ts title="vite.config.ts" partial
    import basicSsl from "@vitejs/plugin-basic-ssl";
    import { defineConfig } from "vite";

    /** Everything a search interface reaches on the server, not only /api. */
    const PROXIED = ["/api", "/assets", "/xdownload", "/auth/redirect", "/saml/redirect", "/r", "/endpoints"];

    const target = "https://<your-sinequa-server>";

    export default defineConfig({
      // HTTPS is required, not a precaution: the session cookie is \`Secure\`, so it is
      // only kept on an https origin. Unlike the Angular CLI, Vite generates no
      // certificate — this plugin does. \`npm i -D @vitejs/plugin-basic-ssl\`
      plugins: [basicSsl()],

      server: {
        proxy: Object.fromEntries(
          PROXIED.map((path) => [
            path,
            {
              target,
              changeOrigin: true,
              // \`false\` only for a server with a self-signed certificate.
              secure: true,
              ws: true,
            },
          ]),
        ),
      },
    });
    \`\`\`
  </Lang>
</CodeSample>

Then run the dev server as usual — \`ng serve\`, \`vite\` — and the application talks only to \`localhost\`.

<Callout type="warn" title="HTTPS is required on both sides">
  Not only the target: **your own dev server** has to serve HTTPS. The session cookie is \`Secure\`, so it is
  dropped on an \`http://\` origin — the requests then succeed while the session silently fails to stick, which
  looks exactly like a broken sign-in.

  The Angular CLI generates the certificate for you with \`ssl: true\`. Vite does not, which is why the
  configuration above adds [\`@vitejs/plugin-basic-ssl\`](https://github.com/vitejs/vite-plugin-basic-ssl). Your
  browser asks you to accept the certificate once, on first load.
</Callout>

## The one build that works everywhere [#the-one-build-that-works-everywhere]

Omitting \`backendUrl\` is not a development-only trick. In production the application is served **by** the
Sinequa server, so relative URLs are already correct. The same build therefore works in both places, and there
is no environment switch to get wrong.

Keep \`backendUrl\` for the cases that genuinely need it: a second backend on one page, a headless consumer with
no origin of its own, or a deployment where CORS is properly configured and the cookie is not an obstacle.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Everything works except document previews, which come back unstyled">
    \`/assets\` is missing from the proxied paths. The preview's HTML loads through \`/api\`, then references its
    stylesheet and images under \`/assets\` — which go unproxied, cross-origin, and fail.
  </Accordion>

  <Accordion title="An OAuth or SAML sign-in never returns">
    The redirect paths are not proxied, so the identity provider's callback lands somewhere your dev server does not
    forward. The session cookie is then set on the wrong origin, the application boots without one, and the loop
    guard raises &#x2A;"did not establish a session — its callback is likely not authorized for this application"*.

    Proxy \`/auth/redirect\` and \`/saml/redirect\`, and register the callback against your development origin. See
    [OAuth and SAML](/atomic/auth/oauth-saml).
  </Accordion>

  <Accordion title="Setting backendUrl and configuring a proxy">
    They contradict each other. With \`backendUrl\` set, the library builds absolute URLs and the browser goes
    straight to the server — the proxy is never involved, and both the CORS and the cookie problem return.

    Pick one. In development, the proxy.
  </Accordion>

  <Accordion title="The server answers an HTML page instead of JSON on /api/v1/app">
    The API is not at the root of the server: the request reached its web application, which answered \`200&#x60; with an
    HTML page. The library reports it as &#x2A;"Expected a JSON response … but the body is not JSON (content-type:
    text/html)"*.

    Check where the server really exposes the API — \`https://host/sinequa/api/v1/app\` answering JSON, for instance —
    and set \`apiPrefix\` to that path (\`"/sinequa"\`), then proxy that path rather than \`/api\`.

    In a browser, \`initializeConfig()\` derives it for you when your application is served from the server itself, at
    \`/sinequa/app/<name>/\`, and \`backendUrl\` is not set. It cannot on a development origin such as \`localhost\`, whose
    URL says nothing about the server: set \`apiPrefix\` explicitly there. An explicit value always wins, and
    \`apiPrefix: ""\` turns the derivation off.
  </Accordion>

  <Accordion title="Serving the application under a sub-path">
    The library builds relative URLs **without a leading slash**: \`api/v1/query\`, not \`/api/v1/query\`. Served from
    the root that resolves to \`/api/v1/query\` and the proxy matches. Served from \`/search/\`, it resolves to
    \`/search/api/v1/query\`, which no \`/api\` rule catches.

    Serve the development application from the root, or add the sub-path to the proxied contexts. This is about where
    *your application* is served; for an API the *server* exposes under a path, use \`apiPrefix\` (previous item).
  </Accordion>

  <Accordion title="A self-signed certificate on the server">
    \`secure: true\` rejects it and the proxy fails with a certificate error. \`secure: false\` accepts it — acceptable
    for a development server on your own network, never a habit to carry into anything else.
  </Accordion>

  <Accordion title="Redirects and cookies come back pointing at \`localhost\`">
    Without it the proxy forwards your \`localhost\` Host header, and a server that validates the host — or issues
    redirects and cookies against it — answers in ways that are hard to attribute. Set it.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Prerequisites" href="/atomic/start/prerequisites">
    The rest of what must be in place, and how to verify each piece.
  </Card>

  <Card title="Your first search" href="/atomic/start/first-search">
    From an empty file to rendered results.
  </Card>

  <Card title="Configuration" href="/atomic/core/configuration">
    What \`backendUrl\` does when you do set it.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"The examples in this documentation set `backendUrl` to the Sinequa server. That works when your application is\n**served from that server**, and it is the deployed case. In development it usually is not: your application\nruns on `localhost` and the server is somewhere else — and then it fails."},{heading:void 0,content:`The fix is a development proxy, and it is not optional.`},{heading:`why-not-just-configure-cors`,content:`Because the session is a cookie, and cookies are harder than headers.`},{heading:`why-not-just-configure-cors`,content:`Two obstacles, and CORS only removes the first:`},{heading:`why-not-just-configure-cors`,content:"**CORS.** The server must name your origin explicitly. With credentials in play,\n`Access-Control-Allow-Origin: *` is rejected by the browser — a wildcard and cookies are mutually exclusive."},{heading:`why-not-just-configure-cors`,content:`**The cookie itself.** From \`localhost\` to another origin, the session cookie is a third-party cookie.
Current browsers restrict those by default, so the requests can succeed while carrying no session at all —
which surfaces as a login form that reappears after every successful sign-in.`},{heading:`why-not-just-configure-cors`,content:`A proxy sidesteps both: the browser only ever talks to your own origin, so nothing is cross-origin and nothing
is third-party.`},{heading:`why-not-just-configure-cors`,content:`Leave it out and the library builds **relative** URLs, which the dev server then forwards. Setting it to the
remote server defeats the proxy — the browser goes straight there, cross-origin, and you are back to both
problems.`},{heading:`what-has-to-be-proxied`,content:"Not just `/api`. A search interface reaches the server through several paths, and the ones that are easy to\nforget are precisely the ones whose failure is hard to read."},{heading:`what-has-to-be-proxied`,content:`Path`},{heading:`what-has-to-be-proxied`,content:`Why`},{heading:`what-has-to-be-proxied`,content:"`/api`"},{heading:`what-has-to-be-proxied`,content:`Every call the library makes`},{heading:`what-has-to-be-proxied`,content:"`/assets`"},{heading:`what-has-to-be-proxied`,content:`Stylesheets and images a document preview's cached rendition references`},{heading:`what-has-to-be-proxied`,content:"`/xdownload`"},{heading:`what-has-to-be-proxied`,content:`Document downloads and query exports`},{heading:`what-has-to-be-proxied`,content:"`/auth/redirect`, `/saml/redirect`"},{heading:`what-has-to-be-proxied`,content:`Where an identity provider returns after an OAuth or SAML sign-in`},{heading:`what-has-to-be-proxied`,content:"`/r`"},{heading:`what-has-to-be-proxied`,content:`Server-side redirection links`},{heading:`what-has-to-be-proxied`,content:"`/endpoints`"},{heading:`what-has-to-be-proxied`,content:`Server-declared endpoints`},{heading:`what-has-to-be-proxied`,content:`Miss \`/assets\` and previews render unstyled. Miss the redirect paths and a provider sign-in never comes back —
the loop guard fires and reports that the callback is not authorised for this application, which is technically
true and thoroughly misleading.`},{heading:`what-has-to-be-proxied`,content:'Some deployments expose the API as `https://host/sinequa/api/v1/...` rather than `https://host/api/v1/...`. Tell\nthe library with `apiPrefix`: `apiPrefix: "/sinequa"` makes it request\n`/sinequa/api/v1/query`. Behind a dev proxy, proxy `/sinequa` **instead of** `/api` — the other paths in the table\nstay as they are, unless the server also moves them under the prefix.'},{heading:`the-configuration`,content:`The Angular configuration below is one taken from a working deployment — the path list in particular is what
practice settled on, not what a specification says. The Vite variant applies that same list, but it has not been
proven the same way: treat it as a starting point, and add whatever your own deployment turns out to reach.`},{heading:`the-configuration`,content:"`ssl: true` serves the development application over **HTTPS**, and it belongs with the proxy rather than being\nan extra precaution. The session cookie the server issues is marked `Secure`, and the proxied responses carry it\nthrough to your local origin — so that origin has to be `https://localhost`, not `http://`. Without it the\nrequests succeed and the session quietly does not stick."},{heading:`the-configuration`,content:"The Angular CLI generates a self-signed certificate on its own, which the browser asks you to accept once.\n`sslKey` and `sslCert` point at your own certificate when you have one."},{heading:`the-configuration`,content:"Then run the dev server as usual — `ng serve`, `vite` — and the application talks only to `localhost`."},{heading:`the-configuration`,content:"Not only the target: **your own dev server** has to serve HTTPS. The session cookie is `Secure`, so it is\ndropped on an `http://` origin — the requests then succeed while the session silently fails to stick, which\nlooks exactly like a broken sign-in."},{heading:`the-configuration`,content:"The Angular CLI generates the certificate for you with `ssl: true`. Vite does not, which is why the\nconfiguration above adds `@vitejs/plugin-basic-ssl`. Your\nbrowser asks you to accept the certificate once, on first load."},{heading:`the-one-build-that-works-everywhere`,content:`Omitting \`backendUrl\` is not a development-only trick. In production the application is served **by** the
Sinequa server, so relative URLs are already correct. The same build therefore works in both places, and there
is no environment switch to get wrong.`},{heading:`the-one-build-that-works-everywhere`,content:"Keep `backendUrl` for the cases that genuinely need it: a second backend on one page, a headless consumer with\nno origin of its own, or a deployment where CORS is properly configured and the cookie is not an obstacle."},{heading:`pitfalls`,content:"`/assets` is missing from the proxied paths. The preview's HTML loads through `/api`, then references its\nstylesheet and images under `/assets` — which go unproxied, cross-origin, and fail."},{heading:`pitfalls`,content:`The redirect paths are not proxied, so the identity provider's callback lands somewhere your dev server does not
forward. The session cookie is then set on the wrong origin, the application boots without one, and the loop
guard raises &#x2A;"did not establish a session — its callback is likely not authorized for this application"*.`},{heading:`pitfalls`,content:"Proxy `/auth/redirect` and `/saml/redirect`, and register the callback against your development origin. See\nOAuth and SAML."},{heading:`pitfalls`,content:"They contradict each other. With `backendUrl` set, the library builds absolute URLs and the browser goes\nstraight to the server — the proxy is never involved, and both the CORS and the cookie problem return."},{heading:`pitfalls`,content:`Pick one. In development, the proxy.`},{heading:`pitfalls`,content:`The API is not at the root of the server: the request reached its web application, which answered \`200&#x60; with an
HTML page. The library reports it as &#x2A;"Expected a JSON response … but the body is not JSON (content-type:
text/html)"*.`},{heading:`pitfalls`,content:'Check where the server really exposes the API — `https://host/sinequa/api/v1/app` answering JSON, for instance —\nand set `apiPrefix` to that path (`"/sinequa"`), then proxy that path rather than `/api`.'},{heading:`pitfalls`,content:'In a browser, `initializeConfig()` derives it for you when your application is served from the server itself, at\n`/sinequa/app/<name>/`, and `backendUrl` is not set. It cannot on a development origin such as `localhost`, whose\nURL says nothing about the server: set `apiPrefix` explicitly there. An explicit value always wins, and\n`apiPrefix: ""` turns the derivation off.'},{heading:`pitfalls`,content:"The library builds relative URLs **without a leading slash**: `api/v1/query`, not `/api/v1/query`. Served from\nthe root that resolves to `/api/v1/query` and the proxy matches. Served from `/search/`, it resolves to\n`/search/api/v1/query`, which no `/api` rule catches."},{heading:`pitfalls`,content:"Serve the development application from the root, or add the sub-path to the proxied contexts. This is about where\n*your application* is served; for an API the *server* exposes under a path, use `apiPrefix` (previous item)."},{heading:`pitfalls`,content:"`secure: true` rejects it and the proxy fails with a certificate error. `secure: false` accepts it — acceptable\nfor a development server on your own network, never a habit to carry into anything else."},{heading:`pitfalls`,content:"Without it the proxy forwards your `localhost` Host header, and a server that validates the host — or issues\nredirects and cookies against it — answers in ways that are hard to attribute. Set it."},{heading:`whats-next`,content:`The rest of what must be in place, and how to verify each piece.`},{heading:`whats-next`,content:`From an empty file to rendered results.`},{heading:`whats-next`,content:"What `backendUrl` does when you do set it."}],headings:[{id:`why-not-just-configure-cors`,content:`Why not just configure CORS`},{id:`what-has-to-be-proxied`,content:`What has to be proxied`},{id:`the-configuration`,content:`The configuration`},{id:`the-one-build-that-works-everywhere`,content:`The one build that works everywhere`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#why-not-just-configure-cors`,title:(0,n.jsx)(n.Fragment,{children:`Why not just configure CORS`})},{depth:2,url:`#what-has-to-be-proxied`,title:(0,n.jsx)(n.Fragment,{children:`What has to be proxied`})},{depth:2,url:`#the-configuration`,title:(0,n.jsx)(n.Fragment,{children:`The configuration`})},{depth:2,url:`#the-one-build-that-works-everywhere`,title:(0,n.jsx)(n.Fragment,{children:`The one build that works everywhere`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,Tab:f,Tabs:p}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`Tab`,!0),p||l(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`The examples in this documentation set `,(0,n.jsx)(t.code,{children:`backendUrl`}),` to the Sinequa server. That works when your application is
`,(0,n.jsx)(t.strong,{children:`served from that server`}),`, and it is the deployed case. In development it usually is not: your application
runs on `,(0,n.jsx)(t.code,{children:`localhost`}),` and the server is somewhere else — and then it fails.`]}),`
`,(0,n.jsx)(t.p,{children:`The fix is a development proxy, and it is not optional.`}),`
`,(0,n.jsx)(t.h2,{id:`why-not-just-configure-cors`,children:`Why not just configure CORS`}),`
`,(0,n.jsx)(t.p,{children:`Because the session is a cookie, and cookies are harder than headers.`}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 476.4565 842.0219999999999" width="476.4565" height="842.0219999999999" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="app" data-to="server" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="cross-origin request" points="198.88400000000001,44.900000000000006 198.88400000000001,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="server" data-to="cors" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="198.88400000000001,198.10000000000002 198.88400000000001,246.10000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="cors" data-to="blocked" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="175.41883333333334,363.42583333333334 175.41883333333334,532.422 97.5175,532.422 97.5175,612.722" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="cors" data-to="cookie" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="222.34916666666666,363.42583333333334 222.34916666666666,398.891 300.2505,398.891 300.2505,479.19100000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="cookie" data-to="nosession" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="third-party,
SameSite" points="271.8453333333333,621.2168333333334 271.8453333333333,685.622 223.77949999999998,685.622 223.77949999999998,773.0719999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="cookie" data-to="ok" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="328.65566666666666,621.2168333333334 328.65566666666666,685.622 376.7215,685.622 376.7215,773.0719999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="app" data-to="server" data-label="cross-origin request">
  <rect x="140.88400000000001" y="87.9" width="115.066" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="198.41700000000003" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">cross-origin request</text>
</g>
<g class="edge-label" data-from="cors" data-to="blocked" data-label="no">
  <rect x="82.5175" y="539.422" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="97.2825" y="554.572" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="cors" data-to="cookie" data-label="yes">
  <rect x="282.2505" y="405.891" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="299.9855" y="421.041" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="cookie" data-to="nosession" data-label="third-party,
SameSite">
  <rect x="188.77949999999998" y="692.622" width="69.328" height="44.6" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="223.4435" y="714.9219999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)"><tspan x="223.4435" dy="-3.3000000000000007">third-party,</tspan><tspan x="223.4435" dy="14.3">SameSite</tspan></text>
</g>
<g class="edge-label" data-from="cookie" data-to="ok" data-label="yes">
  <rect x="358.7215" y="692.622" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="376.4565" y="707.7719999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="node" data-id="app" data-label="localhost:4200" data-shape="rectangle">
  <rect x="134.93099999999998" y="8" width="127.906" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="198.884" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">localhost:4200</text>
</g>
<g class="node" data-id="server" data-label="search.example.com" data-shape="rectangle">
  <rect x="117.147" y="161.2" width="163.474" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="198.88400000000001" y="179.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">search.example.com</text>
</g>
<g class="node" data-id="cors" data-label="CORS allows
the origin?" data-shape="diamond">
  <polygon points="198.884,246.1 269.2795,316.4955 198.884,386.89099999999996 128.4885,316.4955" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="198.884" y="316.4955" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="198.884" dy="-3.9000000000000012">CORS allows</tspan><tspan x="198.884" dy="16.900000000000002">the origin?</tspan></text>
</g>
<g class="node" data-id="blocked" data-label="blocked by the browser" data-shape="rectangle">
  <rect x="8" y="612.722" width="179.035" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="97.5175" y="631.172" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">blocked by the browser</text>
</g>
<g class="node" data-id="cookie" data-label="cookie accepted?" data-shape="diamond">
  <polygon points="300.2505,479.19100000000003 385.466,564.4065 300.2505,649.6220000000001 215.035,564.4065" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="300.2505" y="564.4065" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">cookie accepted?</text>
</g>
<g class="node" data-id="nosession" data-label="request goes through,
&lt;b&gt;no session&lt;/b&gt;" data-shape="rectangle">
  <rect x="138.33750000000003" y="773.0719999999999" width="170.88399999999996" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="223.7795" y="799.9719999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="223.7795" dy="-3.9000000000000012">request goes through,</tspan><tspan x="223.7795" dy="16.900000000000002"><tspan font-weight="bold">no session</tspan></tspan></text>
</g>
<g class="node" data-id="ok" data-label="works" data-shape="rectangle">
  <rect x="337.2215" y="773.0719999999999" width="79" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="376.7215" y="791.5219999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">works</text>
</g>
</svg>`,chart:`flowchart TB
  app["localhost:4200"] -->|"cross-origin request"| server["search.example.com"]
  server --> cors{"CORS allows<br/>the origin?"}
  cors -->|"no"| blocked["blocked by the browser"]
  cors -->|"yes"| cookie{"cookie accepted?"}
  cookie -->|"third-party,<br/>SameSite"| nosession["request goes through,<br/><b>no session</b>"]
  cookie -->|"yes"| ok["works"]`}),`
`,(0,n.jsx)(t.p,{children:`Two obstacles, and CORS only removes the first:`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`CORS.`}),` The server must name your origin explicitly. With credentials in play,
`,(0,n.jsx)(t.code,{children:`Access-Control-Allow-Origin: *`}),` is rejected by the browser — a wildcard and cookies are mutually exclusive.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`The cookie itself.`}),` From `,(0,n.jsx)(t.code,{children:`localhost`}),` to another origin, the session cookie is a third-party cookie.
Current browsers restrict those by default, so the requests can succeed while carrying no session at all —
which surfaces as a login form that reappears after every successful sign-in.`]}),`
`]}),`
`,(0,n.jsx)(t.p,{children:`A proxy sidesteps both: the browser only ever talks to your own origin, so nothing is cross-origin and nothing
is third-party.`}),`
`,(0,n.jsx)(a,{title:`With a proxy, omit backendUrl`,children:(0,n.jsxs)(t.p,{children:[`Leave it out and the library builds `,(0,n.jsx)(t.strong,{children:`relative`}),` URLs, which the dev server then forwards. Setting it to the
remote server defeats the proxy — the browser goes straight there, cross-origin, and you are back to both
problems.`]})}),`
`,(0,n.jsx)(t.h2,{id:`what-has-to-be-proxied`,children:`What has to be proxied`}),`
`,(0,n.jsxs)(t.p,{children:[`Not just `,(0,n.jsx)(t.code,{children:`/api`}),`. A search interface reaches the server through several paths, and the ones that are easy to
forget are precisely the ones whose failure is hard to read.`]}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Path`}),(0,n.jsx)(t.th,{children:`Why`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`/api`})}),(0,n.jsx)(t.td,{children:`Every call the library makes`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`/assets`})}),(0,n.jsx)(t.td,{children:`Stylesheets and images a document preview's cached rendition references`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`/xdownload`})}),(0,n.jsx)(t.td,{children:`Document downloads and query exports`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`/auth/redirect`}),`, `,(0,n.jsx)(t.code,{children:`/saml/redirect`})]}),(0,n.jsx)(t.td,{children:`Where an identity provider returns after an OAuth or SAML sign-in`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`/r`})}),(0,n.jsx)(t.td,{children:`Server-side redirection links`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`/endpoints`})}),(0,n.jsx)(t.td,{children:`Server-declared endpoints`})]})]})]}),`
`,(0,n.jsxs)(t.p,{children:[`Miss `,(0,n.jsx)(t.code,{children:`/assets`}),` and previews render unstyled. Miss the redirect paths and a provider sign-in never comes back —
the loop guard fires and reports that the callback is not authorised for this application, which is technically
true and thoroughly misleading.`]}),`
`,(0,n.jsx)(a,{title:`API served under a path, such as /sinequa`,children:(0,n.jsxs)(t.p,{children:[`Some deployments expose the API as `,(0,n.jsx)(t.code,{children:`https://host/sinequa/api/v1/...`}),` rather than `,(0,n.jsx)(t.code,{children:`https://host/api/v1/...`}),`. Tell
the library with `,(0,n.jsx)(t.a,{href:`/atomic/reference/config-keys`,children:(0,n.jsx)(t.code,{children:`apiPrefix`})}),`: `,(0,n.jsx)(t.code,{children:`apiPrefix: "/sinequa"`}),` makes it request
`,(0,n.jsx)(t.code,{children:`/sinequa/api/v1/query`}),`. Behind a dev proxy, proxy `,(0,n.jsx)(t.code,{children:`/sinequa`}),` `,(0,n.jsx)(t.strong,{children:`instead of`}),` `,(0,n.jsx)(t.code,{children:`/api`}),` — the other paths in the table
stay as they are, unless the server also moves them under the prefix.`]})}),`
`,(0,n.jsx)(t.h2,{id:`the-configuration`,children:`The configuration`}),`
`,(0,n.jsx)(a,{title:`Where these come from`,children:(0,n.jsx)(t.p,{children:`The Angular configuration below is one taken from a working deployment — the path list in particular is what
practice settled on, not what a specification says. The Vite variant applies that same list, but it has not been
proven the same way: treat it as a starting point, and add whatever your own deployment turns out to reach.`})}),`
`,(0,n.jsxs)(c,{id:`proxy-config`,title:`A development proxy for a remote Sinequa server`,children:[(0,n.jsx)(u,{value:`js`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`vite.config.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` basicSsl `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@vitejs/plugin-basic-ssl"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { defineConfig } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "vite"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`/** Everything a search interface reaches on the server, not only /api. */`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` PROXIED`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/api"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/assets"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/xdownload"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/auth/redirect"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/saml/redirect"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/r"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/endpoints"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`];`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` target`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "https://<your-sinequa-server>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` default`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` defineConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:"  // HTTPS is required, not a precaution: the session cookie is `Secure`, so it is"})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // only kept on an https origin. Unlike the Angular CLI, Vite generates no`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:"  // certificate — this plugin does. `npm i -D @vitejs/plugin-basic-ssl`"})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  plugins: [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`basicSsl`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()],`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  server: {`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    proxy: Object.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`fromEntries`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`      PROXIED`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`map`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`((`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`path`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        path,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`          target,`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`          changeOrigin: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:"          // `false` only for a server with a self-signed certificate."})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`          secure: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`          ws: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        },`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      ]),`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    ),`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  },`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})})]})})})}),(0,n.jsx)(u,{value:`angular`,children:(0,n.jsxs)(p,{items:[`proxy.conf.json`,`angular.json`,`sinequa.ts`],children:[(0,n.jsx)(f,{value:`proxy.conf.json`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`proxy.conf.json`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  {`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    "context"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: [`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      "/api"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      "/xdownload"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      "/auth/redirect"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      "/saml/redirect"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      "/r"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      "/endpoints"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      "/assets"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    ],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    "target"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"https://<your-sinequa-server>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    "secure"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    "changeOrigin"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    "ws"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]`})})]})})})}),(0,n.jsxs)(f,{value:`angular.json`,children:[(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`angular.json (excerpt)`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`  "projects"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    "my-app"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`      "architect"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`        "serve"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`          "options"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`            "proxyConfig"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"proxy.conf.json"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`            "ssl"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`          }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})}),(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`ssl: true`}),` serves the development application over `,(0,n.jsx)(t.strong,{children:`HTTPS`}),`, and it belongs with the proxy rather than being
an extra precaution. The session cookie the server issues is marked `,(0,n.jsx)(t.code,{children:`Secure`}),`, and the proxied responses carry it
through to your local origin — so that origin has to be `,(0,n.jsx)(t.code,{children:`https://localhost`}),`, not `,(0,n.jsx)(t.code,{children:`http://`}),`. Without it the
requests succeed and the session quietly does not stick.`]}),(0,n.jsxs)(t.p,{children:[`The Angular CLI generates a self-signed certificate on its own, which the browser asks you to accept once.
`,(0,n.jsx)(t.code,{children:`sslKey`}),` and `,(0,n.jsx)(t.code,{children:`sslCert`}),` point at your own certificate when you have one.`]})]}),(0,n.jsx)(f,{value:`sinequa.ts`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/app/sinequa.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { InjectionToken } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` AtomicClient, createAtomicClient } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` SINEQUA`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` new`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` InjectionToken`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`AtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Sinequa client"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  factory`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    createAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      app: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"<your-app>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`      // No backendUrl: requests stay relative and the proxy forwards them.`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`      // In production, the application is served by the Sinequa server, so`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`      // relative URLs are correct there too — the same build works in both.`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    }),`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})})]})})})})]})}),(0,n.jsx)(u,{value:`react`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`vite.config.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` basicSsl `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@vitejs/plugin-basic-ssl"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { defineConfig } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "vite"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`/** Everything a search interface reaches on the server, not only /api. */`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` PROXIED`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/api"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/assets"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/xdownload"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/auth/redirect"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/saml/redirect"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/r"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/endpoints"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`];`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` target`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "https://<your-sinequa-server>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` default`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` defineConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:"  // HTTPS is required, not a precaution: the session cookie is `Secure`, so it is"})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // only kept on an https origin. Unlike the Angular CLI, Vite generates no`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:"  // certificate — this plugin does. `npm i -D @vitejs/plugin-basic-ssl`"})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  plugins: [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`basicSsl`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()],`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  server: {`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    proxy: Object.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`fromEntries`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`      PROXIED`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`map`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`((`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`path`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        path,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`          target,`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`          changeOrigin: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:"          // `false` only for a server with a self-signed certificate."})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`          secure: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`          ws: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        },`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      ]),`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    ),`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  },`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})})]})})})})]}),`
`,(0,n.jsxs)(t.p,{children:[`Then run the dev server as usual — `,(0,n.jsx)(t.code,{children:`ng serve`}),`, `,(0,n.jsx)(t.code,{children:`vite`}),` — and the application talks only to `,(0,n.jsx)(t.code,{children:`localhost`}),`.`]}),`
`,(0,n.jsxs)(a,{type:`warn`,title:`HTTPS is required on both sides`,children:[(0,n.jsxs)(t.p,{children:[`Not only the target: `,(0,n.jsx)(t.strong,{children:`your own dev server`}),` has to serve HTTPS. The session cookie is `,(0,n.jsx)(t.code,{children:`Secure`}),`, so it is
dropped on an `,(0,n.jsx)(t.code,{children:`http://`}),` origin — the requests then succeed while the session silently fails to stick, which
looks exactly like a broken sign-in.`]}),(0,n.jsxs)(t.p,{children:[`The Angular CLI generates the certificate for you with `,(0,n.jsx)(t.code,{children:`ssl: true`}),`. Vite does not, which is why the
configuration above adds `,(0,n.jsx)(t.a,{href:`https://github.com/vitejs/vite-plugin-basic-ssl`,children:(0,n.jsx)(t.code,{children:`@vitejs/plugin-basic-ssl`})}),`. Your
browser asks you to accept the certificate once, on first load.`]})]}),`
`,(0,n.jsx)(t.h2,{id:`the-one-build-that-works-everywhere`,children:`The one build that works everywhere`}),`
`,(0,n.jsxs)(t.p,{children:[`Omitting `,(0,n.jsx)(t.code,{children:`backendUrl`}),` is not a development-only trick. In production the application is served `,(0,n.jsx)(t.strong,{children:`by`}),` the
Sinequa server, so relative URLs are already correct. The same build therefore works in both places, and there
is no environment switch to get wrong.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Keep `,(0,n.jsx)(t.code,{children:`backendUrl`}),` for the cases that genuinely need it: a second backend on one page, a headless consumer with
no origin of its own, or a deployment where CORS is properly configured and the cookie is not an obstacle.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`Everything works except document previews, which come back unstyled`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`/assets`}),` is missing from the proxied paths. The preview's HTML loads through `,(0,n.jsx)(t.code,{children:`/api`}),`, then references its
stylesheet and images under `,(0,n.jsx)(t.code,{children:`/assets`}),` — which go unproxied, cross-origin, and fail.`]})}),(0,n.jsxs)(r,{title:`An OAuth or SAML sign-in never returns`,children:[(0,n.jsxs)(t.p,{children:[`The redirect paths are not proxied, so the identity provider's callback lands somewhere your dev server does not
forward. The session cookie is then set on the wrong origin, the application boots without one, and the loop
guard raises `,(0,n.jsx)(t.em,{children:`"did not establish a session — its callback is likely not authorized for this application"`}),`.`]}),(0,n.jsxs)(t.p,{children:[`Proxy `,(0,n.jsx)(t.code,{children:`/auth/redirect`}),` and `,(0,n.jsx)(t.code,{children:`/saml/redirect`}),`, and register the callback against your development origin. See
`,(0,n.jsx)(t.a,{href:`/atomic/auth/oauth-saml`,children:`OAuth and SAML`}),`.`]})]}),(0,n.jsxs)(r,{title:`Setting backendUrl and configuring a proxy`,children:[(0,n.jsxs)(t.p,{children:[`They contradict each other. With `,(0,n.jsx)(t.code,{children:`backendUrl`}),` set, the library builds absolute URLs and the browser goes
straight to the server — the proxy is never involved, and both the CORS and the cookie problem return.`]}),(0,n.jsx)(t.p,{children:`Pick one. In development, the proxy.`})]}),(0,n.jsxs)(r,{title:`The server answers an HTML page instead of JSON on /api/v1/app`,children:[(0,n.jsxs)(t.p,{children:[`The API is not at the root of the server: the request reached its web application, which answered `,(0,n.jsx)(t.code,{children:`200`}),` with an
HTML page. The library reports it as `,(0,n.jsx)(t.em,{children:`"Expected a JSON response … but the body is not JSON (content-type:
text/html)"`}),`.`]}),(0,n.jsxs)(t.p,{children:[`Check where the server really exposes the API — `,(0,n.jsx)(t.code,{children:`https://host/sinequa/api/v1/app`}),` answering JSON, for instance —
and set `,(0,n.jsx)(t.code,{children:`apiPrefix`}),` to that path (`,(0,n.jsx)(t.code,{children:`"/sinequa"`}),`), then proxy that path rather than `,(0,n.jsx)(t.code,{children:`/api`}),`.`]}),(0,n.jsxs)(t.p,{children:[`In a browser, `,(0,n.jsx)(t.code,{children:`initializeConfig()`}),` derives it for you when your application is served from the server itself, at
`,(0,n.jsx)(t.code,{children:`/sinequa/app/<name>/`}),`, and `,(0,n.jsx)(t.code,{children:`backendUrl`}),` is not set. It cannot on a development origin such as `,(0,n.jsx)(t.code,{children:`localhost`}),`, whose
URL says nothing about the server: set `,(0,n.jsx)(t.code,{children:`apiPrefix`}),` explicitly there. An explicit value always wins, and
`,(0,n.jsx)(t.code,{children:`apiPrefix: ""`}),` turns the derivation off.`]})]}),(0,n.jsxs)(r,{title:`Serving the application under a sub-path`,children:[(0,n.jsxs)(t.p,{children:[`The library builds relative URLs `,(0,n.jsx)(t.strong,{children:`without a leading slash`}),`: `,(0,n.jsx)(t.code,{children:`api/v1/query`}),`, not `,(0,n.jsx)(t.code,{children:`/api/v1/query`}),`. Served from
the root that resolves to `,(0,n.jsx)(t.code,{children:`/api/v1/query`}),` and the proxy matches. Served from `,(0,n.jsx)(t.code,{children:`/search/`}),`, it resolves to
`,(0,n.jsx)(t.code,{children:`/search/api/v1/query`}),`, which no `,(0,n.jsx)(t.code,{children:`/api`}),` rule catches.`]}),(0,n.jsxs)(t.p,{children:[`Serve the development application from the root, or add the sub-path to the proxied contexts. This is about where
`,(0,n.jsx)(t.em,{children:`your application`}),` is served; for an API the `,(0,n.jsx)(t.em,{children:`server`}),` exposes under a path, use `,(0,n.jsx)(t.code,{children:`apiPrefix`}),` (previous item).`]})]}),(0,n.jsx)(r,{title:`A self-signed certificate on the server`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`secure: true`}),` rejects it and the proxy fails with a certificate error. `,(0,n.jsx)(t.code,{children:`secure: false`}),` accepts it — acceptable
for a development server on your own network, never a habit to carry into anything else.`]})}),(0,n.jsx)(r,{title:"Redirects and cookies come back pointing at `localhost`",children:(0,n.jsxs)(t.p,{children:[`Without it the proxy forwards your `,(0,n.jsx)(t.code,{children:`localhost`}),` Host header, and a server that validates the host — or issues
redirects and cookies against it — answers in ways that are hard to attribute. Set it.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Prerequisites`,href:`/atomic/start/prerequisites`,children:(0,n.jsx)(t.p,{children:`The rest of what must be in place, and how to verify each piece.`})}),(0,n.jsx)(o,{title:`Your first search`,href:`/atomic/start/first-search`,children:(0,n.jsx)(t.p,{children:`From an empty file to rendered results.`})}),(0,n.jsx)(o,{title:`Configuration`,href:`/atomic/core/configuration`,children:(0,n.jsxs)(t.p,{children:[`What `,(0,n.jsx)(t.code,{children:`backendUrl`}),` does when you do set it.`]})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};