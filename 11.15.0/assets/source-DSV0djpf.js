import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Library versions`,description:`Which version of each Sinequa library each Mint release line uses, which Angular it targets, and which of the surrounding projects are deprecated.`,icon:`GitBranch`},i=`

Mint is built on a handful of \`@sinequa/*\` libraries, and the line you are on decides which major of each
one you get. The two lines in use side by side are **11.14 on Angular 20** and **11.15 on Angular 22**.

<Callout type="info" title="State as of October 2026">
  \`package.json\` is the source of truth. This page shows the intended pairing for each line, and 11.15 is
  still being finalised: the versions you see in the repository while it is open can lag what is listed here.
</Callout>

## Versions per release line [#versions-per-release-line]

<TypeTable
  type="{
  &#x22;@sinequa/atomic&#x22;: {
    type: &#x22;2.7.0 on both lines&#x22;,
    description: &#x22;The Sinequa client. Latest release, shared by 11.14 and 11.15.&#x22;
  },
  &#x22;@sinequa/atomic-angular&#x22;: {
    type: &#x22;1.x → 2.x&#x22;,
    description: &#x22;Latest 1.x on 11.14, latest 2.x on 11.15.&#x22;
  },
  &#x22;@sinequa/galactik&#x22;: {
    type: &#x22;— → 2.x&#x22;,
    description: &#x22;The design system. Absent on 11.14, latest 2.x on 11.15.&#x22;
  },
  &#x22;@sinequa/ui&#x22;: {
    type: &#x22;1.x → —&#x22;,
    description: &#x22;Latest 1.x on 11.14. Not part of 11.15, where galactik replaces it.&#x22;
  },
  &#x22;@sinequa/assistant&#x22;: {
    type: &#x22;4.x → 4.x (deprecated)&#x22;,
    description:
      &#x22;Latest 4.x on both lines, but deprecated on 11.15. See [Reintegrate the assistant](../integration/reintegrate-assistant/index.mdx).&#x22;
  },
  &#x22;@sinequa/agent&#x22;: {
    type: &#x22;4.x → 5.x&#x22;,
    description: &#x22;Latest 4.x on 11.14, latest 5.x on 11.15.&#x22;
  },
  &#x22;@sinequa/agent-builder&#x22;: {
    type: &#x22;4.x → 5.x&#x22;,
    description: &#x22;Follows \`@sinequa/agent\`: latest 4.x on 11.14, latest 5.x on 11.15.&#x22;
  }
}"
/>

## Who depends on what [#who-depends-on-what]

On **11.14**, the two assistant clients depend on \`@sinequa/assistant\`, while the agent clients depend on
\`@sinequa/agent\` and \`@sinequa/agent-builder\`. The assistant and agent libraries in turn depend on the
core libraries.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 1063.0510833333333 619.1500000000001&#x22; width=&#x22;1063.0510833333333&#x22; height=&#x22;619.1500000000001&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<g class=&#x22;subgraph&#x22; data-id=&#x22;C1&#x22; data-label=&#x22;Applications and clients&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;8&#x22; width=&#x22;749.3069999999999&#x22; height=&#x22;96.9&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_group-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <rect x=&#x22;8&#x22; y=&#x22;8&#x22; width=&#x22;749.3069999999999&#x22; height=&#x22;28&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_group-hdr)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;20&#x22; y=&#x22;22&#x22; font-size=&#x22;12&#x22; font-weight=&#x22;600&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;4.199999999999999&#x22;>Applications and clients</text>
</g>
<g class=&#x22;subgraph&#x22; data-id=&#x22;P1&#x22; data-label=&#x22;Chat libraries&#x22;>
  <rect x=&#x22;482.73233333333326&#x22; y=&#x22;208.90000000000003&#x22; width=&#x22;332.071&#x22; height=&#x22;181.8&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_group-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <rect x=&#x22;482.73233333333326&#x22; y=&#x22;208.90000000000003&#x22; width=&#x22;332.071&#x22; height=&#x22;28&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_group-hdr)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;494.73233333333326&#x22; y=&#x22;222.90000000000003&#x22; font-size=&#x22;12&#x22; font-weight=&#x22;600&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;4.199999999999999&#x22;>Chat libraries</text>
</g>
<g class=&#x22;subgraph&#x22; data-id=&#x22;K1&#x22; data-label=&#x22;Core libraries&#x22;>
  <rect x=&#x22;661.5770833333332&#x22; y=&#x22;508.70000000000005&#x22; width=&#x22;393.47400000000005&#x22; height=&#x22;96.9&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_group-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <rect x=&#x22;661.5770833333332&#x22; y=&#x22;508.70000000000005&#x22; width=&#x22;393.47400000000005&#x22; height=&#x22;28&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_group-hdr)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;673.5770833333332&#x22; y=&#x22;522.7&#x22; font-size=&#x22;12&#x22; font-weight=&#x22;600&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;4.199999999999999&#x22;>Core libraries</text>
</g>
<polyline class=&#x22;edge&#x22; data-from=&#x22;M1&#x22; data-to=&#x22;AS1&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;114.11500000000001,70.45 306.42366666666663,70.45 306.42366666666663,271.35 498.73233333333326,271.35&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;M1&#x22; data-to=&#x22;AG1&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;114.11500000000001,70.45 306.42366666666663,70.45 306.42366666666663,356.25000000000006 657.6418333333334,356.25000000000006&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;M1&#x22; data-to=&#x22;A1&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;114.11500000000001,70.45 306.42366666666663,70.45 306.42366666666663,571.1500000000001 677.5770833333332,571.1500000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;M1&#x22; data-to=&#x22;AA1&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;114.11500000000001,70.45 306.42366666666663,70.45 306.42366666666663,571.1500000000001 806.9580833333332,571.1500000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;M1&#x22; data-to=&#x22;U1&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;114.11500000000001,70.45 306.42366666666663,70.45 306.42366666666663,571.1500000000001 971.1660833333333,571.1500000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;GA1&#x22; data-to=&#x22;AS1&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;237.568,70.45 473.2251666666666,70.45 473.2251666666666,271.35 498.73233333333326,271.35&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;WC1&#x22; data-to=&#x22;AS1&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;447.71799999999996,70.45 473.2251666666666,70.45 473.2251666666666,271.35 498.73233333333326,271.35&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D1&#x22; data-to=&#x22;AG1&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;542.2719999999999,70.45 588.6566666666666,70.45 588.6566666666666,356.25000000000006 657.6418333333334,356.25000000000006&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D1&#x22; data-to=&#x22;AB1&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;542.2719999999999,70.45 588.6566666666666,70.45 588.6566666666666,271.35 635.0413333333333,271.35&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;AW1&#x22; data-to=&#x22;AG1&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;621.9503333333332,88.9 621.9503333333332,104.9 621.9503333333332,126.90000000000002 624.0413333333333,126.90000000000002 624.0413333333333,208.90000000000003 624.0413333333333,301.80000000000007 689.1621666666666,301.80000000000007 689.1621666666666,337.80000000000007&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;AW1&#x22; data-to=&#x22;AB1&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;681.6286666666666,88.9 681.6286666666666,104.9 681.6286666666666,114.90000000000002 681.6286666666666,114.90000000000002 681.6286666666666,208.90000000000003 681.6286666666666,252.90000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;AS1&#x22; data-to=&#x22;A1&#x22; data-style=&#x22;dotted&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;614.0413333333332,271.35 635.8415833333333,271.35 635.8415833333333,571.1500000000001 677.5770833333332,571.1500000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; stroke-dasharray=&#x22;4 4&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;AS1&#x22; data-to=&#x22;AA1&#x22; data-style=&#x22;dotted&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;614.0413333333332,271.35 635.8415833333333,271.35 635.8415833333333,571.1500000000001 806.9580833333332,571.1500000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; stroke-dasharray=&#x22;4 4&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;AS1&#x22; data-to=&#x22;U1&#x22; data-style=&#x22;dotted&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;614.0413333333332,271.35 635.8415833333333,271.35 635.8415833333333,571.1500000000001 971.1660833333333,571.1500000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; stroke-dasharray=&#x22;4 4&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;AG1&#x22; data-to=&#x22;A1&#x22; data-style=&#x22;dotted&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;704.9223333333333,374.70000000000005 704.9223333333333,390.70000000000005 704.9223333333333,412.70000000000005 704.9223333333333,412.70000000000005 704.9223333333332,508.70000000000005 704.9223333333332,552.7&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; stroke-dasharray=&#x22;4 4&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;AG1&#x22; data-to=&#x22;AA1&#x22; data-style=&#x22;dotted&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;752.2028333333334,356.25000000000006 779.5804583333334,356.25000000000006 779.5804583333334,571.1500000000001 806.9580833333332,571.1500000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; stroke-dasharray=&#x22;4 4&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;AG1&#x22; data-to=&#x22;U1&#x22; data-style=&#x22;dotted&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;752.2028333333334,356.25000000000006 779.5804583333334,356.25000000000006 779.5804583333334,571.1500000000001 971.1660833333333,571.1500000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; stroke-dasharray=&#x22;4 4&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;AB1&#x22; data-to=&#x22;AG1&#x22; data-style=&#x22;dotted&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;704.9223333333333,289.80000000000007 704.9223333333333,337.80000000000007&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; stroke-dasharray=&#x22;4 4&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;AS1&#x22; data-to=&#x22;AG1&#x22; data-style=&#x22;dotted&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;614.0413333333332,271.35 635.8415833333333,271.35 635.8415833333333,356.25000000000006 657.6418333333334,356.25000000000006&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; stroke-dasharray=&#x22;4 4&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;node&#x22; data-id=&#x22;M1&#x22; data-label=&#x22;sba-mint&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;24&#x22; y=&#x22;52&#x22; width=&#x22;90.11500000000001&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;69.0575&#x22; y=&#x22;70.45&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>sba-mint</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;GA1&#x22; data-label=&#x22;sba-GenAI&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;134.115&#x22; y=&#x22;52&#x22; width=&#x22;103.453&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;185.8415&#x22; y=&#x22;70.45&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>sba-GenAI</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;WC1&#x22; data-label=&#x22;web-component-assistant&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;257.568&#x22; y=&#x22;52&#x22; width=&#x22;190.14999999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;352.643&#x22; y=&#x22;70.45&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>web-component-assistant</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D1&#x22; data-label=&#x22;Demo&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;467.71799999999996&#x22; y=&#x22;52&#x22; width=&#x22;74.554&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;504.99499999999995&#x22; y=&#x22;70.45&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Demo</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;AW1&#x22; data-label=&#x22;Agent Web Components&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;562.2719999999999&#x22; y=&#x22;52&#x22; width=&#x22;179.03499999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;651.7894999999999&#x22; y=&#x22;70.45&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Agent Web Components</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;AS1&#x22; data-label=&#x22;assistant 4.x&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;498.73233333333326&#x22; y=&#x22;252.90000000000003&#x22; width=&#x22;115.30900000000001&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;556.3868333333332&#x22; y=&#x22;271.35&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>assistant 4.x</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;AG1&#x22; data-label=&#x22;agent 4.x&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;657.6418333333334&#x22; y=&#x22;337.80000000000007&#x22; width=&#x22;94.561&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;704.9223333333333&#x22; y=&#x22;356.25000000000006&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>agent 4.x</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;AB1&#x22; data-label=&#x22;agent-builder 4.x&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;635.0413333333333&#x22; y=&#x22;252.90000000000003&#x22; width=&#x22;139.762&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;704.9223333333333&#x22; y=&#x22;271.35&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>agent-builder 4.x</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;A1&#x22; data-label=&#x22;atomic 2.7.0&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;677.5770833333332&#x22; y=&#x22;552.7&#x22; width=&#x22;109.381&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;732.2675833333333&#x22; y=&#x22;571.1500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>atomic 2.7.0</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;AA1&#x22; data-label=&#x22;atomic-angular 1.x&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;806.9580833333332&#x22; y=&#x22;552.7&#x22; width=&#x22;144.20800000000003&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;879.0620833333332&#x22; y=&#x22;571.1500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>atomic-angular 1.x</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;U1&#x22; data-label=&#x22;ui 1.x&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;971.1660833333333&#x22; y=&#x22;552.7&#x22; width=&#x22;67.88499999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;1005.1085833333333&#x22; y=&#x22;571.1500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>ui 1.x</text>
</g>
</svg>"
  chart="flowchart LR
  subgraph C1[&#x22;Applications and clients&#x22;]
    direction TB
    M1[&#x22;sba-mint&#x22;]
    GA1[&#x22;sba-GenAI&#x22;]
    WC1[&#x22;web-component-assistant&#x22;]
    D1[&#x22;Demo&#x22;]
    AW1[&#x22;Agent Web Components&#x22;]
  end
  subgraph P1[&#x22;Chat libraries&#x22;]
    direction TB
    AS1[&#x22;assistant 4.x&#x22;]
    AG1[&#x22;agent 4.x&#x22;]
    AB1[&#x22;agent-builder 4.x&#x22;]
  end
  subgraph K1[&#x22;Core libraries&#x22;]
    direction TB
    A1[&#x22;atomic 2.7.0&#x22;]
    AA1[&#x22;atomic-angular 1.x&#x22;]
    U1[&#x22;ui 1.x&#x22;]
  end
  M1 --> AS1
  M1 --> AG1
  M1 --> A1
  M1 --> AA1
  M1 --> U1
  GA1 --> AS1
  WC1 --> AS1
  D1 --> AG1
  D1 --> AB1
  AW1 --> AG1
  AW1 --> AB1
  AB1 -.-> AG1
  AS1 -.-> AG1
  AS1 -.-> A1
  AS1 -.-> AA1
  AS1 -.-> U1
  AG1 -.-> A1
  AG1 -.-> AA1
  AG1 -.-> U1"
/>

On **11.15**, Mint moves to galactik and drops \`@sinequa/ui\`. The assistant and both assistant clients are
deprecated.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 815.8224166666666 550.05&#x22; width=&#x22;815.8224166666666&#x22; height=&#x22;550.05&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<g class=&#x22;subgraph&#x22; data-id=&#x22;C2&#x22; data-label=&#x22;Applications and clients&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;8&#x22; width=&#x22;415.70399999999995&#x22; height=&#x22;210.70000000000002&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_group-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <rect x=&#x22;8&#x22; y=&#x22;8&#x22; width=&#x22;415.70399999999995&#x22; height=&#x22;28&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_group-hdr)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;20&#x22; y=&#x22;22&#x22; font-size=&#x22;12&#x22; font-weight=&#x22;600&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;4.199999999999999&#x22;>Applications and clients</text>
</g>
<g class=&#x22;subgraph&#x22; data-id=&#x22;P2&#x22; data-label=&#x22;Chat libraries&#x22;>
  <rect x=&#x22;308.3854166666667&#x22; y=&#x22;298.70000000000005&#x22; width=&#x22;499.43699999999995&#x22; height=&#x22;96.9&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_group-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <rect x=&#x22;308.3854166666667&#x22; y=&#x22;298.70000000000005&#x22; width=&#x22;499.43699999999995&#x22; height=&#x22;28&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_group-hdr)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;320.3854166666667&#x22; y=&#x22;312.70000000000005&#x22; font-size=&#x22;12&#x22; font-weight=&#x22;600&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;4.199999999999999&#x22;>Chat libraries</text>
</g>
<g class=&#x22;subgraph&#x22; data-id=&#x22;K2&#x22; data-label=&#x22;Core libraries&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;439.6&#x22; width=&#x22;437.93399999999997&#x22; height=&#x22;96.9&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_group-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <rect x=&#x22;8&#x22; y=&#x22;439.6&#x22; width=&#x22;437.93399999999997&#x22; height=&#x22;28&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_group-hdr)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;20&#x22; y=&#x22;453.6&#x22; font-size=&#x22;12&#x22; font-weight=&#x22;600&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;4.199999999999999&#x22;>Core libraries</text>
</g>
<polyline class=&#x22;edge&#x22; data-from=&#x22;M2&#x22; data-to=&#x22;AG2&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;114.11500000000001,184.25 128.9315,184.25 128.9315,361.15000000000003 323.2102083333333,361.15000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;M2&#x22; data-to=&#x22;AB2&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;114.11500000000001,184.25 128.9315,184.25 128.9315,361.15000000000003 438.94641666666666,361.15000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;M2&#x22; data-to=&#x22;A2&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;39.01916666666666,202.70000000000002 39.01916666666666,218.70000000000002 39.01916666666665,429.6 78.69050000000004,429.6 78.6905,439.6 78.6905,483.6&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;M2&#x22; data-to=&#x22;AA2&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;114.11500000000001,184.25 128.9315,184.25 128.9315,502.05 143.748,502.05&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;M2&#x22; data-to=&#x22;G2&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;114.11500000000001,184.25 128.9315,184.25 128.9315,502.05 323.2102083333333,502.05&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D2&#x22; data-to=&#x22;AS2&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;218.302,184.25 270.75610416666666,184.25 270.75610416666666,361.15000000000003 598.7084166666666,361.15000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D2&#x22; data-to=&#x22;AG2&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;218.302,184.25 270.75610416666666,184.25 270.75610416666666,361.15000000000003 323.2102083333333,361.15000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;AW2&#x22; data-to=&#x22;AG2&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;348.02566666666667,202.70000000000002 348.02566666666667,218.70000000000002 348.02566666666667,228.70000000000002 348.02566666666667,228.70000000000002 346.8504583333333,298.70000000000005 346.8504583333333,342.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;AW2&#x22; data-to=&#x22;AB2&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;288.3473333333333,202.70000000000002 288.3473333333333,218.70000000000002 288.3473333333333,240.70000000000002 485.53375,240.70000000000002 485.53375000000005,298.70000000000005 485.53375000000005,342.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;node&#x22; data-id=&#x22;M2&#x22; data-label=&#x22;sba-mint&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;24&#x22; y=&#x22;165.8&#x22; width=&#x22;90.11500000000001&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;69.0575&#x22; y=&#x22;184.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>sba-mint</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D2&#x22; data-label=&#x22;Demo&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;143.748&#x22; y=&#x22;165.8&#x22; width=&#x22;74.554&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;181.02499999999998&#x22; y=&#x22;184.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Demo</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;AW2&#x22; data-label=&#x22;Agent Web Components&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;228.669&#x22; y=&#x22;165.8&#x22; width=&#x22;179.03499999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;318.1865&#x22; y=&#x22;184.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Agent Web Components</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;GA2&#x22; data-label=&#x22;sba-GenAI (deprecated)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;24&#x22; y=&#x22;52&#x22; width=&#x22;181.25799999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;114.62899999999999&#x22; y=&#x22;70.45&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>sba-GenAI (deprecated)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;WC2&#x22; data-label=&#x22;web-component-assistant (deprecated)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;24&#x22; y=&#x22;108.9&#x22; width=&#x22;267.9549999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;157.97749999999996&#x22; y=&#x22;127.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>web-component-assistant (deprecated)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;AS2&#x22; data-label=&#x22;assistant 4.x (deprecated)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;598.7084166666666&#x22; y=&#x22;342.70000000000005&#x22; width=&#x22;193.11399999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;695.2654166666666&#x22; y=&#x22;361.15000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>assistant 4.x (deprecated)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;AG2&#x22; data-label=&#x22;agent 5.x&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;323.2102083333333&#x22; y=&#x22;342.70000000000005&#x22; width=&#x22;94.561&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;370.4907083333333&#x22; y=&#x22;361.15000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>agent 5.x</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;AB2&#x22; data-label=&#x22;agent-builder 5.x&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;438.94641666666666&#x22; y=&#x22;342.70000000000005&#x22; width=&#x22;139.762&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;508.82741666666664&#x22; y=&#x22;361.15000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>agent-builder 5.x</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;A2&#x22; data-label=&#x22;atomic 2.7.0&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;24&#x22; y=&#x22;483.6&#x22; width=&#x22;109.381&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;78.6905&#x22; y=&#x22;502.05&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>atomic 2.7.0</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;AA2&#x22; data-label=&#x22;atomic-angular 2.x&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;143.748&#x22; y=&#x22;483.6&#x22; width=&#x22;148.654&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;218.075&#x22; y=&#x22;502.05&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>atomic-angular 2.x</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;G2&#x22; data-label=&#x22;galactik 2.x&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;323.2102083333333&#x22; y=&#x22;483.6&#x22; width=&#x22;107.89900000000002&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;377.1597083333333&#x22; y=&#x22;502.05&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>galactik 2.x</text>
</g>
</svg>"
  chart="flowchart LR
  subgraph C2[&#x22;Applications and clients&#x22;]
    direction TB
    M2[&#x22;sba-mint&#x22;]
    D2[&#x22;Demo&#x22;]
    AW2[&#x22;Agent Web Components&#x22;]
    GA2[&#x22;sba-GenAI (deprecated)&#x22;]
    WC2[&#x22;web-component-assistant (deprecated)&#x22;]
  end
  subgraph P2[&#x22;Chat libraries&#x22;]
    direction TB
    AS2[&#x22;assistant 4.x (deprecated)&#x22;]
    AG2[&#x22;agent 5.x&#x22;]
    AB2[&#x22;agent-builder 5.x&#x22;]
  end
  subgraph K2[&#x22;Core libraries&#x22;]
    direction TB
    A2[&#x22;atomic 2.7.0&#x22;]
    AA2[&#x22;atomic-angular 2.x&#x22;]
    G2[&#x22;galactik 2.x&#x22;]
  end
  M2 --> AG2
  M2 --> AB2
  M2 --> A2
  M2 --> AA2
  M2 --> G2
  D2 --> AS2
  D2 --> AG2
  AW2 --> AG2
  AW2 --> AB2"
/>

<Callout type="warn" title="Deprecated on 11.15">
  \`sba-GenAI\`, \`web-component-assistant\` and \`@sinequa/assistant\` are deprecated on 11.15. New work targets
  \`@sinequa/agent\` and \`@sinequa/agent-builder\`.
</Callout>

## What's next [#whats-next]

<Cards>
  <Card title="Install and run" href="/mint/start/install-and-run">
    The Node and npm versions that go with Angular 22.
  </Card>

  <Card title="Dependencies" href="/mint/contributing/dependencies">
    How these libraries are installed, and the commands that quietly undo it.
  </Card>

  <Card title="Branches and releases" href="/mint/contributing/branches-and-releases">
    The release lines these versions belong to.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"Mint is built on a handful of `@sinequa/*` libraries, and the line you are on decides which major of each\none you get. The two lines in use side by side are **11.14 on Angular 20** and **11.15 on Angular 22**."},{heading:void 0,content:"`package.json` is the source of truth. This page shows the intended pairing for each line, and 11.15 is\nstill being finalised: the versions you see in the repository while it is open can lag what is listed here."},{heading:`versions-per-release-line`,content:`<TypeTable
  type="{
  &#x22;@sinequa/atomic&#x22;: {
    type: &#x22;2.7.0 on both lines&#x22;,
    description: &#x22;The Sinequa client. Latest release, shared by 11.14 and 11.15.&#x22;
  },
  &#x22;@sinequa/atomic-angular&#x22;: {
    type: &#x22;1.x → 2.x&#x22;,
    description: &#x22;Latest 1.x on 11.14, latest 2.x on 11.15.&#x22;
  },
  &#x22;@sinequa/galactik&#x22;: {
    type: &#x22;— → 2.x&#x22;,
    description: &#x22;The design system. Absent on 11.14, latest 2.x on 11.15.&#x22;
  },
  &#x22;@sinequa/ui&#x22;: {
    type: &#x22;1.x → —&#x22;,
    description: &#x22;Latest 1.x on 11.14. Not part of 11.15, where galactik replaces it.&#x22;
  },
  &#x22;@sinequa/assistant&#x22;: {
    type: &#x22;4.x → 4.x (deprecated)&#x22;,
    description:
      &#x22;Latest 4.x on both lines, but deprecated on 11.15. See [Reintegrate the assistant](../integration/reintegrate-assistant/index.mdx).&#x22;
  },
  &#x22;@sinequa/agent&#x22;: {
    type: &#x22;4.x → 5.x&#x22;,
    description: &#x22;Latest 4.x on 11.14, latest 5.x on 11.15.&#x22;
  },
  &#x22;@sinequa/agent-builder&#x22;: {
    type: &#x22;4.x → 5.x&#x22;,
    description: &#x22;Follows \`@sinequa/agent\`: latest 4.x on 11.14, latest 5.x on 11.15.&#x22;
  }
}"
/>`},{heading:`who-depends-on-what`,content:"On **11.14**, the two assistant clients depend on `@sinequa/assistant`, while the agent clients depend on\n`@sinequa/agent` and `@sinequa/agent-builder`. The assistant and agent libraries in turn depend on the\ncore libraries."},{heading:`who-depends-on-what`,content:"On **11.15**, Mint moves to galactik and drops `@sinequa/ui`. The assistant and both assistant clients are\ndeprecated."},{heading:`who-depends-on-what`,content:"`sba-GenAI`, `web-component-assistant` and `@sinequa/assistant` are deprecated on 11.15. New work targets\n`@sinequa/agent` and `@sinequa/agent-builder`."},{heading:`whats-next`,content:`The Node and npm versions that go with Angular 22.`},{heading:`whats-next`,content:`How these libraries are installed, and the commands that quietly undo it.`},{heading:`whats-next`,content:`The release lines these versions belong to.`}],headings:[{id:`versions-per-release-line`,content:`Versions per release line`},{id:`who-depends-on-what`,content:`Who depends on what`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#versions-per-release-line`,title:(0,n.jsx)(n.Fragment,{children:`Versions per release line`})},{depth:2,url:`#who-depends-on-what`,title:(0,n.jsx)(n.Fragment,{children:`Who depends on what`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,p:`p`,strong:`strong`,...e.components},{Callout:r,Card:i,Cards:a,Mermaid:o,TypeTable:s}=t;return r||l(`Callout`,!0),i||l(`Card`,!0),a||l(`Cards`,!0),o||l(`Mermaid`,!0),s||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`Mint is built on a handful of `,(0,n.jsx)(t.code,{children:`@sinequa/*`}),` libraries, and the line you are on decides which major of each
one you get. The two lines in use side by side are `,(0,n.jsx)(t.strong,{children:`11.14 on Angular 20`}),` and `,(0,n.jsx)(t.strong,{children:`11.15 on Angular 22`}),`.`]}),`
`,(0,n.jsx)(r,{type:`info`,title:`State as of October 2026`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`package.json`}),` is the source of truth. This page shows the intended pairing for each line, and 11.15 is
still being finalised: the versions you see in the repository while it is open can lag what is listed here.`]})}),`
`,(0,n.jsx)(t.h2,{id:`versions-per-release-line`,children:`Versions per release line`}),`
`,(0,n.jsx)(s,{type:{"@sinequa/atomic":{type:`2.7.0 on both lines`,description:`The Sinequa client. Latest release, shared by 11.14 and 11.15.`},"@sinequa/atomic-angular":{type:`1.x → 2.x`,description:`Latest 1.x on 11.14, latest 2.x on 11.15.`},"@sinequa/galactik":{type:`— → 2.x`,description:`The design system. Absent on 11.14, latest 2.x on 11.15.`},"@sinequa/ui":{type:`1.x → —`,description:`Latest 1.x on 11.14. Not part of 11.15, where galactik replaces it.`},"@sinequa/assistant":{type:`4.x → 4.x (deprecated)`,description:`Latest 4.x on both lines, but deprecated on 11.15. See [Reintegrate the assistant](../integration/reintegrate-assistant/index.mdx).`},"@sinequa/agent":{type:`4.x → 5.x`,description:`Latest 4.x on 11.14, latest 5.x on 11.15.`},"@sinequa/agent-builder":{type:`4.x → 5.x`,description:"Follows `@sinequa/agent`: latest 4.x on 11.14, latest 5.x on 11.15."}}}),`
`,(0,n.jsx)(t.h2,{id:`who-depends-on-what`,children:`Who depends on what`}),`
`,(0,n.jsxs)(t.p,{children:[`On `,(0,n.jsx)(t.strong,{children:`11.14`}),`, the two assistant clients depend on `,(0,n.jsx)(t.code,{children:`@sinequa/assistant`}),`, while the agent clients depend on
`,(0,n.jsx)(t.code,{children:`@sinequa/agent`}),` and `,(0,n.jsx)(t.code,{children:`@sinequa/agent-builder`}),`. The assistant and agent libraries in turn depend on the
core libraries.`]}),`
`,(0,n.jsx)(o,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1063.0510833333333 619.1500000000001" width="1063.0510833333333" height="619.1500000000001" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<g class="subgraph" data-id="C1" data-label="Applications and clients">
  <rect x="8" y="8" width="749.3069999999999" height="96.9" rx="0" ry="0" fill="var(--_group-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <rect x="8" y="8" width="749.3069999999999" height="28" rx="0" ry="0" fill="var(--_group-hdr)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="20" y="22" font-size="12" font-weight="600" fill="var(--_text-sec)" dy="4.199999999999999">Applications and clients</text>
</g>
<g class="subgraph" data-id="P1" data-label="Chat libraries">
  <rect x="482.73233333333326" y="208.90000000000003" width="332.071" height="181.8" rx="0" ry="0" fill="var(--_group-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <rect x="482.73233333333326" y="208.90000000000003" width="332.071" height="28" rx="0" ry="0" fill="var(--_group-hdr)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="494.73233333333326" y="222.90000000000003" font-size="12" font-weight="600" fill="var(--_text-sec)" dy="4.199999999999999">Chat libraries</text>
</g>
<g class="subgraph" data-id="K1" data-label="Core libraries">
  <rect x="661.5770833333332" y="508.70000000000005" width="393.47400000000005" height="96.9" rx="0" ry="0" fill="var(--_group-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <rect x="661.5770833333332" y="508.70000000000005" width="393.47400000000005" height="28" rx="0" ry="0" fill="var(--_group-hdr)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="673.5770833333332" y="522.7" font-size="12" font-weight="600" fill="var(--_text-sec)" dy="4.199999999999999">Core libraries</text>
</g>
<polyline class="edge" data-from="M1" data-to="AS1" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="114.11500000000001,70.45 306.42366666666663,70.45 306.42366666666663,271.35 498.73233333333326,271.35" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="M1" data-to="AG1" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="114.11500000000001,70.45 306.42366666666663,70.45 306.42366666666663,356.25000000000006 657.6418333333334,356.25000000000006" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="M1" data-to="A1" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="114.11500000000001,70.45 306.42366666666663,70.45 306.42366666666663,571.1500000000001 677.5770833333332,571.1500000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="M1" data-to="AA1" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="114.11500000000001,70.45 306.42366666666663,70.45 306.42366666666663,571.1500000000001 806.9580833333332,571.1500000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="M1" data-to="U1" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="114.11500000000001,70.45 306.42366666666663,70.45 306.42366666666663,571.1500000000001 971.1660833333333,571.1500000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="GA1" data-to="AS1" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="237.568,70.45 473.2251666666666,70.45 473.2251666666666,271.35 498.73233333333326,271.35" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="WC1" data-to="AS1" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="447.71799999999996,70.45 473.2251666666666,70.45 473.2251666666666,271.35 498.73233333333326,271.35" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D1" data-to="AG1" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="542.2719999999999,70.45 588.6566666666666,70.45 588.6566666666666,356.25000000000006 657.6418333333334,356.25000000000006" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D1" data-to="AB1" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="542.2719999999999,70.45 588.6566666666666,70.45 588.6566666666666,271.35 635.0413333333333,271.35" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="AW1" data-to="AG1" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="621.9503333333332,88.9 621.9503333333332,104.9 621.9503333333332,126.90000000000002 624.0413333333333,126.90000000000002 624.0413333333333,208.90000000000003 624.0413333333333,301.80000000000007 689.1621666666666,301.80000000000007 689.1621666666666,337.80000000000007" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="AW1" data-to="AB1" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="681.6286666666666,88.9 681.6286666666666,104.9 681.6286666666666,114.90000000000002 681.6286666666666,114.90000000000002 681.6286666666666,208.90000000000003 681.6286666666666,252.90000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="AS1" data-to="A1" data-style="dotted" data-arrow-start="false" data-arrow-end="true" points="614.0413333333332,271.35 635.8415833333333,271.35 635.8415833333333,571.1500000000001 677.5770833333332,571.1500000000001" fill="none" stroke="var(--_line)" stroke-width="1" stroke-dasharray="4 4" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="AS1" data-to="AA1" data-style="dotted" data-arrow-start="false" data-arrow-end="true" points="614.0413333333332,271.35 635.8415833333333,271.35 635.8415833333333,571.1500000000001 806.9580833333332,571.1500000000001" fill="none" stroke="var(--_line)" stroke-width="1" stroke-dasharray="4 4" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="AS1" data-to="U1" data-style="dotted" data-arrow-start="false" data-arrow-end="true" points="614.0413333333332,271.35 635.8415833333333,271.35 635.8415833333333,571.1500000000001 971.1660833333333,571.1500000000001" fill="none" stroke="var(--_line)" stroke-width="1" stroke-dasharray="4 4" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="AG1" data-to="A1" data-style="dotted" data-arrow-start="false" data-arrow-end="true" points="704.9223333333333,374.70000000000005 704.9223333333333,390.70000000000005 704.9223333333333,412.70000000000005 704.9223333333333,412.70000000000005 704.9223333333332,508.70000000000005 704.9223333333332,552.7" fill="none" stroke="var(--_line)" stroke-width="1" stroke-dasharray="4 4" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="AG1" data-to="AA1" data-style="dotted" data-arrow-start="false" data-arrow-end="true" points="752.2028333333334,356.25000000000006 779.5804583333334,356.25000000000006 779.5804583333334,571.1500000000001 806.9580833333332,571.1500000000001" fill="none" stroke="var(--_line)" stroke-width="1" stroke-dasharray="4 4" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="AG1" data-to="U1" data-style="dotted" data-arrow-start="false" data-arrow-end="true" points="752.2028333333334,356.25000000000006 779.5804583333334,356.25000000000006 779.5804583333334,571.1500000000001 971.1660833333333,571.1500000000001" fill="none" stroke="var(--_line)" stroke-width="1" stroke-dasharray="4 4" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="AB1" data-to="AG1" data-style="dotted" data-arrow-start="false" data-arrow-end="true" points="704.9223333333333,289.80000000000007 704.9223333333333,337.80000000000007" fill="none" stroke="var(--_line)" stroke-width="1" stroke-dasharray="4 4" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="AS1" data-to="AG1" data-style="dotted" data-arrow-start="false" data-arrow-end="true" points="614.0413333333332,271.35 635.8415833333333,271.35 635.8415833333333,356.25000000000006 657.6418333333334,356.25000000000006" fill="none" stroke="var(--_line)" stroke-width="1" stroke-dasharray="4 4" marker-end="url(#arrowhead)" />
<g class="node" data-id="M1" data-label="sba-mint" data-shape="rectangle">
  <rect x="24" y="52" width="90.11500000000001" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="69.0575" y="70.45" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">sba-mint</text>
</g>
<g class="node" data-id="GA1" data-label="sba-GenAI" data-shape="rectangle">
  <rect x="134.115" y="52" width="103.453" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="185.8415" y="70.45" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">sba-GenAI</text>
</g>
<g class="node" data-id="WC1" data-label="web-component-assistant" data-shape="rectangle">
  <rect x="257.568" y="52" width="190.14999999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="352.643" y="70.45" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">web-component-assistant</text>
</g>
<g class="node" data-id="D1" data-label="Demo" data-shape="rectangle">
  <rect x="467.71799999999996" y="52" width="74.554" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="504.99499999999995" y="70.45" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Demo</text>
</g>
<g class="node" data-id="AW1" data-label="Agent Web Components" data-shape="rectangle">
  <rect x="562.2719999999999" y="52" width="179.03499999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="651.7894999999999" y="70.45" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Agent Web Components</text>
</g>
<g class="node" data-id="AS1" data-label="assistant 4.x" data-shape="rectangle">
  <rect x="498.73233333333326" y="252.90000000000003" width="115.30900000000001" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="556.3868333333332" y="271.35" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">assistant 4.x</text>
</g>
<g class="node" data-id="AG1" data-label="agent 4.x" data-shape="rectangle">
  <rect x="657.6418333333334" y="337.80000000000007" width="94.561" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="704.9223333333333" y="356.25000000000006" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">agent 4.x</text>
</g>
<g class="node" data-id="AB1" data-label="agent-builder 4.x" data-shape="rectangle">
  <rect x="635.0413333333333" y="252.90000000000003" width="139.762" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="704.9223333333333" y="271.35" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">agent-builder 4.x</text>
</g>
<g class="node" data-id="A1" data-label="atomic 2.7.0" data-shape="rectangle">
  <rect x="677.5770833333332" y="552.7" width="109.381" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="732.2675833333333" y="571.1500000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">atomic 2.7.0</text>
</g>
<g class="node" data-id="AA1" data-label="atomic-angular 1.x" data-shape="rectangle">
  <rect x="806.9580833333332" y="552.7" width="144.20800000000003" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="879.0620833333332" y="571.1500000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">atomic-angular 1.x</text>
</g>
<g class="node" data-id="U1" data-label="ui 1.x" data-shape="rectangle">
  <rect x="971.1660833333333" y="552.7" width="67.88499999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="1005.1085833333333" y="571.1500000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">ui 1.x</text>
</g>
</svg>`,chart:`flowchart LR
  subgraph C1["Applications and clients"]
    direction TB
    M1["sba-mint"]
    GA1["sba-GenAI"]
    WC1["web-component-assistant"]
    D1["Demo"]
    AW1["Agent Web Components"]
  end
  subgraph P1["Chat libraries"]
    direction TB
    AS1["assistant 4.x"]
    AG1["agent 4.x"]
    AB1["agent-builder 4.x"]
  end
  subgraph K1["Core libraries"]
    direction TB
    A1["atomic 2.7.0"]
    AA1["atomic-angular 1.x"]
    U1["ui 1.x"]
  end
  M1 --> AS1
  M1 --> AG1
  M1 --> A1
  M1 --> AA1
  M1 --> U1
  GA1 --> AS1
  WC1 --> AS1
  D1 --> AG1
  D1 --> AB1
  AW1 --> AG1
  AW1 --> AB1
  AB1 -.-> AG1
  AS1 -.-> AG1
  AS1 -.-> A1
  AS1 -.-> AA1
  AS1 -.-> U1
  AG1 -.-> A1
  AG1 -.-> AA1
  AG1 -.-> U1`}),`
`,(0,n.jsxs)(t.p,{children:[`On `,(0,n.jsx)(t.strong,{children:`11.15`}),`, Mint moves to galactik and drops `,(0,n.jsx)(t.code,{children:`@sinequa/ui`}),`. The assistant and both assistant clients are
deprecated.`]}),`
`,(0,n.jsx)(o,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 815.8224166666666 550.05" width="815.8224166666666" height="550.05" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<g class="subgraph" data-id="C2" data-label="Applications and clients">
  <rect x="8" y="8" width="415.70399999999995" height="210.70000000000002" rx="0" ry="0" fill="var(--_group-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <rect x="8" y="8" width="415.70399999999995" height="28" rx="0" ry="0" fill="var(--_group-hdr)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="20" y="22" font-size="12" font-weight="600" fill="var(--_text-sec)" dy="4.199999999999999">Applications and clients</text>
</g>
<g class="subgraph" data-id="P2" data-label="Chat libraries">
  <rect x="308.3854166666667" y="298.70000000000005" width="499.43699999999995" height="96.9" rx="0" ry="0" fill="var(--_group-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <rect x="308.3854166666667" y="298.70000000000005" width="499.43699999999995" height="28" rx="0" ry="0" fill="var(--_group-hdr)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="320.3854166666667" y="312.70000000000005" font-size="12" font-weight="600" fill="var(--_text-sec)" dy="4.199999999999999">Chat libraries</text>
</g>
<g class="subgraph" data-id="K2" data-label="Core libraries">
  <rect x="8" y="439.6" width="437.93399999999997" height="96.9" rx="0" ry="0" fill="var(--_group-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <rect x="8" y="439.6" width="437.93399999999997" height="28" rx="0" ry="0" fill="var(--_group-hdr)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="20" y="453.6" font-size="12" font-weight="600" fill="var(--_text-sec)" dy="4.199999999999999">Core libraries</text>
</g>
<polyline class="edge" data-from="M2" data-to="AG2" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="114.11500000000001,184.25 128.9315,184.25 128.9315,361.15000000000003 323.2102083333333,361.15000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="M2" data-to="AB2" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="114.11500000000001,184.25 128.9315,184.25 128.9315,361.15000000000003 438.94641666666666,361.15000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="M2" data-to="A2" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="39.01916666666666,202.70000000000002 39.01916666666666,218.70000000000002 39.01916666666665,429.6 78.69050000000004,429.6 78.6905,439.6 78.6905,483.6" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="M2" data-to="AA2" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="114.11500000000001,184.25 128.9315,184.25 128.9315,502.05 143.748,502.05" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="M2" data-to="G2" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="114.11500000000001,184.25 128.9315,184.25 128.9315,502.05 323.2102083333333,502.05" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D2" data-to="AS2" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="218.302,184.25 270.75610416666666,184.25 270.75610416666666,361.15000000000003 598.7084166666666,361.15000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D2" data-to="AG2" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="218.302,184.25 270.75610416666666,184.25 270.75610416666666,361.15000000000003 323.2102083333333,361.15000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="AW2" data-to="AG2" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="348.02566666666667,202.70000000000002 348.02566666666667,218.70000000000002 348.02566666666667,228.70000000000002 348.02566666666667,228.70000000000002 346.8504583333333,298.70000000000005 346.8504583333333,342.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="AW2" data-to="AB2" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="288.3473333333333,202.70000000000002 288.3473333333333,218.70000000000002 288.3473333333333,240.70000000000002 485.53375,240.70000000000002 485.53375000000005,298.70000000000005 485.53375000000005,342.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="node" data-id="M2" data-label="sba-mint" data-shape="rectangle">
  <rect x="24" y="165.8" width="90.11500000000001" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="69.0575" y="184.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">sba-mint</text>
</g>
<g class="node" data-id="D2" data-label="Demo" data-shape="rectangle">
  <rect x="143.748" y="165.8" width="74.554" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="181.02499999999998" y="184.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Demo</text>
</g>
<g class="node" data-id="AW2" data-label="Agent Web Components" data-shape="rectangle">
  <rect x="228.669" y="165.8" width="179.03499999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="318.1865" y="184.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Agent Web Components</text>
</g>
<g class="node" data-id="GA2" data-label="sba-GenAI (deprecated)" data-shape="rectangle">
  <rect x="24" y="52" width="181.25799999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="114.62899999999999" y="70.45" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">sba-GenAI (deprecated)</text>
</g>
<g class="node" data-id="WC2" data-label="web-component-assistant (deprecated)" data-shape="rectangle">
  <rect x="24" y="108.9" width="267.9549999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="157.97749999999996" y="127.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">web-component-assistant (deprecated)</text>
</g>
<g class="node" data-id="AS2" data-label="assistant 4.x (deprecated)" data-shape="rectangle">
  <rect x="598.7084166666666" y="342.70000000000005" width="193.11399999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="695.2654166666666" y="361.15000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">assistant 4.x (deprecated)</text>
</g>
<g class="node" data-id="AG2" data-label="agent 5.x" data-shape="rectangle">
  <rect x="323.2102083333333" y="342.70000000000005" width="94.561" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="370.4907083333333" y="361.15000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">agent 5.x</text>
</g>
<g class="node" data-id="AB2" data-label="agent-builder 5.x" data-shape="rectangle">
  <rect x="438.94641666666666" y="342.70000000000005" width="139.762" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="508.82741666666664" y="361.15000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">agent-builder 5.x</text>
</g>
<g class="node" data-id="A2" data-label="atomic 2.7.0" data-shape="rectangle">
  <rect x="24" y="483.6" width="109.381" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="78.6905" y="502.05" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">atomic 2.7.0</text>
</g>
<g class="node" data-id="AA2" data-label="atomic-angular 2.x" data-shape="rectangle">
  <rect x="143.748" y="483.6" width="148.654" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="218.075" y="502.05" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">atomic-angular 2.x</text>
</g>
<g class="node" data-id="G2" data-label="galactik 2.x" data-shape="rectangle">
  <rect x="323.2102083333333" y="483.6" width="107.89900000000002" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="377.1597083333333" y="502.05" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">galactik 2.x</text>
</g>
</svg>`,chart:`flowchart LR
  subgraph C2["Applications and clients"]
    direction TB
    M2["sba-mint"]
    D2["Demo"]
    AW2["Agent Web Components"]
    GA2["sba-GenAI (deprecated)"]
    WC2["web-component-assistant (deprecated)"]
  end
  subgraph P2["Chat libraries"]
    direction TB
    AS2["assistant 4.x (deprecated)"]
    AG2["agent 5.x"]
    AB2["agent-builder 5.x"]
  end
  subgraph K2["Core libraries"]
    direction TB
    A2["atomic 2.7.0"]
    AA2["atomic-angular 2.x"]
    G2["galactik 2.x"]
  end
  M2 --> AG2
  M2 --> AB2
  M2 --> A2
  M2 --> AA2
  M2 --> G2
  D2 --> AS2
  D2 --> AG2
  AW2 --> AG2
  AW2 --> AB2`}),`
`,(0,n.jsx)(r,{type:`warn`,title:`Deprecated on 11.15`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`sba-GenAI`}),`, `,(0,n.jsx)(t.code,{children:`web-component-assistant`}),` and `,(0,n.jsx)(t.code,{children:`@sinequa/assistant`}),` are deprecated on 11.15. New work targets
`,(0,n.jsx)(t.code,{children:`@sinequa/agent`}),` and `,(0,n.jsx)(t.code,{children:`@sinequa/agent-builder`}),`.`]})}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(a,{children:[(0,n.jsx)(i,{title:`Install and run`,href:`/mint/start/install-and-run`,children:(0,n.jsx)(t.p,{children:`The Node and npm versions that go with Angular 22.`})}),(0,n.jsx)(i,{title:`Dependencies`,href:`/mint/contributing/dependencies`,children:(0,n.jsx)(t.p,{children:`How these libraries are installed, and the commands that quietly undo it.`})}),(0,n.jsx)(i,{title:`Branches and releases`,href:`/mint/contributing/branches-and-releases`,children:(0,n.jsx)(t.p,{children:`The release lines these versions belong to.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};