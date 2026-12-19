import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Did You Mean`,description:`Turn a result's spelling correction into the right message — the engine corrected the query, expanded it, or only suggests a correction — and let the user switch between the two spellings.`,icon:`SpellCheck`},i=`

When the engine corrects a misspelled query, three different things could actually have happened to the
search: the corrected term fully replaced the original, both spellings were searched together, or nothing was
searched yet and the engine only proposes a correction. \`<did-you-mean>\` reads which one from the result and
renders the matching message, with links to switch spellings.

<Callout title="Concept — applied changes">
  Since engine 11.14, a corrected result reports \`didYouMean.text.appliedChanges\` — one entry per corrected term,
  each naming the actual \`action\` the engine took (\`correction\`, \`expansion\`, or \`suggestion\`). Before 11.14 that
  field does not exist, and the component falls back to inferring the action from \`spellingCorrectionMode\`.
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="did-you-mean-basic" title="Rendered next to a result list">
  <Lang value="angular">
    \`\`\`ts title="results.component.ts"
    import { Component, signal } from "@angular/core";
    import { DidYouMeanComponent } from "@sinequa/atomic-angular";
    import type { Result } from "@sinequa/atomic";

    @Component({
      selector: "results-component",
      imports: [DidYouMeanComponent],
      template: \`
        @if (result(); as r) {
          <did-you-mean [result]="r" />
        }
      \`,
    })
    export class ResultsComponent {
      protected readonly result = signal<Result | undefined>(undefined);
    }
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

Which message renders depends entirely on the resolved \`action\` — a computed the component derives from the
result, never set directly:

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 714.1938749999999 1133.02&#x22; width=&#x22;714.1938749999999&#x22; height=&#x22;1133.02&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;Result&#x22; data-to=&#x22;Has&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;127.157625,44.900000000000006 127.15762500000002,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Has&#x22; data-to=&#x22;None&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;97.02345833333337,243.57083333333338 97.02345833333337,529.357 76.7695,529.357 76.7695,609.6569999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Has&#x22; data-to=&#x22;Changes&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;157.2917916666667,243.57083333333333 157.2917916666667,285.70500000000004 325.81499999999994,285.70500000000004 325.81499999999994,366.005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Changes&#x22; data-to=&#x22;UseAction&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes, all same action&#x22; points=&#x22;249.67699999999996,594.4189999999999 249.67699999999996,682.5569999999999 104.62899999999996,682.5569999999999 104.62899999999996,762.8569999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Changes&#x22; data-to=&#x22;Suggestion1&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes, actions differ&#x22; points=&#x22;325.81499999999994,670.5569999999999 325.81499999999994,830.6199999999999 292.39799999999997,830.6199999999999 292.39799999999997,910.9199999999998&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Changes&#x22; data-to=&#x22;Mode&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;401.9529999999999,594.4189999999999 401.9529999999999,682.5569999999999 521.4365,682.5569999999999 521.4365,762.857&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Mode&#x22; data-to=&#x22;Correction&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;Correct&#x22; points=&#x22;469.1957499999999,919.5792499999999 469.1957499999999,983.8199999999998 348.52487499999995,983.8199999999998 348.52487499999995,1076.12&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Mode&#x22; data-to=&#x22;Expansion&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;Smart&#x22; points=&#x22;521.4365,971.8199999999998 521.4365,1007.8199999999998 480.7188749999999,1007.8199999999998 480.7188749999999,1076.12&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Mode&#x22; data-to=&#x22;Suggestion2&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;other&#x22; points=&#x22;573.67725,919.5792499999998 573.67725,1007.8199999999998 614.394875,1007.8199999999998 614.394875,1076.12&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Has&#x22; data-to=&#x22;None&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;61.769499999999994&#x22; y=&#x22;536.357&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;76.5345&#x22; y=&#x22;551.507&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Has&#x22; data-to=&#x22;Changes&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;307.81499999999994&#x22; y=&#x22;292.70500000000004&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;325.54999999999995&#x22; y=&#x22;307.855&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Changes&#x22; data-to=&#x22;UseAction&#x22; data-label=&#x22;yes, all same action&#x22;>
  <rect x=&#x22;50.62899999999996&#x22; y=&#x22;689.5569999999999&#x22; width=&#x22;107.34400000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;104.30099999999997&#x22; y=&#x22;704.7069999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes, all same action</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Changes&#x22; data-to=&#x22;Suggestion1&#x22; data-label=&#x22;yes, actions differ&#x22;>
  <rect x=&#x22;242.398&#x22; y=&#x22;837.6199999999999&#x22; width=&#x22;99.62200000000003&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;292.209&#x22; y=&#x22;852.7699999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes, actions differ</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Changes&#x22; data-to=&#x22;Mode&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;506.4364999999999&#x22; y=&#x22;689.5569999999999&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;521.2014999999999&#x22; y=&#x22;704.7069999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Mode&#x22; data-to=&#x22;Correction&#x22; data-label=&#x22;Correct&#x22;>
  <rect x=&#x22;321.02487499999995&#x22; y=&#x22;990.8199999999998&#x22; width=&#x22;54.478&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;348.2638749999999&#x22; y=&#x22;1005.9699999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>Correct</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Mode&#x22; data-to=&#x22;Expansion&#x22; data-label=&#x22;Smart&#x22;>
  <rect x=&#x22;458.2188749999999&#x22; y=&#x22;1014.8199999999998&#x22; width=&#x22;44.974000000000004&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;480.70587499999993&#x22; y=&#x22;1029.9699999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>Smart</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Mode&#x22; data-to=&#x22;Suggestion2&#x22; data-label=&#x22;other&#x22;>
  <rect x=&#x22;592.894875&#x22; y=&#x22;1014.8199999999998&#x22; width=&#x22;42.598&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;614.1938749999999&#x22; y=&#x22;1029.9699999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>other</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Result&#x22; data-label=&#x22;result().didYouMean.text&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;34.67612500000001&#x22; y=&#x22;8&#x22; width=&#x22;184.96299999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;127.157625&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>result().didYouMean.text</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Has&#x22; data-label=&#x22;corrected present?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;127.15762500000002,92.9 217.56012500000003,183.3025 127.15762500000002,273.70500000000004 36.75512500000002,183.3025&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;127.15762500000002&#x22; y=&#x22;183.3025&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>corrected present?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;None&#x22; data-label=&#x22;Nothing renders&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;609.6569999999999&#x22; width=&#x22;137.539&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;76.7695&#x22; y=&#x22;628.107&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Nothing renders</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Changes&#x22; data-label=&#x22;appliedChanges reported (engine ≥ 11.14)?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;325.81499999999994,366.005 478.0909999999999,518.281 325.81499999999994,670.5569999999999 173.539,518.281&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;325.81499999999994&#x22; y=&#x22;518.281&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>appliedChanges reported (engine ≥ 11.14)?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;UseAction&#x22; data-label=&#x22;Use that action&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;41.41699999999997&#x22; y=&#x22;762.8569999999999&#x22; width=&#x22;126.424&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;104.62899999999998&#x22; y=&#x22;781.3069999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Use that action</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Suggestion1&#x22; data-label=&#x22;suggestion (safest default)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;195.84099999999998&#x22; y=&#x22;910.9199999999998&#x22; width=&#x22;193.11399999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;292.39799999999997&#x22; y=&#x22;929.3699999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>suggestion (safest default)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Mode&#x22; data-label=&#x22;spellingCorrectionMode&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;521.4364999999999,762.8569999999999 625.9179999999999,867.3384999999998 521.4364999999999,971.8199999999998 416.9549999999999,867.3384999999998&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;521.4364999999999&#x22; y=&#x22;867.3384999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>spellingCorrectionMode</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Correction&#x22; data-label=&#x22;correction&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;296.4278749999999&#x22; y=&#x22;1076.12&#x22; width=&#x22;104.194&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;348.5248749999999&#x22; y=&#x22;1094.57&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>correction</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Expansion&#x22; data-label=&#x22;expansion&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;428.62187499999993&#x22; y=&#x22;1076.12&#x22; width=&#x22;104.194&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;480.7188749999999&#x22; y=&#x22;1094.57&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>expansion</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Suggestion2&#x22; data-label=&#x22;suggestion&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;560.815875&#x22; y=&#x22;1076.12&#x22; width=&#x22;107.158&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;614.394875&#x22; y=&#x22;1094.57&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>suggestion</text>
</g>
</svg>"
  chart="flowchart TD
    Result[&#x22;result().didYouMean.text&#x22;] --> Has{&#x22;corrected present?&#x22;}
    Has -->|no| None[&#x22;Nothing renders&#x22;]
    Has -->|yes| Changes{&#x22;appliedChanges reported (engine ≥ 11.14)?&#x22;}
    Changes -->|&#x22;yes, all same action&#x22;| UseAction[&#x22;Use that action&#x22;]
    Changes -->|&#x22;yes, actions differ&#x22;| Suggestion1[&#x22;suggestion (safest default)&#x22;]
    Changes -->|no| Mode{&#x22;spellingCorrectionMode&#x22;}
    Mode -->|Correct| Correction[&#x22;correction&#x22;]
    Mode -->|Smart| Expansion[&#x22;expansion&#x22;]
    Mode -->|other| Suggestion2[&#x22;suggestion&#x22;]"
/>

A mixed result — some terms corrected, others expanded — deliberately falls back to \`suggestion\`: it is the
only one of the three messages that does not assert a specific search behavior that may not actually have
happened for every term.

### The three messages [#the-three-messages]

| Action       | Meaning                               | Message                                                     |
| ------------ | ------------------------------------- | ----------------------------------------------------------- |
| \`correction\` | The original term was replaced        | Showing results for **Catalon**. Search instead for katalon |
| \`expansion\`  | Both spellings were searched together | Showing results for katalon and **Catalon**                 |
| \`suggestion\` | Only the original was searched        | Did you mean: **Catalon**?                                  |

### Concepts filter [#concepts-filter]

The "concepts" filter is not sent to the engine as a filter: \`QueryParamsStore.getQuery()\` appends each of its values to the query text as an adjacency group, \`[value]\`. The engine's \`original\` and \`corrected\` texts therefore carry those groups too.

\`DidYouMean\` removes them (\`stripConceptsFromText()\`, with the values from \`getConceptsFilterValues()\`), so that the message only shows what the user typed, and following a link never copies a concept into \`q\` while the filter is still applied. When the engine only corrected a concept, nothing is left to suggest and nothing is displayed.

| Query text sent                                        | Engine \`corrected\`         | Displayed                                                    |
| ------------------------------------------------------ | -------------------------- | ------------------------------------------------------------ |
| \`sinequaa [user interface]\` (concept "user interface") | \`Sinequa [user interface]\` | Showing results for **Sinequa**. Search instead for sinequaa |
| \`sinequa [user interfac]\` (concept "user interfac")    | \`sinequa [user interface]\` | nothing                                                      |

## Options [#options]

<TypeTable
  type="{
  result: { type: &#x22;Result | undefined&#x22;, description: &#x22;The query result to read didYouMean from. Nothing renders while undefined, or when there is no corrected text.&#x22; },
}"
/>

\`selectCorrected()\` and \`selectOriginal()\` are the two methods every message's links call — both patch
\`QueryParamsStore\` with \`spellingCorrectionMode: "dymonly"\` and navigate with the chosen text, so the engine
does not re-correct the choice the user just made.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Selecting the correction re-triggers the same correction message">
    Both \`selectCorrected()\` and \`selectOriginal()\` set \`spellingCorrectionMode: "dymonly"\` for exactly this
    reason — it tells the engine "the user already chose a spelling, stop correcting". If a custom flow bypasses
    these methods and re-runs the query without that mode, the same suggestion can resurface.
  </Accordion>

  <Accordion title="The message shown doesn't match what actually got searched">
    Confirm the engine version reports \`appliedChanges\` (11.14+) — on an older engine the action is inferred from
    \`spellingCorrectionMode\` alone, which is coarser: it describes the query-level setting, not what happened
    per-term, so a partially-corrected query can display a message that overstates or understates the correction.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Query" href="/atomic-angular/results/query">
    Where the Result this component reads from comes from.
  </Card>

  <Card title="No Result" href="/atomic-angular/results/no-result">
    The message for when correction still finds nothing.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`When the engine corrects a misspelled query, three different things could actually have happened to the
search: the corrected term fully replaced the original, both spellings were searched together, or nothing was
searched yet and the engine only proposes a correction. \`<did-you-mean>\` reads which one from the result and
renders the matching message, with links to switch spellings.`},{heading:void 0,content:"Since engine 11.14, a corrected result reports `didYouMean.text.appliedChanges` — one entry per corrected term,\neach naming the actual `action` the engine took (`correction`, `expansion`, or `suggestion`). Before 11.14 that\nfield does not exist, and the component falls back to inferring the action from `spellingCorrectionMode`."},{heading:`how-it-works`,content:"Which message renders depends entirely on the resolved `action` — a computed the component derives from the\nresult, never set directly:"},{heading:`how-it-works`,content:`A mixed result — some terms corrected, others expanded — deliberately falls back to \`suggestion\`: it is the
only one of the three messages that does not assert a specific search behavior that may not actually have
happened for every term.`},{heading:`the-three-messages`,content:`Action`},{heading:`the-three-messages`,content:`Meaning`},{heading:`the-three-messages`,content:`Message`},{heading:`the-three-messages`,content:"`correction`"},{heading:`the-three-messages`,content:`The original term was replaced`},{heading:`the-three-messages`,content:`Showing results for **Catalon**. Search instead for katalon`},{heading:`the-three-messages`,content:"`expansion`"},{heading:`the-three-messages`,content:`Both spellings were searched together`},{heading:`the-three-messages`,content:`Showing results for katalon and **Catalon**`},{heading:`the-three-messages`,content:"`suggestion`"},{heading:`the-three-messages`,content:`Only the original was searched`},{heading:`the-three-messages`,content:`Did you mean: **Catalon**?`},{heading:`concepts-filter`,content:'The "concepts" filter is not sent to the engine as a filter: `QueryParamsStore.getQuery()` appends each of its values to the query text as an adjacency group, `[value]`. The engine\'s `original` and `corrected` texts therefore carry those groups too.'},{heading:`concepts-filter`,content:"`DidYouMean` removes them (`stripConceptsFromText()`, with the values from `getConceptsFilterValues()`), so that the message only shows what the user typed, and following a link never copies a concept into `q` while the filter is still applied. When the engine only corrected a concept, nothing is left to suggest and nothing is displayed."},{heading:`concepts-filter`,content:`Query text sent`},{heading:`concepts-filter`,content:"Engine `corrected`"},{heading:`concepts-filter`,content:`Displayed`},{heading:`concepts-filter`,content:'`sinequaa [user interface]` (concept "user interface")'},{heading:`concepts-filter`,content:"`Sinequa [user interface]`"},{heading:`concepts-filter`,content:`Showing results for **Sinequa**. Search instead for sinequaa`},{heading:`concepts-filter`,content:'`sinequa [user interfac]` (concept "user interfac")'},{heading:`concepts-filter`,content:"`sinequa [user interface]`"},{heading:`concepts-filter`,content:`nothing`},{heading:`options`,content:`<TypeTable
  type="{
  result: { type: &#x22;Result | undefined&#x22;, description: &#x22;The query result to read didYouMean from. Nothing renders while undefined, or when there is no corrected text.&#x22; },
}"
/>`},{heading:`options`,content:'`selectCorrected()` and `selectOriginal()` are the two methods every message\'s links call — both patch\n`QueryParamsStore` with `spellingCorrectionMode: "dymonly"` and navigate with the chosen text, so the engine\ndoes not re-correct the choice the user just made.'},{heading:`pitfalls`,content:'Both `selectCorrected()` and `selectOriginal()` set `spellingCorrectionMode: "dymonly"` for exactly this\nreason — it tells the engine "the user already chose a spelling, stop correcting". If a custom flow bypasses\nthese methods and re-runs the query without that mode, the same suggestion can resurface.'},{heading:`pitfalls`,content:"Confirm the engine version reports `appliedChanges` (11.14+) — on an older engine the action is inferred from\n`spellingCorrectionMode` alone, which is coarser: it describes the query-level setting, not what happened\nper-term, so a partially-corrected query can display a message that overstates or understates the correction."},{heading:`whats-next`,content:`Where the Result this component reads from comes from.`},{heading:`whats-next`,content:`The message for when correction still finds nothing.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`the-three-messages`,content:`The three messages`},{id:`concepts-filter`,content:`Concepts filter`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:3,url:`#the-three-messages`,title:(0,n.jsx)(n.Fragment,{children:`The three messages`})},{depth:3,url:`#concepts-filter`,title:(0,n.jsx)(n.Fragment,{children:`Concepts filter`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,TypeTable:f}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`When the engine corrects a misspelled query, three different things could actually have happened to the
search: the corrected term fully replaced the original, both spellings were searched together, or nothing was
searched yet and the engine only proposes a correction. `,(0,n.jsx)(t.code,{children:`<did-you-mean>`}),` reads which one from the result and
renders the matching message, with links to switch spellings.`]}),`
`,(0,n.jsx)(a,{title:`Concept — applied changes`,children:(0,n.jsxs)(t.p,{children:[`Since engine 11.14, a corrected result reports `,(0,n.jsx)(t.code,{children:`didYouMean.text.appliedChanges`}),` — one entry per corrected term,
each naming the actual `,(0,n.jsx)(t.code,{children:`action`}),` the engine took (`,(0,n.jsx)(t.code,{children:`correction`}),`, `,(0,n.jsx)(t.code,{children:`expansion`}),`, or `,(0,n.jsx)(t.code,{children:`suggestion`}),`). Before 11.14 that
field does not exist, and the component falls back to inferring the action from `,(0,n.jsx)(t.code,{children:`spellingCorrectionMode`}),`.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`did-you-mean-basic`,title:`Rendered next to a result list`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`results.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { DidYouMeanComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Result } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"results-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [DidYouMeanComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    @if (result(); as r) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <did-you-mean [result]="r" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    }`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ResultsComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` result`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Result`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[`Which message renders depends entirely on the resolved `,(0,n.jsx)(t.code,{children:`action`}),` — a computed the component derives from the
result, never set directly:`]}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 714.1938749999999 1133.02" width="714.1938749999999" height="1133.02" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="Result" data-to="Has" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="127.157625,44.900000000000006 127.15762500000002,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Has" data-to="None" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="97.02345833333337,243.57083333333338 97.02345833333337,529.357 76.7695,529.357 76.7695,609.6569999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Has" data-to="Changes" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="157.2917916666667,243.57083333333333 157.2917916666667,285.70500000000004 325.81499999999994,285.70500000000004 325.81499999999994,366.005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Changes" data-to="UseAction" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes, all same action" points="249.67699999999996,594.4189999999999 249.67699999999996,682.5569999999999 104.62899999999996,682.5569999999999 104.62899999999996,762.8569999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Changes" data-to="Suggestion1" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes, actions differ" points="325.81499999999994,670.5569999999999 325.81499999999994,830.6199999999999 292.39799999999997,830.6199999999999 292.39799999999997,910.9199999999998" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Changes" data-to="Mode" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="401.9529999999999,594.4189999999999 401.9529999999999,682.5569999999999 521.4365,682.5569999999999 521.4365,762.857" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Mode" data-to="Correction" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="Correct" points="469.1957499999999,919.5792499999999 469.1957499999999,983.8199999999998 348.52487499999995,983.8199999999998 348.52487499999995,1076.12" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Mode" data-to="Expansion" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="Smart" points="521.4365,971.8199999999998 521.4365,1007.8199999999998 480.7188749999999,1007.8199999999998 480.7188749999999,1076.12" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Mode" data-to="Suggestion2" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="other" points="573.67725,919.5792499999998 573.67725,1007.8199999999998 614.394875,1007.8199999999998 614.394875,1076.12" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Has" data-to="None" data-label="no">
  <rect x="61.769499999999994" y="536.357" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="76.5345" y="551.507" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="Has" data-to="Changes" data-label="yes">
  <rect x="307.81499999999994" y="292.70500000000004" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="325.54999999999995" y="307.855" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="Changes" data-to="UseAction" data-label="yes, all same action">
  <rect x="50.62899999999996" y="689.5569999999999" width="107.34400000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="104.30099999999997" y="704.7069999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes, all same action</text>
</g>
<g class="edge-label" data-from="Changes" data-to="Suggestion1" data-label="yes, actions differ">
  <rect x="242.398" y="837.6199999999999" width="99.62200000000003" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="292.209" y="852.7699999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes, actions differ</text>
</g>
<g class="edge-label" data-from="Changes" data-to="Mode" data-label="no">
  <rect x="506.4364999999999" y="689.5569999999999" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="521.2014999999999" y="704.7069999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="Mode" data-to="Correction" data-label="Correct">
  <rect x="321.02487499999995" y="990.8199999999998" width="54.478" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="348.2638749999999" y="1005.9699999999998" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">Correct</text>
</g>
<g class="edge-label" data-from="Mode" data-to="Expansion" data-label="Smart">
  <rect x="458.2188749999999" y="1014.8199999999998" width="44.974000000000004" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="480.70587499999993" y="1029.9699999999998" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">Smart</text>
</g>
<g class="edge-label" data-from="Mode" data-to="Suggestion2" data-label="other">
  <rect x="592.894875" y="1014.8199999999998" width="42.598" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="614.1938749999999" y="1029.9699999999998" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">other</text>
</g>
<g class="node" data-id="Result" data-label="result().didYouMean.text" data-shape="rectangle">
  <rect x="34.67612500000001" y="8" width="184.96299999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="127.157625" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">result().didYouMean.text</text>
</g>
<g class="node" data-id="Has" data-label="corrected present?" data-shape="diamond">
  <polygon points="127.15762500000002,92.9 217.56012500000003,183.3025 127.15762500000002,273.70500000000004 36.75512500000002,183.3025" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="127.15762500000002" y="183.3025" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">corrected present?</text>
</g>
<g class="node" data-id="None" data-label="Nothing renders" data-shape="rectangle">
  <rect x="8" y="609.6569999999999" width="137.539" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="76.7695" y="628.107" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Nothing renders</text>
</g>
<g class="node" data-id="Changes" data-label="appliedChanges reported (engine ≥ 11.14)?" data-shape="diamond">
  <polygon points="325.81499999999994,366.005 478.0909999999999,518.281 325.81499999999994,670.5569999999999 173.539,518.281" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="325.81499999999994" y="518.281" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">appliedChanges reported (engine ≥ 11.14)?</text>
</g>
<g class="node" data-id="UseAction" data-label="Use that action" data-shape="rectangle">
  <rect x="41.41699999999997" y="762.8569999999999" width="126.424" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="104.62899999999998" y="781.3069999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Use that action</text>
</g>
<g class="node" data-id="Suggestion1" data-label="suggestion (safest default)" data-shape="rectangle">
  <rect x="195.84099999999998" y="910.9199999999998" width="193.11399999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="292.39799999999997" y="929.3699999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">suggestion (safest default)</text>
</g>
<g class="node" data-id="Mode" data-label="spellingCorrectionMode" data-shape="diamond">
  <polygon points="521.4364999999999,762.8569999999999 625.9179999999999,867.3384999999998 521.4364999999999,971.8199999999998 416.9549999999999,867.3384999999998" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="521.4364999999999" y="867.3384999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">spellingCorrectionMode</text>
</g>
<g class="node" data-id="Correction" data-label="correction" data-shape="rectangle">
  <rect x="296.4278749999999" y="1076.12" width="104.194" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="348.5248749999999" y="1094.57" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">correction</text>
</g>
<g class="node" data-id="Expansion" data-label="expansion" data-shape="rectangle">
  <rect x="428.62187499999993" y="1076.12" width="104.194" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="480.7188749999999" y="1094.57" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">expansion</text>
</g>
<g class="node" data-id="Suggestion2" data-label="suggestion" data-shape="rectangle">
  <rect x="560.815875" y="1076.12" width="107.158" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="614.394875" y="1094.57" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">suggestion</text>
</g>
</svg>`,chart:`flowchart TD
    Result["result().didYouMean.text"] --> Has{"corrected present?"}
    Has -->|no| None["Nothing renders"]
    Has -->|yes| Changes{"appliedChanges reported (engine ≥ 11.14)?"}
    Changes -->|"yes, all same action"| UseAction["Use that action"]
    Changes -->|"yes, actions differ"| Suggestion1["suggestion (safest default)"]
    Changes -->|no| Mode{"spellingCorrectionMode"}
    Mode -->|Correct| Correction["correction"]
    Mode -->|Smart| Expansion["expansion"]
    Mode -->|other| Suggestion2["suggestion"]`}),`
`,(0,n.jsxs)(t.p,{children:[`A mixed result — some terms corrected, others expanded — deliberately falls back to `,(0,n.jsx)(t.code,{children:`suggestion`}),`: it is the
only one of the three messages that does not assert a specific search behavior that may not actually have
happened for every term.`]}),`
`,(0,n.jsx)(t.h3,{id:`the-three-messages`,children:`The three messages`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Action`}),(0,n.jsx)(t.th,{children:`Meaning`}),(0,n.jsx)(t.th,{children:`Message`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`correction`})}),(0,n.jsx)(t.td,{children:`The original term was replaced`}),(0,n.jsxs)(t.td,{children:[`Showing results for `,(0,n.jsx)(t.strong,{children:`Catalon`}),`. Search instead for katalon`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`expansion`})}),(0,n.jsx)(t.td,{children:`Both spellings were searched together`}),(0,n.jsxs)(t.td,{children:[`Showing results for katalon and `,(0,n.jsx)(t.strong,{children:`Catalon`})]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`suggestion`})}),(0,n.jsx)(t.td,{children:`Only the original was searched`}),(0,n.jsxs)(t.td,{children:[`Did you mean: `,(0,n.jsx)(t.strong,{children:`Catalon`}),`?`]})]})]})]}),`
`,(0,n.jsx)(t.h3,{id:`concepts-filter`,children:`Concepts filter`}),`
`,(0,n.jsxs)(t.p,{children:[`The "concepts" filter is not sent to the engine as a filter: `,(0,n.jsx)(t.code,{children:`QueryParamsStore.getQuery()`}),` appends each of its values to the query text as an adjacency group, `,(0,n.jsx)(t.code,{children:`[value]`}),`. The engine's `,(0,n.jsx)(t.code,{children:`original`}),` and `,(0,n.jsx)(t.code,{children:`corrected`}),` texts therefore carry those groups too.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`DidYouMean`}),` removes them (`,(0,n.jsx)(t.code,{children:`stripConceptsFromText()`}),`, with the values from `,(0,n.jsx)(t.code,{children:`getConceptsFilterValues()`}),`), so that the message only shows what the user typed, and following a link never copies a concept into `,(0,n.jsx)(t.code,{children:`q`}),` while the filter is still applied. When the engine only corrected a concept, nothing is left to suggest and nothing is displayed.`]}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Query text sent`}),(0,n.jsxs)(t.th,{children:[`Engine `,(0,n.jsx)(t.code,{children:`corrected`})]}),(0,n.jsx)(t.th,{children:`Displayed`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`sinequaa [user interface]`}),` (concept "user interface")`]}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`Sinequa [user interface]`})}),(0,n.jsxs)(t.td,{children:[`Showing results for `,(0,n.jsx)(t.strong,{children:`Sinequa`}),`. Search instead for sinequaa`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`sinequa [user interfac]`}),` (concept "user interfac")`]}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`sinequa [user interface]`})}),(0,n.jsx)(t.td,{children:`nothing`})]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(f,{type:{result:{type:`Result | undefined`,description:`The query result to read didYouMean from. Nothing renders while undefined, or when there is no corrected text.`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`selectCorrected()`}),` and `,(0,n.jsx)(t.code,{children:`selectOriginal()`}),` are the two methods every message's links call — both patch
`,(0,n.jsx)(t.code,{children:`QueryParamsStore`}),` with `,(0,n.jsx)(t.code,{children:`spellingCorrectionMode: "dymonly"`}),` and navigate with the chosen text, so the engine
does not re-correct the choice the user just made.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`Selecting the correction re-triggers the same correction message`,children:(0,n.jsxs)(t.p,{children:[`Both `,(0,n.jsx)(t.code,{children:`selectCorrected()`}),` and `,(0,n.jsx)(t.code,{children:`selectOriginal()`}),` set `,(0,n.jsx)(t.code,{children:`spellingCorrectionMode: "dymonly"`}),` for exactly this
reason — it tells the engine "the user already chose a spelling, stop correcting". If a custom flow bypasses
these methods and re-runs the query without that mode, the same suggestion can resurface.`]})}),(0,n.jsx)(r,{title:`The message shown doesn't match what actually got searched`,children:(0,n.jsxs)(t.p,{children:[`Confirm the engine version reports `,(0,n.jsx)(t.code,{children:`appliedChanges`}),` (11.14+) — on an older engine the action is inferred from
`,(0,n.jsx)(t.code,{children:`spellingCorrectionMode`}),` alone, which is coarser: it describes the query-level setting, not what happened
per-term, so a partially-corrected query can display a message that overstates or understates the correction.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Query`,href:`/atomic-angular/results/query`,children:(0,n.jsx)(t.p,{children:`Where the Result this component reads from comes from.`})}),(0,n.jsx)(o,{title:`No Result`,href:`/atomic-angular/results/no-result`,children:(0,n.jsx)(t.p,{children:`The message for when correction still finds nothing.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};