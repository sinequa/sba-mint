import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`How it works`,description:`The cookie, the CSRF token, the sliding refresh — the four moving parts behind login(), and the two that leak into your code.`,icon:`Cog`},i=`

Read this once and every mode-specific page becomes shorter. Four server endpoints and one response header
account for the entire authentication layer.

## The pieces [#the-pieces]

| Endpoint                              | What it does                                                                |
| ------------------------------------- | --------------------------------------------------------------------------- |
| \`api/v1/security.webtoken\`            | Trades credentials, or a configured token, for a session                    |
| \`api/v1/challenge\`                    | Fetches a CSRF token for an existing session, or deletes the session cookie |
| \`api/v1/security.oauth\` · \`.saml\`     | Returns the URL to redirect the browser to                                  |
| Response header \`sinequa-jwt-refresh\` | Present on **any** response: a refreshed CSRF token                         |

## Signing in produces two things [#signing-in-produces-two-things]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 400.69450000000006 310&#x22; width=&#x22;400.69450000000006&#x22; height=&#x22;310&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
  <marker id=&#x22;seq-arrow&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;8&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto-start-reverse&#x22;>
    <polygon points=&#x22;0 0, 8 2.5, 0 5&#x22; fill=&#x22;var(--_arrow)&#x22; />
  </marker>
  <marker id=&#x22;seq-arrow-open&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;8&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto-start-reverse&#x22;>
    <polyline points=&#x22;0 0, 8 2.5, 0 5&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_arrow)&#x22; stroke-width=&#x22;1&#x22; />
  </marker>
</defs>
<line class=&#x22;lifeline&#x22; data-actor=&#x22;App&#x22; x1=&#x22;139.35000000000002&#x22; y1=&#x22;70&#x22; x2=&#x22;139.35000000000002&#x22; y2=&#x22;280&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;Srv&#x22; x1=&#x22;307.40700000000004&#x22; y1=&#x22;70&#x22; x2=&#x22;307.40700000000004&#x22; y2=&#x22;280&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<g class=&#x22;message&#x22; data-from=&#x22;App&#x22; data-to=&#x22;Srv&#x22; data-label=&#x22;POST security.webtoken (user, password)&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;139.35000000000002&#x22; y1=&#x22;90&#x22; x2=&#x22;307.40700000000004&#x22; y2=&#x22;90&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;223.37850000000003&#x22; y=&#x22;80&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>POST security.webtoken (user, password)</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;Srv&#x22; data-to=&#x22;App&#x22; data-label=&#x22;Set-Cookie JWT, HttpOnly — body carries csrfToken&#x22; data-line-style=&#x22;dashed&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;307.40700000000004&#x22; y1=&#x22;130&#x22; x2=&#x22;139.35000000000002&#x22; y2=&#x22;130&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; stroke-dasharray=&#x22;6 4&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;223.37850000000003&#x22; y=&#x22;120&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>Set-Cookie JWT, HttpOnly — body carries csrfToken</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;App&#x22; data-to=&#x22;Srv&#x22; data-label=&#x22;POST api/v1/query, with Sinequa-csrf-token&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;139.35000000000002&#x22; y1=&#x22;185&#x22; x2=&#x22;307.40700000000004&#x22; y2=&#x22;185&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;223.37850000000003&#x22; y=&#x22;175&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>POST api/v1/query, with Sinequa-csrf-token</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;Srv&#x22; data-to=&#x22;App&#x22; data-label=&#x22;200 + header sinequa-jwt-refresh&#x22; data-line-style=&#x22;dashed&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;307.40700000000004&#x22; y1=&#x22;225&#x22; x2=&#x22;139.35000000000002&#x22; y2=&#x22;225&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; stroke-dasharray=&#x22;6 4&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;223.37850000000003&#x22; y=&#x22;215&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>200 + header sinequa-jwt-refresh</text>
</g>
<g class=&#x22;note&#x22; data-position=&#x22;over&#x22; data-actors=&#x22;App&#x22;>
  <polygon points=&#x22;30,138 242.70000000000002,138 248.70000000000002,144 248.70000000000002,161 30,161&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <polygon points=&#x22;242.70000000000002,138 248.70000000000002,144 242.70000000000002,144&#x22; fill=&#x22;var(--_inner-stroke)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;139.35000000000002&#x22; y=&#x22;149.5&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>the JWT is never readable by JavaScript</text>
</g>
<g class=&#x22;note&#x22; data-position=&#x22;over&#x22; data-actors=&#x22;App&#x22;>
  <polygon points=&#x22;42.474000000000004,233 230.226,233 236.226,239 236.226,256 42.474000000000004,256&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <polygon points=&#x22;230.226,233 236.226,239 230.226,239&#x22; fill=&#x22;var(--_inner-stroke)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;139.35000000000002&#x22; y=&#x22;244.5&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>any response may refresh the token</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;App&#x22; data-label=&#x22;Your application&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;74.58050000000003&#x22; y=&#x22;30&#x22; width=&#x22;129.539&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;139.35000000000002&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Your application</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;Srv&#x22; data-label=&#x22;Sinequa server&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;244.11950000000004&#x22; y=&#x22;30&#x22; width=&#x22;126.57499999999999&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;307.40700000000004&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Sinequa server</text>
</g>
</svg>"
  chart="sequenceDiagram
  participant App as Your application
  participant Srv as Sinequa server
  App->>Srv: POST security.webtoken (user, password)
  Srv-->>App: Set-Cookie JWT, HttpOnly — body carries csrfToken
  Note over App: the JWT is never readable by JavaScript
  App->>Srv: POST api/v1/query, with Sinequa-csrf-token
  Srv-->>App: 200 + header sinequa-jwt-refresh
  Note over App: any response may refresh the token"
/>

Two consequences shape everything else:

* **The JWT lives in an HTTP-only cookie.** Your code cannot read it, and does not need to. This is why requests
  are sent with \`credentials: "include"\` and why a cross-origin deployment needs CORS configured *with*
  credentials.
* **What the library stores is the CSRF token**, sent back as the \`Sinequa-csrf-token\` header. That is what
  \`getToken()\` returns — not the JWT, despite what some older names suggest.

<Callout title="Why the cookie matters even in bearer mode">
  An \`<iframe>\` showing a document preview, an \`<img>\` thumbnail, a download link — none of them can carry an
  \`Authorization\` header. They authenticate with the cookie or not at all. That is why even token-based sign-in
  tries to obtain a session cookie; see [Bearer token](/atomic/auth/bearer).
</Callout>

## The sliding refresh [#the-sliding-refresh]

Any response may carry \`sinequa-jwt-refresh\`. When it does and the value differs from the current one, the library
stores it as the CSRF token, replaces the bearer too (\`AuthMode.bearer\` or the legacy \`bearerToken\`), and
emits \`tokenRefreshed\`. A repeated, identical value is ignored. An active user therefore never sees the session expire: each request pushes the expiry
forward.

The corollary is the failure you *will* see: a session that expires while the user was **idle**, surfacing as a
\`401\` on their next action. Recovering from that is [Handling a 401](/atomic/auth/handling-401).

## The two probes, and why they are different [#the-two-probes-and-why-they-are-different]

This distinction explains most of the mode-specific behaviour, and it is not obvious:

<TypeTable
  type="{
  &#x22;getCsrfToken()&#x22;: {
    type: &#x22;GET challenge?action=getCsrfToken&suppressErrors=true&#x22;,
    description:
      &#x22;Asks for a token if a session already exists. \`suppressErrors\` tells the server explicitly NOT to run its authentication challenge — so this can never establish a session. A 200 with no token means 'no session', not an error.&#x22;,
  },
  &#x22;tryAutoAuthentication()&#x22;: {
    type: &#x22;GET api/v1/principal (the configured probeEndpoint)&#x22;,
    description:
      &#x22;Hits a protected endpoint WITHOUT suppressing the challenge — which is what makes Windows integrated auth or a reverse proxy actually authenticate. This is the SSO handshake. Never throws: a failure is reported as false.&#x22;,
  },
}"
/>

Ambient SSO only authenticates on the second one. A sign-in that used the first and concluded "not
authenticated" is how a token-less SSO session used to become unrecoverable.

## What \`login()\` does [#what-login-does]

One function, three branches, in this order:

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 940.9919999999998 1058.3029999999999&#x22; width=&#x22;940.9919999999998&#x22; height=&#x22;1058.3029999999999&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;login&#x22; data-to=&#x22;c&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;195.36425,44.900000000000006 195.36425,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;c&#x22; data-to=&#x22;form&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;164.2420833333333,248.51083333333335 164.2420833333333,491.1030000000002 96.77650000000006,491.1030000000002 96.7765,571.4030000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;c&#x22; data-to=&#x22;b&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;226.48641666666668,248.51083333333335 226.48641666666668,315.63300000000004 293.952,315.63300000000004 293.952,395.933&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;b&#x22; data-to=&#x22;bearer&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;267.15233333333333,529.9313333333333 267.15233333333333,661.2030000000001 209.16809999999995,661.2030000000001 209.16809999999998,741.503&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;b&#x22; data-to=&#x22;probe&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;320.75166666666667,529.9313333333333 320.75166666666667,568.731 452.8826,568.731 452.88259999999997,649.031&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;probe&#x22; data-to=&#x22;done&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;session found&#x22; points=&#x22;419.2149333333333,702.8309999999999 419.2149333333333,763.003 413.06955,763.003 413.06955000000005,843.303&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;probe&#x22; data-to=&#x22;switch&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;none&#x22; points=&#x22;486.55026666666663,702.8309999999999 486.55026666666663,714.8309999999999 614.3205499999999,714.8309999999999 614.3205499999999,795.1309999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;switch&#x22; data-to=&#x22;falseR&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;credentials&#x22; points=&#x22;585.19895,863.0813999999999 585.19895,904.203 222.36949999999996,904.203 222.36949999999996,996.5029999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;switch&#x22; data-to=&#x22;redirect&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;oauth · saml&#x22; points=&#x22;604.61335,882.4957999999999 604.61335,916.203 414.5845,916.203 414.5845,996.5029999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;switch&#x22; data-to=&#x22;ambient&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;sso&#x22; points=&#x22;624.02775,882.4957999999998 624.02775,928.2029999999999 618.285,928.2029999999999 618.285,996.5029999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;switch&#x22; data-to=&#x22;ambient2&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;unknown&#x22; points=&#x22;643.44215,863.0813999999999 643.44215,904.203 833.4709999999999,904.203 833.4709999999999,996.5029999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;c&#x22; data-to=&#x22;form&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;78.77650000000006&#x22; y=&#x22;498.1030000000002&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;96.51150000000005&#x22; y=&#x22;513.2530000000002&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;c&#x22; data-to=&#x22;b&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;278.952&#x22; y=&#x22;322.63300000000004&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;293.717&#x22; y=&#x22;337.783&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;b&#x22; data-to=&#x22;bearer&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;191.16809999999992&#x22; y=&#x22;668.2030000000001&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;208.90309999999994&#x22; y=&#x22;683.3530000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;b&#x22; data-to=&#x22;probe&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;437.8826&#x22; y=&#x22;575.731&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;452.6476&#x22; y=&#x22;590.881&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;probe&#x22; data-to=&#x22;done&#x22; data-label=&#x22;session found&#x22;>
  <rect x=&#x22;371.06955&#x22; y=&#x22;770.003&#x22; width=&#x22;83.58400000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;412.86155&#x22; y=&#x22;785.153&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>session found</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;probe&#x22; data-to=&#x22;switch&#x22; data-label=&#x22;none&#x22;>
  <rect x=&#x22;593.3205499999999&#x22; y=&#x22;721.8309999999999&#x22; width=&#x22;41.41&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;614.02555&#x22; y=&#x22;736.9809999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>none</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;switch&#x22; data-to=&#x22;falseR&#x22; data-label=&#x22;credentials&#x22;>
  <rect x=&#x22;186.36949999999996&#x22; y=&#x22;911.203&#x22; width=&#x22;71.11&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;221.92449999999997&#x22; y=&#x22;926.353&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>credentials</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;switch&#x22; data-to=&#x22;redirect&#x22; data-label=&#x22;oauth · saml&#x22;>
  <rect x=&#x22;377.0845&#x22; y=&#x22;923.203&#x22; width=&#x22;74.674&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;414.4215&#x22; y=&#x22;938.353&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>oauth · saml</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;switch&#x22; data-to=&#x22;ambient&#x22; data-label=&#x22;sso&#x22;>
  <rect x=&#x22;600.285&#x22; y=&#x22;935.2029999999999&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;618.02&#x22; y=&#x22;950.3529999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>sso</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;switch&#x22; data-to=&#x22;ambient2&#x22; data-label=&#x22;unknown&#x22;>
  <rect x=&#x22;802.9709999999998&#x22; y=&#x22;911.203&#x22; width=&#x22;60.418000000000006&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;833.1799999999998&#x22; y=&#x22;926.353&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>unknown</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;login&#x22; data-label=&#x22;login(credentials?)&#x22; data-shape=&#x22;stadium&#x22;>
  <rect x=&#x22;119.55525&#x22; y=&#x22;8&#x22; width=&#x22;151.618&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;18.450000000000003&#x22; ry=&#x22;18.450000000000003&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;195.36425&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>login(credentials?)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;c&#x22; data-label=&#x22;credentials passed?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;195.36425,92.9 288.73075,186.2665 195.36425,279.63300000000004 101.99775,186.2665&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;195.36425&#x22; y=&#x22;186.2665&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>credentials passed?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;form&#x22; data-label=&#x22;post security.webtoken
store the CSRF token&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;571.4030000000001&#x22; width=&#x22;177.55299999999997&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;96.77649999999998&#x22; y=&#x22;598.3030000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;96.77649999999998&#x22; dy=&#x22;-3.9000000000000012&#x22;>post security.webtoken</tspan><tspan x=&#x22;96.77649999999998&#x22; dy=&#x22;16.900000000000002&#x22;>store the CSRF token</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;b&#x22; data-label=&#x22;mode is bearer?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;293.952,395.933 374.351,476.332 293.952,556.731 213.553,476.332&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;293.952&#x22; y=&#x22;476.332&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>mode is bearer?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;bearer&#x22; data-label=&#x22;exchange the token for a cookie,
then validate the token itself&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;94.45659999999998&#x22; y=&#x22;741.503&#x22; width=&#x22;229.423&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;209.16809999999998&#x22; y=&#x22;768.403&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;209.16809999999998&#x22; dy=&#x22;-3.9000000000000012&#x22;>exchange the token for a cookie,</tspan><tspan x=&#x22;209.16809999999998&#x22; dy=&#x22;16.900000000000002&#x22;>then validate the token itself</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;probe&#x22; data-label=&#x22;hasSession(): stored token,
else getCsrfToken()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;351.8796&#x22; y=&#x22;649.031&#x22; width=&#x22;202.00599999999997&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;452.88259999999997&#x22; y=&#x22;675.9309999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;452.88259999999997&#x22; dy=&#x22;-3.9000000000000012&#x22;>hasSession(): stored token,</tspan><tspan x=&#x22;452.88259999999997&#x22; dy=&#x22;16.900000000000002&#x22;>else getCsrfToken()</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;done&#x22; data-label=&#x22;resolve the mode, emit authenticated&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;288.3545500000001&#x22; y=&#x22;843.303&#x22; width=&#x22;249.4299999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;413.06955000000005&#x22; y=&#x22;861.753&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>resolve the mode, emit authenticated</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;switch&#x22; data-label=&#x22;mode&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;614.3205499999999,795.1309999999999 662.85655,843.6669999999999 614.3205499999999,892.203 565.7845499999999,843.6669999999999&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;614.3205499999999&#x22; y=&#x22;843.6669999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>mode</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;falseR&#x22; data-label=&#x22;return false —
the form takes over&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;146.18999999999994&#x22; y=&#x22;996.5029999999999&#x22; width=&#x22;152.359&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;222.36949999999996&#x22; y=&#x22;1023.4029999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;222.36949999999996&#x22; dy=&#x22;-3.9000000000000012&#x22;>return false —</tspan><tspan x=&#x22;222.36949999999996&#x22; dy=&#x22;16.900000000000002&#x22;>the form takes over</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;redirect&#x22; data-label=&#x22;redirect to the provider
&lt;i&gt;the page is left&lt;/i&gt;&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;326.549&#x22; y=&#x22;996.5029999999999&#x22; width=&#x22;176.07100000000003&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;414.5845&#x22; y=&#x22;1023.4029999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;414.5845&#x22; dy=&#x22;-3.9000000000000012&#x22;>redirect to the provider</tspan><tspan x=&#x22;414.5845&#x22; dy=&#x22;16.900000000000002&#x22;><tspan font-style=&#x22;italic&#x22;>the page is left</tspan></tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;ambient&#x22; data-label=&#x22;tryAutoAuthentication()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;530.62&#x22; y=&#x22;996.5029999999999&#x22; width=&#x22;175.32999999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;618.285&#x22; y=&#x22;1014.953&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>tryAutoAuthentication()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;ambient2&#x22; data-label=&#x22;tryAutoAuthentication(),
then fall back to credentials&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;733.9499999999999&#x22; y=&#x22;996.5029999999999&#x22; width=&#x22;199.04199999999994&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;833.4709999999999&#x22; y=&#x22;1023.4029999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;833.4709999999999&#x22; dy=&#x22;-3.9000000000000012&#x22;>tryAutoAuthentication(),</tspan><tspan x=&#x22;833.4709999999999&#x22; dy=&#x22;16.900000000000002&#x22;>then fall back to credentials</tspan></text>
</g>
</svg>"
  chart="flowchart TB
  login([&#x22;login(credentials?)&#x22;]) --> c{&#x22;credentials passed?&#x22;}
  c -->|&#x22;yes&#x22;| form[&#x22;post security.webtoken<br/>store the CSRF token&#x22;]
  c -->|&#x22;no&#x22;| b{&#x22;mode is bearer?&#x22;}
  b -->|&#x22;yes&#x22;| bearer[&#x22;exchange the token for a cookie,<br/>then validate the token itself&#x22;]
  b -->|&#x22;no&#x22;| probe[&#x22;hasSession(): stored token,<br/>else getCsrfToken()&#x22;]
  probe -->|&#x22;session found&#x22;| done[&#x22;resolve the mode, emit authenticated&#x22;]
  probe -->|&#x22;none&#x22;| switch{&#x22;mode&#x22;}
  switch -->|&#x22;credentials&#x22;| falseR[&#x22;return false —<br/>the form takes over&#x22;]
  switch -->|&#x22;oauth · saml&#x22;| redirect[&#x22;redirect to the provider<br/><i>the page is left</i>&#x22;]
  switch -->|&#x22;sso&#x22;| ambient[&#x22;tryAutoAuthentication()&#x22;]
  switch -->|&#x22;unknown&#x22;| ambient2[&#x22;tryAutoAuthentication(),<br/>then fall back to credentials&#x22;]"
/>

Note what \`login()\` returns in each case, because it is not uniform:

| Situation                          | Result                                          |
| ---------------------------------- | ----------------------------------------------- |
| Session already present            | \`true\`                                          |
| Credentials accepted               | \`true\`                                          |
| Credentials refused                | **throws** \`UnauthorizedError\`                  |
| \`credentials\` mode, no arguments   | \`false\` — render the form                       |
| \`oauth\`/\`saml\`, no session         | navigates away; \`false\` if it did not           |
| \`sso\`, handshake failed            | \`false\`, and the mode is left alone             |
| \`bearer\`, token missing or refused | **throws** — there is no fallback screen for it |

## Where the session is kept [#where-the-session-is-kept]

| What                      | Where                                                | Why it matters                                                     |
| ------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------ |
| The JWT                   | An HTTP-only cookie                                  | Invisible to your code; carries \`<iframe>\` and \`<img>\` requests    |
| The CSRF token            | \`sessionStorage\`, under the client's \`storagePrefix\` | Cleared by closing the tab                                         |
| "Authenticated, no token" | \`sessionStorage\`                                     | Token-less ambient SSO has no token to check, so a flag stands in  |
| "Last sign-in was a form" | \`localStorage\`                                       | Shared across tabs of an origin; used to resolve an ambiguous mode |

All keys are prefixed by the client's \`storagePrefix\`, which is what lets two clients on one page keep separate
sessions. See [Multiple backends](/atomic/integration/multiple-backends).

<Callout type="warn" title="Storage is injectable, and that is not just for tests">
  \`auth.storage\` accepts your own implementation, and the library falls back to an in-memory store when
  \`window\` is absent. That is what makes it work in Node, in a worker, and in SSR — and what makes tests
  deterministic without mocking modules.
</Callout>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="getToken() returns the CSRF token, not the JWT">
    The name predates the design. \`getJWToken\` — now deprecated in favour of \`requestWebTokenSession\` — was named
    for the JWT it *requests*, while what it returns is the accompanying CSRF token. The JWT itself is in a cookie
    your code cannot read.
  </Accordion>

  <Accordion title="isAuthenticated() is synchronous and purely local">
    It reads the stored token and the token-less flag. It makes no request, so it answers "do I hold something that
    looks like a session", not "is my session still valid on the server".

    For the latter, use \`hasSession()\`, which asks the server when nothing is stored — and never redirects. See
    [Session lifecycle](/atomic/auth/session).
  </Accordion>

  <Accordion title="A 200 with no token is a normal answer">
    \`getCsrfToken()\` passes \`suppressErrors=true\`, so with no session the server answers \`200\` and no token rather
    than an error. The library reads that as "no session". A network failure, by contrast, is a real failure — and
    \`hasSession()\` absorbs even that as "no session" so a connectivity blip cannot report a live session.
  </Accordion>

  <Accordion title="Session storage means a new tab starts unauthenticated">
    The CSRF token is kept in \`sessionStorage\`, which is per-tab. A duplicated tab has the cookie but not the
    token — so \`isAuthenticated()\` is \`false\` there while the session is very much alive.

    \`hasSession()\` handles it: it finds no stored token, asks the server, gets one, and stores it.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Session lifecycle" href="/atomic/auth/session">
    isAuthenticated, hasSession, logout, and the events.
  </Card>

  <Card title="Handling a 401" href="/atomic/auth/handling-401">
    The recovery hook, and the requests that must never use it.
  </Card>

  <Card title="Auto-detection" href="/atomic/auth/auto-detect">
    How an unresolved mode becomes a real one.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`Read this once and every mode-specific page becomes shorter. Four server endpoints and one response header
account for the entire authentication layer.`},{heading:`the-pieces`,content:`Endpoint`},{heading:`the-pieces`,content:`What it does`},{heading:`the-pieces`,content:"`api/v1/security.webtoken`"},{heading:`the-pieces`,content:`Trades credentials, or a configured token, for a session`},{heading:`the-pieces`,content:"`api/v1/challenge`"},{heading:`the-pieces`,content:`Fetches a CSRF token for an existing session, or deletes the session cookie`},{heading:`the-pieces`,content:"`api/v1/security.oauth` · `.saml`"},{heading:`the-pieces`,content:`Returns the URL to redirect the browser to`},{heading:`the-pieces`,content:"Response header `sinequa-jwt-refresh`"},{heading:`the-pieces`,content:`Present on **any** response: a refreshed CSRF token`},{heading:`signing-in-produces-two-things`,content:`Two consequences shape everything else:`},{heading:`signing-in-produces-two-things`,content:`**The JWT lives in an HTTP-only cookie.** Your code cannot read it, and does not need to. This is why requests
are sent with \`credentials: "include"\` and why a cross-origin deployment needs CORS configured *with*
credentials.`},{heading:`signing-in-produces-two-things`,content:"**What the library stores is the CSRF token**, sent back as the `Sinequa-csrf-token` header. That is what\n`getToken()` returns — not the JWT, despite what some older names suggest."},{heading:`signing-in-produces-two-things`,content:"An `<iframe>` showing a document preview, an `<img>` thumbnail, a download link — none of them can carry an\n`Authorization` header. They authenticate with the cookie or not at all. That is why even token-based sign-in\ntries to obtain a session cookie; see Bearer token."},{heading:`the-sliding-refresh`,content:"Any response may carry `sinequa-jwt-refresh`. When it does and the value differs from the current one, the library\nstores it as the CSRF token, replaces the bearer too (`AuthMode.bearer` or the legacy `bearerToken`), and\nemits `tokenRefreshed`. A repeated, identical value is ignored. An active user therefore never sees the session expire: each request pushes the expiry\nforward."},{heading:`the-sliding-refresh`,content:"The corollary is the failure you *will* see: a session that expires while the user was **idle**, surfacing as a\n`401` on their next action. Recovering from that is Handling a 401."},{heading:`the-two-probes-and-why-they-are-different`,content:`This distinction explains most of the mode-specific behaviour, and it is not obvious:`},{heading:`the-two-probes-and-why-they-are-different`,content:`<TypeTable
  type="{
  &#x22;getCsrfToken()&#x22;: {
    type: &#x22;GET challenge?action=getCsrfToken&suppressErrors=true&#x22;,
    description:
      &#x22;Asks for a token if a session already exists. \`suppressErrors\` tells the server explicitly NOT to run its authentication challenge — so this can never establish a session. A 200 with no token means 'no session', not an error.&#x22;,
  },
  &#x22;tryAutoAuthentication()&#x22;: {
    type: &#x22;GET api/v1/principal (the configured probeEndpoint)&#x22;,
    description:
      &#x22;Hits a protected endpoint WITHOUT suppressing the challenge — which is what makes Windows integrated auth or a reverse proxy actually authenticate. This is the SSO handshake. Never throws: a failure is reported as false.&#x22;,
  },
}"
/>`},{heading:`the-two-probes-and-why-they-are-different`,content:`Ambient SSO only authenticates on the second one. A sign-in that used the first and concluded "not
authenticated" is how a token-less SSO session used to become unrecoverable.`},{heading:`what-login-does`,content:`One function, three branches, in this order:`},{heading:`what-login-does`,content:"Note what `login()` returns in each case, because it is not uniform:"},{heading:`what-login-does`,content:`Situation`},{heading:`what-login-does`,content:`Result`},{heading:`what-login-does`,content:`Session already present`},{heading:`what-login-does`,content:"`true`"},{heading:`what-login-does`,content:`Credentials accepted`},{heading:`what-login-does`,content:"`true`"},{heading:`what-login-does`,content:`Credentials refused`},{heading:`what-login-does`,content:"**throws** `UnauthorizedError`"},{heading:`what-login-does`,content:"`credentials` mode, no arguments"},{heading:`what-login-does`,content:"`false` — render the form"},{heading:`what-login-does`,content:"`oauth`/`saml`, no session"},{heading:`what-login-does`,content:"navigates away; `false` if it did not"},{heading:`what-login-does`,content:"`sso`, handshake failed"},{heading:`what-login-does`,content:"`false`, and the mode is left alone"},{heading:`what-login-does`,content:"`bearer`, token missing or refused"},{heading:`what-login-does`,content:`**throws** — there is no fallback screen for it`},{heading:`where-the-session-is-kept`,content:`What`},{heading:`where-the-session-is-kept`,content:`Where`},{heading:`where-the-session-is-kept`,content:`Why it matters`},{heading:`where-the-session-is-kept`,content:`The JWT`},{heading:`where-the-session-is-kept`,content:`An HTTP-only cookie`},{heading:`where-the-session-is-kept`,content:"Invisible to your code; carries `<iframe>` and `<img>` requests"},{heading:`where-the-session-is-kept`,content:`The CSRF token`},{heading:`where-the-session-is-kept`,content:"`sessionStorage`, under the client's `storagePrefix`"},{heading:`where-the-session-is-kept`,content:`Cleared by closing the tab`},{heading:`where-the-session-is-kept`,content:`"Authenticated, no token"`},{heading:`where-the-session-is-kept`,content:"`sessionStorage`"},{heading:`where-the-session-is-kept`,content:`Token-less ambient SSO has no token to check, so a flag stands in`},{heading:`where-the-session-is-kept`,content:`"Last sign-in was a form"`},{heading:`where-the-session-is-kept`,content:"`localStorage`"},{heading:`where-the-session-is-kept`,content:`Shared across tabs of an origin; used to resolve an ambiguous mode`},{heading:`where-the-session-is-kept`,content:"All keys are prefixed by the client's `storagePrefix`, which is what lets two clients on one page keep separate\nsessions. See Multiple backends."},{heading:`where-the-session-is-kept`,content:"`auth.storage` accepts your own implementation, and the library falls back to an in-memory store when\n`window` is absent. That is what makes it work in Node, in a worker, and in SSR — and what makes tests\ndeterministic without mocking modules."},{heading:`pitfalls`,content:"The name predates the design. `getJWToken` — now deprecated in favour of `requestWebTokenSession` — was named\nfor the JWT it *requests*, while what it returns is the accompanying CSRF token. The JWT itself is in a cookie\nyour code cannot read."},{heading:`pitfalls`,content:`It reads the stored token and the token-less flag. It makes no request, so it answers "do I hold something that
looks like a session", not "is my session still valid on the server".`},{heading:`pitfalls`,content:"For the latter, use `hasSession()`, which asks the server when nothing is stored — and never redirects. See\nSession lifecycle."},{heading:`pitfalls`,content:'`getCsrfToken()` passes `suppressErrors=true`, so with no session the server answers `200` and no token rather\nthan an error. The library reads that as "no session". A network failure, by contrast, is a real failure — and\n`hasSession()` absorbs even that as "no session" so a connectivity blip cannot report a live session.'},{heading:`pitfalls`,content:"The CSRF token is kept in `sessionStorage`, which is per-tab. A duplicated tab has the cookie but not the\ntoken — so `isAuthenticated()` is `false` there while the session is very much alive."},{heading:`pitfalls`,content:"`hasSession()` handles it: it finds no stored token, asks the server, gets one, and stores it."},{heading:`whats-next`,content:`isAuthenticated, hasSession, logout, and the events.`},{heading:`whats-next`,content:`The recovery hook, and the requests that must never use it.`},{heading:`whats-next`,content:`How an unresolved mode becomes a real one.`}],headings:[{id:`the-pieces`,content:`The pieces`},{id:`signing-in-produces-two-things`,content:`Signing in produces two things`},{id:`the-sliding-refresh`,content:`The sliding refresh`},{id:`the-two-probes-and-why-they-are-different`,content:`The two probes, and why they are different`},{id:`what-login-does`,content:"What `login()` does"},{id:`where-the-session-is-kept`,content:`Where the session is kept`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#the-pieces`,title:(0,n.jsx)(n.Fragment,{children:`The pieces`})},{depth:2,url:`#signing-in-produces-two-things`,title:(0,n.jsx)(n.Fragment,{children:`Signing in produces two things`})},{depth:2,url:`#the-sliding-refresh`,title:(0,n.jsx)(n.Fragment,{children:`The sliding refresh`})},{depth:2,url:`#the-two-probes-and-why-they-are-different`,title:(0,n.jsx)(n.Fragment,{children:`The two probes, and why they are different`})},{depth:2,url:`#what-login-does`,title:(0,n.jsxs)(n.Fragment,{children:[`What `,(0,n.jsx)(`code`,{children:`login()`}),` does`]})},{depth:2,url:`#where-the-session-is-kept`,title:(0,n.jsx)(n.Fragment,{children:`Where the session is kept`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,Mermaid:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`Mermaid`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.p,{children:`Read this once and every mode-specific page becomes shorter. Four server endpoints and one response header
account for the entire authentication layer.`}),`
`,(0,n.jsx)(t.h2,{id:`the-pieces`,children:`The pieces`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Endpoint`}),(0,n.jsx)(t.th,{children:`What it does`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`api/v1/security.webtoken`})}),(0,n.jsx)(t.td,{children:`Trades credentials, or a configured token, for a session`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`api/v1/challenge`})}),(0,n.jsx)(t.td,{children:`Fetches a CSRF token for an existing session, or deletes the session cookie`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`api/v1/security.oauth`}),` · `,(0,n.jsx)(t.code,{children:`.saml`})]}),(0,n.jsx)(t.td,{children:`Returns the URL to redirect the browser to`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[`Response header `,(0,n.jsx)(t.code,{children:`sinequa-jwt-refresh`})]}),(0,n.jsxs)(t.td,{children:[`Present on `,(0,n.jsx)(t.strong,{children:`any`}),` response: a refreshed CSRF token`]})]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`signing-in-produces-two-things`,children:`Signing in produces two things`}),`
`,(0,n.jsx)(c,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400.69450000000006 310" width="400.69450000000006" height="310" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
  <marker id="seq-arrow" markerWidth="8" markerHeight="5" refX="8" refY="2.5" orient="auto-start-reverse">
    <polygon points="0 0, 8 2.5, 0 5" fill="var(--_arrow)" />
  </marker>
  <marker id="seq-arrow-open" markerWidth="8" markerHeight="5" refX="8" refY="2.5" orient="auto-start-reverse">
    <polyline points="0 0, 8 2.5, 0 5" fill="none" stroke="var(--_arrow)" stroke-width="1" />
  </marker>
</defs>
<line class="lifeline" data-actor="App" x1="139.35000000000002" y1="70" x2="139.35000000000002" y2="280" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="Srv" x1="307.40700000000004" y1="70" x2="307.40700000000004" y2="280" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<g class="message" data-from="App" data-to="Srv" data-label="POST security.webtoken (user, password)" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="139.35000000000002" y1="90" x2="307.40700000000004" y2="90" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="223.37850000000003" y="80" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">POST security.webtoken (user, password)</text>
</g>
<g class="message" data-from="Srv" data-to="App" data-label="Set-Cookie JWT, HttpOnly — body carries csrfToken" data-line-style="dashed" data-arrow-head="filled" data-self="false">
  <line x1="307.40700000000004" y1="130" x2="139.35000000000002" y2="130" stroke="var(--_line)" stroke-width="1" stroke-dasharray="6 4" marker-end="url(#seq-arrow)" />
  <text x="223.37850000000003" y="120" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">Set-Cookie JWT, HttpOnly — body carries csrfToken</text>
</g>
<g class="message" data-from="App" data-to="Srv" data-label="POST api/v1/query, with Sinequa-csrf-token" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="139.35000000000002" y1="185" x2="307.40700000000004" y2="185" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="223.37850000000003" y="175" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">POST api/v1/query, with Sinequa-csrf-token</text>
</g>
<g class="message" data-from="Srv" data-to="App" data-label="200 + header sinequa-jwt-refresh" data-line-style="dashed" data-arrow-head="filled" data-self="false">
  <line x1="307.40700000000004" y1="225" x2="139.35000000000002" y2="225" stroke="var(--_line)" stroke-width="1" stroke-dasharray="6 4" marker-end="url(#seq-arrow)" />
  <text x="223.37850000000003" y="215" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">200 + header sinequa-jwt-refresh</text>
</g>
<g class="note" data-position="over" data-actors="App">
  <polygon points="30,138 242.70000000000002,138 248.70000000000002,144 248.70000000000002,161 30,161" fill="var(--bg)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <polygon points="242.70000000000002,138 248.70000000000002,144 242.70000000000002,144" fill="var(--_inner-stroke)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="139.35000000000002" y="149.5" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">the JWT is never readable by JavaScript</text>
</g>
<g class="note" data-position="over" data-actors="App">
  <polygon points="42.474000000000004,233 230.226,233 236.226,239 236.226,256 42.474000000000004,256" fill="var(--bg)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <polygon points="230.226,233 236.226,239 230.226,239" fill="var(--_inner-stroke)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="139.35000000000002" y="244.5" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">any response may refresh the token</text>
</g>
<g class="actor" data-id="App" data-label="Your application" data-type="participant">
  <rect x="74.58050000000003" y="30" width="129.539" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="139.35000000000002" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">Your application</text>
</g>
<g class="actor" data-id="Srv" data-label="Sinequa server" data-type="participant">
  <rect x="244.11950000000004" y="30" width="126.57499999999999" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="307.40700000000004" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">Sinequa server</text>
</g>
</svg>`,chart:`sequenceDiagram
  participant App as Your application
  participant Srv as Sinequa server
  App->>Srv: POST security.webtoken (user, password)
  Srv-->>App: Set-Cookie JWT, HttpOnly — body carries csrfToken
  Note over App: the JWT is never readable by JavaScript
  App->>Srv: POST api/v1/query, with Sinequa-csrf-token
  Srv-->>App: 200 + header sinequa-jwt-refresh
  Note over App: any response may refresh the token`}),`
`,(0,n.jsx)(t.p,{children:`Two consequences shape everything else:`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`The JWT lives in an HTTP-only cookie.`}),` Your code cannot read it, and does not need to. This is why requests
are sent with `,(0,n.jsx)(t.code,{children:`credentials: "include"`}),` and why a cross-origin deployment needs CORS configured `,(0,n.jsx)(t.em,{children:`with`}),`
credentials.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`What the library stores is the CSRF token`}),`, sent back as the `,(0,n.jsx)(t.code,{children:`Sinequa-csrf-token`}),` header. That is what
`,(0,n.jsx)(t.code,{children:`getToken()`}),` returns — not the JWT, despite what some older names suggest.`]}),`
`]}),`
`,(0,n.jsx)(a,{title:`Why the cookie matters even in bearer mode`,children:(0,n.jsxs)(t.p,{children:[`An `,(0,n.jsx)(t.code,{children:`<iframe>`}),` showing a document preview, an `,(0,n.jsx)(t.code,{children:`<img>`}),` thumbnail, a download link — none of them can carry an
`,(0,n.jsx)(t.code,{children:`Authorization`}),` header. They authenticate with the cookie or not at all. That is why even token-based sign-in
tries to obtain a session cookie; see `,(0,n.jsx)(t.a,{href:`/atomic/auth/bearer`,children:`Bearer token`}),`.`]})}),`
`,(0,n.jsx)(t.h2,{id:`the-sliding-refresh`,children:`The sliding refresh`}),`
`,(0,n.jsxs)(t.p,{children:[`Any response may carry `,(0,n.jsx)(t.code,{children:`sinequa-jwt-refresh`}),`. When it does and the value differs from the current one, the library
stores it as the CSRF token, replaces the bearer too (`,(0,n.jsx)(t.code,{children:`AuthMode.bearer`}),` or the legacy `,(0,n.jsx)(t.code,{children:`bearerToken`}),`), and
emits `,(0,n.jsx)(t.code,{children:`tokenRefreshed`}),`. A repeated, identical value is ignored. An active user therefore never sees the session expire: each request pushes the expiry
forward.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The corollary is the failure you `,(0,n.jsx)(t.em,{children:`will`}),` see: a session that expires while the user was `,(0,n.jsx)(t.strong,{children:`idle`}),`, surfacing as a
`,(0,n.jsx)(t.code,{children:`401`}),` on their next action. Recovering from that is `,(0,n.jsx)(t.a,{href:`/atomic/auth/handling-401`,children:`Handling a 401`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`the-two-probes-and-why-they-are-different`,children:`The two probes, and why they are different`}),`
`,(0,n.jsx)(t.p,{children:`This distinction explains most of the mode-specific behaviour, and it is not obvious:`}),`
`,(0,n.jsx)(u,{type:{"getCsrfToken()":{type:`GET challenge?action=getCsrfToken&suppressErrors=true`,description:"Asks for a token if a session already exists. `suppressErrors` tells the server explicitly NOT to run its authentication challenge — so this can never establish a session. A 200 with no token means 'no session', not an error."},"tryAutoAuthentication()":{type:`GET api/v1/principal (the configured probeEndpoint)`,description:`Hits a protected endpoint WITHOUT suppressing the challenge — which is what makes Windows integrated auth or a reverse proxy actually authenticate. This is the SSO handshake. Never throws: a failure is reported as false.`}}}),`
`,(0,n.jsx)(t.p,{children:`Ambient SSO only authenticates on the second one. A sign-in that used the first and concluded "not
authenticated" is how a token-less SSO session used to become unrecoverable.`}),`
`,(0,n.jsxs)(t.h2,{id:`what-login-does`,children:[`What `,(0,n.jsx)(t.code,{children:`login()`}),` does`]}),`
`,(0,n.jsx)(t.p,{children:`One function, three branches, in this order:`}),`
`,(0,n.jsx)(c,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940.9919999999998 1058.3029999999999" width="940.9919999999998" height="1058.3029999999999" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="login" data-to="c" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="195.36425,44.900000000000006 195.36425,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="c" data-to="form" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="164.2420833333333,248.51083333333335 164.2420833333333,491.1030000000002 96.77650000000006,491.1030000000002 96.7765,571.4030000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="c" data-to="b" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="226.48641666666668,248.51083333333335 226.48641666666668,315.63300000000004 293.952,315.63300000000004 293.952,395.933" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="b" data-to="bearer" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="267.15233333333333,529.9313333333333 267.15233333333333,661.2030000000001 209.16809999999995,661.2030000000001 209.16809999999998,741.503" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="b" data-to="probe" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="320.75166666666667,529.9313333333333 320.75166666666667,568.731 452.8826,568.731 452.88259999999997,649.031" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="probe" data-to="done" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="session found" points="419.2149333333333,702.8309999999999 419.2149333333333,763.003 413.06955,763.003 413.06955000000005,843.303" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="probe" data-to="switch" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="none" points="486.55026666666663,702.8309999999999 486.55026666666663,714.8309999999999 614.3205499999999,714.8309999999999 614.3205499999999,795.1309999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="switch" data-to="falseR" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="credentials" points="585.19895,863.0813999999999 585.19895,904.203 222.36949999999996,904.203 222.36949999999996,996.5029999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="switch" data-to="redirect" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="oauth · saml" points="604.61335,882.4957999999999 604.61335,916.203 414.5845,916.203 414.5845,996.5029999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="switch" data-to="ambient" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="sso" points="624.02775,882.4957999999998 624.02775,928.2029999999999 618.285,928.2029999999999 618.285,996.5029999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="switch" data-to="ambient2" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="unknown" points="643.44215,863.0813999999999 643.44215,904.203 833.4709999999999,904.203 833.4709999999999,996.5029999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="c" data-to="form" data-label="yes">
  <rect x="78.77650000000006" y="498.1030000000002" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="96.51150000000005" y="513.2530000000002" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="c" data-to="b" data-label="no">
  <rect x="278.952" y="322.63300000000004" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="293.717" y="337.783" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="b" data-to="bearer" data-label="yes">
  <rect x="191.16809999999992" y="668.2030000000001" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="208.90309999999994" y="683.3530000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="b" data-to="probe" data-label="no">
  <rect x="437.8826" y="575.731" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="452.6476" y="590.881" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="probe" data-to="done" data-label="session found">
  <rect x="371.06955" y="770.003" width="83.58400000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="412.86155" y="785.153" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">session found</text>
</g>
<g class="edge-label" data-from="probe" data-to="switch" data-label="none">
  <rect x="593.3205499999999" y="721.8309999999999" width="41.41" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="614.02555" y="736.9809999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">none</text>
</g>
<g class="edge-label" data-from="switch" data-to="falseR" data-label="credentials">
  <rect x="186.36949999999996" y="911.203" width="71.11" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="221.92449999999997" y="926.353" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">credentials</text>
</g>
<g class="edge-label" data-from="switch" data-to="redirect" data-label="oauth · saml">
  <rect x="377.0845" y="923.203" width="74.674" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="414.4215" y="938.353" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">oauth · saml</text>
</g>
<g class="edge-label" data-from="switch" data-to="ambient" data-label="sso">
  <rect x="600.285" y="935.2029999999999" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="618.02" y="950.3529999999998" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">sso</text>
</g>
<g class="edge-label" data-from="switch" data-to="ambient2" data-label="unknown">
  <rect x="802.9709999999998" y="911.203" width="60.418000000000006" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="833.1799999999998" y="926.353" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">unknown</text>
</g>
<g class="node" data-id="login" data-label="login(credentials?)" data-shape="stadium">
  <rect x="119.55525" y="8" width="151.618" height="36.900000000000006" rx="18.450000000000003" ry="18.450000000000003" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="195.36425" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">login(credentials?)</text>
</g>
<g class="node" data-id="c" data-label="credentials passed?" data-shape="diamond">
  <polygon points="195.36425,92.9 288.73075,186.2665 195.36425,279.63300000000004 101.99775,186.2665" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="195.36425" y="186.2665" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">credentials passed?</text>
</g>
<g class="node" data-id="form" data-label="post security.webtoken
store the CSRF token" data-shape="rectangle">
  <rect x="8" y="571.4030000000001" width="177.55299999999997" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="96.77649999999998" y="598.3030000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="96.77649999999998" dy="-3.9000000000000012">post security.webtoken</tspan><tspan x="96.77649999999998" dy="16.900000000000002">store the CSRF token</tspan></text>
</g>
<g class="node" data-id="b" data-label="mode is bearer?" data-shape="diamond">
  <polygon points="293.952,395.933 374.351,476.332 293.952,556.731 213.553,476.332" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="293.952" y="476.332" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">mode is bearer?</text>
</g>
<g class="node" data-id="bearer" data-label="exchange the token for a cookie,
then validate the token itself" data-shape="rectangle">
  <rect x="94.45659999999998" y="741.503" width="229.423" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="209.16809999999998" y="768.403" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="209.16809999999998" dy="-3.9000000000000012">exchange the token for a cookie,</tspan><tspan x="209.16809999999998" dy="16.900000000000002">then validate the token itself</tspan></text>
</g>
<g class="node" data-id="probe" data-label="hasSession(): stored token,
else getCsrfToken()" data-shape="rectangle">
  <rect x="351.8796" y="649.031" width="202.00599999999997" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="452.88259999999997" y="675.9309999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="452.88259999999997" dy="-3.9000000000000012">hasSession(): stored token,</tspan><tspan x="452.88259999999997" dy="16.900000000000002">else getCsrfToken()</tspan></text>
</g>
<g class="node" data-id="done" data-label="resolve the mode, emit authenticated" data-shape="rectangle">
  <rect x="288.3545500000001" y="843.303" width="249.4299999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="413.06955000000005" y="861.753" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">resolve the mode, emit authenticated</text>
</g>
<g class="node" data-id="switch" data-label="mode" data-shape="diamond">
  <polygon points="614.3205499999999,795.1309999999999 662.85655,843.6669999999999 614.3205499999999,892.203 565.7845499999999,843.6669999999999" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="614.3205499999999" y="843.6669999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">mode</text>
</g>
<g class="node" data-id="falseR" data-label="return false —
the form takes over" data-shape="rectangle">
  <rect x="146.18999999999994" y="996.5029999999999" width="152.359" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="222.36949999999996" y="1023.4029999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="222.36949999999996" dy="-3.9000000000000012">return false —</tspan><tspan x="222.36949999999996" dy="16.900000000000002">the form takes over</tspan></text>
</g>
<g class="node" data-id="redirect" data-label="redirect to the provider
&lt;i&gt;the page is left&lt;/i&gt;" data-shape="rectangle">
  <rect x="326.549" y="996.5029999999999" width="176.07100000000003" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="414.5845" y="1023.4029999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="414.5845" dy="-3.9000000000000012">redirect to the provider</tspan><tspan x="414.5845" dy="16.900000000000002"><tspan font-style="italic">the page is left</tspan></tspan></text>
</g>
<g class="node" data-id="ambient" data-label="tryAutoAuthentication()" data-shape="rectangle">
  <rect x="530.62" y="996.5029999999999" width="175.32999999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="618.285" y="1014.953" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">tryAutoAuthentication()</text>
</g>
<g class="node" data-id="ambient2" data-label="tryAutoAuthentication(),
then fall back to credentials" data-shape="rectangle">
  <rect x="733.9499999999999" y="996.5029999999999" width="199.04199999999994" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="833.4709999999999" y="1023.4029999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="833.4709999999999" dy="-3.9000000000000012">tryAutoAuthentication(),</tspan><tspan x="833.4709999999999" dy="16.900000000000002">then fall back to credentials</tspan></text>
</g>
</svg>`,chart:`flowchart TB
  login(["login(credentials?)"]) --> c{"credentials passed?"}
  c -->|"yes"| form["post security.webtoken<br/>store the CSRF token"]
  c -->|"no"| b{"mode is bearer?"}
  b -->|"yes"| bearer["exchange the token for a cookie,<br/>then validate the token itself"]
  b -->|"no"| probe["hasSession(): stored token,<br/>else getCsrfToken()"]
  probe -->|"session found"| done["resolve the mode, emit authenticated"]
  probe -->|"none"| switch{"mode"}
  switch -->|"credentials"| falseR["return false —<br/>the form takes over"]
  switch -->|"oauth · saml"| redirect["redirect to the provider<br/><i>the page is left</i>"]
  switch -->|"sso"| ambient["tryAutoAuthentication()"]
  switch -->|"unknown"| ambient2["tryAutoAuthentication(),<br/>then fall back to credentials"]`}),`
`,(0,n.jsxs)(t.p,{children:[`Note what `,(0,n.jsx)(t.code,{children:`login()`}),` returns in each case, because it is not uniform:`]}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Situation`}),(0,n.jsx)(t.th,{children:`Result`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Session already present`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`true`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Credentials accepted`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`true`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Credentials refused`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.strong,{children:`throws`}),` `,(0,n.jsx)(t.code,{children:`UnauthorizedError`})]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`credentials`}),` mode, no arguments`]}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`false`}),` — render the form`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`oauth`}),`/`,(0,n.jsx)(t.code,{children:`saml`}),`, no session`]}),(0,n.jsxs)(t.td,{children:[`navigates away; `,(0,n.jsx)(t.code,{children:`false`}),` if it did not`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`sso`}),`, handshake failed`]}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`false`}),`, and the mode is left alone`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`bearer`}),`, token missing or refused`]}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.strong,{children:`throws`}),` — there is no fallback screen for it`]})]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`where-the-session-is-kept`,children:`Where the session is kept`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`What`}),(0,n.jsx)(t.th,{children:`Where`}),(0,n.jsx)(t.th,{children:`Why it matters`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`The JWT`}),(0,n.jsx)(t.td,{children:`An HTTP-only cookie`}),(0,n.jsxs)(t.td,{children:[`Invisible to your code; carries `,(0,n.jsx)(t.code,{children:`<iframe>`}),` and `,(0,n.jsx)(t.code,{children:`<img>`}),` requests`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`The CSRF token`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`sessionStorage`}),`, under the client's `,(0,n.jsx)(t.code,{children:`storagePrefix`})]}),(0,n.jsx)(t.td,{children:`Cleared by closing the tab`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`"Authenticated, no token"`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`sessionStorage`})}),(0,n.jsx)(t.td,{children:`Token-less ambient SSO has no token to check, so a flag stands in`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`"Last sign-in was a form"`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`localStorage`})}),(0,n.jsx)(t.td,{children:`Shared across tabs of an origin; used to resolve an ambiguous mode`})]})]})]}),`
`,(0,n.jsxs)(t.p,{children:[`All keys are prefixed by the client's `,(0,n.jsx)(t.code,{children:`storagePrefix`}),`, which is what lets two clients on one page keep separate
sessions. See `,(0,n.jsx)(t.a,{href:`/atomic/integration/multiple-backends`,children:`Multiple backends`}),`.`]}),`
`,(0,n.jsx)(a,{type:`warn`,title:`Storage is injectable, and that is not just for tests`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`auth.storage`}),` accepts your own implementation, and the library falls back to an in-memory store when
`,(0,n.jsx)(t.code,{children:`window`}),` is absent. That is what makes it work in Node, in a worker, and in SSR — and what makes tests
deterministic without mocking modules.`]})}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`getToken() returns the CSRF token, not the JWT`,children:(0,n.jsxs)(t.p,{children:[`The name predates the design. `,(0,n.jsx)(t.code,{children:`getJWToken`}),` — now deprecated in favour of `,(0,n.jsx)(t.code,{children:`requestWebTokenSession`}),` — was named
for the JWT it `,(0,n.jsx)(t.em,{children:`requests`}),`, while what it returns is the accompanying CSRF token. The JWT itself is in a cookie
your code cannot read.`]})}),(0,n.jsxs)(r,{title:`isAuthenticated() is synchronous and purely local`,children:[(0,n.jsx)(t.p,{children:`It reads the stored token and the token-less flag. It makes no request, so it answers "do I hold something that
looks like a session", not "is my session still valid on the server".`}),(0,n.jsxs)(t.p,{children:[`For the latter, use `,(0,n.jsx)(t.code,{children:`hasSession()`}),`, which asks the server when nothing is stored — and never redirects. See
`,(0,n.jsx)(t.a,{href:`/atomic/auth/session`,children:`Session lifecycle`}),`.`]})]}),(0,n.jsx)(r,{title:`A 200 with no token is a normal answer`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`getCsrfToken()`}),` passes `,(0,n.jsx)(t.code,{children:`suppressErrors=true`}),`, so with no session the server answers `,(0,n.jsx)(t.code,{children:`200`}),` and no token rather
than an error. The library reads that as "no session". A network failure, by contrast, is a real failure — and
`,(0,n.jsx)(t.code,{children:`hasSession()`}),` absorbs even that as "no session" so a connectivity blip cannot report a live session.`]})}),(0,n.jsxs)(r,{title:`Session storage means a new tab starts unauthenticated`,children:[(0,n.jsxs)(t.p,{children:[`The CSRF token is kept in `,(0,n.jsx)(t.code,{children:`sessionStorage`}),`, which is per-tab. A duplicated tab has the cookie but not the
token — so `,(0,n.jsx)(t.code,{children:`isAuthenticated()`}),` is `,(0,n.jsx)(t.code,{children:`false`}),` there while the session is very much alive.`]}),(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`hasSession()`}),` handles it: it finds no stored token, asks the server, gets one, and stores it.`]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Session lifecycle`,href:`/atomic/auth/session`,children:(0,n.jsx)(t.p,{children:`isAuthenticated, hasSession, logout, and the events.`})}),(0,n.jsx)(o,{title:`Handling a 401`,href:`/atomic/auth/handling-401`,children:(0,n.jsx)(t.p,{children:`The recovery hook, and the requests that must never use it.`})}),(0,n.jsx)(o,{title:`Auto-detection`,href:`/atomic/auth/auto-detect`,children:(0,n.jsx)(t.p,{children:`How an unresolved mode becomes a real one.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};