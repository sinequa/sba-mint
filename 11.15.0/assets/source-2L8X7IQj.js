import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Bearer token`,description:`Authenticating with a configured access token — for a service, a script or a plugin — and why previews need a cookie anyway.`,icon:`Key`},i=`

An access token configured on the server authorises a fixed set of API methods. Send it and every request is
authenticated: no form, no redirect, no session to establish. This is the mode for a service, a scheduled job, a
script, or a plugin.

\`\`\`ts title="the whole configuration" partial
import { AuthMode } from "@sinequa/atomic";

client.configure({ authMode: AuthMode.bearer(token) });
await client.auth.login();
\`\`\`

The token is sent as \`Authorization: Bearer\` on every request.

## Browser or not: one decision [#browser-or-not-one-decision]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 450.40749999999997 571.389&#x22; width=&#x22;450.40749999999997&#x22; height=&#x22;571.389&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;start&#x22; data-to=&#x22;q&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;243.45725,44.900000000000006 243.45725,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;q&#x22; data-to=&#x22;cookie&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;210.3590833333333,258.3908333333333 210.3590833333333,327.489 136.41999999999996,327.489 136.41999999999996,407.789&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;q&#x22; data-to=&#x22;nocookie&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no — Node, a job, a service&#x22; points=&#x22;276.5554166666666,258.3908333333334 276.5554166666666,327.489 350.49449999999996,327.489 350.49449999999996,407.789&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;cookie&#x22; data-to=&#x22;why&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;136.41999999999996,461.589 136.41999999999996,509.589&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;q&#x22; data-to=&#x22;cookie&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;118.41999999999997&#x22; y=&#x22;334.489&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;136.15499999999997&#x22; y=&#x22;349.63899999999995&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;q&#x22; data-to=&#x22;nocookie&#x22; data-label=&#x22;no — Node, a job, a service&#x22;>
  <rect x=&#x22;280.99449999999996&#x22; y=&#x22;334.489&#x22; width=&#x22;138.82600000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;350.40749999999997&#x22; y=&#x22;349.63899999999995&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no — Node, a job, a service</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;start&#x22; data-label=&#x22;AuthMode.bearer(token)&#x22; data-shape=&#x22;stadium&#x22;>
  <rect x=&#x22;150.23475&#x22; y=&#x22;8&#x22; width=&#x22;186.44499999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;18.450000000000003&#x22; ry=&#x22;18.450000000000003&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;243.45725&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>AuthMode.bearer(token)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;q&#x22; data-label=&#x22;Is there a browser
rendering documents?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;243.45725,92.90000000000002 342.75174999999996,192.1945 243.45725,291.489 144.16275000000002,192.1945&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;243.45725&#x22; y=&#x22;192.1945&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;243.45725&#x22; dy=&#x22;-3.9000000000000012&#x22;>Is there a browser</tspan><tspan x=&#x22;243.45725&#x22; dy=&#x22;16.900000000000002&#x22;>rendering documents?</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;cookie&#x22; data-label=&#x22;sessionCookie: true (default)
&lt;i&gt;also obtain a session cookie&lt;/i&gt;&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;32.452999999999975&#x22; y=&#x22;407.789&#x22; width=&#x22;207.93399999999997&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;136.41999999999996&#x22; y=&#x22;434.68899999999996&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;136.41999999999996&#x22; dy=&#x22;-3.9000000000000012&#x22;>sessionCookie: true (default)</tspan><tspan x=&#x22;136.41999999999996&#x22; dy=&#x22;16.900000000000002&#x22;><tspan font-style=&#x22;italic&#x22;>also obtain a session cookie</tspan></tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;nocookie&#x22; data-label=&#x22;sessionCookie: false
&lt;i&gt;skip the exchange&lt;/i&gt;&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;268.38699999999994&#x22; y=&#x22;407.789&#x22; width=&#x22;164.21500000000003&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;350.49449999999996&#x22; y=&#x22;434.68899999999996&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;350.49449999999996&#x22; dy=&#x22;-3.9000000000000012&#x22;>sessionCookie: false</tspan><tspan x=&#x22;350.49449999999996&#x22; dy=&#x22;16.900000000000002&#x22;><tspan font-style=&#x22;italic&#x22;>skip the exchange</tspan></tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;why&#x22; data-label=&#x22;iframes, thumbnails and downloads
cannot send an Authorization header&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;509.589&#x22; width=&#x22;256.8399999999999&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;136.41999999999996&#x22; y=&#x22;536.489&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;136.41999999999996&#x22; dy=&#x22;-3.9000000000000012&#x22;>iframes, thumbnails and downloads</tspan><tspan x=&#x22;136.41999999999996&#x22; dy=&#x22;16.900000000000002&#x22;>cannot send an Authorization header</tspan></text>
</g>
</svg>"
  chart="flowchart TB
  start([&#x22;AuthMode.bearer(token)&#x22;]) --> q{&#x22;Is there a browser<br/>rendering documents?&#x22;}
  q -->|&#x22;yes&#x22;| cookie[&#x22;sessionCookie: true (default)<br/><i>also obtain a session cookie</i>&#x22;]
  q -->|&#x22;no — Node, a job, a service&#x22;| nocookie[&#x22;sessionCookie: false<br/><i>skip the exchange</i>&#x22;]
  cookie --> why[&#x22;iframes, thumbnails and downloads<br/>cannot send an Authorization header&#x22;]"
/>

<Callout title="Why a token-based sign-in still wants a cookie">
  The cookie is not for this library — which authenticates itself on every request. It is for the **browser**. An
  \`<iframe>\` showing a document preview, the stylesheet and images that preview references, an \`<img>\` thumbnail,
  a download link: none of them can carry an \`Authorization\` header. Measured against a live backend, they answer
  \`200\` with the cookie and \`559\` without — so a preview is blank however well your application is authenticated.
</Callout>

## What \`login()\` does in this mode [#what-login-does-in-this-mode]

Unlike every other mode, it does **not** look for an existing session first — the token *is* the credential:

1. Unless \`sessionCookie: false\`, it posts \`security.webtoken\` to trade the token for a session cookie.
2. If the server refuses that exchange, the sign-in **continues** — this is not fatal.
3. It then validates the token against a protected endpoint and records the authenticated state explicitly. On
   this path there is no client token, so \`isAuthenticated()\` relies on a stored flag, exactly as token-less
   ambient SSO does.

A missing or refused token **throws**, with the reason. There is no fallback screen: a password form for an
authentication that has no password is a dead end.

## Two deployments [#two-deployments]

<CodeSample id="bearer-setups" title="A browser application, and a headless job">
  <Lang value="js">
    \`\`\`ts title="src/service.ts"
    import { AuthMode, createAtomicClient } from "@sinequa/atomic";

    /**
     * Headless: no browser, so the cookie exchange buys nothing. Skipping it removes a
     * round trip and an error log on every start-up.
     */
    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
      authMode: AuthMode.bearer(process.env.SINEQUA_TOKEN ?? "", { sessionCookie: false }),
    });

    await client.initializeConfig();

    // Throws if the token is missing or refused — there is nothing to fall back to.
    await client.auth.login();

    const result = await client.api.query.search({
      name: "<your-query>",
      text: "quarterly report",
      pageSize: 100,
    });

    console.log(\`\${result.rowCount} documents\`);
    \`\`\`
  </Lang>

  <Lang value="angular">
    \`\`\`ts title="src/app/sinequa.ts"
    import { InjectionToken, inject, provideAppInitializer } from "@angular/core";
    import { AuthMode, type AtomicClient, createAtomicClient } from "@sinequa/atomic";
    import { environment } from "../environments/environment";

    /**
     * A browser application authenticated by a token: keep the default
     * sessionCookie: true, or document previews shown in an iframe come back blank.
     */
    export const SINEQUA = new InjectionToken<AtomicClient>("Sinequa client", {
      factory: () =>
        createAtomicClient({
          app: environment.sinequaApp,
          backendUrl: environment.sinequaUrl,
          authMode: AuthMode.bearer(environment.sinequaToken),
        }),
    });

    export function provideSinequa() {
      return provideAppInitializer(async () => {
        const client = inject(SINEQUA);
        await client.initializeConfig();

        // Throws on a missing or refused token: let it fail loudly rather than render
        // an application that cannot make a single call.
        await client.auth.login();
      });
    }
    \`\`\`
  </Lang>

  <Lang value="react">
    \`\`\`ts title="src/sinequa.ts"
    import { AuthMode, createAtomicClient } from "@sinequa/atomic";

    /**
     * A browser application authenticated by a token: keep the default
     * sessionCookie: true, or document previews shown in an iframe come back blank.
     */
    export const sinequa = createAtomicClient({
      app: import.meta.env.VITE_SINEQUA_APP,
      backendUrl: import.meta.env.VITE_SINEQUA_URL,
      // The env value is \`string | undefined\`; bearer() requires a string, and an
      // empty one fails loudly at login() rather than silently sending no header.
      authMode: AuthMode.bearer(import.meta.env.VITE_SINEQUA_TOKEN ?? ""),
    });

    export const ready = (async () => {
      await sinequa.initializeConfig();
      // Throws on a missing or refused token — surface it rather than rendering an
      // application that cannot make a single call.
      await sinequa.auth.login();
    })();
    \`\`\`
  </Lang>
</CodeSample>

<Callout type="warn" title="A token in front-end code is readable by anyone">
  Anything shipped to a browser — an environment variable inlined at build time included — is public. Use this
  mode in a browser only for a token whose rights you are willing to hand to every visitor. Otherwise keep the
  token server-side and put your own backend in front.
</Callout>

## Getting previews to work [#getting-previews-to-work]

If document previews are blank while everything else succeeds, the cookie exchange was refused. The error looks
like this, and it is explicit:

\`\`\`text title="errorCode 6"
The JSON method 'webtoken' is not allowed by the access token '…' as none of the JSON
method rules allow it.
\`\`\`

An access token whitelists the JSON methods it may call, and \`webtoken\` — the login method an access token
*replaces* — is often not among them. The fix is on the **access token's own rules**, not the web
application's global list, which is what that message names.

The refusal is logged at \`debug\` and the fallback at \`info\`, so a supported configuration does not report an
error on every boot.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The token in AuthMode.bearer() was ignored">
    Fixed, but worth knowing if you are on an older version: \`createHeaders\` and the credential-less sign-in used to
    read \`config.bearerToken\` only, so a token supplied through the mode was never sent — requests went out with no
    \`Authorization\` header at all.

    Both now resolve the token from the mode first and the legacy key second. Prefer the mode; it is also the only
    place \`sessionCookie\` can be expressed.
  </Accordion>

  <Accordion title="Nothing is sent when a transport is configured">
    With an \`httpAdapter\` in place — an SPFx \`AadHttpClient\`, typically — no \`Authorization\` header is added from
    the configuration. The transport attaches its own, and two \`Authorization\` headers on one request corrupt it.

    So \`bearer\` and a bearer-carrying transport are mutually exclusive by design. See
    [SharePoint Framework](/atomic/integration/spfx).
  </Accordion>

  <Accordion title="login() throws where other modes return false">
    Deliberate. Every other mode has somewhere to fall back to — a form, a provider, an ambient handshake. This one
    does not, so a missing or refused token is fatal and says why.

    Catch it at start-up and show the reason; do not translate it into "please sign in".
  </Accordion>

  <Accordion title="Leaving sessionCookie on in Node">
    Harmless but wasteful: the exchange is attempted, may be refused, and logs on every start. There is no browser
    to benefit from the cookie.

    Pass \`{ sessionCookie: false }\` for a server-to-server consumer.
  </Accordion>

  <Accordion title="Expecting getToken() to return the access token">
    It returns the CSRF token of a session, and on this path there may be none. The access token lives in the
    configuration and is read from there on every request — it is never stored.

    Use \`isAuthenticated()\` to know whether the sign-in succeeded.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Document preview" href="/atomic/documents/preview">
    What the cookie is actually needed for.
  </Card>

  <Card title="Testing" href="/atomic/integration/testing">
    Injecting a transport and a storage instead of mocking modules.
  </Card>

  <Card title="The HTTP layer" href="/atomic/integration/http-layer">
    What every request carries, headers included.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`An access token configured on the server authorises a fixed set of API methods. Send it and every request is
authenticated: no form, no redirect, no session to establish. This is the mode for a service, a scheduled job, a
script, or a plugin.`},{heading:void 0,content:"The token is sent as `Authorization: Bearer` on every request."},{heading:`browser-or-not-one-decision`,content:"The cookie is not for this library — which authenticates itself on every request. It is for the **browser**. An\n`<iframe>` showing a document preview, the stylesheet and images that preview references, an `<img>` thumbnail,\na download link: none of them can carry an `Authorization` header. Measured against a live backend, they answer\n`200` with the cookie and `559` without — so a preview is blank however well your application is authenticated."},{heading:`what-login-does-in-this-mode`,content:`Unlike every other mode, it does **not** look for an existing session first — the token *is* the credential:`},{heading:`what-login-does-in-this-mode`,content:"Unless `sessionCookie: false`, it posts `security.webtoken` to trade the token for a session cookie."},{heading:`what-login-does-in-this-mode`,content:`If the server refuses that exchange, the sign-in **continues** — this is not fatal.`},{heading:`what-login-does-in-this-mode`,content:`It then validates the token against a protected endpoint and records the authenticated state explicitly. On
this path there is no client token, so \`isAuthenticated()\` relies on a stored flag, exactly as token-less
ambient SSO does.`},{heading:`what-login-does-in-this-mode`,content:`A missing or refused token **throws**, with the reason. There is no fallback screen: a password form for an
authentication that has no password is a dead end.`},{heading:`two-deployments`,content:`Anything shipped to a browser — an environment variable inlined at build time included — is public. Use this
mode in a browser only for a token whose rights you are willing to hand to every visitor. Otherwise keep the
token server-side and put your own backend in front.`},{heading:`getting-previews-to-work`,content:`If document previews are blank while everything else succeeds, the cookie exchange was refused. The error looks
like this, and it is explicit:`},{heading:`getting-previews-to-work`,content:`An access token whitelists the JSON methods it may call, and \`webtoken\` — the login method an access token
*replaces* — is often not among them. The fix is on the **access token's own rules**, not the web
application's global list, which is what that message names.`},{heading:`getting-previews-to-work`,content:"The refusal is logged at `debug` and the fallback at `info`, so a supported configuration does not report an\nerror on every boot."},{heading:`pitfalls`,content:"Fixed, but worth knowing if you are on an older version: `createHeaders` and the credential-less sign-in used to\nread `config.bearerToken` only, so a token supplied through the mode was never sent — requests went out with no\n`Authorization` header at all."},{heading:`pitfalls`,content:"Both now resolve the token from the mode first and the legacy key second. Prefer the mode; it is also the only\nplace `sessionCookie` can be expressed."},{heading:`pitfalls`,content:"With an `httpAdapter` in place — an SPFx `AadHttpClient`, typically — no `Authorization` header is added from\nthe configuration. The transport attaches its own, and two `Authorization` headers on one request corrupt it."},{heading:`pitfalls`,content:"So `bearer` and a bearer-carrying transport are mutually exclusive by design. See\nSharePoint Framework."},{heading:`pitfalls`,content:`Deliberate. Every other mode has somewhere to fall back to — a form, a provider, an ambient handshake. This one
does not, so a missing or refused token is fatal and says why.`},{heading:`pitfalls`,content:`Catch it at start-up and show the reason; do not translate it into "please sign in".`},{heading:`pitfalls`,content:`Harmless but wasteful: the exchange is attempted, may be refused, and logs on every start. There is no browser
to benefit from the cookie.`},{heading:`pitfalls`,content:"Pass `{ sessionCookie: false }` for a server-to-server consumer."},{heading:`pitfalls`,content:`It returns the CSRF token of a session, and on this path there may be none. The access token lives in the
configuration and is read from there on every request — it is never stored.`},{heading:`pitfalls`,content:"Use `isAuthenticated()` to know whether the sign-in succeeded."},{heading:`whats-next`,content:`What the cookie is actually needed for.`},{heading:`whats-next`,content:`Injecting a transport and a storage instead of mocking modules.`},{heading:`whats-next`,content:`What every request carries, headers included.`}],headings:[{id:`browser-or-not-one-decision`,content:`Browser or not: one decision`},{id:`what-login-does-in-this-mode`,content:"What `login()` does in this mode"},{id:`two-deployments`,content:`Two deployments`},{id:`getting-previews-to-work`,content:`Getting previews to work`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#browser-or-not-one-decision`,title:(0,n.jsx)(n.Fragment,{children:`Browser or not: one decision`})},{depth:2,url:`#what-login-does-in-this-mode`,title:(0,n.jsxs)(n.Fragment,{children:[`What `,(0,n.jsx)(`code`,{children:`login()`}),` does in this mode`]})},{depth:2,url:`#two-deployments`,title:(0,n.jsx)(n.Fragment,{children:`Two deployments`})},{depth:2,url:`#getting-previews-to-work`,title:(0,n.jsx)(n.Fragment,{children:`Getting previews to work`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.p,{children:`An access token configured on the server authorises a fixed set of API methods. Send it and every request is
authenticated: no form, no redirect, no session to establish. This is the mode for a service, a scheduled job, a
script, or a plugin.`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`the whole configuration`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AuthMode } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`client.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`configure`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ authMode: AuthMode.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`bearer`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(token) });`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`login`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`The token is sent as `,(0,n.jsx)(t.code,{children:`Authorization: Bearer`}),` on every request.`]}),`
`,(0,n.jsx)(t.h2,{id:`browser-or-not-one-decision`,children:`Browser or not: one decision`}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 450.40749999999997 571.389" width="450.40749999999997" height="571.389" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="start" data-to="q" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="243.45725,44.900000000000006 243.45725,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="q" data-to="cookie" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="210.3590833333333,258.3908333333333 210.3590833333333,327.489 136.41999999999996,327.489 136.41999999999996,407.789" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="q" data-to="nocookie" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no — Node, a job, a service" points="276.5554166666666,258.3908333333334 276.5554166666666,327.489 350.49449999999996,327.489 350.49449999999996,407.789" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="cookie" data-to="why" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="136.41999999999996,461.589 136.41999999999996,509.589" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="q" data-to="cookie" data-label="yes">
  <rect x="118.41999999999997" y="334.489" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="136.15499999999997" y="349.63899999999995" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="q" data-to="nocookie" data-label="no — Node, a job, a service">
  <rect x="280.99449999999996" y="334.489" width="138.82600000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="350.40749999999997" y="349.63899999999995" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no — Node, a job, a service</text>
</g>
<g class="node" data-id="start" data-label="AuthMode.bearer(token)" data-shape="stadium">
  <rect x="150.23475" y="8" width="186.44499999999996" height="36.900000000000006" rx="18.450000000000003" ry="18.450000000000003" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="243.45725" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">AuthMode.bearer(token)</text>
</g>
<g class="node" data-id="q" data-label="Is there a browser
rendering documents?" data-shape="diamond">
  <polygon points="243.45725,92.90000000000002 342.75174999999996,192.1945 243.45725,291.489 144.16275000000002,192.1945" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="243.45725" y="192.1945" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="243.45725" dy="-3.9000000000000012">Is there a browser</tspan><tspan x="243.45725" dy="16.900000000000002">rendering documents?</tspan></text>
</g>
<g class="node" data-id="cookie" data-label="sessionCookie: true (default)
&lt;i&gt;also obtain a session cookie&lt;/i&gt;" data-shape="rectangle">
  <rect x="32.452999999999975" y="407.789" width="207.93399999999997" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="136.41999999999996" y="434.68899999999996" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="136.41999999999996" dy="-3.9000000000000012">sessionCookie: true (default)</tspan><tspan x="136.41999999999996" dy="16.900000000000002"><tspan font-style="italic">also obtain a session cookie</tspan></tspan></text>
</g>
<g class="node" data-id="nocookie" data-label="sessionCookie: false
&lt;i&gt;skip the exchange&lt;/i&gt;" data-shape="rectangle">
  <rect x="268.38699999999994" y="407.789" width="164.21500000000003" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="350.49449999999996" y="434.68899999999996" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="350.49449999999996" dy="-3.9000000000000012">sessionCookie: false</tspan><tspan x="350.49449999999996" dy="16.900000000000002"><tspan font-style="italic">skip the exchange</tspan></tspan></text>
</g>
<g class="node" data-id="why" data-label="iframes, thumbnails and downloads
cannot send an Authorization header" data-shape="rectangle">
  <rect x="8" y="509.589" width="256.8399999999999" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="136.41999999999996" y="536.489" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="136.41999999999996" dy="-3.9000000000000012">iframes, thumbnails and downloads</tspan><tspan x="136.41999999999996" dy="16.900000000000002">cannot send an Authorization header</tspan></text>
</g>
</svg>`,chart:`flowchart TB
  start(["AuthMode.bearer(token)"]) --> q{"Is there a browser<br/>rendering documents?"}
  q -->|"yes"| cookie["sessionCookie: true (default)<br/><i>also obtain a session cookie</i>"]
  q -->|"no — Node, a job, a service"| nocookie["sessionCookie: false<br/><i>skip the exchange</i>"]
  cookie --> why["iframes, thumbnails and downloads<br/>cannot send an Authorization header"]`}),`
`,(0,n.jsx)(a,{title:`Why a token-based sign-in still wants a cookie`,children:(0,n.jsxs)(t.p,{children:[`The cookie is not for this library — which authenticates itself on every request. It is for the `,(0,n.jsx)(t.strong,{children:`browser`}),`. An
`,(0,n.jsx)(t.code,{children:`<iframe>`}),` showing a document preview, the stylesheet and images that preview references, an `,(0,n.jsx)(t.code,{children:`<img>`}),` thumbnail,
a download link: none of them can carry an `,(0,n.jsx)(t.code,{children:`Authorization`}),` header. Measured against a live backend, they answer
`,(0,n.jsx)(t.code,{children:`200`}),` with the cookie and `,(0,n.jsx)(t.code,{children:`559`}),` without — so a preview is blank however well your application is authenticated.`]})}),`
`,(0,n.jsxs)(t.h2,{id:`what-login-does-in-this-mode`,children:[`What `,(0,n.jsx)(t.code,{children:`login()`}),` does in this mode`]}),`
`,(0,n.jsxs)(t.p,{children:[`Unlike every other mode, it does `,(0,n.jsx)(t.strong,{children:`not`}),` look for an existing session first — the token `,(0,n.jsx)(t.em,{children:`is`}),` the credential:`]}),`
`,(0,n.jsxs)(t.ol,{children:[`
`,(0,n.jsxs)(t.li,{children:[`Unless `,(0,n.jsx)(t.code,{children:`sessionCookie: false`}),`, it posts `,(0,n.jsx)(t.code,{children:`security.webtoken`}),` to trade the token for a session cookie.`]}),`
`,(0,n.jsxs)(t.li,{children:[`If the server refuses that exchange, the sign-in `,(0,n.jsx)(t.strong,{children:`continues`}),` — this is not fatal.`]}),`
`,(0,n.jsxs)(t.li,{children:[`It then validates the token against a protected endpoint and records the authenticated state explicitly. On
this path there is no client token, so `,(0,n.jsx)(t.code,{children:`isAuthenticated()`}),` relies on a stored flag, exactly as token-less
ambient SSO does.`]}),`
`]}),`
`,(0,n.jsxs)(t.p,{children:[`A missing or refused token `,(0,n.jsx)(t.strong,{children:`throws`}),`, with the reason. There is no fallback screen: a password form for an
authentication that has no password is a dead end.`]}),`
`,(0,n.jsx)(t.h2,{id:`two-deployments`,children:`Two deployments`}),`
`,(0,n.jsxs)(c,{id:`bearer-setups`,title:`A browser application, and a headless job`,children:[(0,n.jsx)(u,{value:`js`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/service.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AuthMode, createAtomicClient } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`/**`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` * Headless: no browser, so the cookie exchange buys nothing. Skipping it removes a`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` * round trip and an error log on every start-up.`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` */`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` client`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` createAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  app: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"<your-app>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  backendUrl: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"https://<your-sinequa-server>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  authMode: AuthMode.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`bearer`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(process.env.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`SINEQUA_TOKEN`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` ??`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` ""`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, { sessionCookie: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }),`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`initializeConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// Throws if the token is missing or refused — there is nothing to fall back to.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`login`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` result`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.api.query.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`search`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  name: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"<your-query>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  text: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"quarterly report"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  pageSize: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`100`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`${"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`result`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`rowCount`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"} documents`"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]})]})})})}),(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/app/sinequa.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { InjectionToken, inject, provideAppInitializer } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AuthMode, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` AtomicClient, createAtomicClient } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { environment } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "../environments/environment"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`/**`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` * A browser application authenticated by a token: keep the default`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` * sessionCookie: true, or document previews shown in an iframe come back blank.`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` */`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` SINEQUA`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` new`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` InjectionToken`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`AtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Sinequa client"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  factory`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    createAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      app: environment.sinequaApp,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      backendUrl: environment.sinequaUrl,`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      authMode: AuthMode.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`bearer`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(environment.sinequaToken),`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    }),`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` function`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` provideSinequa`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` provideAppInitializer`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` client`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`SINEQUA`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`initializeConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // Throws on a missing or refused token: let it fail loudly rather than render`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // an application that cannot make a single call.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`login`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  });`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})}),(0,n.jsx)(u,{value:`react`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/sinequa.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AuthMode, createAtomicClient } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`/**`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` * A browser application authenticated by a token: keep the default`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` * sessionCookie: true, or document previews shown in an iframe come back blank.`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` */`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` sinequa`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` createAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  app: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`meta`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.env.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`VITE_SINEQUA_APP`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  backendUrl: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`meta`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.env.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`VITE_SINEQUA_URL`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:"  // The env value is `string | undefined`; bearer() requires a string, and an"})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // empty one fails loudly at login() rather than silently sending no header.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  authMode: AuthMode.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`bearer`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`meta`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.env.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`VITE_SINEQUA_TOKEN`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` ??`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` ""`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`),`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` ready`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` sinequa.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`initializeConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // Throws on a missing or refused token — surface it rather than rendering an`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // application that cannot make a single call.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` sinequa.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`login`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})();`})})]})})})})]}),`
`,(0,n.jsx)(a,{type:`warn`,title:`A token in front-end code is readable by anyone`,children:(0,n.jsx)(t.p,{children:`Anything shipped to a browser — an environment variable inlined at build time included — is public. Use this
mode in a browser only for a token whose rights you are willing to hand to every visitor. Otherwise keep the
token server-side and put your own backend in front.`})}),`
`,(0,n.jsx)(t.h2,{id:`getting-previews-to-work`,children:`Getting previews to work`}),`
`,(0,n.jsx)(t.p,{children:`If document previews are blank while everything else succeeds, the cookie exchange was refused. The error looks
like this, and it is explicit:`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`errorCode 6`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`The JSON method 'webtoken' is not allowed by the access token '…' as none of the JSON`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`method rules allow it.`})})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`An access token whitelists the JSON methods it may call, and `,(0,n.jsx)(t.code,{children:`webtoken`}),` — the login method an access token
`,(0,n.jsx)(t.em,{children:`replaces`}),` — is often not among them. The fix is on the `,(0,n.jsx)(t.strong,{children:`access token's own rules`}),`, not the web
application's global list, which is what that message names.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The refusal is logged at `,(0,n.jsx)(t.code,{children:`debug`}),` and the fallback at `,(0,n.jsx)(t.code,{children:`info`}),`, so a supported configuration does not report an
error on every boot.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`The token in AuthMode.bearer() was ignored`,children:[(0,n.jsxs)(t.p,{children:[`Fixed, but worth knowing if you are on an older version: `,(0,n.jsx)(t.code,{children:`createHeaders`}),` and the credential-less sign-in used to
read `,(0,n.jsx)(t.code,{children:`config.bearerToken`}),` only, so a token supplied through the mode was never sent — requests went out with no
`,(0,n.jsx)(t.code,{children:`Authorization`}),` header at all.`]}),(0,n.jsxs)(t.p,{children:[`Both now resolve the token from the mode first and the legacy key second. Prefer the mode; it is also the only
place `,(0,n.jsx)(t.code,{children:`sessionCookie`}),` can be expressed.`]})]}),(0,n.jsxs)(r,{title:`Nothing is sent when a transport is configured`,children:[(0,n.jsxs)(t.p,{children:[`With an `,(0,n.jsx)(t.code,{children:`httpAdapter`}),` in place — an SPFx `,(0,n.jsx)(t.code,{children:`AadHttpClient`}),`, typically — no `,(0,n.jsx)(t.code,{children:`Authorization`}),` header is added from
the configuration. The transport attaches its own, and two `,(0,n.jsx)(t.code,{children:`Authorization`}),` headers on one request corrupt it.`]}),(0,n.jsxs)(t.p,{children:[`So `,(0,n.jsx)(t.code,{children:`bearer`}),` and a bearer-carrying transport are mutually exclusive by design. See
`,(0,n.jsx)(t.a,{href:`/atomic/integration/spfx`,children:`SharePoint Framework`}),`.`]})]}),(0,n.jsxs)(r,{title:`login() throws where other modes return false`,children:[(0,n.jsx)(t.p,{children:`Deliberate. Every other mode has somewhere to fall back to — a form, a provider, an ambient handshake. This one
does not, so a missing or refused token is fatal and says why.`}),(0,n.jsx)(t.p,{children:`Catch it at start-up and show the reason; do not translate it into "please sign in".`})]}),(0,n.jsxs)(r,{title:`Leaving sessionCookie on in Node`,children:[(0,n.jsx)(t.p,{children:`Harmless but wasteful: the exchange is attempted, may be refused, and logs on every start. There is no browser
to benefit from the cookie.`}),(0,n.jsxs)(t.p,{children:[`Pass `,(0,n.jsx)(t.code,{children:`{ sessionCookie: false }`}),` for a server-to-server consumer.`]})]}),(0,n.jsxs)(r,{title:`Expecting getToken() to return the access token`,children:[(0,n.jsx)(t.p,{children:`It returns the CSRF token of a session, and on this path there may be none. The access token lives in the
configuration and is read from there on every request — it is never stored.`}),(0,n.jsxs)(t.p,{children:[`Use `,(0,n.jsx)(t.code,{children:`isAuthenticated()`}),` to know whether the sign-in succeeded.`]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Document preview`,href:`/atomic/documents/preview`,children:(0,n.jsx)(t.p,{children:`What the cookie is actually needed for.`})}),(0,n.jsx)(o,{title:`Testing`,href:`/atomic/integration/testing`,children:(0,n.jsx)(t.p,{children:`Injecting a transport and a storage instead of mocking modules.`})}),(0,n.jsx)(o,{title:`The HTTP layer`,href:`/atomic/integration/http-layer`,children:(0,n.jsx)(t.p,{children:`What every request carries, headers included.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};