import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Auto-detection`,description:`What happens when you leave the mode unset — the precedence rules, the ambient probe, and how an ambiguous session is resolved.`,icon:`Radar`},i=`

\`unknown\` is the default, and it is not a placeholder: it is a request to work the mode out. Two mechanisms do
that, at two different moments, and confusing them makes the behaviour look erratic.

| Mechanism         | When                 | How                                                        |
| ----------------- | -------------------- | ---------------------------------------------------------- |
| **Detection**     | \`initializeConfig()\` | Pure, no I/O: config plus the server's pre-login response  |
| **Ambient probe** | \`login()\`            | A real request, to see whether the transport authenticates |

## Detection: the precedence [#detection-the-precedence]

\`detectAuthMode(config, preLogin)\` decides, in this order:

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 578.4435 1236.731&#x22; width=&#x22;578.4435&#x22; height=&#x22;1236.731&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;a&#x22; data-to=&#x22;win&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;134.60208333333333,148.79083333333335 134.60208333333333,604.8980000000001 75.2875,604.8980000000001 75.2875,685.1980000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;a&#x22; data-to=&#x22;b&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;190.91841666666664,148.79083333333335 190.91841666666664,212.949 250.23299999999998,212.949 250.23299999999998,293.249&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;b&#x22; data-to=&#x22;bearer&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;223.68033333333332,426.01233333333334 223.68033333333332,706.6980000000001 168.68824999999998,706.6980000000001 168.68824999999998,786.998&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;b&#x22; data-to=&#x22;c&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;276.78566666666666,426.01233333333334 276.78566666666666,488.565 331.77774999999997,488.565 331.77774999999997,568.865&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;c&#x22; data-to=&#x22;oauth&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;300.6555833333333,724.4758333333334 300.6555833333333,791.5980000000001 252.45599999999996,791.5980000000001 252.45599999999996,871.898&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;c&#x22; data-to=&#x22;d&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;362.8999166666666,724.4758333333334 362.8999166666666,791.5980000000001 411.09950000000003,791.5980000000001 411.09950000000003,871.898&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;d&#x22; data-to=&#x22;saml&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;379.9773333333334,1027.5088333333333 379.9773333333334,1094.631 343.52049999999997,1094.631 343.52049999999997,1174.931&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;d&#x22; data-to=&#x22;unknown&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;442.2216666666667,1027.5088333333333 442.2216666666667,1094.631 478.6785,1094.631 478.6785,1174.931&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;a&#x22; data-to=&#x22;win&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;57.287499999999994&#x22; y=&#x22;611.8980000000001&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;75.0225&#x22; y=&#x22;627.0480000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;a&#x22; data-to=&#x22;b&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;235.233&#x22; y=&#x22;219.949&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;249.998&#x22; y=&#x22;235.09900000000002&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;b&#x22; data-to=&#x22;bearer&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;150.68824999999998&#x22; y=&#x22;713.6980000000001&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;168.42325&#x22; y=&#x22;728.8480000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;b&#x22; data-to=&#x22;c&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;316.77774999999997&#x22; y=&#x22;495.565&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;331.54274999999996&#x22; y=&#x22;510.715&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;c&#x22; data-to=&#x22;oauth&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;234.45599999999996&#x22; y=&#x22;798.5980000000001&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;252.19099999999997&#x22; y=&#x22;813.748&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;c&#x22; data-to=&#x22;d&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;396.09950000000003&#x22; y=&#x22;798.5980000000001&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;410.8645&#x22; y=&#x22;813.748&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;d&#x22; data-to=&#x22;saml&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;325.52049999999997&#x22; y=&#x22;1101.631&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;343.2555&#x22; y=&#x22;1116.7810000000002&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;d&#x22; data-to=&#x22;unknown&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;463.6785&#x22; y=&#x22;1101.631&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;478.4435&#x22; y=&#x22;1116.7810000000002&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;a&#x22; data-label=&#x22;authMode set and
not unknown?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;162.76024999999998,8 247.23475,92.4745 162.76024999999998,176.949 78.28574999999998,92.4745&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;162.76024999999998&#x22; y=&#x22;92.4745&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;162.76024999999998&#x22; dy=&#x22;-3.9000000000000012&#x22;>authMode set and</tspan><tspan x=&#x22;162.76024999999998&#x22; dy=&#x22;16.900000000000002&#x22;>not unknown?</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;win&#x22; data-label=&#x22;that mode wins —
always&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;685.1980000000001&#x22; width=&#x22;134.575&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;75.2875&#x22; y=&#x22;712.0980000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;75.2875&#x22; dy=&#x22;-3.9000000000000012&#x22;>that mode wins —</tspan><tspan x=&#x22;75.2875&#x22; dy=&#x22;16.900000000000002&#x22;>always</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;b&#x22; data-label=&#x22;a bearer token?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;250.23299999999998,293.249 329.89099999999996,372.90700000000004 250.23299999999998,452.56500000000005 170.575,372.90700000000004&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;250.23299999999998&#x22; y=&#x22;372.90700000000004&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>a bearer token?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;bearer&#x22; data-label=&#x22;bearer&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;126.96524999999997&#x22; y=&#x22;786.998&#x22; width=&#x22;83.446&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;168.68824999999998&#x22; y=&#x22;805.4480000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>bearer</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;c&#x22; data-label=&#x22;an OAuth provider?
&lt;i&gt;config, then pre-login&lt;/i&gt;&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;331.77774999999997,568.865 425.14425,662.2315 331.77774999999997,755.598 238.41124999999994,662.2315&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;331.77774999999997&#x22; y=&#x22;662.2315&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;331.77774999999997&#x22; dy=&#x22;-3.9000000000000012&#x22;>an OAuth provider?</tspan><tspan x=&#x22;331.77774999999997&#x22; dy=&#x22;16.900000000000002&#x22;><tspan font-style=&#x22;italic&#x22;>config, then pre-login</tspan></tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;oauth&#x22; data-label=&#x22;oauth&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;215.17899999999997&#x22; y=&#x22;871.898&#x22; width=&#x22;74.554&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;252.45599999999996&#x22; y=&#x22;890.3480000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>oauth</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;d&#x22; data-label=&#x22;a SAML provider?
&lt;i&gt;config, then pre-login&lt;/i&gt;&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;411.09950000000003,871.898 504.46600000000007,965.2645 411.09950000000003,1058.631 317.733,965.2645&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;411.09950000000003&#x22; y=&#x22;965.2645&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;411.09950000000003&#x22; dy=&#x22;-3.9000000000000012&#x22;>a SAML provider?</tspan><tspan x=&#x22;411.09950000000003&#x22; dy=&#x22;16.900000000000002&#x22;><tspan font-style=&#x22;italic&#x22;>config, then pre-login</tspan></tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;saml&#x22; data-label=&#x22;saml&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;309.2075&#x22; y=&#x22;1174.931&#x22; width=&#x22;68.626&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;343.52049999999997&#x22; y=&#x22;1193.381&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>saml</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;unknown&#x22; data-label=&#x22;unknown —
resolved at login()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;405.83349999999996&#x22; y=&#x22;1174.931&#x22; width=&#x22;145.69&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;478.6785&#x22; y=&#x22;1201.8310000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;478.6785&#x22; dy=&#x22;-3.9000000000000012&#x22;>unknown —</tspan><tspan x=&#x22;478.6785&#x22; dy=&#x22;16.900000000000002&#x22;>resolved at login()</tspan></text>
</g>
</svg>"
  chart="flowchart TB
  a{&#x22;authMode set and<br/>not unknown?&#x22;} -->|&#x22;yes&#x22;| win[&#x22;that mode wins —<br/>always&#x22;]
  a -->|&#x22;no&#x22;| b{&#x22;a bearer token?&#x22;}
  b -->|&#x22;yes&#x22;| bearer[&#x22;bearer&#x22;]
  b -->|&#x22;no&#x22;| c{&#x22;an OAuth provider?<br/><i>config, then pre-login</i>&#x22;}
  c -->|&#x22;yes&#x22;| oauth[&#x22;oauth&#x22;]
  c -->|&#x22;no&#x22;| d{&#x22;a SAML provider?<br/><i>config, then pre-login</i>&#x22;}
  d -->|&#x22;yes&#x22;| saml[&#x22;saml&#x22;]
  d -->|&#x22;no&#x22;| unknown[&#x22;unknown —<br/>resolved at login()&#x22;]"
/>

Two things follow. **Declaring a mode is absolute**: an explicit \`sso\`, \`bearer\`, \`oauth\` or \`saml\` is never
overridden by what the server announces. And **OAuth wins over SAML** when both are configured.

<Callout title="This is a fixed regression, worth knowing if you are on 2.2 or earlier">
  \`detectAuthMode\` used to recognise \`credentials\` only. Any other explicit mode was discarded and replaced by
  \`unknown\` unless the matching legacy key happened to be set too — so an application that had declared exactly
  how it authenticates got a username and password prompt.
</Callout>

## The probe: resolving \`unknown\` at sign-in [#the-probe-resolving-unknown-at-sign-in]

With the mode still \`unknown\`, \`login()\` runs the ambient handshake — a request to a protected endpoint that
lets the server challenge it:

* **It succeeds** → the mode becomes \`sso\`, and the session is recorded.
* **It fails** → the mode becomes \`credentials\`, and a form is what your interface should render.

That fallback is announced in the logs rather than done silently, because the reason is almost always a
configuration the client never received: no token for a token-authenticated server, or a provider that neither
the configuration nor the pre-login response declared.

<CodeSample id="auto-detect-flow" title="Let it resolve, then render accordingly">
  <Lang value="js">
    \`\`\`ts title="src/main.ts"
    import { createAtomicClient, isExternalAuthMode } from "@sinequa/atomic";

    // No authMode: the default is unknown, which means "work it out".
    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    // Reads the pre-login response and applies the precedence above.
    await client.initializeConfig();
    console.log("detected:", client.config.authMode?.kind);

    const signedIn = await client.auth.login();

    if (signedIn) {
      start();
    } else if (isExternalAuthMode(client.config.authMode)) {
      // oauth and saml navigate away, so reaching here means the redirect did not
      // happen or came back empty — not a case for a password form.
      showError("Sign-in did not complete.");
    } else {
      // Resolved to credentials: the form owns the sign-in from here.
      showForm();
    }

    function start() {}
    function showForm() {}
    function showError(message: string) {
      console.error(message);
    }
    \`\`\`
  </Lang>

  <Lang value="angular">
    \`\`\`ts title="src/app/auth-gate.component.ts"
    import { ChangeDetectionStrategy, Component, computed, inject } from "@angular/core";
    import { isExternalAuthMode } from "@sinequa/atomic";
    import { SINEQUA } from "./sinequa";

    /**
     * Renders from the mode the initializer resolved. \`config\` is a live view, so by
     * the time this component exists the value reflects detection.
     */
    @Component({
      selector: "app-auth-gate",
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: \`
        @if (signedIn()) {
          <router-outlet />
        } @else if (external()) {
          <p>Signing you in…</p>
        } @else {
          <app-sign-in />
        }
      \`,
    })
    export class AuthGateComponent {
      private readonly client = inject(SINEQUA);

      readonly signedIn = computed(() => this.client.auth.isAuthenticated());

      /** True for sso, oauth, saml and bearer — every mode with no form to show. */
      readonly external = computed(() => isExternalAuthMode(this.client.config.authMode));
    }
    \`\`\`
  </Lang>

  <Lang value="react">
    \`\`\`tsx title="src/AuthGate.tsx"
    import { isExternalAuthMode } from "@sinequa/atomic";
    import type { ReactNode } from "react";
    import { sinequa } from "./sinequa";
    import { SignIn } from "./SignIn";

    /**
     * Renders from the mode resolved during start-up. \`config\` is a live view, so this
     * reads the detected value rather than the one passed at creation.
     */
    export function AuthGate({ children }: { children: ReactNode }) {
      if (sinequa.auth.isAuthenticated()) return <>{children}</>;

      // True for sso, oauth, saml and bearer — every mode with no form to show.
      if (isExternalAuthMode(sinequa.config.authMode)) return <p>Signing you in…</p>;

      return <SignIn onSignedIn={() => window.location.reload()} />;
    }
    \`\`\`
  </Lang>
</CodeSample>

## When a session already exists under \`unknown\` [#when-a-session-already-exists-under-unknown]

A subtler case: \`login()\` finds a valid session, but nothing on the wire says whether it came from a form or
from the host. It is resolved like this, in order:

1. **A configured transport** — an SPFx \`AadHttpClient\`, any injected \`httpAdapter\` — settles it as \`sso\`. Such
   a transport authenticates every request itself, so the session cannot have come from a form. This is a fact
   about the current page.
2. Otherwise, a &#x2A;*marker in \`localStorage\`** written by the last credentials sign-in settles it as
   \`credentials\`.
3. Otherwise, \`sso\`.

A real session found by the ambient probe also takes precedence over the marker: if the handshake succeeds, the
mode is \`sso\` even when the marker says otherwise.

<Callout type="warn" title="The marker is shared per origin">
  \`localStorage\` is per origin, not per application. Serving an SPFx build from the same host as a
  credentials-based application — an \`ng serve\` on \`localhost\`, typically — used to make it label the
  host-authenticated session \`credentials\`, and then offer a login form for an application its host had already
  authenticated.

  Rule 1 exists for that reason. An adapter that does **not** authenticate (one added for logging or retries)
  should declare \`authMode\` explicitly rather than rely on this resolution.
</Callout>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="isExternalAuthMode(unknown) is false, on purpose">
    \`unknown\` is not treated as formless. It is resolved to one of the real modes before any screen renders, and
    treating an unresolved mode as external would risk a loader with no way out.

    So check it *after* \`login()\`, not before.
  </Accordion>

  <Accordion title="Skipping initializeConfig() and wondering why detection did nothing">
    Detection happens there. Without it the mode stays \`unknown\` until \`login()\`, which then probes and — on a
    provider-based deployment where no provider was configured client-side — falls back to a credentials form for an
    application that has no passwords.

    \`initializeConfig()\` is also what derives \`app\` and \`backendUrl\` from the page URL.
  </Accordion>

  <Accordion title="A credentials form on a deployment that uses a provider">
    Detection found no provider: not in your configuration, and not in the pre-login response. Either the server
    does not announce it — then declare \`AuthMode.oauth(provider)\` — or \`initializeConfig()\` was never called.

    The log line explaining the fallback is emitted at \`info\`; raise the log level to see it.
  </Accordion>

  <Accordion title="Declaring credentials to make things predictable">
    It works, and it costs you the pre-login request — but it also means a deployment switching to SSO will keep
    showing your form. Declare a mode when you know it for certain; otherwise let detection do its job.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Windows and proxy SSO" href="/atomic/auth/sso">
    What the ambient probe actually does.
  </Card>

  <Card title="OAuth and SAML" href="/atomic/auth/oauth-saml">
    When detection resolves to a provider redirect.
  </Card>

  <Card title="Session lifecycle" href="/atomic/auth/session">
    Knowing where you stand once the mode is settled.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`unknown` is the default, and it is not a placeholder: it is a request to work the mode out. Two mechanisms do\nthat, at two different moments, and confusing them makes the behaviour look erratic."},{heading:void 0,content:`Mechanism`},{heading:void 0,content:`When`},{heading:void 0,content:`How`},{heading:void 0,content:`**Detection**`},{heading:void 0,content:"`initializeConfig()`"},{heading:void 0,content:`Pure, no I/O: config plus the server's pre-login response`},{heading:void 0,content:`**Ambient probe**`},{heading:void 0,content:"`login()`"},{heading:void 0,content:`A real request, to see whether the transport authenticates`},{heading:`detection-the-precedence`,content:"`detectAuthMode(config, preLogin)` decides, in this order:"},{heading:`detection-the-precedence`,content:"Two things follow. **Declaring a mode is absolute**: an explicit `sso`, `bearer`, `oauth` or `saml` is never\noverridden by what the server announces. And **OAuth wins over SAML** when both are configured."},{heading:`detection-the-precedence`,content:"`detectAuthMode` used to recognise `credentials` only. Any other explicit mode was discarded and replaced by\n`unknown` unless the matching legacy key happened to be set too — so an application that had declared exactly\nhow it authenticates got a username and password prompt."},{heading:`the-probe-resolving-unknown-at-sign-in`,content:"With the mode still `unknown`, `login()` runs the ambient handshake — a request to a protected endpoint that\nlets the server challenge it:"},{heading:`the-probe-resolving-unknown-at-sign-in`,content:"**It succeeds** → the mode becomes `sso`, and the session is recorded."},{heading:`the-probe-resolving-unknown-at-sign-in`,content:"**It fails** → the mode becomes `credentials`, and a form is what your interface should render."},{heading:`the-probe-resolving-unknown-at-sign-in`,content:`That fallback is announced in the logs rather than done silently, because the reason is almost always a
configuration the client never received: no token for a token-authenticated server, or a provider that neither
the configuration nor the pre-login response declared.`},{heading:`when-a-session-already-exists-under-unknown`,content:"A subtler case: `login()` finds a valid session, but nothing on the wire says whether it came from a form or\nfrom the host. It is resolved like this, in order:"},{heading:`when-a-session-already-exists-under-unknown`,content:"**A configured transport** — an SPFx `AadHttpClient`, any injected `httpAdapter` — settles it as `sso`. Such\na transport authenticates every request itself, so the session cannot have come from a form. This is a fact\nabout the current page."},{heading:`when-a-session-already-exists-under-unknown`,content:"Otherwise, a &#x2A;*marker in `localStorage`** written by the last credentials sign-in settles it as\n`credentials`."},{heading:`when-a-session-already-exists-under-unknown`,content:"Otherwise, `sso`."},{heading:`when-a-session-already-exists-under-unknown`,content:"A real session found by the ambient probe also takes precedence over the marker: if the handshake succeeds, the\nmode is `sso` even when the marker says otherwise."},{heading:`when-a-session-already-exists-under-unknown`,content:"`localStorage` is per origin, not per application. Serving an SPFx build from the same host as a\ncredentials-based application — an `ng serve` on `localhost`, typically — used to make it label the\nhost-authenticated session `credentials`, and then offer a login form for an application its host had already\nauthenticated."},{heading:`when-a-session-already-exists-under-unknown`,content:"Rule 1 exists for that reason. An adapter that does **not** authenticate (one added for logging or retries)\nshould declare `authMode` explicitly rather than rely on this resolution."},{heading:`pitfalls`,content:"`unknown` is not treated as formless. It is resolved to one of the real modes before any screen renders, and\ntreating an unresolved mode as external would risk a loader with no way out."},{heading:`pitfalls`,content:"So check it *after* `login()`, not before."},{heading:`pitfalls`,content:"Detection happens there. Without it the mode stays `unknown` until `login()`, which then probes and — on a\nprovider-based deployment where no provider was configured client-side — falls back to a credentials form for an\napplication that has no passwords."},{heading:`pitfalls`,content:"`initializeConfig()` is also what derives `app` and `backendUrl` from the page URL."},{heading:`pitfalls`,content:"Detection found no provider: not in your configuration, and not in the pre-login response. Either the server\ndoes not announce it — then declare `AuthMode.oauth(provider)` — or `initializeConfig()` was never called."},{heading:`pitfalls`,content:"The log line explaining the fallback is emitted at `info`; raise the log level to see it."},{heading:`pitfalls`,content:`It works, and it costs you the pre-login request — but it also means a deployment switching to SSO will keep
showing your form. Declare a mode when you know it for certain; otherwise let detection do its job.`},{heading:`whats-next`,content:`What the ambient probe actually does.`},{heading:`whats-next`,content:`When detection resolves to a provider redirect.`},{heading:`whats-next`,content:`Knowing where you stand once the mode is settled.`}],headings:[{id:`detection-the-precedence`,content:`Detection: the precedence`},{id:`the-probe-resolving-unknown-at-sign-in`,content:"The probe: resolving `unknown` at sign-in"},{id:`when-a-session-already-exists-under-unknown`,content:"When a session already exists under `unknown`"},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#detection-the-precedence`,title:(0,n.jsx)(n.Fragment,{children:`Detection: the precedence`})},{depth:2,url:`#the-probe-resolving-unknown-at-sign-in`,title:(0,n.jsxs)(n.Fragment,{children:[`The probe: resolving `,(0,n.jsx)(`code`,{children:`unknown`}),` at sign-in`]})},{depth:2,url:`#when-a-session-already-exists-under-unknown`,title:(0,n.jsxs)(n.Fragment,{children:[`When a session already exists under `,(0,n.jsx)(`code`,{children:`unknown`})]})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,em:`em`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`unknown`}),` is the default, and it is not a placeholder: it is a request to work the mode out. Two mechanisms do
that, at two different moments, and confusing them makes the behaviour look erratic.`]}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Mechanism`}),(0,n.jsx)(t.th,{children:`When`}),(0,n.jsx)(t.th,{children:`How`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.strong,{children:`Detection`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`initializeConfig()`})}),(0,n.jsx)(t.td,{children:`Pure, no I/O: config plus the server's pre-login response`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.strong,{children:`Ambient probe`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`login()`})}),(0,n.jsx)(t.td,{children:`A real request, to see whether the transport authenticates`})]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`detection-the-precedence`,children:`Detection: the precedence`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`detectAuthMode(config, preLogin)`}),` decides, in this order:`]}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 578.4435 1236.731" width="578.4435" height="1236.731" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="a" data-to="win" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="134.60208333333333,148.79083333333335 134.60208333333333,604.8980000000001 75.2875,604.8980000000001 75.2875,685.1980000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="a" data-to="b" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="190.91841666666664,148.79083333333335 190.91841666666664,212.949 250.23299999999998,212.949 250.23299999999998,293.249" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="b" data-to="bearer" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="223.68033333333332,426.01233333333334 223.68033333333332,706.6980000000001 168.68824999999998,706.6980000000001 168.68824999999998,786.998" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="b" data-to="c" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="276.78566666666666,426.01233333333334 276.78566666666666,488.565 331.77774999999997,488.565 331.77774999999997,568.865" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="c" data-to="oauth" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="300.6555833333333,724.4758333333334 300.6555833333333,791.5980000000001 252.45599999999996,791.5980000000001 252.45599999999996,871.898" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="c" data-to="d" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="362.8999166666666,724.4758333333334 362.8999166666666,791.5980000000001 411.09950000000003,791.5980000000001 411.09950000000003,871.898" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="d" data-to="saml" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="379.9773333333334,1027.5088333333333 379.9773333333334,1094.631 343.52049999999997,1094.631 343.52049999999997,1174.931" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="d" data-to="unknown" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="442.2216666666667,1027.5088333333333 442.2216666666667,1094.631 478.6785,1094.631 478.6785,1174.931" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="a" data-to="win" data-label="yes">
  <rect x="57.287499999999994" y="611.8980000000001" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="75.0225" y="627.0480000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="a" data-to="b" data-label="no">
  <rect x="235.233" y="219.949" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="249.998" y="235.09900000000002" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="b" data-to="bearer" data-label="yes">
  <rect x="150.68824999999998" y="713.6980000000001" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="168.42325" y="728.8480000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="b" data-to="c" data-label="no">
  <rect x="316.77774999999997" y="495.565" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="331.54274999999996" y="510.715" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="c" data-to="oauth" data-label="yes">
  <rect x="234.45599999999996" y="798.5980000000001" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="252.19099999999997" y="813.748" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="c" data-to="d" data-label="no">
  <rect x="396.09950000000003" y="798.5980000000001" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="410.8645" y="813.748" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="d" data-to="saml" data-label="yes">
  <rect x="325.52049999999997" y="1101.631" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="343.2555" y="1116.7810000000002" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="d" data-to="unknown" data-label="no">
  <rect x="463.6785" y="1101.631" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="478.4435" y="1116.7810000000002" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="node" data-id="a" data-label="authMode set and
not unknown?" data-shape="diamond">
  <polygon points="162.76024999999998,8 247.23475,92.4745 162.76024999999998,176.949 78.28574999999998,92.4745" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="162.76024999999998" y="92.4745" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="162.76024999999998" dy="-3.9000000000000012">authMode set and</tspan><tspan x="162.76024999999998" dy="16.900000000000002">not unknown?</tspan></text>
</g>
<g class="node" data-id="win" data-label="that mode wins —
always" data-shape="rectangle">
  <rect x="8" y="685.1980000000001" width="134.575" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="75.2875" y="712.0980000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="75.2875" dy="-3.9000000000000012">that mode wins —</tspan><tspan x="75.2875" dy="16.900000000000002">always</tspan></text>
</g>
<g class="node" data-id="b" data-label="a bearer token?" data-shape="diamond">
  <polygon points="250.23299999999998,293.249 329.89099999999996,372.90700000000004 250.23299999999998,452.56500000000005 170.575,372.90700000000004" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="250.23299999999998" y="372.90700000000004" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">a bearer token?</text>
</g>
<g class="node" data-id="bearer" data-label="bearer" data-shape="rectangle">
  <rect x="126.96524999999997" y="786.998" width="83.446" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="168.68824999999998" y="805.4480000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">bearer</text>
</g>
<g class="node" data-id="c" data-label="an OAuth provider?
&lt;i&gt;config, then pre-login&lt;/i&gt;" data-shape="diamond">
  <polygon points="331.77774999999997,568.865 425.14425,662.2315 331.77774999999997,755.598 238.41124999999994,662.2315" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="331.77774999999997" y="662.2315" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="331.77774999999997" dy="-3.9000000000000012">an OAuth provider?</tspan><tspan x="331.77774999999997" dy="16.900000000000002"><tspan font-style="italic">config, then pre-login</tspan></tspan></text>
</g>
<g class="node" data-id="oauth" data-label="oauth" data-shape="rectangle">
  <rect x="215.17899999999997" y="871.898" width="74.554" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="252.45599999999996" y="890.3480000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">oauth</text>
</g>
<g class="node" data-id="d" data-label="a SAML provider?
&lt;i&gt;config, then pre-login&lt;/i&gt;" data-shape="diamond">
  <polygon points="411.09950000000003,871.898 504.46600000000007,965.2645 411.09950000000003,1058.631 317.733,965.2645" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="411.09950000000003" y="965.2645" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="411.09950000000003" dy="-3.9000000000000012">a SAML provider?</tspan><tspan x="411.09950000000003" dy="16.900000000000002"><tspan font-style="italic">config, then pre-login</tspan></tspan></text>
</g>
<g class="node" data-id="saml" data-label="saml" data-shape="rectangle">
  <rect x="309.2075" y="1174.931" width="68.626" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="343.52049999999997" y="1193.381" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">saml</text>
</g>
<g class="node" data-id="unknown" data-label="unknown —
resolved at login()" data-shape="rectangle">
  <rect x="405.83349999999996" y="1174.931" width="145.69" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="478.6785" y="1201.8310000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="478.6785" dy="-3.9000000000000012">unknown —</tspan><tspan x="478.6785" dy="16.900000000000002">resolved at login()</tspan></text>
</g>
</svg>`,chart:`flowchart TB
  a{"authMode set and<br/>not unknown?"} -->|"yes"| win["that mode wins —<br/>always"]
  a -->|"no"| b{"a bearer token?"}
  b -->|"yes"| bearer["bearer"]
  b -->|"no"| c{"an OAuth provider?<br/><i>config, then pre-login</i>"}
  c -->|"yes"| oauth["oauth"]
  c -->|"no"| d{"a SAML provider?<br/><i>config, then pre-login</i>"}
  d -->|"yes"| saml["saml"]
  d -->|"no"| unknown["unknown —<br/>resolved at login()"]`}),`
`,(0,n.jsxs)(t.p,{children:[`Two things follow. `,(0,n.jsx)(t.strong,{children:`Declaring a mode is absolute`}),`: an explicit `,(0,n.jsx)(t.code,{children:`sso`}),`, `,(0,n.jsx)(t.code,{children:`bearer`}),`, `,(0,n.jsx)(t.code,{children:`oauth`}),` or `,(0,n.jsx)(t.code,{children:`saml`}),` is never
overridden by what the server announces. And `,(0,n.jsx)(t.strong,{children:`OAuth wins over SAML`}),` when both are configured.`]}),`
`,(0,n.jsx)(a,{title:`This is a fixed regression, worth knowing if you are on 2.2 or earlier`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`detectAuthMode`}),` used to recognise `,(0,n.jsx)(t.code,{children:`credentials`}),` only. Any other explicit mode was discarded and replaced by
`,(0,n.jsx)(t.code,{children:`unknown`}),` unless the matching legacy key happened to be set too — so an application that had declared exactly
how it authenticates got a username and password prompt.`]})}),`
`,(0,n.jsxs)(t.h2,{id:`the-probe-resolving-unknown-at-sign-in`,children:[`The probe: resolving `,(0,n.jsx)(t.code,{children:`unknown`}),` at sign-in`]}),`
`,(0,n.jsxs)(t.p,{children:[`With the mode still `,(0,n.jsx)(t.code,{children:`unknown`}),`, `,(0,n.jsx)(t.code,{children:`login()`}),` runs the ambient handshake — a request to a protected endpoint that
lets the server challenge it:`]}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`It succeeds`}),` → the mode becomes `,(0,n.jsx)(t.code,{children:`sso`}),`, and the session is recorded.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`It fails`}),` → the mode becomes `,(0,n.jsx)(t.code,{children:`credentials`}),`, and a form is what your interface should render.`]}),`
`]}),`
`,(0,n.jsx)(t.p,{children:`That fallback is announced in the logs rather than done silently, because the reason is almost always a
configuration the client never received: no token for a token-authenticated server, or a provider that neither
the configuration nor the pre-login response declared.`}),`
`,(0,n.jsxs)(c,{id:`auto-detect-flow`,title:`Let it resolve, then render accordingly`,children:[(0,n.jsx)(u,{value:`js`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/main.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { createAtomicClient, isExternalAuthMode } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// No authMode: the default is unknown, which means "work it out".`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` client`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` createAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  app: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"<your-app>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  backendUrl: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"https://<your-sinequa-server>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// Reads the pre-login response and applies the precedence above.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`initializeConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"detected:"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, client.config.authMode?.kind);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` signedIn`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`login`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (signedIn) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  start`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`} `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`else`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`isExternalAuthMode`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(client.config.authMode)) {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // oauth and saml navigate away, so reaching here means the redirect did not`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // happen or came back empty — not a case for a password form.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  showError`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Sign-in did not complete."`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`} `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`else`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // Resolved to credentials: the form owns the sign-in from here.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  showForm`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`function`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` start`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {}`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`function`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` showForm`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {}`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`function`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` showError`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`message`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`error`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(message);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})}),(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/app/auth-gate.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ChangeDetectionStrategy, Component, computed, inject } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { isExternalAuthMode } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SINEQUA } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "./sinequa"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`/**`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:" * Renders from the mode the initializer resolved. `config` is a live view, so by"})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` * the time this component exists the value reflects detection.`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` */`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"app-auth-gate"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  changeDetection: ChangeDetectionStrategy.OnPush,`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    @if (signedIn()) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <router-outlet />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    } @else if (external()) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <p>Signing you in…</p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    } @else {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <app-sign-in />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    }`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` AuthGateComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` client`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`SINEQUA`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` signedIn`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` computed`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.client.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`isAuthenticated`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`());`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  /** True for sso, oauth, saml and bearer — every mode with no form to show. */`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` external`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` computed`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` isExternalAuthMode`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.client.config.authMode));`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})}),(0,n.jsx)(u,{value:`react`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/AuthGate.tsx`,icon:`<svg viewBox="0 0 24 24"><path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { isExternalAuthMode } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ReactNode } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "react"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { sinequa } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "./sinequa"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SignIn } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "./SignIn"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`/**`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:" * Renders from the mode resolved during start-up. `config` is a live view, so this"})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` * reads the detected value rather than the one passed at creation.`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` */`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` function`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` AuthGate`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`children`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`children`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ReactNode`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (sinequa.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`isAuthenticated`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` <>{children}</>;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // True for sso, oauth, saml and bearer — every mode with no form to show.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`isExternalAuthMode`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(sinequa.config.authMode)) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`p`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>Signing you in…</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`p`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`SignIn`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` onSignedIn`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` window.location.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`reload`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()} />;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})]}),`
`,(0,n.jsxs)(t.h2,{id:`when-a-session-already-exists-under-unknown`,children:[`When a session already exists under `,(0,n.jsx)(t.code,{children:`unknown`})]}),`
`,(0,n.jsxs)(t.p,{children:[`A subtler case: `,(0,n.jsx)(t.code,{children:`login()`}),` finds a valid session, but nothing on the wire says whether it came from a form or
from the host. It is resolved like this, in order:`]}),`
`,(0,n.jsxs)(t.ol,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`A configured transport`}),` — an SPFx `,(0,n.jsx)(t.code,{children:`AadHttpClient`}),`, any injected `,(0,n.jsx)(t.code,{children:`httpAdapter`}),` — settles it as `,(0,n.jsx)(t.code,{children:`sso`}),`. Such
a transport authenticates every request itself, so the session cannot have come from a form. This is a fact
about the current page.`]}),`
`,(0,n.jsxs)(t.li,{children:[`Otherwise, a `,(0,n.jsxs)(t.strong,{children:[`marker in `,(0,n.jsx)(t.code,{children:`localStorage`})]}),` written by the last credentials sign-in settles it as
`,(0,n.jsx)(t.code,{children:`credentials`}),`.`]}),`
`,(0,n.jsxs)(t.li,{children:[`Otherwise, `,(0,n.jsx)(t.code,{children:`sso`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(t.p,{children:[`A real session found by the ambient probe also takes precedence over the marker: if the handshake succeeds, the
mode is `,(0,n.jsx)(t.code,{children:`sso`}),` even when the marker says otherwise.`]}),`
`,(0,n.jsxs)(a,{type:`warn`,title:`The marker is shared per origin`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`localStorage`}),` is per origin, not per application. Serving an SPFx build from the same host as a
credentials-based application — an `,(0,n.jsx)(t.code,{children:`ng serve`}),` on `,(0,n.jsx)(t.code,{children:`localhost`}),`, typically — used to make it label the
host-authenticated session `,(0,n.jsx)(t.code,{children:`credentials`}),`, and then offer a login form for an application its host had already
authenticated.`]}),(0,n.jsxs)(t.p,{children:[`Rule 1 exists for that reason. An adapter that does `,(0,n.jsx)(t.strong,{children:`not`}),` authenticate (one added for logging or retries)
should declare `,(0,n.jsx)(t.code,{children:`authMode`}),` explicitly rather than rely on this resolution.`]})]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`isExternalAuthMode(unknown) is false, on purpose`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`unknown`}),` is not treated as formless. It is resolved to one of the real modes before any screen renders, and
treating an unresolved mode as external would risk a loader with no way out.`]}),(0,n.jsxs)(t.p,{children:[`So check it `,(0,n.jsx)(t.em,{children:`after`}),` `,(0,n.jsx)(t.code,{children:`login()`}),`, not before.`]})]}),(0,n.jsxs)(r,{title:`Skipping initializeConfig() and wondering why detection did nothing`,children:[(0,n.jsxs)(t.p,{children:[`Detection happens there. Without it the mode stays `,(0,n.jsx)(t.code,{children:`unknown`}),` until `,(0,n.jsx)(t.code,{children:`login()`}),`, which then probes and — on a
provider-based deployment where no provider was configured client-side — falls back to a credentials form for an
application that has no passwords.`]}),(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`initializeConfig()`}),` is also what derives `,(0,n.jsx)(t.code,{children:`app`}),` and `,(0,n.jsx)(t.code,{children:`backendUrl`}),` from the page URL.`]})]}),(0,n.jsxs)(r,{title:`A credentials form on a deployment that uses a provider`,children:[(0,n.jsxs)(t.p,{children:[`Detection found no provider: not in your configuration, and not in the pre-login response. Either the server
does not announce it — then declare `,(0,n.jsx)(t.code,{children:`AuthMode.oauth(provider)`}),` — or `,(0,n.jsx)(t.code,{children:`initializeConfig()`}),` was never called.`]}),(0,n.jsxs)(t.p,{children:[`The log line explaining the fallback is emitted at `,(0,n.jsx)(t.code,{children:`info`}),`; raise the log level to see it.`]})]}),(0,n.jsx)(r,{title:`Declaring credentials to make things predictable`,children:(0,n.jsx)(t.p,{children:`It works, and it costs you the pre-login request — but it also means a deployment switching to SSO will keep
showing your form. Declare a mode when you know it for certain; otherwise let detection do its job.`})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Windows and proxy SSO`,href:`/atomic/auth/sso`,children:(0,n.jsx)(t.p,{children:`What the ambient probe actually does.`})}),(0,n.jsx)(o,{title:`OAuth and SAML`,href:`/atomic/auth/oauth-saml`,children:(0,n.jsx)(t.p,{children:`When detection resolves to a provider redirect.`})}),(0,n.jsx)(o,{title:`Session lifecycle`,href:`/atomic/auth/session`,children:(0,n.jsx)(t.p,{children:`Knowing where you stand once the mode is settled.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};