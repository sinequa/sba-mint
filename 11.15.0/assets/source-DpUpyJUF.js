import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Textarea`,description:`A native textarea wrapped like Input, with three height strategies and a rows-independent min/max bound for content-driven auto-sizing.`,icon:`TextAlignStart`},i=`

\`TextareaGroup\` is the multi-line sibling of [\`InputGroup\`](/galactik/form/input) — same state model, same scheme
palette, same counter typography — plus a \`resize\` strategy for how its height behaves.

## Minimal example [#minimal-example]

<CodeSample id="textarea-basic" title="A plain multi-line field">
  <Lang value="angular">
    \`\`\`ts title="comment-field.component.ts"
    import { Component, signal } from "@angular/core";
    import { FormsModule } from "@angular/forms";
    import { TextareaComponent, TextareaControlDirective } from "@sinequa/galactik";

    @Component({
      selector: "comment-field",
      imports: [FormsModule, TextareaComponent, TextareaControlDirective],
      template: \`
        <textarea-group>
          <textarea textarea-control rows="4" placeholder="Your message…" [(ngModel)]="comment"></textarea>
        </textarea-group>
      \`,
    })
    export class CommentFieldComponent {
      readonly comment = signal("");
    }
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 936.3364166666665 691.103&#x22; width=&#x22;936.3364166666665&#x22; height=&#x22;691.103&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;Resize&#x22; data-to=&#x22;Rows&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;vertical&#x22; points=&#x22;298.3665,86.3615 298.3665,461.303 161.24350000000004,461.303 161.24349999999998,570.203&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Resize&#x22; data-to=&#x22;Locked&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;none&#x22; points=&#x22;324.48699999999997,112.482 324.48699999999997,473.303&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Resize&#x22; data-to=&#x22;Supports&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;auto&#x22; points=&#x22;350.60749999999996,86.3615 350.60749999999996,124.482 662.3129166666666,124.482 662.3129166666665,204.782&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Supports&#x22; data-to=&#x22;Content&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;supported&#x22; points=&#x22;622.79275,402.3828333333334 622.79275,477.90299999999996 508.4074166666666,477.90299999999996 508.4074166666667,570.203&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Supports&#x22; data-to=&#x22;Fallback&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;not supported (Firefox)&#x22; points=&#x22;701.8330833333332,402.3828333333333 701.8330833333332,501.90299999999996 816.2184166666666,501.90299999999996 816.2184166666666,570.203&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Content&#x22; data-to=&#x22;Bounds&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;508.4074166666667,607.103 508.4074166666667,625.103 413.83349999999996,625.103 413.83349999999996,643.103&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Fallback&#x22; data-to=&#x22;Bounds&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;816.2184166666666,607.103 816.2184166666666,625.103 413.83349999999996,625.103 413.83349999999996,643.103&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Rows&#x22; data-to=&#x22;Bounds&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;161.24349999999998,607.103 161.24349999999998,625.103 413.83349999999996,625.103 413.83349999999996,643.103&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Locked&#x22; data-to=&#x22;Bounds&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;324.48699999999997,510.203 324.48699999999997,625.103 413.83349999999996,625.103 413.83349999999996,643.103&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Resize&#x22; data-to=&#x22;Rows&#x22; data-label=&#x22;vertical&#x22;>
  <rect x=&#x22;134.24350000000004&#x22; y=&#x22;484.90299999999996&#x22; width=&#x22;53.29&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;160.88850000000005&#x22; y=&#x22;500.05299999999994&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>vertical</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Resize&#x22; data-to=&#x22;Locked&#x22; data-label=&#x22;none&#x22;>
  <rect x=&#x22;303.48699999999997&#x22; y=&#x22;400.003&#x22; width=&#x22;41.41&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;324.19199999999995&#x22; y=&#x22;415.15299999999996&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>none</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Resize&#x22; data-to=&#x22;Supports&#x22; data-label=&#x22;auto&#x22;>
  <rect x=&#x22;643.3129166666666&#x22; y=&#x22;131.482&#x22; width=&#x22;37.846000000000004&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;662.2359166666666&#x22; y=&#x22;146.632&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>auto</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Supports&#x22; data-to=&#x22;Content&#x22; data-label=&#x22;supported&#x22;>
  <rect x=&#x22;474.90741666666656&#x22; y=&#x22;484.90299999999996&#x22; width=&#x22;66.358&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;508.0864166666666&#x22; y=&#x22;500.05299999999994&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>supported</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Supports&#x22; data-to=&#x22;Fallback&#x22; data-label=&#x22;not supported (Firefox)&#x22;>
  <rect x=&#x22;753.7184166666666&#x22; y=&#x22;508.903&#x22; width=&#x22;124.57000000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;816.0034166666666&#x22; y=&#x22;524.053&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>not supported (Firefox)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Resize&#x22; data-label=&#x22;resize&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;324.48699999999997,8 376.72799999999995,60.241 324.48699999999997,112.482 272.246,60.241&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;324.48699999999997&#x22; y=&#x22;60.241&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>resize</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Rows&#x22; data-label=&#x22;height seeded by rows, user drags the handle&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;570.203&#x22; width=&#x22;306.48699999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;161.24349999999998&#x22; y=&#x22;588.653&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>height seeded by rows, user drags the handle</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Locked&#x22; data-label=&#x22;height locked to rows&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;242.3795&#x22; y=&#x22;473.303&#x22; width=&#x22;164.21499999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;324.48699999999997&#x22; y=&#x22;491.753&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>height locked to rows</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Supports&#x22; data-label=&#x22;supports field-sizing content?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;662.3129166666665,204.78199999999998 780.8734166666665,323.3425 662.3129166666665,441.90299999999996 543.7524166666666,323.3425&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;662.3129166666665&#x22; y=&#x22;323.3425&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>supports field-sizing content?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Content&#x22; data-label=&#x22;field-sizing: content, handle removed, rows ignored&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;340.7144166666667&#x22; y=&#x22;570.203&#x22; width=&#x22;335.3859999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;508.4074166666667&#x22; y=&#x22;588.653&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>field-sizing: content, handle removed, rows ignored</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Fallback&#x22; data-label=&#x22;falls back to rows + drag handle&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;704.1004166666667&#x22; y=&#x22;570.203&#x22; width=&#x22;224.236&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;816.2184166666666&#x22; y=&#x22;588.653&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>falls back to rows + drag handle</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Bounds&#x22; data-label=&#x22;min-height / max-height from minRows / maxRows&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;255.03249999999997&#x22; y=&#x22;643.103&#x22; width=&#x22;317.602&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;413.83349999999996&#x22; y=&#x22;661.553&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>min-height / max-height from minRows / maxRows</text>
</g>
</svg>"
  chart="flowchart TD
    Resize{&#x22;resize&#x22;} -- vertical --> Rows[&#x22;height seeded by rows, user drags the handle&#x22;]
    Resize -- none --> Locked[&#x22;height locked to rows&#x22;]
    Resize -- auto --> Supports{&#x22;supports field-sizing content?&#x22;}
    Supports -- supported --> Content[&#x22;field-sizing: content, handle removed, rows ignored&#x22;]
    Supports -- &#x22;not supported (Firefox)&#x22; --> Fallback[&#x22;falls back to rows + drag handle&#x22;]
    Content --> Bounds[&#x22;min-height / max-height from minRows / maxRows&#x22;]
    Fallback --> Bounds
    Rows --> Bounds
    Locked --> Bounds"
/>

\`resize="auto"\` is a progressive enhancement: the CSS \`field-sizing: content\` property ships in Chrome/Edge
123+ and Safari 17.4+, but not in Firefox, so the drag handle is only removed inside an \`@supports\` guard —
applying it unconditionally would leave Firefox with a box that neither grows nor can be dragged.

## Recipes [#recipes]

### Auto-sizing bounded by minRows/maxRows [#auto-sizing-bounded-by-minrowsmaxrows]

\`rows\` has no effect once \`field-sizing: content\` applies, so \`minRows\`/\`maxRows\` exist precisely to bound an
auto-sizing field — the sizing API that survives where \`rows\` no longer does.

<CodeSample id="textarea-autosize" title="One line by default, three at most, then scrolls">
  <Lang value="angular">
    \`\`\`html title="auto-sizing.html"
    <textarea-group resize="auto" [maxRows]="3">
      <textarea textarea-control rows="1" placeholder="Your message…"></textarea>
    </textarea-group>
    \`\`\`
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{
  size: { type: '&#x22;lg&#x22; | &#x22;md&#x22; | &#x22;sm&#x22;', default: '&#x22;md&#x22;', description: &#x22;Padding, radius and type scale — never a fixed height.&#x22; },
  scheme: { type: '&#x22;default&#x22; | &#x22;success&#x22; | &#x22;error&#x22;', default: '&#x22;default&#x22;', description: &#x22;Tints border, focus ring and text.&#x22; },
  resize: {
    type: '&#x22;vertical&#x22; | &#x22;none&#x22; | &#x22;auto&#x22;',
    default: '&#x22;vertical&#x22;',
    description: &#x22;vertical: native drag handle. none: locked to rows. auto: grows with content (field-sizing).&#x22;,
  },
  minRows: { type: &#x22;number | undefined&#x22;, description: &#x22;Height floor in lines of text. Applied as min-height.&#x22; },
  maxRows: { type: &#x22;number | undefined&#x22;, description: &#x22;Height ceiling in lines of text; the control scrolls past it. Applied as max-height.&#x22; },
  filled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Tinted background, no border.&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="An auto-sizing field always starts at one line, ignoring rows">
    Expected: per the \`field-sizing\` spec, \`rows\`/\`cols\` have no effect once \`field-sizing: content\` applies. Use
    \`minRows\`/\`maxRows\` to bound the height instead — they compile to \`min-height\`/\`max-height\`, the only sizing
    \`field-sizing\` honours. Keep writing \`rows\` anyway: it is what the unsupported-engine (Firefox) fallback uses.
  </Accordion>

  <Accordion title="A fixed height class on the control breaks auto-sizing">
    A \`height\` utility on the control cancels \`field-sizing\` outright. Bound the height with \`minRows\`/\`maxRows\` on
    the wrapper instead of a fixed \`h-*\` class on the control in \`auto\` mode.
  </Accordion>

  <Accordion title="Toggling read-only dynamically leaves the field looking editable">
    Bind \`[attr.readonly]\`, never \`[readonly]\`. The read-only look keys off \`has-[[readonly]]\`, an **attribute**
    selector — Angular's \`[readonly]\` binding sets the \`readOnly\` DOM *property* and reflects nothing into the
    markup, so the field behaves as read-only while still looking editable:

    \`\`\`html title="fix" partial
    <textarea textarea-control [attr.readonly]="editing() ? null : ''"></textarea>
    \`\`\`

    The same applies to \`[attr.disabled]\` if toggled dynamically outside a form control.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Input" href="/galactik/form/input">
    The single-line sibling — same state model, scheme palette and counter.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`TextareaGroup` is the multi-line sibling of `InputGroup` — same state model, same scheme\npalette, same counter typography — plus a `resize` strategy for how its height behaves."},{heading:`how-it-works`,content:'`resize="auto"` is a progressive enhancement: the CSS `field-sizing: content` property ships in Chrome/Edge\n123+ and Safari 17.4+, but not in Firefox, so the drag handle is only removed inside an `@supports` guard —\napplying it unconditionally would leave Firefox with a box that neither grows nor can be dragged.'},{heading:`auto-sizing-bounded-by-minrowsmaxrows`,content:"`rows` has no effect once `field-sizing: content` applies, so `minRows`/`maxRows` exist precisely to bound an\nauto-sizing field — the sizing API that survives where `rows` no longer does."},{heading:`options`,content:`<TypeTable
  type="{
  size: { type: '&#x22;lg&#x22; | &#x22;md&#x22; | &#x22;sm&#x22;', default: '&#x22;md&#x22;', description: &#x22;Padding, radius and type scale — never a fixed height.&#x22; },
  scheme: { type: '&#x22;default&#x22; | &#x22;success&#x22; | &#x22;error&#x22;', default: '&#x22;default&#x22;', description: &#x22;Tints border, focus ring and text.&#x22; },
  resize: {
    type: '&#x22;vertical&#x22; | &#x22;none&#x22; | &#x22;auto&#x22;',
    default: '&#x22;vertical&#x22;',
    description: &#x22;vertical: native drag handle. none: locked to rows. auto: grows with content (field-sizing).&#x22;,
  },
  minRows: { type: &#x22;number | undefined&#x22;, description: &#x22;Height floor in lines of text. Applied as min-height.&#x22; },
  maxRows: { type: &#x22;number | undefined&#x22;, description: &#x22;Height ceiling in lines of text; the control scrolls past it. Applied as max-height.&#x22; },
  filled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Tinted background, no border.&#x22; },
}"
/>`},{heading:`pitfalls`,content:"Expected: per the `field-sizing` spec, `rows`/`cols` have no effect once `field-sizing: content` applies. Use\n`minRows`/`maxRows` to bound the height instead — they compile to `min-height`/`max-height`, the only sizing\n`field-sizing` honours. Keep writing `rows` anyway: it is what the unsupported-engine (Firefox) fallback uses."},{heading:`pitfalls`,content:"A `height` utility on the control cancels `field-sizing` outright. Bound the height with `minRows`/`maxRows` on\nthe wrapper instead of a fixed `h-*` class on the control in `auto` mode."},{heading:`pitfalls`,content:"Bind `[attr.readonly]`, never `[readonly]`. The read-only look keys off `has-[[readonly]]`, an **attribute**\nselector — Angular's `[readonly]` binding sets the `readOnly` DOM *property* and reflects nothing into the\nmarkup, so the field behaves as read-only while still looking editable:"},{heading:`pitfalls`,content:"The same applies to `[attr.disabled]` if toggled dynamically outside a form control."},{heading:`whats-next`,content:`The single-line sibling — same state model, scheme palette and counter.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`auto-sizing-bounded-by-minrowsmaxrows`,content:`Auto-sizing bounded by minRows/maxRows`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#auto-sizing-bounded-by-minrowsmaxrows`,title:(0,n.jsx)(n.Fragment,{children:`Auto-sizing bounded by minRows/maxRows`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`TextareaGroup`}),` is the multi-line sibling of `,(0,n.jsx)(t.a,{href:`/galactik/form/input`,children:(0,n.jsx)(t.code,{children:`InputGroup`})}),` — same state model, same scheme
palette, same counter typography — plus a `,(0,n.jsx)(t.code,{children:`resize`}),` strategy for how its height behaves.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`textarea-basic`,title:`A plain multi-line field`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`comment-field.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { FormsModule } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/forms"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { TextareaComponent, TextareaControlDirective } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"comment-field"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [FormsModule, TextareaComponent, TextareaControlDirective],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <textarea-group>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <textarea textarea-control rows="4" placeholder="Your message…" [(ngModel)]="comment"></textarea>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </textarea-group>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` CommentFieldComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` comment`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`""`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 936.3364166666665 691.103" width="936.3364166666665" height="691.103" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="Resize" data-to="Rows" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="vertical" points="298.3665,86.3615 298.3665,461.303 161.24350000000004,461.303 161.24349999999998,570.203" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Resize" data-to="Locked" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="none" points="324.48699999999997,112.482 324.48699999999997,473.303" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Resize" data-to="Supports" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="auto" points="350.60749999999996,86.3615 350.60749999999996,124.482 662.3129166666666,124.482 662.3129166666665,204.782" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Supports" data-to="Content" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="supported" points="622.79275,402.3828333333334 622.79275,477.90299999999996 508.4074166666666,477.90299999999996 508.4074166666667,570.203" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Supports" data-to="Fallback" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="not supported (Firefox)" points="701.8330833333332,402.3828333333333 701.8330833333332,501.90299999999996 816.2184166666666,501.90299999999996 816.2184166666666,570.203" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Content" data-to="Bounds" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="508.4074166666667,607.103 508.4074166666667,625.103 413.83349999999996,625.103 413.83349999999996,643.103" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Fallback" data-to="Bounds" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="816.2184166666666,607.103 816.2184166666666,625.103 413.83349999999996,625.103 413.83349999999996,643.103" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Rows" data-to="Bounds" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="161.24349999999998,607.103 161.24349999999998,625.103 413.83349999999996,625.103 413.83349999999996,643.103" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Locked" data-to="Bounds" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="324.48699999999997,510.203 324.48699999999997,625.103 413.83349999999996,625.103 413.83349999999996,643.103" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Resize" data-to="Rows" data-label="vertical">
  <rect x="134.24350000000004" y="484.90299999999996" width="53.29" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="160.88850000000005" y="500.05299999999994" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">vertical</text>
</g>
<g class="edge-label" data-from="Resize" data-to="Locked" data-label="none">
  <rect x="303.48699999999997" y="400.003" width="41.41" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="324.19199999999995" y="415.15299999999996" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">none</text>
</g>
<g class="edge-label" data-from="Resize" data-to="Supports" data-label="auto">
  <rect x="643.3129166666666" y="131.482" width="37.846000000000004" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="662.2359166666666" y="146.632" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">auto</text>
</g>
<g class="edge-label" data-from="Supports" data-to="Content" data-label="supported">
  <rect x="474.90741666666656" y="484.90299999999996" width="66.358" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="508.0864166666666" y="500.05299999999994" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">supported</text>
</g>
<g class="edge-label" data-from="Supports" data-to="Fallback" data-label="not supported (Firefox)">
  <rect x="753.7184166666666" y="508.903" width="124.57000000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="816.0034166666666" y="524.053" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">not supported (Firefox)</text>
</g>
<g class="node" data-id="Resize" data-label="resize" data-shape="diamond">
  <polygon points="324.48699999999997,8 376.72799999999995,60.241 324.48699999999997,112.482 272.246,60.241" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="324.48699999999997" y="60.241" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">resize</text>
</g>
<g class="node" data-id="Rows" data-label="height seeded by rows, user drags the handle" data-shape="rectangle">
  <rect x="8" y="570.203" width="306.48699999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="161.24349999999998" y="588.653" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">height seeded by rows, user drags the handle</text>
</g>
<g class="node" data-id="Locked" data-label="height locked to rows" data-shape="rectangle">
  <rect x="242.3795" y="473.303" width="164.21499999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="324.48699999999997" y="491.753" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">height locked to rows</text>
</g>
<g class="node" data-id="Supports" data-label="supports field-sizing content?" data-shape="diamond">
  <polygon points="662.3129166666665,204.78199999999998 780.8734166666665,323.3425 662.3129166666665,441.90299999999996 543.7524166666666,323.3425" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="662.3129166666665" y="323.3425" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">supports field-sizing content?</text>
</g>
<g class="node" data-id="Content" data-label="field-sizing: content, handle removed, rows ignored" data-shape="rectangle">
  <rect x="340.7144166666667" y="570.203" width="335.3859999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="508.4074166666667" y="588.653" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">field-sizing: content, handle removed, rows ignored</text>
</g>
<g class="node" data-id="Fallback" data-label="falls back to rows + drag handle" data-shape="rectangle">
  <rect x="704.1004166666667" y="570.203" width="224.236" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="816.2184166666666" y="588.653" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">falls back to rows + drag handle</text>
</g>
<g class="node" data-id="Bounds" data-label="min-height / max-height from minRows / maxRows" data-shape="rectangle">
  <rect x="255.03249999999997" y="643.103" width="317.602" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="413.83349999999996" y="661.553" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">min-height / max-height from minRows / maxRows</text>
</g>
</svg>`,chart:`flowchart TD
    Resize{"resize"} -- vertical --> Rows["height seeded by rows, user drags the handle"]
    Resize -- none --> Locked["height locked to rows"]
    Resize -- auto --> Supports{"supports field-sizing content?"}
    Supports -- supported --> Content["field-sizing: content, handle removed, rows ignored"]
    Supports -- "not supported (Firefox)" --> Fallback["falls back to rows + drag handle"]
    Content --> Bounds["min-height / max-height from minRows / maxRows"]
    Fallback --> Bounds
    Rows --> Bounds
    Locked --> Bounds`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`resize="auto"`}),` is a progressive enhancement: the CSS `,(0,n.jsx)(t.code,{children:`field-sizing: content`}),` property ships in Chrome/Edge
123+ and Safari 17.4+, but not in Firefox, so the drag handle is only removed inside an `,(0,n.jsx)(t.code,{children:`@supports`}),` guard —
applying it unconditionally would leave Firefox with a box that neither grows nor can be dragged.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`auto-sizing-bounded-by-minrowsmaxrows`,children:`Auto-sizing bounded by minRows/maxRows`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`rows`}),` has no effect once `,(0,n.jsx)(t.code,{children:`field-sizing: content`}),` applies, so `,(0,n.jsx)(t.code,{children:`minRows`}),`/`,(0,n.jsx)(t.code,{children:`maxRows`}),` exist precisely to bound an
auto-sizing field — the sizing API that survives where `,(0,n.jsx)(t.code,{children:`rows`}),` no longer does.`]}),`
`,(0,n.jsx)(s,{id:`textarea-autosize`,title:`One line by default, three at most, then scrolls`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`auto-sizing.html`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`textarea-group`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` resize`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"auto"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` [maxRows]`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"3"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`textarea`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` textarea-control`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` rows`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"1"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` placeholder`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Your message…"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`></`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`textarea`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`textarea-group`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{size:{type:`"lg" | "md" | "sm"`,default:`"md"`,description:`Padding, radius and type scale — never a fixed height.`},scheme:{type:`"default" | "success" | "error"`,default:`"default"`,description:`Tints border, focus ring and text.`},resize:{type:`"vertical" | "none" | "auto"`,default:`"vertical"`,description:`vertical: native drag handle. none: locked to rows. auto: grows with content (field-sizing).`},minRows:{type:`number | undefined`,description:`Height floor in lines of text. Applied as min-height.`},maxRows:{type:`number | undefined`,description:`Height ceiling in lines of text; the control scrolls past it. Applied as max-height.`},filled:{type:`boolean`,default:`false`,description:`Tinted background, no border.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`An auto-sizing field always starts at one line, ignoring rows`,children:(0,n.jsxs)(t.p,{children:[`Expected: per the `,(0,n.jsx)(t.code,{children:`field-sizing`}),` spec, `,(0,n.jsx)(t.code,{children:`rows`}),`/`,(0,n.jsx)(t.code,{children:`cols`}),` have no effect once `,(0,n.jsx)(t.code,{children:`field-sizing: content`}),` applies. Use
`,(0,n.jsx)(t.code,{children:`minRows`}),`/`,(0,n.jsx)(t.code,{children:`maxRows`}),` to bound the height instead — they compile to `,(0,n.jsx)(t.code,{children:`min-height`}),`/`,(0,n.jsx)(t.code,{children:`max-height`}),`, the only sizing
`,(0,n.jsx)(t.code,{children:`field-sizing`}),` honours. Keep writing `,(0,n.jsx)(t.code,{children:`rows`}),` anyway: it is what the unsupported-engine (Firefox) fallback uses.`]})}),(0,n.jsx)(r,{title:`A fixed height class on the control breaks auto-sizing`,children:(0,n.jsxs)(t.p,{children:[`A `,(0,n.jsx)(t.code,{children:`height`}),` utility on the control cancels `,(0,n.jsx)(t.code,{children:`field-sizing`}),` outright. Bound the height with `,(0,n.jsx)(t.code,{children:`minRows`}),`/`,(0,n.jsx)(t.code,{children:`maxRows`}),` on
the wrapper instead of a fixed `,(0,n.jsx)(t.code,{children:`h-*`}),` class on the control in `,(0,n.jsx)(t.code,{children:`auto`}),` mode.`]})}),(0,n.jsxs)(r,{title:`Toggling read-only dynamically leaves the field looking editable`,children:[(0,n.jsxs)(t.p,{children:[`Bind `,(0,n.jsx)(t.code,{children:`[attr.readonly]`}),`, never `,(0,n.jsx)(t.code,{children:`[readonly]`}),`. The read-only look keys off `,(0,n.jsx)(t.code,{children:`has-[[readonly]]`}),`, an `,(0,n.jsx)(t.strong,{children:`attribute`}),`
selector — Angular's `,(0,n.jsx)(t.code,{children:`[readonly]`}),` binding sets the `,(0,n.jsx)(t.code,{children:`readOnly`}),` DOM `,(0,n.jsx)(t.em,{children:`property`}),` and reflects nothing into the
markup, so the field behaves as read-only while still looking editable:`]}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`fix`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`textarea`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` textarea-control`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` [attr.readonly]`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"editing() ? null : ''"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`></`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`textarea`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})})})}),(0,n.jsxs)(t.p,{children:[`The same applies to `,(0,n.jsx)(t.code,{children:`[attr.disabled]`}),` if toggled dynamically outside a form control.`]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(a,{title:`Input`,href:`/galactik/form/input`,children:(0,n.jsx)(t.p,{children:`The single-line sibling — same state model, scheme palette and counter.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};