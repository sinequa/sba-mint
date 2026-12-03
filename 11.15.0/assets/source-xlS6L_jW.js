import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Menu`,description:`An accessible dropdown or contextual menu built on @angular/aria — roving focus, typeahead, unlimited nested submenus, and checkable items with no interactive control inside a menuitem.`,icon:`ListChecks`},i=`

A dropdown of actions, a "kebab" row menu, a nested settings menu — \`Menu\` composes \`MenuItem\`s (with optional
nested \`SubMenu\`s) inside \`MenuContent\`, wired to a trigger with \`MenuTriggerDirective\`. It is itself a
popover — opening, positioning, dismissal and focus restoration all come from the same native Popover API
[Popover](/galactik/overlay/popover) is built on, applied as a host directive, so there is no \`<div popover>\` wrapper to
write yourself.

<Callout title="Concept — roving focus">
  A menu's items are not each individually tabbable: \`Tab\` leaves the whole menu in one step, and \`↓\`/\`↑\`/\`Home\`/
  \`End\` move a single "active" focus between items instead. This is the ARIA **menu** pattern, and
  \`@angular/aria/menu\` implements all of it — the roving focus, the keyboard navigation, and typeahead — so
  \`Menu\` only has to compose the pieces.
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="menu-basic" title="A kebab-style contextual menu">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import {
      MenuComponent,
      MenuContentComponent,
      MenuItemComponent,
      MenuTriggerDirective,
    } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [MenuComponent, MenuContentComponent, MenuItemComponent, MenuTriggerDirective],
      template: \`
        <button [menuTrigger]="menu">Options</button>

        <Menu #menu="menu" (itemSelected)="onSelect($event)">
          <MenuContent>
            <MenuItem value="edit">Edit</MenuItem>
            <MenuItem value="duplicate">Duplicate</MenuItem>
            <MenuItem value="delete">Delete</MenuItem>
          </MenuContent>
        </Menu>
      \`,
    })
    export class SampleComponent {
      protected onSelect(value: string) {
        console.log("Selected item:", value);
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

\`[menuTrigger]="menu"\` wires \`popovertarget\`, \`aria-haspopup="menu"\` and a reactive \`aria-expanded\` onto the
button — no manual \`id\` to invent or keep in sync. See [Pitfalls](#pitfalls) for the one thing this example
would silently break without: the \`#menu="menu"\` export form.

## How it works [#how-it-works]

\`Menu\` applies two host directives rather than wrapping either: \`@angular/aria\`'s \`Menu\` (roving focus,
keyboard navigation, typeahead, the \`itemSelected\` output) and this library's own \`PopoverDirective\`
(positioning, native show/close, the \`state\` signal). Selecting a non-submenu item closes the popover; opening
a submenu never bubbles into that same close path, so the root stays open while a submenu is showing.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 457.830375 778.5&#x22; width=&#x22;457.830375&#x22; height=&#x22;778.5&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;Trigger&#x22; data-to=&#x22;MenuHost&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;popovertarget&#x22; points=&#x22;138.11587499999996,614.2 138.11587499999996,706.5 179.54995833333328,706.5 179.54995833333328,730.5&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;MenuHost&#x22; data-to=&#x22;Content&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;138.8667083333333,730.5 138.8667083333333,718.5 77.2984583333333,718.5 77.2984583333333,307 230.15374999999997,307 230.15374999999997,44.900000000000006&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Content&#x22; data-to=&#x22;Item1&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;260.0925,44.900000000000006 260.0925,68.9 192.292375,68.9 192.292375,331&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Content&#x22; data-to=&#x22;Item2&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;260.0925,44.900000000000006 260.0925,68.9 357.83137500000004,68.9 357.83137500000004,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Item2&#x22; data-to=&#x22;Sub&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;submenu&#x22; points=&#x22;357.831375,129.8 357.831375,246.10000000000002&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Sub&#x22; data-to=&#x22;SubItem&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;357.831375,283 357.831375,331&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Item1&#x22; data-to=&#x22;ItemSelected&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;select&#x22; points=&#x22;192.292375,367.9 192.292375,472.20000000000005 253.3952083333333,472.20000000000005 253.3952083333333,484.20000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;SubItem&#x22; data-to=&#x22;ItemSelected&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;select, bubbles up&#x22; points=&#x22;357.831375,367.9 357.831375,472.20000000000005 296.7285416666666,472.20000000000005 296.7285416666666,484.20000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;ItemSelected&#x22; data-to=&#x22;MenuHost&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;closes the root&#x22; points=&#x22;275.061875,614.2 275.061875,718.5 220.2332083333333,718.5 220.2332083333333,730.5&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Trigger&#x22; data-to=&#x22;MenuHost&#x22; data-label=&#x22;popovertarget&#x22;>
  <rect x=&#x22;95.11587499999995&#x22; y=&#x22;657.2&#x22; width=&#x22;85.36600000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;137.79887499999995&#x22; y=&#x22;672.35&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>popovertarget</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Item2&#x22; data-to=&#x22;Sub&#x22; data-label=&#x22;submenu&#x22;>
  <rect x=&#x22;327.331375&#x22; y=&#x22;172.8&#x22; width=&#x22;60.418000000000006&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;357.540375&#x22; y=&#x22;187.95000000000002&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>submenu</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Item1&#x22; data-to=&#x22;ItemSelected&#x22; data-label=&#x22;select&#x22;>
  <rect x=&#x22;168.792375&#x22; y=&#x22;410.9000000000001&#x22; width=&#x22;46.162000000000006&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;191.873375&#x22; y=&#x22;426.05000000000007&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>select</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;SubItem&#x22; data-to=&#x22;ItemSelected&#x22; data-label=&#x22;select, bubbles up&#x22;>
  <rect x=&#x22;306.831375&#x22; y=&#x22;410.9000000000001&#x22; width=&#x22;101.99800000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;357.830375&#x22; y=&#x22;426.05000000000007&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>select, bubbles up</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;ItemSelected&#x22; data-to=&#x22;MenuHost&#x22; data-label=&#x22;closes the root&#x22;>
  <rect x=&#x22;231.56187499999996&#x22; y=&#x22;657.2&#x22; width=&#x22;86.55400000000003&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;274.838875&#x22; y=&#x22;672.35&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>closes the root</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Button&#x22; data-label=&#x22;&quot;button [menuTrigger&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;246.10000000000002&#x22; width=&#x22;164.21499999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;90.10749999999999&#x22; y=&#x22;264.55&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>&quot;button [menuTrigger</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Trigger&#x22; data-label=&#x22;Trigger&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;94.16987499999996&#x22; y=&#x22;577.3000000000001&#x22; width=&#x22;87.892&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;138.11587499999996&#x22; y=&#x22;595.7500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Trigger</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;MenuHost&#x22; data-label=&#x22;Menu (popover host)&#x22; data-shape=&#x22;subroutine&#x22;>
  <rect x=&#x22;98.18345833333328&#x22; y=&#x22;730.5&#x22; width=&#x22;162.73300000000003&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;106.18345833333328&#x22; y1=&#x22;730.5&#x22; x2=&#x22;106.18345833333328&#x22; y2=&#x22;767.4&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;252.9164583333333&#x22; y1=&#x22;730.5&#x22; x2=&#x22;252.9164583333333&#x22; y2=&#x22;767.4&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;179.54995833333328&#x22; y=&#x22;748.95&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Menu (popover host)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Content&#x22; data-label=&#x22;MenuContent&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;200.21499999999997&#x22; y=&#x22;8&#x22; width=&#x22;119.755&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;260.0925&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>MenuContent</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Item1&#x22; data-label=&#x22;MenuItem&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;143.52987499999998&#x22; y=&#x22;331&#x22; width=&#x22;97.525&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;192.292375&#x22; y=&#x22;349.45&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>MenuItem</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Item2&#x22; data-label=&#x22;MenuItem with submenu&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;269.05487500000004&#x22; y=&#x22;92.9&#x22; width=&#x22;177.55299999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;357.83137500000004&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>MenuItem with submenu</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Sub&#x22; data-label=&#x22;SubMenu&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;308.32787499999995&#x22; y=&#x22;246.10000000000002&#x22; width=&#x22;99.007&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;357.831375&#x22; y=&#x22;264.55&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>SubMenu</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;SubItem&#x22; data-label=&#x22;MenuItem&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;309.068875&#x22; y=&#x22;331&#x22; width=&#x22;97.525&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;357.831375&#x22; y=&#x22;349.45&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>MenuItem</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;ItemSelected&#x22; data-label=&#x22;itemSelected&#x22; data-shape=&#x22;circle&#x22;>
  <circle cx=&#x22;275.061875&#x22; cy=&#x22;549.2&#x22; r=&#x22;65&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;275.061875&#x22; y=&#x22;549.2&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>itemSelected</text>
</g>
</svg>"
  chart="flowchart TD
    Button[&#x22;button [menuTrigger]&#x22;] -- click/Enter/Space --> Trigger[MenuTriggerDirective]
    Trigger -- popovertarget --> MenuHost[[&#x22;Menu (popover host)&#x22;]]
    MenuHost --> Content[MenuContent]
    Content --> Item1[MenuItem]
    Content --> Item2[&#x22;MenuItem with submenu&#x22;]
    Item2 -- submenu --> Sub[SubMenu]
    Sub --> SubItem[MenuItem]
    Item1 -- select --> ItemSelected((&#x22;itemSelected&#x22;))
    SubItem -- select, bubbles up --> ItemSelected
    ItemSelected -- closes the root --> MenuHost"
/>

\`itemSelected\` bound only on the root \`<Menu>\` still fires for an item selected several \`SubMenu\` levels deep —
selection bubbles all the way up, so there is never a reason to bind a handler on every nested level.

## Recipes [#recipes]

### Grouping items, with a separator [#grouping-items-with-a-separator]

\`MenuContent\` accepts arbitrary projected content — group items visually with \`role="group"\` + a heading span,
separated by a \`.dialog-sep\` marker div (both pre-styled).

<CodeSample id="menu-grouped" title="Grouped file/edit actions">
  <Lang value="angular">
    \`\`\`ts title="grouped-menu.component.ts"
    import { Component } from "@angular/core";
    import { MenuComponent, MenuContentComponent, MenuItemComponent, MenuTriggerDirective } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [MenuComponent, MenuContentComponent, MenuItemComponent, MenuTriggerDirective],
      template: \`
        <button [menuTrigger]="menu">File</button>

        <Menu #menu="menu" (itemSelected)="onSelect($event)">
          <MenuContent>
            <span id="file-label" class="heading">FILE</span>
            <div role="group" aria-labelledby="file-label">
              <MenuItem value="new">New</MenuItem>
              <MenuItem value="open">Open</MenuItem>
            </div>

            <div class="dialog-sep"></div>

            <span id="edit-label" class="heading">EDIT</span>
            <div role="group" aria-labelledby="edit-label">
              <MenuItem value="undo">Undo</MenuItem>
              <MenuItem value="redo" [disabled]="true">Redo</MenuItem>
            </div>
          </MenuContent>
        </Menu>
      \`,
    })
    export class SampleComponent {
      protected onSelect(value: string) {
        console.log("Selected:", value);
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

\`[disabled]="true"\` excludes an item from keyboard navigation and selection. \`.heading\` spans and \`role="group"\`
wrappers are not focusable and are skipped by the roving navigation.

### Nested submenus [#nested-submenus]

Nest a \`<SubMenu>\` as a **sibling** of the \`<MenuItem>\` that opens it — never a child — and wire the two
together with \`[submenu]\`. Submenus can be nested arbitrarily deep by repeating the pattern.

<CodeSample id="menu-submenu" title="A submenu, one level deep">
  <Lang value="angular">
    \`\`\`ts title="submenu.component.ts"
    import { Component } from "@angular/core";
    import {
      MenuComponent,
      MenuContentComponent,
      MenuItemComponent,
      MenuTriggerDirective,
      SubMenuComponent,
    } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [MenuComponent, MenuContentComponent, MenuItemComponent, MenuTriggerDirective, SubMenuComponent],
      template: \`
        <button [menuTrigger]="menu">Open</button>
        <Menu #menu="menu" (itemSelected)="onSelect($event)">
          <MenuContent>
            <MenuItem value="copy">Copy</MenuItem>
            <MenuItem value="more" [submenu]="moreSub">More…</MenuItem>

            <SubMenu #moreSub="ngMenu">
              <MenuItem value="rename">Rename</MenuItem>
              <MenuItem value="delete">Delete</MenuItem>
            </SubMenu>
          </MenuContent>
        </Menu>
      \`,
    })
    export class SampleComponent {
      protected onSelect(value: string) {
        console.log("Selected item:", value);
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

Do **not** add a \`<MenuContent>\` inside \`<SubMenu>\` — it is already implicit in the component's own template.
Customize a submenu's side with \`placement\` (defaults to \`"right-start"\`, and flips/shifts with Floating UI
like the root popover does).

### Checkable items — no control inside a \`menuitem\` [#checkable-items--no-control-inside-a-menuitem]

A menu entry that toggles a state cannot put a control (a checkbox, a switch) **inside** a \`MenuItem\`: a
\`menuitem\` containing an interactive control is invalid ARIA, and it would leave that control out of the
menu's own keyboard navigation. The ARIA APG answer is for the item itself to carry the role and the
state — supported through \`role="menuitemcheckbox"\`/\`"menuitemradio"\` plus a \`checked\` input, which also stops
the menu from closing when such an item is picked, so several options can be toggled in a row.

<CodeSample id="menu-checkable" title="A toggleable option in a menu">
  <Lang value="angular">
    \`\`\`ts title="view-menu.component.ts"
    import { Component, signal } from "@angular/core";
    import {
      MenuComponent,
      MenuContentComponent,
      MenuItemComponent,
      MenuTriggerDirective,
      SwitchComponent,
    } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [MenuComponent, MenuContentComponent, MenuItemComponent, MenuTriggerDirective, SwitchComponent],
      template: \`
        <button [menuTrigger]="menu">View</button>

        <Menu #menu="menu">
          <MenuContent>
            <MenuItem value="minimap" role="menuitemcheckbox" [checked]="minimap()" (click)="minimap.set(!minimap())">
              <span class="label">Show minimap</span>
              <Switch [checked]="minimap()" presentational />
            </MenuItem>
          </MenuContent>
        </Menu>
      \`,
    })
    export class SampleComponent {
      protected readonly minimap = signal(true);
    }
    \`\`\`
  </Lang>
</CodeSample>

The state stays owned by the host: the item emits its \`value\` through \`itemSelected\` as usual, the host flips
its own signal, and \`checked\`/the projected \`Switch\` reflect it back. \`presentational\` on \`Switch\` makes its
own \`<input>\` \`inert\` — out of the keyboard path and the accessibility tree, since the \`MenuItem\` itself is
already the interactive element the switch merely illustrates.

### Right-click / context menu [#right-click--context-menu]

\`[menuTrigger]\` only sets \`popovertarget\` — the native browser auto-invoke for that attribute only applies to
\`<button>\`, so a plain element needs to open the menu imperatively, e.g. on \`contextmenu\`.

<CodeSample id="menu-context" title="Opening on right-click">
  <Lang value="angular">
    \`\`\`ts title="context-menu.component.ts"
    import { Component } from "@angular/core";
    import { MenuComponent, MenuContentComponent, MenuItemComponent, MenuTriggerDirective } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [MenuComponent, MenuContentComponent, MenuItemComponent, MenuTriggerDirective],
      template: \`
        <div
          [menuTrigger]="ctxMenu"
          role="button"
          tabindex="0"
          class="rounded-md border border-dashed p-8 text-center text-sm"
          (contextmenu)="onContextMenu($event, ctxMenu)">
          Right-click anywhere in this area
        </div>

        <Menu #ctxMenu="menu" (itemSelected)="onSelect($event)">
          <MenuContent>
            <MenuItem value="copy">Copy</MenuItem>
            <MenuItem value="paste">Paste</MenuItem>
          </MenuContent>
        </Menu>
      \`,
    })
    export class SampleComponent {
      protected onContextMenu(event: MouseEvent, menu: MenuComponent) {
        event.preventDefault();
        menu.popover.show();
      }

      protected onSelect(value: string) {
        console.log("Selected:", value);
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

\`MenuComponent\` exposes its underlying \`PopoverDirective\` through the public \`popover\` property
(\`menu.popover.show()\`/\`.close()\`/\`.toggle()\`/\`.state()\`), which is what makes this kind of imperative control
possible.

### Give another panel the Menu's look [#give-another-panel-the-menus-look]

A panel that is not a \`Menu\` — a listbox of search results, a custom popover — can wear the same surface through the
class helpers the \`Menu\` itself is built from: \`menuPanelVariants()\` (rounded, shadowed, padded panel),
\`menuItemVariants()\` (a row, with hover, active and disabled states), \`menuContentVariants()\` and
\`menuSeparatorVariants()\`. They only return class names; the behaviour — roles, keyboard, positioning — stays yours.

<CodeSample id="menu-surface-variants" title="A results list that looks like a Menu">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { menuItemVariants, menuPanelVariants } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      template: \`
        <ul role="listbox" [class]="panel">
          @for (person of people; track person) {
            <li role="option" [class]="item">{{ person }}</li>
          }
        </ul>
      \`,
    })
    export class SampleComponent {
      protected readonly people = ["Alice", "Bob", "Carol"];
      protected readonly panel = menuPanelVariants({ class: "max-h-60 overflow-auto" });
      protected readonly item = menuItemVariants();
    }
    \`\`\`
  </Lang>
</CodeSample>

A row that is the current one is tinted like a hovered item: \`data-active="true"\` for the Menu's own roving items and for
the options of an \`@angular/aria\` listbox (which mark the current row that way), \`aria-selected="true"\` for a listbox written
by hand following the APG.

## Options [#options]

<TypeTable
  type="{
  wrap: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;Forwarded from @angular/aria/menu. Whether focus wraps from the last item back to the first, and vice versa.&#x22;,
  },
  typeaheadDelay: {
    type: &#x22;number&#x22;,
    default: &#x22;500&#x22;,
    description: &#x22;Forwarded from @angular/aria/menu. Delay (ms) before the typeahead search buffer clears.&#x22;,
  },
  placement: {
    type: &#x22;Placement&#x22;,
    default: '&#x22;bottom&#x22; (root) · &#x22;right-start&#x22; (SubMenu)',
    description: &#x22;Forwarded from PopoverDirective. Any @floating-ui/dom placement; flips/shifts on collision.&#x22;,
  },
  offset: { type: &#x22;number&#x22;, default: &#x22;4&#x22;, description: &#x22;Forwarded from PopoverDirective. Distance in pixels between trigger and menu.&#x22; },
  class: { type: &#x22;string&#x22;, description: &#x22;Additional Tailwind classes, merged via cn().&#x22; },
}"
/>

\`itemSelected\` emits the selected \`MenuItem\`'s \`value\` — never emitted by an item that only opens a submenu.
Because the output is exposed through a host directive, Angular does not infer its generic type from the
template: type the handler's parameter explicitly to constrain it.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="[menuTrigger]=&#x22;menu&#x22; fails to type-check">
    The template reference must use the \`exportAs\` form — \`#menu="menu"\` — not a bare \`#menu\`. Without it, Angular
    types the reference as the host \`HTMLElement\` instead of \`MenuComponent\`, which is what \`[menuTrigger]\` and
    \`.popover\` both need.
  </Accordion>

  <Accordion title="[submenu]=&#x22;moreSub&#x22; fails to type-check">
    The reference on \`<SubMenu>\` must be \`#moreSub="ngMenu"\`, **not** \`="submenu"\`. \`[submenu]\` on \`MenuItem\`
    expects the underlying \`@angular/aria\` \`Menu\` directive instance — exported as \`ngMenu\` — not the
    \`SubMenuComponent\` wrapper, which is what \`="submenu"\` would give you instead.
  </Accordion>

  <Accordion title="A checkbox/switch inside a MenuItem breaks keyboard navigation">
    Putting an interactive control **inside** a \`MenuItem\` is invalid ARIA and takes that control out of the
    menu's own roving focus — clicking it may also close the menu on every toggle. Use
    \`role="menuitemcheckbox"\`/\`"menuitemradio"\` plus the \`checked\` input on \`MenuItem\` itself instead, with a
    \`presentational\` \`Switch\`/\`Checkbox\` as illustration only — see
    [Checkable items](#checkable-items--no-control-inside-a-menuitem) above.
  </Accordion>

  <Accordion title="A closed submenu still renders inline">
    \`SubMenu\`'s host relies on a \`data-[visible=false]:hidden\` utility to hide itself when closed. Overriding
    \`class\` with a \`display\` utility (\`flex\`, \`block\`, …) on \`<SubMenu>\` drops that variant unless you keep it or
    an equivalent rule — the panel then lays out inline even while closed.
  </Accordion>

  <Accordion title="Two menus, and a raw @angular/aria Menu underneath — same names, different layer">
    \`atomic-ui\`'s legacy \`Menu\`/\`MenuContent\`/\`MenuItem\` docs describe an older implementation, but on this branch
    \`Menu\` has already been fully migrated to Galactik across \`@sinequa/atomic-angular\` — there is no active
    duplicate to reconcile here, unlike \`Sheet\` and \`Popover\`. Any remaining \`atomic-ui\` \`Menu\` reference you find
    is historical.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Popover" href="/galactik/overlay/popover">
    The positioning primitive Menu is built on — reach for it directly for content that isn't a list of actions.
  </Card>

  <Card title="Dialog" href="/galactik/overlay/dialog">
    A modal window with the same imperative call/result API, for content heavier than a menu.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:'A dropdown of actions, a "kebab" row menu, a nested settings menu — `Menu` composes `MenuItem`s (with optional\nnested `SubMenu`s) inside `MenuContent`, wired to a trigger with `MenuTriggerDirective`. It is itself a\npopover — opening, positioning, dismissal and focus restoration all come from the same native Popover API\nPopover is built on, applied as a host directive, so there is no `<div popover>` wrapper to\nwrite yourself.'},{heading:void 0,content:'A menu\'s items are not each individually tabbable: `Tab` leaves the whole menu in one step, and `↓`/`↑`/`Home`/\n`End` move a single "active" focus between items instead. This is the ARIA **menu** pattern, and\n`@angular/aria/menu` implements all of it — the roving focus, the keyboard navigation, and typeahead — so\n`Menu` only has to compose the pieces.'},{heading:`minimal-example`,content:'`[menuTrigger]="menu"` wires `popovertarget`, `aria-haspopup="menu"` and a reactive `aria-expanded` onto the\nbutton — no manual `id` to invent or keep in sync. See Pitfalls for the one thing this example\nwould silently break without: the `#menu="menu"` export form.'},{heading:`how-it-works`,content:"`Menu` applies two host directives rather than wrapping either: `@angular/aria`'s `Menu` (roving focus,\nkeyboard navigation, typeahead, the `itemSelected` output) and this library's own `PopoverDirective`\n(positioning, native show/close, the `state` signal). Selecting a non-submenu item closes the popover; opening\na submenu never bubbles into that same close path, so the root stays open while a submenu is showing."},{heading:`how-it-works`,content:"`itemSelected` bound only on the root `<Menu>` still fires for an item selected several `SubMenu` levels deep —\nselection bubbles all the way up, so there is never a reason to bind a handler on every nested level."},{heading:`grouping-items-with-a-separator`,content:'`MenuContent` accepts arbitrary projected content — group items visually with `role="group"` + a heading span,\nseparated by a `.dialog-sep` marker div (both pre-styled).'},{heading:`grouping-items-with-a-separator`,content:'`[disabled]="true"` excludes an item from keyboard navigation and selection. `.heading` spans and `role="group"`\nwrappers are not focusable and are skipped by the roving navigation.'},{heading:`nested-submenus`,content:"Nest a `<SubMenu>` as a **sibling** of the `<MenuItem>` that opens it — never a child — and wire the two\ntogether with `[submenu]`. Submenus can be nested arbitrarily deep by repeating the pattern."},{heading:`nested-submenus`,content:"Do **not** add a `<MenuContent>` inside `<SubMenu>` — it is already implicit in the component's own template.\nCustomize a submenu's side with `placement` (defaults to `\"right-start\"`, and flips/shifts with Floating UI\nlike the root popover does)."},{heading:`checkable-items--no-control-inside-a-menuitem`,content:'A menu entry that toggles a state cannot put a control (a checkbox, a switch) **inside** a `MenuItem`: a\n`menuitem` containing an interactive control is invalid ARIA, and it would leave that control out of the\nmenu\'s own keyboard navigation. The ARIA APG answer is for the item itself to carry the role and the\nstate — supported through `role="menuitemcheckbox"`/`"menuitemradio"` plus a `checked` input, which also stops\nthe menu from closing when such an item is picked, so several options can be toggled in a row.'},{heading:`checkable-items--no-control-inside-a-menuitem`,content:"The state stays owned by the host: the item emits its `value` through `itemSelected` as usual, the host flips\nits own signal, and `checked`/the projected `Switch` reflect it back. `presentational` on `Switch` makes its\nown `<input>` `inert` — out of the keyboard path and the accessibility tree, since the `MenuItem` itself is\nalready the interactive element the switch merely illustrates."},{heading:`right-click--context-menu`,content:"`[menuTrigger]` only sets `popovertarget` — the native browser auto-invoke for that attribute only applies to\n`<button>`, so a plain element needs to open the menu imperatively, e.g. on `contextmenu`."},{heading:`right-click--context-menu`,content:"`MenuComponent` exposes its underlying `PopoverDirective` through the public `popover` property\n(`menu.popover.show()`/`.close()`/`.toggle()`/`.state()`), which is what makes this kind of imperative control\npossible."},{heading:`give-another-panel-the-menus-look`,content:"A panel that is not a `Menu` — a listbox of search results, a custom popover — can wear the same surface through the\nclass helpers the `Menu` itself is built from: `menuPanelVariants()` (rounded, shadowed, padded panel),\n`menuItemVariants()` (a row, with hover, active and disabled states), `menuContentVariants()` and\n`menuSeparatorVariants()`. They only return class names; the behaviour — roles, keyboard, positioning — stays yours."},{heading:`give-another-panel-the-menus-look`,content:'A row that is the current one is tinted like a hovered item: `data-active="true"` for the Menu\'s own roving items and for\nthe options of an `@angular/aria` listbox (which mark the current row that way), `aria-selected="true"` for a listbox written\nby hand following the APG.'},{heading:`options`,content:`<TypeTable
  type="{
  wrap: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;Forwarded from @angular/aria/menu. Whether focus wraps from the last item back to the first, and vice versa.&#x22;,
  },
  typeaheadDelay: {
    type: &#x22;number&#x22;,
    default: &#x22;500&#x22;,
    description: &#x22;Forwarded from @angular/aria/menu. Delay (ms) before the typeahead search buffer clears.&#x22;,
  },
  placement: {
    type: &#x22;Placement&#x22;,
    default: '&#x22;bottom&#x22; (root) · &#x22;right-start&#x22; (SubMenu)',
    description: &#x22;Forwarded from PopoverDirective. Any @floating-ui/dom placement; flips/shifts on collision.&#x22;,
  },
  offset: { type: &#x22;number&#x22;, default: &#x22;4&#x22;, description: &#x22;Forwarded from PopoverDirective. Distance in pixels between trigger and menu.&#x22; },
  class: { type: &#x22;string&#x22;, description: &#x22;Additional Tailwind classes, merged via cn().&#x22; },
}"
/>`},{heading:`options`,content:"`itemSelected` emits the selected `MenuItem`'s `value` — never emitted by an item that only opens a submenu.\nBecause the output is exposed through a host directive, Angular does not infer its generic type from the\ntemplate: type the handler's parameter explicitly to constrain it."},{heading:`pitfalls`,content:'The template reference must use the `exportAs` form — `#menu="menu"` — not a bare `#menu`. Without it, Angular\ntypes the reference as the host `HTMLElement` instead of `MenuComponent`, which is what `[menuTrigger]` and\n`.popover` both need.'},{heading:`pitfalls`,content:'The reference on `<SubMenu>` must be `#moreSub="ngMenu"`, **not** `="submenu"`. `[submenu]` on `MenuItem`\nexpects the underlying `@angular/aria` `Menu` directive instance — exported as `ngMenu` — not the\n`SubMenuComponent` wrapper, which is what `="submenu"` would give you instead.'},{heading:`pitfalls`,content:'Putting an interactive control **inside** a `MenuItem` is invalid ARIA and takes that control out of the\nmenu\'s own roving focus — clicking it may also close the menu on every toggle. Use\n`role="menuitemcheckbox"`/`"menuitemradio"` plus the `checked` input on `MenuItem` itself instead, with a\n`presentational` `Switch`/`Checkbox` as illustration only — see\nCheckable items above.'},{heading:`pitfalls`,content:"`SubMenu`'s host relies on a `data-[visible=false]:hidden` utility to hide itself when closed. Overriding\n`class` with a `display` utility (`flex`, `block`, …) on `<SubMenu>` drops that variant unless you keep it or\nan equivalent rule — the panel then lays out inline even while closed."},{heading:`pitfalls`,content:"`atomic-ui`'s legacy `Menu`/`MenuContent`/`MenuItem` docs describe an older implementation, but on this branch\n`Menu` has already been fully migrated to Galactik across `@sinequa/atomic-angular` — there is no active\nduplicate to reconcile here, unlike `Sheet` and `Popover`. Any remaining `atomic-ui` `Menu` reference you find\nis historical."},{heading:`whats-next`,content:`The positioning primitive Menu is built on — reach for it directly for content that isn't a list of actions.`},{heading:`whats-next`,content:`A modal window with the same imperative call/result API, for content heavier than a menu.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`grouping-items-with-a-separator`,content:`Grouping items, with a separator`},{id:`nested-submenus`,content:`Nested submenus`},{id:`checkable-items--no-control-inside-a-menuitem`,content:"Checkable items — no control inside a `menuitem`"},{id:`right-click--context-menu`,content:`Right-click / context menu`},{id:`give-another-panel-the-menus-look`,content:`Give another panel the Menu's look`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#grouping-items-with-a-separator`,title:(0,n.jsx)(n.Fragment,{children:`Grouping items, with a separator`})},{depth:3,url:`#nested-submenus`,title:(0,n.jsx)(n.Fragment,{children:`Nested submenus`})},{depth:3,url:`#checkable-items--no-control-inside-a-menuitem`,title:(0,n.jsxs)(n.Fragment,{children:[`Checkable items — no control inside a `,(0,n.jsx)(`code`,{children:`menuitem`})]})},{depth:3,url:`#right-click--context-menu`,title:(0,n.jsx)(n.Fragment,{children:`Right-click / context menu`})},{depth:3,url:`#give-another-panel-the-menus-look`,title:(0,n.jsx)(n.Fragment,{children:`Give another panel the Menu's look`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,TypeTable:f}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`A dropdown of actions, a "kebab" row menu, a nested settings menu — `,(0,n.jsx)(t.code,{children:`Menu`}),` composes `,(0,n.jsx)(t.code,{children:`MenuItem`}),`s (with optional
nested `,(0,n.jsx)(t.code,{children:`SubMenu`}),`s) inside `,(0,n.jsx)(t.code,{children:`MenuContent`}),`, wired to a trigger with `,(0,n.jsx)(t.code,{children:`MenuTriggerDirective`}),`. It is itself a
popover — opening, positioning, dismissal and focus restoration all come from the same native Popover API
`,(0,n.jsx)(t.a,{href:`/galactik/overlay/popover`,children:`Popover`}),` is built on, applied as a host directive, so there is no `,(0,n.jsx)(t.code,{children:`<div popover>`}),` wrapper to
write yourself.`]}),`
`,(0,n.jsx)(a,{title:`Concept — roving focus`,children:(0,n.jsxs)(t.p,{children:[`A menu's items are not each individually tabbable: `,(0,n.jsx)(t.code,{children:`Tab`}),` leaves the whole menu in one step, and `,(0,n.jsx)(t.code,{children:`↓`}),`/`,(0,n.jsx)(t.code,{children:`↑`}),`/`,(0,n.jsx)(t.code,{children:`Home`}),`/
`,(0,n.jsx)(t.code,{children:`End`}),` move a single "active" focus between items instead. This is the ARIA `,(0,n.jsx)(t.strong,{children:`menu`}),` pattern, and
`,(0,n.jsx)(t.code,{children:`@angular/aria/menu`}),` implements all of it — the roving focus, the keyboard navigation, and typeahead — so
`,(0,n.jsx)(t.code,{children:`Menu`}),` only has to compose the pieces.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`menu-basic`,title:`A kebab-style contextual menu`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  MenuComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  MenuContentComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  MenuItemComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  MenuTriggerDirective,`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`} `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [MenuComponent, MenuContentComponent, MenuItemComponent, MenuTriggerDirective],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button [menuTrigger]="menu">Options</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <Menu #menu="menu" (itemSelected)="onSelect($event)">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <MenuContent>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <MenuItem value="edit">Edit</MenuItem>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <MenuItem value="duplicate">Duplicate</MenuItem>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <MenuItem value="delete">Delete</MenuItem>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </MenuContent>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </Menu>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` onSelect`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`value`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Selected item:"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, value);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`[menuTrigger]="menu"`}),` wires `,(0,n.jsx)(t.code,{children:`popovertarget`}),`, `,(0,n.jsx)(t.code,{children:`aria-haspopup="menu"`}),` and a reactive `,(0,n.jsx)(t.code,{children:`aria-expanded`}),` onto the
button — no manual `,(0,n.jsx)(t.code,{children:`id`}),` to invent or keep in sync. See `,(0,n.jsx)(t.a,{href:`#pitfalls`,children:`Pitfalls`}),` for the one thing this example
would silently break without: the `,(0,n.jsx)(t.code,{children:`#menu="menu"`}),` export form.`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Menu`}),` applies two host directives rather than wrapping either: `,(0,n.jsx)(t.code,{children:`@angular/aria`}),`'s `,(0,n.jsx)(t.code,{children:`Menu`}),` (roving focus,
keyboard navigation, typeahead, the `,(0,n.jsx)(t.code,{children:`itemSelected`}),` output) and this library's own `,(0,n.jsx)(t.code,{children:`PopoverDirective`}),`
(positioning, native show/close, the `,(0,n.jsx)(t.code,{children:`state`}),` signal). Selecting a non-submenu item closes the popover; opening
a submenu never bubbles into that same close path, so the root stays open while a submenu is showing.`]}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 457.830375 778.5" width="457.830375" height="778.5" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="Trigger" data-to="MenuHost" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="popovertarget" points="138.11587499999996,614.2 138.11587499999996,706.5 179.54995833333328,706.5 179.54995833333328,730.5" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="MenuHost" data-to="Content" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="138.8667083333333,730.5 138.8667083333333,718.5 77.2984583333333,718.5 77.2984583333333,307 230.15374999999997,307 230.15374999999997,44.900000000000006" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Content" data-to="Item1" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="260.0925,44.900000000000006 260.0925,68.9 192.292375,68.9 192.292375,331" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Content" data-to="Item2" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="260.0925,44.900000000000006 260.0925,68.9 357.83137500000004,68.9 357.83137500000004,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Item2" data-to="Sub" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="submenu" points="357.831375,129.8 357.831375,246.10000000000002" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Sub" data-to="SubItem" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="357.831375,283 357.831375,331" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Item1" data-to="ItemSelected" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="select" points="192.292375,367.9 192.292375,472.20000000000005 253.3952083333333,472.20000000000005 253.3952083333333,484.20000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="SubItem" data-to="ItemSelected" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="select, bubbles up" points="357.831375,367.9 357.831375,472.20000000000005 296.7285416666666,472.20000000000005 296.7285416666666,484.20000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="ItemSelected" data-to="MenuHost" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="closes the root" points="275.061875,614.2 275.061875,718.5 220.2332083333333,718.5 220.2332083333333,730.5" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Trigger" data-to="MenuHost" data-label="popovertarget">
  <rect x="95.11587499999995" y="657.2" width="85.36600000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="137.79887499999995" y="672.35" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">popovertarget</text>
</g>
<g class="edge-label" data-from="Item2" data-to="Sub" data-label="submenu">
  <rect x="327.331375" y="172.8" width="60.418000000000006" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="357.540375" y="187.95000000000002" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">submenu</text>
</g>
<g class="edge-label" data-from="Item1" data-to="ItemSelected" data-label="select">
  <rect x="168.792375" y="410.9000000000001" width="46.162000000000006" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="191.873375" y="426.05000000000007" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">select</text>
</g>
<g class="edge-label" data-from="SubItem" data-to="ItemSelected" data-label="select, bubbles up">
  <rect x="306.831375" y="410.9000000000001" width="101.99800000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="357.830375" y="426.05000000000007" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">select, bubbles up</text>
</g>
<g class="edge-label" data-from="ItemSelected" data-to="MenuHost" data-label="closes the root">
  <rect x="231.56187499999996" y="657.2" width="86.55400000000003" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="274.838875" y="672.35" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">closes the root</text>
</g>
<g class="node" data-id="Button" data-label="&quot;button [menuTrigger" data-shape="rectangle">
  <rect x="8" y="246.10000000000002" width="164.21499999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="90.10749999999999" y="264.55" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">&quot;button [menuTrigger</text>
</g>
<g class="node" data-id="Trigger" data-label="Trigger" data-shape="rectangle">
  <rect x="94.16987499999996" y="577.3000000000001" width="87.892" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="138.11587499999996" y="595.7500000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Trigger</text>
</g>
<g class="node" data-id="MenuHost" data-label="Menu (popover host)" data-shape="subroutine">
  <rect x="98.18345833333328" y="730.5" width="162.73300000000003" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="106.18345833333328" y1="730.5" x2="106.18345833333328" y2="767.4" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="252.9164583333333" y1="730.5" x2="252.9164583333333" y2="767.4" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="179.54995833333328" y="748.95" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Menu (popover host)</text>
</g>
<g class="node" data-id="Content" data-label="MenuContent" data-shape="rectangle">
  <rect x="200.21499999999997" y="8" width="119.755" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="260.0925" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">MenuContent</text>
</g>
<g class="node" data-id="Item1" data-label="MenuItem" data-shape="rectangle">
  <rect x="143.52987499999998" y="331" width="97.525" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="192.292375" y="349.45" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">MenuItem</text>
</g>
<g class="node" data-id="Item2" data-label="MenuItem with submenu" data-shape="rectangle">
  <rect x="269.05487500000004" y="92.9" width="177.55299999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="357.83137500000004" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">MenuItem with submenu</text>
</g>
<g class="node" data-id="Sub" data-label="SubMenu" data-shape="rectangle">
  <rect x="308.32787499999995" y="246.10000000000002" width="99.007" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="357.831375" y="264.55" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">SubMenu</text>
</g>
<g class="node" data-id="SubItem" data-label="MenuItem" data-shape="rectangle">
  <rect x="309.068875" y="331" width="97.525" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="357.831375" y="349.45" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">MenuItem</text>
</g>
<g class="node" data-id="ItemSelected" data-label="itemSelected" data-shape="circle">
  <circle cx="275.061875" cy="549.2" r="65" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="275.061875" y="549.2" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">itemSelected</text>
</g>
</svg>`,chart:`flowchart TD
    Button["button [menuTrigger]"] -- click/Enter/Space --> Trigger[MenuTriggerDirective]
    Trigger -- popovertarget --> MenuHost[["Menu (popover host)"]]
    MenuHost --> Content[MenuContent]
    Content --> Item1[MenuItem]
    Content --> Item2["MenuItem with submenu"]
    Item2 -- submenu --> Sub[SubMenu]
    Sub --> SubItem[MenuItem]
    Item1 -- select --> ItemSelected(("itemSelected"))
    SubItem -- select, bubbles up --> ItemSelected
    ItemSelected -- closes the root --> MenuHost`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`itemSelected`}),` bound only on the root `,(0,n.jsx)(t.code,{children:`<Menu>`}),` still fires for an item selected several `,(0,n.jsx)(t.code,{children:`SubMenu`}),` levels deep —
selection bubbles all the way up, so there is never a reason to bind a handler on every nested level.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`grouping-items-with-a-separator`,children:`Grouping items, with a separator`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`MenuContent`}),` accepts arbitrary projected content — group items visually with `,(0,n.jsx)(t.code,{children:`role="group"`}),` + a heading span,
separated by a `,(0,n.jsx)(t.code,{children:`.dialog-sep`}),` marker div (both pre-styled).`]}),`
`,(0,n.jsx)(c,{id:`menu-grouped`,title:`Grouped file/edit actions`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`grouped-menu.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { MenuComponent, MenuContentComponent, MenuItemComponent, MenuTriggerDirective } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [MenuComponent, MenuContentComponent, MenuItemComponent, MenuTriggerDirective],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button [menuTrigger]="menu">File</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <Menu #menu="menu" (itemSelected)="onSelect($event)">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <MenuContent>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <span id="file-label" class="heading">FILE</span>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <div role="group" aria-labelledby="file-label">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <MenuItem value="new">New</MenuItem>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <MenuItem value="open">Open</MenuItem>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </div>`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <div class="dialog-sep"></div>`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <span id="edit-label" class="heading">EDIT</span>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <div role="group" aria-labelledby="edit-label">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <MenuItem value="undo">Undo</MenuItem>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <MenuItem value="redo" [disabled]="true">Redo</MenuItem>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </div>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </MenuContent>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </Menu>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` onSelect`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`value`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Selected:"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, value);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`[disabled]="true"`}),` excludes an item from keyboard navigation and selection. `,(0,n.jsx)(t.code,{children:`.heading`}),` spans and `,(0,n.jsx)(t.code,{children:`role="group"`}),`
wrappers are not focusable and are skipped by the roving navigation.`]}),`
`,(0,n.jsx)(t.h3,{id:`nested-submenus`,children:`Nested submenus`}),`
`,(0,n.jsxs)(t.p,{children:[`Nest a `,(0,n.jsx)(t.code,{children:`<SubMenu>`}),` as a `,(0,n.jsx)(t.strong,{children:`sibling`}),` of the `,(0,n.jsx)(t.code,{children:`<MenuItem>`}),` that opens it — never a child — and wire the two
together with `,(0,n.jsx)(t.code,{children:`[submenu]`}),`. Submenus can be nested arbitrarily deep by repeating the pattern.`]}),`
`,(0,n.jsx)(c,{id:`menu-submenu`,title:`A submenu, one level deep`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`submenu.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  MenuComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  MenuContentComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  MenuItemComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  MenuTriggerDirective,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  SubMenuComponent,`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`} `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [MenuComponent, MenuContentComponent, MenuItemComponent, MenuTriggerDirective, SubMenuComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button [menuTrigger]="menu">Open</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <Menu #menu="menu" (itemSelected)="onSelect($event)">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <MenuContent>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <MenuItem value="copy">Copy</MenuItem>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <MenuItem value="more" [submenu]="moreSub">More…</MenuItem>`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <SubMenu #moreSub="ngMenu">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <MenuItem value="rename">Rename</MenuItem>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <MenuItem value="delete">Delete</MenuItem>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </SubMenu>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </MenuContent>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </Menu>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` onSelect`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`value`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Selected item:"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, value);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Do `,(0,n.jsx)(t.strong,{children:`not`}),` add a `,(0,n.jsx)(t.code,{children:`<MenuContent>`}),` inside `,(0,n.jsx)(t.code,{children:`<SubMenu>`}),` — it is already implicit in the component's own template.
Customize a submenu's side with `,(0,n.jsx)(t.code,{children:`placement`}),` (defaults to `,(0,n.jsx)(t.code,{children:`"right-start"`}),`, and flips/shifts with Floating UI
like the root popover does).`]}),`
`,(0,n.jsxs)(t.h3,{id:`checkable-items--no-control-inside-a-menuitem`,children:[`Checkable items — no control inside a `,(0,n.jsx)(t.code,{children:`menuitem`})]}),`
`,(0,n.jsxs)(t.p,{children:[`A menu entry that toggles a state cannot put a control (a checkbox, a switch) `,(0,n.jsx)(t.strong,{children:`inside`}),` a `,(0,n.jsx)(t.code,{children:`MenuItem`}),`: a
`,(0,n.jsx)(t.code,{children:`menuitem`}),` containing an interactive control is invalid ARIA, and it would leave that control out of the
menu's own keyboard navigation. The ARIA APG answer is for the item itself to carry the role and the
state — supported through `,(0,n.jsx)(t.code,{children:`role="menuitemcheckbox"`}),`/`,(0,n.jsx)(t.code,{children:`"menuitemradio"`}),` plus a `,(0,n.jsx)(t.code,{children:`checked`}),` input, which also stops
the menu from closing when such an item is picked, so several options can be toggled in a row.`]}),`
`,(0,n.jsx)(c,{id:`menu-checkable`,title:`A toggleable option in a menu`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`view-menu.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  MenuComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  MenuContentComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  MenuItemComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  MenuTriggerDirective,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  SwitchComponent,`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`} `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [MenuComponent, MenuContentComponent, MenuItemComponent, MenuTriggerDirective, SwitchComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button [menuTrigger]="menu">View</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <Menu #menu="menu">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <MenuContent>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <MenuItem value="minimap" role="menuitemcheckbox" [checked]="minimap()" (click)="minimap.set(!minimap())">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <span class="label">Show minimap</span>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <Switch [checked]="minimap()" presentational />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </MenuItem>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </MenuContent>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </Menu>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` minimap`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`The state stays owned by the host: the item emits its `,(0,n.jsx)(t.code,{children:`value`}),` through `,(0,n.jsx)(t.code,{children:`itemSelected`}),` as usual, the host flips
its own signal, and `,(0,n.jsx)(t.code,{children:`checked`}),`/the projected `,(0,n.jsx)(t.code,{children:`Switch`}),` reflect it back. `,(0,n.jsx)(t.code,{children:`presentational`}),` on `,(0,n.jsx)(t.code,{children:`Switch`}),` makes its
own `,(0,n.jsx)(t.code,{children:`<input>`}),` `,(0,n.jsx)(t.code,{children:`inert`}),` — out of the keyboard path and the accessibility tree, since the `,(0,n.jsx)(t.code,{children:`MenuItem`}),` itself is
already the interactive element the switch merely illustrates.`]}),`
`,(0,n.jsx)(t.h3,{id:`right-click--context-menu`,children:`Right-click / context menu`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`[menuTrigger]`}),` only sets `,(0,n.jsx)(t.code,{children:`popovertarget`}),` — the native browser auto-invoke for that attribute only applies to
`,(0,n.jsx)(t.code,{children:`<button>`}),`, so a plain element needs to open the menu imperatively, e.g. on `,(0,n.jsx)(t.code,{children:`contextmenu`}),`.`]}),`
`,(0,n.jsx)(c,{id:`menu-context`,title:`Opening on right-click`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`context-menu.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { MenuComponent, MenuContentComponent, MenuItemComponent, MenuTriggerDirective } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [MenuComponent, MenuContentComponent, MenuItemComponent, MenuTriggerDirective],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [menuTrigger]="ctxMenu"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      role="button"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      tabindex="0"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      class="rounded-md border border-dashed p-8 text-center text-sm"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      (contextmenu)="onContextMenu($event, ctxMenu)">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      Right-click anywhere in this area`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <Menu #ctxMenu="menu" (itemSelected)="onSelect($event)">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <MenuContent>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <MenuItem value="copy">Copy</MenuItem>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <MenuItem value="paste">Paste</MenuItem>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </MenuContent>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </Menu>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` onContextMenu`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` MouseEvent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`menu`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` MenuComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    event.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`preventDefault`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    menu.popover.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`show`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` onSelect`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`value`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Selected:"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, value);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`MenuComponent`}),` exposes its underlying `,(0,n.jsx)(t.code,{children:`PopoverDirective`}),` through the public `,(0,n.jsx)(t.code,{children:`popover`}),` property
(`,(0,n.jsx)(t.code,{children:`menu.popover.show()`}),`/`,(0,n.jsx)(t.code,{children:`.close()`}),`/`,(0,n.jsx)(t.code,{children:`.toggle()`}),`/`,(0,n.jsx)(t.code,{children:`.state()`}),`), which is what makes this kind of imperative control
possible.`]}),`
`,(0,n.jsx)(t.h3,{id:`give-another-panel-the-menus-look`,children:`Give another panel the Menu's look`}),`
`,(0,n.jsxs)(t.p,{children:[`A panel that is not a `,(0,n.jsx)(t.code,{children:`Menu`}),` — a listbox of search results, a custom popover — can wear the same surface through the
class helpers the `,(0,n.jsx)(t.code,{children:`Menu`}),` itself is built from: `,(0,n.jsx)(t.code,{children:`menuPanelVariants()`}),` (rounded, shadowed, padded panel),
`,(0,n.jsx)(t.code,{children:`menuItemVariants()`}),` (a row, with hover, active and disabled states), `,(0,n.jsx)(t.code,{children:`menuContentVariants()`}),` and
`,(0,n.jsx)(t.code,{children:`menuSeparatorVariants()`}),`. They only return class names; the behaviour — roles, keyboard, positioning — stays yours.`]}),`
`,(0,n.jsx)(c,{id:`menu-surface-variants`,title:`A results list that looks like a Menu`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { menuItemVariants, menuPanelVariants } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <ul role="listbox" [class]="panel">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      @for (person of people; track person) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <li role="option" [class]="item">{{ person }}</li>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </ul>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` people`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Alice"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Bob"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Carol"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`];`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` panel`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` menuPanelVariants`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ class: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"max-h-60 overflow-auto"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` item`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` menuItemVariants`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`A row that is the current one is tinted like a hovered item: `,(0,n.jsx)(t.code,{children:`data-active="true"`}),` for the Menu's own roving items and for
the options of an `,(0,n.jsx)(t.code,{children:`@angular/aria`}),` listbox (which mark the current row that way), `,(0,n.jsx)(t.code,{children:`aria-selected="true"`}),` for a listbox written
by hand following the APG.`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(f,{type:{wrap:{type:`boolean`,default:`true`,description:`Forwarded from @angular/aria/menu. Whether focus wraps from the last item back to the first, and vice versa.`},typeaheadDelay:{type:`number`,default:`500`,description:`Forwarded from @angular/aria/menu. Delay (ms) before the typeahead search buffer clears.`},placement:{type:`Placement`,default:`"bottom" (root) · "right-start" (SubMenu)`,description:`Forwarded from PopoverDirective. Any @floating-ui/dom placement; flips/shifts on collision.`},offset:{type:`number`,default:`4`,description:`Forwarded from PopoverDirective. Distance in pixels between trigger and menu.`},class:{type:`string`,description:`Additional Tailwind classes, merged via cn().`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`itemSelected`}),` emits the selected `,(0,n.jsx)(t.code,{children:`MenuItem`}),`'s `,(0,n.jsx)(t.code,{children:`value`}),` — never emitted by an item that only opens a submenu.
Because the output is exposed through a host directive, Angular does not infer its generic type from the
template: type the handler's parameter explicitly to constrain it.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`[menuTrigger]="menu" fails to type-check`,children:(0,n.jsxs)(t.p,{children:[`The template reference must use the `,(0,n.jsx)(t.code,{children:`exportAs`}),` form — `,(0,n.jsx)(t.code,{children:`#menu="menu"`}),` — not a bare `,(0,n.jsx)(t.code,{children:`#menu`}),`. Without it, Angular
types the reference as the host `,(0,n.jsx)(t.code,{children:`HTMLElement`}),` instead of `,(0,n.jsx)(t.code,{children:`MenuComponent`}),`, which is what `,(0,n.jsx)(t.code,{children:`[menuTrigger]`}),` and
`,(0,n.jsx)(t.code,{children:`.popover`}),` both need.`]})}),(0,n.jsx)(r,{title:`[submenu]="moreSub" fails to type-check`,children:(0,n.jsxs)(t.p,{children:[`The reference on `,(0,n.jsx)(t.code,{children:`<SubMenu>`}),` must be `,(0,n.jsx)(t.code,{children:`#moreSub="ngMenu"`}),`, `,(0,n.jsx)(t.strong,{children:`not`}),` `,(0,n.jsx)(t.code,{children:`="submenu"`}),`. `,(0,n.jsx)(t.code,{children:`[submenu]`}),` on `,(0,n.jsx)(t.code,{children:`MenuItem`}),`
expects the underlying `,(0,n.jsx)(t.code,{children:`@angular/aria`}),` `,(0,n.jsx)(t.code,{children:`Menu`}),` directive instance — exported as `,(0,n.jsx)(t.code,{children:`ngMenu`}),` — not the
`,(0,n.jsx)(t.code,{children:`SubMenuComponent`}),` wrapper, which is what `,(0,n.jsx)(t.code,{children:`="submenu"`}),` would give you instead.`]})}),(0,n.jsx)(r,{title:`A checkbox/switch inside a MenuItem breaks keyboard navigation`,children:(0,n.jsxs)(t.p,{children:[`Putting an interactive control `,(0,n.jsx)(t.strong,{children:`inside`}),` a `,(0,n.jsx)(t.code,{children:`MenuItem`}),` is invalid ARIA and takes that control out of the
menu's own roving focus — clicking it may also close the menu on every toggle. Use
`,(0,n.jsx)(t.code,{children:`role="menuitemcheckbox"`}),`/`,(0,n.jsx)(t.code,{children:`"menuitemradio"`}),` plus the `,(0,n.jsx)(t.code,{children:`checked`}),` input on `,(0,n.jsx)(t.code,{children:`MenuItem`}),` itself instead, with a
`,(0,n.jsx)(t.code,{children:`presentational`}),` `,(0,n.jsx)(t.code,{children:`Switch`}),`/`,(0,n.jsx)(t.code,{children:`Checkbox`}),` as illustration only — see
`,(0,n.jsx)(t.a,{href:`#checkable-items--no-control-inside-a-menuitem`,children:`Checkable items`}),` above.`]})}),(0,n.jsx)(r,{title:`A closed submenu still renders inline`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`SubMenu`}),`'s host relies on a `,(0,n.jsx)(t.code,{children:`data-[visible=false]:hidden`}),` utility to hide itself when closed. Overriding
`,(0,n.jsx)(t.code,{children:`class`}),` with a `,(0,n.jsx)(t.code,{children:`display`}),` utility (`,(0,n.jsx)(t.code,{children:`flex`}),`, `,(0,n.jsx)(t.code,{children:`block`}),`, …) on `,(0,n.jsx)(t.code,{children:`<SubMenu>`}),` drops that variant unless you keep it or
an equivalent rule — the panel then lays out inline even while closed.`]})}),(0,n.jsx)(r,{title:`Two menus, and a raw @angular/aria Menu underneath — same names, different layer`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`atomic-ui`}),`'s legacy `,(0,n.jsx)(t.code,{children:`Menu`}),`/`,(0,n.jsx)(t.code,{children:`MenuContent`}),`/`,(0,n.jsx)(t.code,{children:`MenuItem`}),` docs describe an older implementation, but on this branch
`,(0,n.jsx)(t.code,{children:`Menu`}),` has already been fully migrated to Galactik across `,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular`}),` — there is no active
duplicate to reconcile here, unlike `,(0,n.jsx)(t.code,{children:`Sheet`}),` and `,(0,n.jsx)(t.code,{children:`Popover`}),`. Any remaining `,(0,n.jsx)(t.code,{children:`atomic-ui`}),` `,(0,n.jsx)(t.code,{children:`Menu`}),` reference you find
is historical.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Popover`,href:`/galactik/overlay/popover`,children:(0,n.jsx)(t.p,{children:`The positioning primitive Menu is built on — reach for it directly for content that isn't a list of actions.`})}),(0,n.jsx)(o,{title:`Dialog`,href:`/galactik/overlay/dialog`,children:(0,n.jsx)(t.p,{children:`A modal window with the same imperative call/result API, for content heavier than a menu.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};