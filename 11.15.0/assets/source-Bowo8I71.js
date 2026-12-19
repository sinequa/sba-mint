import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Configuration`,description:`Which keys matter, what the server resolves for you, and the three keys that are not what they look like.`,icon:`Settings`},i=`

Two keys get you running: where the server is, and which application to use. Everything else has a working
default or is decided by the server.

## Setting it [#setting-it]

<CodeSample id="config-set" title="Configuring a client">
  <Lang value="js">
    \`\`\`ts title="src/sinequa.ts"
    import { AuthMode, createAtomicClient } from "@sinequa/atomic";

    export const sinequa = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",

      // Optional. Omit it and the server's pre-login response decides.
      authMode: AuthMode.unknown(),

      // Sent as \`ui-language\`, and as the request \`locale\`.
      uiLanguage: "en",
    });

    // Later changes are merged, not replaced.
    sinequa.configure({ uiLanguage: "fr" });

    await sinequa.initializeConfig();
    \`\`\`
  </Lang>

  <Lang value="angular">
    \`\`\`ts title="src/app/sinequa.ts"
    import { InjectionToken, inject, provideAppInitializer } from "@angular/core";
    import { type AtomicClient, createAtomicClient } from "@sinequa/atomic";
    import { environment } from "../environments/environment";

    export const SINEQUA = new InjectionToken<AtomicClient>("Sinequa client", {
      // AtomicClientConfig accepts every application configuration key, so an
      // environment object can be spread in without a cast.
      factory: () => createAtomicClient({ ...environment.sinequa }),
    });

    export function provideSinequa() {
      return provideAppInitializer(async () => {
        const client = inject(SINEQUA);
        await client.initializeConfig();
        await client.auth.login();
      });
    }
    \`\`\`
  </Lang>

  <Lang value="react">
    \`\`\`ts title="src/sinequa.ts"
    import { createAtomicClient } from "@sinequa/atomic";

    export const sinequa = createAtomicClient({
      // Both keys are optional: served from the Sinequa origin under /app/<name>,
      // the client derives them from the page URL.
      app: import.meta.env.VITE_SINEQUA_APP,
      backendUrl: import.meta.env.VITE_SINEQUA_URL,
      uiLanguage: navigator.language.slice(0, 2),
    });

    export const ready = (async () => {
      await sinequa.initializeConfig();
      await sinequa.auth.login();
    })();
    \`\`\`
  </Lang>
</CodeSample>

The free-function equivalent is \`setGlobalConfig(...)\`, which merges into \`globalConfig\` — the configuration the
default client reads. See [The client](/atomic/core/client).

## What \`initializeConfig()\` resolves [#what-initializeconfig-resolves]

It is not optional bookkeeping: it fills in what you left out and settles how to authenticate.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 482.46849999999995 708.154&#x22; width=&#x22;482.46849999999995&#x22; height=&#x22;708.154&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;start&#x22; data-to=&#x22;derive&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;232.89799999999997,44.900000000000006 232.89799999999997,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;derive&#x22; data-to=&#x22;mode&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;232.89799999999997,163.60000000000002 232.89799999999997,211.60000000000002&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;mode&#x22; data-to=&#x22;skip&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;204.1223333333333,355.47833333333335 204.1223333333333,396.254 111.59649999999999,396.254 111.59649999999999,476.55400000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;mode&#x22; data-to=&#x22;pre&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;261.67366666666663,355.47833333333335 261.67366666666663,396.2540000000001 354.19949999999994,396.2540000000001 354.19949999999994,476.5540000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;pre&#x22; data-to=&#x22;detect&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;354.19949999999994,513.4540000000001 354.19949999999994,561.4540000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;detect&#x22; data-to=&#x22;settled&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;354.19949999999994,598.354 354.19949999999994,646.354&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;mode&#x22; data-to=&#x22;skip&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;93.59649999999999&#x22; y=&#x22;403.254&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;111.33149999999999&#x22; y=&#x22;418.404&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;mode&#x22; data-to=&#x22;pre&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;339.19949999999994&#x22; y=&#x22;403.2540000000001&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;353.96449999999993&#x22; y=&#x22;418.40400000000005&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;start&#x22; data-label=&#x22;initializeConfig()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;165.98099999999997&#x22; y=&#x22;8&#x22; width=&#x22;133.834&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;232.89799999999997&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>initializeConfig()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;derive&#x22; data-label=&#x22;backendUrl ??= page origin
apiPrefix ??= path before /app/ (same-origin only)
app ??= /app/&lt;name&gt; from the URL&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;70.0215&#x22; y=&#x22;92.9&#x22; width=&#x22;325.75299999999993&#x22; height=&#x22;70.7&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;232.89799999999997&#x22; y=&#x22;128.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;232.89799999999997&#x22; dy=&#x22;-12.350000000000001&#x22;>backendUrl ??= page origin</tspan><tspan x=&#x22;232.89799999999997&#x22; dy=&#x22;16.900000000000002&#x22;>apiPrefix ??= path before /app/ (same-origin only)</tspan><tspan x=&#x22;232.89799999999997&#x22; dy=&#x22;16.900000000000002&#x22;>app ??= /app/&lt;name&gt; from the URL</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;mode&#x22; data-label=&#x22;authMode already
credentials?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;232.89799999999997,211.60000000000002 319.22499999999997,297.927 232.89799999999997,384.254 146.57099999999997,297.927&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;232.89799999999997&#x22; y=&#x22;297.927&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;232.89799999999997&#x22; dy=&#x22;-3.9000000000000012&#x22;>authMode already</tspan><tspan x=&#x22;232.89799999999997&#x22; dy=&#x22;16.900000000000002&#x22;>credentials?</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;skip&#x22; data-label=&#x22;no request:
a form needs no server input&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;476.55400000000003&#x22; width=&#x22;207.19299999999998&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;111.59649999999999&#x22; y=&#x22;503.454&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;111.59649999999999&#x22; dy=&#x22;-3.9000000000000012&#x22;>no request:</tspan><tspan x=&#x22;111.59649999999999&#x22; dy=&#x22;16.900000000000002&#x22;>a form needs no server input</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;pre&#x22; data-label=&#x22;GET api/v1/app?preLogin=true&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;243.19299999999998&#x22; y=&#x22;476.5540000000001&#x22; width=&#x22;222.01299999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;354.19949999999994&#x22; y=&#x22;495.0040000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>GET api/v1/app?preLogin=true</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;detect&#x22; data-label=&#x22;detectAuthMode(config, preLogin)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;233.9305&#x22; y=&#x22;561.4540000000001&#x22; width=&#x22;240.53799999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;354.19949999999994&#x22; y=&#x22;579.9040000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>detectAuthMode(config, preLogin)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;settled&#x22; data-label=&#x22;authMode settled
providers recorded&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;274.31499999999994&#x22; y=&#x22;646.354&#x22; width=&#x22;159.769&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;354.19949999999994&#x22; y=&#x22;673.254&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;354.19949999999994&#x22; dy=&#x22;-3.9000000000000012&#x22;>authMode settled</tspan><tspan x=&#x22;354.19949999999994&#x22; dy=&#x22;16.900000000000002&#x22;>providers recorded</tspan></text>
</g>
</svg>"
  chart="flowchart TB
  start[&#x22;initializeConfig()&#x22;] --> derive[&#x22;backendUrl ??= page origin<br/>apiPrefix ??= path before /app/ (same-origin only)<br/>app ??= /app/&lt;name&gt; from the URL&#x22;]
  derive --> mode{&#x22;authMode already<br/>credentials?&#x22;}
  mode -->|&#x22;yes&#x22;| skip[&#x22;no request:<br/>a form needs no server input&#x22;]
  mode -->|&#x22;no&#x22;| pre[&#x22;GET api/v1/app?preLogin=true&#x22;]
  pre --> detect[&#x22;detectAuthMode(config, preLogin)&#x22;]
  detect --> settled[&#x22;authMode settled<br/>providers recorded&#x22;]"
/>

Precedence when settling the mode: an explicit \`authMode\` other than \`unknown\` always wins, then
\`bearerToken\`, then an OAuth provider, then a SAML provider, then \`unknown\`. So declaring the mode is how you
override what the server announces.

## Keys [#keys]

<TypeTable
  type="{
  app: {
    type: &#x22;string&#x22;,
    description:
      &#x22;The web application name. Derived from a /app/<name> or /app-debug/<name> page URL when omitted. Sent in the body of every mutating request.&#x22;,
  },
  backendUrl: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Origin of the server. Defaults to the page origin. When absent, requests stay relative — never prefixed with 'undefined'.&#x22;,
  },
  apiPrefix: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Path between backendUrl and every endpoint, when the API lives under a path (apiPrefix: '/sinequa' gives <backendUrl>/sinequa/api/v1/...). In a browser it is derived from the page URL — the path before /app/ or /app-debug/ — only when neither backendUrl nor apiPrefix is configured, so an explicit backendUrl disables it. An explicit value always wins; '' opts out. Never needed behind a dev proxy.&#x22;,
  },
  authMode: {
    type: &#x22;AuthMode&#x22;,
    default: &#x22;AuthMode.unknown()&#x22;,
    description:
      &#x22;The single source of truth for the authentication method. An explicit value other than unknown() is never overridden by the server.&#x22;,
  },
  auth: {
    type: &#x22;AuthOptions&#x22;,
    description:
      &#x22;Cross-cutting knobs of the authentication layer: timeout, probe endpoint, injectable storage/logger/fetch, and the 401 recovery hook. See below.&#x22;,
  },
  uiLanguage: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Sent as \`ui-language\`, and used as the request \`locale\` when the query does not set one. Omitted entirely when unset, so the server keeps its own default.&#x22;,
  },
  aggregationCounts: {
    type: &#x22;Record<string, number>&#x22;,
    description:
      &#x22;Page size per facet, keyed by aggregation name — the CCAggregation.count the administrator configured. The query response does not repeat it, so declaring it once is what makes $hasMore and facet paging correct. Falls back to 10 per facet.&#x22;,
  },
  bearerToken: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Legacy equivalent of AuthMode.bearer(token). Prefer the mode, which also carries the sessionCookie option.&#x22;,
  },
  autoOAuthProvider: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Legacy provider name. Prefer AuthMode.oauth(provider); the key is still read as a fallback, and may be supplied by the server's pre-login response.&#x22;,
  },
  autoSAMLProvider: { type: &#x22;string&#x22;, description: &#x22;The same, for SAML.&#x22; },
  userOverride: {
    type: &#x22;{ username: string; domain: string }&#x22;,
    description: &#x22;The identity to impersonate. Only in effect while userOverrideActive is true.&#x22;,
  },
  userOverrideActive: {
    type: &#x22;boolean&#x22;,
    description:
      &#x22;Turns impersonation on. Also changes what logout() does: the session cookie is deliberately left alone.&#x22;,
  },
}"
/>

### \`auth\` — the authentication layer's own options [#auth--the-authentication-layers-own-options]

<TypeTable
  type="{
  timeoutMs: {
    type: &#x22;number&#x22;,
    default: &#x22;10000&#x22;,
    description: &#x22;Applies to every request the sign-in itself makes. A timeout rejects with a TimeoutError.&#x22;,
  },
  probeEndpoint: {
    type: &#x22;string&#x22;,
    default: '&#x22;api/v1/principal&#x22;',
    description:
      &#x22;The protected endpoint hit to make the server run its authentication challenge. Only relevant to ambient SSO.&#x22;,
  },
  credentials: {
    type: &#x22;RequestCredentials&#x22;,
    default: '&#x22;include&#x22;',
    description:
      &#x22;The session lives in a cookie, so this must stay 'include' for a cross-origin deployment. Changing it to silence a CORS error removes the session instead.&#x22;,
  },
  storage: {
    type: &#x22;{ session?: TokenStorage; local?: TokenStorage }&#x22;,
    description:
      &#x22;Where the CSRF token and the auth markers are kept. Injecting an in-memory implementation is what makes tests deterministic and Node usage possible.&#x22;,
  },
  logger: {
    type: &#x22;AtomicLogger&#x22;,
    description: &#x22;Receives what the library would otherwise swallow — best-effort failures are logged at debug.&#x22;,
  },
  fetch: {
    type: &#x22;typeof fetch&#x22;,
    description: &#x22;The transport for ordinary requests. Injecting it removes the need for module mocks in tests.&#x22;,
  },
  recoverFromUnauthorized: {
    type: &#x22;(ctx: { endpoint, error }) => Promise<boolean>&#x22;,
    description:
      &#x22;Called on a 401. Return true once the session is usable and the request is replayed once. The documented replacement for an HTTP error interceptor.&#x22;,
  },
}"
/>

See [Handling a 401](/atomic/auth/handling-401) for the hook, and [Testing](/atomic/integration/testing) for the
injectable trio.

## Keys that are not what they look like [#keys-that-are-not-what-they-look-like]

Three keys exist on the configuration type:

| Key            | What actually happens                                                                                                                                                                                                                                                                                                           |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| \`logLevel\`     | Applied by \`setGlobalConfig({ logLevel })\` (since 2.4), which forwards to \`configureLogger({ level })\` — see [Logging](/atomic/integration/logging). **Not** applied by \`createAtomicClient({ logLevel })\` nor \`client.configure({ logLevel })\`: the logger is process-wide, so a client scopes its logging with \`auth.logger\`. |
| \`loginPath\`    | Inert in \`@sinequa/atomic\` and \`@deprecated\` there: the library never navigates to it. Your own router decides. Read by \`@sinequa/atomic-angular\`.                                                                                                                                                                              |
| \`createRoutes\` | Inert in \`@sinequa/atomic\` and \`@deprecated\` there. Read by \`@sinequa/atomic-angular\`.                                                                                                                                                                                                                                          |

Setting \`logLevel\` on a client and expecting quieter logs is the one that costs people time.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Configuration is merged, never replaced">
    \`configure()\` and \`setGlobalConfig()\` both shallow-merge. Passing a partial object does not clear the keys you
    left out — which is what you want for \`uiLanguage\`, and a surprise for a nested object:

    \`\`\`ts title="a nested key is replaced wholesale" partial
    client.configure({ auth: { timeoutMs: 30000 } });
    // Any previously configured auth.storage, auth.logger or auth.fetch is now gone.
    \`\`\`

    Spread the existing value when changing one nested option:

    \`\`\`ts title="keeping the rest" partial
    client.configure({ auth: { ...client.config.auth, timeoutMs: 30000 } });
    \`\`\`
  </Accordion>

  <Accordion title="The deprecated booleans cannot be spread">
    \`useCredentials\`, \`useSSO\` and \`useSAML\` are read-only, non-enumerable getters derived from \`authMode\`. Three
    consequences: writing to one throws, \`{ ...globalConfig }\` does not copy them, and \`Object.assign\` will not
    overwrite them.

    They still work for reading, and \`setGlobalConfig({ useSSO: true })\` is translated into the matching mode. New
    code should use \`authMode\` and \`authMode.kind\` instead.
  </Accordion>

  <Accordion title="Unknown keys are accepted, but come back as unknown">
    The configuration type ends in \`Record<string, unknown>\`, so application-specific extras can ride along:

    \`\`\`ts title="your own keys" partial
    client.configure({ myFeatureFlag: true });

    const flag = client.config.myFeatureFlag;        // unknown, not boolean
    const enabled = client.config.myFeatureFlag === true;  // narrow it yourself
    \`\`\`

    This is deliberate: the previous typing intersected with \`Record<string, any>\`, which disabled checking on the
    whole object — including the keys that *are* declared.
  </Accordion>

  <Accordion title="A per-request locale beats the configured one">
    \`uiLanguage\` sets the default \`locale\` of every request body. A query that carries its own \`locale\` overrides
    it, and with neither set the browser's language is used as a last resort. So an interface switched to English
    while \`uiLanguage\` is unset still asks the server in the browser's language.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Callout title="One key is worth setting deliberately">
  \`aggregationCounts\` is the only key whose absence silently degrades a feature: without it the library assumes
  ten values per facet, and a facet configured otherwise reports "load more" wrongly in both directions. One call
  at start-up fixes it — see [Aggregations](/atomic/search/aggregations).
</Callout>

<Cards>
  <Card title="Query anatomy" href="/atomic/core/query">
    What you send on every search.
  </Card>

  <Card title="Server configuration" href="/atomic/core/server-config">
    The configuration the *server* owns, and how to read it.
  </Card>

  <Card title="Configuration keys" href="/atomic/reference/config-keys">
    The same keys as a lookup table.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`Two keys get you running: where the server is, and which application to use. Everything else has a working
default or is decided by the server.`},{heading:`setting-it`,content:"The free-function equivalent is `setGlobalConfig(...)`, which merges into `globalConfig` — the configuration the\ndefault client reads. See The client."},{heading:`what-initializeconfig-resolves`,content:`It is not optional bookkeeping: it fills in what you left out and settles how to authenticate.`},{heading:`what-initializeconfig-resolves`,content:"Precedence when settling the mode: an explicit `authMode` other than `unknown` always wins, then\n`bearerToken`, then an OAuth provider, then a SAML provider, then `unknown`. So declaring the mode is how you\noverride what the server announces."},{heading:`keys`,content:`<TypeTable
  type="{
  app: {
    type: &#x22;string&#x22;,
    description:
      &#x22;The web application name. Derived from a /app/<name> or /app-debug/<name> page URL when omitted. Sent in the body of every mutating request.&#x22;,
  },
  backendUrl: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Origin of the server. Defaults to the page origin. When absent, requests stay relative — never prefixed with 'undefined'.&#x22;,
  },
  apiPrefix: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Path between backendUrl and every endpoint, when the API lives under a path (apiPrefix: '/sinequa' gives <backendUrl>/sinequa/api/v1/...). In a browser it is derived from the page URL — the path before /app/ or /app-debug/ — only when neither backendUrl nor apiPrefix is configured, so an explicit backendUrl disables it. An explicit value always wins; '' opts out. Never needed behind a dev proxy.&#x22;,
  },
  authMode: {
    type: &#x22;AuthMode&#x22;,
    default: &#x22;AuthMode.unknown()&#x22;,
    description:
      &#x22;The single source of truth for the authentication method. An explicit value other than unknown() is never overridden by the server.&#x22;,
  },
  auth: {
    type: &#x22;AuthOptions&#x22;,
    description:
      &#x22;Cross-cutting knobs of the authentication layer: timeout, probe endpoint, injectable storage/logger/fetch, and the 401 recovery hook. See below.&#x22;,
  },
  uiLanguage: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Sent as \`ui-language\`, and used as the request \`locale\` when the query does not set one. Omitted entirely when unset, so the server keeps its own default.&#x22;,
  },
  aggregationCounts: {
    type: &#x22;Record<string, number>&#x22;,
    description:
      &#x22;Page size per facet, keyed by aggregation name — the CCAggregation.count the administrator configured. The query response does not repeat it, so declaring it once is what makes $hasMore and facet paging correct. Falls back to 10 per facet.&#x22;,
  },
  bearerToken: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Legacy equivalent of AuthMode.bearer(token). Prefer the mode, which also carries the sessionCookie option.&#x22;,
  },
  autoOAuthProvider: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Legacy provider name. Prefer AuthMode.oauth(provider); the key is still read as a fallback, and may be supplied by the server's pre-login response.&#x22;,
  },
  autoSAMLProvider: { type: &#x22;string&#x22;, description: &#x22;The same, for SAML.&#x22; },
  userOverride: {
    type: &#x22;{ username: string; domain: string }&#x22;,
    description: &#x22;The identity to impersonate. Only in effect while userOverrideActive is true.&#x22;,
  },
  userOverrideActive: {
    type: &#x22;boolean&#x22;,
    description:
      &#x22;Turns impersonation on. Also changes what logout() does: the session cookie is deliberately left alone.&#x22;,
  },
}"
/>`},{heading:`auth--the-authentication-layers-own-options`,content:`<TypeTable
  type="{
  timeoutMs: {
    type: &#x22;number&#x22;,
    default: &#x22;10000&#x22;,
    description: &#x22;Applies to every request the sign-in itself makes. A timeout rejects with a TimeoutError.&#x22;,
  },
  probeEndpoint: {
    type: &#x22;string&#x22;,
    default: '&#x22;api/v1/principal&#x22;',
    description:
      &#x22;The protected endpoint hit to make the server run its authentication challenge. Only relevant to ambient SSO.&#x22;,
  },
  credentials: {
    type: &#x22;RequestCredentials&#x22;,
    default: '&#x22;include&#x22;',
    description:
      &#x22;The session lives in a cookie, so this must stay 'include' for a cross-origin deployment. Changing it to silence a CORS error removes the session instead.&#x22;,
  },
  storage: {
    type: &#x22;{ session?: TokenStorage; local?: TokenStorage }&#x22;,
    description:
      &#x22;Where the CSRF token and the auth markers are kept. Injecting an in-memory implementation is what makes tests deterministic and Node usage possible.&#x22;,
  },
  logger: {
    type: &#x22;AtomicLogger&#x22;,
    description: &#x22;Receives what the library would otherwise swallow — best-effort failures are logged at debug.&#x22;,
  },
  fetch: {
    type: &#x22;typeof fetch&#x22;,
    description: &#x22;The transport for ordinary requests. Injecting it removes the need for module mocks in tests.&#x22;,
  },
  recoverFromUnauthorized: {
    type: &#x22;(ctx: { endpoint, error }) => Promise<boolean>&#x22;,
    description:
      &#x22;Called on a 401. Return true once the session is usable and the request is replayed once. The documented replacement for an HTTP error interceptor.&#x22;,
  },
}"
/>`},{heading:`auth--the-authentication-layers-own-options`,content:`See Handling a 401 for the hook, and Testing for the
injectable trio.`},{heading:`keys-that-are-not-what-they-look-like`,content:`Three keys exist on the configuration type:`},{heading:`keys-that-are-not-what-they-look-like`,content:`Key`},{heading:`keys-that-are-not-what-they-look-like`,content:`What actually happens`},{heading:`keys-that-are-not-what-they-look-like`,content:"`logLevel`"},{heading:`keys-that-are-not-what-they-look-like`,content:"Applied by `setGlobalConfig({ logLevel })` (since 2.4), which forwards to `configureLogger({ level })` — see Logging. **Not** applied by `createAtomicClient({ logLevel })` nor `client.configure({ logLevel })`: the logger is process-wide, so a client scopes its logging with `auth.logger`."},{heading:`keys-that-are-not-what-they-look-like`,content:"`loginPath`"},{heading:`keys-that-are-not-what-they-look-like`,content:"Inert in `@sinequa/atomic` and `@deprecated` there: the library never navigates to it. Your own router decides. Read by `@sinequa/atomic-angular`."},{heading:`keys-that-are-not-what-they-look-like`,content:"`createRoutes`"},{heading:`keys-that-are-not-what-they-look-like`,content:"Inert in `@sinequa/atomic` and `@deprecated` there. Read by `@sinequa/atomic-angular`."},{heading:`keys-that-are-not-what-they-look-like`,content:"Setting `logLevel` on a client and expecting quieter logs is the one that costs people time."},{heading:`pitfalls`,content:"`configure()` and `setGlobalConfig()` both shallow-merge. Passing a partial object does not clear the keys you\nleft out — which is what you want for `uiLanguage`, and a surprise for a nested object:"},{heading:`pitfalls`,content:`Spread the existing value when changing one nested option:`},{heading:`pitfalls`,content:"`useCredentials`, `useSSO` and `useSAML` are read-only, non-enumerable getters derived from `authMode`. Three\nconsequences: writing to one throws, `{ ...globalConfig }` does not copy them, and `Object.assign` will not\noverwrite them."},{heading:`pitfalls`,content:"They still work for reading, and `setGlobalConfig({ useSSO: true })` is translated into the matching mode. New\ncode should use `authMode` and `authMode.kind` instead."},{heading:`pitfalls`,content:"The configuration type ends in `Record<string, unknown>`, so application-specific extras can ride along:"},{heading:`pitfalls`,content:"This is deliberate: the previous typing intersected with `Record<string, any>`, which disabled checking on the\nwhole object — including the keys that *are* declared."},{heading:`pitfalls`,content:"`uiLanguage` sets the default `locale` of every request body. A query that carries its own `locale` overrides\nit, and with neither set the browser's language is used as a last resort. So an interface switched to English\nwhile `uiLanguage` is unset still asks the server in the browser's language."},{heading:`whats-next`,content:`\`aggregationCounts\` is the only key whose absence silently degrades a feature: without it the library assumes
ten values per facet, and a facet configured otherwise reports "load more" wrongly in both directions. One call
at start-up fixes it — see Aggregations.`},{heading:`whats-next`,content:`What you send on every search.`},{heading:`whats-next`,content:`The configuration the *server* owns, and how to read it.`},{heading:`whats-next`,content:`The same keys as a lookup table.`}],headings:[{id:`setting-it`,content:`Setting it`},{id:`what-initializeconfig-resolves`,content:"What `initializeConfig()` resolves"},{id:`keys`,content:`Keys`},{id:`auth--the-authentication-layers-own-options`,content:"`auth` — the authentication layer's own options"},{id:`keys-that-are-not-what-they-look-like`,content:`Keys that are not what they look like`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#setting-it`,title:(0,n.jsx)(n.Fragment,{children:`Setting it`})},{depth:2,url:`#what-initializeconfig-resolves`,title:(0,n.jsxs)(n.Fragment,{children:[`What `,(0,n.jsx)(`code`,{children:`initializeConfig()`}),` resolves`]})},{depth:2,url:`#keys`,title:(0,n.jsx)(n.Fragment,{children:`Keys`})},{depth:3,url:`#auth--the-authentication-layers-own-options`,title:(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(`code`,{children:`auth`}),` — the authentication layer's own options`]})},{depth:2,url:`#keys-that-are-not-what-they-look-like`,title:(0,n.jsx)(n.Fragment,{children:`Keys that are not what they look like`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,TypeTable:f}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.p,{children:`Two keys get you running: where the server is, and which application to use. Everything else has a working
default or is decided by the server.`}),`
`,(0,n.jsx)(t.h2,{id:`setting-it`,children:`Setting it`}),`
`,(0,n.jsxs)(c,{id:`config-set`,title:`Configuring a client`,children:[(0,n.jsx)(u,{value:`js`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/sinequa.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AuthMode, createAtomicClient } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` sinequa`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` createAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  app: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"<your-app>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  backendUrl: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"https://<your-sinequa-server>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // Optional. Omit it and the server's pre-login response decides.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  authMode: AuthMode.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`unknown`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(),`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:"  // Sent as `ui-language`, and as the request `locale`."})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  uiLanguage: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"en"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// Later changes are merged, not replaced.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`sinequa.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`configure`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ uiLanguage: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"fr"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` sinequa.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`initializeConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]})]})})})}),(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/app/sinequa.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { InjectionToken, inject, provideAppInitializer } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` AtomicClient, createAtomicClient } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { environment } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "../environments/environment"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` SINEQUA`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` new`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` InjectionToken`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`AtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Sinequa client"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // AtomicClientConfig accepts every application configuration key, so an`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // environment object can be spread in without a cast.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  factory`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` createAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`...`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`environment.sinequa }),`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` function`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` provideSinequa`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` provideAppInitializer`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` client`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`SINEQUA`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`initializeConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`login`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  });`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})}),(0,n.jsx)(u,{value:`react`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/sinequa.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { createAtomicClient } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` sinequa`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` createAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // Both keys are optional: served from the Sinequa origin under /app/<name>,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // the client derives them from the page URL.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  app: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`meta`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.env.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`VITE_SINEQUA_APP`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  backendUrl: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`meta`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.env.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`VITE_SINEQUA_URL`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  uiLanguage: navigator.language.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`slice`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`0`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`2`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`),`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` ready`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` sinequa.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`initializeConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` sinequa.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`login`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})();`})})]})})})})]}),`
`,(0,n.jsxs)(t.p,{children:[`The free-function equivalent is `,(0,n.jsx)(t.code,{children:`setGlobalConfig(...)`}),`, which merges into `,(0,n.jsx)(t.code,{children:`globalConfig`}),` — the configuration the
default client reads. See `,(0,n.jsx)(t.a,{href:`/atomic/core/client`,children:`The client`}),`.`]}),`
`,(0,n.jsxs)(t.h2,{id:`what-initializeconfig-resolves`,children:[`What `,(0,n.jsx)(t.code,{children:`initializeConfig()`}),` resolves`]}),`
`,(0,n.jsx)(t.p,{children:`It is not optional bookkeeping: it fills in what you left out and settles how to authenticate.`}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 482.46849999999995 708.154" width="482.46849999999995" height="708.154" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="start" data-to="derive" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="232.89799999999997,44.900000000000006 232.89799999999997,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="derive" data-to="mode" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="232.89799999999997,163.60000000000002 232.89799999999997,211.60000000000002" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="mode" data-to="skip" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="204.1223333333333,355.47833333333335 204.1223333333333,396.254 111.59649999999999,396.254 111.59649999999999,476.55400000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="mode" data-to="pre" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="261.67366666666663,355.47833333333335 261.67366666666663,396.2540000000001 354.19949999999994,396.2540000000001 354.19949999999994,476.5540000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="pre" data-to="detect" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="354.19949999999994,513.4540000000001 354.19949999999994,561.4540000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="detect" data-to="settled" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="354.19949999999994,598.354 354.19949999999994,646.354" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="mode" data-to="skip" data-label="yes">
  <rect x="93.59649999999999" y="403.254" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="111.33149999999999" y="418.404" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="mode" data-to="pre" data-label="no">
  <rect x="339.19949999999994" y="403.2540000000001" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="353.96449999999993" y="418.40400000000005" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="node" data-id="start" data-label="initializeConfig()" data-shape="rectangle">
  <rect x="165.98099999999997" y="8" width="133.834" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="232.89799999999997" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">initializeConfig()</text>
</g>
<g class="node" data-id="derive" data-label="backendUrl ??= page origin
apiPrefix ??= path before /app/ (same-origin only)
app ??= /app/&lt;name&gt; from the URL" data-shape="rectangle">
  <rect x="70.0215" y="92.9" width="325.75299999999993" height="70.7" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="232.89799999999997" y="128.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="232.89799999999997" dy="-12.350000000000001">backendUrl ??= page origin</tspan><tspan x="232.89799999999997" dy="16.900000000000002">apiPrefix ??= path before /app/ (same-origin only)</tspan><tspan x="232.89799999999997" dy="16.900000000000002">app ??= /app/&lt;name&gt; from the URL</tspan></text>
</g>
<g class="node" data-id="mode" data-label="authMode already
credentials?" data-shape="diamond">
  <polygon points="232.89799999999997,211.60000000000002 319.22499999999997,297.927 232.89799999999997,384.254 146.57099999999997,297.927" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="232.89799999999997" y="297.927" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="232.89799999999997" dy="-3.9000000000000012">authMode already</tspan><tspan x="232.89799999999997" dy="16.900000000000002">credentials?</tspan></text>
</g>
<g class="node" data-id="skip" data-label="no request:
a form needs no server input" data-shape="rectangle">
  <rect x="8" y="476.55400000000003" width="207.19299999999998" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="111.59649999999999" y="503.454" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="111.59649999999999" dy="-3.9000000000000012">no request:</tspan><tspan x="111.59649999999999" dy="16.900000000000002">a form needs no server input</tspan></text>
</g>
<g class="node" data-id="pre" data-label="GET api/v1/app?preLogin=true" data-shape="rectangle">
  <rect x="243.19299999999998" y="476.5540000000001" width="222.01299999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="354.19949999999994" y="495.0040000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">GET api/v1/app?preLogin=true</text>
</g>
<g class="node" data-id="detect" data-label="detectAuthMode(config, preLogin)" data-shape="rectangle">
  <rect x="233.9305" y="561.4540000000001" width="240.53799999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="354.19949999999994" y="579.9040000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">detectAuthMode(config, preLogin)</text>
</g>
<g class="node" data-id="settled" data-label="authMode settled
providers recorded" data-shape="rectangle">
  <rect x="274.31499999999994" y="646.354" width="159.769" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="354.19949999999994" y="673.254" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="354.19949999999994" dy="-3.9000000000000012">authMode settled</tspan><tspan x="354.19949999999994" dy="16.900000000000002">providers recorded</tspan></text>
</g>
</svg>`,chart:`flowchart TB
  start["initializeConfig()"] --> derive["backendUrl ??= page origin<br/>apiPrefix ??= path before /app/ (same-origin only)<br/>app ??= /app/&lt;name&gt; from the URL"]
  derive --> mode{"authMode already<br/>credentials?"}
  mode -->|"yes"| skip["no request:<br/>a form needs no server input"]
  mode -->|"no"| pre["GET api/v1/app?preLogin=true"]
  pre --> detect["detectAuthMode(config, preLogin)"]
  detect --> settled["authMode settled<br/>providers recorded"]`}),`
`,(0,n.jsxs)(t.p,{children:[`Precedence when settling the mode: an explicit `,(0,n.jsx)(t.code,{children:`authMode`}),` other than `,(0,n.jsx)(t.code,{children:`unknown`}),` always wins, then
`,(0,n.jsx)(t.code,{children:`bearerToken`}),`, then an OAuth provider, then a SAML provider, then `,(0,n.jsx)(t.code,{children:`unknown`}),`. So declaring the mode is how you
override what the server announces.`]}),`
`,(0,n.jsx)(t.h2,{id:`keys`,children:`Keys`}),`
`,(0,n.jsx)(f,{type:{app:{type:`string`,description:`The web application name. Derived from a /app/<name> or /app-debug/<name> page URL when omitted. Sent in the body of every mutating request.`},backendUrl:{type:`string`,description:`Origin of the server. Defaults to the page origin. When absent, requests stay relative — never prefixed with 'undefined'.`},apiPrefix:{type:`string`,description:`Path between backendUrl and every endpoint, when the API lives under a path (apiPrefix: '/sinequa' gives <backendUrl>/sinequa/api/v1/...). In a browser it is derived from the page URL — the path before /app/ or /app-debug/ — only when neither backendUrl nor apiPrefix is configured, so an explicit backendUrl disables it. An explicit value always wins; '' opts out. Never needed behind a dev proxy.`},authMode:{type:`AuthMode`,default:`AuthMode.unknown()`,description:`The single source of truth for the authentication method. An explicit value other than unknown() is never overridden by the server.`},auth:{type:`AuthOptions`,description:`Cross-cutting knobs of the authentication layer: timeout, probe endpoint, injectable storage/logger/fetch, and the 401 recovery hook. See below.`},uiLanguage:{type:`string`,description:"Sent as `ui-language`, and used as the request `locale` when the query does not set one. Omitted entirely when unset, so the server keeps its own default."},aggregationCounts:{type:`Record<string, number>`,description:`Page size per facet, keyed by aggregation name — the CCAggregation.count the administrator configured. The query response does not repeat it, so declaring it once is what makes $hasMore and facet paging correct. Falls back to 10 per facet.`},bearerToken:{type:`string`,description:`Legacy equivalent of AuthMode.bearer(token). Prefer the mode, which also carries the sessionCookie option.`},autoOAuthProvider:{type:`string`,description:`Legacy provider name. Prefer AuthMode.oauth(provider); the key is still read as a fallback, and may be supplied by the server's pre-login response.`},autoSAMLProvider:{type:`string`,description:`The same, for SAML.`},userOverride:{type:`{ username: string; domain: string }`,description:`The identity to impersonate. Only in effect while userOverrideActive is true.`},userOverrideActive:{type:`boolean`,description:`Turns impersonation on. Also changes what logout() does: the session cookie is deliberately left alone.`}}}),`
`,(0,n.jsxs)(t.h3,{id:`auth--the-authentication-layers-own-options`,children:[(0,n.jsx)(t.code,{children:`auth`}),` — the authentication layer's own options`]}),`
`,(0,n.jsx)(f,{type:{timeoutMs:{type:`number`,default:`10000`,description:`Applies to every request the sign-in itself makes. A timeout rejects with a TimeoutError.`},probeEndpoint:{type:`string`,default:`"api/v1/principal"`,description:`The protected endpoint hit to make the server run its authentication challenge. Only relevant to ambient SSO.`},credentials:{type:`RequestCredentials`,default:`"include"`,description:`The session lives in a cookie, so this must stay 'include' for a cross-origin deployment. Changing it to silence a CORS error removes the session instead.`},storage:{type:`{ session?: TokenStorage; local?: TokenStorage }`,description:`Where the CSRF token and the auth markers are kept. Injecting an in-memory implementation is what makes tests deterministic and Node usage possible.`},logger:{type:`AtomicLogger`,description:`Receives what the library would otherwise swallow — best-effort failures are logged at debug.`},fetch:{type:`typeof fetch`,description:`The transport for ordinary requests. Injecting it removes the need for module mocks in tests.`},recoverFromUnauthorized:{type:`(ctx: { endpoint, error }) => Promise<boolean>`,description:`Called on a 401. Return true once the session is usable and the request is replayed once. The documented replacement for an HTTP error interceptor.`}}}),`
`,(0,n.jsxs)(t.p,{children:[`See `,(0,n.jsx)(t.a,{href:`/atomic/auth/handling-401`,children:`Handling a 401`}),` for the hook, and `,(0,n.jsx)(t.a,{href:`/atomic/integration/testing`,children:`Testing`}),` for the
injectable trio.`]}),`
`,(0,n.jsx)(t.h2,{id:`keys-that-are-not-what-they-look-like`,children:`Keys that are not what they look like`}),`
`,(0,n.jsx)(t.p,{children:`Three keys exist on the configuration type:`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Key`}),(0,n.jsx)(t.th,{children:`What actually happens`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`logLevel`})}),(0,n.jsxs)(t.td,{children:[`Applied by `,(0,n.jsx)(t.code,{children:`setGlobalConfig({ logLevel })`}),` (since 2.4), which forwards to `,(0,n.jsx)(t.code,{children:`configureLogger({ level })`}),` — see `,(0,n.jsx)(t.a,{href:`/atomic/integration/logging`,children:`Logging`}),`. `,(0,n.jsx)(t.strong,{children:`Not`}),` applied by `,(0,n.jsx)(t.code,{children:`createAtomicClient({ logLevel })`}),` nor `,(0,n.jsx)(t.code,{children:`client.configure({ logLevel })`}),`: the logger is process-wide, so a client scopes its logging with `,(0,n.jsx)(t.code,{children:`auth.logger`}),`.`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`loginPath`})}),(0,n.jsxs)(t.td,{children:[`Inert in `,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),` and `,(0,n.jsx)(t.code,{children:`@deprecated`}),` there: the library never navigates to it. Your own router decides. Read by `,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular`}),`.`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`createRoutes`})}),(0,n.jsxs)(t.td,{children:[`Inert in `,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),` and `,(0,n.jsx)(t.code,{children:`@deprecated`}),` there. Read by `,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular`}),`.`]})]})]})]}),`
`,(0,n.jsxs)(t.p,{children:[`Setting `,(0,n.jsx)(t.code,{children:`logLevel`}),` on a client and expecting quieter logs is the one that costs people time.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`Configuration is merged, never replaced`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`configure()`}),` and `,(0,n.jsx)(t.code,{children:`setGlobalConfig()`}),` both shallow-merge. Passing a partial object does not clear the keys you
left out — which is what you want for `,(0,n.jsx)(t.code,{children:`uiLanguage`}),`, and a surprise for a nested object:`]}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`a nested key is replaced wholesale`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`client.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`configure`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ auth: { timeoutMs: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`30000`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` } });`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// Any previously configured auth.storage, auth.logger or auth.fetch is now gone.`})})]})})}),(0,n.jsx)(t.p,{children:`Spread the existing value when changing one nested option:`}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`keeping the rest`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`client.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`configure`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ auth: { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`...`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`client.config.auth, timeoutMs: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`30000`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` } });`})]})})})})]}),(0,n.jsxs)(r,{title:`The deprecated booleans cannot be spread`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`useCredentials`}),`, `,(0,n.jsx)(t.code,{children:`useSSO`}),` and `,(0,n.jsx)(t.code,{children:`useSAML`}),` are read-only, non-enumerable getters derived from `,(0,n.jsx)(t.code,{children:`authMode`}),`. Three
consequences: writing to one throws, `,(0,n.jsx)(t.code,{children:`{ ...globalConfig }`}),` does not copy them, and `,(0,n.jsx)(t.code,{children:`Object.assign`}),` will not
overwrite them.`]}),(0,n.jsxs)(t.p,{children:[`They still work for reading, and `,(0,n.jsx)(t.code,{children:`setGlobalConfig({ useSSO: true })`}),` is translated into the matching mode. New
code should use `,(0,n.jsx)(t.code,{children:`authMode`}),` and `,(0,n.jsx)(t.code,{children:`authMode.kind`}),` instead.`]})]}),(0,n.jsxs)(r,{title:`Unknown keys are accepted, but come back as unknown`,children:[(0,n.jsxs)(t.p,{children:[`The configuration type ends in `,(0,n.jsx)(t.code,{children:`Record<string, unknown>`}),`, so application-specific extras can ride along:`]}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`your own keys`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`client.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`configure`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ myFeatureFlag: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` flag`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.config.myFeatureFlag;        `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// unknown, not boolean`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` enabled`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.config.myFeatureFlag `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`===`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;  `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// narrow it yourself`})]})]})})}),(0,n.jsxs)(t.p,{children:[`This is deliberate: the previous typing intersected with `,(0,n.jsx)(t.code,{children:`Record<string, any>`}),`, which disabled checking on the
whole object — including the keys that `,(0,n.jsx)(t.em,{children:`are`}),` declared.`]})]}),(0,n.jsx)(r,{title:`A per-request locale beats the configured one`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`uiLanguage`}),` sets the default `,(0,n.jsx)(t.code,{children:`locale`}),` of every request body. A query that carries its own `,(0,n.jsx)(t.code,{children:`locale`}),` overrides
it, and with neither set the browser's language is used as a last resort. So an interface switched to English
while `,(0,n.jsx)(t.code,{children:`uiLanguage`}),` is unset still asks the server in the browser's language.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(a,{title:`One key is worth setting deliberately`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`aggregationCounts`}),` is the only key whose absence silently degrades a feature: without it the library assumes
ten values per facet, and a facet configured otherwise reports "load more" wrongly in both directions. One call
at start-up fixes it — see `,(0,n.jsx)(t.a,{href:`/atomic/search/aggregations`,children:`Aggregations`}),`.`]})}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Query anatomy`,href:`/atomic/core/query`,children:(0,n.jsx)(t.p,{children:`What you send on every search.`})}),(0,n.jsx)(o,{title:`Server configuration`,href:`/atomic/core/server-config`,children:(0,n.jsxs)(t.p,{children:[`The configuration the `,(0,n.jsx)(t.em,{children:`server`}),` owns, and how to read it.`]})}),(0,n.jsx)(o,{title:`Configuration keys`,href:`/atomic/reference/config-keys`,children:(0,n.jsx)(t.p,{children:`The same keys as a lookup table.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};