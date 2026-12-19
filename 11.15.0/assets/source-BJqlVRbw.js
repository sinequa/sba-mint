import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Feature flags`,description:`Every key of the app's general.features/feedback configuration, which ones actually gate behavior, and the live admin editor for testing them.`,icon:`ToggleRight`},i=`

An application customizes its behavior mostly through the \`general\` object of its JSON configuration (a
top-level \`general\` key, or a \`general\` customJSON side-file) — read once through \`AppStore.general()\`. This
page is the one place that lists every key of \`general.features\`/\`general.feedback\` **and says which ones a
consumer actually checks**, since a name in the type is not a promise that anything reads it.

<Callout title="Concept — customJSON">
  Sinequa configuration ships either **inline**, inside the app's main JSON, or as a named **customJSON**
  side-file merged in under the same key at runtime. \`general.features.quickFilter\` reads identically either
  way — \`AppStore.general()\` resolves whichever source is present, inline or customJSON, and returns \`{}\` if
  neither is.
</Callout>

## Minimal example [#minimal-example]

Opening the live editor — an imperative dialog, like every other dialog in this library.

<CodeSample id="feature-flags-basic" title="Open the feature-flags editor">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, inject, Injector } from "@angular/core";
    import { FeatureFlags } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      template: \`<button type="button" (click)="openFeatureFlags()">Feature flags</button>\`,
    })
    export class SampleComponent {
      private readonly injector = inject(Injector);

      protected openFeatureFlags() {
        FeatureFlags.call(undefined, { injector: this.injector });
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

\`FeatureFlagsDialogComponent\` reads \`AppStore.general()\` and lets an **administrator** edit it live: every
edit rewrites the whole \`general\` object back onto the store through the same source it was read from (the
\`general\` customJSON if the app has one, otherwise inline \`data.general\`), so unknown keys the dialog does not
know about survive the round-trip. A non-administrator still gets the dialog, with an "admin only" notice
instead of the editor — there is no separate access check to remember on the caller's side.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 603.77 1115.716&#x22; width=&#x22;603.77&#x22; height=&#x22;1115.716&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;Caller&#x22; data-to=&#x22;Dialog&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;FeatureFlags.call()&#x22; points=&#x22;220.85674999999998,44.900000000000006 220.85674999999998,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Dialog&#x22; data-to=&#x22;Gate&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;isAdministrator() / isDelegatedAdmin()&#x22; points=&#x22;220.85674999999998,198.10000000000002 220.85674999999998,314.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Gate&#x22; data-to=&#x22;Notice&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;195.5390833333333,440.9883333333334 195.5390833333333,546.606 80.10400000000001,546.606 80.10400000000001,982.8159999999998&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Gate&#x22; data-to=&#x22;Editor&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;246.17441666666664,440.9883333333334 246.17441666666664,478.30600000000004 361.6094999999999,478.30600000000004 361.6094999999999,558.606&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Editor&#x22; data-to=&#x22;Apply&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;setAt(path)&#x22; points=&#x22;361.6094999999999,595.506 361.6094999999999,711.8059999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Apply&#x22; data-to=&#x22;Branch&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;general customJSON exists?&#x22; points=&#x22;361.6094999999999,748.7059999999999 361.6094999999999,865.0059999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Branch&#x22; data-to=&#x22;WriteJSON&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;343.20783333333327,957.0143333333332 343.20783333333327,987.4159999999998 236.23249999999996,987.4159999999998 236.23249999999996,1067.716&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Branch&#x22; data-to=&#x22;WriteData&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;380.01116666666655,957.0143333333332 380.01116666666655,987.4159999999998 486.9864999999999,987.4159999999998 486.9864999999999,1067.716&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Caller&#x22; data-to=&#x22;Dialog&#x22; data-label=&#x22;FeatureFlags.call()&#x22;>
  <rect x=&#x22;166.85674999999998&#x22; y=&#x22;87.9&#x22; width=&#x22;107.93800000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;220.82574999999997&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>FeatureFlags.call()</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Dialog&#x22; data-to=&#x22;Gate&#x22; data-label=&#x22;isAdministrator() / isDelegatedAdmin()&#x22;>
  <rect x=&#x22;124.85674999999999&#x22; y=&#x22;241.1&#x22; width=&#x22;191.69199999999998&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;220.70274999999998&#x22; y=&#x22;256.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>isAdministrator() / isDelegatedAdmin()</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Gate&#x22; data-to=&#x22;Notice&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;65.10400000000001&#x22; y=&#x22;909.5159999999998&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;79.86900000000001&#x22; y=&#x22;924.6659999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Gate&#x22; data-to=&#x22;Editor&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;343.6094999999999&#x22; y=&#x22;485.30600000000004&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;361.3444999999999&#x22; y=&#x22;500.456&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Editor&#x22; data-to=&#x22;Apply&#x22; data-label=&#x22;setAt(path)&#x22;>
  <rect x=&#x22;327.6094999999999&#x22; y=&#x22;638.506&#x22; width=&#x22;67.546&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;361.38249999999994&#x22; y=&#x22;653.656&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>setAt(path)</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Apply&#x22; data-to=&#x22;Branch&#x22; data-label=&#x22;general customJSON exists?&#x22;>
  <rect x=&#x22;284.1094999999999&#x22; y=&#x22;791.7059999999999&#x22; width=&#x22;154.27&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;361.2444999999999&#x22; y=&#x22;806.8559999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>general customJSON exists?</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Branch&#x22; data-to=&#x22;WriteJSON&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;218.23249999999996&#x22; y=&#x22;994.4159999999998&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;235.96749999999997&#x22; y=&#x22;1009.5659999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Branch&#x22; data-to=&#x22;WriteData&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;471.9864999999999&#x22; y=&#x22;994.4159999999998&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;486.7514999999999&#x22; y=&#x22;1009.5659999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Caller&#x22; data-label=&#x22;Caller&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;182.09774999999996&#x22; y=&#x22;8&#x22; width=&#x22;77.518&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;220.85674999999998&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Caller</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Dialog&#x22; data-label=&#x22;FeatureFlagsDialogComponent&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;107.99775&#x22; y=&#x22;161.2&#x22; width=&#x22;225.71799999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;220.85674999999998&#x22; y=&#x22;179.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>FeatureFlagsDialogComponent</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Gate&#x22; data-label=&#x22;Administrator?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;220.85674999999998,314.4000000000001 296.80975,390.35300000000007 220.85674999999998,466.30600000000004 144.90374999999997,390.35300000000007&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;220.85674999999998&#x22; y=&#x22;390.35300000000007&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Administrator?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Notice&#x22; data-label=&#x22;Admin-only notice&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;982.8159999999998&#x22; width=&#x22;144.20800000000003&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;80.10400000000001&#x22; y=&#x22;1001.2659999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Admin-only notice</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Editor&#x22; data-label=&#x22;Grouped toggles, feedback switches, logos, converters&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;180.20800000000003&#x22; y=&#x22;558.606&#x22; width=&#x22;362.8029999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;361.6094999999999&#x22; y=&#x22;577.056&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Grouped toggles, feedback switches, logos, converters</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Apply&#x22; data-label=&#x22;applyGeneral&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;300.62049999999994&#x22; y=&#x22;711.8059999999999&#x22; width=&#x22;121.97800000000001&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;361.6094999999999&#x22; y=&#x22;730.256&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>applyGeneral</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Branch&#x22; data-label=&#x22;Source&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;361.6094999999999,865.0059999999999 416.8144999999999,920.2109999999999 361.6094999999999,975.4159999999999 306.4044999999999,920.2109999999999&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;361.6094999999999&#x22; y=&#x22;920.2109999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Source</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;WriteJSON&#x22; data-label=&#x22;AppStore.update customJSONs&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;122.262&#x22; y=&#x22;1067.716&#x22; width=&#x22;227.94099999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;236.23249999999996&#x22; y=&#x22;1086.166&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>AppStore.update customJSONs</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;WriteData&#x22; data-label=&#x22;AppStore.update data.general&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;378.203&#x22; y=&#x22;1067.716&#x22; width=&#x22;217.56699999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;486.9865&#x22; y=&#x22;1086.166&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>AppStore.update data.general</text>
</g>
</svg>"
  chart="flowchart TD
    Caller -- &#x22;FeatureFlags.call()&#x22; --> Dialog[FeatureFlagsDialogComponent]
    Dialog -- &#x22;isAdministrator() / isDelegatedAdmin()&#x22; --> Gate{Administrator?}
    Gate -->|no| Notice[&#x22;Admin-only notice&#x22;]
    Gate -->|yes| Editor[Grouped toggles, feedback switches, logos, converters]
    Editor -- &#x22;setAt(path)&#x22; --> Apply[applyGeneral]
    Apply -- &#x22;general customJSON exists?&#x22; --> Branch{Source}
    Branch -->|yes| WriteJSON[&#x22;AppStore.update customJSONs&#x22;]
    Branch -->|no| WriteData[&#x22;AppStore.update data.general&#x22;]"
/>

Changes apply to the current session only — nothing is persisted back to the backend configuration — which is
what makes the tool suitable for testing a behavior without touching the deployment.

## Options [#options]

### \`general.features\` — boolean flags [#generalfeatures--boolean-flags]

<TypeTable
  type="{
  quickFilter: { type: &#x22;boolean&#x22;, description: &#x22;List/tree: clicking an item's label applies its filter immediately. Consumed — see aggregation Pitfalls.&#x22; },
  showAggregationItemCount: { type: &#x22;boolean&#x22;, description: &#x22;Consumed by the aggregation item count display.&#x22; },
  previewMultiConversion: { type: &#x22;boolean&#x22;, description: &#x22;Consumed by the preview's format-conversion picker.&#x22; },
  persistFiltersAcrossTabs: { type: &#x22;boolean&#x22;, description: &#x22;Consumed by the tabs feature to keep filters when switching tabs.&#x22; },
  filterLinkChildren: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Parent/children cascade of aggregation trees. A missing key means true, only an explicit false turns it off. A selected parent is sent as \`/parent/*\`.&#x22; },
  allowChangePassword: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Consumed — gates the change-password entry point together with an editable partition and a credentials auth mode.&#x22;,
  },
  editablepartition: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Deprecated and inert — nothing in the library or in Mint reads this key. No longer listed in the dialog's catalog: it only shows up there, as an extra flag, when the stored configuration still carries it. Drop it from your configuration.&#x22;,
  },
  advancedSearch: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Deprecated and inert — nothing in the library or in Mint reads this key. No longer listed in the dialog's catalog: it only shows up there, as an extra flag, when the stored configuration still carries it. Drop it from your configuration.&#x22;,
  },
  allowChatDrawer: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Deprecated and inert — it gated the chat of the removed drawer. No longer listed in the dialog's catalog: it only shows up there, as an extra flag, when the stored configuration still carries it. Drop it from your configuration.&#x22;,
  },
  expandPreview: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Deprecated and inert — nothing in the library or in Mint reads this key. No longer listed in the dialog's catalog: it only shows up there, as an extra flag, when the stored configuration still carries it. Drop it from your configuration.&#x22;,
  },
  allowSearch: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Typed only — the library never reads it. Application-level switch for search, new search, history and collections: \`true\` shows them, \`false\` hides them, absent keeps the application's automatic rule.&#x22;,
  },
  allowAgent: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Typed only — the library never reads it. Application-level switch for the agent (chat): \`true\` shows it, \`false\` hides it, absent keeps the application's automatic rule (license, agents configuration).&#x22;,
  },
  agentHome: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Typed only — the library never reads it. Application-level switch: when both the search and the agent are shown, \`true\` makes the root page open the agent instead of the search; absent or \`false\` keeps the search. Ignored while the agent is not shown.&#x22;,
  },
  allowWorkspaces: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Typed only — the library never reads it. Application-level switch for the workspaces: \`true\` shows them, \`false\` hides them, absent keeps the application's automatic rule. It does not replace the license: the application also requires \`LicenseCapabilitiesService.agentWorkspaceAvailable()\` (\`features.isAvailable.agentWorkspace\`), so \`true\` never shows the workspaces on a grid whose license does not grant them.&#x22;,
  },
  allowAgentBuilder: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Read by \`LicenseCapabilitiesService.agentBuilderAvailable()\`: the Agent Builder is allowed only when the license allows it AND this flag is \`true\`. Absent or \`false\` means not allowed.&#x22;,
  },
  &#x22;assistant.usePrefixName&#x22;: { type: &#x22;boolean&#x22;, description: &#x22;Consumed by the assistant feature.&#x22; },
  &#x22;filters.homepage&#x22;: { type: &#x22;boolean&#x22;, description: &#x22;Consumed — see Filters bar's homepage behavior.&#x22; },
  &#x22;userProfile.enabled&#x22;: { type: &#x22;boolean&#x22;, description: &#x22;Consumed — gates the User Profile entry point.&#x22; },
}"
/>

### \`general.feedback\` — six independent switches [#generalfeedback--six-independent-switches]

<TypeTable
  type="{
  like: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Absent is treated as enabled — every switch defaults to on.&#x22; },
  dislike: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22; },
  content: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22; },
  ui: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22; },
  lang: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22; },
  other: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Toggling a flag in the editor changes nothing in the running app">
    Check it against the tables above first. \`allowSearch\`, \`allowAgent\`, \`agentHome\`, \`allowWorkspaces\` and \`allowAgentBuilder\` are
    typed and editable here, but the library never reads them (except \`allowAgentBuilder\`, read by \`LicenseCapabilitiesService\`): the application decides what each one gates (an application showing the Workspaces should also require \`LicenseCapabilitiesService.agentWorkspaceAvailable()\`, the license part: \`features.isAvailable.agentWorkspace\`), so
    toggling them only has an effect in an application that reads them. \`editablepartition\`, \`advancedSearch\` and
    \`expandPreview\` are deprecated: nothing reads them anywhere, so they are no longer in the editor's catalog and only
    show up there, as extras, when a stored configuration still carries them. This was confirmed by searching the
    library's sources (and Mint's) for a reader of each key, not assumed from the name.
  </Accordion>

  <Accordion title="APP_FEATURES injection token has no effect">
    \`APP_FEATURES\` is deprecated — it is a separate, older injection token, unrelated to \`general.features\` and not
    read by this dialog or by \`AppStore\`. Use \`general.features\` (edited here, read via \`AppStore.general()\`)
    instead.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Keyboard shortcuts" href="/atomic-angular/reference/keyboard-shortcuts">
    The service, directive and help dialog behind every registered shortcut.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"An application customizes its behavior mostly through the `general` object of its JSON configuration (a\ntop-level `general` key, or a `general` customJSON side-file) — read once through `AppStore.general()`. This\npage is the one place that lists every key of `general.features`/`general.feedback` **and says which ones a\nconsumer actually checks**, since a name in the type is not a promise that anything reads it."},{heading:void 0,content:"Sinequa configuration ships either **inline**, inside the app's main JSON, or as a named **customJSON**\nside-file merged in under the same key at runtime. `general.features.quickFilter` reads identically either\nway — `AppStore.general()` resolves whichever source is present, inline or customJSON, and returns `{}` if\nneither is."},{heading:`minimal-example`,content:`Opening the live editor — an imperative dialog, like every other dialog in this library.`},{heading:`how-it-works`,content:'`FeatureFlagsDialogComponent` reads `AppStore.general()` and lets an **administrator** edit it live: every\nedit rewrites the whole `general` object back onto the store through the same source it was read from (the\n`general` customJSON if the app has one, otherwise inline `data.general`), so unknown keys the dialog does not\nknow about survive the round-trip. A non-administrator still gets the dialog, with an "admin only" notice\ninstead of the editor — there is no separate access check to remember on the caller\'s side.'},{heading:`how-it-works`,content:`Changes apply to the current session only — nothing is persisted back to the backend configuration — which is
what makes the tool suitable for testing a behavior without touching the deployment.`},{heading:`generalfeatures--boolean-flags`,content:`<TypeTable
  type="{
  quickFilter: { type: &#x22;boolean&#x22;, description: &#x22;List/tree: clicking an item's label applies its filter immediately. Consumed — see aggregation Pitfalls.&#x22; },
  showAggregationItemCount: { type: &#x22;boolean&#x22;, description: &#x22;Consumed by the aggregation item count display.&#x22; },
  previewMultiConversion: { type: &#x22;boolean&#x22;, description: &#x22;Consumed by the preview's format-conversion picker.&#x22; },
  persistFiltersAcrossTabs: { type: &#x22;boolean&#x22;, description: &#x22;Consumed by the tabs feature to keep filters when switching tabs.&#x22; },
  filterLinkChildren: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Parent/children cascade of aggregation trees. A missing key means true, only an explicit false turns it off. A selected parent is sent as \`/parent/*\`.&#x22; },
  allowChangePassword: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Consumed — gates the change-password entry point together with an editable partition and a credentials auth mode.&#x22;,
  },
  editablepartition: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Deprecated and inert — nothing in the library or in Mint reads this key. No longer listed in the dialog's catalog: it only shows up there, as an extra flag, when the stored configuration still carries it. Drop it from your configuration.&#x22;,
  },
  advancedSearch: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Deprecated and inert — nothing in the library or in Mint reads this key. No longer listed in the dialog's catalog: it only shows up there, as an extra flag, when the stored configuration still carries it. Drop it from your configuration.&#x22;,
  },
  allowChatDrawer: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Deprecated and inert — it gated the chat of the removed drawer. No longer listed in the dialog's catalog: it only shows up there, as an extra flag, when the stored configuration still carries it. Drop it from your configuration.&#x22;,
  },
  expandPreview: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Deprecated and inert — nothing in the library or in Mint reads this key. No longer listed in the dialog's catalog: it only shows up there, as an extra flag, when the stored configuration still carries it. Drop it from your configuration.&#x22;,
  },
  allowSearch: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Typed only — the library never reads it. Application-level switch for search, new search, history and collections: \`true\` shows them, \`false\` hides them, absent keeps the application's automatic rule.&#x22;,
  },
  allowAgent: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Typed only — the library never reads it. Application-level switch for the agent (chat): \`true\` shows it, \`false\` hides it, absent keeps the application's automatic rule (license, agents configuration).&#x22;,
  },
  agentHome: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Typed only — the library never reads it. Application-level switch: when both the search and the agent are shown, \`true\` makes the root page open the agent instead of the search; absent or \`false\` keeps the search. Ignored while the agent is not shown.&#x22;,
  },
  allowWorkspaces: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Typed only — the library never reads it. Application-level switch for the workspaces: \`true\` shows them, \`false\` hides them, absent keeps the application's automatic rule. It does not replace the license: the application also requires \`LicenseCapabilitiesService.agentWorkspaceAvailable()\` (\`features.isAvailable.agentWorkspace\`), so \`true\` never shows the workspaces on a grid whose license does not grant them.&#x22;,
  },
  allowAgentBuilder: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Read by \`LicenseCapabilitiesService.agentBuilderAvailable()\`: the Agent Builder is allowed only when the license allows it AND this flag is \`true\`. Absent or \`false\` means not allowed.&#x22;,
  },
  &#x22;assistant.usePrefixName&#x22;: { type: &#x22;boolean&#x22;, description: &#x22;Consumed by the assistant feature.&#x22; },
  &#x22;filters.homepage&#x22;: { type: &#x22;boolean&#x22;, description: &#x22;Consumed — see Filters bar's homepage behavior.&#x22; },
  &#x22;userProfile.enabled&#x22;: { type: &#x22;boolean&#x22;, description: &#x22;Consumed — gates the User Profile entry point.&#x22; },
}"
/>`},{heading:`generalfeedback--six-independent-switches`,content:`<TypeTable
  type="{
  like: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Absent is treated as enabled — every switch defaults to on.&#x22; },
  dislike: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22; },
  content: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22; },
  ui: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22; },
  lang: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22; },
  other: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22; },
}"
/>`},{heading:`pitfalls`,content:"Check it against the tables above first. `allowSearch`, `allowAgent`, `agentHome`, `allowWorkspaces` and `allowAgentBuilder` are\ntyped and editable here, but the library never reads them (except `allowAgentBuilder`, read by `LicenseCapabilitiesService`): the application decides what each one gates (an application showing the Workspaces should also require `LicenseCapabilitiesService.agentWorkspaceAvailable()`, the license part: `features.isAvailable.agentWorkspace`), so\ntoggling them only has an effect in an application that reads them. `editablepartition`, `advancedSearch` and\n`expandPreview` are deprecated: nothing reads them anywhere, so they are no longer in the editor's catalog and only\nshow up there, as extras, when a stored configuration still carries them. This was confirmed by searching the\nlibrary's sources (and Mint's) for a reader of each key, not assumed from the name."},{heading:`pitfalls`,content:"`APP_FEATURES` is deprecated — it is a separate, older injection token, unrelated to `general.features` and not\nread by this dialog or by `AppStore`. Use `general.features` (edited here, read via `AppStore.general()`)\ninstead."},{heading:`whats-next`,content:`The service, directive and help dialog behind every registered shortcut.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`options`,content:`Options`},{id:`generalfeatures--boolean-flags`,content:"`general.features` — boolean flags"},{id:`generalfeedback--six-independent-switches`,content:"`general.feedback` — six independent switches"},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:3,url:`#generalfeatures--boolean-flags`,title:(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(`code`,{children:`general.features`}),` — boolean flags`]})},{depth:3,url:`#generalfeedback--six-independent-switches`,title:(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(`code`,{children:`general.feedback`}),` — six independent switches`]})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,TypeTable:f}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`An application customizes its behavior mostly through the `,(0,n.jsx)(t.code,{children:`general`}),` object of its JSON configuration (a
top-level `,(0,n.jsx)(t.code,{children:`general`}),` key, or a `,(0,n.jsx)(t.code,{children:`general`}),` customJSON side-file) — read once through `,(0,n.jsx)(t.code,{children:`AppStore.general()`}),`. This
page is the one place that lists every key of `,(0,n.jsx)(t.code,{children:`general.features`}),`/`,(0,n.jsx)(t.code,{children:`general.feedback`}),` `,(0,n.jsx)(t.strong,{children:`and says which ones a
consumer actually checks`}),`, since a name in the type is not a promise that anything reads it.`]}),`
`,(0,n.jsx)(a,{title:`Concept — customJSON`,children:(0,n.jsxs)(t.p,{children:[`Sinequa configuration ships either `,(0,n.jsx)(t.strong,{children:`inline`}),`, inside the app's main JSON, or as a named `,(0,n.jsx)(t.strong,{children:`customJSON`}),`
side-file merged in under the same key at runtime. `,(0,n.jsx)(t.code,{children:`general.features.quickFilter`}),` reads identically either
way — `,(0,n.jsx)(t.code,{children:`AppStore.general()`}),` resolves whichever source is present, inline or customJSON, and returns `,(0,n.jsx)(t.code,{children:`{}`}),` if
neither is.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(t.p,{children:`Opening the live editor — an imperative dialog, like every other dialog in this library.`}),`
`,(0,n.jsx)(c,{id:`feature-flags-basic`,title:`Open the feature-flags editor`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, inject, Injector } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { FeatureFlags } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<button type="button" (click)="openFeatureFlags()">Feature flags</button>`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` injector`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(Injector);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` openFeatureFlags`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    FeatureFlags.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`call`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, { injector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.injector });`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`FeatureFlagsDialogComponent`}),` reads `,(0,n.jsx)(t.code,{children:`AppStore.general()`}),` and lets an `,(0,n.jsx)(t.strong,{children:`administrator`}),` edit it live: every
edit rewrites the whole `,(0,n.jsx)(t.code,{children:`general`}),` object back onto the store through the same source it was read from (the
`,(0,n.jsx)(t.code,{children:`general`}),` customJSON if the app has one, otherwise inline `,(0,n.jsx)(t.code,{children:`data.general`}),`), so unknown keys the dialog does not
know about survive the round-trip. A non-administrator still gets the dialog, with an "admin only" notice
instead of the editor — there is no separate access check to remember on the caller's side.`]}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 603.77 1115.716" width="603.77" height="1115.716" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="Caller" data-to="Dialog" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="FeatureFlags.call()" points="220.85674999999998,44.900000000000006 220.85674999999998,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Dialog" data-to="Gate" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="isAdministrator() / isDelegatedAdmin()" points="220.85674999999998,198.10000000000002 220.85674999999998,314.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Gate" data-to="Notice" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="195.5390833333333,440.9883333333334 195.5390833333333,546.606 80.10400000000001,546.606 80.10400000000001,982.8159999999998" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Gate" data-to="Editor" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="246.17441666666664,440.9883333333334 246.17441666666664,478.30600000000004 361.6094999999999,478.30600000000004 361.6094999999999,558.606" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Editor" data-to="Apply" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="setAt(path)" points="361.6094999999999,595.506 361.6094999999999,711.8059999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Apply" data-to="Branch" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="general customJSON exists?" points="361.6094999999999,748.7059999999999 361.6094999999999,865.0059999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Branch" data-to="WriteJSON" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="343.20783333333327,957.0143333333332 343.20783333333327,987.4159999999998 236.23249999999996,987.4159999999998 236.23249999999996,1067.716" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Branch" data-to="WriteData" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="380.01116666666655,957.0143333333332 380.01116666666655,987.4159999999998 486.9864999999999,987.4159999999998 486.9864999999999,1067.716" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Caller" data-to="Dialog" data-label="FeatureFlags.call()">
  <rect x="166.85674999999998" y="87.9" width="107.93800000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="220.82574999999997" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">FeatureFlags.call()</text>
</g>
<g class="edge-label" data-from="Dialog" data-to="Gate" data-label="isAdministrator() / isDelegatedAdmin()">
  <rect x="124.85674999999999" y="241.1" width="191.69199999999998" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="220.70274999999998" y="256.25" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">isAdministrator() / isDelegatedAdmin()</text>
</g>
<g class="edge-label" data-from="Gate" data-to="Notice" data-label="no">
  <rect x="65.10400000000001" y="909.5159999999998" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="79.86900000000001" y="924.6659999999998" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="Gate" data-to="Editor" data-label="yes">
  <rect x="343.6094999999999" y="485.30600000000004" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="361.3444999999999" y="500.456" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="Editor" data-to="Apply" data-label="setAt(path)">
  <rect x="327.6094999999999" y="638.506" width="67.546" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="361.38249999999994" y="653.656" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">setAt(path)</text>
</g>
<g class="edge-label" data-from="Apply" data-to="Branch" data-label="general customJSON exists?">
  <rect x="284.1094999999999" y="791.7059999999999" width="154.27" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="361.2444999999999" y="806.8559999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">general customJSON exists?</text>
</g>
<g class="edge-label" data-from="Branch" data-to="WriteJSON" data-label="yes">
  <rect x="218.23249999999996" y="994.4159999999998" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="235.96749999999997" y="1009.5659999999998" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="Branch" data-to="WriteData" data-label="no">
  <rect x="471.9864999999999" y="994.4159999999998" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="486.7514999999999" y="1009.5659999999998" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="node" data-id="Caller" data-label="Caller" data-shape="rectangle">
  <rect x="182.09774999999996" y="8" width="77.518" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="220.85674999999998" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Caller</text>
</g>
<g class="node" data-id="Dialog" data-label="FeatureFlagsDialogComponent" data-shape="rectangle">
  <rect x="107.99775" y="161.2" width="225.71799999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="220.85674999999998" y="179.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">FeatureFlagsDialogComponent</text>
</g>
<g class="node" data-id="Gate" data-label="Administrator?" data-shape="diamond">
  <polygon points="220.85674999999998,314.4000000000001 296.80975,390.35300000000007 220.85674999999998,466.30600000000004 144.90374999999997,390.35300000000007" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="220.85674999999998" y="390.35300000000007" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Administrator?</text>
</g>
<g class="node" data-id="Notice" data-label="Admin-only notice" data-shape="rectangle">
  <rect x="8" y="982.8159999999998" width="144.20800000000003" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="80.10400000000001" y="1001.2659999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Admin-only notice</text>
</g>
<g class="node" data-id="Editor" data-label="Grouped toggles, feedback switches, logos, converters" data-shape="rectangle">
  <rect x="180.20800000000003" y="558.606" width="362.8029999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="361.6094999999999" y="577.056" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Grouped toggles, feedback switches, logos, converters</text>
</g>
<g class="node" data-id="Apply" data-label="applyGeneral" data-shape="rectangle">
  <rect x="300.62049999999994" y="711.8059999999999" width="121.97800000000001" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="361.6094999999999" y="730.256" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">applyGeneral</text>
</g>
<g class="node" data-id="Branch" data-label="Source" data-shape="diamond">
  <polygon points="361.6094999999999,865.0059999999999 416.8144999999999,920.2109999999999 361.6094999999999,975.4159999999999 306.4044999999999,920.2109999999999" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="361.6094999999999" y="920.2109999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Source</text>
</g>
<g class="node" data-id="WriteJSON" data-label="AppStore.update customJSONs" data-shape="rectangle">
  <rect x="122.262" y="1067.716" width="227.94099999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="236.23249999999996" y="1086.166" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">AppStore.update customJSONs</text>
</g>
<g class="node" data-id="WriteData" data-label="AppStore.update data.general" data-shape="rectangle">
  <rect x="378.203" y="1067.716" width="217.56699999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="486.9865" y="1086.166" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">AppStore.update data.general</text>
</g>
</svg>`,chart:`flowchart TD
    Caller -- "FeatureFlags.call()" --> Dialog[FeatureFlagsDialogComponent]
    Dialog -- "isAdministrator() / isDelegatedAdmin()" --> Gate{Administrator?}
    Gate -->|no| Notice["Admin-only notice"]
    Gate -->|yes| Editor[Grouped toggles, feedback switches, logos, converters]
    Editor -- "setAt(path)" --> Apply[applyGeneral]
    Apply -- "general customJSON exists?" --> Branch{Source}
    Branch -->|yes| WriteJSON["AppStore.update customJSONs"]
    Branch -->|no| WriteData["AppStore.update data.general"]`}),`
`,(0,n.jsx)(t.p,{children:`Changes apply to the current session only — nothing is persisted back to the backend configuration — which is
what makes the tool suitable for testing a behavior without touching the deployment.`}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsxs)(t.h3,{id:`generalfeatures--boolean-flags`,children:[(0,n.jsx)(t.code,{children:`general.features`}),` — boolean flags`]}),`
`,(0,n.jsx)(f,{type:{quickFilter:{type:`boolean`,description:`List/tree: clicking an item's label applies its filter immediately. Consumed — see aggregation Pitfalls.`},showAggregationItemCount:{type:`boolean`,description:`Consumed by the aggregation item count display.`},previewMultiConversion:{type:`boolean`,description:`Consumed by the preview's format-conversion picker.`},persistFiltersAcrossTabs:{type:`boolean`,description:`Consumed by the tabs feature to keep filters when switching tabs.`},filterLinkChildren:{type:`boolean`,default:`true`,description:"Parent/children cascade of aggregation trees. A missing key means true, only an explicit false turns it off. A selected parent is sent as `/parent/*`."},allowChangePassword:{type:`boolean`,description:`Consumed — gates the change-password entry point together with an editable partition and a credentials auth mode.`},editablepartition:{type:`boolean`,description:`Deprecated and inert — nothing in the library or in Mint reads this key. No longer listed in the dialog's catalog: it only shows up there, as an extra flag, when the stored configuration still carries it. Drop it from your configuration.`},advancedSearch:{type:`boolean`,description:`Deprecated and inert — nothing in the library or in Mint reads this key. No longer listed in the dialog's catalog: it only shows up there, as an extra flag, when the stored configuration still carries it. Drop it from your configuration.`},allowChatDrawer:{type:`boolean`,description:`Deprecated and inert — it gated the chat of the removed drawer. No longer listed in the dialog's catalog: it only shows up there, as an extra flag, when the stored configuration still carries it. Drop it from your configuration.`},expandPreview:{type:`boolean`,description:`Deprecated and inert — nothing in the library or in Mint reads this key. No longer listed in the dialog's catalog: it only shows up there, as an extra flag, when the stored configuration still carries it. Drop it from your configuration.`},allowSearch:{type:`boolean`,description:"Typed only — the library never reads it. Application-level switch for search, new search, history and collections: `true` shows them, `false` hides them, absent keeps the application's automatic rule."},allowAgent:{type:`boolean`,description:"Typed only — the library never reads it. Application-level switch for the agent (chat): `true` shows it, `false` hides it, absent keeps the application's automatic rule (license, agents configuration)."},agentHome:{type:`boolean`,description:"Typed only — the library never reads it. Application-level switch: when both the search and the agent are shown, `true` makes the root page open the agent instead of the search; absent or `false` keeps the search. Ignored while the agent is not shown."},allowWorkspaces:{type:`boolean`,description:"Typed only — the library never reads it. Application-level switch for the workspaces: `true` shows them, `false` hides them, absent keeps the application's automatic rule. It does not replace the license: the application also requires `LicenseCapabilitiesService.agentWorkspaceAvailable()` (`features.isAvailable.agentWorkspace`), so `true` never shows the workspaces on a grid whose license does not grant them."},allowAgentBuilder:{type:`boolean`,description:"Read by `LicenseCapabilitiesService.agentBuilderAvailable()`: the Agent Builder is allowed only when the license allows it AND this flag is `true`. Absent or `false` means not allowed."},"assistant.usePrefixName":{type:`boolean`,description:`Consumed by the assistant feature.`},"filters.homepage":{type:`boolean`,description:`Consumed — see Filters bar's homepage behavior.`},"userProfile.enabled":{type:`boolean`,description:`Consumed — gates the User Profile entry point.`}}}),`
`,(0,n.jsxs)(t.h3,{id:`generalfeedback--six-independent-switches`,children:[(0,n.jsx)(t.code,{children:`general.feedback`}),` — six independent switches`]}),`
`,(0,n.jsx)(f,{type:{like:{type:`boolean`,default:`true`,description:`Absent is treated as enabled — every switch defaults to on.`},dislike:{type:`boolean`,default:`true`},content:{type:`boolean`,default:`true`},ui:{type:`boolean`,default:`true`},lang:{type:`boolean`,default:`true`},other:{type:`boolean`,default:`true`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`Toggling a flag in the editor changes nothing in the running app`,children:(0,n.jsxs)(t.p,{children:[`Check it against the tables above first. `,(0,n.jsx)(t.code,{children:`allowSearch`}),`, `,(0,n.jsx)(t.code,{children:`allowAgent`}),`, `,(0,n.jsx)(t.code,{children:`agentHome`}),`, `,(0,n.jsx)(t.code,{children:`allowWorkspaces`}),` and `,(0,n.jsx)(t.code,{children:`allowAgentBuilder`}),` are
typed and editable here, but the library never reads them (except `,(0,n.jsx)(t.code,{children:`allowAgentBuilder`}),`, read by `,(0,n.jsx)(t.code,{children:`LicenseCapabilitiesService`}),`): the application decides what each one gates (an application showing the Workspaces should also require `,(0,n.jsx)(t.code,{children:`LicenseCapabilitiesService.agentWorkspaceAvailable()`}),`, the license part: `,(0,n.jsx)(t.code,{children:`features.isAvailable.agentWorkspace`}),`), so
toggling them only has an effect in an application that reads them. `,(0,n.jsx)(t.code,{children:`editablepartition`}),`, `,(0,n.jsx)(t.code,{children:`advancedSearch`}),` and
`,(0,n.jsx)(t.code,{children:`expandPreview`}),` are deprecated: nothing reads them anywhere, so they are no longer in the editor's catalog and only
show up there, as extras, when a stored configuration still carries them. This was confirmed by searching the
library's sources (and Mint's) for a reader of each key, not assumed from the name.`]})}),(0,n.jsx)(r,{title:`APP_FEATURES injection token has no effect`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`APP_FEATURES`}),` is deprecated — it is a separate, older injection token, unrelated to `,(0,n.jsx)(t.code,{children:`general.features`}),` and not
read by this dialog or by `,(0,n.jsx)(t.code,{children:`AppStore`}),`. Use `,(0,n.jsx)(t.code,{children:`general.features`}),` (edited here, read via `,(0,n.jsx)(t.code,{children:`AppStore.general()`}),`)
instead.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(s,{children:(0,n.jsx)(o,{title:`Keyboard shortcuts`,href:`/atomic-angular/reference/keyboard-shortcuts`,children:(0,n.jsx)(t.p,{children:`The service, directive and help dialog behind every registered shortcut.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};