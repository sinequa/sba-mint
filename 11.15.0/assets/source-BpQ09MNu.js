import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Popover`,description:`Enhance the native HTML Popover API with Floating UI positioning — the bare primitive Menu and every other floating panel in this library are built from.`,icon:`PictureInPicture2`},i=`

\`PopoverDirective\` wraps the native HTML **Popover API** (the \`popover\` attribute) with intelligent
positioning from Floating UI. It responds to two selectors — \`[popover]\` and \`[dropdown]\` — which are the same
directive; \`[dropdown]\` only changes one default. Reach for it directly when the floating content is not a
list of actions; when it is, [Menu](/galactik/overlay/menu) is built on exactly this directive and adds the ARIA menu
semantics on top.

<Callout title="Concept — the native Popover API">
  An element with a \`popover\` attribute renders in the browser's **top layer** — above everything else, no
  \`z-index\` required — and is shown/hidden by the browser itself: native focus handling, \`Escape\`-to-close and
  click-outside dismissal all come from the platform. \`PopoverDirective\` adds what the platform does not:
  computed placement relative to a trigger, collision-aware repositioning, and a couple of small ergonomics the
  raw attribute leaves to you.
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="popover-basic" title="A basic popover">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { DropdownDirective } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [DropdownDirective],
      template: \`
        <button popovertarget="my-popover">Open popover</button>

        <div popover id="my-popover" class="w-64 p-3">
          <p>This is popover content.</p>
        </div>
      \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

The trigger/target contract is entirely native HTML: any \`<button>\` with \`popovertarget="<id>"\` auto-invokes
the element carrying \`[popover]\`/\`[dropdown]\` with a matching, page-unique \`id\` — \`PopoverDirective\` only adds
the positioning once it opens.

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 567.6439999999998 801.9999999999999&#x22; width=&#x22;567.6439999999998&#x22; height=&#x22;801.9999999999999&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;Trigger&#x22; data-to=&#x22;Native&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;native click&#x22; points=&#x22;254.75799999999995,44.900000000000006 254.75799999999995,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Native&#x22; data-to=&#x22;Directive&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;toggle event&#x22; points=&#x22;228.9943333333333,212.10000000000002 228.9943333333333,248.10000000000002 214.46799999999996,248.10000000000002 214.46799999999996,316.40000000000003 230.22933333333327,316.40000000000003 230.22933333333327,328.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Directive&#x22; data-to=&#x22;AutoUpdate&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;state.set, open&#x22; points=&#x22;230.22933333333327,365.3 230.22933333333327,377.30000000000007 114,377.30000000000007 114,457.6000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;AutoUpdate&#x22; data-to=&#x22;FloatingUI&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;computePosition placement+offset+flip+shift&#x22; points=&#x22;114,494.50000000000006 114,610.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;FloatingUI&#x22; data-to=&#x22;Element&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;left/top styles&#x22; points=&#x22;114,661.6999999999999 114,741.9999999999999 224.79533333333328,741.9999999999999 224.79533333333328,753.9999999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Element&#x22; data-to=&#x22;Directive&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;click closeOnClick / scroll closeOnScroll / focusin closeOnFocusOut&#x22; points=&#x22;284.7206666666666,753.9999999999999 284.7206666666666,741.9999999999999 395.5159999999999,741.9999999999999 395.5159999999999,673.6999999999999 279.28666666666663,673.6999999999999 279.28666666666663,365.3&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Directive&#x22; data-to=&#x22;Native&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;hidePopover&#x22; points=&#x22;279.28666666666663,328.40000000000003 279.28666666666663,316.40000000000003 295.04799999999994,316.40000000000003 295.04799999999994,248.10000000000002 280.52166666666665,248.10000000000002 280.52166666666665,212.10000000000002&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Trigger&#x22; data-to=&#x22;Native&#x22; data-label=&#x22;native click&#x22;>
  <rect x=&#x22;219.25799999999995&#x22; y=&#x22;87.9&#x22; width=&#x22;70.516&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;254.51599999999996&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>native click</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Native&#x22; data-to=&#x22;Directive&#x22; data-label=&#x22;toggle event&#x22;>
  <rect x=&#x22;176.96799999999996&#x22; y=&#x22;255.1&#x22; width=&#x22;74.08000000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;214.00799999999998&#x22; y=&#x22;270.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>toggle event</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Directive&#x22; data-to=&#x22;AutoUpdate&#x22; data-label=&#x22;state.set, open&#x22;>
  <rect x=&#x22;71.5&#x22; y=&#x22;384.30000000000007&#x22; width=&#x22;84.77200000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;113.88600000000001&#x22; y=&#x22;399.45000000000005&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>state.set, open</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;AutoUpdate&#x22; data-to=&#x22;FloatingUI&#x22; data-label=&#x22;computePosition placement+offset+flip+shift&#x22;>
  <rect x=&#x22;4&#x22; y=&#x22;537.5&#x22; width=&#x22;219.0159999999999&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;113.50799999999995&#x22; y=&#x22;552.65&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>computePosition placement+offset+flip+shift</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;FloatingUI&#x22; data-to=&#x22;Element&#x22; data-label=&#x22;left/top styles&#x22;>
  <rect x=&#x22;74.5&#x22; y=&#x22;704.6999999999999&#x22; width=&#x22;78.238&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;113.619&#x22; y=&#x22;719.8499999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>left/top styles</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Element&#x22; data-to=&#x22;Directive&#x22; data-label=&#x22;click closeOnClick / scroll closeOnScroll / focusin closeOnFocusOut&#x22;>
  <rect x=&#x22;227.01599999999988&#x22; y=&#x22;680.6999999999999&#x22; width=&#x22;336.6279999999999&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;395.3299999999998&#x22; y=&#x22;695.8499999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>click closeOnClick / scroll closeOnScroll / focusin closeOnFocusOut</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Directive&#x22; data-to=&#x22;Native&#x22; data-label=&#x22;hidePopover&#x22;>
  <rect x=&#x22;255.04799999999994&#x22; y=&#x22;255.1&#x22; width=&#x22;79.42600000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;294.76099999999997&#x22; y=&#x22;270.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>hidePopover</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Trigger&#x22; data-label=&#x22;button popovertarget&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;172.65049999999997&#x22; y=&#x22;8&#x22; width=&#x22;164.21499999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;254.75799999999995&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>button popovertarget</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Native&#x22; data-label=&#x22;native Popover API&#x22; data-shape=&#x22;cylinder&#x22;>
  <rect x=&#x22;177.46699999999996&#x22; y=&#x22;168.2&#x22; width=&#x22;154.582&#x22; height=&#x22;36.900000000000006&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;none&#x22; />
  <line x1=&#x22;177.46699999999996&#x22; y1=&#x22;168.2&#x22; x2=&#x22;177.46699999999996&#x22; y2=&#x22;205.1&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;332.049&#x22; y1=&#x22;168.2&#x22; x2=&#x22;332.049&#x22; y2=&#x22;205.1&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <ellipse cx=&#x22;254.75799999999995&#x22; cy=&#x22;205.1&#x22; rx=&#x22;77.291&#x22; ry=&#x22;7&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <ellipse cx=&#x22;254.75799999999995&#x22; cy=&#x22;168.2&#x22; rx=&#x22;77.291&#x22; ry=&#x22;7&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;254.75799999999995&#x22; y=&#x22;186.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>native Popover API</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Directive&#x22; data-label=&#x22;PopoverDirective&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;181.17199999999994&#x22; y=&#x22;328.40000000000003&#x22; width=&#x22;147.17200000000003&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;254.75799999999995&#x22; y=&#x22;346.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>PopoverDirective</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;AutoUpdate&#x22; data-label=&#x22;autoUpdate&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;59.68000000000001&#x22; y=&#x22;457.6000000000001&#x22; width=&#x22;108.64&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;114&#x22; y=&#x22;476.05000000000007&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>autoUpdate</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;FloatingUI&#x22; data-label=&#x22;floating-ui/dom&#x22; data-shape=&#x22;cylinder&#x22;>
  <rect x=&#x22;51.528999999999996&#x22; y=&#x22;617.8&#x22; width=&#x22;124.942&#x22; height=&#x22;36.900000000000006&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;none&#x22; />
  <line x1=&#x22;51.528999999999996&#x22; y1=&#x22;617.8&#x22; x2=&#x22;51.528999999999996&#x22; y2=&#x22;654.6999999999999&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;176.471&#x22; y1=&#x22;617.8&#x22; x2=&#x22;176.471&#x22; y2=&#x22;654.6999999999999&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <ellipse cx=&#x22;114&#x22; cy=&#x22;654.6999999999999&#x22; rx=&#x22;62.471&#x22; ry=&#x22;7&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <ellipse cx=&#x22;114&#x22; cy=&#x22;617.8&#x22; rx=&#x22;62.471&#x22; ry=&#x22;7&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;114&#x22; y=&#x22;636.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>floating-ui/dom</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Element&#x22; data-label=&#x22;div popover / dropdown&#x22; data-shape=&#x22;subroutine&#x22;>
  <rect x=&#x22;164.86999999999995&#x22; y=&#x22;753.9999999999999&#x22; width=&#x22;179.77599999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;172.86999999999995&#x22; y1=&#x22;753.9999999999999&#x22; x2=&#x22;172.86999999999995&#x22; y2=&#x22;790.8999999999999&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;336.64599999999996&#x22; y1=&#x22;753.9999999999999&#x22; x2=&#x22;336.64599999999996&#x22; y2=&#x22;790.8999999999999&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;254.75799999999992&#x22; y=&#x22;772.4499999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>div popover / dropdown</text>
</g>
</svg>"
  chart="flowchart TD
    Trigger[&#x22;button popovertarget&#x22;] -- native click --> Native[(&#x22;native Popover API&#x22;)]
    Native -- toggle event --> Directive[PopoverDirective]
    Directive -- state.set, open --> AutoUpdate[autoUpdate]
    AutoUpdate -- computePosition placement+offset+flip+shift --> FloatingUI[(&#x22;floating-ui/dom&#x22;)]
    FloatingUI -- left/top styles --> Element[[&#x22;div popover / dropdown&#x22;]]
    Element -- click closeOnClick / scroll closeOnScroll / focusin closeOnFocusOut --> Directive
    Directive -- hidePopover --> Native"
/>

The element starts \`visibility: hidden\` until the first position is computed, avoiding a flash at the wrong
spot. \`autoUpdate\` (repositioning on scroll, resize, or a DOM mutation near the trigger) only runs while the
popover is open — zero overhead while closed. \`[dropdown]\` is the exact same directive as \`[popover]\`; it only
changes what \`closeOnClick\` defaults to (see [Options](#options)).

## Recipes [#recipes]

### Dropdown — closes on item click [#dropdown--closes-on-item-click]

Use \`[dropdown]\` for menus or lists where picking an item should always close the panel. \`PopoverDirective\` is
a bare positioning primitive with no "menu item" look of its own — factor the item classes into your own
reusable component, or reach for [Menu](/galactik/overlay/menu) when the content is an actions list with keyboard
navigation.

<CodeSample id="popover-dropdown" title="Actions panel that closes on click">
  <Lang value="angular">
    \`\`\`ts title="dropdown.component.ts"
    import { Component } from "@angular/core";
    import { DropdownDirective } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [DropdownDirective],
      template: \`
        <button popovertarget="my-dropdown">Actions</button>

        <div dropdown id="my-dropdown" placement="bottom-start" class="min-w-48">
          <button class="flex w-full items-center rounded-xs px-3 py-2 text-left text-sm hover:bg-(--bg-primary-lighter)">Edit</button>
          <button class="flex w-full items-center rounded-xs px-3 py-2 text-left text-sm hover:bg-(--bg-primary-lighter)">Duplicate</button>
        </div>
      \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

Opt a \`[dropdown]\` out of its default click-to-close with an explicit \`[config]\`:
\`[config]="{ closeOnClick: false }"\`.

### Closing when the focus leaves, for a keyboard user [#closing-when-the-focus-leaves-for-a-keyboard-user]

The native light dismiss of a popover only reacts to a press: <kbd>Tab</kbd> from its last control onto the next one
leaves it open over the page. \`closeOnFocusOut\` closes it when the focus lands on a control outside both the popover and
its trigger. Focus dropping to the \`body\` (the focused control went away) does not count as outside — the next
<kbd>Tab</kbd> decides.

\`\`\`html
<button popovertarget="filters">Filters</button>
<div popover id="filters" [config]="{ closeOnFocusOut: true }">…</div>
\`\`\`

Leave it off (it is by default) for a popover whose focus stays on an element outside it on purpose — a combobox input,
an autocomplete — which would close under the user's typing.

### Locking the position, for a trigger that moves [#locking-the-position-for-a-trigger-that-moves]

By default \`flip()\`/\`shift()\` reposition the popover if the viewport runs out of room. \`[lockPosition]="true"\`
disables both, forcing it to stay at the exact configured \`placement\` — useful when a consuming component
already accounts for available space itself and a repositioning popover would fight that logic.

<CodeSample id="popover-lock-position" title="A popover pinned to one side">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { DropdownDirective } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [DropdownDirective],
      template: \`
        <button popovertarget="pinned">More filters</button>

        <div popover id="pinned" placement="bottom-start" [lockPosition]="true" class="w-72 p-3">
          <p>Always opens bottom-start, regardless of available viewport space.</p>
        </div>
      \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

### Short of room under the trigger [#short-of-room-under-the-trigger]

\`flip()\` only reacts to an overflow, and \`size()\` shrinks the popover to the room under its trigger, so a popover that is
squeezed there never overflows and is never flipped: near the bottom of a short window (or at 200% zoom) it stays tiny.
\`[fillViewportWhenTight]="true"\` covers that case. When the requested side leaves less than \`minRoom\` pixels (240 by default),
the popover covers its trigger and takes the height of the viewport — a short one stays on its trigger, a tall one is pushed
back into the viewport and fills it, and \`--popover-available-height\` is then the height of the viewport. The decision depends
on the trigger and the viewport only, never on the popover's height, so it does not flicker. Its bottom edge then sits on the
bottom margin of the viewport: a \`PopoverResizeHandle\` on that edge can only shorten it.

<CodeSample id="popover-fill-viewport" title="A popover that fills the viewport when it is short of room">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { DropdownDirective } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [DropdownDirective],
      template: \`
        <button popovertarget="values">Values</button>

        <div popover id="values" [fillViewportWhenTight]="true" [matchTriggerWidth]="false" class="flex w-64 flex-col overflow-hidden p-3">
          <ul class="max-h-[min(30rem,calc(var(--popover-available-height,30rem)_-_1.5rem))] overflow-auto">
            <li>…</li>
          </ul>
        </div>
      \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

Ignored when \`lockPosition\` is set (a popover pinned after a resize keeps the mode it had), and for \`left\`/\`right\` placements.

### Hiding the popover when its trigger scrolls away [#hiding-the-popover-when-its-trigger-scrolls-away]

A popover lives in the browser's top layer, so no ancestor clips it: when its trigger scrolls out of the list or
container it sits in, the popover keeps floating over nothing. \`[hideWhenTriggerHidden]="true"\` hides it
(\`visibility: hidden\`, it stays open) while the trigger is out of sight, and shows it again when the trigger comes back.

<CodeSample id="popover-hide-when-trigger-hidden" title="A popover that follows its trigger out of sight">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { DropdownDirective } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [DropdownDirective],
      template: \`
        <div class="h-48 overflow-auto">
          <button popovertarget="row-actions">Row actions</button>
          <div class="h-96"></div>
        </div>

        <div popover id="row-actions" [hideWhenTriggerHidden]="true" class="w-56 p-3">
          <p>Hidden while the button is scrolled out of the box.</p>
        </div>
      \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

### Programmatic control and reactive state [#programmatic-control-and-reactive-state]

Grab the directive instance with \`exportAs="popover"\` (or \`"dropdown"\`) to drive it imperatively, and read
\`state()\` to react to it.

<CodeSample id="popover-programmatic" title="Controlling and observing a popover">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { DropdownDirective } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [DropdownDirective],
      template: \`
        <button popovertarget="state-demo" #ref="popover">Toggle</button>

        <div popover id="state-demo" #statePopover="popover">
          <p>Popover content</p>
          <button (click)="statePopover.close()">Close</button>
        </div>

        @if (statePopover.state() === 'open') {
          <p>Popover is currently open!</p>
        }
      \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{
  class: { type: &#x22;string&#x22;, description: &#x22;Additional classes merged with the directive's own defaults (m-0 fixed — no padding: the surface that wears the directive decides) via cn().&#x22; },
  placement: {
    type: &#x22;Placement&#x22;,
    default: '&#x22;bottom&#x22;',
    description: &#x22;Position relative to the trigger. Any of the 12 @floating-ui/dom placements.&#x22;,
  },
  offset: { type: &#x22;number&#x22;, default: &#x22;4&#x22;, description: &#x22;Distance in pixels between the trigger and the popover.&#x22; },
  config: {
    type: &#x22;{ closeOnScroll?: boolean; closeOnClick?: boolean; closeOnFocusOut?: boolean }&#x22;,
    default: &#x22;{} — closeOnClick true only via [dropdown]; closeOnFocusOut false&#x22;,
    description: &#x22;Not re-exported from public-api.ts — pass a matching object literal inline, no import required.&#x22;,
  },
  lockPosition: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;Forces the popover to stay at the exact placement, disabling the flip()/shift() middleware.&#x22;,
  },
  hideWhenTriggerHidden: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;Hides the popover (visibility: hidden, still open) while its trigger is scrolled out of sight.&#x22;,
  },
  fillViewportWhenTight: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;When the requested side leaves less than minRoom pixels, the popover covers its trigger and takes the height of the viewport (--popover-available-height is then the height of the viewport).&#x22;,
  },
  minRoom: {
    type: &#x22;number&#x22;,
    default: &#x22;240&#x22;,
    description: &#x22;Room in pixels on the requested side under which fillViewportWhenTight applies.&#x22;,
  },
}"
/>

Read through a template reference (\`#ref="popover"\` or \`"dropdown"\`): \`width\` (\`Signal<number>\`, the trigger's
\`offsetWidth\`, handy for width-matched panels) and \`state\` (\`Signal<"open" | "closed">\`). Methods: \`close()\`,
\`show()\`, \`toggle()\`. No outputs — react to \`state()\` instead.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="import { PopoverDirective } from &#x22;@sinequa/galactik&#x22; fails to resolve">
    Not anymore, on this branch — both \`PopoverDirective\` and its \`DropdownDirective\` alias are exported from
    \`public-api.ts\`. Either import name resolves to the same class; the **selector you write in the template**
    (\`[popover]\` vs \`[dropdown]\`), not the TypeScript import name, is what decides the default \`closeOnClick\`.
  </Accordion>

  <Accordion title="A dropdown flashes open at the wrong position for a frame">
    Expected on the very first paint of a popover that has never opened before: the element starts
    \`visibility: hidden\` until the first \`computePosition\` resolves, specifically to avoid a flash at an
    unpositioned spot. If you still see a visible flash, check that nothing overrides that initial visibility with
    a \`class\` input.
  </Accordion>

  <Accordion title="A non-button trigger doesn't open the popover on click">
    The native auto-invoke behavior for \`popovertarget\` only applies to \`<button>\`/\`<input type="button">\`
    elements. A \`<div>\` or similar acting as a trigger (a context-menu anchor, for instance) needs to open the
    popover imperatively — grab the directive with a template reference and call \`.show()\`/\`.toggle()\` from your
    own event handler, as in [Programmatic control](#programmatic-control-and-reactive-state) above.
  </Accordion>

  <Accordion title="Not supported on this browser">
    The native Popover API requirement means no iOS 16 and below. Minimum versions: Chrome 114+, Edge 114+, Safari
    17+ (iOS 17+), Firefox 125+.
  </Accordion>

  <Accordion title="Two different popover implementations coexist">
    \`@sinequa/ui\` ships its own \`PopoverDirective\`/\`DropdownDirective\` with a similar API shape (the same
    \`placement\`/\`offset\`/\`config\`, the same \`exportAs\` pattern) but a distinct implementation and CSS — unlike
    \`Menu\`, which has fully migrated, **both implementations genuinely coexist** on this branch. Always check the
    actual import path before assuming which one a \`Popover\`/\`Dropdown\` symbol in a file refers to.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Menu" href="/galactik/overlay/menu">
    The ARIA menu built on this same directive, for a list of actions with keyboard navigation.
  </Card>

  <Card title="@sinequa/galactik overview" href="/galactik">
    What this library is, and how it relates to atomic-angular.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`PopoverDirective` wraps the native HTML **Popover API** (the `popover` attribute) with intelligent\npositioning from Floating UI. It responds to two selectors — `[popover]` and `[dropdown]` — which are the same\ndirective; `[dropdown]` only changes one default. Reach for it directly when the floating content is not a\nlist of actions; when it is, Menu is built on exactly this directive and adds the ARIA menu\nsemantics on top."},{heading:void 0,content:"An element with a `popover` attribute renders in the browser's **top layer** — above everything else, no\n`z-index` required — and is shown/hidden by the browser itself: native focus handling, `Escape`-to-close and\nclick-outside dismissal all come from the platform. `PopoverDirective` adds what the platform does not:\ncomputed placement relative to a trigger, collision-aware repositioning, and a couple of small ergonomics the\nraw attribute leaves to you."},{heading:`minimal-example`,content:'The trigger/target contract is entirely native HTML: any `<button>` with `popovertarget="<id>"` auto-invokes\nthe element carrying `[popover]`/`[dropdown]` with a matching, page-unique `id` — `PopoverDirective` only adds\nthe positioning once it opens.'},{heading:`how-it-works`,content:"The element starts `visibility: hidden` until the first position is computed, avoiding a flash at the wrong\nspot. `autoUpdate` (repositioning on scroll, resize, or a DOM mutation near the trigger) only runs while the\npopover is open — zero overhead while closed. `[dropdown]` is the exact same directive as `[popover]`; it only\nchanges what `closeOnClick` defaults to (see Options)."},{heading:`dropdown--closes-on-item-click`,content:'Use `[dropdown]` for menus or lists where picking an item should always close the panel. `PopoverDirective` is\na bare positioning primitive with no "menu item" look of its own — factor the item classes into your own\nreusable component, or reach for Menu when the content is an actions list with keyboard\nnavigation.'},{heading:`dropdown--closes-on-item-click`,content:'Opt a `[dropdown]` out of its default click-to-close with an explicit `[config]`:\n`[config]="{ closeOnClick: false }"`.'},{heading:`closing-when-the-focus-leaves-for-a-keyboard-user`,content:"The native light dismiss of a popover only reacts to a press: Tab from its last control onto the next one\nleaves it open over the page. `closeOnFocusOut` closes it when the focus lands on a control outside both the popover and\nits trigger. Focus dropping to the `body` (the focused control went away) does not count as outside — the next\nTab decides."},{heading:`closing-when-the-focus-leaves-for-a-keyboard-user`,content:`Leave it off (it is by default) for a popover whose focus stays on an element outside it on purpose — a combobox input,
an autocomplete — which would close under the user's typing.`},{heading:`locking-the-position-for-a-trigger-that-moves`,content:'By default `flip()`/`shift()` reposition the popover if the viewport runs out of room. `[lockPosition]="true"`\ndisables both, forcing it to stay at the exact configured `placement` — useful when a consuming component\nalready accounts for available space itself and a repositioning popover would fight that logic.'},{heading:`short-of-room-under-the-trigger`,content:'`flip()` only reacts to an overflow, and `size()` shrinks the popover to the room under its trigger, so a popover that is\nsqueezed there never overflows and is never flipped: near the bottom of a short window (or at 200% zoom) it stays tiny.\n`[fillViewportWhenTight]="true"` covers that case. When the requested side leaves less than `minRoom` pixels (240 by default),\nthe popover covers its trigger and takes the height of the viewport — a short one stays on its trigger, a tall one is pushed\nback into the viewport and fills it, and `--popover-available-height` is then the height of the viewport. The decision depends\non the trigger and the viewport only, never on the popover\'s height, so it does not flicker. Its bottom edge then sits on the\nbottom margin of the viewport: a `PopoverResizeHandle` on that edge can only shorten it.'},{heading:`short-of-room-under-the-trigger`,content:"Ignored when `lockPosition` is set (a popover pinned after a resize keeps the mode it had), and for `left`/`right` placements."},{heading:`hiding-the-popover-when-its-trigger-scrolls-away`,content:'A popover lives in the browser\'s top layer, so no ancestor clips it: when its trigger scrolls out of the list or\ncontainer it sits in, the popover keeps floating over nothing. `[hideWhenTriggerHidden]="true"` hides it\n(`visibility: hidden`, it stays open) while the trigger is out of sight, and shows it again when the trigger comes back.'},{heading:`programmatic-control-and-reactive-state`,content:'Grab the directive instance with `exportAs="popover"` (or `"dropdown"`) to drive it imperatively, and read\n`state()` to react to it.'},{heading:`options`,content:`<TypeTable
  type="{
  class: { type: &#x22;string&#x22;, description: &#x22;Additional classes merged with the directive's own defaults (m-0 fixed — no padding: the surface that wears the directive decides) via cn().&#x22; },
  placement: {
    type: &#x22;Placement&#x22;,
    default: '&#x22;bottom&#x22;',
    description: &#x22;Position relative to the trigger. Any of the 12 @floating-ui/dom placements.&#x22;,
  },
  offset: { type: &#x22;number&#x22;, default: &#x22;4&#x22;, description: &#x22;Distance in pixels between the trigger and the popover.&#x22; },
  config: {
    type: &#x22;{ closeOnScroll?: boolean; closeOnClick?: boolean; closeOnFocusOut?: boolean }&#x22;,
    default: &#x22;{} — closeOnClick true only via [dropdown]; closeOnFocusOut false&#x22;,
    description: &#x22;Not re-exported from public-api.ts — pass a matching object literal inline, no import required.&#x22;,
  },
  lockPosition: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;Forces the popover to stay at the exact placement, disabling the flip()/shift() middleware.&#x22;,
  },
  hideWhenTriggerHidden: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;Hides the popover (visibility: hidden, still open) while its trigger is scrolled out of sight.&#x22;,
  },
  fillViewportWhenTight: {
    type: &#x22;boolean&#x22;,
    default: &#x22;false&#x22;,
    description: &#x22;When the requested side leaves less than minRoom pixels, the popover covers its trigger and takes the height of the viewport (--popover-available-height is then the height of the viewport).&#x22;,
  },
  minRoom: {
    type: &#x22;number&#x22;,
    default: &#x22;240&#x22;,
    description: &#x22;Room in pixels on the requested side under which fillViewportWhenTight applies.&#x22;,
  },
}"
/>`},{heading:`options`,content:'Read through a template reference (`#ref="popover"` or `"dropdown"`): `width` (`Signal<number>`, the trigger\'s\n`offsetWidth`, handy for width-matched panels) and `state` (`Signal<"open" | "closed">`). Methods: `close()`,\n`show()`, `toggle()`. No outputs — react to `state()` instead.'},{heading:`pitfalls`,content:"Not anymore, on this branch — both `PopoverDirective` and its `DropdownDirective` alias are exported from\n`public-api.ts`. Either import name resolves to the same class; the **selector you write in the template**\n(`[popover]` vs `[dropdown]`), not the TypeScript import name, is what decides the default `closeOnClick`."},{heading:`pitfalls`,content:"Expected on the very first paint of a popover that has never opened before: the element starts\n`visibility: hidden` until the first `computePosition` resolves, specifically to avoid a flash at an\nunpositioned spot. If you still see a visible flash, check that nothing overrides that initial visibility with\na `class` input."},{heading:`pitfalls`,content:'The native auto-invoke behavior for `popovertarget` only applies to `<button>`/`<input type="button">`\nelements. A `<div>` or similar acting as a trigger (a context-menu anchor, for instance) needs to open the\npopover imperatively — grab the directive with a template reference and call `.show()`/`.toggle()` from your\nown event handler, as in Programmatic control above.'},{heading:`pitfalls`,content:`The native Popover API requirement means no iOS 16 and below. Minimum versions: Chrome 114+, Edge 114+, Safari
17+ (iOS 17+), Firefox 125+.`},{heading:`pitfalls`,content:"`@sinequa/ui` ships its own `PopoverDirective`/`DropdownDirective` with a similar API shape (the same\n`placement`/`offset`/`config`, the same `exportAs` pattern) but a distinct implementation and CSS — unlike\n`Menu`, which has fully migrated, **both implementations genuinely coexist** on this branch. Always check the\nactual import path before assuming which one a `Popover`/`Dropdown` symbol in a file refers to."},{heading:`whats-next`,content:`The ARIA menu built on this same directive, for a list of actions with keyboard navigation.`},{heading:`whats-next`,content:`What this library is, and how it relates to atomic-angular.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`dropdown--closes-on-item-click`,content:`Dropdown — closes on item click`},{id:`closing-when-the-focus-leaves-for-a-keyboard-user`,content:`Closing when the focus leaves, for a keyboard user`},{id:`locking-the-position-for-a-trigger-that-moves`,content:`Locking the position, for a trigger that moves`},{id:`short-of-room-under-the-trigger`,content:`Short of room under the trigger`},{id:`hiding-the-popover-when-its-trigger-scrolls-away`,content:`Hiding the popover when its trigger scrolls away`},{id:`programmatic-control-and-reactive-state`,content:`Programmatic control and reactive state`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#dropdown--closes-on-item-click`,title:(0,n.jsx)(n.Fragment,{children:`Dropdown — closes on item click`})},{depth:3,url:`#closing-when-the-focus-leaves-for-a-keyboard-user`,title:(0,n.jsx)(n.Fragment,{children:`Closing when the focus leaves, for a keyboard user`})},{depth:3,url:`#locking-the-position-for-a-trigger-that-moves`,title:(0,n.jsx)(n.Fragment,{children:`Locking the position, for a trigger that moves`})},{depth:3,url:`#short-of-room-under-the-trigger`,title:(0,n.jsx)(n.Fragment,{children:`Short of room under the trigger`})},{depth:3,url:`#hiding-the-popover-when-its-trigger-scrolls-away`,title:(0,n.jsx)(n.Fragment,{children:`Hiding the popover when its trigger scrolls away`})},{depth:3,url:`#programmatic-control-and-reactive-state`,title:(0,n.jsx)(n.Fragment,{children:`Programmatic control and reactive state`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,TypeTable:f}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`PopoverDirective`}),` wraps the native HTML `,(0,n.jsx)(t.strong,{children:`Popover API`}),` (the `,(0,n.jsx)(t.code,{children:`popover`}),` attribute) with intelligent
positioning from Floating UI. It responds to two selectors — `,(0,n.jsx)(t.code,{children:`[popover]`}),` and `,(0,n.jsx)(t.code,{children:`[dropdown]`}),` — which are the same
directive; `,(0,n.jsx)(t.code,{children:`[dropdown]`}),` only changes one default. Reach for it directly when the floating content is not a
list of actions; when it is, `,(0,n.jsx)(t.a,{href:`/galactik/overlay/menu`,children:`Menu`}),` is built on exactly this directive and adds the ARIA menu
semantics on top.`]}),`
`,(0,n.jsx)(a,{title:`Concept — the native Popover API`,children:(0,n.jsxs)(t.p,{children:[`An element with a `,(0,n.jsx)(t.code,{children:`popover`}),` attribute renders in the browser's `,(0,n.jsx)(t.strong,{children:`top layer`}),` — above everything else, no
`,(0,n.jsx)(t.code,{children:`z-index`}),` required — and is shown/hidden by the browser itself: native focus handling, `,(0,n.jsx)(t.code,{children:`Escape`}),`-to-close and
click-outside dismissal all come from the platform. `,(0,n.jsx)(t.code,{children:`PopoverDirective`}),` adds what the platform does not:
computed placement relative to a trigger, collision-aware repositioning, and a couple of small ergonomics the
raw attribute leaves to you.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`popover-basic`,title:`A basic popover`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { DropdownDirective } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [DropdownDirective],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button popovertarget="my-popover">Open popover</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div popover id="my-popover" class="w-64 p-3">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <p>This is popover content.</p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`The trigger/target contract is entirely native HTML: any `,(0,n.jsx)(t.code,{children:`<button>`}),` with `,(0,n.jsx)(t.code,{children:`popovertarget="<id>"`}),` auto-invokes
the element carrying `,(0,n.jsx)(t.code,{children:`[popover]`}),`/`,(0,n.jsx)(t.code,{children:`[dropdown]`}),` with a matching, page-unique `,(0,n.jsx)(t.code,{children:`id`}),` — `,(0,n.jsx)(t.code,{children:`PopoverDirective`}),` only adds
the positioning once it opens.`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 567.6439999999998 801.9999999999999" width="567.6439999999998" height="801.9999999999999" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="Trigger" data-to="Native" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="native click" points="254.75799999999995,44.900000000000006 254.75799999999995,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Native" data-to="Directive" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="toggle event" points="228.9943333333333,212.10000000000002 228.9943333333333,248.10000000000002 214.46799999999996,248.10000000000002 214.46799999999996,316.40000000000003 230.22933333333327,316.40000000000003 230.22933333333327,328.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Directive" data-to="AutoUpdate" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="state.set, open" points="230.22933333333327,365.3 230.22933333333327,377.30000000000007 114,377.30000000000007 114,457.6000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="AutoUpdate" data-to="FloatingUI" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="computePosition placement+offset+flip+shift" points="114,494.50000000000006 114,610.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="FloatingUI" data-to="Element" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="left/top styles" points="114,661.6999999999999 114,741.9999999999999 224.79533333333328,741.9999999999999 224.79533333333328,753.9999999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Element" data-to="Directive" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="click closeOnClick / scroll closeOnScroll / focusin closeOnFocusOut" points="284.7206666666666,753.9999999999999 284.7206666666666,741.9999999999999 395.5159999999999,741.9999999999999 395.5159999999999,673.6999999999999 279.28666666666663,673.6999999999999 279.28666666666663,365.3" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Directive" data-to="Native" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="hidePopover" points="279.28666666666663,328.40000000000003 279.28666666666663,316.40000000000003 295.04799999999994,316.40000000000003 295.04799999999994,248.10000000000002 280.52166666666665,248.10000000000002 280.52166666666665,212.10000000000002" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Trigger" data-to="Native" data-label="native click">
  <rect x="219.25799999999995" y="87.9" width="70.516" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="254.51599999999996" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">native click</text>
</g>
<g class="edge-label" data-from="Native" data-to="Directive" data-label="toggle event">
  <rect x="176.96799999999996" y="255.1" width="74.08000000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="214.00799999999998" y="270.25" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">toggle event</text>
</g>
<g class="edge-label" data-from="Directive" data-to="AutoUpdate" data-label="state.set, open">
  <rect x="71.5" y="384.30000000000007" width="84.77200000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="113.88600000000001" y="399.45000000000005" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">state.set, open</text>
</g>
<g class="edge-label" data-from="AutoUpdate" data-to="FloatingUI" data-label="computePosition placement+offset+flip+shift">
  <rect x="4" y="537.5" width="219.0159999999999" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="113.50799999999995" y="552.65" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">computePosition placement+offset+flip+shift</text>
</g>
<g class="edge-label" data-from="FloatingUI" data-to="Element" data-label="left/top styles">
  <rect x="74.5" y="704.6999999999999" width="78.238" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="113.619" y="719.8499999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">left/top styles</text>
</g>
<g class="edge-label" data-from="Element" data-to="Directive" data-label="click closeOnClick / scroll closeOnScroll / focusin closeOnFocusOut">
  <rect x="227.01599999999988" y="680.6999999999999" width="336.6279999999999" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="395.3299999999998" y="695.8499999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">click closeOnClick / scroll closeOnScroll / focusin closeOnFocusOut</text>
</g>
<g class="edge-label" data-from="Directive" data-to="Native" data-label="hidePopover">
  <rect x="255.04799999999994" y="255.1" width="79.42600000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="294.76099999999997" y="270.25" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">hidePopover</text>
</g>
<g class="node" data-id="Trigger" data-label="button popovertarget" data-shape="rectangle">
  <rect x="172.65049999999997" y="8" width="164.21499999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="254.75799999999995" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">button popovertarget</text>
</g>
<g class="node" data-id="Native" data-label="native Popover API" data-shape="cylinder">
  <rect x="177.46699999999996" y="168.2" width="154.582" height="36.900000000000006" fill="var(--_node-fill)" stroke="none" />
  <line x1="177.46699999999996" y1="168.2" x2="177.46699999999996" y2="205.1" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="332.049" y1="168.2" x2="332.049" y2="205.1" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <ellipse cx="254.75799999999995" cy="205.1" rx="77.291" ry="7" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <ellipse cx="254.75799999999995" cy="168.2" rx="77.291" ry="7" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="254.75799999999995" y="186.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">native Popover API</text>
</g>
<g class="node" data-id="Directive" data-label="PopoverDirective" data-shape="rectangle">
  <rect x="181.17199999999994" y="328.40000000000003" width="147.17200000000003" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="254.75799999999995" y="346.85" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">PopoverDirective</text>
</g>
<g class="node" data-id="AutoUpdate" data-label="autoUpdate" data-shape="rectangle">
  <rect x="59.68000000000001" y="457.6000000000001" width="108.64" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="114" y="476.05000000000007" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">autoUpdate</text>
</g>
<g class="node" data-id="FloatingUI" data-label="floating-ui/dom" data-shape="cylinder">
  <rect x="51.528999999999996" y="617.8" width="124.942" height="36.900000000000006" fill="var(--_node-fill)" stroke="none" />
  <line x1="51.528999999999996" y1="617.8" x2="51.528999999999996" y2="654.6999999999999" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="176.471" y1="617.8" x2="176.471" y2="654.6999999999999" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <ellipse cx="114" cy="654.6999999999999" rx="62.471" ry="7" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <ellipse cx="114" cy="617.8" rx="62.471" ry="7" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="114" y="636.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">floating-ui/dom</text>
</g>
<g class="node" data-id="Element" data-label="div popover / dropdown" data-shape="subroutine">
  <rect x="164.86999999999995" y="753.9999999999999" width="179.77599999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="172.86999999999995" y1="753.9999999999999" x2="172.86999999999995" y2="790.8999999999999" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="336.64599999999996" y1="753.9999999999999" x2="336.64599999999996" y2="790.8999999999999" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="254.75799999999992" y="772.4499999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">div popover / dropdown</text>
</g>
</svg>`,chart:`flowchart TD
    Trigger["button popovertarget"] -- native click --> Native[("native Popover API")]
    Native -- toggle event --> Directive[PopoverDirective]
    Directive -- state.set, open --> AutoUpdate[autoUpdate]
    AutoUpdate -- computePosition placement+offset+flip+shift --> FloatingUI[("floating-ui/dom")]
    FloatingUI -- left/top styles --> Element[["div popover / dropdown"]]
    Element -- click closeOnClick / scroll closeOnScroll / focusin closeOnFocusOut --> Directive
    Directive -- hidePopover --> Native`}),`
`,(0,n.jsxs)(t.p,{children:[`The element starts `,(0,n.jsx)(t.code,{children:`visibility: hidden`}),` until the first position is computed, avoiding a flash at the wrong
spot. `,(0,n.jsx)(t.code,{children:`autoUpdate`}),` (repositioning on scroll, resize, or a DOM mutation near the trigger) only runs while the
popover is open — zero overhead while closed. `,(0,n.jsx)(t.code,{children:`[dropdown]`}),` is the exact same directive as `,(0,n.jsx)(t.code,{children:`[popover]`}),`; it only
changes what `,(0,n.jsx)(t.code,{children:`closeOnClick`}),` defaults to (see `,(0,n.jsx)(t.a,{href:`#options`,children:`Options`}),`).`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`dropdown--closes-on-item-click`,children:`Dropdown — closes on item click`}),`
`,(0,n.jsxs)(t.p,{children:[`Use `,(0,n.jsx)(t.code,{children:`[dropdown]`}),` for menus or lists where picking an item should always close the panel. `,(0,n.jsx)(t.code,{children:`PopoverDirective`}),` is
a bare positioning primitive with no "menu item" look of its own — factor the item classes into your own
reusable component, or reach for `,(0,n.jsx)(t.a,{href:`/galactik/overlay/menu`,children:`Menu`}),` when the content is an actions list with keyboard
navigation.`]}),`
`,(0,n.jsx)(c,{id:`popover-dropdown`,title:`Actions panel that closes on click`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`dropdown.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { DropdownDirective } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [DropdownDirective],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button popovertarget="my-dropdown">Actions</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div dropdown id="my-dropdown" placement="bottom-start" class="min-w-48">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <button class="flex w-full items-center rounded-xs px-3 py-2 text-left text-sm hover:bg-(--bg-primary-lighter)">Edit</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <button class="flex w-full items-center rounded-xs px-3 py-2 text-left text-sm hover:bg-(--bg-primary-lighter)">Duplicate</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Opt a `,(0,n.jsx)(t.code,{children:`[dropdown]`}),` out of its default click-to-close with an explicit `,(0,n.jsx)(t.code,{children:`[config]`}),`:
`,(0,n.jsx)(t.code,{children:`[config]="{ closeOnClick: false }"`}),`.`]}),`
`,(0,n.jsx)(t.h3,{id:`closing-when-the-focus-leaves-for-a-keyboard-user`,children:`Closing when the focus leaves, for a keyboard user`}),`
`,(0,n.jsxs)(t.p,{children:[`The native light dismiss of a popover only reacts to a press: `,(0,n.jsx)(`kbd`,{children:`Tab`}),` from its last control onto the next one
leaves it open over the page. `,(0,n.jsx)(t.code,{children:`closeOnFocusOut`}),` closes it when the focus lands on a control outside both the popover and
its trigger. Focus dropping to the `,(0,n.jsx)(t.code,{children:`body`}),` (the focused control went away) does not count as outside — the next
`,(0,n.jsx)(`kbd`,{children:`Tab`}),` decides.`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` popovertarget`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"filters"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>Filters</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`div`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` popover`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` id`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"filters"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` [config]`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"{ closeOnFocusOut: true }"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>…</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`div`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,n.jsx)(t.p,{children:`Leave it off (it is by default) for a popover whose focus stays on an element outside it on purpose — a combobox input,
an autocomplete — which would close under the user's typing.`}),`
`,(0,n.jsx)(t.h3,{id:`locking-the-position-for-a-trigger-that-moves`,children:`Locking the position, for a trigger that moves`}),`
`,(0,n.jsxs)(t.p,{children:[`By default `,(0,n.jsx)(t.code,{children:`flip()`}),`/`,(0,n.jsx)(t.code,{children:`shift()`}),` reposition the popover if the viewport runs out of room. `,(0,n.jsx)(t.code,{children:`[lockPosition]="true"`}),`
disables both, forcing it to stay at the exact configured `,(0,n.jsx)(t.code,{children:`placement`}),` — useful when a consuming component
already accounts for available space itself and a repositioning popover would fight that logic.`]}),`
`,(0,n.jsx)(c,{id:`popover-lock-position`,title:`A popover pinned to one side`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { DropdownDirective } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [DropdownDirective],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button popovertarget="pinned">More filters</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div popover id="pinned" placement="bottom-start" [lockPosition]="true" class="w-72 p-3">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <p>Always opens bottom-start, regardless of available viewport space.</p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`short-of-room-under-the-trigger`,children:`Short of room under the trigger`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`flip()`}),` only reacts to an overflow, and `,(0,n.jsx)(t.code,{children:`size()`}),` shrinks the popover to the room under its trigger, so a popover that is
squeezed there never overflows and is never flipped: near the bottom of a short window (or at 200% zoom) it stays tiny.
`,(0,n.jsx)(t.code,{children:`[fillViewportWhenTight]="true"`}),` covers that case. When the requested side leaves less than `,(0,n.jsx)(t.code,{children:`minRoom`}),` pixels (240 by default),
the popover covers its trigger and takes the height of the viewport — a short one stays on its trigger, a tall one is pushed
back into the viewport and fills it, and `,(0,n.jsx)(t.code,{children:`--popover-available-height`}),` is then the height of the viewport. The decision depends
on the trigger and the viewport only, never on the popover's height, so it does not flicker. Its bottom edge then sits on the
bottom margin of the viewport: a `,(0,n.jsx)(t.code,{children:`PopoverResizeHandle`}),` on that edge can only shorten it.`]}),`
`,(0,n.jsx)(c,{id:`popover-fill-viewport`,title:`A popover that fills the viewport when it is short of room`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { DropdownDirective } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [DropdownDirective],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button popovertarget="values">Values</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div popover id="values" [fillViewportWhenTight]="true" [matchTriggerWidth]="false" class="flex w-64 flex-col overflow-hidden p-3">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <ul class="max-h-[min(30rem,calc(var(--popover-available-height,30rem)_-_1.5rem))] overflow-auto">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <li>…</li>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </ul>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Ignored when `,(0,n.jsx)(t.code,{children:`lockPosition`}),` is set (a popover pinned after a resize keeps the mode it had), and for `,(0,n.jsx)(t.code,{children:`left`}),`/`,(0,n.jsx)(t.code,{children:`right`}),` placements.`]}),`
`,(0,n.jsx)(t.h3,{id:`hiding-the-popover-when-its-trigger-scrolls-away`,children:`Hiding the popover when its trigger scrolls away`}),`
`,(0,n.jsxs)(t.p,{children:[`A popover lives in the browser's top layer, so no ancestor clips it: when its trigger scrolls out of the list or
container it sits in, the popover keeps floating over nothing. `,(0,n.jsx)(t.code,{children:`[hideWhenTriggerHidden]="true"`}),` hides it
(`,(0,n.jsx)(t.code,{children:`visibility: hidden`}),`, it stays open) while the trigger is out of sight, and shows it again when the trigger comes back.`]}),`
`,(0,n.jsx)(c,{id:`popover-hide-when-trigger-hidden`,title:`A popover that follows its trigger out of sight`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { DropdownDirective } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [DropdownDirective],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div class="h-48 overflow-auto">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <button popovertarget="row-actions">Row actions</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <div class="h-96"></div>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div popover id="row-actions" [hideWhenTriggerHidden]="true" class="w-56 p-3">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <p>Hidden while the button is scrolled out of the box.</p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`programmatic-control-and-reactive-state`,children:`Programmatic control and reactive state`}),`
`,(0,n.jsxs)(t.p,{children:[`Grab the directive instance with `,(0,n.jsx)(t.code,{children:`exportAs="popover"`}),` (or `,(0,n.jsx)(t.code,{children:`"dropdown"`}),`) to drive it imperatively, and read
`,(0,n.jsx)(t.code,{children:`state()`}),` to react to it.`]}),`
`,(0,n.jsx)(c,{id:`popover-programmatic`,title:`Controlling and observing a popover`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { DropdownDirective } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [DropdownDirective],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button popovertarget="state-demo" #ref="popover">Toggle</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div popover id="state-demo" #statePopover="popover">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <p>Popover content</p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <button (click)="statePopover.close()">Close</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    @if (statePopover.state() === 'open') {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <p>Popover is currently open!</p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    }`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(f,{type:{class:{type:`string`,description:`Additional classes merged with the directive's own defaults (m-0 fixed — no padding: the surface that wears the directive decides) via cn().`},placement:{type:`Placement`,default:`"bottom"`,description:`Position relative to the trigger. Any of the 12 @floating-ui/dom placements.`},offset:{type:`number`,default:`4`,description:`Distance in pixels between the trigger and the popover.`},config:{type:`{ closeOnScroll?: boolean; closeOnClick?: boolean; closeOnFocusOut?: boolean }`,default:`{} — closeOnClick true only via [dropdown]; closeOnFocusOut false`,description:`Not re-exported from public-api.ts — pass a matching object literal inline, no import required.`},lockPosition:{type:`boolean`,default:`false`,description:`Forces the popover to stay at the exact placement, disabling the flip()/shift() middleware.`},hideWhenTriggerHidden:{type:`boolean`,default:`false`,description:`Hides the popover (visibility: hidden, still open) while its trigger is scrolled out of sight.`},fillViewportWhenTight:{type:`boolean`,default:`false`,description:`When the requested side leaves less than minRoom pixels, the popover covers its trigger and takes the height of the viewport (--popover-available-height is then the height of the viewport).`},minRoom:{type:`number`,default:`240`,description:`Room in pixels on the requested side under which fillViewportWhenTight applies.`}}}),`
`,(0,n.jsxs)(t.p,{children:[`Read through a template reference (`,(0,n.jsx)(t.code,{children:`#ref="popover"`}),` or `,(0,n.jsx)(t.code,{children:`"dropdown"`}),`): `,(0,n.jsx)(t.code,{children:`width`}),` (`,(0,n.jsx)(t.code,{children:`Signal<number>`}),`, the trigger's
`,(0,n.jsx)(t.code,{children:`offsetWidth`}),`, handy for width-matched panels) and `,(0,n.jsx)(t.code,{children:`state`}),` (`,(0,n.jsx)(t.code,{children:`Signal<"open" | "closed">`}),`). Methods: `,(0,n.jsx)(t.code,{children:`close()`}),`,
`,(0,n.jsx)(t.code,{children:`show()`}),`, `,(0,n.jsx)(t.code,{children:`toggle()`}),`. No outputs — react to `,(0,n.jsx)(t.code,{children:`state()`}),` instead.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`import { PopoverDirective } from "@sinequa/galactik" fails to resolve`,children:(0,n.jsxs)(t.p,{children:[`Not anymore, on this branch — both `,(0,n.jsx)(t.code,{children:`PopoverDirective`}),` and its `,(0,n.jsx)(t.code,{children:`DropdownDirective`}),` alias are exported from
`,(0,n.jsx)(t.code,{children:`public-api.ts`}),`. Either import name resolves to the same class; the `,(0,n.jsx)(t.strong,{children:`selector you write in the template`}),`
(`,(0,n.jsx)(t.code,{children:`[popover]`}),` vs `,(0,n.jsx)(t.code,{children:`[dropdown]`}),`), not the TypeScript import name, is what decides the default `,(0,n.jsx)(t.code,{children:`closeOnClick`}),`.`]})}),(0,n.jsx)(r,{title:`A dropdown flashes open at the wrong position for a frame`,children:(0,n.jsxs)(t.p,{children:[`Expected on the very first paint of a popover that has never opened before: the element starts
`,(0,n.jsx)(t.code,{children:`visibility: hidden`}),` until the first `,(0,n.jsx)(t.code,{children:`computePosition`}),` resolves, specifically to avoid a flash at an
unpositioned spot. If you still see a visible flash, check that nothing overrides that initial visibility with
a `,(0,n.jsx)(t.code,{children:`class`}),` input.`]})}),(0,n.jsx)(r,{title:`A non-button trigger doesn't open the popover on click`,children:(0,n.jsxs)(t.p,{children:[`The native auto-invoke behavior for `,(0,n.jsx)(t.code,{children:`popovertarget`}),` only applies to `,(0,n.jsx)(t.code,{children:`<button>`}),`/`,(0,n.jsx)(t.code,{children:`<input type="button">`}),`
elements. A `,(0,n.jsx)(t.code,{children:`<div>`}),` or similar acting as a trigger (a context-menu anchor, for instance) needs to open the
popover imperatively — grab the directive with a template reference and call `,(0,n.jsx)(t.code,{children:`.show()`}),`/`,(0,n.jsx)(t.code,{children:`.toggle()`}),` from your
own event handler, as in `,(0,n.jsx)(t.a,{href:`#programmatic-control-and-reactive-state`,children:`Programmatic control`}),` above.`]})}),(0,n.jsx)(r,{title:`Not supported on this browser`,children:(0,n.jsx)(t.p,{children:`The native Popover API requirement means no iOS 16 and below. Minimum versions: Chrome 114+, Edge 114+, Safari
17+ (iOS 17+), Firefox 125+.`})}),(0,n.jsx)(r,{title:`Two different popover implementations coexist`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`@sinequa/ui`}),` ships its own `,(0,n.jsx)(t.code,{children:`PopoverDirective`}),`/`,(0,n.jsx)(t.code,{children:`DropdownDirective`}),` with a similar API shape (the same
`,(0,n.jsx)(t.code,{children:`placement`}),`/`,(0,n.jsx)(t.code,{children:`offset`}),`/`,(0,n.jsx)(t.code,{children:`config`}),`, the same `,(0,n.jsx)(t.code,{children:`exportAs`}),` pattern) but a distinct implementation and CSS — unlike
`,(0,n.jsx)(t.code,{children:`Menu`}),`, which has fully migrated, `,(0,n.jsx)(t.strong,{children:`both implementations genuinely coexist`}),` on this branch. Always check the
actual import path before assuming which one a `,(0,n.jsx)(t.code,{children:`Popover`}),`/`,(0,n.jsx)(t.code,{children:`Dropdown`}),` symbol in a file refers to.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Menu`,href:`/galactik/overlay/menu`,children:(0,n.jsx)(t.p,{children:`The ARIA menu built on this same directive, for a list of actions with keyboard navigation.`})}),(0,n.jsx)(o,{title:`@sinequa/galactik overview`,href:`/galactik`,children:(0,n.jsx)(t.p,{children:`What this library is, and how it relates to atomic-angular.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};