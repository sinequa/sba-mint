import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`List`,description:`An accessible list of selectable rows built on @angular/aria/listbox, with composable slots for content lists, action menus and navigation lists.`,icon:`List`},i=`

\`List\` is a container of selectable rows built on \`@angular/aria/listbox\` (\`role="listbox"\`/\`role="option"\`).
\`ListItem\` is a row, and a set of slot components/directives (\`ListItemText\`, \`ListItemLeft\`, \`ListItemIcon\`,
\`ListItemAvatar\`, \`ListItemAction\`, \`ListItemChevron\`, \`ListItemExpander\`) compose the row content for content
lists, action menus, navigation lists and tree-style rows. A row can also carry one **action** (typically
a delete) that a keyboard user reaches with a key rather than with Tab — see
[Row action and its key](#row-action-and-its-key).

## Minimal example [#minimal-example]

<CodeSample id="list-basic" title="A single-selection list">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, signal } from "@angular/core";
    import {
      ListComponent,
      ListItemComponent,
      ListItemLeftDirective,
      ListItemIconDirective,
      ListItemTextComponent,
      FileIcon,
      ImageIcon,
      UserIcon,
    } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [ListComponent, ListItemComponent, ListItemLeftDirective, ListItemIconDirective, ListItemTextComponent, FileIcon, ImageIcon, UserIcon],
      template: \`
        <List class="gap-(--spacing-3xs)" [(value)]="picked">
          <ListItem value="doc">
            <ListItemLeft><ListItemIcon><file-icon /></ListItemIcon><ListItemText>Documents</ListItemText></ListItemLeft>
          </ListItem>
          <ListItem value="img">
            <ListItemLeft><ListItemIcon><image-icon /></ListItemIcon><ListItemText>Images</ListItemText></ListItemLeft>
          </ListItem>
          <ListItem value="ppl">
            <ListItemLeft><ListItemIcon><user-icon /></ListItemIcon><ListItemText>People</ListItemText></ListItemLeft>
          </ListItem>
        </List>
      \`,
    })
    export class SampleComponent {
      // \`value\` is always a V[] model, even for single selection.
      picked = signal<string[]>(["doc"]);
    }
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

\`List\` composes \`@angular/aria/listbox\`'s \`Listbox\` as a **host directive** on its own host element (not a
wrapper), and \`ListItem\` composes \`Option\` the same way — required so a projected \`ListItem\` resolves its
ancestor \`Listbox\` through the element-injector hierarchy, which an \`ng-content\` wrapper would break. Every
selection, keyboard-navigation and ARIA-reflection concern (\`aria-selected\`, \`aria-disabled\`, roving tabindex,
typeahead) comes from \`@angular/aria\`, not from galactik.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 633.1491666666666 696.9&#x22; width=&#x22;633.1491666666666&#x22; height=&#x22;696.9&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Item&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;variant()/size() defaults via LIST_REF&#x22; points=&#x22;212.91066666666666,226.2 212.91066666666666,262.2 101,262.2 101,330.5 211.68766666666664,330.5 211.68766666666664,342.5&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Item&#x22; data-to=&#x22;Left&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;211.68766666666664,379.4 211.68766666666664,415.4 162.04899999999998,415.4 162.04899999999998,427.4&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Left&#x22; data-to=&#x22;Text&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;162.04899999999998,464.29999999999995 162.04899999999998,504&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Item&#x22; data-to=&#x22;Action&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;284.4191666666666,379.4 284.4191666666666,483.70000000000005 334.277,483.70000000000005 334.277,504&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;User&#x22; data-to=&#x22;List&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;click / arrow keys / typeahead&#x22; points=&#x22;450.97458333333327,97 450.97458333333327,109 282.67816666666664,109 282.67816666666664,189.3&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;User&#x22; data-to=&#x22;Item&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;the action's key (Delete by default)&#x22; points=&#x22;480.6412499999999,97 480.6412499999999,217.89999999999998 533.2131666666667,217.89999999999998 533.2131666666667,330.5 357.1506666666666,330.5 357.1506666666666,342.5&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Item&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;aria-selected reflected on Option&#x22; points=&#x22;282.67816666666664,226.2 282.67816666666664,262.2 285.97399999999993,262.2 285.97399999999993,330.5 284.4191666666666,330.5 284.4191666666666,342.5&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Consumer&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;[(value)] selection model&#x22; points=&#x22;352.4456666666666,226.2 352.4456666666666,262.2 504.3209166666666,262.2 504.3209166666666,636.9 403.21391666666665,636.9 403.21391666666665,648.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Item&#x22; data-to=&#x22;Action&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;trigger()&#x22; points=&#x22;357.1506666666666,379.4 357.1506666666666,415.40000000000003 375.4303333333333,415.40000000000003 375.4303333333333,504&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Action&#x22; data-to=&#x22;Consumer&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;(click), stopPropagation()&#x22; points=&#x22;354.85366666666664,540.9 354.8536666666666,636.9 358.3555833333333,636.9 358.3555833333333,648.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Item&#x22; data-label=&#x22;variant()/size() defaults via LIST_REF&#x22;>
  <rect x=&#x22;4&#x22; y=&#x22;269.2&#x22; width=&#x22;193.47399999999996&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;100.73699999999998&#x22; y=&#x22;284.34999999999997&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>variant()/size() defaults via LIST_REF</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;User&#x22; data-to=&#x22;List&#x22; data-label=&#x22;click / arrow keys / typeahead&#x22;>
  <rect x=&#x22;203.67816666666664&#x22; y=&#x22;116&#x22; width=&#x22;157.24&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;282.29816666666665&#x22; y=&#x22;131.15&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>click / arrow keys / typeahead</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;User&#x22; data-to=&#x22;Item&#x22; data-label=&#x22;the action's key (Delete by default)&#x22;>
  <rect x=&#x22;446.2131666666666&#x22; y=&#x22;224.89999999999998&#x22; width=&#x22;173.87199999999999&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;533.1491666666666&#x22; y=&#x22;240.04999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>the action&#39;s key (Delete by default)</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Item&#x22; data-label=&#x22;aria-selected reflected on Option&#x22;>
  <rect x=&#x22;201.47399999999993&#x22; y=&#x22;269.2&#x22; width=&#x22;168.52600000000004&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;285.73699999999997&#x22; y=&#x22;284.34999999999997&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>aria-selected reflected on Option</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Consumer&#x22; data-label=&#x22;[(value)] selection model&#x22;>
  <rect x=&#x22;439.3209166666666&#x22; y=&#x22;575.6&#x22; width=&#x22;129.322&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;503.9819166666666&#x22; y=&#x22;590.75&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>[(value)] selection model</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Item&#x22; data-to=&#x22;Action&#x22; data-label=&#x22;trigger()&#x22;>
  <rect x=&#x22;347.43033333333335&#x22; y=&#x22;422.40000000000003&#x22; width=&#x22;55.666&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;375.2633333333333&#x22; y=&#x22;437.55&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>trigger()</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Action&#x22; data-to=&#x22;Consumer&#x22; data-label=&#x22;(click), stopPropagation()&#x22;>
  <rect x=&#x22;287.3536666666666&#x22; y=&#x22;575.6&#x22; width=&#x22;134.668&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;354.6876666666666&#x22; y=&#x22;590.75&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>(click), stopPropagation()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;List&#x22; data-label=&#x22;List (host-directive: Listbox, role=listbox)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;143.14316666666667&#x22; y=&#x22;189.3&#x22; width=&#x22;279.06999999999994&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;282.67816666666664&#x22; y=&#x22;207.75&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>List (host-directive: Listbox, role=listbox)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Item&#x22; data-label=&#x22;ListItem (host-directive: Option, role=option)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;138.95616666666666&#x22; y=&#x22;342.5&#x22; width=&#x22;290.92599999999993&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;284.4191666666666&#x22; y=&#x22;360.95&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>ListItem (host-directive: Option, role=option)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Left&#x22; data-label=&#x22;ListItemLeft&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;107.72899999999997&#x22; y=&#x22;427.4&#x22; width=&#x22;108.64&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;162.04899999999998&#x22; y=&#x22;445.84999999999997&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>ListItemLeft</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Text&#x22; data-label=&#x22;ListItemText (label + subtext)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;59.19349999999997&#x22; y=&#x22;504&#x22; width=&#x22;205.71099999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;162.04899999999998&#x22; y=&#x22;522.45&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>ListItemText (label + subtext)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Action&#x22; data-label=&#x22;ListItemAction&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;293.1236666666666&#x22; y=&#x22;504&#x22; width=&#x22;123.46&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;354.85366666666664&#x22; y=&#x22;522.45&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>ListItemAction</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;User&#x22; data-label=&#x22;User&#x22; data-shape=&#x22;circle&#x22;>
  <circle cx=&#x22;465.8079166666666&#x22; cy=&#x22;52.5&#x22; r=&#x22;44.5&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;465.8079166666666&#x22; y=&#x22;52.5&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>User</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Consumer&#x22; data-label=&#x22;Host component&#x22; data-shape=&#x22;subroutine&#x22;>
  <rect x=&#x22;313.49724999999995&#x22; y=&#x22;648.9&#x22; width=&#x22;134.57500000000002&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;321.49724999999995&#x22; y1=&#x22;648.9&#x22; x2=&#x22;321.49724999999995&#x22; y2=&#x22;685.8&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;440.07224999999994&#x22; y1=&#x22;648.9&#x22; x2=&#x22;440.07224999999994&#x22; y2=&#x22;685.8&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;380.78475&#x22; y=&#x22;667.35&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Host component</text>
</g>
</svg>"
  chart="flowchart TD
    List[&#x22;List (host-directive: Listbox, role=listbox)&#x22;]
    Item[&#x22;ListItem (host-directive: Option, role=option)&#x22;]
    Left[&#x22;ListItemLeft&#x22;]
    Text[&#x22;ListItemText (label + subtext)&#x22;]
    Action[&#x22;ListItemAction&#x22;]

    List -->|&#x22;variant()/size() defaults via LIST_REF&#x22;| Item
    Item --> Left
    Left --> Text
    Item --> Action

    User((&#x22;User&#x22;)) -- &#x22;click / arrow keys / typeahead&#x22; --> List
    User -- &#x22;the action's key (Delete by default)&#x22; --> Item
    List -- &#x22;aria-selected reflected on Option&#x22; --> Item
    List -- &#x22;[(value)] selection model&#x22; --> Consumer[[&#x22;Host component&#x22;]]
    Item -- &#x22;trigger()&#x22; --> Action
    Action -- &#x22;(click), stopPropagation()&#x22; --> Consumer"
/>

By default, \`selectionMode="follow"\` means moving keyboard focus (arrow keys) immediately changes the
selection — the listbox default. Set \`selectionMode="explicit"\` (paired with \`multi\`, typically) whenever a
row also carries its own interactive affordance like \`ListItemAction\`, since "select on focus" would otherwise
fight with reaching that action.

### Row action and its key [#row-action-and-its-key]

A \`ListItemAction\` is **not focusable**: its host \`ListItem\` is a listbox \`option\`, and ARIA forbids an option from
containing an interactive control. A mouse user clicks the icon, which appears on hover. A keyboard user presses
the action's key while the row has focus, and \`ListItem\` calls the action's \`trigger()\` — your \`(click)\` handler
fires exactly as it would for a click.

That key is declared on the action (\`keys\`, \`Delete\` by default) and made discoverable in three ways, because no
single one reaches everybody:

* **\`aria-keyshortcuts\`** on the row, set from \`keys\`;
* **a sentence** (\`description\`), rendered visually hidden and linked to the row by \`aria-describedby\`, so a
  screen reader reads it when the row takes focus. \`aria-keyshortcuts\` alone is not reliably read: it depends on
  the reader and its settings, and is then the raw key name, in English;
* **a second line in the row** (only when \`description\` is set), shown only while the row has *keyboard* focus (\`:focus-visible\`): the same
  sentence with the key set apart as a keycap. It is hidden otherwise — the mouse has the click, and showing it
  on hover would move the rows under the pointer. The row grows by that one line, and its trailing tag and action
  stay vertically centred on it. The rows below move down by that height while the row is focused, and back up
  when the focus leaves: reserving the space, overlaying the line and animating the height were tried and look
  worse, so the shift is accepted.

Both visible and hidden copies are \`aria-hidden\` or kept out of the option's name, so nothing is announced twice.
A disabled action promises nothing: no key, no sentence, no line.

## Recipes [#recipes]

### Multi-selection with a per-row action [#multi-selection-with-a-per-row-action]

<CodeSample id="list-multi-action" title="Explicit selection, with a trailing remove action">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, signal } from "@angular/core";
    import {
      ListComponent,
      ListItemComponent,
      ListItemLeftDirective,
      ListItemAvatarDirective,
      ListItemTextComponent,
      ListItemActionComponent,
      XMarkIcon,
    } from "@sinequa/galactik";

    interface User {
      id: string;
      name: string;
      email: string;
      initials: string;
    }

    @Component({
      selector: "sample-component",
      imports: [ListComponent, ListItemComponent, ListItemLeftDirective, ListItemAvatarDirective, ListItemTextComponent, ListItemActionComponent, XMarkIcon],
      template: \`
        <List class="gap-(--spacing-3xs)" multi size="medium" selectionMode="explicit" [(value)]="picked">
          @for (u of users(); track u.id) {
            <ListItem [value]="u.id">
              <ListItemLeft>
                <ListItemAvatar>{{ u.initials }}</ListItemAvatar>
                <ListItemText [subtext]="u.email">{{ u.name }}</ListItemText>
              </ListItemLeft>
              <ListItemAction ariaLabel="Remove" (click)="remove(u.id, $event)"><x-mark-icon /></ListItemAction>
            </ListItem>
          }
        </List>
      \`,
    })
    export class SampleComponent {
      users = signal<User[]>([
        { id: "ada", name: "Ada Lovelace", email: "ada@example.com", initials: "AL" },
        { id: "alan", name: "Alan Turing", email: "alan@example.com", initials: "AT" },
      ]);
      picked = signal<string[]>(["alan"]);

      remove(id: string, event: Event): void {
        event.stopPropagation(); // do not toggle the row's selection while removing it
        this.users.update((list) => list.filter((u) => u.id !== id));
        this.picked.update((p) => p.filter((v) => v !== id));
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

### Name the key of a row action [#name-the-key-of-a-row-action]

Galactik has no translation layer: the sentence and the key's name are yours to provide. \`description\` must
contain \`shortcut\` as is for the key to be set apart as a keycap inside it. A key that only exists on some
keyboards is the caller's to add — a MacBook has no dedicated \`Delete\` (it is \`fn+⌫\`, and \`⌫\` alone emits
\`Backspace\`), so declare both there. \`isApplePlatform()\` is exported for that.

<CodeSample id="list-action-key" title="A delete action with a translated, announced key">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, signal } from "@angular/core";
    import { isApplePlatform, ListComponent, ListItemComponent, ListItemTextComponent, ListItemActionComponent, XMarkIcon } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [ListComponent, ListItemComponent, ListItemTextComponent, ListItemActionComponent, XMarkIcon],
      template: \`
        <List aria-label="Recent searches" size="medium" selectionMode="explicit">
          @for (search of searches(); track search) {
            <ListItem [value]="search">
              <ListItemText>{{ search }}</ListItemText>
              <ListItemAction
                ariaLabel="Remove"
                [keys]="deleteKeys"
                shortcut="Del"
                description="Press Del to delete"
                (click)="remove(search, $event)">
                <x-mark-icon />
              </ListItemAction>
            </ListItem>
          }
        </List>
      \`,
    })
    export class SampleComponent {
      searches = signal(["annual report", "contract template", "onboarding"]);

      // \`Delete\` everywhere, plus \`Backspace\` on a Mac, whose keyboard has no dedicated \`Delete\`.
      protected readonly deleteKeys = isApplePlatform() ? ["Delete", "Backspace"] : ["Delete"];

      remove(search: string, event: Event): void {
        event.stopPropagation(); // do not toggle the row's selection while removing it
        this.searches.update((list) => list.filter((s) => s !== search));
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

The action does not have to be a delete: \`keys\` takes any \`KeyboardEvent.key\` values (\`["Enter"]\`, \`["F2"]\`…),
and the first one names the action in \`aria-keyshortcuts\`. There is still **one action per row**: \`ListItem\`
triggers the first \`ListItemAction\` it projects.

### Another icon, another key [#another-icon-another-key]

The icon is projected content and the key is \`keys\`, so an action is not a delete unless you make it one. Here
a rename: a pencil, answering to \`F2\` (the key file managers use). What the action *does* is whatever your
\`(click)\` handler does — the key only calls it.

<CodeSample id="list-action-rename" title="A rename action on F2, with its own icon and sentence">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, signal } from "@angular/core";
    import { EditIcon, ListComponent, ListItemActionComponent, ListItemComponent, ListItemTextComponent } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [ListComponent, ListItemComponent, ListItemTextComponent, ListItemActionComponent, EditIcon],
      template: \`
        <List aria-label="Documents" size="medium" selectionMode="explicit">
          @for (name of names(); track name) {
            <ListItem [value]="name">
              <ListItemText>{{ name }}</ListItemText>
              <ListItemAction
                ariaLabel="Rename"
                [keys]="['F2']"
                shortcut="F2"
                description="Press F2 to rename"
                (click)="rename(name, $event)">
                <edit-icon />
              </ListItemAction>
            </ListItem>
          }
        </List>
      \`,
    })
    export class SampleComponent {
      names = signal(["Annual report", "Contract template"]);

      rename(name: string, event: Event): void {
        event.stopPropagation(); // do not toggle the row's selection
        const next = window.prompt("New name", name);
        if (next) this.names.update((list) => list.map((n) => (n === name ? next : n)));
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

The hover colour is part of the row, not of the action: every \`ListItemAction\` turns to the error colour on keyboard
focus and when hovered, since the delete is its main use. There is no \`class\` input to change that, and an icon
is the only thing you control. If an action needs its own look, or several actions side by side, it is not a
\`ListItemAction\` — see [Limits](#limits).

### Show a hint while the keyboard is in the list [#show-a-hint-while-the-keyboard-is-in-the-list]

A list is a single tab stop and the arrow keys do the rest, which nothing tells a keyboard user.
\`List.keyboardFocused\` is true while the keyboard focus — \`:focus-visible\`, so not a mouse click — is inside the
list, which is exactly when a hint is useful. Read it through the \`list\` template reference.

<CodeSample id="list-keyboard-hint" title="A navigation hint shown only to the keyboard">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { KbdComponent, ListComponent, ListItemComponent, ListItemTextComponent } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [ListComponent, ListItemComponent, ListItemTextComponent, KbdComponent],
      template: \`
        <List #list="list" aria-label="Documents" size="medium">
          <ListItem value="a"><ListItemText>Annual report</ListItemText></ListItem>
          <ListItem value="b"><ListItemText>Contract template</ListItemText></ListItem>
        </List>
        <!-- aria-hidden: a listbox already announces its arrow-key navigation to a screen reader -->
        @if (list.keyboardFocused()) {
          <p aria-hidden="true"><kbd>↑</kbd> <kbd>↓</kbd> to navigate</p>
        }
      \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

### Tree rows [#tree-rows]

\`depth\` indents a row by 20px per level, and \`ListItemExpander\` renders the rotating expand/collapse chevron.
In today's listbox-backed \`List\`, tree behavior is **style only** — expansion state and which children render
is entirely up to the consumer; there is no \`role="tree"\` keyboard semantics yet (a future
\`@angular/aria/tree\`-backed variant will add it).

<CodeSample id="list-tree" title="A collapsible folder row">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, signal } from "@angular/core";
    import {
      ListComponent,
      ListItemComponent,
      ListItemLeftDirective,
      ListItemIconDirective,
      ListItemTextComponent,
      ListItemExpanderComponent,
      FolderIcon,
      FileIcon,
    } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [ListComponent, ListItemComponent, ListItemLeftDirective, ListItemIconDirective, ListItemTextComponent, ListItemExpanderComponent, FolderIcon, FileIcon],
      template: \`
        <List [(value)]="picked">
          <ListItem value="src">
            <ListItemExpander [expanded]="open()" ariaLabel="Toggle" (click)="toggle($event)" />
            <ListItemLeft><ListItemIcon><folder-icon /></ListItemIcon><ListItemText>src</ListItemText></ListItemLeft>
          </ListItem>
          @if (open()) {
            <ListItem value="main" [depth]="1">
              <ListItemLeft><ListItemIcon><file-icon /></ListItemIcon><ListItemText>main.ts</ListItemText></ListItemLeft>
            </ListItem>
          }
        </List>
      \`,
    })
    export class SampleComponent {
      picked = signal<string[]>([]);
      open = signal(true);

      toggle(event: Event): void {
        event.stopPropagation(); // do not select the row while expanding/collapsing it
        this.open.update((v) => !v);
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{
  variant: { type: '&#x22;list-content&#x22; | &#x22;list-navigation&#x22; | &#x22;list-menu&#x22;', default: '&#x22;list-content&#x22;', description: &#x22;Set on List, propagated to every child ListItem (an item may override it locally).&#x22; },
  size: { type: '&#x22;small&#x22; | &#x22;medium&#x22;', default: '&#x22;small&#x22;', description: &#x22;Set on List, propagated to every child ListItem.&#x22; },
  value: { type: &#x22;V[]&#x22;, default: &#x22;[]&#x22;, description: &#x22;Selection model, bind with [(value)]. Always an array, even for single selection.&#x22; },
  multi: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Enables multiple selection.&#x22; },
  selectionMode: { type: '&#x22;follow&#x22; | &#x22;explicit&#x22;', default: '&#x22;follow&#x22;', description: &#x22;follow: selection tracks keyboard focus. explicit: select only via click/Space.&#x22; },
  focusMode: { type: '&#x22;roving&#x22; | &#x22;activedescendant&#x22;', default: '&#x22;roving&#x22;', description: 'activedescendant keeps DOM focus on a host input (used by Autocomplete); the &#x22;focused&#x22; row is then exposed via data-active, not native :focus.' },
  keyboardFocused: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;Read-only, via the list template reference. True while the keyboard focus (:focus-visible) is inside the list, false for a mouse click and once the focus has left.&#x22; },
}"
/>

\`ListItemAction\`:

<TypeTable
  type="{
  ariaLabel: { type: &#x22;string&#x22;, description: &#x22;The action's label, shown in the hover tooltip (not as aria-label): the icon is hidden from assistive technology, which reaches the action by its key.&#x22; },
  disabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;The key no longer triggers it, and nothing announces it any more: no aria-keyshortcuts, no linked sentence, no line.&#x22; },
  keys: { type: &#x22;readonly string[]&#x22;, default: '[&#x22;Delete&#x22;]', description: &#x22;The KeyboardEvent.key values that trigger the action. The first one names it in aria-keyshortcuts and, without shortcut, in the hint.&#x22; },
  shortcut: { type: &#x22;string&#x22;, description: 'The key\\'s name, in the user\\'s language, set apart as a keycap inside description. Defaults to the first key\\'s short name (&#x22;Del&#x22; for Delete).' },
  description: { type: &#x22;string&#x22;, description: 'The sentence (&#x22;Press Del to delete&#x22;), linked to the row by aria-describedby and written in the row on keyboard focus. Must contain shortcut as is for it to be set apart. Without it, only aria-keyshortcuts and the bare key are given.' },
}"
/>

\`trigger()\` is also public: it does what a click on the icon does, unless the action is disabled. \`ListItem\` calls it
on the key.

\`disabled\`, \`readonly\`, \`softDisabled\`, \`wrap\`, \`orientation\`, \`typeaheadDelay\` are forwarded from
\`@angular/aria/listbox\`'s \`Listbox\` and default to whatever that package ships. \`ListItem\` additionally takes
\`depth\` (tree indentation, 20px/level) and forwards \`value\` (required), \`disabled\`, \`label\` from \`Option\`.

## Limits [#limits]

**One action per row.** \`ListItem\` looks for a single \`ListItemAction\` (the first it projects) and gives it the key.
That is a property of the component, not an omission of this page.

Projecting a second one does not fail, but only half works:

* the second icon is drawn and reacts to the **mouse** — its \`(click)\` fires;
* it is **unreachable from the keyboard**: the row sets \`aria-keyshortcuts\` and \`aria-describedby\` from the first
  action only, and a key press only ever triggers the first;
* each action still draws its own hint line on keyboard focus, so a focused row would advertise a key that does
  nothing.

Do not use it that way. When a row needs several actions, or an action with its own look, use a component that
can hold several focusable controls: &#x2A;*[\`RowGrid\`](/galactik/display/row-grid)** is a keyboard-navigable ARIA grid whose rows
hold any number of them — \`Tab\` enters the focused row and walks its controls, \`Enter\` activates the row.

**No editable content in a row.** A \`ListItem\` is a listbox \`option\`: ARIA forbids an interactive element inside
it, and the row takes \`Delete\` (and \`Backspace&#x60; on a Mac) for its action whatever has the focus. A row that holds a
text field, a select or any other control is not a list row — use &#x2A;*[\`RowGrid\`](/galactik/display/row-grid)** instead.

The limit is on actions, not on keys: \`keys\` may list several \`KeyboardEvent.key\` values
(\`["Delete", "Backspace"]\`), all of which trigger the same action.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="ListItemAction's icon never receives keyboard focus, and a screen reader does not read it on mouse hover">
    \`ListItemAction\` renders a non-focusable \`<span aria-hidden="true">\`, not a \`<button>\` — its host \`<ListItem>\`
    is already a listbox \`option\`, and ARIA forbids an option from containing an interactive control. The label
    you pass renders in the hover tooltip, not as \`aria-label\`: the children of an \`option\` are presentational, and
    a screen reader's mouse tracking (checked with NVDA) reads nothing under the pointer in an option, whatever
    role or name the icon has. A named \`role="img"\` was tried and changes nothing there.

    The keyboard path is the action's key on the focused row (\`keys\`, \`Delete\` by default): \`<ListItem>\` sets
    \`aria-keyshortcuts\` from it whenever it projects a usable \`ListItemAction\`, and pressing the key calls the
    action's \`trigger()\` on your behalf — your \`(click)\` handler on \`<ListItemAction>\` still fires, unchanged.
    See [Row action and its key](#row-action-and-its-key). \`ListItemExpander\` is the exception in this family: it
    does render a real \`<button>\`, reachable by \`Tab\` in the usual way.
  </Accordion>

  <Accordion title="A second ListItemAction in a row is clickable but not reachable from the keyboard">
    Only the first \`ListItemAction\` of a row is bound to a key: \`aria-keyshortcuts\`, the \`aria-describedby\` sentence and
    the key handling all read that one. A second one still draws and still answers to a click, which hides the
    problem from anyone testing with a mouse. See [Limits](#limits) for what to use instead.
  </Accordion>

  <Accordion title="The key is announced but not set apart in the hint line">
    The visible line splits \`description\` around \`shortcut\` to draw the key as a keycap. If \`description\` does not
    contain \`shortcut\` exactly — a different case, a translated name that differs from the one in the sentence —
    the sentence is written as is, with no keycap. Pass the same word to both.
  </Accordion>

  <Accordion title="Backspace deletes on a Mac but not on Windows">
    That is by design, and it is the caller's choice, not the library's. \`keys\` is \`["Delete"]\` unless you say
    otherwise: Backspace in a list does not express an intent to delete on a keyboard that has a \`Delete\` key. A
    MacBook has none, so pass \`["Delete", "Backspace"]\` when \`isApplePlatform()\` — see
    [Name the key of a row action](#name-the-key-of-a-row-action).
  </Accordion>

  <Accordion title="Rows overlap or misalign in a list with a custom-height template">
    \`List\`'s virtualizer estimates row height at a fixed value and never measures actual rendered height — keep
    rows a uniform height. This does not apply to \`<aggregation-tree>\`-style consumers with their own measured
    virtualizer; a plain \`List\` always assumes uniform rows.
  </Accordion>

  <Accordion title="value is required on every ListItem, and it's always compared as an array">
    Even a single-selection \`List\` compares \`value\` against a \`V[]\` selection model — there is no scalar shortcut.
    Every \`ListItem\` needs its own \`value\`, since it is the row's identity in that array.
  </Accordion>

  <Accordion title="A second ListItemComponent exists in @sinequa/ui, with a much smaller surface">
    \`@sinequa/ui\` (atomic-ui) also exports a \`ListItemComponent\`, but as a thinner styling-only directive
    (variants \`default\`/\`destructive\`/\`primary\`/\`link\`/\`none\`) with no \`List\` container, no slot sub-components,
    and no \`@angular/aria\` backing. Double-check the import path whenever \`ListItem\`/\`ListItemComponent\` is
    ambiguous — for new work, the galactik version documented here is the target.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="RowGrid" href="/galactik/display/row-grid">
    Reach for it instead of List whenever a row needs more than one focusable control.
  </Card>

  <Card title="Tabs" href="/galactik/navigation/tabs">
    Another @angular/aria-backed composite widget, for switching between panels instead of selecting rows.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:'`List` is a container of selectable rows built on `@angular/aria/listbox` (`role="listbox"`/`role="option"`).\n`ListItem` is a row, and a set of slot components/directives (`ListItemText`, `ListItemLeft`, `ListItemIcon`,\n`ListItemAvatar`, `ListItemAction`, `ListItemChevron`, `ListItemExpander`) compose the row content for content\nlists, action menus, navigation lists and tree-style rows. A row can also carry one **action** (typically\na delete) that a keyboard user reaches with a key rather than with Tab — see\nRow action and its key.'},{heading:`how-it-works`,content:"`List` composes `@angular/aria/listbox`'s `Listbox` as a **host directive** on its own host element (not a\nwrapper), and `ListItem` composes `Option` the same way — required so a projected `ListItem` resolves its\nancestor `Listbox` through the element-injector hierarchy, which an `ng-content` wrapper would break. Every\nselection, keyboard-navigation and ARIA-reflection concern (`aria-selected`, `aria-disabled`, roving tabindex,\ntypeahead) comes from `@angular/aria`, not from galactik."},{heading:`how-it-works`,content:'By default, `selectionMode="follow"` means moving keyboard focus (arrow keys) immediately changes the\nselection — the listbox default. Set `selectionMode="explicit"` (paired with `multi`, typically) whenever a\nrow also carries its own interactive affordance like `ListItemAction`, since "select on focus" would otherwise\nfight with reaching that action.'},{heading:`row-action-and-its-key`,content:"A `ListItemAction` is **not focusable**: its host `ListItem` is a listbox `option`, and ARIA forbids an option from\ncontaining an interactive control. A mouse user clicks the icon, which appears on hover. A keyboard user presses\nthe action's key while the row has focus, and `ListItem` calls the action's `trigger()` — your `(click)` handler\nfires exactly as it would for a click."},{heading:`row-action-and-its-key`,content:"That key is declared on the action (`keys`, `Delete` by default) and made discoverable in three ways, because no\nsingle one reaches everybody:"},{heading:`row-action-and-its-key`,content:"**`aria-keyshortcuts`** on the row, set from `keys`;"},{heading:`row-action-and-its-key`,content:"**a sentence** (`description`), rendered visually hidden and linked to the row by `aria-describedby`, so a\nscreen reader reads it when the row takes focus. `aria-keyshortcuts` alone is not reliably read: it depends on\nthe reader and its settings, and is then the raw key name, in English;"},{heading:`row-action-and-its-key`,content:`**a second line in the row** (only when \`description\` is set), shown only while the row has *keyboard* focus (\`:focus-visible\`): the same
sentence with the key set apart as a keycap. It is hidden otherwise — the mouse has the click, and showing it
on hover would move the rows under the pointer. The row grows by that one line, and its trailing tag and action
stay vertically centred on it. The rows below move down by that height while the row is focused, and back up
when the focus leaves: reserving the space, overlaying the line and animating the height were tried and look
worse, so the shift is accepted.`},{heading:`row-action-and-its-key`,content:"Both visible and hidden copies are `aria-hidden` or kept out of the option's name, so nothing is announced twice.\nA disabled action promises nothing: no key, no sentence, no line."},{heading:`name-the-key-of-a-row-action`,content:"Galactik has no translation layer: the sentence and the key's name are yours to provide. `description` must\ncontain `shortcut` as is for the key to be set apart as a keycap inside it. A key that only exists on some\nkeyboards is the caller's to add — a MacBook has no dedicated `Delete` (it is `fn+⌫`, and `⌫` alone emits\n`Backspace`), so declare both there. `isApplePlatform()` is exported for that."},{heading:`name-the-key-of-a-row-action`,content:'The action does not have to be a delete: `keys` takes any `KeyboardEvent.key` values (`["Enter"]`, `["F2"]`…),\nand the first one names the action in `aria-keyshortcuts`. There is still **one action per row**: `ListItem`\ntriggers the first `ListItemAction` it projects.'},{heading:`another-icon-another-key`,content:"The icon is projected content and the key is `keys`, so an action is not a delete unless you make it one. Here\na rename: a pencil, answering to `F2` (the key file managers use). What the action *does* is whatever your\n`(click)` handler does — the key only calls it."},{heading:`another-icon-another-key`,content:"The hover colour is part of the row, not of the action: every `ListItemAction` turns to the error colour on keyboard\nfocus and when hovered, since the delete is its main use. There is no `class` input to change that, and an icon\nis the only thing you control. If an action needs its own look, or several actions side by side, it is not a\n`ListItemAction` — see Limits."},{heading:`show-a-hint-while-the-keyboard-is-in-the-list`,content:"A list is a single tab stop and the arrow keys do the rest, which nothing tells a keyboard user.\n`List.keyboardFocused` is true while the keyboard focus — `:focus-visible`, so not a mouse click — is inside the\nlist, which is exactly when a hint is useful. Read it through the `list` template reference."},{heading:`tree-rows`,content:'`depth` indents a row by 20px per level, and `ListItemExpander` renders the rotating expand/collapse chevron.\nIn today\'s listbox-backed `List`, tree behavior is **style only** — expansion state and which children render\nis entirely up to the consumer; there is no `role="tree"` keyboard semantics yet (a future\n`@angular/aria/tree`-backed variant will add it).'},{heading:`options`,content:`<TypeTable
  type="{
  variant: { type: '&#x22;list-content&#x22; | &#x22;list-navigation&#x22; | &#x22;list-menu&#x22;', default: '&#x22;list-content&#x22;', description: &#x22;Set on List, propagated to every child ListItem (an item may override it locally).&#x22; },
  size: { type: '&#x22;small&#x22; | &#x22;medium&#x22;', default: '&#x22;small&#x22;', description: &#x22;Set on List, propagated to every child ListItem.&#x22; },
  value: { type: &#x22;V[]&#x22;, default: &#x22;[]&#x22;, description: &#x22;Selection model, bind with [(value)]. Always an array, even for single selection.&#x22; },
  multi: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Enables multiple selection.&#x22; },
  selectionMode: { type: '&#x22;follow&#x22; | &#x22;explicit&#x22;', default: '&#x22;follow&#x22;', description: &#x22;follow: selection tracks keyboard focus. explicit: select only via click/Space.&#x22; },
  focusMode: { type: '&#x22;roving&#x22; | &#x22;activedescendant&#x22;', default: '&#x22;roving&#x22;', description: 'activedescendant keeps DOM focus on a host input (used by Autocomplete); the &#x22;focused&#x22; row is then exposed via data-active, not native :focus.' },
  keyboardFocused: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;Read-only, via the list template reference. True while the keyboard focus (:focus-visible) is inside the list, false for a mouse click and once the focus has left.&#x22; },
}"
/>`},{heading:`options`,content:"`ListItemAction`:"},{heading:`options`,content:`<TypeTable
  type="{
  ariaLabel: { type: &#x22;string&#x22;, description: &#x22;The action's label, shown in the hover tooltip (not as aria-label): the icon is hidden from assistive technology, which reaches the action by its key.&#x22; },
  disabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;The key no longer triggers it, and nothing announces it any more: no aria-keyshortcuts, no linked sentence, no line.&#x22; },
  keys: { type: &#x22;readonly string[]&#x22;, default: '[&#x22;Delete&#x22;]', description: &#x22;The KeyboardEvent.key values that trigger the action. The first one names it in aria-keyshortcuts and, without shortcut, in the hint.&#x22; },
  shortcut: { type: &#x22;string&#x22;, description: 'The key\\'s name, in the user\\'s language, set apart as a keycap inside description. Defaults to the first key\\'s short name (&#x22;Del&#x22; for Delete).' },
  description: { type: &#x22;string&#x22;, description: 'The sentence (&#x22;Press Del to delete&#x22;), linked to the row by aria-describedby and written in the row on keyboard focus. Must contain shortcut as is for it to be set apart. Without it, only aria-keyshortcuts and the bare key are given.' },
}"
/>`},{heading:`options`,content:"`trigger()` is also public: it does what a click on the icon does, unless the action is disabled. `ListItem` calls it\non the key."},{heading:`options`,content:"`disabled`, `readonly`, `softDisabled`, `wrap`, `orientation`, `typeaheadDelay` are forwarded from\n`@angular/aria/listbox`'s `Listbox` and default to whatever that package ships. `ListItem` additionally takes\n`depth` (tree indentation, 20px/level) and forwards `value` (required), `disabled`, `label` from `Option`."},{heading:`limits`,content:"**One action per row.** `ListItem` looks for a single `ListItemAction` (the first it projects) and gives it the key.\nThat is a property of the component, not an omission of this page."},{heading:`limits`,content:`Projecting a second one does not fail, but only half works:`},{heading:`limits`,content:"the second icon is drawn and reacts to the **mouse** — its `(click)` fires;"},{heading:`limits`,content:"it is **unreachable from the keyboard**: the row sets `aria-keyshortcuts` and `aria-describedby` from the first\naction only, and a key press only ever triggers the first;"},{heading:`limits`,content:`each action still draws its own hint line on keyboard focus, so a focused row would advertise a key that does
nothing.`},{heading:`limits`,content:"Do not use it that way. When a row needs several actions, or an action with its own look, use a component that\ncan hold several focusable controls: &#x2A;*`RowGrid`** is a keyboard-navigable ARIA grid whose rows\nhold any number of them — `Tab` enters the focused row and walks its controls, `Enter` activates the row."},{heading:`limits`,content:"**No editable content in a row.** A `ListItem` is a listbox `option`: ARIA forbids an interactive element inside\nit, and the row takes `Delete` (and `Backspace&#x60; on a Mac) for its action whatever has the focus. A row that holds a\ntext field, a select or any other control is not a list row — use &#x2A;*`RowGrid`** instead."},{heading:`limits`,content:'The limit is on actions, not on keys: `keys` may list several `KeyboardEvent.key` values\n(`["Delete", "Backspace"]`), all of which trigger the same action.'},{heading:`pitfalls`,content:'`ListItemAction` renders a non-focusable `<span aria-hidden="true">`, not a `<button>` — its host `<ListItem>`\nis already a listbox `option`, and ARIA forbids an option from containing an interactive control. The label\nyou pass renders in the hover tooltip, not as `aria-label`: the children of an `option` are presentational, and\na screen reader\'s mouse tracking (checked with NVDA) reads nothing under the pointer in an option, whatever\nrole or name the icon has. A named `role="img"` was tried and changes nothing there.'},{heading:`pitfalls`,content:"The keyboard path is the action's key on the focused row (`keys`, `Delete` by default): `<ListItem>` sets\n`aria-keyshortcuts` from it whenever it projects a usable `ListItemAction`, and pressing the key calls the\naction's `trigger()` on your behalf — your `(click)` handler on `<ListItemAction>` still fires, unchanged.\nSee Row action and its key. `ListItemExpander` is the exception in this family: it\ndoes render a real `<button>`, reachable by `Tab` in the usual way."},{heading:`pitfalls`,content:"Only the first `ListItemAction` of a row is bound to a key: `aria-keyshortcuts`, the `aria-describedby` sentence and\nthe key handling all read that one. A second one still draws and still answers to a click, which hides the\nproblem from anyone testing with a mouse. See Limits for what to use instead."},{heading:`pitfalls`,content:"The visible line splits `description` around `shortcut` to draw the key as a keycap. If `description` does not\ncontain `shortcut` exactly — a different case, a translated name that differs from the one in the sentence —\nthe sentence is written as is, with no keycap. Pass the same word to both."},{heading:`pitfalls`,content:'That is by design, and it is the caller\'s choice, not the library\'s. `keys` is `["Delete"]` unless you say\notherwise: Backspace in a list does not express an intent to delete on a keyboard that has a `Delete` key. A\nMacBook has none, so pass `["Delete", "Backspace"]` when `isApplePlatform()` — see\nName the key of a row action.'},{heading:`pitfalls`,content:"`List`'s virtualizer estimates row height at a fixed value and never measures actual rendered height — keep\nrows a uniform height. This does not apply to `<aggregation-tree>`-style consumers with their own measured\nvirtualizer; a plain `List` always assumes uniform rows."},{heading:`pitfalls`,content:"Even a single-selection `List` compares `value` against a `V[]` selection model — there is no scalar shortcut.\nEvery `ListItem` needs its own `value`, since it is the row's identity in that array."},{heading:`pitfalls`,content:"`@sinequa/ui` (atomic-ui) also exports a `ListItemComponent`, but as a thinner styling-only directive\n(variants `default`/`destructive`/`primary`/`link`/`none`) with no `List` container, no slot sub-components,\nand no `@angular/aria` backing. Double-check the import path whenever `ListItem`/`ListItemComponent` is\nambiguous — for new work, the galactik version documented here is the target."},{heading:`whats-next`,content:`Reach for it instead of List whenever a row needs more than one focusable control.`},{heading:`whats-next`,content:`Another @angular/aria-backed composite widget, for switching between panels instead of selecting rows.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`row-action-and-its-key`,content:`Row action and its key`},{id:`recipes`,content:`Recipes`},{id:`multi-selection-with-a-per-row-action`,content:`Multi-selection with a per-row action`},{id:`name-the-key-of-a-row-action`,content:`Name the key of a row action`},{id:`another-icon-another-key`,content:`Another icon, another key`},{id:`show-a-hint-while-the-keyboard-is-in-the-list`,content:`Show a hint while the keyboard is in the list`},{id:`tree-rows`,content:`Tree rows`},{id:`options`,content:`Options`},{id:`limits`,content:`Limits`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:3,url:`#row-action-and-its-key`,title:(0,n.jsx)(n.Fragment,{children:`Row action and its key`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#multi-selection-with-a-per-row-action`,title:(0,n.jsx)(n.Fragment,{children:`Multi-selection with a per-row action`})},{depth:3,url:`#name-the-key-of-a-row-action`,title:(0,n.jsx)(n.Fragment,{children:`Name the key of a row action`})},{depth:3,url:`#another-icon-another-key`,title:(0,n.jsx)(n.Fragment,{children:`Another icon, another key`})},{depth:3,url:`#show-a-hint-while-the-keyboard-is-in-the-list`,title:(0,n.jsx)(n.Fragment,{children:`Show a hint while the keyboard is in the list`})},{depth:3,url:`#tree-rows`,title:(0,n.jsx)(n.Fragment,{children:`Tree rows`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#limits`,title:(0,n.jsx)(n.Fragment,{children:`Limits`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`List`}),` is a container of selectable rows built on `,(0,n.jsx)(t.code,{children:`@angular/aria/listbox`}),` (`,(0,n.jsx)(t.code,{children:`role="listbox"`}),`/`,(0,n.jsx)(t.code,{children:`role="option"`}),`).
`,(0,n.jsx)(t.code,{children:`ListItem`}),` is a row, and a set of slot components/directives (`,(0,n.jsx)(t.code,{children:`ListItemText`}),`, `,(0,n.jsx)(t.code,{children:`ListItemLeft`}),`, `,(0,n.jsx)(t.code,{children:`ListItemIcon`}),`,
`,(0,n.jsx)(t.code,{children:`ListItemAvatar`}),`, `,(0,n.jsx)(t.code,{children:`ListItemAction`}),`, `,(0,n.jsx)(t.code,{children:`ListItemChevron`}),`, `,(0,n.jsx)(t.code,{children:`ListItemExpander`}),`) compose the row content for content
lists, action menus, navigation lists and tree-style rows. A row can also carry one `,(0,n.jsx)(t.strong,{children:`action`}),` (typically
a delete) that a keyboard user reaches with a key rather than with Tab — see
`,(0,n.jsx)(t.a,{href:`#row-action-and-its-key`,children:`Row action and its key`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`list-basic`,title:`A single-selection list`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ListComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ListItemComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ListItemLeftDirective,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ListItemIconDirective,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ListItemTextComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  FileIcon,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ImageIcon,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  UserIcon,`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`} `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [ListComponent, ListItemComponent, ListItemLeftDirective, ListItemIconDirective, ListItemTextComponent, FileIcon, ImageIcon, UserIcon],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <List class="gap-(--spacing-3xs)" [(value)]="picked">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <ListItem value="doc">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <ListItemLeft><ListItemIcon><file-icon /></ListItemIcon><ListItemText>Documents</ListItemText></ListItemLeft>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </ListItem>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <ListItem value="img">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <ListItemLeft><ListItemIcon><image-icon /></ListItemIcon><ListItemText>Images</ListItemText></ListItemLeft>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </ListItem>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <ListItem value="ppl">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <ListItemLeft><ListItemIcon><user-icon /></ListItemIcon><ListItemText>People</ListItemText></ListItemLeft>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </ListItem>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </List>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:"  // `value` is always a V[] model, even for single selection."})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  picked`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[]>([`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"doc"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`List`}),` composes `,(0,n.jsx)(t.code,{children:`@angular/aria/listbox`}),`'s `,(0,n.jsx)(t.code,{children:`Listbox`}),` as a `,(0,n.jsx)(t.strong,{children:`host directive`}),` on its own host element (not a
wrapper), and `,(0,n.jsx)(t.code,{children:`ListItem`}),` composes `,(0,n.jsx)(t.code,{children:`Option`}),` the same way — required so a projected `,(0,n.jsx)(t.code,{children:`ListItem`}),` resolves its
ancestor `,(0,n.jsx)(t.code,{children:`Listbox`}),` through the element-injector hierarchy, which an `,(0,n.jsx)(t.code,{children:`ng-content`}),` wrapper would break. Every
selection, keyboard-navigation and ARIA-reflection concern (`,(0,n.jsx)(t.code,{children:`aria-selected`}),`, `,(0,n.jsx)(t.code,{children:`aria-disabled`}),`, roving tabindex,
typeahead) comes from `,(0,n.jsx)(t.code,{children:`@angular/aria`}),`, not from galactik.`]}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 633.1491666666666 696.9" width="633.1491666666666" height="696.9" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="List" data-to="Item" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="variant()/size() defaults via LIST_REF" points="212.91066666666666,226.2 212.91066666666666,262.2 101,262.2 101,330.5 211.68766666666664,330.5 211.68766666666664,342.5" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Item" data-to="Left" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="211.68766666666664,379.4 211.68766666666664,415.4 162.04899999999998,415.4 162.04899999999998,427.4" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Left" data-to="Text" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="162.04899999999998,464.29999999999995 162.04899999999998,504" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Item" data-to="Action" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="284.4191666666666,379.4 284.4191666666666,483.70000000000005 334.277,483.70000000000005 334.277,504" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="User" data-to="List" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="click / arrow keys / typeahead" points="450.97458333333327,97 450.97458333333327,109 282.67816666666664,109 282.67816666666664,189.3" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="User" data-to="Item" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="the action's key (Delete by default)" points="480.6412499999999,97 480.6412499999999,217.89999999999998 533.2131666666667,217.89999999999998 533.2131666666667,330.5 357.1506666666666,330.5 357.1506666666666,342.5" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="List" data-to="Item" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="aria-selected reflected on Option" points="282.67816666666664,226.2 282.67816666666664,262.2 285.97399999999993,262.2 285.97399999999993,330.5 284.4191666666666,330.5 284.4191666666666,342.5" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="List" data-to="Consumer" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="[(value)] selection model" points="352.4456666666666,226.2 352.4456666666666,262.2 504.3209166666666,262.2 504.3209166666666,636.9 403.21391666666665,636.9 403.21391666666665,648.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Item" data-to="Action" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="trigger()" points="357.1506666666666,379.4 357.1506666666666,415.40000000000003 375.4303333333333,415.40000000000003 375.4303333333333,504" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Action" data-to="Consumer" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="(click), stopPropagation()" points="354.85366666666664,540.9 354.8536666666666,636.9 358.3555833333333,636.9 358.3555833333333,648.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="List" data-to="Item" data-label="variant()/size() defaults via LIST_REF">
  <rect x="4" y="269.2" width="193.47399999999996" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="100.73699999999998" y="284.34999999999997" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">variant()/size() defaults via LIST_REF</text>
</g>
<g class="edge-label" data-from="User" data-to="List" data-label="click / arrow keys / typeahead">
  <rect x="203.67816666666664" y="116" width="157.24" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="282.29816666666665" y="131.15" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">click / arrow keys / typeahead</text>
</g>
<g class="edge-label" data-from="User" data-to="Item" data-label="the action's key (Delete by default)">
  <rect x="446.2131666666666" y="224.89999999999998" width="173.87199999999999" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="533.1491666666666" y="240.04999999999998" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">the action&#39;s key (Delete by default)</text>
</g>
<g class="edge-label" data-from="List" data-to="Item" data-label="aria-selected reflected on Option">
  <rect x="201.47399999999993" y="269.2" width="168.52600000000004" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="285.73699999999997" y="284.34999999999997" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">aria-selected reflected on Option</text>
</g>
<g class="edge-label" data-from="List" data-to="Consumer" data-label="[(value)] selection model">
  <rect x="439.3209166666666" y="575.6" width="129.322" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="503.9819166666666" y="590.75" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">[(value)] selection model</text>
</g>
<g class="edge-label" data-from="Item" data-to="Action" data-label="trigger()">
  <rect x="347.43033333333335" y="422.40000000000003" width="55.666" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="375.2633333333333" y="437.55" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">trigger()</text>
</g>
<g class="edge-label" data-from="Action" data-to="Consumer" data-label="(click), stopPropagation()">
  <rect x="287.3536666666666" y="575.6" width="134.668" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="354.6876666666666" y="590.75" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">(click), stopPropagation()</text>
</g>
<g class="node" data-id="List" data-label="List (host-directive: Listbox, role=listbox)" data-shape="rectangle">
  <rect x="143.14316666666667" y="189.3" width="279.06999999999994" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="282.67816666666664" y="207.75" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">List (host-directive: Listbox, role=listbox)</text>
</g>
<g class="node" data-id="Item" data-label="ListItem (host-directive: Option, role=option)" data-shape="rectangle">
  <rect x="138.95616666666666" y="342.5" width="290.92599999999993" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="284.4191666666666" y="360.95" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">ListItem (host-directive: Option, role=option)</text>
</g>
<g class="node" data-id="Left" data-label="ListItemLeft" data-shape="rectangle">
  <rect x="107.72899999999997" y="427.4" width="108.64" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="162.04899999999998" y="445.84999999999997" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">ListItemLeft</text>
</g>
<g class="node" data-id="Text" data-label="ListItemText (label + subtext)" data-shape="rectangle">
  <rect x="59.19349999999997" y="504" width="205.71099999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="162.04899999999998" y="522.45" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">ListItemText (label + subtext)</text>
</g>
<g class="node" data-id="Action" data-label="ListItemAction" data-shape="rectangle">
  <rect x="293.1236666666666" y="504" width="123.46" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="354.85366666666664" y="522.45" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">ListItemAction</text>
</g>
<g class="node" data-id="User" data-label="User" data-shape="circle">
  <circle cx="465.8079166666666" cy="52.5" r="44.5" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="465.8079166666666" y="52.5" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">User</text>
</g>
<g class="node" data-id="Consumer" data-label="Host component" data-shape="subroutine">
  <rect x="313.49724999999995" y="648.9" width="134.57500000000002" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="321.49724999999995" y1="648.9" x2="321.49724999999995" y2="685.8" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="440.07224999999994" y1="648.9" x2="440.07224999999994" y2="685.8" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="380.78475" y="667.35" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Host component</text>
</g>
</svg>`,chart:`flowchart TD
    List["List (host-directive: Listbox, role=listbox)"]
    Item["ListItem (host-directive: Option, role=option)"]
    Left["ListItemLeft"]
    Text["ListItemText (label + subtext)"]
    Action["ListItemAction"]

    List -->|"variant()/size() defaults via LIST_REF"| Item
    Item --> Left
    Left --> Text
    Item --> Action

    User(("User")) -- "click / arrow keys / typeahead" --> List
    User -- "the action's key (Delete by default)" --> Item
    List -- "aria-selected reflected on Option" --> Item
    List -- "[(value)] selection model" --> Consumer[["Host component"]]
    Item -- "trigger()" --> Action
    Action -- "(click), stopPropagation()" --> Consumer`}),`
`,(0,n.jsxs)(t.p,{children:[`By default, `,(0,n.jsx)(t.code,{children:`selectionMode="follow"`}),` means moving keyboard focus (arrow keys) immediately changes the
selection — the listbox default. Set `,(0,n.jsx)(t.code,{children:`selectionMode="explicit"`}),` (paired with `,(0,n.jsx)(t.code,{children:`multi`}),`, typically) whenever a
row also carries its own interactive affordance like `,(0,n.jsx)(t.code,{children:`ListItemAction`}),`, since "select on focus" would otherwise
fight with reaching that action.`]}),`
`,(0,n.jsx)(t.h3,{id:`row-action-and-its-key`,children:`Row action and its key`}),`
`,(0,n.jsxs)(t.p,{children:[`A `,(0,n.jsx)(t.code,{children:`ListItemAction`}),` is `,(0,n.jsx)(t.strong,{children:`not focusable`}),`: its host `,(0,n.jsx)(t.code,{children:`ListItem`}),` is a listbox `,(0,n.jsx)(t.code,{children:`option`}),`, and ARIA forbids an option from
containing an interactive control. A mouse user clicks the icon, which appears on hover. A keyboard user presses
the action's key while the row has focus, and `,(0,n.jsx)(t.code,{children:`ListItem`}),` calls the action's `,(0,n.jsx)(t.code,{children:`trigger()`}),` — your `,(0,n.jsx)(t.code,{children:`(click)`}),` handler
fires exactly as it would for a click.`]}),`
`,(0,n.jsxs)(t.p,{children:[`That key is declared on the action (`,(0,n.jsx)(t.code,{children:`keys`}),`, `,(0,n.jsx)(t.code,{children:`Delete`}),` by default) and made discoverable in three ways, because no
single one reaches everybody:`]}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:(0,n.jsx)(t.code,{children:`aria-keyshortcuts`})}),` on the row, set from `,(0,n.jsx)(t.code,{children:`keys`}),`;`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`a sentence`}),` (`,(0,n.jsx)(t.code,{children:`description`}),`), rendered visually hidden and linked to the row by `,(0,n.jsx)(t.code,{children:`aria-describedby`}),`, so a
screen reader reads it when the row takes focus. `,(0,n.jsx)(t.code,{children:`aria-keyshortcuts`}),` alone is not reliably read: it depends on
the reader and its settings, and is then the raw key name, in English;`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`a second line in the row`}),` (only when `,(0,n.jsx)(t.code,{children:`description`}),` is set), shown only while the row has `,(0,n.jsx)(t.em,{children:`keyboard`}),` focus (`,(0,n.jsx)(t.code,{children:`:focus-visible`}),`): the same
sentence with the key set apart as a keycap. It is hidden otherwise — the mouse has the click, and showing it
on hover would move the rows under the pointer. The row grows by that one line, and its trailing tag and action
stay vertically centred on it. The rows below move down by that height while the row is focused, and back up
when the focus leaves: reserving the space, overlaying the line and animating the height were tried and look
worse, so the shift is accepted.`]}),`
`]}),`
`,(0,n.jsxs)(t.p,{children:[`Both visible and hidden copies are `,(0,n.jsx)(t.code,{children:`aria-hidden`}),` or kept out of the option's name, so nothing is announced twice.
A disabled action promises nothing: no key, no sentence, no line.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`multi-selection-with-a-per-row-action`,children:`Multi-selection with a per-row action`}),`
`,(0,n.jsx)(s,{id:`list-multi-action`,title:`Explicit selection, with a trailing remove action`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ListComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ListItemComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ListItemLeftDirective,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ListItemAvatarDirective,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ListItemTextComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ListItemActionComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  XMarkIcon,`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`} `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`interface`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` User`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  id`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  name`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  email`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  initials`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [ListComponent, ListItemComponent, ListItemLeftDirective, ListItemAvatarDirective, ListItemTextComponent, ListItemActionComponent, XMarkIcon],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <List class="gap-(--spacing-3xs)" multi size="medium" selectionMode="explicit" [(value)]="picked">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      @for (u of users(); track u.id) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <ListItem [value]="u.id">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <ListItemLeft>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`            <ListItemAvatar>{{ u.initials }}</ListItemAvatar>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`            <ListItemText [subtext]="u.email">{{ u.name }}</ListItemText>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          </ListItemLeft>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <ListItemAction ariaLabel="Remove" (click)="remove(u.id, $event)"><x-mark-icon /></ListItemAction>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </ListItem>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </List>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  users`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`User`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[]>([`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    { id: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"ada"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, name: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Ada Lovelace"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, email: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"ada@example.com"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, initials: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"AL"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    { id: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"alan"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, name: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Alan Turing"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, email: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"alan@example.com"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, initials: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"AT"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ]);`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  picked`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[]>([`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"alan"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  remove`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`id`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Event`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`)`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` void`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    event.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`stopPropagation`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(); `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// do not toggle the row's selection while removing it`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.users.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`update`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`((`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`list`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` list.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`filter`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`((`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`u`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` u.id `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`!==`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` id));`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.picked.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`update`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`((`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`p`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` p.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`filter`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`((`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`v`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` v `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`!==`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` id));`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`name-the-key-of-a-row-action`,children:`Name the key of a row action`}),`
`,(0,n.jsxs)(t.p,{children:[`Galactik has no translation layer: the sentence and the key's name are yours to provide. `,(0,n.jsx)(t.code,{children:`description`}),` must
contain `,(0,n.jsx)(t.code,{children:`shortcut`}),` as is for the key to be set apart as a keycap inside it. A key that only exists on some
keyboards is the caller's to add — a MacBook has no dedicated `,(0,n.jsx)(t.code,{children:`Delete`}),` (it is `,(0,n.jsx)(t.code,{children:`fn+⌫`}),`, and `,(0,n.jsx)(t.code,{children:`⌫`}),` alone emits
`,(0,n.jsx)(t.code,{children:`Backspace`}),`), so declare both there. `,(0,n.jsx)(t.code,{children:`isApplePlatform()`}),` is exported for that.`]}),`
`,(0,n.jsx)(s,{id:`list-action-key`,title:`A delete action with a translated, announced key`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { isApplePlatform, ListComponent, ListItemComponent, ListItemTextComponent, ListItemActionComponent, XMarkIcon } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [ListComponent, ListItemComponent, ListItemTextComponent, ListItemActionComponent, XMarkIcon],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <List aria-label="Recent searches" size="medium" selectionMode="explicit">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      @for (search of searches(); track search) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <ListItem [value]="search">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <ListItemText>{{ search }}</ListItemText>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <ListItemAction`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`            ariaLabel="Remove"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`            [keys]="deleteKeys"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`            shortcut="Del"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`            description="Press Del to delete"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`            (click)="remove(search, $event)">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`            <x-mark-icon />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          </ListItemAction>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </ListItem>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </List>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  searches`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`([`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"annual report"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"contract template"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"onboarding"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:"  // `Delete` everywhere, plus `Backspace` on a Mac, whose keyboard has no dedicated `Delete`."})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` deleteKeys`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` isApplePlatform`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`?`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Delete"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Backspace"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`] `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Delete"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`];`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  remove`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`search`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Event`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`)`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` void`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    event.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`stopPropagation`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(); `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// do not toggle the row's selection while removing it`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.searches.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`update`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`((`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`list`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` list.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`filter`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`((`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`s`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` s `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`!==`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` search));`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`The action does not have to be a delete: `,(0,n.jsx)(t.code,{children:`keys`}),` takes any `,(0,n.jsx)(t.code,{children:`KeyboardEvent.key`}),` values (`,(0,n.jsx)(t.code,{children:`["Enter"]`}),`, `,(0,n.jsx)(t.code,{children:`["F2"]`}),`…),
and the first one names the action in `,(0,n.jsx)(t.code,{children:`aria-keyshortcuts`}),`. There is still `,(0,n.jsx)(t.strong,{children:`one action per row`}),`: `,(0,n.jsx)(t.code,{children:`ListItem`}),`
triggers the first `,(0,n.jsx)(t.code,{children:`ListItemAction`}),` it projects.`]}),`
`,(0,n.jsx)(t.h3,{id:`another-icon-another-key`,children:`Another icon, another key`}),`
`,(0,n.jsxs)(t.p,{children:[`The icon is projected content and the key is `,(0,n.jsx)(t.code,{children:`keys`}),`, so an action is not a delete unless you make it one. Here
a rename: a pencil, answering to `,(0,n.jsx)(t.code,{children:`F2`}),` (the key file managers use). What the action `,(0,n.jsx)(t.em,{children:`does`}),` is whatever your
`,(0,n.jsx)(t.code,{children:`(click)`}),` handler does — the key only calls it.`]}),`
`,(0,n.jsx)(s,{id:`list-action-rename`,title:`A rename action on F2, with its own icon and sentence`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { EditIcon, ListComponent, ListItemActionComponent, ListItemComponent, ListItemTextComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [ListComponent, ListItemComponent, ListItemTextComponent, ListItemActionComponent, EditIcon],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <List aria-label="Documents" size="medium" selectionMode="explicit">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      @for (name of names(); track name) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <ListItem [value]="name">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <ListItemText>{{ name }}</ListItemText>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <ListItemAction`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`            ariaLabel="Rename"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`            [keys]="['F2']"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`            shortcut="F2"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`            description="Press F2 to rename"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`            (click)="rename(name, $event)">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`            <edit-icon />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          </ListItemAction>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </ListItem>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </List>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  names`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`([`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Annual report"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Contract template"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  rename`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`name`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Event`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`)`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` void`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    event.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`stopPropagation`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(); `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// do not toggle the row's selection`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` next`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` window.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`prompt`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"New name"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, name);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (next) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.names.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`update`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`((`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`list`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` list.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`map`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`((`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`n`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (n `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`===`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` name `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`?`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` next `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` n)));`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`The hover colour is part of the row, not of the action: every `,(0,n.jsx)(t.code,{children:`ListItemAction`}),` turns to the error colour on keyboard
focus and when hovered, since the delete is its main use. There is no `,(0,n.jsx)(t.code,{children:`class`}),` input to change that, and an icon
is the only thing you control. If an action needs its own look, or several actions side by side, it is not a
`,(0,n.jsx)(t.code,{children:`ListItemAction`}),` — see `,(0,n.jsx)(t.a,{href:`#limits`,children:`Limits`}),`.`]}),`
`,(0,n.jsx)(t.h3,{id:`show-a-hint-while-the-keyboard-is-in-the-list`,children:`Show a hint while the keyboard is in the list`}),`
`,(0,n.jsxs)(t.p,{children:[`A list is a single tab stop and the arrow keys do the rest, which nothing tells a keyboard user.
`,(0,n.jsx)(t.code,{children:`List.keyboardFocused`}),` is true while the keyboard focus — `,(0,n.jsx)(t.code,{children:`:focus-visible`}),`, so not a mouse click — is inside the
list, which is exactly when a hint is useful. Read it through the `,(0,n.jsx)(t.code,{children:`list`}),` template reference.`]}),`
`,(0,n.jsx)(s,{id:`list-keyboard-hint`,title:`A navigation hint shown only to the keyboard`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { KbdComponent, ListComponent, ListItemComponent, ListItemTextComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [ListComponent, ListItemComponent, ListItemTextComponent, KbdComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <List #list="list" aria-label="Documents" size="medium">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <ListItem value="a"><ListItemText>Annual report</ListItemText></ListItem>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <ListItem value="b"><ListItemText>Contract template</ListItemText></ListItem>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </List>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <!-- aria-hidden: a listbox already announces its arrow-key navigation to a screen reader -->`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    @if (list.keyboardFocused()) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <p aria-hidden="true"><kbd>↑</kbd> <kbd>↓</kbd> to navigate</p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    }`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`tree-rows`,children:`Tree rows`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`depth`}),` indents a row by 20px per level, and `,(0,n.jsx)(t.code,{children:`ListItemExpander`}),` renders the rotating expand/collapse chevron.
In today's listbox-backed `,(0,n.jsx)(t.code,{children:`List`}),`, tree behavior is `,(0,n.jsx)(t.strong,{children:`style only`}),` — expansion state and which children render
is entirely up to the consumer; there is no `,(0,n.jsx)(t.code,{children:`role="tree"`}),` keyboard semantics yet (a future
`,(0,n.jsx)(t.code,{children:`@angular/aria/tree`}),`-backed variant will add it).`]}),`
`,(0,n.jsx)(s,{id:`list-tree`,title:`A collapsible folder row`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ListComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ListItemComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ListItemLeftDirective,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ListItemIconDirective,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ListItemTextComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ListItemExpanderComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  FolderIcon,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  FileIcon,`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`} `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [ListComponent, ListItemComponent, ListItemLeftDirective, ListItemIconDirective, ListItemTextComponent, ListItemExpanderComponent, FolderIcon, FileIcon],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <List [(value)]="picked">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <ListItem value="src">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <ListItemExpander [expanded]="open()" ariaLabel="Toggle" (click)="toggle($event)" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <ListItemLeft><ListItemIcon><folder-icon /></ListItemIcon><ListItemText>src</ListItemText></ListItemLeft>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </ListItem>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      @if (open()) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <ListItem value="main" [depth]="1">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <ListItemLeft><ListItemIcon><file-icon /></ListItemIcon><ListItemText>main.ts</ListItemText></ListItemLeft>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </ListItem>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </List>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  picked`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[]>([]);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  open`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  toggle`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Event`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`)`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` void`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    event.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`stopPropagation`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(); `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// do not select the row while expanding/collapsing it`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.open.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`update`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`((`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`v`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` !`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`v);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{variant:{type:`"list-content" | "list-navigation" | "list-menu"`,default:`"list-content"`,description:`Set on List, propagated to every child ListItem (an item may override it locally).`},size:{type:`"small" | "medium"`,default:`"small"`,description:`Set on List, propagated to every child ListItem.`},value:{type:`V[]`,default:`[]`,description:`Selection model, bind with [(value)]. Always an array, even for single selection.`},multi:{type:`boolean`,default:`false`,description:`Enables multiple selection.`},selectionMode:{type:`"follow" | "explicit"`,default:`"follow"`,description:`follow: selection tracks keyboard focus. explicit: select only via click/Space.`},focusMode:{type:`"roving" | "activedescendant"`,default:`"roving"`,description:`activedescendant keeps DOM focus on a host input (used by Autocomplete); the "focused" row is then exposed via data-active, not native :focus.`},keyboardFocused:{type:`Signal<boolean>`,description:`Read-only, via the list template reference. True while the keyboard focus (:focus-visible) is inside the list, false for a mouse click and once the focus has left.`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`ListItemAction`}),`:`]}),`
`,(0,n.jsx)(d,{type:{ariaLabel:{type:`string`,description:`The action's label, shown in the hover tooltip (not as aria-label): the icon is hidden from assistive technology, which reaches the action by its key.`},disabled:{type:`boolean`,default:`false`,description:`The key no longer triggers it, and nothing announces it any more: no aria-keyshortcuts, no linked sentence, no line.`},keys:{type:`readonly string[]`,default:`["Delete"]`,description:`The KeyboardEvent.key values that trigger the action. The first one names it in aria-keyshortcuts and, without shortcut, in the hint.`},shortcut:{type:`string`,description:`The key's name, in the user's language, set apart as a keycap inside description. Defaults to the first key's short name ("Del" for Delete).`},description:{type:`string`,description:`The sentence ("Press Del to delete"), linked to the row by aria-describedby and written in the row on keyboard focus. Must contain shortcut as is for it to be set apart. Without it, only aria-keyshortcuts and the bare key are given.`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`trigger()`}),` is also public: it does what a click on the icon does, unless the action is disabled. `,(0,n.jsx)(t.code,{children:`ListItem`}),` calls it
on the key.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`disabled`}),`, `,(0,n.jsx)(t.code,{children:`readonly`}),`, `,(0,n.jsx)(t.code,{children:`softDisabled`}),`, `,(0,n.jsx)(t.code,{children:`wrap`}),`, `,(0,n.jsx)(t.code,{children:`orientation`}),`, `,(0,n.jsx)(t.code,{children:`typeaheadDelay`}),` are forwarded from
`,(0,n.jsx)(t.code,{children:`@angular/aria/listbox`}),`'s `,(0,n.jsx)(t.code,{children:`Listbox`}),` and default to whatever that package ships. `,(0,n.jsx)(t.code,{children:`ListItem`}),` additionally takes
`,(0,n.jsx)(t.code,{children:`depth`}),` (tree indentation, 20px/level) and forwards `,(0,n.jsx)(t.code,{children:`value`}),` (required), `,(0,n.jsx)(t.code,{children:`disabled`}),`, `,(0,n.jsx)(t.code,{children:`label`}),` from `,(0,n.jsx)(t.code,{children:`Option`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`limits`,children:`Limits`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`One action per row.`}),` `,(0,n.jsx)(t.code,{children:`ListItem`}),` looks for a single `,(0,n.jsx)(t.code,{children:`ListItemAction`}),` (the first it projects) and gives it the key.
That is a property of the component, not an omission of this page.`]}),`
`,(0,n.jsx)(t.p,{children:`Projecting a second one does not fail, but only half works:`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[`the second icon is drawn and reacts to the `,(0,n.jsx)(t.strong,{children:`mouse`}),` — its `,(0,n.jsx)(t.code,{children:`(click)`}),` fires;`]}),`
`,(0,n.jsxs)(t.li,{children:[`it is `,(0,n.jsx)(t.strong,{children:`unreachable from the keyboard`}),`: the row sets `,(0,n.jsx)(t.code,{children:`aria-keyshortcuts`}),` and `,(0,n.jsx)(t.code,{children:`aria-describedby`}),` from the first
action only, and a key press only ever triggers the first;`]}),`
`,(0,n.jsx)(t.li,{children:`each action still draws its own hint line on keyboard focus, so a focused row would advertise a key that does
nothing.`}),`
`]}),`
`,(0,n.jsxs)(t.p,{children:[`Do not use it that way. When a row needs several actions, or an action with its own look, use a component that
can hold several focusable controls: `,(0,n.jsx)(t.strong,{children:(0,n.jsx)(t.a,{href:`/galactik/display/row-grid`,children:(0,n.jsx)(t.code,{children:`RowGrid`})})}),` is a keyboard-navigable ARIA grid whose rows
hold any number of them — `,(0,n.jsx)(t.code,{children:`Tab`}),` enters the focused row and walks its controls, `,(0,n.jsx)(t.code,{children:`Enter`}),` activates the row.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`No editable content in a row.`}),` A `,(0,n.jsx)(t.code,{children:`ListItem`}),` is a listbox `,(0,n.jsx)(t.code,{children:`option`}),`: ARIA forbids an interactive element inside
it, and the row takes `,(0,n.jsx)(t.code,{children:`Delete`}),` (and `,(0,n.jsx)(t.code,{children:`Backspace`}),` on a Mac) for its action whatever has the focus. A row that holds a
text field, a select or any other control is not a list row — use `,(0,n.jsx)(t.strong,{children:(0,n.jsx)(t.a,{href:`/galactik/display/row-grid`,children:(0,n.jsx)(t.code,{children:`RowGrid`})})}),` instead.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The limit is on actions, not on keys: `,(0,n.jsx)(t.code,{children:`keys`}),` may list several `,(0,n.jsx)(t.code,{children:`KeyboardEvent.key`}),` values
(`,(0,n.jsx)(t.code,{children:`["Delete", "Backspace"]`}),`), all of which trigger the same action.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`ListItemAction's icon never receives keyboard focus, and a screen reader does not read it on mouse hover`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`ListItemAction`}),` renders a non-focusable `,(0,n.jsx)(t.code,{children:`<span aria-hidden="true">`}),`, not a `,(0,n.jsx)(t.code,{children:`<button>`}),` — its host `,(0,n.jsx)(t.code,{children:`<ListItem>`}),`
is already a listbox `,(0,n.jsx)(t.code,{children:`option`}),`, and ARIA forbids an option from containing an interactive control. The label
you pass renders in the hover tooltip, not as `,(0,n.jsx)(t.code,{children:`aria-label`}),`: the children of an `,(0,n.jsx)(t.code,{children:`option`}),` are presentational, and
a screen reader's mouse tracking (checked with NVDA) reads nothing under the pointer in an option, whatever
role or name the icon has. A named `,(0,n.jsx)(t.code,{children:`role="img"`}),` was tried and changes nothing there.`]}),(0,n.jsxs)(t.p,{children:[`The keyboard path is the action's key on the focused row (`,(0,n.jsx)(t.code,{children:`keys`}),`, `,(0,n.jsx)(t.code,{children:`Delete`}),` by default): `,(0,n.jsx)(t.code,{children:`<ListItem>`}),` sets
`,(0,n.jsx)(t.code,{children:`aria-keyshortcuts`}),` from it whenever it projects a usable `,(0,n.jsx)(t.code,{children:`ListItemAction`}),`, and pressing the key calls the
action's `,(0,n.jsx)(t.code,{children:`trigger()`}),` on your behalf — your `,(0,n.jsx)(t.code,{children:`(click)`}),` handler on `,(0,n.jsx)(t.code,{children:`<ListItemAction>`}),` still fires, unchanged.
See `,(0,n.jsx)(t.a,{href:`#row-action-and-its-key`,children:`Row action and its key`}),`. `,(0,n.jsx)(t.code,{children:`ListItemExpander`}),` is the exception in this family: it
does render a real `,(0,n.jsx)(t.code,{children:`<button>`}),`, reachable by `,(0,n.jsx)(t.code,{children:`Tab`}),` in the usual way.`]})]}),(0,n.jsx)(r,{title:`A second ListItemAction in a row is clickable but not reachable from the keyboard`,children:(0,n.jsxs)(t.p,{children:[`Only the first `,(0,n.jsx)(t.code,{children:`ListItemAction`}),` of a row is bound to a key: `,(0,n.jsx)(t.code,{children:`aria-keyshortcuts`}),`, the `,(0,n.jsx)(t.code,{children:`aria-describedby`}),` sentence and
the key handling all read that one. A second one still draws and still answers to a click, which hides the
problem from anyone testing with a mouse. See `,(0,n.jsx)(t.a,{href:`#limits`,children:`Limits`}),` for what to use instead.`]})}),(0,n.jsx)(r,{title:`The key is announced but not set apart in the hint line`,children:(0,n.jsxs)(t.p,{children:[`The visible line splits `,(0,n.jsx)(t.code,{children:`description`}),` around `,(0,n.jsx)(t.code,{children:`shortcut`}),` to draw the key as a keycap. If `,(0,n.jsx)(t.code,{children:`description`}),` does not
contain `,(0,n.jsx)(t.code,{children:`shortcut`}),` exactly — a different case, a translated name that differs from the one in the sentence —
the sentence is written as is, with no keycap. Pass the same word to both.`]})}),(0,n.jsx)(r,{title:`Backspace deletes on a Mac but not on Windows`,children:(0,n.jsxs)(t.p,{children:[`That is by design, and it is the caller's choice, not the library's. `,(0,n.jsx)(t.code,{children:`keys`}),` is `,(0,n.jsx)(t.code,{children:`["Delete"]`}),` unless you say
otherwise: Backspace in a list does not express an intent to delete on a keyboard that has a `,(0,n.jsx)(t.code,{children:`Delete`}),` key. A
MacBook has none, so pass `,(0,n.jsx)(t.code,{children:`["Delete", "Backspace"]`}),` when `,(0,n.jsx)(t.code,{children:`isApplePlatform()`}),` — see
`,(0,n.jsx)(t.a,{href:`#name-the-key-of-a-row-action`,children:`Name the key of a row action`}),`.`]})}),(0,n.jsx)(r,{title:`Rows overlap or misalign in a list with a custom-height template`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`List`}),`'s virtualizer estimates row height at a fixed value and never measures actual rendered height — keep
rows a uniform height. This does not apply to `,(0,n.jsx)(t.code,{children:`<aggregation-tree>`}),`-style consumers with their own measured
virtualizer; a plain `,(0,n.jsx)(t.code,{children:`List`}),` always assumes uniform rows.`]})}),(0,n.jsx)(r,{title:`value is required on every ListItem, and it's always compared as an array`,children:(0,n.jsxs)(t.p,{children:[`Even a single-selection `,(0,n.jsx)(t.code,{children:`List`}),` compares `,(0,n.jsx)(t.code,{children:`value`}),` against a `,(0,n.jsx)(t.code,{children:`V[]`}),` selection model — there is no scalar shortcut.
Every `,(0,n.jsx)(t.code,{children:`ListItem`}),` needs its own `,(0,n.jsx)(t.code,{children:`value`}),`, since it is the row's identity in that array.`]})}),(0,n.jsx)(r,{title:`A second ListItemComponent exists in @sinequa/ui, with a much smaller surface`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`@sinequa/ui`}),` (atomic-ui) also exports a `,(0,n.jsx)(t.code,{children:`ListItemComponent`}),`, but as a thinner styling-only directive
(variants `,(0,n.jsx)(t.code,{children:`default`}),`/`,(0,n.jsx)(t.code,{children:`destructive`}),`/`,(0,n.jsx)(t.code,{children:`primary`}),`/`,(0,n.jsx)(t.code,{children:`link`}),`/`,(0,n.jsx)(t.code,{children:`none`}),`) with no `,(0,n.jsx)(t.code,{children:`List`}),` container, no slot sub-components,
and no `,(0,n.jsx)(t.code,{children:`@angular/aria`}),` backing. Double-check the import path whenever `,(0,n.jsx)(t.code,{children:`ListItem`}),`/`,(0,n.jsx)(t.code,{children:`ListItemComponent`}),` is
ambiguous — for new work, the galactik version documented here is the target.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`RowGrid`,href:`/galactik/display/row-grid`,children:(0,n.jsx)(t.p,{children:`Reach for it instead of List whenever a row needs more than one focusable control.`})}),(0,n.jsx)(a,{title:`Tabs`,href:`/galactik/navigation/tabs`,children:(0,n.jsx)(t.p,{children:`Another @angular/aria-backed composite widget, for switching between panels instead of selecting rows.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};