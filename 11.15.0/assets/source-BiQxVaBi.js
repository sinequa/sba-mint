import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Request channels`,description:`Two disjoint HTTP channels, the interceptor chain, how each one recovers from a 401, the four statuses that produce a toast, and the endpoints that are deliberately silent.`,icon:`ArrowLeftRight`},i=`

Every HTTP request in Mint leaves by one of two channels, and they share almost nothing. Knowing which
one a call uses answers most questions about it: whether an interceptor applies, whether a failure
raises a toast, whether an audit record is enriched, and — under SPFx — how it authenticates.

## The two channels [#the-two-channels]

<TypeTable
  type="{
  &#x22;The atomic client&#x22;: {
    type: &#x22;fetch, or an adapter&#x22;,
    description:
      &#x22;Used by @sinequa/atomic and every service in @sinequa/atomic-angular. It sets CSRF, the bearer token and the impersonation headers itself. Under SPFx it swaps its transport for an adapter — see the pitfalls.&#x22;
  },
  &#x22;Angular HttpClient&#x22;: {
    type: &#x22;five interceptors&#x22;,
    description:
      &#x22;Used by @sinequa/agent and Mint's Transloco loaders. Everything it does is in the interceptor chain below.&#x22;
  }
}"
/>

The disjunction is verifiable rather than intended: &#x2A;*not one service in \`@sinequa/atomic-angular\`
injects \`HttpClient\`**. They all inject the client instead. And Mint's own comment beside the providers
gives the consequence — *one toast, not two* — which is why both error mechanisms can be registered at
once without doubling up.

## The interceptor chain [#the-interceptor-chain]

Five, in this order. **Mint writes none of them** in the standard build.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 172.06400000000002 480.5&#x22; width=&#x22;172.06400000000002&#x22; height=&#x22;480.5&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;86.03200000000001,44.900000000000006 86.03200000000001,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;86.03200000000001,129.8 86.03200000000001,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;86.03200000000001,214.70000000000002 86.03200000000001,262.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D&#x22; data-to=&#x22;E&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;86.03200000000001,299.6 86.03200000000001,347.6&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;E&#x22; data-to=&#x22;F&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;86.03200000000001,384.5 86.03200000000001,432.5&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;bodyInterceptorFn&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;9.482&#x22; y=&#x22;8&#x22; width=&#x22;153.10000000000002&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;86.03200000000001&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>bodyInterceptorFn</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;authInterceptorFn&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;11.705000000000013&#x22; y=&#x22;92.9&#x22; width=&#x22;148.654&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;86.03200000000001&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>authInterceptorFn</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;auditInterceptorFn&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;10.223000000000013&#x22; y=&#x22;177.8&#x22; width=&#x22;151.618&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;86.03200000000001&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>auditInterceptorFn</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;errorInterceptorFn&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;262.70000000000005&#x22; width=&#x22;156.06400000000002&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;86.03200000000001&#x22; y=&#x22;281.15000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>errorInterceptorFn</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;toastInterceptorFn&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;10.223000000000013&#x22; y=&#x22;347.6&#x22; width=&#x22;151.618&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;86.03200000000001&#x22; y=&#x22;366.05&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>toastInterceptorFn</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;F&#x22; data-label=&#x22;the backend&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;29.11850000000001&#x22; y=&#x22;432.5&#x22; width=&#x22;113.827&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;86.03200000000001&#x22; y=&#x22;450.95&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>the backend</text>
</g>
</svg>"
  chart="flowchart TD
  A[&#x22;bodyInterceptorFn&#x22;] --> B[&#x22;authInterceptorFn&#x22;]
  B --> C[&#x22;auditInterceptorFn&#x22;]
  C --> D[&#x22;errorInterceptorFn&#x22;]
  D --> E[&#x22;toastInterceptorFn&#x22;]
  E --> F[&#x22;the backend&#x22;]"
/>

| Interceptor | What it does                                                                                                                                          |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| \`body\`      | adds the UI language to the request body; skips \`GET\` and \`HEAD\`                                                                                      |
| \`auth\`      | sets the CSRF token when there is one, the bearer, the impersonation headers, \`withCredentials\` — and **recaptures the CSRF token from the response** |
| \`audit\`     | acts only on \`api/v1\` requests carrying an audit record                                                                                               |
| \`error\`     | the 401 retry, guarded so it can only fire once per request                                                                                           |
| \`toast\`     | the last one, so its \`next\` is the backend                                                                                                            |

The SPFx build inserts a sixth — an AAD authentication interceptor, **after** \`auth\`. That one is Mint's
own, and it does no error handling.

## Recovering from a 401 [#recovering-from-a-401]

Two mechanisms, one per channel, both designed to avoid the same deadlock.

The client side installs a hook at bootstrap that **refuses** to recover when a sign-in is already in
flight, or when the failing endpoint is the audit notification. The \`HttpClient\` side uses a context
token so a request is retried exactly once.

<Callout title="Why the audit endpoint is excluded from recovery">
  A 401 on an audit call right after a sign-out would have re-authenticated the user into the login form
  they had just left. The library marks that endpoint as non-recoverable for exactly that reason.
</Callout>

## Which failures the user hears about [#which-failures-the-user-hears-about]

**Four statuses, on both channels: 400, 403, 500, 503.**

Everything else is silent everywhere — &#x2A;*404, 429, 502, 504 and a network failure with no status at all
produce no toast on either channel.** That is worth knowing before concluding that an error is being
swallowed by your own code.

## Endpoints that are deliberately silent [#endpoints-that-are-deliberately-silent]

<TypeTable
  type="{
  &#x22;api/v1/preview&#x22;: {
    type: &#x22;silent on every status&#x22;,
    description:
      &#x22;Silenced in both mechanisms. The test sits inside the four-status branch, so \\&#x22;every status\\&#x22; follows from everything else already being silent rather than from a rule of its own.&#x22;
  },
  &#x22;api/v2/user-profile, on 400 only&#x22;: {
    type: &#x22;silent&#x22;,
    description: &#x22;That status is the expected \\&#x22;no profile yet\\&#x22; answer.&#x22;
  },
  &#x22;api/v1/audit.notify&#x22;: {
    type: &#x22;excluded from RECOVERY, not from notification&#x22;,
    description:
      &#x22;Both interceptors exclude it — and it never reaches them, being posted through the atomic client. That channel's silence list names only the two endpoints above, so a 400, 403, 500 or 503 on an audit call DOES raise a toast. What the exclusion really buys is the 401 behaviour below.&#x22;
  }
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A latent double-request bug in the toast interceptor">
    Worth knowing before you route anything new through this channel. The interceptor's "stay silent" branch
    does \`return next(request)\` **from inside the catch** — which re-subscribes the request rather than just
    skipping the toast. Being last in the chain, its \`next\` is the backend, so that is a second real request.

    **Not reachable today.** The endpoint it names, \`api/v2/user-profile\`, is fetched through the atomic
    client, so it never passes through this interceptor at all. The mechanism that actually silences it is the
    other one, whose equivalent branch does a plain return.
  </Accordion>

  <Accordion title="An empty error body throws a \`TypeError\` from inside the interceptor">
    The same interceptor destructures the error payload without a guard, and an error response with no body
    has a \`null\` payload. The caller receives a \`TypeError\` instead of the HTTP error, and no toast appears.
  </Accordion>

  <Accordion title="Overriding \`window.fetch\` to observe traffic sees nothing under SPFx">
    A legitimate technique on the standard build: the client's default transport resolves the global \`fetch\`
    late, so it can be replaced before bootstrap.

    Under SPFx it is useless. Once the AAD client is initialised, the client swaps to an adapter and its
    requests never touch \`fetch\` again. Any tutorial built on that override needs this caveat.
  </Accordion>

  <Accordion title="The same failure is worded two different ways">
    For an identical 500, the \`HttpClient\` path titles the toast with the status text while the client path
    titles it \`Error 500\`. Same fault, two labels, depending only on which channel made the call.
  </Accordion>

  <Accordion title="A missing translation file is completely silent">
    The Transloco loader catches and returns an empty object. So the interface renders raw keys —
    \`pageTitle.search\` — with nothing to signal it.

    With one asymmetry worth knowing: a **500** on that file does raise a toast, because the toast
    interceptor runs first. A **404** raises nothing, since 404 is not in the four statuses above.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Errors" href="/mint/core/errors">
    What happens to a failure once it leaves this chain — and everything that never enters it.
  </Card>

  <Card title="Configuration and state" href="/mint/core/configuration">
    Where the backend URL and the credentials these channels use come from.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`Every HTTP request in Mint leaves by one of two channels, and they share almost nothing. Knowing which
one a call uses answers most questions about it: whether an interceptor applies, whether a failure
raises a toast, whether an audit record is enriched, and — under SPFx — how it authenticates.`},{heading:`the-two-channels`,content:`<TypeTable
  type="{
  &#x22;The atomic client&#x22;: {
    type: &#x22;fetch, or an adapter&#x22;,
    description:
      &#x22;Used by @sinequa/atomic and every service in @sinequa/atomic-angular. It sets CSRF, the bearer token and the impersonation headers itself. Under SPFx it swaps its transport for an adapter — see the pitfalls.&#x22;
  },
  &#x22;Angular HttpClient&#x22;: {
    type: &#x22;five interceptors&#x22;,
    description:
      &#x22;Used by @sinequa/agent and Mint's Transloco loaders. Everything it does is in the interceptor chain below.&#x22;
  }
}"
/>`},{heading:`the-two-channels`,content:"The disjunction is verifiable rather than intended: &#x2A;*not one service in `@sinequa/atomic-angular`\ninjects `HttpClient`**. They all inject the client instead. And Mint's own comment beside the providers\ngives the consequence — *one toast, not two* — which is why both error mechanisms can be registered at\nonce without doubling up."},{heading:`the-interceptor-chain`,content:`Five, in this order. **Mint writes none of them** in the standard build.`},{heading:`the-interceptor-chain`,content:`Interceptor`},{heading:`the-interceptor-chain`,content:`What it does`},{heading:`the-interceptor-chain`,content:"`body`"},{heading:`the-interceptor-chain`,content:"adds the UI language to the request body; skips `GET` and `HEAD`"},{heading:`the-interceptor-chain`,content:"`auth`"},{heading:`the-interceptor-chain`,content:"sets the CSRF token when there is one, the bearer, the impersonation headers, `withCredentials` — and **recaptures the CSRF token from the response**"},{heading:`the-interceptor-chain`,content:"`audit`"},{heading:`the-interceptor-chain`,content:"acts only on `api/v1` requests carrying an audit record"},{heading:`the-interceptor-chain`,content:"`error`"},{heading:`the-interceptor-chain`,content:`the 401 retry, guarded so it can only fire once per request`},{heading:`the-interceptor-chain`,content:"`toast`"},{heading:`the-interceptor-chain`,content:"the last one, so its `next` is the backend"},{heading:`the-interceptor-chain`,content:"The SPFx build inserts a sixth — an AAD authentication interceptor, **after** `auth`. That one is Mint's\nown, and it does no error handling."},{heading:`recovering-from-a-401`,content:`Two mechanisms, one per channel, both designed to avoid the same deadlock.`},{heading:`recovering-from-a-401`,content:`The client side installs a hook at bootstrap that **refuses** to recover when a sign-in is already in
flight, or when the failing endpoint is the audit notification. The \`HttpClient\` side uses a context
token so a request is retried exactly once.`},{heading:`recovering-from-a-401`,content:`A 401 on an audit call right after a sign-out would have re-authenticated the user into the login form
they had just left. The library marks that endpoint as non-recoverable for exactly that reason.`},{heading:`which-failures-the-user-hears-about`,content:`**Four statuses, on both channels: 400, 403, 500, 503.**`},{heading:`which-failures-the-user-hears-about`,content:`Everything else is silent everywhere — &#x2A;*404, 429, 502, 504 and a network failure with no status at all
produce no toast on either channel.** That is worth knowing before concluding that an error is being
swallowed by your own code.`},{heading:`endpoints-that-are-deliberately-silent`,content:`<TypeTable
  type="{
  &#x22;api/v1/preview&#x22;: {
    type: &#x22;silent on every status&#x22;,
    description:
      &#x22;Silenced in both mechanisms. The test sits inside the four-status branch, so \\&#x22;every status\\&#x22; follows from everything else already being silent rather than from a rule of its own.&#x22;
  },
  &#x22;api/v2/user-profile, on 400 only&#x22;: {
    type: &#x22;silent&#x22;,
    description: &#x22;That status is the expected \\&#x22;no profile yet\\&#x22; answer.&#x22;
  },
  &#x22;api/v1/audit.notify&#x22;: {
    type: &#x22;excluded from RECOVERY, not from notification&#x22;,
    description:
      &#x22;Both interceptors exclude it — and it never reaches them, being posted through the atomic client. That channel's silence list names only the two endpoints above, so a 400, 403, 500 or 503 on an audit call DOES raise a toast. What the exclusion really buys is the 401 behaviour below.&#x22;
  }
}"
/>`},{heading:`pitfalls`,content:'Worth knowing before you route anything new through this channel. The interceptor\'s "stay silent" branch\ndoes `return next(request)` **from inside the catch** — which re-subscribes the request rather than just\nskipping the toast. Being last in the chain, its `next` is the backend, so that is a second real request.'},{heading:`pitfalls`,content:`**Not reachable today.** The endpoint it names, \`api/v2/user-profile\`, is fetched through the atomic
client, so it never passes through this interceptor at all. The mechanism that actually silences it is the
other one, whose equivalent branch does a plain return.`},{heading:`pitfalls`,content:"The same interceptor destructures the error payload without a guard, and an error response with no body\nhas a `null` payload. The caller receives a `TypeError` instead of the HTTP error, and no toast appears."},{heading:`pitfalls`,content:"A legitimate technique on the standard build: the client's default transport resolves the global `fetch`\nlate, so it can be replaced before bootstrap."},{heading:`pitfalls`,content:"Under SPFx it is useless. Once the AAD client is initialised, the client swaps to an adapter and its\nrequests never touch `fetch` again. Any tutorial built on that override needs this caveat."},{heading:`pitfalls`,content:"For an identical 500, the `HttpClient` path titles the toast with the status text while the client path\ntitles it `Error 500`. Same fault, two labels, depending only on which channel made the call."},{heading:`pitfalls`,content:"The Transloco loader catches and returns an empty object. So the interface renders raw keys —\n`pageTitle.search` — with nothing to signal it."},{heading:`pitfalls`,content:`With one asymmetry worth knowing: a **500** on that file does raise a toast, because the toast
interceptor runs first. A **404** raises nothing, since 404 is not in the four statuses above.`},{heading:`whats-next`,content:`What happens to a failure once it leaves this chain — and everything that never enters it.`},{heading:`whats-next`,content:`Where the backend URL and the credentials these channels use come from.`}],headings:[{id:`the-two-channels`,content:`The two channels`},{id:`the-interceptor-chain`,content:`The interceptor chain`},{id:`recovering-from-a-401`,content:`Recovering from a 401`},{id:`which-failures-the-user-hears-about`,content:`Which failures the user hears about`},{id:`endpoints-that-are-deliberately-silent`,content:`Endpoints that are deliberately silent`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#the-two-channels`,title:(0,n.jsx)(n.Fragment,{children:`The two channels`})},{depth:2,url:`#the-interceptor-chain`,title:(0,n.jsx)(n.Fragment,{children:`The interceptor chain`})},{depth:2,url:`#recovering-from-a-401`,title:(0,n.jsx)(n.Fragment,{children:`Recovering from a 401`})},{depth:2,url:`#which-failures-the-user-hears-about`,title:(0,n.jsx)(n.Fragment,{children:`Which failures the user hears about`})},{depth:2,url:`#endpoints-that-are-deliberately-silent`,title:(0,n.jsx)(n.Fragment,{children:`Endpoints that are deliberately silent`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,em:`em`,h2:`h2`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,Mermaid:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`Mermaid`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.p,{children:`Every HTTP request in Mint leaves by one of two channels, and they share almost nothing. Knowing which
one a call uses answers most questions about it: whether an interceptor applies, whether a failure
raises a toast, whether an audit record is enriched, and — under SPFx — how it authenticates.`}),`
`,(0,n.jsx)(t.h2,{id:`the-two-channels`,children:`The two channels`}),`
`,(0,n.jsx)(u,{type:{"The atomic client":{type:`fetch, or an adapter`,description:`Used by @sinequa/atomic and every service in @sinequa/atomic-angular. It sets CSRF, the bearer token and the impersonation headers itself. Under SPFx it swaps its transport for an adapter — see the pitfalls.`},"Angular HttpClient":{type:`five interceptors`,description:`Used by @sinequa/agent and Mint's Transloco loaders. Everything it does is in the interceptor chain below.`}}}),`
`,(0,n.jsxs)(t.p,{children:[`The disjunction is verifiable rather than intended: `,(0,n.jsxs)(t.strong,{children:[`not one service in `,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular`}),`
injects `,(0,n.jsx)(t.code,{children:`HttpClient`})]}),`. They all inject the client instead. And Mint's own comment beside the providers
gives the consequence — `,(0,n.jsx)(t.em,{children:`one toast, not two`}),` — which is why both error mechanisms can be registered at
once without doubling up.`]}),`
`,(0,n.jsx)(t.h2,{id:`the-interceptor-chain`,children:`The interceptor chain`}),`
`,(0,n.jsxs)(t.p,{children:[`Five, in this order. `,(0,n.jsx)(t.strong,{children:`Mint writes none of them`}),` in the standard build.`]}),`
`,(0,n.jsx)(c,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 172.06400000000002 480.5" width="172.06400000000002" height="480.5" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="86.03200000000001,44.900000000000006 86.03200000000001,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="86.03200000000001,129.8 86.03200000000001,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="86.03200000000001,214.70000000000002 86.03200000000001,262.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D" data-to="E" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="86.03200000000001,299.6 86.03200000000001,347.6" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="E" data-to="F" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="86.03200000000001,384.5 86.03200000000001,432.5" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="node" data-id="A" data-label="bodyInterceptorFn" data-shape="rectangle">
  <rect x="9.482" y="8" width="153.10000000000002" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="86.03200000000001" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">bodyInterceptorFn</text>
</g>
<g class="node" data-id="B" data-label="authInterceptorFn" data-shape="rectangle">
  <rect x="11.705000000000013" y="92.9" width="148.654" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="86.03200000000001" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">authInterceptorFn</text>
</g>
<g class="node" data-id="C" data-label="auditInterceptorFn" data-shape="rectangle">
  <rect x="10.223000000000013" y="177.8" width="151.618" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="86.03200000000001" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">auditInterceptorFn</text>
</g>
<g class="node" data-id="D" data-label="errorInterceptorFn" data-shape="rectangle">
  <rect x="8" y="262.70000000000005" width="156.06400000000002" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="86.03200000000001" y="281.15000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">errorInterceptorFn</text>
</g>
<g class="node" data-id="E" data-label="toastInterceptorFn" data-shape="rectangle">
  <rect x="10.223000000000013" y="347.6" width="151.618" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="86.03200000000001" y="366.05" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">toastInterceptorFn</text>
</g>
<g class="node" data-id="F" data-label="the backend" data-shape="rectangle">
  <rect x="29.11850000000001" y="432.5" width="113.827" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="86.03200000000001" y="450.95" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">the backend</text>
</g>
</svg>`,chart:`flowchart TD
  A["bodyInterceptorFn"] --> B["authInterceptorFn"]
  B --> C["auditInterceptorFn"]
  C --> D["errorInterceptorFn"]
  D --> E["toastInterceptorFn"]
  E --> F["the backend"]`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Interceptor`}),(0,n.jsx)(t.th,{children:`What it does`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`body`})}),(0,n.jsxs)(t.td,{children:[`adds the UI language to the request body; skips `,(0,n.jsx)(t.code,{children:`GET`}),` and `,(0,n.jsx)(t.code,{children:`HEAD`})]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`auth`})}),(0,n.jsxs)(t.td,{children:[`sets the CSRF token when there is one, the bearer, the impersonation headers, `,(0,n.jsx)(t.code,{children:`withCredentials`}),` — and `,(0,n.jsx)(t.strong,{children:`recaptures the CSRF token from the response`})]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`audit`})}),(0,n.jsxs)(t.td,{children:[`acts only on `,(0,n.jsx)(t.code,{children:`api/v1`}),` requests carrying an audit record`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`error`})}),(0,n.jsx)(t.td,{children:`the 401 retry, guarded so it can only fire once per request`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`toast`})}),(0,n.jsxs)(t.td,{children:[`the last one, so its `,(0,n.jsx)(t.code,{children:`next`}),` is the backend`]})]})]})]}),`
`,(0,n.jsxs)(t.p,{children:[`The SPFx build inserts a sixth — an AAD authentication interceptor, `,(0,n.jsx)(t.strong,{children:`after`}),` `,(0,n.jsx)(t.code,{children:`auth`}),`. That one is Mint's
own, and it does no error handling.`]}),`
`,(0,n.jsx)(t.h2,{id:`recovering-from-a-401`,children:`Recovering from a 401`}),`
`,(0,n.jsx)(t.p,{children:`Two mechanisms, one per channel, both designed to avoid the same deadlock.`}),`
`,(0,n.jsxs)(t.p,{children:[`The client side installs a hook at bootstrap that `,(0,n.jsx)(t.strong,{children:`refuses`}),` to recover when a sign-in is already in
flight, or when the failing endpoint is the audit notification. The `,(0,n.jsx)(t.code,{children:`HttpClient`}),` side uses a context
token so a request is retried exactly once.`]}),`
`,(0,n.jsx)(a,{title:`Why the audit endpoint is excluded from recovery`,children:(0,n.jsx)(t.p,{children:`A 401 on an audit call right after a sign-out would have re-authenticated the user into the login form
they had just left. The library marks that endpoint as non-recoverable for exactly that reason.`})}),`
`,(0,n.jsx)(t.h2,{id:`which-failures-the-user-hears-about`,children:`Which failures the user hears about`}),`
`,(0,n.jsx)(t.p,{children:(0,n.jsx)(t.strong,{children:`Four statuses, on both channels: 400, 403, 500, 503.`})}),`
`,(0,n.jsxs)(t.p,{children:[`Everything else is silent everywhere — `,(0,n.jsx)(t.strong,{children:`404, 429, 502, 504 and a network failure with no status at all
produce no toast on either channel.`}),` That is worth knowing before concluding that an error is being
swallowed by your own code.`]}),`
`,(0,n.jsx)(t.h2,{id:`endpoints-that-are-deliberately-silent`,children:`Endpoints that are deliberately silent`}),`
`,(0,n.jsx)(u,{type:{"api/v1/preview":{type:`silent on every status`,description:`Silenced in both mechanisms. The test sits inside the four-status branch, so "every status" follows from everything else already being silent rather than from a rule of its own.`},"api/v2/user-profile, on 400 only":{type:`silent`,description:`That status is the expected "no profile yet" answer.`},"api/v1/audit.notify":{type:`excluded from RECOVERY, not from notification`,description:`Both interceptors exclude it — and it never reaches them, being posted through the atomic client. That channel's silence list names only the two endpoints above, so a 400, 403, 500 or 503 on an audit call DOES raise a toast. What the exclusion really buys is the 401 behaviour below.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`A latent double-request bug in the toast interceptor`,children:[(0,n.jsxs)(t.p,{children:[`Worth knowing before you route anything new through this channel. The interceptor's "stay silent" branch
does `,(0,n.jsx)(t.code,{children:`return next(request)`}),` `,(0,n.jsx)(t.strong,{children:`from inside the catch`}),` — which re-subscribes the request rather than just
skipping the toast. Being last in the chain, its `,(0,n.jsx)(t.code,{children:`next`}),` is the backend, so that is a second real request.`]}),(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Not reachable today.`}),` The endpoint it names, `,(0,n.jsx)(t.code,{children:`api/v2/user-profile`}),`, is fetched through the atomic
client, so it never passes through this interceptor at all. The mechanism that actually silences it is the
other one, whose equivalent branch does a plain return.`]})]}),(0,n.jsx)(r,{title:"An empty error body throws a `TypeError` from inside the interceptor",children:(0,n.jsxs)(t.p,{children:[`The same interceptor destructures the error payload without a guard, and an error response with no body
has a `,(0,n.jsx)(t.code,{children:`null`}),` payload. The caller receives a `,(0,n.jsx)(t.code,{children:`TypeError`}),` instead of the HTTP error, and no toast appears.`]})}),(0,n.jsxs)(r,{title:"Overriding `window.fetch` to observe traffic sees nothing under SPFx",children:[(0,n.jsxs)(t.p,{children:[`A legitimate technique on the standard build: the client's default transport resolves the global `,(0,n.jsx)(t.code,{children:`fetch`}),`
late, so it can be replaced before bootstrap.`]}),(0,n.jsxs)(t.p,{children:[`Under SPFx it is useless. Once the AAD client is initialised, the client swaps to an adapter and its
requests never touch `,(0,n.jsx)(t.code,{children:`fetch`}),` again. Any tutorial built on that override needs this caveat.`]})]}),(0,n.jsx)(r,{title:`The same failure is worded two different ways`,children:(0,n.jsxs)(t.p,{children:[`For an identical 500, the `,(0,n.jsx)(t.code,{children:`HttpClient`}),` path titles the toast with the status text while the client path
titles it `,(0,n.jsx)(t.code,{children:`Error 500`}),`. Same fault, two labels, depending only on which channel made the call.`]})}),(0,n.jsxs)(r,{title:`A missing translation file is completely silent`,children:[(0,n.jsxs)(t.p,{children:[`The Transloco loader catches and returns an empty object. So the interface renders raw keys —
`,(0,n.jsx)(t.code,{children:`pageTitle.search`}),` — with nothing to signal it.`]}),(0,n.jsxs)(t.p,{children:[`With one asymmetry worth knowing: a `,(0,n.jsx)(t.strong,{children:`500`}),` on that file does raise a toast, because the toast
interceptor runs first. A `,(0,n.jsx)(t.strong,{children:`404`}),` raises nothing, since 404 is not in the four statuses above.`]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Errors`,href:`/mint/core/errors`,children:(0,n.jsx)(t.p,{children:`What happens to a failure once it leaves this chain — and everything that never enters it.`})}),(0,n.jsx)(o,{title:`Configuration and state`,href:`/mint/core/configuration`,children:(0,n.jsx)(t.p,{children:`Where the backend URL and the credentials these channels use come from.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};