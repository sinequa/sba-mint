import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Authentication`,description:`Which mode your deployment uses, why you rarely choose it, and what your interface has to render in each case.`,icon:`KeyRound`},i=`

You do not pick how users sign in — the server does, and it announces it. Your job is smaller than it looks:
call \`login()\`, and render either a loader or a credentials form depending on what came back.

\`\`\`ts title="the whole of it, most of the time" partial
await client.initializeConfig(); // asks the server how it authenticates
await client.auth.login();       // does it
\`\`\`

Everything below exists because that pair behaves differently per deployment, and because sessions expire.

## Which mode is yours? [#which-mode-is-yours]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 755.4087499999999 973.1089999999998&#x22; width=&#x22;755.4087499999999&#x22; height=&#x22;973.1089999999998&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;start&#x22; data-to=&#x22;q1&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;247.86599999999996,44.900000000000006 247.86599999999999,92.90000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;q1&#x22; data-to=&#x22;oauth&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;OAuth / OIDC&#x22; points=&#x22;212.85349999999997,197.93750000000003 212.85349999999997,244.95000000000002 78.62200000000001,244.95000000000002 78.62200000000001,325.25&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;q1&#x22; data-to=&#x22;saml&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;SAML&#x22; points=&#x22;247.86599999999999,232.95 247.86599999999999,556.809&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;q1&#x22; data-to=&#x22;q2&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;282.8785,197.9375 282.8785,244.95000000000002 433.55600000000004,244.95000000000002 433.556,325.25&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;q2&#x22; data-to=&#x22;sso&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;Windows / IIS,
reverse proxy, SPFx&#x22; points=&#x22;404.5333333333333,470.3633333333333 404.5333333333333,646.6089999999999 339.41425000000004,646.6089999999999 339.41425000000004,741.209&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;q2&#x22; data-to=&#x22;q3&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;462.57866666666666,470.3633333333333 462.57866666666666,535.386 527.69775,535.386 527.69775,615.6859999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;q3&#x22; data-to=&#x22;bearer&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no — server to server&#x22; points=&#x22;497.81058333333334,765.1218333333331 497.81058333333334,831.0089999999999 420.10474999999997,831.0089999999999 420.10475,911.3089999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;q3&#x22; data-to=&#x22;creds&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;557.5849166666667,765.1218333333333 557.5849166666667,831.0089999999999 635.2907499999999,831.0089999999999 635.29075,911.3089999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;q1&#x22; data-to=&#x22;oauth&#x22; data-label=&#x22;OAuth / OIDC&#x22;>
  <rect x=&#x22;40.122000000000014&#x22; y=&#x22;251.95000000000002&#x22; width=&#x22;76.45599999999999&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;78.35000000000001&#x22; y=&#x22;267.1&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>OAuth / OIDC</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;q1&#x22; data-to=&#x22;saml&#x22; data-label=&#x22;SAML&#x22;>
  <rect x=&#x22;223.86599999999999&#x22; y=&#x22;483.509&#x22; width=&#x22;47.944&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;247.838&#x22; y=&#x22;498.659&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>SAML</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;q1&#x22; data-to=&#x22;q2&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;418.55600000000004&#x22; y=&#x22;251.95000000000002&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;433.321&#x22; y=&#x22;267.1&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;q2&#x22; data-to=&#x22;sso&#x22; data-label=&#x22;Windows / IIS,
reverse proxy, SPFx&#x22;>
  <rect x=&#x22;279.91425000000004&#x22; y=&#x22;653.6089999999999&#x22; width=&#x22;118.63000000000001&#x22; height=&#x22;44.6&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;339.22925000000004&#x22; y=&#x22;675.9089999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22;><tspan x=&#x22;339.22925000000004&#x22; dy=&#x22;-3.3000000000000007&#x22;>Windows / IIS,</tspan><tspan x=&#x22;339.22925000000004&#x22; dy=&#x22;14.3&#x22;>reverse proxy, SPFx</tspan></text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;q2&#x22; data-to=&#x22;q3&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;512.69775&#x22; y=&#x22;542.386&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;527.46275&#x22; y=&#x22;557.536&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;q3&#x22; data-to=&#x22;bearer&#x22; data-label=&#x22;no — server to server&#x22;>
  <rect x=&#x22;361.10474999999997&#x22; y=&#x22;838.0089999999999&#x22; width=&#x22;117.44200000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;419.82574999999997&#x22; y=&#x22;853.1589999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no — server to server</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;q3&#x22; data-to=&#x22;creds&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;617.2907499999999&#x22; y=&#x22;838.0089999999999&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;635.0257499999999&#x22; y=&#x22;853.1589999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;start&#x22; data-label=&#x22;How does the server authenticate?&#x22; data-shape=&#x22;stadium&#x22;>
  <rect x=&#x22;126.11499999999998&#x22; y=&#x22;8&#x22; width=&#x22;243.50199999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;18.450000000000003&#x22; ry=&#x22;18.450000000000003&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;247.86599999999996&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>How does the server authenticate?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;q1&#x22; data-label=&#x22;Is a provider
configured?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;247.86599999999996,92.9 317.89099999999996,162.925 247.86599999999996,232.95000000000002 177.84099999999995,162.925&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;247.86599999999996&#x22; y=&#x22;162.925&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;247.86599999999996&#x22; dy=&#x22;-3.9000000000000012&#x22;>Is a provider</tspan><tspan x=&#x22;247.86599999999996&#x22; dy=&#x22;16.900000000000002&#x22;>configured?</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;oauth&#x22; data-label=&#x22;&lt;b&gt;oauth&lt;/b&gt;
full-page redirect&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;325.25&#x22; width=&#x22;141.244&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;78.622&#x22; y=&#x22;352.15&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;78.622&#x22; dy=&#x22;-3.9000000000000012&#x22;><tspan font-weight=&#x22;bold&#x22;>oauth</tspan></tspan><tspan x=&#x22;78.622&#x22; dy=&#x22;16.900000000000002&#x22;>full-page redirect</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;saml&#x22; data-label=&#x22;&lt;b&gt;saml&lt;/b&gt;
full-page redirect&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;177.244&#x22; y=&#x22;556.809&#x22; width=&#x22;141.244&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;247.86599999999999&#x22; y=&#x22;583.709&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;247.86599999999999&#x22; dy=&#x22;-3.9000000000000012&#x22;><tspan font-weight=&#x22;bold&#x22;>saml</tspan></tspan><tspan x=&#x22;247.86599999999999&#x22; dy=&#x22;16.900000000000002&#x22;>full-page redirect</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;q2&#x22; data-label=&#x22;Does the transport
authenticate itself?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;433.556,325.25 520.624,412.318 433.556,499.38599999999997 346.488,412.318&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;433.556&#x22; y=&#x22;412.318&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;433.556&#x22; dy=&#x22;-3.9000000000000012&#x22;>Does the transport</tspan><tspan x=&#x22;433.556&#x22; dy=&#x22;16.900000000000002&#x22;>authenticate itself?</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;sso&#x22; data-label=&#x22;&lt;b&gt;sso&lt;/b&gt;
nothing to render&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;268.79225&#x22; y=&#x22;741.209&#x22; width=&#x22;141.244&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;339.41425000000004&#x22; y=&#x22;768.1089999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;339.41425000000004&#x22; dy=&#x22;-3.9000000000000012&#x22;><tspan font-weight=&#x22;bold&#x22;>sso</tspan></tspan><tspan x=&#x22;339.41425000000004&#x22; dy=&#x22;16.900000000000002&#x22;>nothing to render</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;q3&#x22; data-label=&#x22;Is there a browser?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;527.69775,615.6859999999999 617.35925,705.3474999999999 527.69775,795.0089999999998 438.03625000000005,705.3474999999999&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;527.69775&#x22; y=&#x22;705.3474999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Is there a browser?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;bearer&#x22; data-label=&#x22;&lt;b&gt;bearer&lt;/b&gt;
a configured token&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;345.03675&#x22; y=&#x22;911.3089999999999&#x22; width=&#x22;150.136&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;420.10474999999997&#x22; y=&#x22;938.2089999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;420.10474999999997&#x22; dy=&#x22;-3.9000000000000012&#x22;><tspan font-weight=&#x22;bold&#x22;>bearer</tspan></tspan><tspan x=&#x22;420.10474999999997&#x22; dy=&#x22;16.900000000000002&#x22;>a configured token</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;creds&#x22; data-label=&#x22;&lt;b&gt;credentials&lt;/b&gt;
a username and password form&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;523.17275&#x22; y=&#x22;911.3089999999999&#x22; width=&#x22;224.23599999999993&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;635.2907499999999&#x22; y=&#x22;938.2089999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;635.2907499999999&#x22; dy=&#x22;-3.9000000000000012&#x22;><tspan font-weight=&#x22;bold&#x22;>credentials</tspan></tspan><tspan x=&#x22;635.2907499999999&#x22; dy=&#x22;16.900000000000002&#x22;>a username and password form</tspan></text>
</g>
</svg>"
  chart="flowchart TB
  start([&#x22;How does the server authenticate?&#x22;]) --> q1{&#x22;Is a provider<br/>configured?&#x22;}
  q1 -->|&#x22;OAuth / OIDC&#x22;| oauth[&#x22;<b>oauth</b><br/>full-page redirect&#x22;]
  q1 -->|&#x22;SAML&#x22;| saml[&#x22;<b>saml</b><br/>full-page redirect&#x22;]
  q1 -->|&#x22;no&#x22;| q2{&#x22;Does the transport<br/>authenticate itself?&#x22;}
  q2 -->|&#x22;Windows / IIS,<br/>reverse proxy, SPFx&#x22;| sso[&#x22;<b>sso</b><br/>nothing to render&#x22;]
  q2 -->|&#x22;no&#x22;| q3{&#x22;Is there a browser?&#x22;}
  q3 -->|&#x22;no — server to server&#x22;| bearer[&#x22;<b>bearer</b><br/>a configured token&#x22;]
  q3 -->|&#x22;yes&#x22;| creds[&#x22;<b>credentials</b><br/>a username and password form&#x22;]"
/>

If you cannot answer the first question, that is the normal case: leave the mode alone and
[let it be detected](/atomic/auth/auto-detect).

## The modes [#the-modes]

| Mode                                      | Sign-in                                                                                            | What your interface renders                          |
| ----------------------------------------- | -------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| [\`credentials\`](/atomic/auth/credentials) | Username and password posted to the server                                                         | A form. \`login()\` with no arguments returns \`false\`. |
| [\`sso\`](/atomic/auth/sso)                 | The transport authenticates every request — Windows integrated auth, a reverse proxy, an SPFx host | Nothing. A loader at most.                           |
| [\`oauth\`](/atomic/auth/oauth-saml)        | Full-page redirect to an identity provider, and back                                               | A loader; the page is left.                          |
| [\`saml\`](/atomic/auth/oauth-saml)         | The same, with a SAML provider                                                                     | A loader; the page is left.                          |
| [\`bearer\`](/atomic/auth/bearer)           | A configured access token sent on every request                                                    | Nothing — usually there is no interface.             |
| [\`unknown\`](/atomic/auth/auto-detect)     | Not resolved yet: the default                                                                      | Wait. It becomes one of the above.                   |

One predicate covers the rendering decision, and it exists so nobody has to enumerate that list again:

\`\`\`ts title="loader or form?" partial
import { isExternalAuthMode } from "@sinequa/atomic";

// true for sso, oauth, saml and bearer — every mode that needs no form.
if (isExternalAuthMode(client.config.authMode)) showLoader();
else showCredentialsForm();
\`\`\`

\`unknown\` is deliberately **not** external: treating an unresolved mode as formless risks a loader with no way
out.

## Declaring it explicitly [#declaring-it-explicitly]

When you know, say so — an explicit mode other than \`unknown\` always wins over what the server announces:

\`\`\`ts title="taking the decision away from detection" partial
import { AuthMode } from "@sinequa/atomic";

client.configure({ authMode: AuthMode.sso() });
client.configure({ authMode: AuthMode.oauth("my-provider") });
client.configure({ authMode: AuthMode.bearer(token) });
client.configure({ authMode: AuthMode.bearer(token, { sessionCookie: false }) });
client.configure({ authMode: AuthMode.credentials() });
\`\`\`

Declaring \`credentials\` is also an optimisation: \`initializeConfig()\` then makes **no** pre-login request, since
a form needs nothing from the server.

## What to read next [#what-to-read-next]

<Cards>
  <Card title="How it works" href="/atomic/auth/how-it-works">
    The cookie, the CSRF token, and why an active session never expires under the user. Read this before the
    per-mode pages.
  </Card>

  <Card title="Session lifecycle" href="/atomic/auth/session">
    Knowing whether you are signed in, signing out, and the events that report both.
  </Card>

  <Card title="Handling a 401" href="/atomic/auth/handling-401">
    Recovering an expired session — and the deadlock the naive version produces.
  </Card>

  <Card title="Auto-detection" href="/atomic/auth/auto-detect">
    What happens when you leave the mode alone, and how it resolves.
  </Card>
</Cards>

### Per mode [#per-mode]

<Cards>
  <Card title="Username and password" href="/atomic/auth/credentials" />

  <Card title="Windows and proxy SSO" href="/atomic/auth/sso" />

  <Card title="OAuth and SAML" href="/atomic/auth/oauth-saml" />

  <Card title="Bearer token" href="/atomic/auth/bearer" />
</Cards>
`,a={contents:[{heading:void 0,content:"You do not pick how users sign in — the server does, and it announces it. Your job is smaller than it looks:\ncall `login()`, and render either a loader or a credentials form depending on what came back."},{heading:void 0,content:`Everything below exists because that pair behaves differently per deployment, and because sessions expire.`},{heading:`which-mode-is-yours`,content:`If you cannot answer the first question, that is the normal case: leave the mode alone and
let it be detected.`},{heading:`the-modes`,content:`Mode`},{heading:`the-modes`,content:`Sign-in`},{heading:`the-modes`,content:`What your interface renders`},{heading:`the-modes`,content:"`credentials`"},{heading:`the-modes`,content:`Username and password posted to the server`},{heading:`the-modes`,content:"A form. `login()` with no arguments returns `false`."},{heading:`the-modes`,content:"`sso`"},{heading:`the-modes`,content:`The transport authenticates every request — Windows integrated auth, a reverse proxy, an SPFx host`},{heading:`the-modes`,content:`Nothing. A loader at most.`},{heading:`the-modes`,content:"`oauth`"},{heading:`the-modes`,content:`Full-page redirect to an identity provider, and back`},{heading:`the-modes`,content:`A loader; the page is left.`},{heading:`the-modes`,content:"`saml`"},{heading:`the-modes`,content:`The same, with a SAML provider`},{heading:`the-modes`,content:`A loader; the page is left.`},{heading:`the-modes`,content:"`bearer`"},{heading:`the-modes`,content:`A configured access token sent on every request`},{heading:`the-modes`,content:`Nothing — usually there is no interface.`},{heading:`the-modes`,content:"`unknown`"},{heading:`the-modes`,content:`Not resolved yet: the default`},{heading:`the-modes`,content:`Wait. It becomes one of the above.`},{heading:`the-modes`,content:`One predicate covers the rendering decision, and it exists so nobody has to enumerate that list again:`},{heading:`the-modes`,content:"`unknown` is deliberately **not** external: treating an unresolved mode as formless risks a loader with no way\nout."},{heading:`declaring-it-explicitly`,content:"When you know, say so — an explicit mode other than `unknown` always wins over what the server announces:"},{heading:`declaring-it-explicitly`,content:"Declaring `credentials` is also an optimisation: `initializeConfig()` then makes **no** pre-login request, since\na form needs nothing from the server."},{heading:`what-to-read-next`,content:`The cookie, the CSRF token, and why an active session never expires under the user. Read this before the
per-mode pages.`},{heading:`what-to-read-next`,content:`Knowing whether you are signed in, signing out, and the events that report both.`},{heading:`what-to-read-next`,content:`Recovering an expired session — and the deadlock the naive version produces.`},{heading:`what-to-read-next`,content:`What happens when you leave the mode alone, and how it resolves.`},{heading:`per-mode`,content:`<Card title="Username and password" href="./credentials.mdx" />`},{heading:`per-mode`,content:`<Card title="Windows and proxy SSO" href="./sso.mdx" />`},{heading:`per-mode`,content:`<Card title="OAuth and SAML" href="./oauth-saml.mdx" />`},{heading:`per-mode`,content:`<Card title="Bearer token" href="./bearer.mdx" />`}],headings:[{id:`which-mode-is-yours`,content:`Which mode is yours?`},{id:`the-modes`,content:`The modes`},{id:`declaring-it-explicitly`,content:`Declaring it explicitly`},{id:`what-to-read-next`,content:`What to read next`},{id:`per-mode`,content:`Per mode`}]},o=[{depth:2,url:`#which-mode-is-yours`,title:(0,n.jsx)(n.Fragment,{children:`Which mode is yours?`})},{depth:2,url:`#the-modes`,title:(0,n.jsx)(n.Fragment,{children:`The modes`})},{depth:2,url:`#declaring-it-explicitly`,title:(0,n.jsx)(n.Fragment,{children:`Declaring it explicitly`})},{depth:2,url:`#what-to-read-next`,title:(0,n.jsx)(n.Fragment,{children:`What to read next`})},{depth:3,url:`#per-mode`,title:(0,n.jsx)(n.Fragment,{children:`Per mode`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Card:r,Cards:i,Mermaid:a}=t;return r||l(`Card`,!0),i||l(`Cards`,!0),a||l(`Mermaid`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`You do not pick how users sign in — the server does, and it announces it. Your job is smaller than it looks:
call `,(0,n.jsx)(t.code,{children:`login()`}),`, and render either a loader or a credentials form depending on what came back.`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`the whole of it, most of the time`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`initializeConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(); `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// asks the server how it authenticates`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`login`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();       `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// does it`})]})]})})}),`
`,(0,n.jsx)(t.p,{children:`Everything below exists because that pair behaves differently per deployment, and because sessions expire.`}),`
`,(0,n.jsx)(t.h2,{id:`which-mode-is-yours`,children:`Which mode is yours?`}),`
`,(0,n.jsx)(a,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 755.4087499999999 973.1089999999998" width="755.4087499999999" height="973.1089999999998" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="start" data-to="q1" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="247.86599999999996,44.900000000000006 247.86599999999999,92.90000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="q1" data-to="oauth" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="OAuth / OIDC" points="212.85349999999997,197.93750000000003 212.85349999999997,244.95000000000002 78.62200000000001,244.95000000000002 78.62200000000001,325.25" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="q1" data-to="saml" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="SAML" points="247.86599999999999,232.95 247.86599999999999,556.809" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="q1" data-to="q2" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="282.8785,197.9375 282.8785,244.95000000000002 433.55600000000004,244.95000000000002 433.556,325.25" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="q2" data-to="sso" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="Windows / IIS,
reverse proxy, SPFx" points="404.5333333333333,470.3633333333333 404.5333333333333,646.6089999999999 339.41425000000004,646.6089999999999 339.41425000000004,741.209" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="q2" data-to="q3" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="462.57866666666666,470.3633333333333 462.57866666666666,535.386 527.69775,535.386 527.69775,615.6859999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="q3" data-to="bearer" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no — server to server" points="497.81058333333334,765.1218333333331 497.81058333333334,831.0089999999999 420.10474999999997,831.0089999999999 420.10475,911.3089999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="q3" data-to="creds" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="557.5849166666667,765.1218333333333 557.5849166666667,831.0089999999999 635.2907499999999,831.0089999999999 635.29075,911.3089999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="q1" data-to="oauth" data-label="OAuth / OIDC">
  <rect x="40.122000000000014" y="251.95000000000002" width="76.45599999999999" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="78.35000000000001" y="267.1" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">OAuth / OIDC</text>
</g>
<g class="edge-label" data-from="q1" data-to="saml" data-label="SAML">
  <rect x="223.86599999999999" y="483.509" width="47.944" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="247.838" y="498.659" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">SAML</text>
</g>
<g class="edge-label" data-from="q1" data-to="q2" data-label="no">
  <rect x="418.55600000000004" y="251.95000000000002" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="433.321" y="267.1" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="q2" data-to="sso" data-label="Windows / IIS,
reverse proxy, SPFx">
  <rect x="279.91425000000004" y="653.6089999999999" width="118.63000000000001" height="44.6" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="339.22925000000004" y="675.9089999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)"><tspan x="339.22925000000004" dy="-3.3000000000000007">Windows / IIS,</tspan><tspan x="339.22925000000004" dy="14.3">reverse proxy, SPFx</tspan></text>
</g>
<g class="edge-label" data-from="q2" data-to="q3" data-label="no">
  <rect x="512.69775" y="542.386" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="527.46275" y="557.536" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="q3" data-to="bearer" data-label="no — server to server">
  <rect x="361.10474999999997" y="838.0089999999999" width="117.44200000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="419.82574999999997" y="853.1589999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no — server to server</text>
</g>
<g class="edge-label" data-from="q3" data-to="creds" data-label="yes">
  <rect x="617.2907499999999" y="838.0089999999999" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="635.0257499999999" y="853.1589999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="node" data-id="start" data-label="How does the server authenticate?" data-shape="stadium">
  <rect x="126.11499999999998" y="8" width="243.50199999999995" height="36.900000000000006" rx="18.450000000000003" ry="18.450000000000003" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="247.86599999999996" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">How does the server authenticate?</text>
</g>
<g class="node" data-id="q1" data-label="Is a provider
configured?" data-shape="diamond">
  <polygon points="247.86599999999996,92.9 317.89099999999996,162.925 247.86599999999996,232.95000000000002 177.84099999999995,162.925" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="247.86599999999996" y="162.925" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="247.86599999999996" dy="-3.9000000000000012">Is a provider</tspan><tspan x="247.86599999999996" dy="16.900000000000002">configured?</tspan></text>
</g>
<g class="node" data-id="oauth" data-label="&lt;b&gt;oauth&lt;/b&gt;
full-page redirect" data-shape="rectangle">
  <rect x="8" y="325.25" width="141.244" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="78.622" y="352.15" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="78.622" dy="-3.9000000000000012"><tspan font-weight="bold">oauth</tspan></tspan><tspan x="78.622" dy="16.900000000000002">full-page redirect</tspan></text>
</g>
<g class="node" data-id="saml" data-label="&lt;b&gt;saml&lt;/b&gt;
full-page redirect" data-shape="rectangle">
  <rect x="177.244" y="556.809" width="141.244" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="247.86599999999999" y="583.709" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="247.86599999999999" dy="-3.9000000000000012"><tspan font-weight="bold">saml</tspan></tspan><tspan x="247.86599999999999" dy="16.900000000000002">full-page redirect</tspan></text>
</g>
<g class="node" data-id="q2" data-label="Does the transport
authenticate itself?" data-shape="diamond">
  <polygon points="433.556,325.25 520.624,412.318 433.556,499.38599999999997 346.488,412.318" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="433.556" y="412.318" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="433.556" dy="-3.9000000000000012">Does the transport</tspan><tspan x="433.556" dy="16.900000000000002">authenticate itself?</tspan></text>
</g>
<g class="node" data-id="sso" data-label="&lt;b&gt;sso&lt;/b&gt;
nothing to render" data-shape="rectangle">
  <rect x="268.79225" y="741.209" width="141.244" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="339.41425000000004" y="768.1089999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="339.41425000000004" dy="-3.9000000000000012"><tspan font-weight="bold">sso</tspan></tspan><tspan x="339.41425000000004" dy="16.900000000000002">nothing to render</tspan></text>
</g>
<g class="node" data-id="q3" data-label="Is there a browser?" data-shape="diamond">
  <polygon points="527.69775,615.6859999999999 617.35925,705.3474999999999 527.69775,795.0089999999998 438.03625000000005,705.3474999999999" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="527.69775" y="705.3474999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Is there a browser?</text>
</g>
<g class="node" data-id="bearer" data-label="&lt;b&gt;bearer&lt;/b&gt;
a configured token" data-shape="rectangle">
  <rect x="345.03675" y="911.3089999999999" width="150.136" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="420.10474999999997" y="938.2089999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="420.10474999999997" dy="-3.9000000000000012"><tspan font-weight="bold">bearer</tspan></tspan><tspan x="420.10474999999997" dy="16.900000000000002">a configured token</tspan></text>
</g>
<g class="node" data-id="creds" data-label="&lt;b&gt;credentials&lt;/b&gt;
a username and password form" data-shape="rectangle">
  <rect x="523.17275" y="911.3089999999999" width="224.23599999999993" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="635.2907499999999" y="938.2089999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="635.2907499999999" dy="-3.9000000000000012"><tspan font-weight="bold">credentials</tspan></tspan><tspan x="635.2907499999999" dy="16.900000000000002">a username and password form</tspan></text>
</g>
</svg>`,chart:`flowchart TB
  start(["How does the server authenticate?"]) --> q1{"Is a provider<br/>configured?"}
  q1 -->|"OAuth / OIDC"| oauth["<b>oauth</b><br/>full-page redirect"]
  q1 -->|"SAML"| saml["<b>saml</b><br/>full-page redirect"]
  q1 -->|"no"| q2{"Does the transport<br/>authenticate itself?"}
  q2 -->|"Windows / IIS,<br/>reverse proxy, SPFx"| sso["<b>sso</b><br/>nothing to render"]
  q2 -->|"no"| q3{"Is there a browser?"}
  q3 -->|"no — server to server"| bearer["<b>bearer</b><br/>a configured token"]
  q3 -->|"yes"| creds["<b>credentials</b><br/>a username and password form"]`}),`
`,(0,n.jsxs)(t.p,{children:[`If you cannot answer the first question, that is the normal case: leave the mode alone and
`,(0,n.jsx)(t.a,{href:`/atomic/auth/auto-detect`,children:`let it be detected`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`the-modes`,children:`The modes`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Mode`}),(0,n.jsx)(t.th,{children:`Sign-in`}),(0,n.jsx)(t.th,{children:`What your interface renders`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.a,{href:`/atomic/auth/credentials`,children:(0,n.jsx)(t.code,{children:`credentials`})})}),(0,n.jsx)(t.td,{children:`Username and password posted to the server`}),(0,n.jsxs)(t.td,{children:[`A form. `,(0,n.jsx)(t.code,{children:`login()`}),` with no arguments returns `,(0,n.jsx)(t.code,{children:`false`}),`.`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.a,{href:`/atomic/auth/sso`,children:(0,n.jsx)(t.code,{children:`sso`})})}),(0,n.jsx)(t.td,{children:`The transport authenticates every request — Windows integrated auth, a reverse proxy, an SPFx host`}),(0,n.jsx)(t.td,{children:`Nothing. A loader at most.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.a,{href:`/atomic/auth/oauth-saml`,children:(0,n.jsx)(t.code,{children:`oauth`})})}),(0,n.jsx)(t.td,{children:`Full-page redirect to an identity provider, and back`}),(0,n.jsx)(t.td,{children:`A loader; the page is left.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.a,{href:`/atomic/auth/oauth-saml`,children:(0,n.jsx)(t.code,{children:`saml`})})}),(0,n.jsx)(t.td,{children:`The same, with a SAML provider`}),(0,n.jsx)(t.td,{children:`A loader; the page is left.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.a,{href:`/atomic/auth/bearer`,children:(0,n.jsx)(t.code,{children:`bearer`})})}),(0,n.jsx)(t.td,{children:`A configured access token sent on every request`}),(0,n.jsx)(t.td,{children:`Nothing — usually there is no interface.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.a,{href:`/atomic/auth/auto-detect`,children:(0,n.jsx)(t.code,{children:`unknown`})})}),(0,n.jsx)(t.td,{children:`Not resolved yet: the default`}),(0,n.jsx)(t.td,{children:`Wait. It becomes one of the above.`})]})]})]}),`
`,(0,n.jsx)(t.p,{children:`One predicate covers the rendering decision, and it exists so nobody has to enumerate that list again:`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`loader or form?`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { isExternalAuthMode } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// true for sso, oauth, saml and bearer — every mode that needs no form.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`isExternalAuthMode`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(client.config.authMode)) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`showLoader`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`else`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` showCredentialsForm`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]})]})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`unknown`}),` is deliberately `,(0,n.jsx)(t.strong,{children:`not`}),` external: treating an unresolved mode as formless risks a loader with no way
out.`]}),`
`,(0,n.jsx)(t.h2,{id:`declaring-it-explicitly`,children:`Declaring it explicitly`}),`
`,(0,n.jsxs)(t.p,{children:[`When you know, say so — an explicit mode other than `,(0,n.jsx)(t.code,{children:`unknown`}),` always wins over what the server announces:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`taking the decision away from detection`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AuthMode } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`client.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`configure`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ authMode: AuthMode.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`sso`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() });`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`client.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`configure`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ authMode: AuthMode.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`oauth`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"my-provider"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) });`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`client.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`configure`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ authMode: AuthMode.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`bearer`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(token) });`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`client.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`configure`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ authMode: AuthMode.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`bearer`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(token, { sessionCookie: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }) });`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`client.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`configure`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ authMode: AuthMode.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`credentials`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() });`})]})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`Declaring `,(0,n.jsx)(t.code,{children:`credentials`}),` is also an optimisation: `,(0,n.jsx)(t.code,{children:`initializeConfig()`}),` then makes `,(0,n.jsx)(t.strong,{children:`no`}),` pre-login request, since
a form needs nothing from the server.`]}),`
`,(0,n.jsx)(t.h2,{id:`what-to-read-next`,children:`What to read next`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`How it works`,href:`/atomic/auth/how-it-works`,children:(0,n.jsx)(t.p,{children:`The cookie, the CSRF token, and why an active session never expires under the user. Read this before the
per-mode pages.`})}),(0,n.jsx)(r,{title:`Session lifecycle`,href:`/atomic/auth/session`,children:(0,n.jsx)(t.p,{children:`Knowing whether you are signed in, signing out, and the events that report both.`})}),(0,n.jsx)(r,{title:`Handling a 401`,href:`/atomic/auth/handling-401`,children:(0,n.jsx)(t.p,{children:`Recovering an expired session — and the deadlock the naive version produces.`})}),(0,n.jsx)(r,{title:`Auto-detection`,href:`/atomic/auth/auto-detect`,children:(0,n.jsx)(t.p,{children:`What happens when you leave the mode alone, and how it resolves.`})})]}),`
`,(0,n.jsx)(t.h3,{id:`per-mode`,children:`Per mode`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`Username and password`,href:`/atomic/auth/credentials`}),(0,n.jsx)(r,{title:`Windows and proxy SSO`,href:`/atomic/auth/sso`}),(0,n.jsx)(r,{title:`OAuth and SAML`,href:`/atomic/auth/oauth-saml`}),(0,n.jsx)(r,{title:`Bearer token`,href:`/atomic/auth/bearer`})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};