import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Handling a 401`,description:`Recovering an expired session with one hook, the requests that must never use it, and the deadlock the naive version produces.`,icon:`RefreshCcw`},i=`

A session that expires while the user was idle surfaces as a \`401\` on their next action. Without a hook that
\`401\` simply reaches the caller — the historical behaviour, and a perfectly valid choice. With one, the request
is repaired and replayed, and the user notices nothing.

This replaces the HTTP error interceptor that framework integrations used to implement.

\`\`\`ts title="the hook" partial
client.configure({
  auth: {
    ...client.config.auth,
    recoverFromUnauthorized: async ({ endpoint, error }) => {
      // Return true once the session is usable again.
      return client.auth.hasSession();
    },
  },
});
\`\`\`

## What the library does with it [#what-the-library-does-with-it]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 845.107 1237.8919999999998&#x22; width=&#x22;845.107&#x22; height=&#x22;1237.8919999999998&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;r401&#x22; data-to=&#x22;nr&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;257.42299999999994,44.900000000000006 257.4229999999999,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;nr&#x22; data-to=&#x22;throw1&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;230.87033333333326,225.66333333333336 230.87033333333326,415.39200000000005 142.34799999999996,415.39200000000005 142.34799999999996,495.6920000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;nr&#x22; data-to=&#x22;out&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;283.9756666666666,225.66333333333327 283.9756666666666,264.216 372.49799999999993,264.216 372.49799999999993,344.51599999999996&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;out&#x22; data-to=&#x22;throw2&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;349.8973333333332,457.51933333333324 349.8973333333332,585.4920000000001 247.23424999999992,585.4920000000001 247.23424999999995,665.792&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;out&#x22; data-to=&#x22;hook&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;395.0986666666666,457.5193333333333 395.0986666666666,492.12 497.76174999999995,492.12 497.76174999999995,572.42&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;hook&#x22; data-to=&#x22;throw3&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;469.2330833333333,715.0633333333333 469.2330833333333,755.592 379.6094999999999,755.592 379.6094999999999,835.8919999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;hook&#x22; data-to=&#x22;invoke&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;526.2904166666666,715.0633333333333 526.2904166666666,755.592 615.914,755.592 615.914,835.8919999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;invoke&#x22; data-to=&#x22;replay&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;true&#x22; points=&#x22;582.8638333333333,889.6919999999999 582.8638333333333,925.6919999999999 496.4649999999999,925.6919999999999 496.465,1005.9919999999998&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;invoke&#x22; data-to=&#x22;throw4&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;false or throws&#x22; points=&#x22;648.9641666666666,889.6919999999999 648.9641666666666,925.6919999999999 735.3629999999999,925.6919999999999 735.3629999999999,1005.9919999999998&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;replay&#x22; data-to=&#x22;throw5&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;401 again&#x22; points=&#x22;496.465,1059.792 496.4649999999999,1176.0919999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;nr&#x22; data-to=&#x22;throw1&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;124.34799999999997&#x22; y=&#x22;422.39200000000005&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;142.08299999999997&#x22; y=&#x22;437.54200000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;nr&#x22; data-to=&#x22;out&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;357.49799999999993&#x22; y=&#x22;271.216&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;372.2629999999999&#x22; y=&#x22;286.366&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;out&#x22; data-to=&#x22;throw2&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;229.23424999999992&#x22; y=&#x22;592.4920000000001&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;246.96924999999993&#x22; y=&#x22;607.642&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;out&#x22; data-to=&#x22;hook&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;482.76174999999995&#x22; y=&#x22;499.12&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;497.52674999999994&#x22; y=&#x22;514.27&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;hook&#x22; data-to=&#x22;throw3&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;364.6094999999999&#x22; y=&#x22;762.592&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;379.3744999999999&#x22; y=&#x22;777.742&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;hook&#x22; data-to=&#x22;invoke&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;597.914&#x22; y=&#x22;762.592&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;615.649&#x22; y=&#x22;777.742&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;invoke&#x22; data-to=&#x22;replay&#x22; data-label=&#x22;true&#x22;>
  <rect x=&#x22;477.9649999999999&#x22; y=&#x22;932.6919999999999&#x22; width=&#x22;36.658&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;496.2939999999999&#x22; y=&#x22;947.8419999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>true</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;invoke&#x22; data-to=&#x22;throw4&#x22; data-label=&#x22;false or throws&#x22;>
  <rect x=&#x22;691.8629999999999&#x22; y=&#x22;932.6919999999999&#x22; width=&#x22;86.554&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;735.14&#x22; y=&#x22;947.8419999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>false or throws</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;replay&#x22; data-to=&#x22;throw5&#x22; data-label=&#x22;401 again&#x22;>
  <rect x=&#x22;466.4649999999999&#x22; y=&#x22;1102.792&#x22; width=&#x22;59.824&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;496.3769999999999&#x22; y=&#x22;1117.942&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>401 again</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;r401&#x22; data-label=&#x22;a request answers 401&#x22; data-shape=&#x22;stadium&#x22;>
  <rect x=&#x22;171.61049999999994&#x22; y=&#x22;8&#x22; width=&#x22;171.62499999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;18.450000000000003&#x22; ry=&#x22;18.450000000000003&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;257.42299999999994&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>a request answers 401</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;nr&#x22; data-label=&#x22;noRecovery
on this request?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;257.4229999999999,92.9 337.0809999999999,172.558 257.4229999999999,252.21599999999998 177.7649999999999,172.558&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;257.4229999999999&#x22; y=&#x22;172.558&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;257.4229999999999&#x22; dy=&#x22;-3.9000000000000012&#x22;>noRecovery</tspan><tspan x=&#x22;257.4229999999999&#x22; dy=&#x22;16.900000000000002&#x22;>on this request?</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;throw1&#x22; data-label=&#x22;throw — no sessionLost:
this 401 is an answer, not a session loss&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;495.6920000000001&#x22; width=&#x22;268.6959999999999&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;142.34799999999996&#x22; y=&#x22;522.5920000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;142.34799999999996&#x22; dy=&#x22;-3.9000000000000012&#x22;>throw — no sessionLost:</tspan><tspan x=&#x22;142.34799999999996&#x22; dy=&#x22;16.900000000000002&#x22;>this 401 is an answer, not a session loss</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;out&#x22; data-label=&#x22;deliberately
signed out?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;372.49799999999993,344.51599999999996 440.29999999999995,412.318 372.49799999999993,480.12 304.6959999999999,412.318&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;372.49799999999993&#x22; y=&#x22;412.318&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;372.49799999999993&#x22; dy=&#x22;-3.9000000000000012&#x22;>deliberately</tspan><tspan x=&#x22;372.49799999999993&#x22; dy=&#x22;16.900000000000002&#x22;>signed out?</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;throw2&#x22; data-label=&#x22;throw — no sessionLost:
do not reopen a session the user closed&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;110.29274999999996&#x22; y=&#x22;665.792&#x22; width=&#x22;273.883&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;247.23424999999995&#x22; y=&#x22;692.692&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;247.23424999999995&#x22; dy=&#x22;-3.9000000000000012&#x22;>throw — no sessionLost:</tspan><tspan x=&#x22;247.23424999999995&#x22; dy=&#x22;16.900000000000002&#x22;>do not reopen a session the user closed</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;hook&#x22; data-label=&#x22;a recovery hook?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;497.76174999999995,572.42 583.3477499999999,658.006 497.76174999999995,743.592 412.17574999999994,658.006&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;497.76174999999995&#x22; y=&#x22;658.006&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>a recovery hook?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;throw3&#x22; data-label=&#x22;sessionLost (noHook),
then throw UnauthorizedError&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;270.4554999999999&#x22; y=&#x22;835.8919999999999&#x22; width=&#x22;218.308&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;379.6094999999999&#x22; y=&#x22;862.7919999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;379.6094999999999&#x22; dy=&#x22;-3.9000000000000012&#x22;>sessionLost (noHook),</tspan><tspan x=&#x22;379.6094999999999&#x22; dy=&#x22;16.900000000000002&#x22;>then throw UnauthorizedError</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;invoke&#x22; data-label=&#x22;invoke it — once per client,
shared by concurrent 401s&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;516.7635&#x22; y=&#x22;835.8919999999999&#x22; width=&#x22;198.30099999999996&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;615.914&#x22; y=&#x22;862.7919999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;615.914&#x22; dy=&#x22;-3.9000000000000012&#x22;>invoke it — once per client,</tspan><tspan x=&#x22;615.914&#x22; dy=&#x22;16.900000000000002&#x22;>shared by concurrent 401s</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;replay&#x22; data-label=&#x22;replay the request ONCE,
with the refreshed CSRF token&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;387.311&#x22; y=&#x22;1005.9919999999998&#x22; width=&#x22;218.30799999999996&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;496.465&#x22; y=&#x22;1032.8919999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;496.465&#x22; dy=&#x22;-3.9000000000000012&#x22;>replay the request ONCE,</tspan><tspan x=&#x22;496.465&#x22; dy=&#x22;16.900000000000002&#x22;>with the refreshed CSRF token</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;throw4&#x22; data-label=&#x22;sessionLost (refused),
then throw the original error&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;633.6189999999999&#x22; y=&#x22;1005.9919999999998&#x22; width=&#x22;203.488&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;735.3629999999999&#x22; y=&#x22;1032.8919999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;735.3629999999999&#x22; dy=&#x22;-3.9000000000000012&#x22;>sessionLost (refused),</tspan><tspan x=&#x22;735.3629999999999&#x22; dy=&#x22;16.900000000000002&#x22;>then throw the original error</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;throw5&#x22; data-label=&#x22;sessionLost (replayUnauthorized),
then throw&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;372.8615&#x22; y=&#x22;1176.0919999999999&#x22; width=&#x22;247.20699999999997&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;496.465&#x22; y=&#x22;1202.992&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;496.465&#x22; dy=&#x22;-3.9000000000000012&#x22;>sessionLost (replayUnauthorized),</tspan><tspan x=&#x22;496.465&#x22; dy=&#x22;16.900000000000002&#x22;>then throw</tspan></text>
</g>
</svg>"
  chart="flowchart TB
  r401([&#x22;a request answers 401&#x22;]) --> nr{&#x22;noRecovery<br/>on this request?&#x22;}
  nr -->|&#x22;yes&#x22;| throw1[&#x22;throw — no sessionLost:<br/>this 401 is an answer, not a session loss&#x22;]
  nr -->|&#x22;no&#x22;| out{&#x22;deliberately<br/>signed out?&#x22;}
  out -->|&#x22;yes&#x22;| throw2[&#x22;throw — no sessionLost:<br/>do not reopen a session the user closed&#x22;]
  out -->|&#x22;no&#x22;| hook{&#x22;a recovery hook?&#x22;}
  hook -->|&#x22;no&#x22;| throw3[&#x22;sessionLost (noHook),<br/>then throw UnauthorizedError&#x22;]
  hook -->|&#x22;yes&#x22;| invoke[&#x22;invoke it — once per client,<br/>shared by concurrent 401s&#x22;]
  invoke -->|&#x22;true&#x22;| replay[&#x22;replay the request ONCE,<br/>with the refreshed CSRF token&#x22;]
  invoke -->|&#x22;false or throws&#x22;| throw4[&#x22;sessionLost (refused),<br/>then throw the original error&#x22;]
  replay -->|&#x22;401 again&#x22;| throw5[&#x22;sessionLost (replayUnauthorized),<br/>then throw&#x22;]"
/>

Four guarantees worth relying on:

* **The request is replayed exactly once.** An endpoint that keeps failing cannot loop.
* **Concurrent 401s share one recovery.** Three requests failing together produce one hook call and three
  requests waiting on the same verdict.
* **A hook that throws counts as \`false\`.** The original \`401\` is never masked by a failure inside your hook.
* **Without a hook, nothing changes.** One round trip, the error surfaces, exactly as before.

## Telling the user the session is gone [#telling-the-user-the-session-is-gone]

\`unauthorized\` fires the moment a \`401\` is read — **before** the hook gets its chance. A "your session has
expired" message hung on it therefore shows up even when the hook repairs the session silently and the replayed
request succeeds, which is the normal case in SSO.

\`sessionLost\` is the event for that message. It fires only when an \`UnauthorizedError\` actually reaches the
caller, just before it is thrown — and never for a \`401\` that was recovered. It fires **once per lost
session**, not once per request: a burst of requests failing together announces it for the first one only. It
is re-armed once the session is shown alive again: a successful sign-in, your hook returning \`true\`, or a
request **sent after** the announcement that succeeds. A request sent before the expiry, whose \`200\` lands while
the burst fails, proves nothing and does not make the same loss announce twice. And a \`401\` that was not a lost
session (an endpoint refusing on its own grounds) does not silence the session's real expiry later.

It never fires for:

* a \`noRecovery\` request — a sign-in whose credentials were refused, the auto-authentication probe of a visitor
  not signed in yet, a logout, an audit event. That \`401\` is an answer, which its caller handles;
* a request trailing behind a deliberate \`logout()\` — the user closed the session, nothing was lost;
* a request whose \`signal\` was aborted.

Its \`reason\` says why the \`401\` stood:

| \`reason\`             | The \`401\` stood because                                                |
| -------------------- | ---------------------------------------------------------------------- |
| \`noHook\`             | No \`recoverFromUnauthorized\` is configured                             |
| \`refused\`            | The hook returned \`false\` or threw                                     |
| \`replayUnauthorized\` | The hook reported success, but the replayed request was rejected again |

\`\`\`ts title="a session-expired message that survives a silent recovery" partial
client.auth.on("sessionLost", () => {
  showSessionExpired(); // your own UI — fired once per lost session, not once per request
});
\`\`\`

\`unauthorized\` and \`requestFailed\` are unchanged: they still fire for every \`401\`, the replayed one included.

## A hook that works [#a-hook-that-works]

<CodeSample id="recovery-hook" title="Repair the session, and replay">
  <Lang value="js">
    \`\`\`ts title="src/session-recovery.ts"
    import { createAtomicClient } from "@sinequa/atomic";

    export const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    client.configure({
      auth: {
        // Spread: configure() replaces a nested object wholesale.
        ...client.config.auth,

        recoverFromUnauthorized: async ({ endpoint }) => {
          console.debug("recovering the session for", endpoint);

          // hasSession() never redirects, and its own requests carry noRecovery — so
          // this cannot re-enter the recovery it was called from.
          if (await client.auth.hasSession()) return true;

          // No session to recover. For an ambient or provider deployment, login() can
          // re-establish one; in credentials mode it returns false and the form takes over.
          return client.auth.login().catch(() => false);
        },
      },
    });

    await client.initializeConfig();
    await client.auth.login();
    \`\`\`
  </Lang>

  <Lang value="angular">
    \`\`\`ts title="src/app/sinequa.ts"
    import { InjectionToken, inject, provideAppInitializer } from "@angular/core";
    import { type AtomicClient, createAtomicClient } from "@sinequa/atomic";

    export const SINEQUA = new InjectionToken<AtomicClient>("Sinequa client", {
      factory: () =>
        createAtomicClient({
          app: "<your-app>",
          backendUrl: "https://<your-sinequa-server>",
        }),
    });

    export function provideSinequa() {
      return provideAppInitializer(async () => {
        const client = inject(SINEQUA);

        client.configure({
          auth: {
            // Spread: configure() replaces a nested object wholesale.
            ...client.config.auth,

            recoverFromUnauthorized: async () => {
              // Never redirects, and its own requests are exempt from recovery — so it
              // cannot re-enter the hook it was called from.
              if (await client.auth.hasSession()) return true;
              return client.auth.login().catch(() => false);
            },
          },
        });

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
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    sinequa.configure({
      auth: {
        // Spread: configure() replaces a nested object wholesale.
        ...sinequa.config.auth,

        recoverFromUnauthorized: async () => {
          // Never redirects, and its own requests are exempt from recovery — so it
          // cannot re-enter the hook it was called from.
          if (await sinequa.auth.hasSession()) return true;
          return sinequa.auth.login().catch(() => false);
        },
      },
    });

    export const ready = (async () => {
      await sinequa.initializeConfig();
      await sinequa.auth.login();
    })();
    \`\`\`
  </Lang>
</CodeSample>

## The deadlock, and why \`noRecovery\` exists [#the-deadlock-and-why-norecovery-exists]

Wire the hook to your own sign-in and the naive version hangs at start-up. Here is the cycle:

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 1339.1019999999999 158.84&#x22; width=&#x22;1339.1019999999999&#x22; height=&#x22;158.84&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;signin&#x22; data-to=&#x22;req&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;647.774,37.489999999999995 671.774,37.489999999999995 671.774,74.16499999999999 695.774,74.16499999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;req&#x22; data-to=&#x22;r401&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;916.305,74.16499999999999 964.305,74.16499999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;r401&#x22; data-to=&#x22;hook&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;1102.585,74.16499999999999 1138.585,74.16499999999999 1138.585,61.10666666666666 1150.585,61.10666666666666&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;hook&#x22; data-to=&#x22;reenter&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;1150.585,48.80666666666666 1138.585,48.80666666666666 1138.585,8.039999999999992 513.055,8.039999999999992 513.055,50.47333333333333 157.395,50.47333333333333&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;reenter&#x22; data-to=&#x22;pending&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;157.395,68.40666666666667 193.395,68.40666666666667 193.395,110.84 205.395,110.84&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;pending&#x22; data-to=&#x22;wait&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;422.221,110.84 470.221,110.84&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;wait&#x22; data-to=&#x22;req&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;647.774,110.84 671.774,110.84 671.774,74.16499999999999 695.774,74.16499999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;node&#x22; data-id=&#x22;signin&#x22; data-label=&#x22;sign-in in flight&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;525.055&#x22; y=&#x22;19.039999999999992&#x22; width=&#x22;122.71900000000001&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;586.4145&#x22; y=&#x22;37.489999999999995&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>sign-in in flight</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;req&#x22; data-label=&#x22;it issues its own requests
&lt;i&gt;CSRF, probe, webtoken, logout&lt;/i&gt;&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;695.774&#x22; y=&#x22;47.26499999999999&#x22; width=&#x22;220.53099999999995&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;806.0395&#x22; y=&#x22;74.16499999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;806.0395&#x22; dy=&#x22;-3.9000000000000012&#x22;>it issues its own requests</tspan><tspan x=&#x22;806.0395&#x22; dy=&#x22;16.900000000000002&#x22;><tspan font-style=&#x22;italic&#x22;>CSRF, probe, webtoken, logout</tspan></tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;r401&#x22; data-label=&#x22;one answers 401&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;964.305&#x22; y=&#x22;55.714999999999996&#x22; width=&#x22;138.28000000000003&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;1033.445&#x22; y=&#x22;74.16499999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>one answers 401</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;hook&#x22; data-label=&#x22;the recovery hook runs&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;1150.585&#x22; y=&#x22;36.50666666666666&#x22; width=&#x22;180.517&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;1240.8435&#x22; y=&#x22;54.95666666666666&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>the recovery hook runs</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;reenter&#x22; data-label=&#x22;it calls the sign-in —
already in flight&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;32.53999999999999&#x22; width=&#x22;149.395&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;82.6975&#x22; y=&#x22;59.44&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;82.6975&#x22; dy=&#x22;-3.9000000000000012&#x22;>it calls the sign-in —</tspan><tspan x=&#x22;82.6975&#x22; dy=&#x22;16.900000000000002&#x22;>already in flight</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;pending&#x22; data-label=&#x22;it returns that pending promise&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;205.395&#x22; y=&#x22;92.39&#x22; width=&#x22;216.826&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;313.808&#x22; y=&#x22;110.84&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>it returns that pending promise</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;wait&#x22; data-label=&#x22;which cannot settle until
the request completes&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;470.221&#x22; y=&#x22;83.94&#x22; width=&#x22;177.55299999999997&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;558.9975&#x22; y=&#x22;110.84&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;558.9975&#x22; dy=&#x22;-3.9000000000000012&#x22;>which cannot settle until</tspan><tspan x=&#x22;558.9975&#x22; dy=&#x22;16.900000000000002&#x22;>the request completes</tspan></text>
</g>
</svg>"
  chart="flowchart LR
  signin[&#x22;sign-in in flight&#x22;] --> req[&#x22;it issues its own requests<br/><i>CSRF, probe, webtoken, logout</i>&#x22;]
  req --> r401[&#x22;one answers 401&#x22;]
  r401 --> hook[&#x22;the recovery hook runs&#x22;]
  hook --> reenter[&#x22;it calls the sign-in —<br/>already in flight&#x22;]
  reenter --> pending[&#x22;it returns that pending promise&#x22;]
  pending --> wait[&#x22;which cannot settle until<br/>the request completes&#x22;]
  wait --> req"
/>

Nothing rejects. The caller waits forever — in an Angular application, the initializer never settles and the
page stays blank with an empty console.

The library breaks the cycle by marking its own sign-in requests \`noRecovery\`. Their \`401\` **is** the answer —
no session, credentials refused, no auto-authentication — never a session to repair:

| Request                                 | Why it is exempt                                                |
| --------------------------------------- | --------------------------------------------------------------- |
| \`security.webtoken\`                     | A wrong password must surface as an error, not trigger a repair |
| \`challenge?action=getCsrfToken\`         | Its \`401\` means "no session", which is what was asked           |
| The auto-authentication probe           | Its \`401\` is the negative result being tested for               |
| \`challenge?action=deleteWebTokenCookie\` | Signing out                                                     |
| \`Audit.notify\`                          | Fire-and-forget telemetry; its \`401\` was never a session        |

**Set it on your own requests too**, on anything that participates in establishing a session — in particular a
session probe called from inside your own hook:

\`\`\`ts title="a probe that cannot re-enter" partial
// fetchPrincipal accepts request options, so a probe can opt out explicitly.
const principal = await client.api.principal.get({ noRecovery: true });
\`\`\`

\`noRecovery\` is available on every HTTP helper. See [The HTTP layer](/atomic/integration/http-layer).

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The application hangs at start-up with an empty console">
    The deadlock above. Your hook re-enters a sign-in that is already in flight, and both wait on each other.

    Use \`hasSession()\` inside the hook — its own requests are exempt — or mark your probe \`noRecovery: true\`. Never
    call the same sign-in function the hook was reached from without a guard.
  </Accordion>

  <Accordion title="A recovered request loses its body or its headers">
    It should not: the replay reuses the original request, with only the \`Sinequa-csrf-token\` header refreshed. If
    you are seeing otherwise, check that you are not passing a consumed stream as a body — a \`ReadableStream\` cannot
    be replayed, which is a limitation of the platform rather than of this library.
  </Accordion>

  <Accordion title="Recovery is refused right after a sign-out">
    By design. From a deliberate \`logout()\` until the next successful sign-in, the hook is not called — otherwise a
    request still in flight when the user clicked "sign out" would reopen the session they just closed.

    The \`401\` still reaches its caller, without a \`sessionLost\`. A reload starts over.

    The same holds for a hook that calls \`logout()\` itself before sending the user to a login page: from that
    moment the session counts as deliberately closed, and the requests waiting on that recovery announce nothing.
    The library cannot tell it apart from a user clicking "sign out" while the recovery runs. Show your message
    from the hook in that case.
  </Accordion>

  <Accordion title="A session-expired message although the session was recovered">
    The message is wired to \`unauthorized\`, which fires as soon as the \`401\` is read, before the hook runs. Wire it to
    \`sessionLost\` instead: it fires only when the \`401\` reaches the caller. See
    [Telling the user the session is gone](#telling-the-user-the-session-is-gone).
  </Accordion>

  <Accordion title="A provider redirect loop after wiring the hook">
    The hook signs in; in \`oauth\` or \`saml\` mode signing in redirects. If the provider sends the user back without a
    usable session, the next \`401\` would redirect again — which is what the loop guard prevents, and why it is not
    consumed when it fires.

    If you see the guard's error, the problem is the callback's origin, not the hook. See
    [OAuth and SAML](/atomic/auth/oauth-saml).
  </Accordion>

  <Accordion title="A session-expired message flashes before the provider redirect">
    The hook started a redirect to the identity provider, then returned \`false\`. That is a refusal: the \`401\`
    reaches its caller and \`sessionLost\` fires while the page is leaving.

    Do not work around it with a hook that never settles: if the navigation does not happen (a "Leave site?"
    prompt the user dismisses, a blocked URL), every later \`401\` waits on that recovery forever and the
    application freezes. Mark the redirect instead, and let the message handler skip it:

    \`\`\`ts title="ignore the loss announced while redirecting" partial
    let redirecting = false;

    // in the hook, just before navigating to the identity provider:
    redirecting = true;
    // Still here a few seconds later: the navigation did not happen, so the next loss must show the
    // message again. Reset from the hook, not the handler: the event may not fire at all.
    setTimeout(() => (redirecting = false), 5_000);

    client.auth.on("sessionLost", () => {
      if (redirecting) return; // the page is leaving for the identity provider
      showSessionExpired();
    });
    \`\`\`
  </Accordion>

  <Accordion title="Configuring the hook by assigning auth wholesale">
    \`configure({ auth: { recoverFromUnauthorized } })\` **replaces** the whole \`auth\` object, dropping any
    \`timeoutMs\`, \`storage\`, \`logger\` or \`fetch\` you had configured.

    Spread the existing value, as all three examples do.
  </Accordion>

  <Accordion title="Expecting the hook to run for every failed request">
    It runs for \`401\` only. For anything else — 403, 404, 500, a timeout — use the \`requestFailed\` event to observe,
    and handle it at the call site. See [Errors](/atomic/core/errors).
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Session lifecycle" href="/atomic/auth/session">
    The events, and what logout() clears that clearSession() does not.
  </Card>

  <Card title="The HTTP layer" href="/atomic/integration/http-layer">
    noRecovery and the other per-request options.
  </Card>

  <Card title="Errors" href="/atomic/core/errors">
    Everything that is not a 401.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"A session that expires while the user was idle surfaces as a `401` on their next action. Without a hook that\n`401` simply reaches the caller — the historical behaviour, and a perfectly valid choice. With one, the request\nis repaired and replayed, and the user notices nothing."},{heading:void 0,content:`This replaces the HTTP error interceptor that framework integrations used to implement.`},{heading:`what-the-library-does-with-it`,content:`Four guarantees worth relying on:`},{heading:`what-the-library-does-with-it`,content:`**The request is replayed exactly once.** An endpoint that keeps failing cannot loop.`},{heading:`what-the-library-does-with-it`,content:`**Concurrent 401s share one recovery.** Three requests failing together produce one hook call and three
requests waiting on the same verdict.`},{heading:`what-the-library-does-with-it`,content:"**A hook that throws counts as `false`.** The original `401` is never masked by a failure inside your hook."},{heading:`what-the-library-does-with-it`,content:`**Without a hook, nothing changes.** One round trip, the error surfaces, exactly as before.`},{heading:`telling-the-user-the-session-is-gone`,content:'`unauthorized` fires the moment a `401` is read — **before** the hook gets its chance. A "your session has\nexpired" message hung on it therefore shows up even when the hook repairs the session silently and the replayed\nrequest succeeds, which is the normal case in SSO.'},{heading:`telling-the-user-the-session-is-gone`,content:"`sessionLost` is the event for that message. It fires only when an `UnauthorizedError` actually reaches the\ncaller, just before it is thrown — and never for a `401` that was recovered. It fires **once per lost\nsession**, not once per request: a burst of requests failing together announces it for the first one only. It\nis re-armed once the session is shown alive again: a successful sign-in, your hook returning `true`, or a\nrequest **sent after** the announcement that succeeds. A request sent before the expiry, whose `200` lands while\nthe burst fails, proves nothing and does not make the same loss announce twice. And a `401` that was not a lost\nsession (an endpoint refusing on its own grounds) does not silence the session's real expiry later."},{heading:`telling-the-user-the-session-is-gone`,content:`It never fires for:`},{heading:`telling-the-user-the-session-is-gone`,content:"a `noRecovery` request — a sign-in whose credentials were refused, the auto-authentication probe of a visitor\nnot signed in yet, a logout, an audit event. That `401` is an answer, which its caller handles;"},{heading:`telling-the-user-the-session-is-gone`,content:"a request trailing behind a deliberate `logout()` — the user closed the session, nothing was lost;"},{heading:`telling-the-user-the-session-is-gone`,content:"a request whose `signal` was aborted."},{heading:`telling-the-user-the-session-is-gone`,content:"Its `reason` says why the `401` stood:"},{heading:`telling-the-user-the-session-is-gone`,content:"`reason`"},{heading:`telling-the-user-the-session-is-gone`,content:"The `401` stood because"},{heading:`telling-the-user-the-session-is-gone`,content:"`noHook`"},{heading:`telling-the-user-the-session-is-gone`,content:"No `recoverFromUnauthorized` is configured"},{heading:`telling-the-user-the-session-is-gone`,content:"`refused`"},{heading:`telling-the-user-the-session-is-gone`,content:"The hook returned `false` or threw"},{heading:`telling-the-user-the-session-is-gone`,content:"`replayUnauthorized`"},{heading:`telling-the-user-the-session-is-gone`,content:`The hook reported success, but the replayed request was rejected again`},{heading:`telling-the-user-the-session-is-gone`,content:"`unauthorized` and `requestFailed` are unchanged: they still fire for every `401`, the replayed one included."},{heading:`the-deadlock-and-why-norecovery-exists`,content:`Wire the hook to your own sign-in and the naive version hangs at start-up. Here is the cycle:`},{heading:`the-deadlock-and-why-norecovery-exists`,content:`Nothing rejects. The caller waits forever — in an Angular application, the initializer never settles and the
page stays blank with an empty console.`},{heading:`the-deadlock-and-why-norecovery-exists`,content:"The library breaks the cycle by marking its own sign-in requests `noRecovery`. Their `401` **is** the answer —\nno session, credentials refused, no auto-authentication — never a session to repair:"},{heading:`the-deadlock-and-why-norecovery-exists`,content:`Request`},{heading:`the-deadlock-and-why-norecovery-exists`,content:`Why it is exempt`},{heading:`the-deadlock-and-why-norecovery-exists`,content:"`security.webtoken`"},{heading:`the-deadlock-and-why-norecovery-exists`,content:`A wrong password must surface as an error, not trigger a repair`},{heading:`the-deadlock-and-why-norecovery-exists`,content:"`challenge?action=getCsrfToken`"},{heading:`the-deadlock-and-why-norecovery-exists`,content:'Its `401` means "no session", which is what was asked'},{heading:`the-deadlock-and-why-norecovery-exists`,content:`The auto-authentication probe`},{heading:`the-deadlock-and-why-norecovery-exists`,content:"Its `401` is the negative result being tested for"},{heading:`the-deadlock-and-why-norecovery-exists`,content:"`challenge?action=deleteWebTokenCookie`"},{heading:`the-deadlock-and-why-norecovery-exists`,content:`Signing out`},{heading:`the-deadlock-and-why-norecovery-exists`,content:"`Audit.notify`"},{heading:`the-deadlock-and-why-norecovery-exists`,content:"Fire-and-forget telemetry; its `401` was never a session"},{heading:`the-deadlock-and-why-norecovery-exists`,content:`**Set it on your own requests too**, on anything that participates in establishing a session — in particular a
session probe called from inside your own hook:`},{heading:`the-deadlock-and-why-norecovery-exists`,content:"`noRecovery` is available on every HTTP helper. See The HTTP layer."},{heading:`pitfalls`,content:`The deadlock above. Your hook re-enters a sign-in that is already in flight, and both wait on each other.`},{heading:`pitfalls`,content:"Use `hasSession()` inside the hook — its own requests are exempt — or mark your probe `noRecovery: true`. Never\ncall the same sign-in function the hook was reached from without a guard."},{heading:`pitfalls`,content:"It should not: the replay reuses the original request, with only the `Sinequa-csrf-token` header refreshed. If\nyou are seeing otherwise, check that you are not passing a consumed stream as a body — a `ReadableStream` cannot\nbe replayed, which is a limitation of the platform rather than of this library."},{heading:`pitfalls`,content:'By design. From a deliberate `logout()` until the next successful sign-in, the hook is not called — otherwise a\nrequest still in flight when the user clicked "sign out" would reopen the session they just closed.'},{heading:`pitfalls`,content:"The `401` still reaches its caller, without a `sessionLost`. A reload starts over."},{heading:`pitfalls`,content:`The same holds for a hook that calls \`logout()\` itself before sending the user to a login page: from that
moment the session counts as deliberately closed, and the requests waiting on that recovery announce nothing.
The library cannot tell it apart from a user clicking "sign out" while the recovery runs. Show your message
from the hook in that case.`},{heading:`pitfalls`,content:"The message is wired to `unauthorized`, which fires as soon as the `401` is read, before the hook runs. Wire it to\n`sessionLost` instead: it fires only when the `401` reaches the caller. See\nTelling the user the session is gone."},{heading:`pitfalls`,content:"The hook signs in; in `oauth` or `saml` mode signing in redirects. If the provider sends the user back without a\nusable session, the next `401` would redirect again — which is what the loop guard prevents, and why it is not\nconsumed when it fires."},{heading:`pitfalls`,content:`If you see the guard's error, the problem is the callback's origin, not the hook. See
OAuth and SAML.`},{heading:`pitfalls`,content:"The hook started a redirect to the identity provider, then returned `false`. That is a refusal: the `401`\nreaches its caller and `sessionLost` fires while the page is leaving."},{heading:`pitfalls`,content:`Do not work around it with a hook that never settles: if the navigation does not happen (a "Leave site?"
prompt the user dismisses, a blocked URL), every later \`401\` waits on that recovery forever and the
application freezes. Mark the redirect instead, and let the message handler skip it:`},{heading:`pitfalls`,content:"`configure({ auth: { recoverFromUnauthorized } })` **replaces** the whole `auth` object, dropping any\n`timeoutMs`, `storage`, `logger` or `fetch` you had configured."},{heading:`pitfalls`,content:`Spread the existing value, as all three examples do.`},{heading:`pitfalls`,content:"It runs for `401` only. For anything else — 403, 404, 500, a timeout — use the `requestFailed` event to observe,\nand handle it at the call site. See Errors."},{heading:`whats-next`,content:`The events, and what logout() clears that clearSession() does not.`},{heading:`whats-next`,content:`noRecovery and the other per-request options.`},{heading:`whats-next`,content:`Everything that is not a 401.`}],headings:[{id:`what-the-library-does-with-it`,content:`What the library does with it`},{id:`telling-the-user-the-session-is-gone`,content:`Telling the user the session is gone`},{id:`a-hook-that-works`,content:`A hook that works`},{id:`the-deadlock-and-why-norecovery-exists`,content:"The deadlock, and why `noRecovery` exists"},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#what-the-library-does-with-it`,title:(0,n.jsx)(n.Fragment,{children:`What the library does with it`})},{depth:2,url:`#telling-the-user-the-session-is-gone`,title:(0,n.jsx)(n.Fragment,{children:`Telling the user the session is gone`})},{depth:2,url:`#a-hook-that-works`,title:(0,n.jsx)(n.Fragment,{children:`A hook that works`})},{depth:2,url:`#the-deadlock-and-why-norecovery-exists`,title:(0,n.jsxs)(n.Fragment,{children:[`The deadlock, and why `,(0,n.jsx)(`code`,{children:`noRecovery`}),` exists`]})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`A session that expires while the user was idle surfaces as a `,(0,n.jsx)(t.code,{children:`401`}),` on their next action. Without a hook that
`,(0,n.jsx)(t.code,{children:`401`}),` simply reaches the caller — the historical behaviour, and a perfectly valid choice. With one, the request
is repaired and replayed, and the user notices nothing.`]}),`
`,(0,n.jsx)(t.p,{children:`This replaces the HTTP error interceptor that framework integrations used to implement.`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`the hook`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`client.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`configure`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  auth: {`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    ...`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`client.config.auth,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    recoverFromUnauthorized`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` ({ `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`endpoint`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`error`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`      // Return true once the session is usable again.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`      return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`hasSession`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    },`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  },`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})})]})})}),`
`,(0,n.jsx)(t.h2,{id:`what-the-library-does-with-it`,children:`What the library does with it`}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 845.107 1237.8919999999998" width="845.107" height="1237.8919999999998" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="r401" data-to="nr" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="257.42299999999994,44.900000000000006 257.4229999999999,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="nr" data-to="throw1" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="230.87033333333326,225.66333333333336 230.87033333333326,415.39200000000005 142.34799999999996,415.39200000000005 142.34799999999996,495.6920000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="nr" data-to="out" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="283.9756666666666,225.66333333333327 283.9756666666666,264.216 372.49799999999993,264.216 372.49799999999993,344.51599999999996" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="out" data-to="throw2" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="349.8973333333332,457.51933333333324 349.8973333333332,585.4920000000001 247.23424999999992,585.4920000000001 247.23424999999995,665.792" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="out" data-to="hook" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="395.0986666666666,457.5193333333333 395.0986666666666,492.12 497.76174999999995,492.12 497.76174999999995,572.42" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="hook" data-to="throw3" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="469.2330833333333,715.0633333333333 469.2330833333333,755.592 379.6094999999999,755.592 379.6094999999999,835.8919999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="hook" data-to="invoke" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="526.2904166666666,715.0633333333333 526.2904166666666,755.592 615.914,755.592 615.914,835.8919999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="invoke" data-to="replay" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="true" points="582.8638333333333,889.6919999999999 582.8638333333333,925.6919999999999 496.4649999999999,925.6919999999999 496.465,1005.9919999999998" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="invoke" data-to="throw4" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="false or throws" points="648.9641666666666,889.6919999999999 648.9641666666666,925.6919999999999 735.3629999999999,925.6919999999999 735.3629999999999,1005.9919999999998" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="replay" data-to="throw5" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="401 again" points="496.465,1059.792 496.4649999999999,1176.0919999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="nr" data-to="throw1" data-label="yes">
  <rect x="124.34799999999997" y="422.39200000000005" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="142.08299999999997" y="437.54200000000003" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="nr" data-to="out" data-label="no">
  <rect x="357.49799999999993" y="271.216" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="372.2629999999999" y="286.366" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="out" data-to="throw2" data-label="yes">
  <rect x="229.23424999999992" y="592.4920000000001" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="246.96924999999993" y="607.642" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="out" data-to="hook" data-label="no">
  <rect x="482.76174999999995" y="499.12" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="497.52674999999994" y="514.27" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="hook" data-to="throw3" data-label="no">
  <rect x="364.6094999999999" y="762.592" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="379.3744999999999" y="777.742" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="hook" data-to="invoke" data-label="yes">
  <rect x="597.914" y="762.592" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="615.649" y="777.742" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="invoke" data-to="replay" data-label="true">
  <rect x="477.9649999999999" y="932.6919999999999" width="36.658" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="496.2939999999999" y="947.8419999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">true</text>
</g>
<g class="edge-label" data-from="invoke" data-to="throw4" data-label="false or throws">
  <rect x="691.8629999999999" y="932.6919999999999" width="86.554" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="735.14" y="947.8419999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">false or throws</text>
</g>
<g class="edge-label" data-from="replay" data-to="throw5" data-label="401 again">
  <rect x="466.4649999999999" y="1102.792" width="59.824" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="496.3769999999999" y="1117.942" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">401 again</text>
</g>
<g class="node" data-id="r401" data-label="a request answers 401" data-shape="stadium">
  <rect x="171.61049999999994" y="8" width="171.62499999999997" height="36.900000000000006" rx="18.450000000000003" ry="18.450000000000003" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="257.42299999999994" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">a request answers 401</text>
</g>
<g class="node" data-id="nr" data-label="noRecovery
on this request?" data-shape="diamond">
  <polygon points="257.4229999999999,92.9 337.0809999999999,172.558 257.4229999999999,252.21599999999998 177.7649999999999,172.558" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="257.4229999999999" y="172.558" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="257.4229999999999" dy="-3.9000000000000012">noRecovery</tspan><tspan x="257.4229999999999" dy="16.900000000000002">on this request?</tspan></text>
</g>
<g class="node" data-id="throw1" data-label="throw — no sessionLost:
this 401 is an answer, not a session loss" data-shape="rectangle">
  <rect x="8" y="495.6920000000001" width="268.6959999999999" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="142.34799999999996" y="522.5920000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="142.34799999999996" dy="-3.9000000000000012">throw — no sessionLost:</tspan><tspan x="142.34799999999996" dy="16.900000000000002">this 401 is an answer, not a session loss</tspan></text>
</g>
<g class="node" data-id="out" data-label="deliberately
signed out?" data-shape="diamond">
  <polygon points="372.49799999999993,344.51599999999996 440.29999999999995,412.318 372.49799999999993,480.12 304.6959999999999,412.318" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="372.49799999999993" y="412.318" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="372.49799999999993" dy="-3.9000000000000012">deliberately</tspan><tspan x="372.49799999999993" dy="16.900000000000002">signed out?</tspan></text>
</g>
<g class="node" data-id="throw2" data-label="throw — no sessionLost:
do not reopen a session the user closed" data-shape="rectangle">
  <rect x="110.29274999999996" y="665.792" width="273.883" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="247.23424999999995" y="692.692" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="247.23424999999995" dy="-3.9000000000000012">throw — no sessionLost:</tspan><tspan x="247.23424999999995" dy="16.900000000000002">do not reopen a session the user closed</tspan></text>
</g>
<g class="node" data-id="hook" data-label="a recovery hook?" data-shape="diamond">
  <polygon points="497.76174999999995,572.42 583.3477499999999,658.006 497.76174999999995,743.592 412.17574999999994,658.006" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="497.76174999999995" y="658.006" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">a recovery hook?</text>
</g>
<g class="node" data-id="throw3" data-label="sessionLost (noHook),
then throw UnauthorizedError" data-shape="rectangle">
  <rect x="270.4554999999999" y="835.8919999999999" width="218.308" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="379.6094999999999" y="862.7919999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="379.6094999999999" dy="-3.9000000000000012">sessionLost (noHook),</tspan><tspan x="379.6094999999999" dy="16.900000000000002">then throw UnauthorizedError</tspan></text>
</g>
<g class="node" data-id="invoke" data-label="invoke it — once per client,
shared by concurrent 401s" data-shape="rectangle">
  <rect x="516.7635" y="835.8919999999999" width="198.30099999999996" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="615.914" y="862.7919999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="615.914" dy="-3.9000000000000012">invoke it — once per client,</tspan><tspan x="615.914" dy="16.900000000000002">shared by concurrent 401s</tspan></text>
</g>
<g class="node" data-id="replay" data-label="replay the request ONCE,
with the refreshed CSRF token" data-shape="rectangle">
  <rect x="387.311" y="1005.9919999999998" width="218.30799999999996" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="496.465" y="1032.8919999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="496.465" dy="-3.9000000000000012">replay the request ONCE,</tspan><tspan x="496.465" dy="16.900000000000002">with the refreshed CSRF token</tspan></text>
</g>
<g class="node" data-id="throw4" data-label="sessionLost (refused),
then throw the original error" data-shape="rectangle">
  <rect x="633.6189999999999" y="1005.9919999999998" width="203.488" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="735.3629999999999" y="1032.8919999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="735.3629999999999" dy="-3.9000000000000012">sessionLost (refused),</tspan><tspan x="735.3629999999999" dy="16.900000000000002">then throw the original error</tspan></text>
</g>
<g class="node" data-id="throw5" data-label="sessionLost (replayUnauthorized),
then throw" data-shape="rectangle">
  <rect x="372.8615" y="1176.0919999999999" width="247.20699999999997" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="496.465" y="1202.992" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="496.465" dy="-3.9000000000000012">sessionLost (replayUnauthorized),</tspan><tspan x="496.465" dy="16.900000000000002">then throw</tspan></text>
</g>
</svg>`,chart:`flowchart TB
  r401(["a request answers 401"]) --> nr{"noRecovery<br/>on this request?"}
  nr -->|"yes"| throw1["throw — no sessionLost:<br/>this 401 is an answer, not a session loss"]
  nr -->|"no"| out{"deliberately<br/>signed out?"}
  out -->|"yes"| throw2["throw — no sessionLost:<br/>do not reopen a session the user closed"]
  out -->|"no"| hook{"a recovery hook?"}
  hook -->|"no"| throw3["sessionLost (noHook),<br/>then throw UnauthorizedError"]
  hook -->|"yes"| invoke["invoke it — once per client,<br/>shared by concurrent 401s"]
  invoke -->|"true"| replay["replay the request ONCE,<br/>with the refreshed CSRF token"]
  invoke -->|"false or throws"| throw4["sessionLost (refused),<br/>then throw the original error"]
  replay -->|"401 again"| throw5["sessionLost (replayUnauthorized),<br/>then throw"]`}),`
`,(0,n.jsx)(t.p,{children:`Four guarantees worth relying on:`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`The request is replayed exactly once.`}),` An endpoint that keeps failing cannot loop.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Concurrent 401s share one recovery.`}),` Three requests failing together produce one hook call and three
requests waiting on the same verdict.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsxs)(t.strong,{children:[`A hook that throws counts as `,(0,n.jsx)(t.code,{children:`false`}),`.`]}),` The original `,(0,n.jsx)(t.code,{children:`401`}),` is never masked by a failure inside your hook.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Without a hook, nothing changes.`}),` One round trip, the error surfaces, exactly as before.`]}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`telling-the-user-the-session-is-gone`,children:`Telling the user the session is gone`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`unauthorized`}),` fires the moment a `,(0,n.jsx)(t.code,{children:`401`}),` is read — `,(0,n.jsx)(t.strong,{children:`before`}),` the hook gets its chance. A "your session has
expired" message hung on it therefore shows up even when the hook repairs the session silently and the replayed
request succeeds, which is the normal case in SSO.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`sessionLost`}),` is the event for that message. It fires only when an `,(0,n.jsx)(t.code,{children:`UnauthorizedError`}),` actually reaches the
caller, just before it is thrown — and never for a `,(0,n.jsx)(t.code,{children:`401`}),` that was recovered. It fires `,(0,n.jsx)(t.strong,{children:`once per lost
session`}),`, not once per request: a burst of requests failing together announces it for the first one only. It
is re-armed once the session is shown alive again: a successful sign-in, your hook returning `,(0,n.jsx)(t.code,{children:`true`}),`, or a
request `,(0,n.jsx)(t.strong,{children:`sent after`}),` the announcement that succeeds. A request sent before the expiry, whose `,(0,n.jsx)(t.code,{children:`200`}),` lands while
the burst fails, proves nothing and does not make the same loss announce twice. And a `,(0,n.jsx)(t.code,{children:`401`}),` that was not a lost
session (an endpoint refusing on its own grounds) does not silence the session's real expiry later.`]}),`
`,(0,n.jsx)(t.p,{children:`It never fires for:`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[`a `,(0,n.jsx)(t.code,{children:`noRecovery`}),` request — a sign-in whose credentials were refused, the auto-authentication probe of a visitor
not signed in yet, a logout, an audit event. That `,(0,n.jsx)(t.code,{children:`401`}),` is an answer, which its caller handles;`]}),`
`,(0,n.jsxs)(t.li,{children:[`a request trailing behind a deliberate `,(0,n.jsx)(t.code,{children:`logout()`}),` — the user closed the session, nothing was lost;`]}),`
`,(0,n.jsxs)(t.li,{children:[`a request whose `,(0,n.jsx)(t.code,{children:`signal`}),` was aborted.`]}),`
`]}),`
`,(0,n.jsxs)(t.p,{children:[`Its `,(0,n.jsx)(t.code,{children:`reason`}),` says why the `,(0,n.jsx)(t.code,{children:`401`}),` stood:`]}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:(0,n.jsx)(t.code,{children:`reason`})}),(0,n.jsxs)(t.th,{children:[`The `,(0,n.jsx)(t.code,{children:`401`}),` stood because`]})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`noHook`})}),(0,n.jsxs)(t.td,{children:[`No `,(0,n.jsx)(t.code,{children:`recoverFromUnauthorized`}),` is configured`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`refused`})}),(0,n.jsxs)(t.td,{children:[`The hook returned `,(0,n.jsx)(t.code,{children:`false`}),` or threw`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`replayUnauthorized`})}),(0,n.jsx)(t.td,{children:`The hook reported success, but the replayed request was rejected again`})]})]})]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`a session-expired message that survives a silent recovery`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`client.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`on`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sessionLost"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  showSessionExpired`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(); `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// your own UI — fired once per lost session, not once per request`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})})]})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`unauthorized`}),` and `,(0,n.jsx)(t.code,{children:`requestFailed`}),` are unchanged: they still fire for every `,(0,n.jsx)(t.code,{children:`401`}),`, the replayed one included.`]}),`
`,(0,n.jsx)(t.h2,{id:`a-hook-that-works`,children:`A hook that works`}),`
`,(0,n.jsxs)(s,{id:`recovery-hook`,title:`Repair the session, and replay`,children:[(0,n.jsx)(c,{value:`js`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/session-recovery.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { createAtomicClient } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` client`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` createAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  app: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"<your-app>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  backendUrl: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"https://<your-sinequa-server>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`client.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`configure`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  auth: {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // Spread: configure() replaces a nested object wholesale.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    ...`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`client.config.auth,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    recoverFromUnauthorized`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` ({ `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`endpoint`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`debug`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"recovering the session for"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, endpoint);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`      // hasSession() never redirects, and its own requests carry noRecovery — so`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`      // this cannot re-enter the recovery it was called from.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`      if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`hasSession`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`      // No session to recover. For an ambient or provider deployment, login() can`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`      // re-establish one; in credentials mode it returns false and the form takes over.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`      return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`login`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`().`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`catch`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    },`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  },`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`initializeConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`login`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]})]})})})}),(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/app/sinequa.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { InjectionToken, inject, provideAppInitializer } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` AtomicClient, createAtomicClient } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` SINEQUA`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` new`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` InjectionToken`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`AtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Sinequa client"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  factory`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    createAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      app: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"<your-app>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      backendUrl: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"https://<your-sinequa-server>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    }),`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` function`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` provideSinequa`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` provideAppInitializer`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` client`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`SINEQUA`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    client.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`configure`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      auth: {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`        // Spread: configure() replaces a nested object wholesale.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`        ...`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`client.config.auth,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`        recoverFromUnauthorized`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`          // Never redirects, and its own requests are exempt from recovery — so it`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`          // cannot re-enter the hook it was called from.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`          if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`hasSession`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`          return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`login`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`().`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`catch`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        },`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      },`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    });`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`initializeConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`login`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  });`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})}),(0,n.jsx)(c,{value:`react`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/sinequa.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { createAtomicClient } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` sinequa`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` createAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  app: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"<your-app>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  backendUrl: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"https://<your-sinequa-server>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`sinequa.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`configure`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  auth: {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // Spread: configure() replaces a nested object wholesale.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    ...`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`sinequa.config.auth,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    recoverFromUnauthorized`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`      // Never redirects, and its own requests are exempt from recovery — so it`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`      // cannot re-enter the hook it was called from.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`      if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` sinequa.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`hasSession`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`      return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` sinequa.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`login`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`().`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`catch`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    },`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  },`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` ready`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` sinequa.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`initializeConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` sinequa.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`login`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})();`})})]})})})})]}),`
`,(0,n.jsxs)(t.h2,{id:`the-deadlock-and-why-norecovery-exists`,children:[`The deadlock, and why `,(0,n.jsx)(t.code,{children:`noRecovery`}),` exists`]}),`
`,(0,n.jsx)(t.p,{children:`Wire the hook to your own sign-in and the naive version hangs at start-up. Here is the cycle:`}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1339.1019999999999 158.84" width="1339.1019999999999" height="158.84" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="signin" data-to="req" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="647.774,37.489999999999995 671.774,37.489999999999995 671.774,74.16499999999999 695.774,74.16499999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="req" data-to="r401" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="916.305,74.16499999999999 964.305,74.16499999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="r401" data-to="hook" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="1102.585,74.16499999999999 1138.585,74.16499999999999 1138.585,61.10666666666666 1150.585,61.10666666666666" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="hook" data-to="reenter" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="1150.585,48.80666666666666 1138.585,48.80666666666666 1138.585,8.039999999999992 513.055,8.039999999999992 513.055,50.47333333333333 157.395,50.47333333333333" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="reenter" data-to="pending" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="157.395,68.40666666666667 193.395,68.40666666666667 193.395,110.84 205.395,110.84" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="pending" data-to="wait" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="422.221,110.84 470.221,110.84" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="wait" data-to="req" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="647.774,110.84 671.774,110.84 671.774,74.16499999999999 695.774,74.16499999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="node" data-id="signin" data-label="sign-in in flight" data-shape="rectangle">
  <rect x="525.055" y="19.039999999999992" width="122.71900000000001" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="586.4145" y="37.489999999999995" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">sign-in in flight</text>
</g>
<g class="node" data-id="req" data-label="it issues its own requests
&lt;i&gt;CSRF, probe, webtoken, logout&lt;/i&gt;" data-shape="rectangle">
  <rect x="695.774" y="47.26499999999999" width="220.53099999999995" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="806.0395" y="74.16499999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="806.0395" dy="-3.9000000000000012">it issues its own requests</tspan><tspan x="806.0395" dy="16.900000000000002"><tspan font-style="italic">CSRF, probe, webtoken, logout</tspan></tspan></text>
</g>
<g class="node" data-id="r401" data-label="one answers 401" data-shape="rectangle">
  <rect x="964.305" y="55.714999999999996" width="138.28000000000003" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="1033.445" y="74.16499999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">one answers 401</text>
</g>
<g class="node" data-id="hook" data-label="the recovery hook runs" data-shape="rectangle">
  <rect x="1150.585" y="36.50666666666666" width="180.517" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="1240.8435" y="54.95666666666666" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">the recovery hook runs</text>
</g>
<g class="node" data-id="reenter" data-label="it calls the sign-in —
already in flight" data-shape="rectangle">
  <rect x="8" y="32.53999999999999" width="149.395" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="82.6975" y="59.44" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="82.6975" dy="-3.9000000000000012">it calls the sign-in —</tspan><tspan x="82.6975" dy="16.900000000000002">already in flight</tspan></text>
</g>
<g class="node" data-id="pending" data-label="it returns that pending promise" data-shape="rectangle">
  <rect x="205.395" y="92.39" width="216.826" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="313.808" y="110.84" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">it returns that pending promise</text>
</g>
<g class="node" data-id="wait" data-label="which cannot settle until
the request completes" data-shape="rectangle">
  <rect x="470.221" y="83.94" width="177.55299999999997" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="558.9975" y="110.84" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="558.9975" dy="-3.9000000000000012">which cannot settle until</tspan><tspan x="558.9975" dy="16.900000000000002">the request completes</tspan></text>
</g>
</svg>`,chart:`flowchart LR
  signin["sign-in in flight"] --> req["it issues its own requests<br/><i>CSRF, probe, webtoken, logout</i>"]
  req --> r401["one answers 401"]
  r401 --> hook["the recovery hook runs"]
  hook --> reenter["it calls the sign-in —<br/>already in flight"]
  reenter --> pending["it returns that pending promise"]
  pending --> wait["which cannot settle until<br/>the request completes"]
  wait --> req`}),`
`,(0,n.jsx)(t.p,{children:`Nothing rejects. The caller waits forever — in an Angular application, the initializer never settles and the
page stays blank with an empty console.`}),`
`,(0,n.jsxs)(t.p,{children:[`The library breaks the cycle by marking its own sign-in requests `,(0,n.jsx)(t.code,{children:`noRecovery`}),`. Their `,(0,n.jsx)(t.code,{children:`401`}),` `,(0,n.jsx)(t.strong,{children:`is`}),` the answer —
no session, credentials refused, no auto-authentication — never a session to repair:`]}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Request`}),(0,n.jsx)(t.th,{children:`Why it is exempt`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`security.webtoken`})}),(0,n.jsx)(t.td,{children:`A wrong password must surface as an error, not trigger a repair`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`challenge?action=getCsrfToken`})}),(0,n.jsxs)(t.td,{children:[`Its `,(0,n.jsx)(t.code,{children:`401`}),` means "no session", which is what was asked`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`The auto-authentication probe`}),(0,n.jsxs)(t.td,{children:[`Its `,(0,n.jsx)(t.code,{children:`401`}),` is the negative result being tested for`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`challenge?action=deleteWebTokenCookie`})}),(0,n.jsx)(t.td,{children:`Signing out`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`Audit.notify`})}),(0,n.jsxs)(t.td,{children:[`Fire-and-forget telemetry; its `,(0,n.jsx)(t.code,{children:`401`}),` was never a session`]})]})]})]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Set it on your own requests too`}),`, on anything that participates in establishing a session — in particular a
session probe called from inside your own hook:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`a probe that cannot re-enter`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// fetchPrincipal accepts request options, so a probe can opt out explicitly.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` principal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.api.principal.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`get`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ noRecovery: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]})]})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`noRecovery`}),` is available on every HTTP helper. See `,(0,n.jsx)(t.a,{href:`/atomic/integration/http-layer`,children:`The HTTP layer`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`The application hangs at start-up with an empty console`,children:[(0,n.jsx)(t.p,{children:`The deadlock above. Your hook re-enters a sign-in that is already in flight, and both wait on each other.`}),(0,n.jsxs)(t.p,{children:[`Use `,(0,n.jsx)(t.code,{children:`hasSession()`}),` inside the hook — its own requests are exempt — or mark your probe `,(0,n.jsx)(t.code,{children:`noRecovery: true`}),`. Never
call the same sign-in function the hook was reached from without a guard.`]})]}),(0,n.jsx)(r,{title:`A recovered request loses its body or its headers`,children:(0,n.jsxs)(t.p,{children:[`It should not: the replay reuses the original request, with only the `,(0,n.jsx)(t.code,{children:`Sinequa-csrf-token`}),` header refreshed. If
you are seeing otherwise, check that you are not passing a consumed stream as a body — a `,(0,n.jsx)(t.code,{children:`ReadableStream`}),` cannot
be replayed, which is a limitation of the platform rather than of this library.`]})}),(0,n.jsxs)(r,{title:`Recovery is refused right after a sign-out`,children:[(0,n.jsxs)(t.p,{children:[`By design. From a deliberate `,(0,n.jsx)(t.code,{children:`logout()`}),` until the next successful sign-in, the hook is not called — otherwise a
request still in flight when the user clicked "sign out" would reopen the session they just closed.`]}),(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.code,{children:`401`}),` still reaches its caller, without a `,(0,n.jsx)(t.code,{children:`sessionLost`}),`. A reload starts over.`]}),(0,n.jsxs)(t.p,{children:[`The same holds for a hook that calls `,(0,n.jsx)(t.code,{children:`logout()`}),` itself before sending the user to a login page: from that
moment the session counts as deliberately closed, and the requests waiting on that recovery announce nothing.
The library cannot tell it apart from a user clicking "sign out" while the recovery runs. Show your message
from the hook in that case.`]})]}),(0,n.jsx)(r,{title:`A session-expired message although the session was recovered`,children:(0,n.jsxs)(t.p,{children:[`The message is wired to `,(0,n.jsx)(t.code,{children:`unauthorized`}),`, which fires as soon as the `,(0,n.jsx)(t.code,{children:`401`}),` is read, before the hook runs. Wire it to
`,(0,n.jsx)(t.code,{children:`sessionLost`}),` instead: it fires only when the `,(0,n.jsx)(t.code,{children:`401`}),` reaches the caller. See
`,(0,n.jsx)(t.a,{href:`#telling-the-user-the-session-is-gone`,children:`Telling the user the session is gone`}),`.`]})}),(0,n.jsxs)(r,{title:`A provider redirect loop after wiring the hook`,children:[(0,n.jsxs)(t.p,{children:[`The hook signs in; in `,(0,n.jsx)(t.code,{children:`oauth`}),` or `,(0,n.jsx)(t.code,{children:`saml`}),` mode signing in redirects. If the provider sends the user back without a
usable session, the next `,(0,n.jsx)(t.code,{children:`401`}),` would redirect again — which is what the loop guard prevents, and why it is not
consumed when it fires.`]}),(0,n.jsxs)(t.p,{children:[`If you see the guard's error, the problem is the callback's origin, not the hook. See
`,(0,n.jsx)(t.a,{href:`/atomic/auth/oauth-saml`,children:`OAuth and SAML`}),`.`]})]}),(0,n.jsxs)(r,{title:`A session-expired message flashes before the provider redirect`,children:[(0,n.jsxs)(t.p,{children:[`The hook started a redirect to the identity provider, then returned `,(0,n.jsx)(t.code,{children:`false`}),`. That is a refusal: the `,(0,n.jsx)(t.code,{children:`401`}),`
reaches its caller and `,(0,n.jsx)(t.code,{children:`sessionLost`}),` fires while the page is leaving.`]}),(0,n.jsxs)(t.p,{children:[`Do not work around it with a hook that never settles: if the navigation does not happen (a "Leave site?"
prompt the user dismisses, a blocked URL), every later `,(0,n.jsx)(t.code,{children:`401`}),` waits on that recovery forever and the
application freezes. Mark the redirect instead, and let the message handler skip it:`]}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`ignore the loss announced while redirecting`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`let`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` redirecting `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// in the hook, just before navigating to the identity provider:`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`redirecting `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// Still here a few seconds later: the navigation did not happen, so the next loss must show the`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// message again. Reset from the hook, not the handler: the event may not fire at all.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`setTimeout`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (redirecting `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`), `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`5_000`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`client.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`on`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sessionLost"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (redirecting) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`; `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// the page is leaving for the identity provider`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  showSessionExpired`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})})]})})})]}),(0,n.jsxs)(r,{title:`Configuring the hook by assigning auth wholesale`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`configure({ auth: { recoverFromUnauthorized } })`}),` `,(0,n.jsx)(t.strong,{children:`replaces`}),` the whole `,(0,n.jsx)(t.code,{children:`auth`}),` object, dropping any
`,(0,n.jsx)(t.code,{children:`timeoutMs`}),`, `,(0,n.jsx)(t.code,{children:`storage`}),`, `,(0,n.jsx)(t.code,{children:`logger`}),` or `,(0,n.jsx)(t.code,{children:`fetch`}),` you had configured.`]}),(0,n.jsx)(t.p,{children:`Spread the existing value, as all three examples do.`})]}),(0,n.jsx)(r,{title:`Expecting the hook to run for every failed request`,children:(0,n.jsxs)(t.p,{children:[`It runs for `,(0,n.jsx)(t.code,{children:`401`}),` only. For anything else — 403, 404, 500, a timeout — use the `,(0,n.jsx)(t.code,{children:`requestFailed`}),` event to observe,
and handle it at the call site. See `,(0,n.jsx)(t.a,{href:`/atomic/core/errors`,children:`Errors`}),`.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`Session lifecycle`,href:`/atomic/auth/session`,children:(0,n.jsx)(t.p,{children:`The events, and what logout() clears that clearSession() does not.`})}),(0,n.jsx)(a,{title:`The HTTP layer`,href:`/atomic/integration/http-layer`,children:(0,n.jsx)(t.p,{children:`noRecovery and the other per-request options.`})}),(0,n.jsx)(a,{title:`Errors`,href:`/atomic/core/errors`,children:(0,n.jsx)(t.p,{children:`Everything that is not a 401.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};