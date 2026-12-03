import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Labels`,description:`Public and private labels on a document — an autosuggest multi-select field, and a bulk-edit dialog that shows both fields side by side, gated by the labels web service's own configuration.`,icon:`Tags`},i=`

A **label** is a free-text tag attached to a document, either **public** (shared, visible to every user) or
**private** (visible only to the user who added it). \`<multiselect-labels>\` is the field that adds and removes
them on one article field; \`EditLabels\` is the dialog that shows the public and private fields together for a
single document.

<Callout title="Concept — labels web service">
  Whether labels are available at all — and which article fields hold the public/private lists — comes from the
  Sinequa server's **labels web service** configuration, read through \`LabelService.getLabelsConfig()\`. An app
  with no labels web service configured has no label fields to show; \`EditLabels\` renders nothing in that case
  rather than an empty dialog.
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="labels-basic" title="A private-labels field on an article">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, signal } from "@angular/core";
    import { MultiSelectLabelsComponent } from "@sinequa/atomic-angular";
    import type { Article } from "@sinequa/atomic";

    @Component({
      selector: "sample-component",
      imports: [MultiSelectLabelsComponent],
      template: \`
        <multiselect-labels [(article)]="article" labelsField="privatelabels1" [allowModification]="true" />
      \`,
    })
    export class SampleComponent {
      // Article has no index signature of its own — a document's extra, app-specific
      // fields (like a labels field) need the double cast to bypass the overlap check.
      protected readonly article = signal<Article>({ id: "doc-1", privatelabels1: ["draft"] } as unknown as Article);
    }
    \`\`\`
  </Lang>
</CodeSample>

\`labelsField\` names the article property the picked/removed labels are read from and written back to — it has
to match the field the labels web service configuration actually uses for that visibility (public or private),
which is exactly what \`EditLabels\` resolves for you (see [Recipes](#recipes)).

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 507.289 515.6000000000001&#x22; width=&#x22;507.289&#x22; height=&#x22;515.6000000000001&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;User&#x22; data-to=&#x22;Field&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;types / picks / removes&#x22; points=&#x22;236.99200000000002,44.900000000000006 236.99200000000002,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Field&#x22; data-to=&#x22;Service&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;loader(query)&#x22; points=&#x22;183.71175000000002,198.10000000000002 183.71175000000002,234.10000000000002 88.99600000000001,234.10000000000002 88.99600000000001,314.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Service&#x22; data-to=&#x22;Backend&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;client.api.labels.get()&#x22; points=&#x22;88.99600000000001,351.3 88.996,455.6000000000001 147.11033333333336,455.6000000000001 147.11033333333336,467.6000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Field&#x22; data-to=&#x22;Backend&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;add()/remove()&#x22; points=&#x22;236.99200000000002,198.10000000000002 236.99200000000002,455.6000000000001 178.87766666666667,455.6000000000001 178.87766666666667,467.6000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Field&#x22; data-to=&#x22;Article&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;article[labelsField] = labels&#x22; points=&#x22;290.27225,198.10000000000002 290.27225,234.10000000000002 401.6205,234.10000000000002 401.6205,314.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;User&#x22; data-to=&#x22;Field&#x22; data-label=&#x22;types / picks / removes&#x22;>
  <rect x=&#x22;174.49200000000002&#x22; y=&#x22;87.9&#x22; width=&#x22;124.57000000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;236.77700000000002&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>types / picks / removes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Field&#x22; data-to=&#x22;Service&#x22; data-label=&#x22;loader(query)&#x22;>
  <rect x=&#x22;47.49600000000001&#x22; y=&#x22;241.1&#x22; width=&#x22;82.99000000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;88.99100000000001&#x22; y=&#x22;256.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>loader(query)</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Service&#x22; data-to=&#x22;Backend&#x22; data-label=&#x22;client.api.labels.get()&#x22;>
  <rect x=&#x22;32.496&#x22; y=&#x22;394.30000000000007&#x22; width=&#x22;112.69000000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;88.84100000000001&#x22; y=&#x22;409.45000000000005&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>client.api.labels.get()</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Field&#x22; data-to=&#x22;Backend&#x22; data-label=&#x22;add()/remove()&#x22;>
  <rect x=&#x22;193.99200000000002&#x22; y=&#x22;394.30000000000007&#x22; width=&#x22;85.96000000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;236.97200000000004&#x22; y=&#x22;409.45000000000005&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>add()/remove()</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Field&#x22; data-to=&#x22;Article&#x22; data-label=&#x22;article[labelsField] = labels&#x22;>
  <rect x=&#x22;329.6205&#x22; y=&#x22;241.1&#x22; width=&#x22;143.578&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;401.4095&#x22; y=&#x22;256.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>article[labelsField] = labels</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;User&#x22; data-label=&#x22;User&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;201.197&#x22; y=&#x22;8&#x22; width=&#x22;71.59&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;236.99200000000002&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>User</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Field&#x22; data-label=&#x22;MultiSelectLabelsComponent&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;130.43150000000003&#x22; y=&#x22;161.2&#x22; width=&#x22;213.12099999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;236.99200000000002&#x22; y=&#x22;179.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>MultiSelectLabelsComponent</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Service&#x22; data-label=&#x22;LabelService.fetch()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;314.40000000000003&#x22; width=&#x22;161.99200000000002&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;88.99600000000001&#x22; y=&#x22;332.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>LabelService.fetch()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Backend&#x22; data-label=&#x22;Backend&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;115.34300000000002&#x22; y=&#x22;467.6000000000001&#x22; width=&#x22;95.30199999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;162.99400000000003&#x22; y=&#x22;486.05000000000007&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Backend</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Article&#x22; data-label=&#x22;bound article, via [(article)]&#x22; data-shape=&#x22;subroutine&#x22;>
  <rect x=&#x22;303.952&#x22; y=&#x22;314.40000000000003&#x22; width=&#x22;195.33699999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;311.952&#x22; y1=&#x22;314.40000000000003&#x22; x2=&#x22;311.952&#x22; y2=&#x22;351.30000000000007&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;491.289&#x22; y1=&#x22;314.40000000000003&#x22; x2=&#x22;491.289&#x22; y2=&#x22;351.30000000000007&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;401.6205&#x22; y=&#x22;332.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>bound article, via [(article)]</text>
</g>
</svg>"
  chart="flowchart TD
    User -- &#x22;types / picks / removes&#x22; --> Field[&#x22;MultiSelectLabelsComponent&#x22;]
    Field -- &#x22;loader(query)&#x22; --> Service[&#x22;LabelService.fetch()&#x22;]
    Service -- &#x22;client.api.labels.get()&#x22; --> Backend
    Field -- &#x22;add()/remove()&#x22; --> Backend
    Field -- &#x22;article[labelsField] = labels&#x22; --> Article[[&#x22;bound article, via [(article)]&#x22;]]"
/>

\`MultiSelectLabelsComponent\` wraps a \`galactik\` \`<Autocomplete>\` — suggestions come from
\`client.api.labels.get(query, isPublic)\`, and picking or removing a label calls
\`client.api.labels.add\`/\`remove\` directly (not through \`LabelService\`, which exists mainly for the bulk and
rights-checking operations used elsewhere).

## Recipes [#recipes]

### Editing both label fields for one document [#editing-both-label-fields-for-one-document]

\`EditLabels\` reads the labels web service configuration itself and renders a public field, a private field, or
both, depending on what the app actually exposes — the caller does not need to know the field names.

<CodeSample id="labels-edit-dialog" title="Opening the edit-labels dialog">
  <Lang value="angular">
    \`\`\`ts title="edit-labels-button.component.ts"
    import { Component, inject, Injector } from "@angular/core";
    import { EditLabels } from "@sinequa/atomic-angular";
    import type { Article } from "@sinequa/atomic";

    @Component({
      selector: "edit-labels-button",
      template: \`<button (click)="edit()">Edit labels…</button>\`,
    })
    export class EditLabelsButtonComponent {
      private readonly injector = inject(Injector);

      protected async edit() {
        const article: Article = { id: "doc-1" } as Article;
        // Resolves with { type, article } once the dialog closes — the article carries whatever
        // label edits were made, ready to merge back into your own state if you're not re-fetching.
        const { article: edited } = await EditLabels.call(article, { injector: this.injector });
        console.log(edited);
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{
  article: {
    type: &#x22;ModelSignal<Article | undefined>&#x22;,
    description: &#x22;Two-way [(article)] binding — the document whose labelsField is read from and written back to.&#x22;,
  },
  labelsField: { type: &#x22;string | undefined&#x22;, description: &#x22;The article property holding this field's labels.&#x22; },
  isPublic: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Public vs. private labels — changes both the endpoint called and the field's own suggest scope.&#x22; },
  allowModification: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Whether the field lets the user add/remove labels, or only displays the current ones.&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Picking a label does nothing, and a red error banner appears">
    \`add()\`/\`remove()\` call the labels web service directly and set an error flag on any rejection — most often
    the current user lacking the rights the server enforces for that visibility (public labels usually require an
    elevated right). Check \`LabelService.canHandleLabels()\` before assuming the field itself is broken.
  </Accordion>

  <Accordion title="EditLabels opens an empty dialog with no fields at all">
    The app has no labels web service configured, or \`LabelService.getLabelsConfig()\` resolved with no
    \`publicLabelsField\`/\`privateLabelsField\` at all — \`EditLabels\` renders nothing in that case rather than a
    misleading empty field. Confirm the server's labels web service is actually attached to the app.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Collections" href="/atomic-angular/collections-and-labels/collections">
    Group documents into a user-managed, named collection.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"A **label** is a free-text tag attached to a document, either **public** (shared, visible to every user) or\n**private** (visible only to the user who added it). `<multiselect-labels>` is the field that adds and removes\nthem on one article field; `EditLabels` is the dialog that shows the public and private fields together for a\nsingle document."},{heading:void 0,content:"Whether labels are available at all — and which article fields hold the public/private lists — comes from the\nSinequa server's **labels web service** configuration, read through `LabelService.getLabelsConfig()`. An app\nwith no labels web service configured has no label fields to show; `EditLabels` renders nothing in that case\nrather than an empty dialog."},{heading:`minimal-example`,content:"`labelsField` names the article property the picked/removed labels are read from and written back to — it has\nto match the field the labels web service configuration actually uses for that visibility (public or private),\nwhich is exactly what `EditLabels` resolves for you (see Recipes)."},{heading:`how-it-works`,content:"`MultiSelectLabelsComponent` wraps a `galactik` `<Autocomplete>` — suggestions come from\n`client.api.labels.get(query, isPublic)`, and picking or removing a label calls\n`client.api.labels.add`/`remove` directly (not through `LabelService`, which exists mainly for the bulk and\nrights-checking operations used elsewhere)."},{heading:`editing-both-label-fields-for-one-document`,content:"`EditLabels` reads the labels web service configuration itself and renders a public field, a private field, or\nboth, depending on what the app actually exposes — the caller does not need to know the field names."},{heading:`options`,content:`<TypeTable
  type="{
  article: {
    type: &#x22;ModelSignal<Article | undefined>&#x22;,
    description: &#x22;Two-way [(article)] binding — the document whose labelsField is read from and written back to.&#x22;,
  },
  labelsField: { type: &#x22;string | undefined&#x22;, description: &#x22;The article property holding this field's labels.&#x22; },
  isPublic: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Public vs. private labels — changes both the endpoint called and the field's own suggest scope.&#x22; },
  allowModification: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Whether the field lets the user add/remove labels, or only displays the current ones.&#x22; },
}"
/>`},{heading:`pitfalls`,content:"`add()`/`remove()` call the labels web service directly and set an error flag on any rejection — most often\nthe current user lacking the rights the server enforces for that visibility (public labels usually require an\nelevated right). Check `LabelService.canHandleLabels()` before assuming the field itself is broken."},{heading:`pitfalls`,content:"The app has no labels web service configured, or `LabelService.getLabelsConfig()` resolved with no\n`publicLabelsField`/`privateLabelsField` at all — `EditLabels` renders nothing in that case rather than a\nmisleading empty field. Confirm the server's labels web service is actually attached to the app."},{heading:`whats-next`,content:`Group documents into a user-managed, named collection.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`editing-both-label-fields-for-one-document`,content:`Editing both label fields for one document`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#editing-both-label-fields-for-one-document`,title:(0,n.jsx)(n.Fragment,{children:`Editing both label fields for one document`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,TypeTable:f}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`A `,(0,n.jsx)(t.strong,{children:`label`}),` is a free-text tag attached to a document, either `,(0,n.jsx)(t.strong,{children:`public`}),` (shared, visible to every user) or
`,(0,n.jsx)(t.strong,{children:`private`}),` (visible only to the user who added it). `,(0,n.jsx)(t.code,{children:`<multiselect-labels>`}),` is the field that adds and removes
them on one article field; `,(0,n.jsx)(t.code,{children:`EditLabels`}),` is the dialog that shows the public and private fields together for a
single document.`]}),`
`,(0,n.jsx)(a,{title:`Concept — labels web service`,children:(0,n.jsxs)(t.p,{children:[`Whether labels are available at all — and which article fields hold the public/private lists — comes from the
Sinequa server's `,(0,n.jsx)(t.strong,{children:`labels web service`}),` configuration, read through `,(0,n.jsx)(t.code,{children:`LabelService.getLabelsConfig()`}),`. An app
with no labels web service configured has no label fields to show; `,(0,n.jsx)(t.code,{children:`EditLabels`}),` renders nothing in that case
rather than an empty dialog.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`labels-basic`,title:`A private-labels field on an article`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { MultiSelectLabelsComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Article } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [MultiSelectLabelsComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <multiselect-labels [(article)]="article" labelsField="privatelabels1" [allowModification]="true" />`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // Article has no index signature of its own — a document's extra, app-specific`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // fields (like a labels field) need the double cast to bypass the overlap check.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>({ id: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"doc-1"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, privatelabels1: [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"draft"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`] } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`as`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` unknown`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` as`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`labelsField`}),` names the article property the picked/removed labels are read from and written back to — it has
to match the field the labels web service configuration actually uses for that visibility (public or private),
which is exactly what `,(0,n.jsx)(t.code,{children:`EditLabels`}),` resolves for you (see `,(0,n.jsx)(t.a,{href:`#recipes`,children:`Recipes`}),`).`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 507.289 515.6000000000001" width="507.289" height="515.6000000000001" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="User" data-to="Field" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="types / picks / removes" points="236.99200000000002,44.900000000000006 236.99200000000002,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Field" data-to="Service" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="loader(query)" points="183.71175000000002,198.10000000000002 183.71175000000002,234.10000000000002 88.99600000000001,234.10000000000002 88.99600000000001,314.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Service" data-to="Backend" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="client.api.labels.get()" points="88.99600000000001,351.3 88.996,455.6000000000001 147.11033333333336,455.6000000000001 147.11033333333336,467.6000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Field" data-to="Backend" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="add()/remove()" points="236.99200000000002,198.10000000000002 236.99200000000002,455.6000000000001 178.87766666666667,455.6000000000001 178.87766666666667,467.6000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Field" data-to="Article" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="article[labelsField] = labels" points="290.27225,198.10000000000002 290.27225,234.10000000000002 401.6205,234.10000000000002 401.6205,314.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="User" data-to="Field" data-label="types / picks / removes">
  <rect x="174.49200000000002" y="87.9" width="124.57000000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="236.77700000000002" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">types / picks / removes</text>
</g>
<g class="edge-label" data-from="Field" data-to="Service" data-label="loader(query)">
  <rect x="47.49600000000001" y="241.1" width="82.99000000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="88.99100000000001" y="256.25" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">loader(query)</text>
</g>
<g class="edge-label" data-from="Service" data-to="Backend" data-label="client.api.labels.get()">
  <rect x="32.496" y="394.30000000000007" width="112.69000000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="88.84100000000001" y="409.45000000000005" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">client.api.labels.get()</text>
</g>
<g class="edge-label" data-from="Field" data-to="Backend" data-label="add()/remove()">
  <rect x="193.99200000000002" y="394.30000000000007" width="85.96000000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="236.97200000000004" y="409.45000000000005" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">add()/remove()</text>
</g>
<g class="edge-label" data-from="Field" data-to="Article" data-label="article[labelsField] = labels">
  <rect x="329.6205" y="241.1" width="143.578" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="401.4095" y="256.25" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">article[labelsField] = labels</text>
</g>
<g class="node" data-id="User" data-label="User" data-shape="rectangle">
  <rect x="201.197" y="8" width="71.59" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="236.99200000000002" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">User</text>
</g>
<g class="node" data-id="Field" data-label="MultiSelectLabelsComponent" data-shape="rectangle">
  <rect x="130.43150000000003" y="161.2" width="213.12099999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="236.99200000000002" y="179.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">MultiSelectLabelsComponent</text>
</g>
<g class="node" data-id="Service" data-label="LabelService.fetch()" data-shape="rectangle">
  <rect x="8" y="314.40000000000003" width="161.99200000000002" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="88.99600000000001" y="332.85" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">LabelService.fetch()</text>
</g>
<g class="node" data-id="Backend" data-label="Backend" data-shape="rectangle">
  <rect x="115.34300000000002" y="467.6000000000001" width="95.30199999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="162.99400000000003" y="486.05000000000007" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Backend</text>
</g>
<g class="node" data-id="Article" data-label="bound article, via [(article)]" data-shape="subroutine">
  <rect x="303.952" y="314.40000000000003" width="195.33699999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="311.952" y1="314.40000000000003" x2="311.952" y2="351.30000000000007" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="491.289" y1="314.40000000000003" x2="491.289" y2="351.30000000000007" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="401.6205" y="332.85" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">bound article, via [(article)]</text>
</g>
</svg>`,chart:`flowchart TD
    User -- "types / picks / removes" --> Field["MultiSelectLabelsComponent"]
    Field -- "loader(query)" --> Service["LabelService.fetch()"]
    Service -- "client.api.labels.get()" --> Backend
    Field -- "add()/remove()" --> Backend
    Field -- "article[labelsField] = labels" --> Article[["bound article, via [(article)]"]]`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`MultiSelectLabelsComponent`}),` wraps a `,(0,n.jsx)(t.code,{children:`galactik`}),` `,(0,n.jsx)(t.code,{children:`<Autocomplete>`}),` — suggestions come from
`,(0,n.jsx)(t.code,{children:`client.api.labels.get(query, isPublic)`}),`, and picking or removing a label calls
`,(0,n.jsx)(t.code,{children:`client.api.labels.add`}),`/`,(0,n.jsx)(t.code,{children:`remove`}),` directly (not through `,(0,n.jsx)(t.code,{children:`LabelService`}),`, which exists mainly for the bulk and
rights-checking operations used elsewhere).`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`editing-both-label-fields-for-one-document`,children:`Editing both label fields for one document`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`EditLabels`}),` reads the labels web service configuration itself and renders a public field, a private field, or
both, depending on what the app actually exposes — the caller does not need to know the field names.`]}),`
`,(0,n.jsx)(c,{id:`labels-edit-dialog`,title:`Opening the edit-labels dialog`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`edit-labels-button.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, inject, Injector } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { EditLabels } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Article } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"edit-labels-button"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<button (click)="edit()">Edit labels…</button>`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` EditLabelsButtonComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` injector`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(Injector);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` edit`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { id: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"doc-1"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`as`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // Resolves with { type, article } once the dialog closes — the article carries whatever`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // label edits were made, ready to merge back into your own state if you're not re-fetching.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`edited`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` EditLabels.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`call`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(article, { injector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.injector });`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(edited);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(f,{type:{article:{type:`ModelSignal<Article | undefined>`,description:`Two-way [(article)] binding — the document whose labelsField is read from and written back to.`},labelsField:{type:`string | undefined`,description:`The article property holding this field's labels.`},isPublic:{type:`boolean`,default:`false`,description:`Public vs. private labels — changes both the endpoint called and the field's own suggest scope.`},allowModification:{type:`boolean`,default:`false`,description:`Whether the field lets the user add/remove labels, or only displays the current ones.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`Picking a label does nothing, and a red error banner appears`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`add()`}),`/`,(0,n.jsx)(t.code,{children:`remove()`}),` call the labels web service directly and set an error flag on any rejection — most often
the current user lacking the rights the server enforces for that visibility (public labels usually require an
elevated right). Check `,(0,n.jsx)(t.code,{children:`LabelService.canHandleLabels()`}),` before assuming the field itself is broken.`]})}),(0,n.jsx)(r,{title:`EditLabels opens an empty dialog with no fields at all`,children:(0,n.jsxs)(t.p,{children:[`The app has no labels web service configured, or `,(0,n.jsx)(t.code,{children:`LabelService.getLabelsConfig()`}),` resolved with no
`,(0,n.jsx)(t.code,{children:`publicLabelsField`}),`/`,(0,n.jsx)(t.code,{children:`privateLabelsField`}),` at all — `,(0,n.jsx)(t.code,{children:`EditLabels`}),` renders nothing in that case rather than a
misleading empty field. Confirm the server's labels web service is actually attached to the app.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(s,{children:(0,n.jsx)(o,{title:`Collections`,href:`/atomic-angular/collections-and-labels/collections`,children:(0,n.jsx)(t.p,{children:`Group documents into a user-managed, named collection.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};