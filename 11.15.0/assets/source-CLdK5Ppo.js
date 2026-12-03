import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Alerts`,description:`List a user's search alerts with their schedule, switch, reorder and delete them, and create or edit one through a callable Signal Forms dialog.`,icon:`BellRing`},i=`

An alert is a saved query the server re-runs on a schedule — a frequency, the weekdays it repeats on, a time of
day. \`<Alerts>\` lists them (name and schedule on each row), switches them on or off, reorders and deletes them;
\`AlertForm\` opens the dialog that creates or edits one, and \`<alert-form>\` is the same form without the dialog, for
any other container.

<Callout title="Concept — alert">
  Unlike a saved search a user re-runs by hand, an alert is re-run **by the server** on a schedule, and (depending
  on how the deployment is configured) can notify the user out of band when new matches appear.
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="alerts-basic" title="The list, and opening the create dialog">
  <Lang value="angular">
    <Tabs items="[&#x22;sample.component.ts&#x22;]">
      <Tab value="sample.component.ts">
        \`\`\`ts title="sample.component.ts"
        import { Component, inject, Injector } from "@angular/core";
        import { AlertForm, AlertsComponent } from "@sinequa/atomic-angular";

        @Component({
          selector: "sample-component",
          imports: [AlertsComponent],
          template: \`
            <Alerts />
            <button type="button" (click)="createAlert()">New alert</button>
          \`,
        })
        export class SampleComponent {
          private readonly injector = inject(Injector);

          protected async createAlert() {
            // Omit the index to create; pass one to edit UserSettingsStore.alerts()[index].
            await AlertForm.call(undefined, { injector: this.injector });
          }
        }
        \`\`\`
      </Tab>
    </Tabs>
  </Lang>
</CodeSample>

\`AlertForm\` is a callable, not a component — there is nothing to place in a template and no \`opened\` flag to
drive. The returned promise resolves with the \`DialogEvent\` that closed it: \`"dialog-confirm"\` when the alert
was saved, \`"dialog-cancel"\` otherwise. The dialog only hosts the form: the fields, the validation and the save
are those of \`AlertFormComponent\`, which you can place anywhere (see [Using the form outside a dialog](#using-the-form-outside-a-dialog)).

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 1616.3479999999997 746.3&#x22; width=&#x22;1616.3479999999997&#x22; height=&#x22;746.3&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Call&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;click a row&#x22; points=&#x22;1011.2098333333332,44.900000000000006 1011.2098333333332,80.9 932.2209999999999,80.9 932.2209999999999,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;List&#x22; data-to=&#x22;CallNew&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;create&#x22; points=&#x22;1058.7851666666666,44.900000000000006 1058.7851666666666,80.9 1137.774,80.9 1137.774,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Call&#x22; data-to=&#x22;Dialog&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;932.2209999999999,198.10000000000002 932.2209999999999,234.10000000000002 1017.1378333333332,234.10000000000002 1017.1378333333332,246.10000000000002&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;CallNew&#x22; data-to=&#x22;Dialog&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;1137.774,198.10000000000002 1137.774,234.10000000000002 1052.8571666666667,234.10000000000002 1052.8571666666667,246.10000000000002&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Dialog&#x22; data-to=&#x22;Form&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;1034.9975,283 1034.9975,307 970.1468333333332,307 970.1468333333332,484.20000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Dialog&#x22; data-to=&#x22;Footer&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;1034.9975,283 1034.9975,307 1034.4845833333331,307 1034.4845833333331,331&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Footer&#x22; data-to=&#x22;Form&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;form attribute, submit&#x22; points=&#x22;1034.4845833333331,367.9 1034.4845833333331,472.20000000000005 992.6994999999998,472.20000000000005 992.6994999999998,484.20000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Form&#x22; data-to=&#x22;FormEl&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;947.5941666666665,521.1 947.5941666666665,533.1 680.3129999999999,533.1 680.3129999999999,545.1&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;FormEl&#x22; data-to=&#x22;Name&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;613.7254999999999,582 613.7254999999999,594 90.8485,594 90.8485,618&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;FormEl&#x22; data-to=&#x22;Freq&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;640.3604999999999,582 640.3604999999999,606 303.8114999999999,606 303.8114999999999,618&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;FormEl&#x22; data-to=&#x22;Time&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;666.9954999999999,582 666.9954999999999,618 540.857,618 540.857,618&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;FormEl&#x22; data-to=&#x22;Days&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;693.6304999999999,582 693.6304999999999,618 819.7689999999999,618 819.7689999999999,618&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;FormEl&#x22; data-to=&#x22;Active&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;720.2654999999999,582 720.2654999999999,606 1082.0085,606 1082.0085,618&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;FormEl&#x22; data-to=&#x22;Action&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;submit&#x22; points=&#x22;746.9004999999999,582 746.9004999999999,594 1220.2669999999998,594 1220.2669999999998,686.3 1325.3974166666662,686.3 1325.3974166666662,698.3&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Action&#x22; data-to=&#x22;Dialog&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;saved&#x22; points=&#x22;1410.5167499999998,698.3 1410.5167499999998,686.3 1516.6729999999998,686.3 1516.6729999999998,319 1061.7869999999998,319 1061.7869999999998,283&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Form&#x22; data-to=&#x22;Replay&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;execute&#x22; points=&#x22;992.6994999999998,521.1 992.6994999999998,533.1 1387.145,533.1 1387.1449999999995,618&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Call&#x22; data-label=&#x22;click a row&#x22;>
  <rect x=&#x22;898.2209999999999&#x22; y=&#x22;87.9&#x22; width=&#x22;67.54599999999999&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;931.9939999999999&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>click a row</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;List&#x22; data-to=&#x22;CallNew&#x22; data-label=&#x22;create&#x22;>
  <rect x=&#x22;1113.274&#x22; y=&#x22;87.9&#x22; width=&#x22;48.538000000000004&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;1137.543&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>create</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Footer&#x22; data-to=&#x22;Form&#x22; data-label=&#x22;form attribute, submit&#x22;>
  <rect x=&#x22;978.4845833333331&#x22; y=&#x22;410.90000000000003&#x22; width=&#x22;111.50200000000004&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;1034.2355833333331&#x22; y=&#x22;426.05&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>form attribute, submit</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;FormEl&#x22; data-to=&#x22;Action&#x22; data-label=&#x22;submit&#x22;>
  <rect x=&#x22;1196.2669999999998&#x22; y=&#x22;625&#x22; width=&#x22;47.35000000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;1219.9419999999998&#x22; y=&#x22;640.15&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>submit</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Action&#x22; data-to=&#x22;Dialog&#x22; data-label=&#x22;saved&#x22;>
  <rect x=&#x22;1492.6729999999998&#x22; y=&#x22;540.1&#x22; width=&#x22;47.35&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;1516.3479999999997&#x22; y=&#x22;555.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>saved</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Form&#x22; data-to=&#x22;Replay&#x22; data-label=&#x22;execute&#x22;>
  <rect x=&#x22;1359.145&#x22; y=&#x22;540.1&#x22; width=&#x22;55.666000000000004&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;1386.978&#x22; y=&#x22;555.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>execute</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;List&#x22; data-label=&#x22;AlertsComponent&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;963.6344999999999&#x22; y=&#x22;8&#x22; width=&#x22;142.726&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;1034.9975&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>AlertsComponent</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Call&#x22; data-label=&#x22;AlertForm.call(index)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;849.7429999999998&#x22; y=&#x22;161.2&#x22; width=&#x22;164.95600000000002&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;932.2209999999998&#x22; y=&#x22;179.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>AlertForm.call(index)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;CallNew&#x22; data-label=&#x22;AlertForm.call(undefined)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;1042.6989999999998&#x22; y=&#x22;161.2&#x22; width=&#x22;190.14999999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;1137.774&#x22; y=&#x22;179.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>AlertForm.call(undefined)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Dialog&#x22; data-label=&#x22;AlertDialog&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;981.4184999999999&#x22; y=&#x22;246.10000000000002&#x22; width=&#x22;107.158&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;1034.9975&#x22; y=&#x22;264.55&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>AlertDialog</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Form&#x22; data-label=&#x22;alert-form, index&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;902.4888333333332&#x22; y=&#x22;484.20000000000005&#x22; width=&#x22;135.316&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;970.1468333333332&#x22; y=&#x22;502.65000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>alert-form, index</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Footer&#x22; data-label=&#x22;Cancel + Confirm, outside the form&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;916.8090833333332&#x22; y=&#x22;331&#x22; width=&#x22;235.35099999999994&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;1034.4845833333331&#x22; y=&#x22;349.45&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Cancel + Confirm, outside the form</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;FormEl&#x22; data-label=&#x22;form formRoot=alertForm&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;587.0904999999999&#x22; y=&#x22;545.1&#x22; width=&#x22;186.44500000000002&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;680.3129999999999&#x22; y=&#x22;563.5500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>form formRoot=alertForm</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Name&#x22; data-label=&#x22;input formField=name&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;618&#x22; width=&#x22;165.697&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;90.8485&#x22; y=&#x22;636.45&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>input formField=name</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Freq&#x22; data-label=&#x22;Select formField=frequency&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;201.69699999999995&#x22; y=&#x22;618&#x22; width=&#x22;204.22899999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;303.8114999999999&#x22; y=&#x22;636.45&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Select formField=frequency</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Time&#x22; data-label=&#x22;input type=time formField=time&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;433.92599999999993&#x22; y=&#x22;618&#x22; width=&#x22;213.86199999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;540.857&#x22; y=&#x22;636.45&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>input type=time formField=time</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Days&#x22; data-label=&#x22;fieldset, 7 toggle chips formField=days.key&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;675.7879999999999&#x22; y=&#x22;618&#x22; width=&#x22;287.962&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;819.7689999999999&#x22; y=&#x22;636.45&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>fieldset, 7 toggle chips formField=days.key</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Active&#x22; data-label=&#x22;Switch formField=active&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;991.7499999999999&#x22; y=&#x22;618&#x22; width=&#x22;180.51699999999994&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;1082.0085&#x22; y=&#x22;636.45&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Switch formField=active</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Action&#x22; data-label=&#x22;submission.action — create or update&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;1240.2780833333331&#x22; y=&#x22;698.3&#x22; width=&#x22;255.35799999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;1367.9570833333332&#x22; y=&#x22;716.75&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>submission.action — create or update</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Replay&#x22; data-label=&#x22;replay the stored query, executed&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;1267.6169999999997&#x22; y=&#x22;618&#x22; width=&#x22;239.05599999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;1387.1449999999998&#x22; y=&#x22;636.45&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>replay the stored query, executed</text>
</g>
</svg>"
  chart="flowchart TD
    List[AlertsComponent] -- &#x22;click a row&#x22; --> Call[&#x22;AlertForm.call(index)&#x22;]
    List -- create --> CallNew[&#x22;AlertForm.call(undefined)&#x22;]
    Call --> Dialog[AlertDialog]
    CallNew --> Dialog
    Dialog --> Form[&#x22;alert-form, index&#x22;]
    Dialog --> Footer[&#x22;Cancel + Confirm, outside the form&#x22;]
    Footer -- &#x22;form attribute, submit&#x22; --> Form
    Form --> FormEl[&#x22;form formRoot=alertForm&#x22;]
    FormEl --> Name[&#x22;input formField=name&#x22;]
    FormEl --> Freq[&#x22;Select formField=frequency&#x22;]
    FormEl --> Time[&#x22;input type=time formField=time&#x22;]
    FormEl --> Days[&#x22;fieldset, 7 toggle chips formField=days.key&#x22;]
    FormEl --> Active[&#x22;Switch formField=active&#x22;]
    FormEl -- submit --> Action[&#x22;submission.action — create or update&#x22;]
    Action -- saved --> Dialog
    Form -- &#x22;execute&#x22; --> Replay[&#x22;replay the stored query, executed&#x22;]"
/>

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 919.0021666666667 463.90000000000015&#x22; width=&#x22;919.0021666666667&#x22; height=&#x22;463.90000000000015&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;USS&#x22; data-to=&#x22;List&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;alerts&#x22; points=&#x22;315.9584999999999,44.900000000000006 315.9584999999999,80.9 248.164,80.9 248.16399999999993,169.50000000000006&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;USS&#x22; data-to=&#x22;Model&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;alerts index&#x22; points=&#x22;366.49783333333323,44.900000000000006 366.49783333333323,97.50000000000014 491.63216666666654,97.50000000000014 491.63216666666654,169.50000000000006&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Model&#x22; data-to=&#x22;Tree&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;491.63216666666654,206.4000000000001 491.63216666666654,250.7000000000001 635.5799999999999,250.7000000000001 635.5799999999999,262.7000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Tree&#x22; data-to=&#x22;Create&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;submit, create mode&#x22; points=&#x22;675.2513333333333,299.60000000000014 675.2513333333333,335.60000000000014 708.6006666666666,335.60000000000014 708.6006666666666,415.90000000000015&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Tree&#x22; data-to=&#x22;Update&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;submit, edit mode&#x22; points=&#x22;635.5799999999999,299.60000000000014 635.5799999999999,335.60000000000014 548.9719999999999,335.60000000000014 548.9719999999999,403.90000000000015 435.69366666666656,403.90000000000015 435.69366666666656,415.90000000000015&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;QPS&#x22; data-to=&#x22;Tree&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;getQuery&#x22; points=&#x22;819.1991666666667,129.80000000000013 819.1991666666667,250.7000000000001 675.2513333333333,250.7000000000001 675.2513333333333,262.7000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;QS&#x22; data-to=&#x22;CUQ&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;search, edit mode&#x22; points=&#x22;666.8041666666666,44.900000000000105 666.8041666666666,169.50000000000006&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;List&#x22; data-to=&#x22;UpdateAll&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;drag and drop, Alt + arrows&#x22; points=&#x22;212.48249999999996,206.4000000000001 212.48249999999996,234.10000000000002 123.082,234.10000000000002 123.082,322.7000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Update&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;switch&#x22; points=&#x22;248.16399999999993,206.4000000000001 248.164,403.90000000000015 361.44233333333324,403.90000000000015 361.44233333333324,415.90000000000015&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Delete&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;delete, after the undo delay&#x22; points=&#x22;283.8454999999999,206.4000000000001 283.8454999999999,250.70000000000016 368.3179999999999,250.70000000000016 368.318,322.7000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;USS&#x22; data-to=&#x22;List&#x22; data-label=&#x22;alerts&#x22;>
  <rect x=&#x22;225.664&#x22; y=&#x22;87.9&#x22; width=&#x22;44.974&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;248.15099999999998&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>alerts</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;USS&#x22; data-to=&#x22;Model&#x22; data-label=&#x22;alerts index&#x22;>
  <rect x=&#x22;455.13216666666654&#x22; y=&#x22;104.50000000000014&#x22; width=&#x22;72.89200000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;491.57816666666656&#x22; y=&#x22;119.65000000000015&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>alerts index</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Tree&#x22; data-to=&#x22;Create&#x22; data-label=&#x22;submit, create mode&#x22;>
  <rect x=&#x22;653.6006666666666&#x22; y=&#x22;342.60000000000014&#x22; width=&#x22;109.12600000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;708.1636666666666&#x22; y=&#x22;357.7500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>submit, create mode</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Tree&#x22; data-to=&#x22;Update&#x22; data-label=&#x22;submit, edit mode&#x22;>
  <rect x=&#x22;501.4719999999999&#x22; y=&#x22;342.60000000000014&#x22; width=&#x22;94.87000000000003&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;548.9069999999999&#x22; y=&#x22;357.7500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>submit, edit mode</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;QPS&#x22; data-to=&#x22;Tree&#x22; data-label=&#x22;getQuery&#x22;>
  <rect x=&#x22;788.1991666666667&#x22; y=&#x22;213.4000000000001&#x22; width=&#x22;61.605999999999995&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;819.0021666666667&#x22; y=&#x22;228.5500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>getQuery</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;QS&#x22; data-to=&#x22;CUQ&#x22; data-label=&#x22;search, edit mode&#x22;>
  <rect x=&#x22;616.8041666666666&#x22; y=&#x22;104.50000000000011&#x22; width=&#x22;99.62200000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;666.6151666666666&#x22; y=&#x22;119.65000000000012&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>search, edit mode</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;List&#x22; data-to=&#x22;UpdateAll&#x22; data-label=&#x22;drag and drop, Alt + arrows&#x22;>
  <rect x=&#x22;50.581999999999994&#x22; y=&#x22;241.1&#x22; width=&#x22;144.17200000000003&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;122.668&#x22; y=&#x22;256.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>drag and drop, Alt + arrows</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Update&#x22; data-label=&#x22;switch&#x22;>
  <rect x=&#x22;224.164&#x22; y=&#x22;241.1&#x22; width=&#x22;47.35&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;247.839&#x22; y=&#x22;256.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>switch</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Delete&#x22; data-label=&#x22;delete, after the undo delay&#x22;>
  <rect x=&#x22;297.3179999999999&#x22; y=&#x22;257.70000000000016&#x22; width=&#x22;141.20200000000003&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;367.9189999999999&#x22; y=&#x22;272.85000000000014&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>delete, after the undo delay</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;USS&#x22; data-label=&#x22;UserSettingsStore&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;265.41916666666657&#x22; y=&#x22;8&#x22; width=&#x22;151.618&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;341.22816666666654&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>UserSettingsStore</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;List&#x22; data-label=&#x22;AlertsComponent&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;176.80099999999993&#x22; y=&#x22;169.50000000000006&#x22; width=&#x22;142.726&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;248.16399999999993&#x22; y=&#x22;187.95000000000005&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>AlertsComponent</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Model&#x22; data-label=&#x22;alertModel seeded&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;415.82316666666657&#x22; y=&#x22;169.50000000000006&#x22; width=&#x22;151.618&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;491.63216666666654&#x22; y=&#x22;187.95000000000005&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>alertModel seeded</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Tree&#x22; data-label=&#x22;form field tree&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;595.9086666666666&#x22; y=&#x22;262.7000000000001&#x22; width=&#x22;119.01400000000001&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;655.4156666666665&#x22; y=&#x22;281.1500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>form field tree</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Create&#x22; data-label=&#x22;UserSettingsStore.createAlert&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;597.9646666666665&#x22; y=&#x22;415.90000000000015&#x22; width=&#x22;221.27199999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;708.6006666666665&#x22; y=&#x22;434.35000000000014&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>UserSettingsStore.createAlert</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Update&#x22; data-label=&#x22;UserSettingsStore.updateAlert&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;287.1909999999999&#x22; y=&#x22;415.90000000000015&#x22; width=&#x22;222.75399999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;398.56799999999987&#x22; y=&#x22;434.35000000000014&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>UserSettingsStore.updateAlert</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;QPS&#x22; data-label=&#x22;QueryParamsStore&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;740.4261666666666&#x22; y=&#x22;92.9000000000001&#x22; width=&#x22;157.546&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;819.1991666666667&#x22; y=&#x22;111.35000000000011&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>QueryParamsStore</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;QS&#x22; data-label=&#x22;QueryService&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;603.5921666666666&#x22; y=&#x22;8.0000000000001&#x22; width=&#x22;126.424&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;666.8041666666666&#x22; y=&#x22;26.450000000000102&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>QueryService</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;CUQ&#x22; data-label=&#x22;canUpdateQuery&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;595.4411666666666&#x22; y=&#x22;169.50000000000006&#x22; width=&#x22;142.726&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;666.8041666666666&#x22; y=&#x22;187.95000000000005&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>canUpdateQuery</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;UpdateAll&#x22; data-label=&#x22;UserSettingsStore.updateAlerts&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;322.7000000000001&#x22; width=&#x22;230.16399999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;123.08199999999998&#x22; y=&#x22;341.1500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>UserSettingsStore.updateAlerts</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Delete&#x22; data-label=&#x22;UserSettingsStore.deleteAlert&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;259.164&#x22; y=&#x22;322.7000000000001&#x22; width=&#x22;218.30799999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;368.318&#x22; y=&#x22;341.1500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>UserSettingsStore.deleteAlert</text>
</g>
</svg>"
  chart="flowchart TD
    USS[UserSettingsStore] -- alerts --> List[AlertsComponent]
    USS -- &#x22;alerts index&#x22; --> Model[&#x22;alertModel seeded&#x22;]
    Model --> Tree[&#x22;form field tree&#x22;]
    Tree -- &#x22;submit, create mode&#x22; --> Create[&#x22;UserSettingsStore.createAlert&#x22;]
    Tree -- &#x22;submit, edit mode&#x22; --> Update[&#x22;UserSettingsStore.updateAlert&#x22;]
    QPS[QueryParamsStore] -- getQuery --> Tree
    QS[QueryService] -- &#x22;search, edit mode&#x22; --> CUQ[&#x22;canUpdateQuery&#x22;]
    List -- &#x22;drag and drop, Alt + arrows&#x22; --> UpdateAll[&#x22;UserSettingsStore.updateAlerts&#x22;]
    List -- &#x22;switch&#x22; --> Update
    List -- &#x22;delete, after the undo delay&#x22; --> Delete[&#x22;UserSettingsStore.deleteAlert&#x22;]"
/>

The whole form is one Signal Forms field tree (\`[formRoot]\`), and the Confirm button **is** the form's
\`submit\` — there is no separate click handler that reads the model and calls a service. The seven weekday
chips bind to plain booleans, one native checkbox each; \`Alert.Days\` (the bitfield the server actually stores)
only exists at the edges, folded by \`flagsFromWeekdays()\`/unfolded by \`weekdaysFromFlags()\`. Two shortcuts,
"Weekdays" and "Every day", check them in one click, and an \`Immediate\` alert does not show them at all.

When the alert already exists, a "Watched search" block summarises its query (text, tab, number of filters)
and offers to run it again or to replace it with the search on screen.

A save that fails never looks like it succeeded: the store only changes once the server has answered, the form
keeps what was typed and shows the reason **in the form** — a toast would sit behind a modal dialog, which is
in the top layer.

## Recipes [#recipes]

### Using the form outside a dialog [#using-the-form-outside-a-dialog]

<CodeSample id="alerts-form-panel" title="The same form in a side panel">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { AlertFormComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "alert-panel",
      imports: [AlertFormComponent],
      template: \`
        <aside>
          <alert-form #form [index]="0" (saved)="close()" />
          <button type="button" (click)="close()">Cancel</button>
          <!-- Outside the form: it submits it through its id -->
          <button type="submit" [attr.form]="form.formId" [disabled]="form.saving()">Save</button>
        </aside>
      \`,
    })
    export class AlertPanelComponent {
      protected close() {
        // hide the panel
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

The form renders no Cancel or Confirm of its own: they belong to the container. It emits \`saved\` once the save has
succeeded, and \`executed\` once the user has run the watched search (the query parameters then hold it).

### Editing an existing alert [#editing-an-existing-alert]

<CodeSample id="alerts-edit" title="Opening the dialog on a specific alert">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, inject, Injector, input } from "@angular/core";
    import { AlertForm } from "@sinequa/atomic-angular";

    @Component({
      selector: "alert-row",
      template: \`<button type="button" (click)="edit()">Edit</button>\`,
    })
    export class AlertRowComponent {
      readonly index = input.required<number>();
      private readonly injector = inject(Injector);

      protected async edit() {
        const result = await AlertForm.call(this.index(), { injector: this.injector });
        if (result === "dialog-confirm") {
          // The row's own display already reflects the store — nothing else to do here.
        }
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{
  AlertFormModel: {
    type: &#x22;{ name: string; frequency: Alert.Frequency | null; days: Record<WeekdayKey, boolean>; time: string; active: boolean }&#x22;,
    description: 'The dialog\\'s field-tree model. frequency includes null because that is the Select\\'s empty state.',
  },
  &#x22;weekdaysFromFlags(mask)&#x22;: { type: &#x22;(mask: Alert.Days) => Record<WeekdayKey, boolean>&#x22;, description: &#x22;Splits the stored bitfield into the seven form booleans.&#x22; },
  &#x22;flagsFromWeekdays(days)&#x22;: { type: &#x22;(days: Record<WeekdayKey, boolean>) => Alert.Days&#x22;, description: &#x22;Folds the seven form booleans back into the bitfield the server stores.&#x22; },
}"
/>

\`AlertsComponent\` reads its list from \`UserSettingsStore\`. Its \`dialog\` input (default \`true\`) decides what a click on a row or on "Create" does: open the \`AlertForm\` dialog, or — with \`[dialog]="false"\` — open nothing and emit \`editRequested\` (the alert's index) or \`createRequested\`, so that you show \`<alert-form>\` wherever you like. The Settings dialog does that in its Alerts panel. \`AlertDialog\` receives its index
through the callable's props and reports only through the resolved promise. \`AlertFormComponent\` (\`<alert-form>\`):

<TypeTable
  type="{
  index: { type: &#x22;number | undefined&#x22;, default: &#x22;undefined&#x22;, description: &#x22;Index in UserSettingsStore.alerts() of the alert to edit. Leave it unset to create one.&#x22; },
  saved: { type: &#x22;OutputEmitterRef<void>&#x22;, description: &#x22;Emitted once the alert has been saved. Not emitted when the save fails.&#x22; },
  executed: { type: &#x22;OutputEmitterRef<void>&#x22;, description: &#x22;Emitted once the watched search has been put in the query parameters.&#x22; },
  formId: { type: &#x22;string&#x22;, description: &#x22;Id of the form element. A submit button outside the component points at it with its form attribute.&#x22; },
  saving: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;True while a submission is being saved.&#x22; },
}"
/>

### How the list behaves [#how-the-list-behaves]

* **Reordering** uses the browser's native drag and drop (\`draggable\`, no \`@angular/cdk\`) — and <kbd>Alt</kbd> +
  <kbd>↑</kbd> / <kbd>↓</kbd> on a focused row, which announces the new position. The order is shown at once and
  saved with \`UserSettingsStore.updateAlerts\`; if saving fails, the previous order comes back. A touch screen
  that does not start a native drag has no way to reorder.
* **Deleting** hides the row and offers "Undo" for six seconds; only then is \`UserSettingsStore.deleteAlert\`
  called. A second deletion, or the list going away (a popover closing), makes the pending one final.
* **The switch** writes \`active\` through \`UserSettingsStore.updateAlert\`, without opening the dialog.
* **A change that cannot be saved** is never left on screen: the switch goes back, the reorder is undone, the deleted row returns, and the reason is shown in a card above the list. It is not a toast — the list lives in popovers and modal dialogs, which are in the top layer, above any toast.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Setting frequency to Daily (value 0) behaves like nothing was selected">
    Not a bug: the model's empty state is \`null\`, never \`undefined\` — \`undefined\` would orphan the \`Select\` control
    under Signal Forms (\`NG01902\`) — and \`required()\` on the field correctly treats \`null\`, not \`0\`, as empty.
    \`Alert.Frequency.Daily\` being \`0\` is handled correctly precisely because the check is against \`null\`.
  </Accordion>

  <Accordion title="The Confirm button is clickable on an invalid form">
    Deliberate. A disabled \`submit\` never fires \`submit()\`, which is what marks every field touched and reveals
    validation messages — and the weekday \`<fieldset>\` has no other way to become touched, since its checkboxes
    cannot blur the group. Leaving Confirm enabled is what lets a user discover which field is missing. (It is
    disabled while a save is in progress, through \`form.saving()\`.)
  </Accordion>

  <Accordion title="A deleted alert is still on the server for a few seconds">
    Deliberate: the deletion is sent when the "Undo" notice goes away, not when the cross is clicked, nor when the row is
    dragged to the left on a touch screen (where the cross is out of sight, still there for a screen reader). Closing the
    popover that hosts the list sends it at once, so nothing is lost; only a closed tab or a crash in those six
    seconds keeps the alert.
  </Accordion>

  <Accordion title="My own Save button does nothing">
    The form does not contain its submit button. Put it anywhere and give it \`[attr.form]="form.formId"\` (with
    \`#form\` on \`<alert-form>\`): a button that is not inside the form and has no \`form\` attribute submits nothing.
    Inside the form's own markup, \`ButtonComponent\` does not set \`type\` for you — a button left untyped in a
    \`<form>\` submits it, so give every other button an explicit \`type="button"\`.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Cross-cutting interceptors" href="/atomic-angular/integration/interceptors">
    Where a failed request's own error notifications come from.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"An alert is a saved query the server re-runs on a schedule — a frequency, the weekdays it repeats on, a time of\nday. `<Alerts>` lists them (name and schedule on each row), switches them on or off, reorders and deletes them;\n`AlertForm` opens the dialog that creates or edits one, and `<alert-form>` is the same form without the dialog, for\nany other container."},{heading:void 0,content:`Unlike a saved search a user re-runs by hand, an alert is re-run **by the server** on a schedule, and (depending
on how the deployment is configured) can notify the user out of band when new matches appear.`},{heading:`minimal-example`,content:'`AlertForm` is a callable, not a component — there is nothing to place in a template and no `opened` flag to\ndrive. The returned promise resolves with the `DialogEvent` that closed it: `"dialog-confirm"` when the alert\nwas saved, `"dialog-cancel"` otherwise. The dialog only hosts the form: the fields, the validation and the save\nare those of `AlertFormComponent`, which you can place anywhere (see Using the form outside a dialog).'},{heading:`how-it-works`,content:'The whole form is one Signal Forms field tree (`[formRoot]`), and the Confirm button **is** the form\'s\n`submit` — there is no separate click handler that reads the model and calls a service. The seven weekday\nchips bind to plain booleans, one native checkbox each; `Alert.Days` (the bitfield the server actually stores)\nonly exists at the edges, folded by `flagsFromWeekdays()`/unfolded by `weekdaysFromFlags()`. Two shortcuts,\n"Weekdays" and "Every day", check them in one click, and an `Immediate` alert does not show them at all.'},{heading:`how-it-works`,content:`When the alert already exists, a "Watched search" block summarises its query (text, tab, number of filters)
and offers to run it again or to replace it with the search on screen.`},{heading:`how-it-works`,content:`A save that fails never looks like it succeeded: the store only changes once the server has answered, the form
keeps what was typed and shows the reason **in the form** — a toast would sit behind a modal dialog, which is
in the top layer.`},{heading:`using-the-form-outside-a-dialog`,content:"The form renders no Cancel or Confirm of its own: they belong to the container. It emits `saved` once the save has\nsucceeded, and `executed` once the user has run the watched search (the query parameters then hold it)."},{heading:`options`,content:`<TypeTable
  type="{
  AlertFormModel: {
    type: &#x22;{ name: string; frequency: Alert.Frequency | null; days: Record<WeekdayKey, boolean>; time: string; active: boolean }&#x22;,
    description: 'The dialog\\'s field-tree model. frequency includes null because that is the Select\\'s empty state.',
  },
  &#x22;weekdaysFromFlags(mask)&#x22;: { type: &#x22;(mask: Alert.Days) => Record<WeekdayKey, boolean>&#x22;, description: &#x22;Splits the stored bitfield into the seven form booleans.&#x22; },
  &#x22;flagsFromWeekdays(days)&#x22;: { type: &#x22;(days: Record<WeekdayKey, boolean>) => Alert.Days&#x22;, description: &#x22;Folds the seven form booleans back into the bitfield the server stores.&#x22; },
}"
/>`},{heading:`options`,content:'`AlertsComponent` reads its list from `UserSettingsStore`. Its `dialog` input (default `true`) decides what a click on a row or on "Create" does: open the `AlertForm` dialog, or — with `[dialog]="false"` — open nothing and emit `editRequested` (the alert\'s index) or `createRequested`, so that you show `<alert-form>` wherever you like. The Settings dialog does that in its Alerts panel. `AlertDialog` receives its index\nthrough the callable\'s props and reports only through the resolved promise. `AlertFormComponent` (`<alert-form>`):'},{heading:`options`,content:`<TypeTable
  type="{
  index: { type: &#x22;number | undefined&#x22;, default: &#x22;undefined&#x22;, description: &#x22;Index in UserSettingsStore.alerts() of the alert to edit. Leave it unset to create one.&#x22; },
  saved: { type: &#x22;OutputEmitterRef<void>&#x22;, description: &#x22;Emitted once the alert has been saved. Not emitted when the save fails.&#x22; },
  executed: { type: &#x22;OutputEmitterRef<void>&#x22;, description: &#x22;Emitted once the watched search has been put in the query parameters.&#x22; },
  formId: { type: &#x22;string&#x22;, description: &#x22;Id of the form element. A submit button outside the component points at it with its form attribute.&#x22; },
  saving: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;True while a submission is being saved.&#x22; },
}"
/>`},{heading:`how-the-list-behaves`,content:"**Reordering** uses the browser's native drag and drop (`draggable`, no `@angular/cdk`) — and Alt +\n↑ / ↓ on a focused row, which announces the new position. The order is shown at once and\nsaved with `UserSettingsStore.updateAlerts`; if saving fails, the previous order comes back. A touch screen\nthat does not start a native drag has no way to reorder."},{heading:`how-the-list-behaves`,content:'**Deleting** hides the row and offers "Undo" for six seconds; only then is `UserSettingsStore.deleteAlert`\ncalled. A second deletion, or the list going away (a popover closing), makes the pending one final.'},{heading:`how-the-list-behaves`,content:"**The switch** writes `active` through `UserSettingsStore.updateAlert`, without opening the dialog."},{heading:`how-the-list-behaves`,content:`**A change that cannot be saved** is never left on screen: the switch goes back, the reorder is undone, the deleted row returns, and the reason is shown in a card above the list. It is not a toast — the list lives in popovers and modal dialogs, which are in the top layer, above any toast.`},{heading:`pitfalls`,content:"Not a bug: the model's empty state is `null`, never `undefined` — `undefined` would orphan the `Select` control\nunder Signal Forms (`NG01902`) — and `required()` on the field correctly treats `null`, not `0`, as empty.\n`Alert.Frequency.Daily` being `0` is handled correctly precisely because the check is against `null`."},{heading:`pitfalls`,content:"Deliberate. A disabled `submit` never fires `submit()`, which is what marks every field touched and reveals\nvalidation messages — and the weekday `<fieldset>` has no other way to become touched, since its checkboxes\ncannot blur the group. Leaving Confirm enabled is what lets a user discover which field is missing. (It is\ndisabled while a save is in progress, through `form.saving()`.)"},{heading:`pitfalls`,content:`Deliberate: the deletion is sent when the "Undo" notice goes away, not when the cross is clicked, nor when the row is
dragged to the left on a touch screen (where the cross is out of sight, still there for a screen reader). Closing the
popover that hosts the list sends it at once, so nothing is lost; only a closed tab or a crash in those six
seconds keeps the alert.`},{heading:`pitfalls`,content:'The form does not contain its submit button. Put it anywhere and give it `[attr.form]="form.formId"` (with\n`#form` on `<alert-form>`): a button that is not inside the form and has no `form` attribute submits nothing.\nInside the form\'s own markup, `ButtonComponent` does not set `type` for you — a button left untyped in a\n`<form>` submits it, so give every other button an explicit `type="button"`.'},{heading:`whats-next`,content:`Where a failed request's own error notifications come from.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`using-the-form-outside-a-dialog`,content:`Using the form outside a dialog`},{id:`editing-an-existing-alert`,content:`Editing an existing alert`},{id:`options`,content:`Options`},{id:`how-the-list-behaves`,content:`How the list behaves`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#using-the-form-outside-a-dialog`,title:(0,n.jsx)(n.Fragment,{children:`Using the form outside a dialog`})},{depth:3,url:`#editing-an-existing-alert`,title:(0,n.jsx)(n.Fragment,{children:`Editing an existing alert`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:3,url:`#how-the-list-behaves`,title:(0,n.jsx)(n.Fragment,{children:`How the list behaves`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,Tab:f,Tabs:p,TypeTable:m}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`Tab`,!0),p||l(`Tabs`,!0),m||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`An alert is a saved query the server re-runs on a schedule — a frequency, the weekdays it repeats on, a time of
day. `,(0,n.jsx)(t.code,{children:`<Alerts>`}),` lists them (name and schedule on each row), switches them on or off, reorders and deletes them;
`,(0,n.jsx)(t.code,{children:`AlertForm`}),` opens the dialog that creates or edits one, and `,(0,n.jsx)(t.code,{children:`<alert-form>`}),` is the same form without the dialog, for
any other container.`]}),`
`,(0,n.jsx)(a,{title:`Concept — alert`,children:(0,n.jsxs)(t.p,{children:[`Unlike a saved search a user re-runs by hand, an alert is re-run `,(0,n.jsx)(t.strong,{children:`by the server`}),` on a schedule, and (depending
on how the deployment is configured) can notify the user out of band when new matches appear.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`alerts-basic`,title:`The list, and opening the create dialog`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(p,{items:[`sample.component.ts`],children:(0,n.jsx)(f,{value:`sample.component.ts`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, inject, Injector } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AlertForm, AlertsComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [AlertsComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <Alerts />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button type="button" (click)="createAlert()">New alert</button>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` injector`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(Injector);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` createAlert`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // Omit the index to create; pass one to edit UserSettingsStore.alerts()[index].`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` AlertForm.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`call`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, { injector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.injector });`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`AlertForm`}),` is a callable, not a component — there is nothing to place in a template and no `,(0,n.jsx)(t.code,{children:`opened`}),` flag to
drive. The returned promise resolves with the `,(0,n.jsx)(t.code,{children:`DialogEvent`}),` that closed it: `,(0,n.jsx)(t.code,{children:`"dialog-confirm"`}),` when the alert
was saved, `,(0,n.jsx)(t.code,{children:`"dialog-cancel"`}),` otherwise. The dialog only hosts the form: the fields, the validation and the save
are those of `,(0,n.jsx)(t.code,{children:`AlertFormComponent`}),`, which you can place anywhere (see `,(0,n.jsx)(t.a,{href:`#using-the-form-outside-a-dialog`,children:`Using the form outside a dialog`}),`).`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1616.3479999999997 746.3" width="1616.3479999999997" height="746.3" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="List" data-to="Call" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="click a row" points="1011.2098333333332,44.900000000000006 1011.2098333333332,80.9 932.2209999999999,80.9 932.2209999999999,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="List" data-to="CallNew" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="create" points="1058.7851666666666,44.900000000000006 1058.7851666666666,80.9 1137.774,80.9 1137.774,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Call" data-to="Dialog" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="932.2209999999999,198.10000000000002 932.2209999999999,234.10000000000002 1017.1378333333332,234.10000000000002 1017.1378333333332,246.10000000000002" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="CallNew" data-to="Dialog" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="1137.774,198.10000000000002 1137.774,234.10000000000002 1052.8571666666667,234.10000000000002 1052.8571666666667,246.10000000000002" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Dialog" data-to="Form" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="1034.9975,283 1034.9975,307 970.1468333333332,307 970.1468333333332,484.20000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Dialog" data-to="Footer" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="1034.9975,283 1034.9975,307 1034.4845833333331,307 1034.4845833333331,331" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Footer" data-to="Form" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="form attribute, submit" points="1034.4845833333331,367.9 1034.4845833333331,472.20000000000005 992.6994999999998,472.20000000000005 992.6994999999998,484.20000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Form" data-to="FormEl" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="947.5941666666665,521.1 947.5941666666665,533.1 680.3129999999999,533.1 680.3129999999999,545.1" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="FormEl" data-to="Name" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="613.7254999999999,582 613.7254999999999,594 90.8485,594 90.8485,618" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="FormEl" data-to="Freq" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="640.3604999999999,582 640.3604999999999,606 303.8114999999999,606 303.8114999999999,618" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="FormEl" data-to="Time" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="666.9954999999999,582 666.9954999999999,618 540.857,618 540.857,618" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="FormEl" data-to="Days" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="693.6304999999999,582 693.6304999999999,618 819.7689999999999,618 819.7689999999999,618" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="FormEl" data-to="Active" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="720.2654999999999,582 720.2654999999999,606 1082.0085,606 1082.0085,618" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="FormEl" data-to="Action" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="submit" points="746.9004999999999,582 746.9004999999999,594 1220.2669999999998,594 1220.2669999999998,686.3 1325.3974166666662,686.3 1325.3974166666662,698.3" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Action" data-to="Dialog" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="saved" points="1410.5167499999998,698.3 1410.5167499999998,686.3 1516.6729999999998,686.3 1516.6729999999998,319 1061.7869999999998,319 1061.7869999999998,283" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Form" data-to="Replay" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="execute" points="992.6994999999998,521.1 992.6994999999998,533.1 1387.145,533.1 1387.1449999999995,618" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="List" data-to="Call" data-label="click a row">
  <rect x="898.2209999999999" y="87.9" width="67.54599999999999" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="931.9939999999999" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">click a row</text>
</g>
<g class="edge-label" data-from="List" data-to="CallNew" data-label="create">
  <rect x="1113.274" y="87.9" width="48.538000000000004" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="1137.543" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">create</text>
</g>
<g class="edge-label" data-from="Footer" data-to="Form" data-label="form attribute, submit">
  <rect x="978.4845833333331" y="410.90000000000003" width="111.50200000000004" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="1034.2355833333331" y="426.05" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">form attribute, submit</text>
</g>
<g class="edge-label" data-from="FormEl" data-to="Action" data-label="submit">
  <rect x="1196.2669999999998" y="625" width="47.35000000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="1219.9419999999998" y="640.15" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">submit</text>
</g>
<g class="edge-label" data-from="Action" data-to="Dialog" data-label="saved">
  <rect x="1492.6729999999998" y="540.1" width="47.35" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="1516.3479999999997" y="555.25" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">saved</text>
</g>
<g class="edge-label" data-from="Form" data-to="Replay" data-label="execute">
  <rect x="1359.145" y="540.1" width="55.666000000000004" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="1386.978" y="555.25" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">execute</text>
</g>
<g class="node" data-id="List" data-label="AlertsComponent" data-shape="rectangle">
  <rect x="963.6344999999999" y="8" width="142.726" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="1034.9975" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">AlertsComponent</text>
</g>
<g class="node" data-id="Call" data-label="AlertForm.call(index)" data-shape="rectangle">
  <rect x="849.7429999999998" y="161.2" width="164.95600000000002" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="932.2209999999998" y="179.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">AlertForm.call(index)</text>
</g>
<g class="node" data-id="CallNew" data-label="AlertForm.call(undefined)" data-shape="rectangle">
  <rect x="1042.6989999999998" y="161.2" width="190.14999999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="1137.774" y="179.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">AlertForm.call(undefined)</text>
</g>
<g class="node" data-id="Dialog" data-label="AlertDialog" data-shape="rectangle">
  <rect x="981.4184999999999" y="246.10000000000002" width="107.158" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="1034.9975" y="264.55" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">AlertDialog</text>
</g>
<g class="node" data-id="Form" data-label="alert-form, index" data-shape="rectangle">
  <rect x="902.4888333333332" y="484.20000000000005" width="135.316" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="970.1468333333332" y="502.65000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">alert-form, index</text>
</g>
<g class="node" data-id="Footer" data-label="Cancel + Confirm, outside the form" data-shape="rectangle">
  <rect x="916.8090833333332" y="331" width="235.35099999999994" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="1034.4845833333331" y="349.45" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Cancel + Confirm, outside the form</text>
</g>
<g class="node" data-id="FormEl" data-label="form formRoot=alertForm" data-shape="rectangle">
  <rect x="587.0904999999999" y="545.1" width="186.44500000000002" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="680.3129999999999" y="563.5500000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">form formRoot=alertForm</text>
</g>
<g class="node" data-id="Name" data-label="input formField=name" data-shape="rectangle">
  <rect x="8" y="618" width="165.697" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="90.8485" y="636.45" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">input formField=name</text>
</g>
<g class="node" data-id="Freq" data-label="Select formField=frequency" data-shape="rectangle">
  <rect x="201.69699999999995" y="618" width="204.22899999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="303.8114999999999" y="636.45" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Select formField=frequency</text>
</g>
<g class="node" data-id="Time" data-label="input type=time formField=time" data-shape="rectangle">
  <rect x="433.92599999999993" y="618" width="213.86199999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="540.857" y="636.45" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">input type=time formField=time</text>
</g>
<g class="node" data-id="Days" data-label="fieldset, 7 toggle chips formField=days.key" data-shape="rectangle">
  <rect x="675.7879999999999" y="618" width="287.962" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="819.7689999999999" y="636.45" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">fieldset, 7 toggle chips formField=days.key</text>
</g>
<g class="node" data-id="Active" data-label="Switch formField=active" data-shape="rectangle">
  <rect x="991.7499999999999" y="618" width="180.51699999999994" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="1082.0085" y="636.45" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Switch formField=active</text>
</g>
<g class="node" data-id="Action" data-label="submission.action — create or update" data-shape="rectangle">
  <rect x="1240.2780833333331" y="698.3" width="255.35799999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="1367.9570833333332" y="716.75" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">submission.action — create or update</text>
</g>
<g class="node" data-id="Replay" data-label="replay the stored query, executed" data-shape="rectangle">
  <rect x="1267.6169999999997" y="618" width="239.05599999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="1387.1449999999998" y="636.45" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">replay the stored query, executed</text>
</g>
</svg>`,chart:`flowchart TD
    List[AlertsComponent] -- "click a row" --> Call["AlertForm.call(index)"]
    List -- create --> CallNew["AlertForm.call(undefined)"]
    Call --> Dialog[AlertDialog]
    CallNew --> Dialog
    Dialog --> Form["alert-form, index"]
    Dialog --> Footer["Cancel + Confirm, outside the form"]
    Footer -- "form attribute, submit" --> Form
    Form --> FormEl["form formRoot=alertForm"]
    FormEl --> Name["input formField=name"]
    FormEl --> Freq["Select formField=frequency"]
    FormEl --> Time["input type=time formField=time"]
    FormEl --> Days["fieldset, 7 toggle chips formField=days.key"]
    FormEl --> Active["Switch formField=active"]
    FormEl -- submit --> Action["submission.action — create or update"]
    Action -- saved --> Dialog
    Form -- "execute" --> Replay["replay the stored query, executed"]`}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 919.0021666666667 463.90000000000015" width="919.0021666666667" height="463.90000000000015" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="USS" data-to="List" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="alerts" points="315.9584999999999,44.900000000000006 315.9584999999999,80.9 248.164,80.9 248.16399999999993,169.50000000000006" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="USS" data-to="Model" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="alerts index" points="366.49783333333323,44.900000000000006 366.49783333333323,97.50000000000014 491.63216666666654,97.50000000000014 491.63216666666654,169.50000000000006" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Model" data-to="Tree" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="491.63216666666654,206.4000000000001 491.63216666666654,250.7000000000001 635.5799999999999,250.7000000000001 635.5799999999999,262.7000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Tree" data-to="Create" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="submit, create mode" points="675.2513333333333,299.60000000000014 675.2513333333333,335.60000000000014 708.6006666666666,335.60000000000014 708.6006666666666,415.90000000000015" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Tree" data-to="Update" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="submit, edit mode" points="635.5799999999999,299.60000000000014 635.5799999999999,335.60000000000014 548.9719999999999,335.60000000000014 548.9719999999999,403.90000000000015 435.69366666666656,403.90000000000015 435.69366666666656,415.90000000000015" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="QPS" data-to="Tree" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="getQuery" points="819.1991666666667,129.80000000000013 819.1991666666667,250.7000000000001 675.2513333333333,250.7000000000001 675.2513333333333,262.7000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="QS" data-to="CUQ" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="search, edit mode" points="666.8041666666666,44.900000000000105 666.8041666666666,169.50000000000006" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="List" data-to="UpdateAll" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="drag and drop, Alt + arrows" points="212.48249999999996,206.4000000000001 212.48249999999996,234.10000000000002 123.082,234.10000000000002 123.082,322.7000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="List" data-to="Update" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="switch" points="248.16399999999993,206.4000000000001 248.164,403.90000000000015 361.44233333333324,403.90000000000015 361.44233333333324,415.90000000000015" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="List" data-to="Delete" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="delete, after the undo delay" points="283.8454999999999,206.4000000000001 283.8454999999999,250.70000000000016 368.3179999999999,250.70000000000016 368.318,322.7000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="USS" data-to="List" data-label="alerts">
  <rect x="225.664" y="87.9" width="44.974" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="248.15099999999998" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">alerts</text>
</g>
<g class="edge-label" data-from="USS" data-to="Model" data-label="alerts index">
  <rect x="455.13216666666654" y="104.50000000000014" width="72.89200000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="491.57816666666656" y="119.65000000000015" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">alerts index</text>
</g>
<g class="edge-label" data-from="Tree" data-to="Create" data-label="submit, create mode">
  <rect x="653.6006666666666" y="342.60000000000014" width="109.12600000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="708.1636666666666" y="357.7500000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">submit, create mode</text>
</g>
<g class="edge-label" data-from="Tree" data-to="Update" data-label="submit, edit mode">
  <rect x="501.4719999999999" y="342.60000000000014" width="94.87000000000003" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="548.9069999999999" y="357.7500000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">submit, edit mode</text>
</g>
<g class="edge-label" data-from="QPS" data-to="Tree" data-label="getQuery">
  <rect x="788.1991666666667" y="213.4000000000001" width="61.605999999999995" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="819.0021666666667" y="228.5500000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">getQuery</text>
</g>
<g class="edge-label" data-from="QS" data-to="CUQ" data-label="search, edit mode">
  <rect x="616.8041666666666" y="104.50000000000011" width="99.62200000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="666.6151666666666" y="119.65000000000012" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">search, edit mode</text>
</g>
<g class="edge-label" data-from="List" data-to="UpdateAll" data-label="drag and drop, Alt + arrows">
  <rect x="50.581999999999994" y="241.1" width="144.17200000000003" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="122.668" y="256.25" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">drag and drop, Alt + arrows</text>
</g>
<g class="edge-label" data-from="List" data-to="Update" data-label="switch">
  <rect x="224.164" y="241.1" width="47.35" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="247.839" y="256.25" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">switch</text>
</g>
<g class="edge-label" data-from="List" data-to="Delete" data-label="delete, after the undo delay">
  <rect x="297.3179999999999" y="257.70000000000016" width="141.20200000000003" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="367.9189999999999" y="272.85000000000014" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">delete, after the undo delay</text>
</g>
<g class="node" data-id="USS" data-label="UserSettingsStore" data-shape="rectangle">
  <rect x="265.41916666666657" y="8" width="151.618" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="341.22816666666654" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">UserSettingsStore</text>
</g>
<g class="node" data-id="List" data-label="AlertsComponent" data-shape="rectangle">
  <rect x="176.80099999999993" y="169.50000000000006" width="142.726" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="248.16399999999993" y="187.95000000000005" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">AlertsComponent</text>
</g>
<g class="node" data-id="Model" data-label="alertModel seeded" data-shape="rectangle">
  <rect x="415.82316666666657" y="169.50000000000006" width="151.618" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="491.63216666666654" y="187.95000000000005" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">alertModel seeded</text>
</g>
<g class="node" data-id="Tree" data-label="form field tree" data-shape="rectangle">
  <rect x="595.9086666666666" y="262.7000000000001" width="119.01400000000001" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="655.4156666666665" y="281.1500000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">form field tree</text>
</g>
<g class="node" data-id="Create" data-label="UserSettingsStore.createAlert" data-shape="rectangle">
  <rect x="597.9646666666665" y="415.90000000000015" width="221.27199999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="708.6006666666665" y="434.35000000000014" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">UserSettingsStore.createAlert</text>
</g>
<g class="node" data-id="Update" data-label="UserSettingsStore.updateAlert" data-shape="rectangle">
  <rect x="287.1909999999999" y="415.90000000000015" width="222.75399999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="398.56799999999987" y="434.35000000000014" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">UserSettingsStore.updateAlert</text>
</g>
<g class="node" data-id="QPS" data-label="QueryParamsStore" data-shape="rectangle">
  <rect x="740.4261666666666" y="92.9000000000001" width="157.546" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="819.1991666666667" y="111.35000000000011" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">QueryParamsStore</text>
</g>
<g class="node" data-id="QS" data-label="QueryService" data-shape="rectangle">
  <rect x="603.5921666666666" y="8.0000000000001" width="126.424" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="666.8041666666666" y="26.450000000000102" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">QueryService</text>
</g>
<g class="node" data-id="CUQ" data-label="canUpdateQuery" data-shape="rectangle">
  <rect x="595.4411666666666" y="169.50000000000006" width="142.726" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="666.8041666666666" y="187.95000000000005" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">canUpdateQuery</text>
</g>
<g class="node" data-id="UpdateAll" data-label="UserSettingsStore.updateAlerts" data-shape="rectangle">
  <rect x="8" y="322.7000000000001" width="230.16399999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="123.08199999999998" y="341.1500000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">UserSettingsStore.updateAlerts</text>
</g>
<g class="node" data-id="Delete" data-label="UserSettingsStore.deleteAlert" data-shape="rectangle">
  <rect x="259.164" y="322.7000000000001" width="218.30799999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="368.318" y="341.1500000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">UserSettingsStore.deleteAlert</text>
</g>
</svg>`,chart:`flowchart TD
    USS[UserSettingsStore] -- alerts --> List[AlertsComponent]
    USS -- "alerts index" --> Model["alertModel seeded"]
    Model --> Tree["form field tree"]
    Tree -- "submit, create mode" --> Create["UserSettingsStore.createAlert"]
    Tree -- "submit, edit mode" --> Update["UserSettingsStore.updateAlert"]
    QPS[QueryParamsStore] -- getQuery --> Tree
    QS[QueryService] -- "search, edit mode" --> CUQ["canUpdateQuery"]
    List -- "drag and drop, Alt + arrows" --> UpdateAll["UserSettingsStore.updateAlerts"]
    List -- "switch" --> Update
    List -- "delete, after the undo delay" --> Delete["UserSettingsStore.deleteAlert"]`}),`
`,(0,n.jsxs)(t.p,{children:[`The whole form is one Signal Forms field tree (`,(0,n.jsx)(t.code,{children:`[formRoot]`}),`), and the Confirm button `,(0,n.jsx)(t.strong,{children:`is`}),` the form's
`,(0,n.jsx)(t.code,{children:`submit`}),` — there is no separate click handler that reads the model and calls a service. The seven weekday
chips bind to plain booleans, one native checkbox each; `,(0,n.jsx)(t.code,{children:`Alert.Days`}),` (the bitfield the server actually stores)
only exists at the edges, folded by `,(0,n.jsx)(t.code,{children:`flagsFromWeekdays()`}),`/unfolded by `,(0,n.jsx)(t.code,{children:`weekdaysFromFlags()`}),`. Two shortcuts,
"Weekdays" and "Every day", check them in one click, and an `,(0,n.jsx)(t.code,{children:`Immediate`}),` alert does not show them at all.`]}),`
`,(0,n.jsx)(t.p,{children:`When the alert already exists, a "Watched search" block summarises its query (text, tab, number of filters)
and offers to run it again or to replace it with the search on screen.`}),`
`,(0,n.jsxs)(t.p,{children:[`A save that fails never looks like it succeeded: the store only changes once the server has answered, the form
keeps what was typed and shows the reason `,(0,n.jsx)(t.strong,{children:`in the form`}),` — a toast would sit behind a modal dialog, which is
in the top layer.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`using-the-form-outside-a-dialog`,children:`Using the form outside a dialog`}),`
`,(0,n.jsx)(c,{id:`alerts-form-panel`,title:`The same form in a side panel`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AlertFormComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"alert-panel"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [AlertFormComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <aside>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <alert-form #form [index]="0" (saved)="close()" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <button type="button" (click)="close()">Cancel</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <!-- Outside the form: it submits it through its id -->`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <button type="submit" [attr.form]="form.formId" [disabled]="form.saving()">Save</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </aside>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` AlertPanelComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` close`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // hide the panel`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`The form renders no Cancel or Confirm of its own: they belong to the container. It emits `,(0,n.jsx)(t.code,{children:`saved`}),` once the save has
succeeded, and `,(0,n.jsx)(t.code,{children:`executed`}),` once the user has run the watched search (the query parameters then hold it).`]}),`
`,(0,n.jsx)(t.h3,{id:`editing-an-existing-alert`,children:`Editing an existing alert`}),`
`,(0,n.jsx)(c,{id:`alerts-edit`,title:`Opening the dialog on a specific alert`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, inject, Injector, input } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AlertForm } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"alert-row"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<button type="button" (click)="edit()">Edit</button>`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` AlertRowComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` index`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` input.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`required`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`number`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` injector`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(Injector);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` edit`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` result`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` AlertForm.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`call`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`index`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(), { injector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.injector });`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (result `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`===`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "dialog-confirm"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`      // The row's own display already reflects the store — nothing else to do here.`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(m,{type:{AlertFormModel:{type:`{ name: string; frequency: Alert.Frequency | null; days: Record<WeekdayKey, boolean>; time: string; active: boolean }`,description:`The dialog's field-tree model. frequency includes null because that is the Select's empty state.`},"weekdaysFromFlags(mask)":{type:`(mask: Alert.Days) => Record<WeekdayKey, boolean>`,description:`Splits the stored bitfield into the seven form booleans.`},"flagsFromWeekdays(days)":{type:`(days: Record<WeekdayKey, boolean>) => Alert.Days`,description:`Folds the seven form booleans back into the bitfield the server stores.`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`AlertsComponent`}),` reads its list from `,(0,n.jsx)(t.code,{children:`UserSettingsStore`}),`. Its `,(0,n.jsx)(t.code,{children:`dialog`}),` input (default `,(0,n.jsx)(t.code,{children:`true`}),`) decides what a click on a row or on "Create" does: open the `,(0,n.jsx)(t.code,{children:`AlertForm`}),` dialog, or — with `,(0,n.jsx)(t.code,{children:`[dialog]="false"`}),` — open nothing and emit `,(0,n.jsx)(t.code,{children:`editRequested`}),` (the alert's index) or `,(0,n.jsx)(t.code,{children:`createRequested`}),`, so that you show `,(0,n.jsx)(t.code,{children:`<alert-form>`}),` wherever you like. The Settings dialog does that in its Alerts panel. `,(0,n.jsx)(t.code,{children:`AlertDialog`}),` receives its index
through the callable's props and reports only through the resolved promise. `,(0,n.jsx)(t.code,{children:`AlertFormComponent`}),` (`,(0,n.jsx)(t.code,{children:`<alert-form>`}),`):`]}),`
`,(0,n.jsx)(m,{type:{index:{type:`number | undefined`,default:`undefined`,description:`Index in UserSettingsStore.alerts() of the alert to edit. Leave it unset to create one.`},saved:{type:`OutputEmitterRef<void>`,description:`Emitted once the alert has been saved. Not emitted when the save fails.`},executed:{type:`OutputEmitterRef<void>`,description:`Emitted once the watched search has been put in the query parameters.`},formId:{type:`string`,description:`Id of the form element. A submit button outside the component points at it with its form attribute.`},saving:{type:`Signal<boolean>`,description:`True while a submission is being saved.`}}}),`
`,(0,n.jsx)(t.h3,{id:`how-the-list-behaves`,children:`How the list behaves`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Reordering`}),` uses the browser's native drag and drop (`,(0,n.jsx)(t.code,{children:`draggable`}),`, no `,(0,n.jsx)(t.code,{children:`@angular/cdk`}),`) — and `,(0,n.jsx)(`kbd`,{children:`Alt`}),` +
`,(0,n.jsx)(`kbd`,{children:`↑`}),` / `,(0,n.jsx)(`kbd`,{children:`↓`}),` on a focused row, which announces the new position. The order is shown at once and
saved with `,(0,n.jsx)(t.code,{children:`UserSettingsStore.updateAlerts`}),`; if saving fails, the previous order comes back. A touch screen
that does not start a native drag has no way to reorder.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Deleting`}),` hides the row and offers "Undo" for six seconds; only then is `,(0,n.jsx)(t.code,{children:`UserSettingsStore.deleteAlert`}),`
called. A second deletion, or the list going away (a popover closing), makes the pending one final.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`The switch`}),` writes `,(0,n.jsx)(t.code,{children:`active`}),` through `,(0,n.jsx)(t.code,{children:`UserSettingsStore.updateAlert`}),`, without opening the dialog.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`A change that cannot be saved`}),` is never left on screen: the switch goes back, the reorder is undone, the deleted row returns, and the reason is shown in a card above the list. It is not a toast — the list lives in popovers and modal dialogs, which are in the top layer, above any toast.`]}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`Setting frequency to Daily (value 0) behaves like nothing was selected`,children:(0,n.jsxs)(t.p,{children:[`Not a bug: the model's empty state is `,(0,n.jsx)(t.code,{children:`null`}),`, never `,(0,n.jsx)(t.code,{children:`undefined`}),` — `,(0,n.jsx)(t.code,{children:`undefined`}),` would orphan the `,(0,n.jsx)(t.code,{children:`Select`}),` control
under Signal Forms (`,(0,n.jsx)(t.code,{children:`NG01902`}),`) — and `,(0,n.jsx)(t.code,{children:`required()`}),` on the field correctly treats `,(0,n.jsx)(t.code,{children:`null`}),`, not `,(0,n.jsx)(t.code,{children:`0`}),`, as empty.
`,(0,n.jsx)(t.code,{children:`Alert.Frequency.Daily`}),` being `,(0,n.jsx)(t.code,{children:`0`}),` is handled correctly precisely because the check is against `,(0,n.jsx)(t.code,{children:`null`}),`.`]})}),(0,n.jsx)(r,{title:`The Confirm button is clickable on an invalid form`,children:(0,n.jsxs)(t.p,{children:[`Deliberate. A disabled `,(0,n.jsx)(t.code,{children:`submit`}),` never fires `,(0,n.jsx)(t.code,{children:`submit()`}),`, which is what marks every field touched and reveals
validation messages — and the weekday `,(0,n.jsx)(t.code,{children:`<fieldset>`}),` has no other way to become touched, since its checkboxes
cannot blur the group. Leaving Confirm enabled is what lets a user discover which field is missing. (It is
disabled while a save is in progress, through `,(0,n.jsx)(t.code,{children:`form.saving()`}),`.)`]})}),(0,n.jsx)(r,{title:`A deleted alert is still on the server for a few seconds`,children:(0,n.jsx)(t.p,{children:`Deliberate: the deletion is sent when the "Undo" notice goes away, not when the cross is clicked, nor when the row is
dragged to the left on a touch screen (where the cross is out of sight, still there for a screen reader). Closing the
popover that hosts the list sends it at once, so nothing is lost; only a closed tab or a crash in those six
seconds keeps the alert.`})}),(0,n.jsx)(r,{title:`My own Save button does nothing`,children:(0,n.jsxs)(t.p,{children:[`The form does not contain its submit button. Put it anywhere and give it `,(0,n.jsx)(t.code,{children:`[attr.form]="form.formId"`}),` (with
`,(0,n.jsx)(t.code,{children:`#form`}),` on `,(0,n.jsx)(t.code,{children:`<alert-form>`}),`): a button that is not inside the form and has no `,(0,n.jsx)(t.code,{children:`form`}),` attribute submits nothing.
Inside the form's own markup, `,(0,n.jsx)(t.code,{children:`ButtonComponent`}),` does not set `,(0,n.jsx)(t.code,{children:`type`}),` for you — a button left untyped in a
`,(0,n.jsx)(t.code,{children:`<form>`}),` submits it, so give every other button an explicit `,(0,n.jsx)(t.code,{children:`type="button"`}),`.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(s,{children:(0,n.jsx)(o,{title:`Cross-cutting interceptors`,href:`/atomic-angular/integration/interceptors`,children:(0,n.jsx)(t.p,{children:`Where a failed request's own error notifications come from.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};