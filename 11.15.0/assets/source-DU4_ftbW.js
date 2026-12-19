import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Cross-cutting interceptors`,description:`Three Angular HttpInterceptorFn covering requests the atomic client never sees — the ui-language body field, audit metadata, and 401 recovery on the HttpClient channel.`,icon:`Waypoints`},i=`

The \`@sinequa/atomic\` client covers its own requests directly — the interface language, audit metadata and
401 recovery are all built into it. These three interceptors give the same coverage to requests that never go
through the client at all: \`@sinequa/agent\`, \`@sinequa/assistant\`, or your own code built on Angular's
\`HttpClient\`.

<Callout title="Two channels, never the same request">
  A request either goes through the atomic client (which handles it directly) or through \`HttpClient\` (which
  these interceptors cover) — never both. Registering the client's own handling *and* these interceptors is
  therefore correct, not a duplicate.
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="interceptors-basic" title="All three, registered together">
  <Lang value="angular">
    \`\`\`ts title="app.config.ts"
    import { ApplicationConfig } from "@angular/core";
    import { provideHttpClient, withInterceptors } from "@angular/common/http";
    import { auditInterceptorFn, bodyInterceptorFn, errorInterceptorFn } from "@sinequa/atomic-angular";

    export const appConfig: ApplicationConfig = {
      providers: [
        provideHttpClient(withInterceptors([bodyInterceptorFn, errorInterceptorFn, auditInterceptorFn])),
      ],
    };
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

### \`bodyInterceptorFn\` — the interface language [#bodyinterceptorfn--the-interface-language]

Adds the current interface language to the request body as \`ui-language\`, read fresh from \`TranslocoService\`
on **every** request rather than captured once — the language changes while the application runs (the user
menus and the user-profile form call \`setActiveLang\`), and a request must carry the one in force when it is
sent. \`FormData\` bodies get the field appended directly; a plain object body is cloned with the field added.
\`GET\`/\`HEAD\` requests pass through untouched — they carry no body with the \`fetch\` backend.

### \`errorInterceptorFn\` — 401 recovery [#errorinterceptorfn--401-recovery]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 530.263 779.708&#x22; width=&#x22;530.263&#x22; height=&#x22;779.708&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;R&#x22; data-to=&#x22;Retried&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;190.37608333333336,44.900000000000006 190.37608333333336,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Retried&#x22; data-to=&#x22;Give&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;158.1424166666667,254.06833333333336 158.1424166666667,475.50200000000007 64.02133333333333,475.50200000000007 64.02133333333333,719.708 55.57533333333333,719.708 55.57533333333333,731.708&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Retried&#x22; data-to=&#x22;Sign&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;222.60975000000002,254.06833333333333 222.60975000000002,322.302 233.85258333333337,322.302 233.85258333333337,402.602&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Sign&#x22; data-to=&#x22;Authed&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;233.85258333333337,439.50199999999995 233.85258333333337,487.50200000000007&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Authed&#x22; data-to=&#x22;Give&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;208.53491666666667,614.0903333333334 208.53491666666667,651.408 110.18066666666667,651.408 110.18066666666667,719.708 103.15066666666667,719.708 103.15066666666667,731.708&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Authed&#x22; data-to=&#x22;Retry&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;259.17025,614.0903333333334 259.17025,651.408 350.4945,651.408 350.4945,731.708&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Retried&#x22; data-to=&#x22;Give&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;46.02133333333333&#x22; y=&#x22;658.408&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;63.75633333333333&#x22; y=&#x22;673.558&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Retried&#x22; data-to=&#x22;Sign&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;218.85258333333337&#x22; y=&#x22;329.302&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;233.61758333333336&#x22; y=&#x22;344.452&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Authed&#x22; data-to=&#x22;Give&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;95.18066666666667&#x22; y=&#x22;658.408&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;109.94566666666667&#x22; y=&#x22;673.558&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Authed&#x22; data-to=&#x22;Retry&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;332.4945&#x22; y=&#x22;658.408&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;350.22950000000003&#x22; y=&#x22;673.558&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;R&#x22; data-label=&#x22;request answers 401&#x22; data-shape=&#x22;stadium&#x22;>
  <rect x=&#x22;109.38008333333335&#x22; y=&#x22;8&#x22; width=&#x22;161.992&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;18.450000000000003&#x22; ry=&#x22;18.450000000000003&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;190.37608333333333&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>request answers 401</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Retried&#x22; data-label=&#x22;already retried once?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;190.37608333333336,92.9 287.07708333333335,189.601 190.37608333333336,286.302 93.67508333333336,189.601&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;190.37608333333336&#x22; y=&#x22;189.601&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>already retried once?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Give&#x22; data-label=&#x22;propagate the 401&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;731.708&#x22; width=&#x22;142.726&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;79.363&#x22; y=&#x22;750.158&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>propagate the 401</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Sign&#x22; data-label=&#x22;signIn()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;191.38858333333337&#x22; y=&#x22;402.602&#x22; width=&#x22;84.928&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;233.85258333333337&#x22; y=&#x22;421.05199999999996&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>signIn()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Authed&#x22; data-label=&#x22;authenticated?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;233.85258333333334,487.50200000000007 309.80558333333335,563.455 233.85258333333334,639.408 157.89958333333334,563.455&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;233.85258333333334&#x22; y=&#x22;563.455&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>authenticated?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Retry&#x22; data-label=&#x22;retry once, fresh headers, marked AUTH_RETRIED&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;178.726&#x22; y=&#x22;731.708&#x22; width=&#x22;343.5370000000001&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;350.4945&#x22; y=&#x22;750.158&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>retry once, fresh headers, marked AUTH_RETRIED</text>
</g>
</svg>"
  chart="flowchart TD
    R([&#x22;request answers 401&#x22;]) --> Retried{&#x22;already retried once?&#x22;}
    Retried -- &#x22;yes&#x22; --> Give[&#x22;propagate the 401&#x22;]
    Retried -- &#x22;no&#x22; --> Sign[&#x22;signIn()&#x22;]
    Sign --> Authed{&#x22;authenticated?&#x22;}
    Authed -- &#x22;no&#x22; --> Give
    Authed -- &#x22;yes&#x22; --> Retry[&#x22;retry once, fresh headers, marked AUTH_RETRIED&#x22;]"
/>

Same recovery as the client's own \`recoverFromUnauthorized\` hook (see [Bootstrap the
application](/atomic-angular/integration/bootstrap-app)), on the \`HttpClient\` channel: on a \`401\`, call \`signIn()\`, and retry the
original request **once** — only if \`signIn()\` reports the user is authenticated. A \`403\` is propagated as a
permanent auth failure, never retried. When a \`401\` still reaches the caller — \`signIn()\` could not authenticate, or
the retry was rejected again — the interceptor tells [\`provideSessionExpiry()\`](/atomic-angular/integration/session-expiry), which raises its
"session expired" toast for this channel too.

### \`auditInterceptorFn\` — audit metadata [#auditinterceptorfn--audit-metadata]

Adds Sinequa's audit metadata to a request body, for any request whose URL contains \`api/v1\` and whose body is
JSON-serializable (skipped for \`HttpParams\` bodies). The \`@sinequa/atomic\` API functions already add this to
their own requests; this covers the ones built directly on \`HttpClient\`.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A persistently-failing endpoint used to loop forever on 401">
    \`errorInterceptorFn\` retries **at most once per request**, tracked through an \`HttpContextToken\`
    (\`AUTH_RETRIED\`) carried on the request itself (never sent to the server). A second \`401\` on the retried
    request propagates instead of triggering another \`signIn()\`. Without this guard, an endpoint that keeps
    rejecting even after a successful re-authentication would re-trigger sign-in on every response, forever.
  </Accordion>

  <Accordion title="Every language change should update in-flight requests, but the interceptor reads a stale value">
    It cannot, and does not try to — \`bodyInterceptorFn\` reads \`TranslocoService.getActiveLang()\` at the moment
    each request is dispatched, not when the interceptor is registered. A request already in flight when the
    language changes keeps the language it was sent with; the next request picks up the new one.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Bootstrap the application" href="/atomic-angular/integration/bootstrap-app">
    The same 401 recovery, wired to the atomic client's own requests.
  </Card>

  <Card title="Cross-cutting pipes" href="/atomic-angular/integration/pipes">
    Pipes that follow the same interface-language changes on the display side.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"The `@sinequa/atomic` client covers its own requests directly — the interface language, audit metadata and\n401 recovery are all built into it. These three interceptors give the same coverage to requests that never go\nthrough the client at all: `@sinequa/agent`, `@sinequa/assistant`, or your own code built on Angular's\n`HttpClient`."},{heading:void 0,content:`A request either goes through the atomic client (which handles it directly) or through \`HttpClient\` (which
these interceptors cover) — never both. Registering the client's own handling *and* these interceptors is
therefore correct, not a duplicate.`},{heading:`bodyinterceptorfn--the-interface-language`,content:"Adds the current interface language to the request body as `ui-language`, read fresh from `TranslocoService`\non **every** request rather than captured once — the language changes while the application runs (the user\nmenus and the user-profile form call `setActiveLang`), and a request must carry the one in force when it is\nsent. `FormData` bodies get the field appended directly; a plain object body is cloned with the field added.\n`GET`/`HEAD` requests pass through untouched — they carry no body with the `fetch` backend."},{heading:`errorinterceptorfn--401-recovery`,content:'Same recovery as the client\'s own `recoverFromUnauthorized` hook (see Bootstrap the\napplication), on the `HttpClient` channel: on a `401`, call `signIn()`, and retry the\noriginal request **once** — only if `signIn()` reports the user is authenticated. A `403` is propagated as a\npermanent auth failure, never retried. When a `401` still reaches the caller — `signIn()` could not authenticate, or\nthe retry was rejected again — the interceptor tells `provideSessionExpiry()`, which raises its\n"session expired" toast for this channel too.'},{heading:`auditinterceptorfn--audit-metadata`,content:"Adds Sinequa's audit metadata to a request body, for any request whose URL contains `api/v1` and whose body is\nJSON-serializable (skipped for `HttpParams` bodies). The `@sinequa/atomic` API functions already add this to\ntheir own requests; this covers the ones built directly on `HttpClient`."},{heading:`pitfalls`,content:"`errorInterceptorFn` retries **at most once per request**, tracked through an `HttpContextToken`\n(`AUTH_RETRIED`) carried on the request itself (never sent to the server). A second `401` on the retried\nrequest propagates instead of triggering another `signIn()`. Without this guard, an endpoint that keeps\nrejecting even after a successful re-authentication would re-trigger sign-in on every response, forever."},{heading:`pitfalls`,content:"It cannot, and does not try to — `bodyInterceptorFn` reads `TranslocoService.getActiveLang()` at the moment\neach request is dispatched, not when the interceptor is registered. A request already in flight when the\nlanguage changes keeps the language it was sent with; the next request picks up the new one."},{heading:`whats-next`,content:`The same 401 recovery, wired to the atomic client's own requests.`},{heading:`whats-next`,content:`Pipes that follow the same interface-language changes on the display side.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`bodyinterceptorfn--the-interface-language`,content:"`bodyInterceptorFn` — the interface language"},{id:`errorinterceptorfn--401-recovery`,content:"`errorInterceptorFn` — 401 recovery"},{id:`auditinterceptorfn--audit-metadata`,content:"`auditInterceptorFn` — audit metadata"},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:3,url:`#bodyinterceptorfn--the-interface-language`,title:(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(`code`,{children:`bodyInterceptorFn`}),` — the interface language`]})},{depth:3,url:`#errorinterceptorfn--401-recovery`,title:(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(`code`,{children:`errorInterceptorFn`}),` — 401 recovery`]})},{depth:3,url:`#auditinterceptorfn--audit-metadata`,title:(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(`code`,{children:`auditInterceptorFn`}),` — audit metadata`]})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),` client covers its own requests directly — the interface language, audit metadata and
401 recovery are all built into it. These three interceptors give the same coverage to requests that never go
through the client at all: `,(0,n.jsx)(t.code,{children:`@sinequa/agent`}),`, `,(0,n.jsx)(t.code,{children:`@sinequa/assistant`}),`, or your own code built on Angular's
`,(0,n.jsx)(t.code,{children:`HttpClient`}),`.`]}),`
`,(0,n.jsx)(a,{title:`Two channels, never the same request`,children:(0,n.jsxs)(t.p,{children:[`A request either goes through the atomic client (which handles it directly) or through `,(0,n.jsx)(t.code,{children:`HttpClient`}),` (which
these interceptors cover) — never both. Registering the client's own handling `,(0,n.jsx)(t.em,{children:`and`}),` these interceptors is
therefore correct, not a duplicate.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`interceptors-basic`,title:`All three, registered together`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`app.config.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ApplicationConfig } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { provideHttpClient, withInterceptors } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/common/http"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { auditInterceptorFn, bodyInterceptorFn, errorInterceptorFn } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` appConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ApplicationConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  providers: [`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    provideHttpClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`withInterceptors`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`([bodyInterceptorFn, errorInterceptorFn, auditInterceptorFn])),`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ],`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`};`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.h3,{id:`bodyinterceptorfn--the-interface-language`,children:[(0,n.jsx)(t.code,{children:`bodyInterceptorFn`}),` — the interface language`]}),`
`,(0,n.jsxs)(t.p,{children:[`Adds the current interface language to the request body as `,(0,n.jsx)(t.code,{children:`ui-language`}),`, read fresh from `,(0,n.jsx)(t.code,{children:`TranslocoService`}),`
on `,(0,n.jsx)(t.strong,{children:`every`}),` request rather than captured once — the language changes while the application runs (the user
menus and the user-profile form call `,(0,n.jsx)(t.code,{children:`setActiveLang`}),`), and a request must carry the one in force when it is
sent. `,(0,n.jsx)(t.code,{children:`FormData`}),` bodies get the field appended directly; a plain object body is cloned with the field added.
`,(0,n.jsx)(t.code,{children:`GET`}),`/`,(0,n.jsx)(t.code,{children:`HEAD`}),` requests pass through untouched — they carry no body with the `,(0,n.jsx)(t.code,{children:`fetch`}),` backend.`]}),`
`,(0,n.jsxs)(t.h3,{id:`errorinterceptorfn--401-recovery`,children:[(0,n.jsx)(t.code,{children:`errorInterceptorFn`}),` — 401 recovery`]}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 530.263 779.708" width="530.263" height="779.708" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="R" data-to="Retried" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="190.37608333333336,44.900000000000006 190.37608333333336,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Retried" data-to="Give" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="158.1424166666667,254.06833333333336 158.1424166666667,475.50200000000007 64.02133333333333,475.50200000000007 64.02133333333333,719.708 55.57533333333333,719.708 55.57533333333333,731.708" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Retried" data-to="Sign" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="222.60975000000002,254.06833333333333 222.60975000000002,322.302 233.85258333333337,322.302 233.85258333333337,402.602" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Sign" data-to="Authed" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="233.85258333333337,439.50199999999995 233.85258333333337,487.50200000000007" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Authed" data-to="Give" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="208.53491666666667,614.0903333333334 208.53491666666667,651.408 110.18066666666667,651.408 110.18066666666667,719.708 103.15066666666667,719.708 103.15066666666667,731.708" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Authed" data-to="Retry" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="259.17025,614.0903333333334 259.17025,651.408 350.4945,651.408 350.4945,731.708" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Retried" data-to="Give" data-label="yes">
  <rect x="46.02133333333333" y="658.408" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="63.75633333333333" y="673.558" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="Retried" data-to="Sign" data-label="no">
  <rect x="218.85258333333337" y="329.302" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="233.61758333333336" y="344.452" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="Authed" data-to="Give" data-label="no">
  <rect x="95.18066666666667" y="658.408" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="109.94566666666667" y="673.558" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="Authed" data-to="Retry" data-label="yes">
  <rect x="332.4945" y="658.408" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="350.22950000000003" y="673.558" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="node" data-id="R" data-label="request answers 401" data-shape="stadium">
  <rect x="109.38008333333335" y="8" width="161.992" height="36.900000000000006" rx="18.450000000000003" ry="18.450000000000003" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="190.37608333333333" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">request answers 401</text>
</g>
<g class="node" data-id="Retried" data-label="already retried once?" data-shape="diamond">
  <polygon points="190.37608333333336,92.9 287.07708333333335,189.601 190.37608333333336,286.302 93.67508333333336,189.601" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="190.37608333333336" y="189.601" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">already retried once?</text>
</g>
<g class="node" data-id="Give" data-label="propagate the 401" data-shape="rectangle">
  <rect x="8" y="731.708" width="142.726" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="79.363" y="750.158" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">propagate the 401</text>
</g>
<g class="node" data-id="Sign" data-label="signIn()" data-shape="rectangle">
  <rect x="191.38858333333337" y="402.602" width="84.928" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="233.85258333333337" y="421.05199999999996" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">signIn()</text>
</g>
<g class="node" data-id="Authed" data-label="authenticated?" data-shape="diamond">
  <polygon points="233.85258333333334,487.50200000000007 309.80558333333335,563.455 233.85258333333334,639.408 157.89958333333334,563.455" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="233.85258333333334" y="563.455" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">authenticated?</text>
</g>
<g class="node" data-id="Retry" data-label="retry once, fresh headers, marked AUTH_RETRIED" data-shape="rectangle">
  <rect x="178.726" y="731.708" width="343.5370000000001" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="350.4945" y="750.158" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">retry once, fresh headers, marked AUTH_RETRIED</text>
</g>
</svg>`,chart:`flowchart TD
    R(["request answers 401"]) --> Retried{"already retried once?"}
    Retried -- "yes" --> Give["propagate the 401"]
    Retried -- "no" --> Sign["signIn()"]
    Sign --> Authed{"authenticated?"}
    Authed -- "no" --> Give
    Authed -- "yes" --> Retry["retry once, fresh headers, marked AUTH_RETRIED"]`}),`
`,(0,n.jsxs)(t.p,{children:[`Same recovery as the client's own `,(0,n.jsx)(t.code,{children:`recoverFromUnauthorized`}),` hook (see `,(0,n.jsx)(t.a,{href:`/atomic-angular/integration/bootstrap-app`,children:`Bootstrap the
application`}),`), on the `,(0,n.jsx)(t.code,{children:`HttpClient`}),` channel: on a `,(0,n.jsx)(t.code,{children:`401`}),`, call `,(0,n.jsx)(t.code,{children:`signIn()`}),`, and retry the
original request `,(0,n.jsx)(t.strong,{children:`once`}),` — only if `,(0,n.jsx)(t.code,{children:`signIn()`}),` reports the user is authenticated. A `,(0,n.jsx)(t.code,{children:`403`}),` is propagated as a
permanent auth failure, never retried. When a `,(0,n.jsx)(t.code,{children:`401`}),` still reaches the caller — `,(0,n.jsx)(t.code,{children:`signIn()`}),` could not authenticate, or
the retry was rejected again — the interceptor tells `,(0,n.jsx)(t.a,{href:`/atomic-angular/integration/session-expiry`,children:(0,n.jsx)(t.code,{children:`provideSessionExpiry()`})}),`, which raises its
"session expired" toast for this channel too.`]}),`
`,(0,n.jsxs)(t.h3,{id:`auditinterceptorfn--audit-metadata`,children:[(0,n.jsx)(t.code,{children:`auditInterceptorFn`}),` — audit metadata`]}),`
`,(0,n.jsxs)(t.p,{children:[`Adds Sinequa's audit metadata to a request body, for any request whose URL contains `,(0,n.jsx)(t.code,{children:`api/v1`}),` and whose body is
JSON-serializable (skipped for `,(0,n.jsx)(t.code,{children:`HttpParams`}),` bodies). The `,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),` API functions already add this to
their own requests; this covers the ones built directly on `,(0,n.jsx)(t.code,{children:`HttpClient`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`A persistently-failing endpoint used to loop forever on 401`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`errorInterceptorFn`}),` retries `,(0,n.jsx)(t.strong,{children:`at most once per request`}),`, tracked through an `,(0,n.jsx)(t.code,{children:`HttpContextToken`}),`
(`,(0,n.jsx)(t.code,{children:`AUTH_RETRIED`}),`) carried on the request itself (never sent to the server). A second `,(0,n.jsx)(t.code,{children:`401`}),` on the retried
request propagates instead of triggering another `,(0,n.jsx)(t.code,{children:`signIn()`}),`. Without this guard, an endpoint that keeps
rejecting even after a successful re-authentication would re-trigger sign-in on every response, forever.`]})}),(0,n.jsx)(r,{title:`Every language change should update in-flight requests, but the interceptor reads a stale value`,children:(0,n.jsxs)(t.p,{children:[`It cannot, and does not try to — `,(0,n.jsx)(t.code,{children:`bodyInterceptorFn`}),` reads `,(0,n.jsx)(t.code,{children:`TranslocoService.getActiveLang()`}),` at the moment
each request is dispatched, not when the interceptor is registered. A request already in flight when the
language changes keeps the language it was sent with; the next request picks up the new one.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Bootstrap the application`,href:`/atomic-angular/integration/bootstrap-app`,children:(0,n.jsx)(t.p,{children:`The same 401 recovery, wired to the atomic client's own requests.`})}),(0,n.jsx)(o,{title:`Cross-cutting pipes`,href:`/atomic-angular/integration/pipes`,children:(0,n.jsx)(t.p,{children:`Pipes that follow the same interface-language changes on the display side.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};