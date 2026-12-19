import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Multi-selection toolbar`,description:`A floating action bar that appears once the user has multi-selected documents — add to a collection, export, or attach to an AI assistant — backed by the shared SelectionStore.`,icon:`ListChecks`},i=`

\`<multi-selection-toolbar>\` is the bar that slides up from the bottom of the screen once the user has selected
more than one document — add them all to a collection, export them, or (when the app's assistant feature
allows it) attach them to an AI overview. It reads the current selection from \`SelectionStore\` and needs
nothing wired to know when to appear.

<Callout title="Concept — the two kinds of selection">
  \`SelectionStore\` holds two independent things: the single currently-**open** article (\`article\`), and the
  **multi-selection** (\`multiSelection\`, an \`Article[]\`) the toolbar acts on.
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="multi-selection-toolbar-basic" title="The toolbar, reacting to the shared selection store">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, inject } from "@angular/core";
    import { MultiSelectionToolbarComponent } from "@sinequa/atomic-angular";
    import { SelectionStore } from "@sinequa/atomic-angular";
    import type { Article } from "@sinequa/atomic";

    @Component({
      selector: "sample-component",
      imports: [MultiSelectionToolbarComponent],
      template: \`<multi-selection-toolbar variant="dark" />\`,
    })
    export class SampleComponent {
      private readonly selection = inject(SelectionStore);

      // Whatever UI lets the user tick rows calls this — a checkbox column, a
      // ctrl/shift-click handler — the toolbar itself has no selection UI of its own.
      protected toggle(article: Article) {
        this.selection.addArticleToMultiSelection(article);
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

The toolbar is invisible (\`opacity-0\`, translated off-screen) &#x2A;*and \`inert\`** whenever
\`SelectionStore.multiSelectCount()\` is zero — there is no \`hidden\`/\`shown\` input to manage yourself. \`inert\`
is what keeps its buttons out of the tab order while it cannot be seen.

## Keyboard and screen readers [#keyboard-and-screen-readers]

The bar is a \`role="toolbar"\` named by the \`multiSelectionToolbar.label\` key. Because it is \`inert\` while
empty, the lib cannot announce anything *from inside it*: a separate \`role="status"\` region renders the
selection count ("3 items selected") and nothing when the selection is empty.

Reaching the bar is the application's job, since the lib cannot know how a page lays out its zones. Use the
\`hint\` input to tell screen reader users how, on the **first** selection only:

\`\`\`html
<multi-selection-toolbar [hint]="'searchZones.selectionHint' | transloco" (cleared)="focusResults()" />
\`\`\`

\`Escape\` inside the bar clears the selection. The bar then becomes \`inert\` and drops the focus, so the
\`cleared\` output is where the page puts it back (for example on the results).

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 824.9209999999999 362.40000000000003&#x22; width=&#x22;824.9209999999999&#x22; height=&#x22;362.40000000000003&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;Host&#x22; data-to=&#x22;Store&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;addArticleToMultiSelection() / removeArticleFromMultiSelection()&#x22; points=&#x22;221.64950000000005,44.900000000000034 221.64950000000005,80.90000000000003 263.161,80.90000000000003 263.161,149.20000000000005 440.96799999999996,149.20000000000005 440.96799999999996,161.20000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Store&#x22; data-to=&#x22;Toolbar&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;multiSelectCount()&#x22; points=&#x22;473.31499999999994,161.20000000000005 473.31499999999994,149.20000000000005 477.845,149.20000000000005 477.845,80.90000000000003 470.3352,80.90000000000003 470.3352,44.900000000000006&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Toolbar&#x22; data-to=&#x22;AddDialog&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;Add to collection&#x22; points=&#x22;565.0684,44.900000000000006 565.0684,68.9 691.4649999999999,68.9 691.4649999999999,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Toolbar&#x22; data-to=&#x22;ExportDialog&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;Export&#x22; points=&#x22;422.9685999999999,44.900000000000006 422.9685999999999,68.90000000000003 73.435,68.90000000000003 73.435,161.20000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Toolbar&#x22; data-to=&#x22;Store&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;Add to AI overview&#x22; points=&#x22;517.7017999999999,44.900000000000006 517.7017999999999,80.9 588.685,80.9 588.685,149.2 505.6619999999999,149.2 505.6619999999999,161.20000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;AddDialog&#x22; data-to=&#x22;Clear&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;on remove (dialog-no)&#x22; points=&#x22;691.4649999999999,198.10000000000002 691.4649999999999,314.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Host&#x22; data-to=&#x22;Store&#x22; data-label=&#x22;addArticleToMultiSelection() / removeArticleFromMultiSelection()&#x22;>
  <rect x=&#x22;102.161&#x22; y=&#x22;87.90000000000003&#x22; width=&#x22;321.18399999999997&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;262.753&#x22; y=&#x22;103.05000000000004&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>addArticleToMultiSelection() / removeArticleFromMultiSelection()</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Store&#x22; data-to=&#x22;Toolbar&#x22; data-label=&#x22;multiSelectCount()&#x22;>
  <rect x=&#x22;427.345&#x22; y=&#x22;87.90000000000003&#x22; width=&#x22;100.81000000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;477.75000000000006&#x22; y=&#x22;103.05000000000004&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>multiSelectCount()</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Toolbar&#x22; data-to=&#x22;AddDialog&#x22; data-label=&#x22;Add to collection&#x22;>
  <rect x=&#x22;644.4649999999999&#x22; y=&#x22;87.9&#x22; width=&#x22;93.68200000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;691.3059999999999&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>Add to collection</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Toolbar&#x22; data-to=&#x22;ExportDialog&#x22; data-label=&#x22;Export&#x22;>
  <rect x=&#x22;48.435&#x22; y=&#x22;87.90000000000003&#x22; width=&#x22;49.726000000000006&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;73.298&#x22; y=&#x22;103.05000000000004&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>Export</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Toolbar&#x22; data-to=&#x22;Store&#x22; data-label=&#x22;Add to AI overview&#x22;>
  <rect x=&#x22;536.685&#x22; y=&#x22;87.9&#x22; width=&#x22;103.78000000000003&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;588.5749999999999&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>Add to AI overview</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;AddDialog&#x22; data-to=&#x22;Clear&#x22; data-label=&#x22;on remove (dialog-no)&#x22;>
  <rect x=&#x22;631.9649999999999&#x22; y=&#x22;241.1&#x22; width=&#x22;118.03600000000003&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;690.983&#x22; y=&#x22;256.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>on remove (dialog-no)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Host&#x22; data-label=&#x22;Host app&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;175.11000000000004&#x22; y=&#x22;8.000000000000028&#x22; width=&#x22;93.07900000000001&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;221.64950000000005&#x22; y=&#x22;26.45000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Host app</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Store&#x22; data-label=&#x22;SelectionStore&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;408.621&#x22; y=&#x22;161.20000000000005&#x22; width=&#x22;129.388&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;473.315&#x22; y=&#x22;179.65000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>SelectionStore</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Toolbar&#x22; data-label=&#x22;MultiSelectionToolbarComponent&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;375.602&#x22; y=&#x22;8&#x22; width=&#x22;236.833&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;494.01849999999996&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>MultiSelectionToolbarComponent</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;AddDialog&#x22; data-label=&#x22;AddToCollection.call(multiSelection)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;566.009&#x22; y=&#x22;161.2&#x22; width=&#x22;250.9119999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;691.4649999999999&#x22; y=&#x22;179.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>AddToCollection.call(multiSelection)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;ExportDialog&#x22; data-label=&#x22;Export.call(ids)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;161.20000000000005&#x22; width=&#x22;130.87&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;73.435&#x22; y=&#x22;179.65000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Export.call(ids)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Clear&#x22; data-label=&#x22;clearMultiSelection()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;610.0985&#x22; y=&#x22;314.40000000000003&#x22; width=&#x22;162.73300000000003&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;691.4649999999999&#x22; y=&#x22;332.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>clearMultiSelection()</text>
</g>
</svg>"
  chart="flowchart TD
    Host[&#x22;Host app&#x22;] -- &#x22;addArticleToMultiSelection() / removeArticleFromMultiSelection()&#x22; --> Store[&#x22;SelectionStore&#x22;]
    Store -- &#x22;multiSelectCount()&#x22; --> Toolbar[&#x22;MultiSelectionToolbarComponent&#x22;]
    Toolbar -- &#x22;Add to collection&#x22; --> AddDialog[&#x22;AddToCollection.call(multiSelection)&#x22;]
    Toolbar -- &#x22;Export&#x22; --> ExportDialog[&#x22;Export.call(ids)&#x22;]
    Toolbar -- &#x22;Add to AI overview&#x22; --> Store
    AddDialog -- &#x22;on remove (dialog-no)&#x22; --> Clear[&#x22;clearMultiSelection()&#x22;]"
/>

"Add to collection" reuses the same [\`AddToCollection\`](/atomic-angular/collections-and-labels/collections#adding-the-current-selection-to-a-collection)
callable a single-document flow would call, passed the whole \`multiSelection\` array at once — the dialog
already accepts one article or an array. If every selected document ends up removed from the target collection
(the dialog resolves \`"dialog-no"\`), the toolbar clears the selection on the assumption the user is done with
it.

## The floating variant [#the-floating-variant]

\`variant="floating"\` is the lexiQ layout: no bar, but detached galactik buttons in the bottom-right corner of
the window — "Add to collection" (accent), "Export" and the optional AI action (secondary). It shows no count:
the page that renders the checkboxes already does.

\`\`\`html
<multi-selection-toolbar variant="floating" (cleared)="focusResults()" (addedToCollection)="leaveSelectionMode()" />
\`\`\`

"Add to collection" opens \`AddToCollectionPanel\` in a popover anchored to the button, instead of the dialog:

* each collection has one button — \`+\` adds the selected documents, \`✓\` means they are all there (clicking it
  removes them); a collection that holds only part of them keeps the \`+\` and says so under its name;
* "New collection" opens a name field at the top of the list, which stays on screen, dimmed (a taken name is
  refused as it is typed; Escape goes back to the list, a second Escape closes the panel). The collection is
  created empty and appears at the top of the list, highlighted, with the focus on its \`+\`;
* every change is saved at once. After an addition the header confirms it, the panel closes about a second
  later, the selection is emptied (\`cleared\` fires) and then \`addedToCollection\` fires with the collection's
  name — the place to leave a "selection mode".

The panel is exported on its own (\`AddToCollectionPanelComponent\`, outputs \`done\`, \`changed\`,
\`closeRequested\`) for a host that wants it somewhere else, in a sheet for example.

## Options [#options]

<TypeTable
  type="{
  class: { type: &#x22;string&#x22;, default: '&#x22;&#x22;', description: &#x22;Additional CSS classes merged into the computed variant classes.&#x22; },
  variant: { type: '&#x22;dark&#x22; | &#x22;light&#x22; | &#x22;glassy&#x22; | &#x22;floating&#x22;', default: '&#x22;dark&#x22;', description: &#x22;Visual style. dark, light and glassy: one bar at the bottom centre of the window. floating: detached buttons in the bottom-right corner, with the collection panel.&#x22; },
  allowAI: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Opt-in of the host app for the \\&#x22;Add to AI overview\\&#x22; action. Set it to true only if the app embeds an assistant that reads SelectionStore.assistantIdsToAttach — the lib cannot tell whether one exists.&#x22; },
  hint: { type: &#x22;string&#x22;, description: &#x22;Appended to the screen reader announcement on the first selection only (e.g. how to reach the bar). Omitted by default: the lib assumes no shortcut.&#x22; },
  cleared: { type: &#x22;OutputEmitterRef<void>&#x22;, description: &#x22;Fires when the selection is emptied from the bar (the count button or Escape). Restore the focus here — the bar goes inert.&#x22; },
  updatedCollections: { type: &#x22;OutputEmitterRef<void>&#x22;, description: &#x22;Fires once AddToCollection resolves with an actual add or remove (not on a plain dismiss). floating: once the panel closes after any saved change.&#x22; },
  addedToCollection: { type: &#x22;OutputEmitterRef<string>&#x22;, description: &#x22;floating only: the selection has been filed in the named collection; the panel has closed and the selection has been emptied.&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The &#x22;Add to AI overview&#x22; action never appears">
    Three conditions must all hold: the host passes \`[allowAI]="true"\` (it is \`false\` by default, because the lib
    cannot know whether the app embeds an assistant), \`AppStore.isAssistantAllowed()\` is true for the instance
    (a \`defaultValues.service_id\` is configured), and that instance has \`modeSettings.enabledUserInput\` set. The
    instance is resolved as \`<app-name>-search-results-assistant\` (or plain \`search-results-assistant\`, depending on
    \`appFeatures.features.assistant.usePrefixName\`). Check them in that order before assuming the button is broken.
  </Accordion>

  <Accordion title="Exporting a selection made in several searches gives several files">
    The selection survives a new search, and the server exports only the selected ids that the query it receives also
    returns. When the query allows an empty search (\`allowEmptySearch\`), the export sends the bare query name and one
    file holds everything. When it does not, a bare query returns nothing, so \`SelectionStore\` remembers the query
    active when each document was selected (\`multiSelectionQueries\`, filled by \`addArticleToMultiSelection()\`) and the
    export runs once per search: the export dialog shows a notice with the number of files beforehand, and \`maxCount\`
    applies to each file. That is a limit of the server, which takes one query per export, not a bug of the dialog.
  </Accordion>

  <Accordion title="Selecting many documents doesn't clear after adding them to a collection">
    Only removing **every** selected document from a collection (the dialog resolving \`"dialog-no"\`) clears the
    selection automatically — adding them (\`"dialog-yes"\`) deliberately leaves the selection in place, so the user
    can immediately act on the same set again (export it next, say). Clear it yourself if your flow expects the
    opposite.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Collections" href="/atomic-angular/collections-and-labels/collections">
    What "Add to collection" actually does with the selected documents.
  </Card>

  <Card title="Bookmarks" href="/atomic-angular/bookmarks-and-searches/bookmarks">
    Marking one document at a time, rather than a batch.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`<multi-selection-toolbar>` is the bar that slides up from the bottom of the screen once the user has selected\nmore than one document — add them all to a collection, export them, or (when the app's assistant feature\nallows it) attach them to an AI overview. It reads the current selection from `SelectionStore` and needs\nnothing wired to know when to appear."},{heading:void 0,content:"`SelectionStore` holds two independent things: the single currently-**open** article (`article`), and the\n**multi-selection** (`multiSelection`, an `Article[]`) the toolbar acts on."},{heading:`minimal-example`,content:"The toolbar is invisible (`opacity-0`, translated off-screen) &#x2A;*and `inert`** whenever\n`SelectionStore.multiSelectCount()` is zero — there is no `hidden`/`shown` input to manage yourself. `inert`\nis what keeps its buttons out of the tab order while it cannot be seen."},{heading:`keyboard-and-screen-readers`,content:'The bar is a `role="toolbar"` named by the `multiSelectionToolbar.label` key. Because it is `inert` while\nempty, the lib cannot announce anything *from inside it*: a separate `role="status"` region renders the\nselection count ("3 items selected") and nothing when the selection is empty.'},{heading:`keyboard-and-screen-readers`,content:"Reaching the bar is the application's job, since the lib cannot know how a page lays out its zones. Use the\n`hint` input to tell screen reader users how, on the **first** selection only:"},{heading:`keyboard-and-screen-readers`,content:"`Escape` inside the bar clears the selection. The bar then becomes `inert` and drops the focus, so the\n`cleared` output is where the page puts it back (for example on the results)."},{heading:`how-it-works`,content:'"Add to collection" reuses the same `AddToCollection`\ncallable a single-document flow would call, passed the whole `multiSelection` array at once — the dialog\nalready accepts one article or an array. If every selected document ends up removed from the target collection\n(the dialog resolves `"dialog-no"`), the toolbar clears the selection on the assumption the user is done with\nit.'},{heading:`the-floating-variant`,content:`\`variant="floating"\` is the lexiQ layout: no bar, but detached galactik buttons in the bottom-right corner of
the window — "Add to collection" (accent), "Export" and the optional AI action (secondary). It shows no count:
the page that renders the checkboxes already does.`},{heading:`the-floating-variant`,content:'"Add to collection" opens `AddToCollectionPanel` in a popover anchored to the button, instead of the dialog:'},{heading:`the-floating-variant`,content:"each collection has one button — `+` adds the selected documents, `✓` means they are all there (clicking it\nremoves them); a collection that holds only part of them keeps the `+` and says so under its name;"},{heading:`the-floating-variant`,content:`"New collection" opens a name field at the top of the list, which stays on screen, dimmed (a taken name is
refused as it is typed; Escape goes back to the list, a second Escape closes the panel). The collection is
created empty and appears at the top of the list, highlighted, with the focus on its \`+\`;`},{heading:`the-floating-variant`,content:'every change is saved at once. After an addition the header confirms it, the panel closes about a second\nlater, the selection is emptied (`cleared` fires) and then `addedToCollection` fires with the collection\'s\nname — the place to leave a "selection mode".'},{heading:`the-floating-variant`,content:"The panel is exported on its own (`AddToCollectionPanelComponent`, outputs `done`, `changed`,\n`closeRequested`) for a host that wants it somewhere else, in a sheet for example."},{heading:`options`,content:`<TypeTable
  type="{
  class: { type: &#x22;string&#x22;, default: '&#x22;&#x22;', description: &#x22;Additional CSS classes merged into the computed variant classes.&#x22; },
  variant: { type: '&#x22;dark&#x22; | &#x22;light&#x22; | &#x22;glassy&#x22; | &#x22;floating&#x22;', default: '&#x22;dark&#x22;', description: &#x22;Visual style. dark, light and glassy: one bar at the bottom centre of the window. floating: detached buttons in the bottom-right corner, with the collection panel.&#x22; },
  allowAI: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Opt-in of the host app for the \\&#x22;Add to AI overview\\&#x22; action. Set it to true only if the app embeds an assistant that reads SelectionStore.assistantIdsToAttach — the lib cannot tell whether one exists.&#x22; },
  hint: { type: &#x22;string&#x22;, description: &#x22;Appended to the screen reader announcement on the first selection only (e.g. how to reach the bar). Omitted by default: the lib assumes no shortcut.&#x22; },
  cleared: { type: &#x22;OutputEmitterRef<void>&#x22;, description: &#x22;Fires when the selection is emptied from the bar (the count button or Escape). Restore the focus here — the bar goes inert.&#x22; },
  updatedCollections: { type: &#x22;OutputEmitterRef<void>&#x22;, description: &#x22;Fires once AddToCollection resolves with an actual add or remove (not on a plain dismiss). floating: once the panel closes after any saved change.&#x22; },
  addedToCollection: { type: &#x22;OutputEmitterRef<string>&#x22;, description: &#x22;floating only: the selection has been filed in the named collection; the panel has closed and the selection has been emptied.&#x22; },
}"
/>`},{heading:`pitfalls`,content:'Three conditions must all hold: the host passes `[allowAI]="true"` (it is `false` by default, because the lib\ncannot know whether the app embeds an assistant), `AppStore.isAssistantAllowed()` is true for the instance\n(a `defaultValues.service_id` is configured), and that instance has `modeSettings.enabledUserInput` set. The\ninstance is resolved as `<app-name>-search-results-assistant` (or plain `search-results-assistant`, depending on\n`appFeatures.features.assistant.usePrefixName`). Check them in that order before assuming the button is broken.'},{heading:`pitfalls`,content:"The selection survives a new search, and the server exports only the selected ids that the query it receives also\nreturns. When the query allows an empty search (`allowEmptySearch`), the export sends the bare query name and one\nfile holds everything. When it does not, a bare query returns nothing, so `SelectionStore` remembers the query\nactive when each document was selected (`multiSelectionQueries`, filled by `addArticleToMultiSelection()`) and the\nexport runs once per search: the export dialog shows a notice with the number of files beforehand, and `maxCount`\napplies to each file. That is a limit of the server, which takes one query per export, not a bug of the dialog."},{heading:`pitfalls`,content:'Only removing **every** selected document from a collection (the dialog resolving `"dialog-no"`) clears the\nselection automatically — adding them (`"dialog-yes"`) deliberately leaves the selection in place, so the user\ncan immediately act on the same set again (export it next, say). Clear it yourself if your flow expects the\nopposite.'},{heading:`whats-next`,content:`What "Add to collection" actually does with the selected documents.`},{heading:`whats-next`,content:`Marking one document at a time, rather than a batch.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`keyboard-and-screen-readers`,content:`Keyboard and screen readers`},{id:`how-it-works`,content:`How it works`},{id:`the-floating-variant`,content:`The floating variant`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#keyboard-and-screen-readers`,title:(0,n.jsx)(n.Fragment,{children:`Keyboard and screen readers`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#the-floating-variant`,title:(0,n.jsx)(n.Fragment,{children:`The floating variant`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,TypeTable:f}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<multi-selection-toolbar>`}),` is the bar that slides up from the bottom of the screen once the user has selected
more than one document — add them all to a collection, export them, or (when the app's assistant feature
allows it) attach them to an AI overview. It reads the current selection from `,(0,n.jsx)(t.code,{children:`SelectionStore`}),` and needs
nothing wired to know when to appear.`]}),`
`,(0,n.jsx)(a,{title:`Concept — the two kinds of selection`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`SelectionStore`}),` holds two independent things: the single currently-`,(0,n.jsx)(t.strong,{children:`open`}),` article (`,(0,n.jsx)(t.code,{children:`article`}),`), and the
`,(0,n.jsx)(t.strong,{children:`multi-selection`}),` (`,(0,n.jsx)(t.code,{children:`multiSelection`}),`, an `,(0,n.jsx)(t.code,{children:`Article[]`}),`) the toolbar acts on.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`multi-selection-toolbar-basic`,title:`The toolbar, reacting to the shared selection store`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, inject } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { MultiSelectionToolbarComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SelectionStore } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Article } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [MultiSelectionToolbarComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<multi-selection-toolbar variant="dark" />`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` selection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(SelectionStore);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // Whatever UI lets the user tick rows calls this — a checkbox column, a`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // ctrl/shift-click handler — the toolbar itself has no selection UI of its own.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` toggle`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.selection.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`addArticleToMultiSelection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(article);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`The toolbar is invisible (`,(0,n.jsx)(t.code,{children:`opacity-0`}),`, translated off-screen) `,(0,n.jsxs)(t.strong,{children:[`and `,(0,n.jsx)(t.code,{children:`inert`})]}),` whenever
`,(0,n.jsx)(t.code,{children:`SelectionStore.multiSelectCount()`}),` is zero — there is no `,(0,n.jsx)(t.code,{children:`hidden`}),`/`,(0,n.jsx)(t.code,{children:`shown`}),` input to manage yourself. `,(0,n.jsx)(t.code,{children:`inert`}),`
is what keeps its buttons out of the tab order while it cannot be seen.`]}),`
`,(0,n.jsx)(t.h2,{id:`keyboard-and-screen-readers`,children:`Keyboard and screen readers`}),`
`,(0,n.jsxs)(t.p,{children:[`The bar is a `,(0,n.jsx)(t.code,{children:`role="toolbar"`}),` named by the `,(0,n.jsx)(t.code,{children:`multiSelectionToolbar.label`}),` key. Because it is `,(0,n.jsx)(t.code,{children:`inert`}),` while
empty, the lib cannot announce anything `,(0,n.jsx)(t.em,{children:`from inside it`}),`: a separate `,(0,n.jsx)(t.code,{children:`role="status"`}),` region renders the
selection count ("3 items selected") and nothing when the selection is empty.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Reaching the bar is the application's job, since the lib cannot know how a page lays out its zones. Use the
`,(0,n.jsx)(t.code,{children:`hint`}),` input to tell screen reader users how, on the `,(0,n.jsx)(t.strong,{children:`first`}),` selection only:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`multi-selection-toolbar`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` [hint]`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"'searchZones.selectionHint' | transloco"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` (cleared)`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"focusResults()"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Escape`}),` inside the bar clears the selection. The bar then becomes `,(0,n.jsx)(t.code,{children:`inert`}),` and drops the focus, so the
`,(0,n.jsx)(t.code,{children:`cleared`}),` output is where the page puts it back (for example on the results).`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 824.9209999999999 362.40000000000003" width="824.9209999999999" height="362.40000000000003" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="Host" data-to="Store" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="addArticleToMultiSelection() / removeArticleFromMultiSelection()" points="221.64950000000005,44.900000000000034 221.64950000000005,80.90000000000003 263.161,80.90000000000003 263.161,149.20000000000005 440.96799999999996,149.20000000000005 440.96799999999996,161.20000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Store" data-to="Toolbar" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="multiSelectCount()" points="473.31499999999994,161.20000000000005 473.31499999999994,149.20000000000005 477.845,149.20000000000005 477.845,80.90000000000003 470.3352,80.90000000000003 470.3352,44.900000000000006" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Toolbar" data-to="AddDialog" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="Add to collection" points="565.0684,44.900000000000006 565.0684,68.9 691.4649999999999,68.9 691.4649999999999,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Toolbar" data-to="ExportDialog" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="Export" points="422.9685999999999,44.900000000000006 422.9685999999999,68.90000000000003 73.435,68.90000000000003 73.435,161.20000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Toolbar" data-to="Store" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="Add to AI overview" points="517.7017999999999,44.900000000000006 517.7017999999999,80.9 588.685,80.9 588.685,149.2 505.6619999999999,149.2 505.6619999999999,161.20000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="AddDialog" data-to="Clear" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="on remove (dialog-no)" points="691.4649999999999,198.10000000000002 691.4649999999999,314.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Host" data-to="Store" data-label="addArticleToMultiSelection() / removeArticleFromMultiSelection()">
  <rect x="102.161" y="87.90000000000003" width="321.18399999999997" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="262.753" y="103.05000000000004" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">addArticleToMultiSelection() / removeArticleFromMultiSelection()</text>
</g>
<g class="edge-label" data-from="Store" data-to="Toolbar" data-label="multiSelectCount()">
  <rect x="427.345" y="87.90000000000003" width="100.81000000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="477.75000000000006" y="103.05000000000004" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">multiSelectCount()</text>
</g>
<g class="edge-label" data-from="Toolbar" data-to="AddDialog" data-label="Add to collection">
  <rect x="644.4649999999999" y="87.9" width="93.68200000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="691.3059999999999" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">Add to collection</text>
</g>
<g class="edge-label" data-from="Toolbar" data-to="ExportDialog" data-label="Export">
  <rect x="48.435" y="87.90000000000003" width="49.726000000000006" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="73.298" y="103.05000000000004" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">Export</text>
</g>
<g class="edge-label" data-from="Toolbar" data-to="Store" data-label="Add to AI overview">
  <rect x="536.685" y="87.9" width="103.78000000000003" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="588.5749999999999" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">Add to AI overview</text>
</g>
<g class="edge-label" data-from="AddDialog" data-to="Clear" data-label="on remove (dialog-no)">
  <rect x="631.9649999999999" y="241.1" width="118.03600000000003" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="690.983" y="256.25" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">on remove (dialog-no)</text>
</g>
<g class="node" data-id="Host" data-label="Host app" data-shape="rectangle">
  <rect x="175.11000000000004" y="8.000000000000028" width="93.07900000000001" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="221.64950000000005" y="26.45000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Host app</text>
</g>
<g class="node" data-id="Store" data-label="SelectionStore" data-shape="rectangle">
  <rect x="408.621" y="161.20000000000005" width="129.388" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="473.315" y="179.65000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">SelectionStore</text>
</g>
<g class="node" data-id="Toolbar" data-label="MultiSelectionToolbarComponent" data-shape="rectangle">
  <rect x="375.602" y="8" width="236.833" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="494.01849999999996" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">MultiSelectionToolbarComponent</text>
</g>
<g class="node" data-id="AddDialog" data-label="AddToCollection.call(multiSelection)" data-shape="rectangle">
  <rect x="566.009" y="161.2" width="250.9119999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="691.4649999999999" y="179.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">AddToCollection.call(multiSelection)</text>
</g>
<g class="node" data-id="ExportDialog" data-label="Export.call(ids)" data-shape="rectangle">
  <rect x="8" y="161.20000000000005" width="130.87" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="73.435" y="179.65000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Export.call(ids)</text>
</g>
<g class="node" data-id="Clear" data-label="clearMultiSelection()" data-shape="rectangle">
  <rect x="610.0985" y="314.40000000000003" width="162.73300000000003" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="691.4649999999999" y="332.85" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">clearMultiSelection()</text>
</g>
</svg>`,chart:`flowchart TD
    Host["Host app"] -- "addArticleToMultiSelection() / removeArticleFromMultiSelection()" --> Store["SelectionStore"]
    Store -- "multiSelectCount()" --> Toolbar["MultiSelectionToolbarComponent"]
    Toolbar -- "Add to collection" --> AddDialog["AddToCollection.call(multiSelection)"]
    Toolbar -- "Export" --> ExportDialog["Export.call(ids)"]
    Toolbar -- "Add to AI overview" --> Store
    AddDialog -- "on remove (dialog-no)" --> Clear["clearMultiSelection()"]`}),`
`,(0,n.jsxs)(t.p,{children:[`"Add to collection" reuses the same `,(0,n.jsx)(t.a,{href:`/atomic-angular/collections-and-labels/collections#adding-the-current-selection-to-a-collection`,children:(0,n.jsx)(t.code,{children:`AddToCollection`})}),`
callable a single-document flow would call, passed the whole `,(0,n.jsx)(t.code,{children:`multiSelection`}),` array at once — the dialog
already accepts one article or an array. If every selected document ends up removed from the target collection
(the dialog resolves `,(0,n.jsx)(t.code,{children:`"dialog-no"`}),`), the toolbar clears the selection on the assumption the user is done with
it.`]}),`
`,(0,n.jsx)(t.h2,{id:`the-floating-variant`,children:`The floating variant`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`variant="floating"`}),` is the lexiQ layout: no bar, but detached galactik buttons in the bottom-right corner of
the window — "Add to collection" (accent), "Export" and the optional AI action (secondary). It shows no count:
the page that renders the checkboxes already does.`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`multi-selection-toolbar`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` variant`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"floating"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` (cleared)`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"focusResults()"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` (addedToCollection)`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"leaveSelectionMode()"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]})})})}),`
`,(0,n.jsxs)(t.p,{children:[`"Add to collection" opens `,(0,n.jsx)(t.code,{children:`AddToCollectionPanel`}),` in a popover anchored to the button, instead of the dialog:`]}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[`each collection has one button — `,(0,n.jsx)(t.code,{children:`+`}),` adds the selected documents, `,(0,n.jsx)(t.code,{children:`✓`}),` means they are all there (clicking it
removes them); a collection that holds only part of them keeps the `,(0,n.jsx)(t.code,{children:`+`}),` and says so under its name;`]}),`
`,(0,n.jsxs)(t.li,{children:[`"New collection" opens a name field at the top of the list, which stays on screen, dimmed (a taken name is
refused as it is typed; Escape goes back to the list, a second Escape closes the panel). The collection is
created empty and appears at the top of the list, highlighted, with the focus on its `,(0,n.jsx)(t.code,{children:`+`}),`;`]}),`
`,(0,n.jsxs)(t.li,{children:[`every change is saved at once. After an addition the header confirms it, the panel closes about a second
later, the selection is emptied (`,(0,n.jsx)(t.code,{children:`cleared`}),` fires) and then `,(0,n.jsx)(t.code,{children:`addedToCollection`}),` fires with the collection's
name — the place to leave a "selection mode".`]}),`
`]}),`
`,(0,n.jsxs)(t.p,{children:[`The panel is exported on its own (`,(0,n.jsx)(t.code,{children:`AddToCollectionPanelComponent`}),`, outputs `,(0,n.jsx)(t.code,{children:`done`}),`, `,(0,n.jsx)(t.code,{children:`changed`}),`,
`,(0,n.jsx)(t.code,{children:`closeRequested`}),`) for a host that wants it somewhere else, in a sheet for example.`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(f,{type:{class:{type:`string`,default:`""`,description:`Additional CSS classes merged into the computed variant classes.`},variant:{type:`"dark" | "light" | "glassy" | "floating"`,default:`"dark"`,description:`Visual style. dark, light and glassy: one bar at the bottom centre of the window. floating: detached buttons in the bottom-right corner, with the collection panel.`},allowAI:{type:`boolean`,default:`false`,description:`Opt-in of the host app for the "Add to AI overview" action. Set it to true only if the app embeds an assistant that reads SelectionStore.assistantIdsToAttach — the lib cannot tell whether one exists.`},hint:{type:`string`,description:`Appended to the screen reader announcement on the first selection only (e.g. how to reach the bar). Omitted by default: the lib assumes no shortcut.`},cleared:{type:`OutputEmitterRef<void>`,description:`Fires when the selection is emptied from the bar (the count button or Escape). Restore the focus here — the bar goes inert.`},updatedCollections:{type:`OutputEmitterRef<void>`,description:`Fires once AddToCollection resolves with an actual add or remove (not on a plain dismiss). floating: once the panel closes after any saved change.`},addedToCollection:{type:`OutputEmitterRef<string>`,description:`floating only: the selection has been filed in the named collection; the panel has closed and the selection has been emptied.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`The "Add to AI overview" action never appears`,children:(0,n.jsxs)(t.p,{children:[`Three conditions must all hold: the host passes `,(0,n.jsx)(t.code,{children:`[allowAI]="true"`}),` (it is `,(0,n.jsx)(t.code,{children:`false`}),` by default, because the lib
cannot know whether the app embeds an assistant), `,(0,n.jsx)(t.code,{children:`AppStore.isAssistantAllowed()`}),` is true for the instance
(a `,(0,n.jsx)(t.code,{children:`defaultValues.service_id`}),` is configured), and that instance has `,(0,n.jsx)(t.code,{children:`modeSettings.enabledUserInput`}),` set. The
instance is resolved as `,(0,n.jsx)(t.code,{children:`<app-name>-search-results-assistant`}),` (or plain `,(0,n.jsx)(t.code,{children:`search-results-assistant`}),`, depending on
`,(0,n.jsx)(t.code,{children:`appFeatures.features.assistant.usePrefixName`}),`). Check them in that order before assuming the button is broken.`]})}),(0,n.jsx)(r,{title:`Exporting a selection made in several searches gives several files`,children:(0,n.jsxs)(t.p,{children:[`The selection survives a new search, and the server exports only the selected ids that the query it receives also
returns. When the query allows an empty search (`,(0,n.jsx)(t.code,{children:`allowEmptySearch`}),`), the export sends the bare query name and one
file holds everything. When it does not, a bare query returns nothing, so `,(0,n.jsx)(t.code,{children:`SelectionStore`}),` remembers the query
active when each document was selected (`,(0,n.jsx)(t.code,{children:`multiSelectionQueries`}),`, filled by `,(0,n.jsx)(t.code,{children:`addArticleToMultiSelection()`}),`) and the
export runs once per search: the export dialog shows a notice with the number of files beforehand, and `,(0,n.jsx)(t.code,{children:`maxCount`}),`
applies to each file. That is a limit of the server, which takes one query per export, not a bug of the dialog.`]})}),(0,n.jsx)(r,{title:`Selecting many documents doesn't clear after adding them to a collection`,children:(0,n.jsxs)(t.p,{children:[`Only removing `,(0,n.jsx)(t.strong,{children:`every`}),` selected document from a collection (the dialog resolving `,(0,n.jsx)(t.code,{children:`"dialog-no"`}),`) clears the
selection automatically — adding them (`,(0,n.jsx)(t.code,{children:`"dialog-yes"`}),`) deliberately leaves the selection in place, so the user
can immediately act on the same set again (export it next, say). Clear it yourself if your flow expects the
opposite.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Collections`,href:`/atomic-angular/collections-and-labels/collections`,children:(0,n.jsx)(t.p,{children:`What "Add to collection" actually does with the selected documents.`})}),(0,n.jsx)(o,{title:`Bookmarks`,href:`/atomic-angular/bookmarks-and-searches/bookmarks`,children:(0,n.jsx)(t.p,{children:`Marking one document at a time, rather than a batch.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};