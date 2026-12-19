import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Avatar`,description:`Represent a user or entity as a picture or initials, with an automatic fallback when the image hasn't loaded yet or fails to load.`,icon:`CircleUserRound`},i=`

\`Avatar\` represents a user or entity as a picture or initials, switching between the two automatically as the
image loads, fails, or is absent — no manual state handling required. It is composed of the \`Avatar\`
container plus two projected sub-components, \`AvatarImage\` and \`AvatarFallback\`.

## Minimal example [#minimal-example]

<CodeSample id="avatar-basic" title="Picture with an initials fallback">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { AvatarComponent, AvatarImageComponent, AvatarFallbackComponent } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [AvatarComponent, AvatarImageComponent, AvatarFallbackComponent],
      template: \`
        <avatar size="large">
          <AvatarImage src="https://i.pravatar.cc/150?img=12" alt="Jane Doe" />
          <AvatarFallback>JD</AvatarFallback>
        </avatar>
      \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

\`AvatarImage\` preloads its \`src\` through an off-DOM \`Image()\` probe before anything renders, so there is never
a layout-shifting broken-image icon. \`AvatarFallback\` is shown until that probe resolves, and stays shown
permanently if it fails — or if there is no \`AvatarImage\` at all, for an initials-only avatar.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 1126.0393333333334 779.9&#x22; width=&#x22;1126.0393333333334&#x22; height=&#x22;779.9&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;Avatar&#x22; data-to=&#x22;AvatarImage&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;contentChild&#x22; points=&#x22;457.7288,44.900000000000006 457.7288,56.900000000000006 155.46350000000007,56.900000000000006 155.46349999999995,149.20000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Avatar&#x22; data-to=&#x22;AvatarFallback&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;contentChild&#x22; points=&#x22;474.12159999999994,44.900000000000006 474.12159999999994,149.2000000000001 407.137,149.2000000000001 407.137,442.5000000000001 460.0123333333333,442.5000000000001 460.0123333333333,454.5000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Avatar&#x22; data-to=&#x22;Ref&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;provides AVATAR_REF&#x22; points=&#x22;490.51439999999997,44.900000000000006 490.51439999999997,80.90000000000009 557.499,80.90000000000009 557.499,149.20000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Ref&#x22; data-to=&#x22;AvatarFallback&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;inject(AVATAR_REF, optional)&#x22; points=&#x22;557.499,326.20000000000005 557.499,442.5000000000001 504.6236666666666,442.5000000000001 504.6236666666666,454.5000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;AvatarFallback&#x22; data-to=&#x22;Resolved&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;size()/fill()/scheme() ?? avatar?.size()/fill()/scheme() ?? hardcoded default&#x22; points=&#x22;482.318,491.4000000000001 482.318,607.7&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;AvatarImage&#x22; data-to=&#x22;Probe&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;creates off-DOM probe&#x22; points=&#x22;155.46349999999995,186.10000000000008 155.46350000000007,290.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Probe&#x22; data-to=&#x22;StatusLoaded&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;onload&#x22; points=&#x22;126.79683333333344,462.40000000000003 126.79683333333344,498.40000000000003 75.65800000000002,498.40000000000003 75.65800000000002,578.7&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Probe&#x22; data-to=&#x22;StatusError&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;onerror&#x22; points=&#x22;184.1301666666667,462.40000000000003 184.1301666666667,527.4000000000001 235.269,527.4000000000001 235.269,607.7&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;StatusLoaded&#x22; data-to=&#x22;Img&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;renders&#x22; points=&#x22;75.65800000000002,615.6 75.65800000000002,731.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Avatar&#x22; data-to=&#x22;Decision&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;effect(): status()==='loaded'?&#x22; points=&#x22;506.9072,44.900000000000006 506.9072,56.90000000000012 864.2423333333334,56.90000000000012 864.2423333333334,149.20000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Decision&#x22; data-to=&#x22;HideFallback&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;845.3466666666667,243.6783333333334 845.3466666666667,374.2000000000001 731.0848333333333,374.2000000000001 731.0848333333333,454.5000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Decision&#x22; data-to=&#x22;ShowFallback&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no loading/error&#x22; points=&#x22;883.138,243.6783333333334 883.138,262.5740000000001 997.3998333333334,262.5740000000001 997.3998333333334,342.87400000000014&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;ShowFallback&#x22; data-to=&#x22;Span&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;renders&#x22; points=&#x22;997.3998333333334,379.7740000000001 997.3998333333334,496.0740000000002&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Avatar&#x22; data-to=&#x22;AvatarImage&#x22; data-label=&#x22;contentChild&#x22;>
  <rect x=&#x22;117.46350000000007&#x22; y=&#x22;63.90000000000001&#x22; width=&#x22;75.86200000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;155.39450000000008&#x22; y=&#x22;79.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>contentChild</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Avatar&#x22; data-to=&#x22;AvatarFallback&#x22; data-label=&#x22;contentChild&#x22;>
  <rect x=&#x22;369.137&#x22; y=&#x22;381.2000000000001&#x22; width=&#x22;75.86200000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;407.068&#x22; y=&#x22;396.3500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>contentChild</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Avatar&#x22; data-to=&#x22;Ref&#x22; data-label=&#x22;provides AVATAR_REF&#x22;>
  <rect x=&#x22;490.999&#x22; y=&#x22;87.90000000000009&#x22; width=&#x22;132.29199999999997&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;557.145&#x22; y=&#x22;103.0500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>provides AVATAR_REF</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Ref&#x22; data-to=&#x22;AvatarFallback&#x22; data-label=&#x22;inject(AVATAR_REF, optional)&#x22;>
  <rect x=&#x22;477.499&#x22; y=&#x22;381.2000000000001&#x22; width=&#x22;159.61599999999999&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;557.307&#x22; y=&#x22;396.3500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>inject(AVATAR_REF, optional)</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;AvatarFallback&#x22; data-to=&#x22;Resolved&#x22; data-label=&#x22;size()/fill()/scheme() ?? avatar?.size()/fill()/scheme() ?? hardcoded default&#x22;>
  <rect x=&#x22;305.318&#x22; y=&#x22;534.4000000000001&#x22; width=&#x22;353.2599999999999&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;481.9479999999999&#x22; y=&#x22;549.5500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>size()/fill()/scheme() ?? avatar?.size()/fill()/scheme() ?? hardcoded default</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;AvatarImage&#x22; data-to=&#x22;Probe&#x22; data-label=&#x22;creates off-DOM probe&#x22;>
  <rect x=&#x22;93.46350000000007&#x22; y=&#x22;217.10000000000002&#x22; width=&#x22;123.38200000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;155.15450000000007&#x22; y=&#x22;232.25000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>creates off-DOM probe</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Probe&#x22; data-to=&#x22;StatusLoaded&#x22; data-label=&#x22;onload&#x22;>
  <rect x=&#x22;50.658000000000015&#x22; y=&#x22;505.4000000000001&#x22; width=&#x22;49.726000000000006&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;75.52100000000002&#x22; y=&#x22;520.5500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>onload</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Probe&#x22; data-to=&#x22;StatusError&#x22; data-label=&#x22;onerror&#x22;>
  <rect x=&#x22;207.269&#x22; y=&#x22;534.4000000000001&#x22; width=&#x22;55.666&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;235.102&#x22; y=&#x22;549.5500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>onerror</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;StatusLoaded&#x22; data-to=&#x22;Img&#x22; data-label=&#x22;renders&#x22;>
  <rect x=&#x22;47.15800000000001&#x22; y=&#x22;658.6&#x22; width=&#x22;56.854&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;75.58500000000001&#x22; y=&#x22;673.75&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>renders</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Avatar&#x22; data-to=&#x22;Decision&#x22; data-label=&#x22;effect(): status()==='loaded'?&#x22;>
  <rect x=&#x22;790.2423333333334&#x22; y=&#x22;63.90000000000013&#x22; width=&#x22;147.736&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;864.1103333333333&#x22; y=&#x22;79.05000000000013&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>effect(): status()===&#39;loaded&#39;?</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Decision&#x22; data-to=&#x22;HideFallback&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;713.0848333333333&#x22; y=&#x22;381.2000000000001&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;730.8198333333333&#x22; y=&#x22;396.3500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Decision&#x22; data-to=&#x22;ShowFallback&#x22; data-label=&#x22;no loading/error&#x22;>
  <rect x=&#x22;949.8998333333334&#x22; y=&#x22;269.5740000000001&#x22; width=&#x22;94.87000000000003&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;997.3348333333334&#x22; y=&#x22;284.7240000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no loading/error</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;ShowFallback&#x22; data-to=&#x22;Span&#x22; data-label=&#x22;renders&#x22;>
  <rect x=&#x22;968.8998333333334&#x22; y=&#x22;422.77400000000017&#x22; width=&#x22;56.854&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;997.3268333333334&#x22; y=&#x22;437.92400000000015&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>renders</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Avatar&#x22; data-label=&#x22;Avatar&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;441.33599999999996&#x22; y=&#x22;8&#x22; width=&#x22;81.964&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;482.318&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Avatar</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;AvatarImage&#x22; data-label=&#x22;AvatarImage&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;97.43849999999998&#x22; y=&#x22;149.20000000000005&#x22; width=&#x22;116.05&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;155.46349999999998&#x22; y=&#x22;167.65000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>AvatarImage</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;AvatarFallback&#x22; data-label=&#x22;AvatarFallback&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;415.40099999999995&#x22; y=&#x22;454.5000000000001&#x22; width=&#x22;133.834&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;482.318&#x22; y=&#x22;472.9500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>AvatarFallback</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Ref&#x22; data-label=&#x22;AVATAR_REF token&#x22; data-shape=&#x22;circle&#x22;>
  <circle cx=&#x22;557.499&#x22; cy=&#x22;237.70000000000005&#x22; r=&#x22;88.5&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;557.499&#x22; y=&#x22;237.70000000000005&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>AVATAR_REF token</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Resolved&#x22; data-label=&#x22;resolvedSize / resolvedFill / resolvedScheme&#x22; data-shape=&#x22;subroutine&#x22;>
  <rect x=&#x22;327.222&#x22; y=&#x22;607.7&#x22; width=&#x22;310.19199999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;335.222&#x22; y1=&#x22;607.7&#x22; x2=&#x22;335.222&#x22; y2=&#x22;644.6&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;629.414&#x22; y1=&#x22;607.7&#x22; x2=&#x22;629.414&#x22; y2=&#x22;644.6&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;482.318&#x22; y=&#x22;626.1500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>resolvedSize / resolvedFill / resolvedScheme</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Probe&#x22; data-label=&#x22;window.Image probe&#x22; data-shape=&#x22;circle&#x22;>
  <circle cx=&#x22;155.46350000000007&#x22; cy=&#x22;376.40000000000003&#x22; r=&#x22;86&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;155.46350000000007&#x22; y=&#x22;376.40000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>window.Image probe</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;StatusLoaded&#x22; data-label=&#x22;status = 'loaded'&#x22; data-shape=&#x22;subroutine&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;578.7&#x22; width=&#x22;135.31599999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;16&#x22; y1=&#x22;578.7&#x22; x2=&#x22;16&#x22; y2=&#x22;615.6&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;135.31599999999997&#x22; y1=&#x22;578.7&#x22; x2=&#x22;135.31599999999997&#x22; y2=&#x22;615.6&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;75.65799999999999&#x22; y=&#x22;597.1500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>status = &#39;loaded&#39;</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;StatusError&#x22; data-label=&#x22;status = 'error'&#x22; data-shape=&#x22;subroutine&#x22;>
  <rect x=&#x22;171.31600000000003&#x22; y=&#x22;607.7&#x22; width=&#x22;127.906&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;179.31600000000003&#x22; y1=&#x22;607.7&#x22; x2=&#x22;179.31600000000003&#x22; y2=&#x22;644.6&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;291.22200000000004&#x22; y1=&#x22;607.7&#x22; x2=&#x22;291.22200000000004&#x22; y2=&#x22;644.6&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;235.26900000000003&#x22; y=&#x22;626.1500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>status = &#39;error&#39;</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Img&#x22; data-label=&#x22;&lt;img&gt;&#x22; data-shape=&#x22;subroutine&#x22;>
  <rect x=&#x22;37.639999999999986&#x22; y=&#x22;731.9&#x22; width=&#x22;76.036&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;45.639999999999986&#x22; y1=&#x22;731.9&#x22; x2=&#x22;45.639999999999986&#x22; y2=&#x22;768.8&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;105.67599999999999&#x22; y1=&#x22;731.9&#x22; x2=&#x22;105.67599999999999&#x22; y2=&#x22;768.8&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;75.65799999999999&#x22; y=&#x22;750.35&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>&lt;img&gt;</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Decision&#x22; data-label=&#x22;loaded?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;864.2423333333334,149.20000000000005 920.9293333333334,205.88700000000006 864.2423333333334,262.57400000000007 807.5553333333334,205.88700000000006&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;864.2423333333334&#x22; y=&#x22;205.88700000000006&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>loaded?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;HideFallback&#x22; data-label=&#x22;AvatarFallback.canrender = false&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;610.8158333333333&#x22; y=&#x22;454.5000000000001&#x22; width=&#x22;240.53799999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;731.0848333333333&#x22; y=&#x22;472.9500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>AvatarFallback.canrender = false</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;ShowFallback&#x22; data-label=&#x22;AvatarFallback.canrender = true&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;879.3538333333333&#x22; y=&#x22;342.87400000000014&#x22; width=&#x22;236.09199999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;997.3998333333334&#x22; y=&#x22;361.3240000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>AvatarFallback.canrender = true</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Span&#x22; data-label=&#x22;&lt;span&gt; initials (Resolved classes)&#x22; data-shape=&#x22;subroutine&#x22;>
  <rect x=&#x22;876.7603333333334&#x22; y=&#x22;496.0740000000002&#x22; width=&#x22;241.27899999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;884.7603333333334&#x22; y1=&#x22;496.0740000000002&#x22; x2=&#x22;884.7603333333334&#x22; y2=&#x22;532.9740000000002&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;1110.0393333333334&#x22; y1=&#x22;496.0740000000002&#x22; x2=&#x22;1110.0393333333334&#x22; y2=&#x22;532.9740000000002&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;997.3998333333334&#x22; y=&#x22;514.5240000000002&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>&lt;span&gt; initials (Resolved classes)</text>
</g>
</svg>"
  chart="flowchart TD
    Avatar -- contentChild --> AvatarImage
    Avatar -- contentChild --> AvatarFallback
    Avatar -- &#x22;provides AVATAR_REF&#x22; --> Ref((&#x22;AVATAR_REF token&#x22;))
    Ref -- &#x22;inject(AVATAR_REF, optional)&#x22; --> AvatarFallback
    AvatarFallback -- &#x22;size()/fill()/scheme() ?? avatar?.size()/fill()/scheme() ?? hardcoded default&#x22; --> Resolved[[&#x22;resolvedSize / resolvedFill / resolvedScheme&#x22;]]
    AvatarImage -- &#x22;creates off-DOM probe&#x22; --> Probe((&#x22;window.Image probe&#x22;))
    Probe -- onload --> StatusLoaded[[&#x22;status = 'loaded'&#x22;]]
    Probe -- onerror --> StatusError[[&#x22;status = 'error'&#x22;]]
    StatusLoaded -- renders --> Img[[&#x22;&lt;img&gt;&#x22;]]
    Avatar -- &#x22;effect(): status()==='loaded'?&#x22; --> Decision{&#x22;loaded?&#x22;}
    Decision -- yes --> HideFallback[&#x22;AvatarFallback.canrender = false&#x22;]
    Decision -- no loading/error --> ShowFallback[&#x22;AvatarFallback.canrender = true&#x22;]
    ShowFallback -- renders --> Span[[&#x22;&lt;span&gt; initials (Resolved classes)&#x22;]]"
/>

\`AvatarFallback\` also inherits \`size\`/\`fill\`/\`scheme\` from its parent \`<avatar>\` through the \`AVATAR_REF\`
token, so a size set once on \`<avatar>\` sizes the fallback too — set a prop directly on \`<AvatarFallback>\` to
override just that one.

## Recipes [#recipes]

### Status badge composition [#status-badge-composition]

\`Avatar\` has no built-in slot for a status dot; it composes with \`Badge\` through a relatively-positioned
wrapper — the same pattern the design system uses everywhere a status pill is glued to another element.

<CodeSample id="avatar-badge" title="Avatar with an online status dot">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { AvatarComponent, AvatarImageComponent, AvatarFallbackComponent, BadgeComponent, CircleCheckIcon } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [AvatarComponent, AvatarImageComponent, AvatarFallbackComponent, BadgeComponent, CircleCheckIcon],
      template: \`
        <div class="relative inline-block">
          <avatar size="large">
            <AvatarImage src="https://i.pravatar.cc/150?img=5" alt="Jane Doe" />
            <AvatarFallback>JD</AvatarFallback>
          </avatar>
          <badge
            variant="icon"
            scheme="success"
            aria-label="Online"
            class="absolute -bottom-0.5 -right-0.5 ring-2 ring-(--bg-neutral-white)"
          >
            <CircleCheckIcon />
          </badge>
        </div>
      \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{
  size: { type: '&#x22;xsmall&#x22; | &#x22;small&#x22; | &#x22;medium&#x22; | &#x22;large&#x22;', default: '&#x22;large&#x22;', description: &#x22;Footprint, mapped to --row-height-* tokens. xsmall is meant to stay picture-only per the design guideline, though nothing enforces it.&#x22; },
  fill: { type: '&#x22;primary&#x22; | &#x22;secondary&#x22;', default: '&#x22;primary&#x22;', description: &#x22;Only visibly affects AvatarFallback (initials) — an AvatarImage that has loaded covers the whole surface.&#x22; },
  scheme: { type: '&#x22;sage&#x22; | &#x22;almond&#x22; | &#x22;grey&#x22; | &#x22;indigo&#x22; | &#x22;cyan&#x22; | &#x22;yellow&#x22; | &#x22;cherry&#x22; | &#x22;info&#x22; | &#x22;error&#x22; | &#x22;pink&#x22; | &#x22;success&#x22; | &#x22;warning&#x22;', default: '&#x22;sage&#x22;', description: &#x22;Semantic color palette, applied to the fallback initials.&#x22; },
}"
/>

\`AvatarImage\` additionally takes \`src\` (required), \`alt\`, \`width\`, \`height\`. \`AvatarFallback\` accepts explicit
\`size\`/\`fill\`/\`scheme\` overrides, inherited from the parent \`<avatar>\` when omitted.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="AvatarFallback silently disappears, or renders as plain text with no slot styling">
    \`Avatar\`'s template projects content through two typed \`<ng-content select>\` slots, tied to the exact tag
    spelling \`AvatarImage\`/\`AvatarFallback\` — any other projected content (plain text, a different element) is
    silently dropped rather than falling through to a default slot. The kebab-case (\`<avatar-image>\`) and
    lowercase (\`<avatarimage>\`) selector aliases exist for standalone use elsewhere, but are not guaranteed to
    land in \`Avatar\`'s projection slots — stick to the PascalCase forms when nesting inside \`<avatar>\`.
  </Accordion>

  <Accordion title="A broken avatar image logs to the console on every load">
    \`AvatarImageComponent\`'s probe calls \`console.log("Image failed to load", src)\` — not \`console.error\` — on
    \`onerror\`. Expect console noise in views with unreliable avatar URLs; there is no output to intercept this
    instead.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Badge" href="/galactik/display/badge">
    The status-dot composition pattern shown above, in full.
  </Card>

  <Card title="Tag" href="/galactik/display/tag">
    An adjacent role/category label to pair with an avatar in a member row.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`Avatar` represents a user or entity as a picture or initials, switching between the two automatically as the\nimage loads, fails, or is absent — no manual state handling required. It is composed of the `Avatar`\ncontainer plus two projected sub-components, `AvatarImage` and `AvatarFallback`."},{heading:`how-it-works`,content:"`AvatarImage` preloads its `src` through an off-DOM `Image()` probe before anything renders, so there is never\na layout-shifting broken-image icon. `AvatarFallback` is shown until that probe resolves, and stays shown\npermanently if it fails — or if there is no `AvatarImage` at all, for an initials-only avatar."},{heading:`how-it-works`,content:"`AvatarFallback` also inherits `size`/`fill`/`scheme` from its parent `<avatar>` through the `AVATAR_REF`\ntoken, so a size set once on `<avatar>` sizes the fallback too — set a prop directly on `<AvatarFallback>` to\noverride just that one."},{heading:`status-badge-composition`,content:"`Avatar` has no built-in slot for a status dot; it composes with `Badge` through a relatively-positioned\nwrapper — the same pattern the design system uses everywhere a status pill is glued to another element."},{heading:`options`,content:`<TypeTable
  type="{
  size: { type: '&#x22;xsmall&#x22; | &#x22;small&#x22; | &#x22;medium&#x22; | &#x22;large&#x22;', default: '&#x22;large&#x22;', description: &#x22;Footprint, mapped to --row-height-* tokens. xsmall is meant to stay picture-only per the design guideline, though nothing enforces it.&#x22; },
  fill: { type: '&#x22;primary&#x22; | &#x22;secondary&#x22;', default: '&#x22;primary&#x22;', description: &#x22;Only visibly affects AvatarFallback (initials) — an AvatarImage that has loaded covers the whole surface.&#x22; },
  scheme: { type: '&#x22;sage&#x22; | &#x22;almond&#x22; | &#x22;grey&#x22; | &#x22;indigo&#x22; | &#x22;cyan&#x22; | &#x22;yellow&#x22; | &#x22;cherry&#x22; | &#x22;info&#x22; | &#x22;error&#x22; | &#x22;pink&#x22; | &#x22;success&#x22; | &#x22;warning&#x22;', default: '&#x22;sage&#x22;', description: &#x22;Semantic color palette, applied to the fallback initials.&#x22; },
}"
/>`},{heading:`options`,content:"`AvatarImage` additionally takes `src` (required), `alt`, `width`, `height`. `AvatarFallback` accepts explicit\n`size`/`fill`/`scheme` overrides, inherited from the parent `<avatar>` when omitted."},{heading:`pitfalls`,content:"`Avatar`'s template projects content through two typed `<ng-content select>` slots, tied to the exact tag\nspelling `AvatarImage`/`AvatarFallback` — any other projected content (plain text, a different element) is\nsilently dropped rather than falling through to a default slot. The kebab-case (`<avatar-image>`) and\nlowercase (`<avatarimage>`) selector aliases exist for standalone use elsewhere, but are not guaranteed to\nland in `Avatar`'s projection slots — stick to the PascalCase forms when nesting inside `<avatar>`."},{heading:`pitfalls`,content:'`AvatarImageComponent`\'s probe calls `console.log("Image failed to load", src)` — not `console.error` — on\n`onerror`. Expect console noise in views with unreliable avatar URLs; there is no output to intercept this\ninstead.'},{heading:`whats-next`,content:`The status-dot composition pattern shown above, in full.`},{heading:`whats-next`,content:`An adjacent role/category label to pair with an avatar in a member row.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`status-badge-composition`,content:`Status badge composition`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#status-badge-composition`,title:(0,n.jsx)(n.Fragment,{children:`Status badge composition`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Avatar`}),` represents a user or entity as a picture or initials, switching between the two automatically as the
image loads, fails, or is absent — no manual state handling required. It is composed of the `,(0,n.jsx)(t.code,{children:`Avatar`}),`
container plus two projected sub-components, `,(0,n.jsx)(t.code,{children:`AvatarImage`}),` and `,(0,n.jsx)(t.code,{children:`AvatarFallback`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`avatar-basic`,title:`Picture with an initials fallback`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AvatarComponent, AvatarImageComponent, AvatarFallbackComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [AvatarComponent, AvatarImageComponent, AvatarFallbackComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <avatar size="large">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <AvatarImage src="https://i.pravatar.cc/150?img=12" alt="Jane Doe" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <AvatarFallback>JD</AvatarFallback>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </avatar>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`AvatarImage`}),` preloads its `,(0,n.jsx)(t.code,{children:`src`}),` through an off-DOM `,(0,n.jsx)(t.code,{children:`Image()`}),` probe before anything renders, so there is never
a layout-shifting broken-image icon. `,(0,n.jsx)(t.code,{children:`AvatarFallback`}),` is shown until that probe resolves, and stays shown
permanently if it fails — or if there is no `,(0,n.jsx)(t.code,{children:`AvatarImage`}),` at all, for an initials-only avatar.`]}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1126.0393333333334 779.9" width="1126.0393333333334" height="779.9" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="Avatar" data-to="AvatarImage" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="contentChild" points="457.7288,44.900000000000006 457.7288,56.900000000000006 155.46350000000007,56.900000000000006 155.46349999999995,149.20000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Avatar" data-to="AvatarFallback" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="contentChild" points="474.12159999999994,44.900000000000006 474.12159999999994,149.2000000000001 407.137,149.2000000000001 407.137,442.5000000000001 460.0123333333333,442.5000000000001 460.0123333333333,454.5000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Avatar" data-to="Ref" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="provides AVATAR_REF" points="490.51439999999997,44.900000000000006 490.51439999999997,80.90000000000009 557.499,80.90000000000009 557.499,149.20000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Ref" data-to="AvatarFallback" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="inject(AVATAR_REF, optional)" points="557.499,326.20000000000005 557.499,442.5000000000001 504.6236666666666,442.5000000000001 504.6236666666666,454.5000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="AvatarFallback" data-to="Resolved" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="size()/fill()/scheme() ?? avatar?.size()/fill()/scheme() ?? hardcoded default" points="482.318,491.4000000000001 482.318,607.7" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="AvatarImage" data-to="Probe" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="creates off-DOM probe" points="155.46349999999995,186.10000000000008 155.46350000000007,290.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Probe" data-to="StatusLoaded" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="onload" points="126.79683333333344,462.40000000000003 126.79683333333344,498.40000000000003 75.65800000000002,498.40000000000003 75.65800000000002,578.7" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Probe" data-to="StatusError" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="onerror" points="184.1301666666667,462.40000000000003 184.1301666666667,527.4000000000001 235.269,527.4000000000001 235.269,607.7" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="StatusLoaded" data-to="Img" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="renders" points="75.65800000000002,615.6 75.65800000000002,731.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Avatar" data-to="Decision" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="effect(): status()==='loaded'?" points="506.9072,44.900000000000006 506.9072,56.90000000000012 864.2423333333334,56.90000000000012 864.2423333333334,149.20000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Decision" data-to="HideFallback" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="845.3466666666667,243.6783333333334 845.3466666666667,374.2000000000001 731.0848333333333,374.2000000000001 731.0848333333333,454.5000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Decision" data-to="ShowFallback" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no loading/error" points="883.138,243.6783333333334 883.138,262.5740000000001 997.3998333333334,262.5740000000001 997.3998333333334,342.87400000000014" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="ShowFallback" data-to="Span" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="renders" points="997.3998333333334,379.7740000000001 997.3998333333334,496.0740000000002" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Avatar" data-to="AvatarImage" data-label="contentChild">
  <rect x="117.46350000000007" y="63.90000000000001" width="75.86200000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="155.39450000000008" y="79.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">contentChild</text>
</g>
<g class="edge-label" data-from="Avatar" data-to="AvatarFallback" data-label="contentChild">
  <rect x="369.137" y="381.2000000000001" width="75.86200000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="407.068" y="396.3500000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">contentChild</text>
</g>
<g class="edge-label" data-from="Avatar" data-to="Ref" data-label="provides AVATAR_REF">
  <rect x="490.999" y="87.90000000000009" width="132.29199999999997" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="557.145" y="103.0500000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">provides AVATAR_REF</text>
</g>
<g class="edge-label" data-from="Ref" data-to="AvatarFallback" data-label="inject(AVATAR_REF, optional)">
  <rect x="477.499" y="381.2000000000001" width="159.61599999999999" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="557.307" y="396.3500000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">inject(AVATAR_REF, optional)</text>
</g>
<g class="edge-label" data-from="AvatarFallback" data-to="Resolved" data-label="size()/fill()/scheme() ?? avatar?.size()/fill()/scheme() ?? hardcoded default">
  <rect x="305.318" y="534.4000000000001" width="353.2599999999999" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="481.9479999999999" y="549.5500000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">size()/fill()/scheme() ?? avatar?.size()/fill()/scheme() ?? hardcoded default</text>
</g>
<g class="edge-label" data-from="AvatarImage" data-to="Probe" data-label="creates off-DOM probe">
  <rect x="93.46350000000007" y="217.10000000000002" width="123.38200000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="155.15450000000007" y="232.25000000000003" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">creates off-DOM probe</text>
</g>
<g class="edge-label" data-from="Probe" data-to="StatusLoaded" data-label="onload">
  <rect x="50.658000000000015" y="505.4000000000001" width="49.726000000000006" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="75.52100000000002" y="520.5500000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">onload</text>
</g>
<g class="edge-label" data-from="Probe" data-to="StatusError" data-label="onerror">
  <rect x="207.269" y="534.4000000000001" width="55.666" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="235.102" y="549.5500000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">onerror</text>
</g>
<g class="edge-label" data-from="StatusLoaded" data-to="Img" data-label="renders">
  <rect x="47.15800000000001" y="658.6" width="56.854" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="75.58500000000001" y="673.75" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">renders</text>
</g>
<g class="edge-label" data-from="Avatar" data-to="Decision" data-label="effect(): status()==='loaded'?">
  <rect x="790.2423333333334" y="63.90000000000013" width="147.736" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="864.1103333333333" y="79.05000000000013" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">effect(): status()===&#39;loaded&#39;?</text>
</g>
<g class="edge-label" data-from="Decision" data-to="HideFallback" data-label="yes">
  <rect x="713.0848333333333" y="381.2000000000001" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="730.8198333333333" y="396.3500000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="Decision" data-to="ShowFallback" data-label="no loading/error">
  <rect x="949.8998333333334" y="269.5740000000001" width="94.87000000000003" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="997.3348333333334" y="284.7240000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no loading/error</text>
</g>
<g class="edge-label" data-from="ShowFallback" data-to="Span" data-label="renders">
  <rect x="968.8998333333334" y="422.77400000000017" width="56.854" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="997.3268333333334" y="437.92400000000015" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">renders</text>
</g>
<g class="node" data-id="Avatar" data-label="Avatar" data-shape="rectangle">
  <rect x="441.33599999999996" y="8" width="81.964" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="482.318" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Avatar</text>
</g>
<g class="node" data-id="AvatarImage" data-label="AvatarImage" data-shape="rectangle">
  <rect x="97.43849999999998" y="149.20000000000005" width="116.05" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="155.46349999999998" y="167.65000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">AvatarImage</text>
</g>
<g class="node" data-id="AvatarFallback" data-label="AvatarFallback" data-shape="rectangle">
  <rect x="415.40099999999995" y="454.5000000000001" width="133.834" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="482.318" y="472.9500000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">AvatarFallback</text>
</g>
<g class="node" data-id="Ref" data-label="AVATAR_REF token" data-shape="circle">
  <circle cx="557.499" cy="237.70000000000005" r="88.5" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="557.499" y="237.70000000000005" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">AVATAR_REF token</text>
</g>
<g class="node" data-id="Resolved" data-label="resolvedSize / resolvedFill / resolvedScheme" data-shape="subroutine">
  <rect x="327.222" y="607.7" width="310.19199999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="335.222" y1="607.7" x2="335.222" y2="644.6" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="629.414" y1="607.7" x2="629.414" y2="644.6" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="482.318" y="626.1500000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">resolvedSize / resolvedFill / resolvedScheme</text>
</g>
<g class="node" data-id="Probe" data-label="window.Image probe" data-shape="circle">
  <circle cx="155.46350000000007" cy="376.40000000000003" r="86" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="155.46350000000007" y="376.40000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">window.Image probe</text>
</g>
<g class="node" data-id="StatusLoaded" data-label="status = 'loaded'" data-shape="subroutine">
  <rect x="8" y="578.7" width="135.31599999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="16" y1="578.7" x2="16" y2="615.6" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="135.31599999999997" y1="578.7" x2="135.31599999999997" y2="615.6" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="75.65799999999999" y="597.1500000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">status = &#39;loaded&#39;</text>
</g>
<g class="node" data-id="StatusError" data-label="status = 'error'" data-shape="subroutine">
  <rect x="171.31600000000003" y="607.7" width="127.906" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="179.31600000000003" y1="607.7" x2="179.31600000000003" y2="644.6" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="291.22200000000004" y1="607.7" x2="291.22200000000004" y2="644.6" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="235.26900000000003" y="626.1500000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">status = &#39;error&#39;</text>
</g>
<g class="node" data-id="Img" data-label="&lt;img&gt;" data-shape="subroutine">
  <rect x="37.639999999999986" y="731.9" width="76.036" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="45.639999999999986" y1="731.9" x2="45.639999999999986" y2="768.8" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="105.67599999999999" y1="731.9" x2="105.67599999999999" y2="768.8" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="75.65799999999999" y="750.35" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">&lt;img&gt;</text>
</g>
<g class="node" data-id="Decision" data-label="loaded?" data-shape="diamond">
  <polygon points="864.2423333333334,149.20000000000005 920.9293333333334,205.88700000000006 864.2423333333334,262.57400000000007 807.5553333333334,205.88700000000006" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="864.2423333333334" y="205.88700000000006" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">loaded?</text>
</g>
<g class="node" data-id="HideFallback" data-label="AvatarFallback.canrender = false" data-shape="rectangle">
  <rect x="610.8158333333333" y="454.5000000000001" width="240.53799999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="731.0848333333333" y="472.9500000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">AvatarFallback.canrender = false</text>
</g>
<g class="node" data-id="ShowFallback" data-label="AvatarFallback.canrender = true" data-shape="rectangle">
  <rect x="879.3538333333333" y="342.87400000000014" width="236.09199999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="997.3998333333334" y="361.3240000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">AvatarFallback.canrender = true</text>
</g>
<g class="node" data-id="Span" data-label="&lt;span&gt; initials (Resolved classes)" data-shape="subroutine">
  <rect x="876.7603333333334" y="496.0740000000002" width="241.27899999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="884.7603333333334" y1="496.0740000000002" x2="884.7603333333334" y2="532.9740000000002" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="1110.0393333333334" y1="496.0740000000002" x2="1110.0393333333334" y2="532.9740000000002" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="997.3998333333334" y="514.5240000000002" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">&lt;span&gt; initials (Resolved classes)</text>
</g>
</svg>`,chart:`flowchart TD
    Avatar -- contentChild --> AvatarImage
    Avatar -- contentChild --> AvatarFallback
    Avatar -- "provides AVATAR_REF" --> Ref(("AVATAR_REF token"))
    Ref -- "inject(AVATAR_REF, optional)" --> AvatarFallback
    AvatarFallback -- "size()/fill()/scheme() ?? avatar?.size()/fill()/scheme() ?? hardcoded default" --> Resolved[["resolvedSize / resolvedFill / resolvedScheme"]]
    AvatarImage -- "creates off-DOM probe" --> Probe(("window.Image probe"))
    Probe -- onload --> StatusLoaded[["status = 'loaded'"]]
    Probe -- onerror --> StatusError[["status = 'error'"]]
    StatusLoaded -- renders --> Img[["&lt;img&gt;"]]
    Avatar -- "effect(): status()==='loaded'?" --> Decision{"loaded?"}
    Decision -- yes --> HideFallback["AvatarFallback.canrender = false"]
    Decision -- no loading/error --> ShowFallback["AvatarFallback.canrender = true"]
    ShowFallback -- renders --> Span[["&lt;span&gt; initials (Resolved classes)"]]`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`AvatarFallback`}),` also inherits `,(0,n.jsx)(t.code,{children:`size`}),`/`,(0,n.jsx)(t.code,{children:`fill`}),`/`,(0,n.jsx)(t.code,{children:`scheme`}),` from its parent `,(0,n.jsx)(t.code,{children:`<avatar>`}),` through the `,(0,n.jsx)(t.code,{children:`AVATAR_REF`}),`
token, so a size set once on `,(0,n.jsx)(t.code,{children:`<avatar>`}),` sizes the fallback too — set a prop directly on `,(0,n.jsx)(t.code,{children:`<AvatarFallback>`}),` to
override just that one.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`status-badge-composition`,children:`Status badge composition`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Avatar`}),` has no built-in slot for a status dot; it composes with `,(0,n.jsx)(t.code,{children:`Badge`}),` through a relatively-positioned
wrapper — the same pattern the design system uses everywhere a status pill is glued to another element.`]}),`
`,(0,n.jsx)(s,{id:`avatar-badge`,title:`Avatar with an online status dot`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AvatarComponent, AvatarImageComponent, AvatarFallbackComponent, BadgeComponent, CircleCheckIcon } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [AvatarComponent, AvatarImageComponent, AvatarFallbackComponent, BadgeComponent, CircleCheckIcon],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div class="relative inline-block">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <avatar size="large">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <AvatarImage src="https://i.pravatar.cc/150?img=5" alt="Jane Doe" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <AvatarFallback>JD</AvatarFallback>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </avatar>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <badge`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        variant="icon"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        scheme="success"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        aria-label="Online"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        class="absolute -bottom-0.5 -right-0.5 ring-2 ring-(--bg-neutral-white)"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      >`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <CircleCheckIcon />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </badge>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{size:{type:`"xsmall" | "small" | "medium" | "large"`,default:`"large"`,description:`Footprint, mapped to --row-height-* tokens. xsmall is meant to stay picture-only per the design guideline, though nothing enforces it.`},fill:{type:`"primary" | "secondary"`,default:`"primary"`,description:`Only visibly affects AvatarFallback (initials) — an AvatarImage that has loaded covers the whole surface.`},scheme:{type:`"sage" | "almond" | "grey" | "indigo" | "cyan" | "yellow" | "cherry" | "info" | "error" | "pink" | "success" | "warning"`,default:`"sage"`,description:`Semantic color palette, applied to the fallback initials.`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`AvatarImage`}),` additionally takes `,(0,n.jsx)(t.code,{children:`src`}),` (required), `,(0,n.jsx)(t.code,{children:`alt`}),`, `,(0,n.jsx)(t.code,{children:`width`}),`, `,(0,n.jsx)(t.code,{children:`height`}),`. `,(0,n.jsx)(t.code,{children:`AvatarFallback`}),` accepts explicit
`,(0,n.jsx)(t.code,{children:`size`}),`/`,(0,n.jsx)(t.code,{children:`fill`}),`/`,(0,n.jsx)(t.code,{children:`scheme`}),` overrides, inherited from the parent `,(0,n.jsx)(t.code,{children:`<avatar>`}),` when omitted.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`AvatarFallback silently disappears, or renders as plain text with no slot styling`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Avatar`}),`'s template projects content through two typed `,(0,n.jsx)(t.code,{children:`<ng-content select>`}),` slots, tied to the exact tag
spelling `,(0,n.jsx)(t.code,{children:`AvatarImage`}),`/`,(0,n.jsx)(t.code,{children:`AvatarFallback`}),` — any other projected content (plain text, a different element) is
silently dropped rather than falling through to a default slot. The kebab-case (`,(0,n.jsx)(t.code,{children:`<avatar-image>`}),`) and
lowercase (`,(0,n.jsx)(t.code,{children:`<avatarimage>`}),`) selector aliases exist for standalone use elsewhere, but are not guaranteed to
land in `,(0,n.jsx)(t.code,{children:`Avatar`}),`'s projection slots — stick to the PascalCase forms when nesting inside `,(0,n.jsx)(t.code,{children:`<avatar>`}),`.`]})}),(0,n.jsx)(r,{title:`A broken avatar image logs to the console on every load`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`AvatarImageComponent`}),`'s probe calls `,(0,n.jsx)(t.code,{children:`console.log("Image failed to load", src)`}),` — not `,(0,n.jsx)(t.code,{children:`console.error`}),` — on
`,(0,n.jsx)(t.code,{children:`onerror`}),`. Expect console noise in views with unreliable avatar URLs; there is no output to intercept this
instead.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`Badge`,href:`/galactik/display/badge`,children:(0,n.jsx)(t.p,{children:`The status-dot composition pattern shown above, in full.`})}),(0,n.jsx)(a,{title:`Tag`,href:`/galactik/display/tag`,children:(0,n.jsx)(t.p,{children:`An adjacent role/category label to pair with an avatar in a member row.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};