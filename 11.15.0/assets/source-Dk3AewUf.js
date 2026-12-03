import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Document workspaces`,description:`A user-managed set of documents — listed, opened, uploaded into, shared and previewed — as Angular components, with a custom-element build for pages that are not Angular.`,icon:`FolderOpen`},i=`

A *workspace* is a named set of documents that a user creates, fills by uploading files, shares with other
people and previews. It is backed by the Agent Workspace API of \`@sinequa/atomic\` (\`api/v2/agent-workspace/*\`).

<Callout title="Two entry points">
  The components ship from \`@sinequa/atomic-angular/document-workspaces\`. The custom elements built on them
  (\`<lexiq-workspaces>\`, \`<lexiq-workspace-picker>\`, \`<lexiq-workspace-mention-list>\`) ship from
  \`@sinequa/atomic-angular/workspace-elements\`, whose \`@angular/elements\` peer is optional — an Angular application
  never needs it.
</Callout>

## How the parts fit [#how-the-parts-fit]

\`WorkspacesShell\` is the whole view in one component. Every part it is made of is exported too, for a host that
wants its own layout. None of the parts navigates or opens a dialog it does not own: each one *says* what the user
asked for, and whoever hosts it decides.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 900.1088333333332 307.6&#x22; width=&#x22;900.1088333333332&#x22; height=&#x22;307.6&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;Shell&#x22; data-to=&#x22;List&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;508.1183333333333,129.8 508.1183333333333,153.8 317.9271666666666,153.8 317.9271666666666,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Shell&#x22; data-to=&#x22;Detail&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;508.1183333333333,129.8 508.1183333333333,153.8 484.2071666666666,153.8 484.2071666666666,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Shell&#x22; data-to=&#x22;Tracker&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;508.1183333333333,129.8 508.1183333333333,153.8 728.7861666666666,153.8 728.7861666666666,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Detail&#x22; data-to=&#x22;Preview&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;484.2071666666666,214.70000000000002 484.2071666666666,232.70000000000005 99.36999999999999,232.70000000000005 99.36999999999999,250.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Detail&#x22; data-to=&#x22;Dialogs&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;484.2071666666666,214.70000000000002 484.2071666666666,232.70000000000005 464.9789999999999,232.70000000000005 464.9789999999999,250.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Dialogs&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;317.92716666666655,214.70000000000002 317.92716666666655,250.70000000000002 382.89933333333323,250.70000000000002 382.89933333333323,250.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Store&#x22; data-to=&#x22;List&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;320.89116666666655,129.8 320.89116666666655,153.8 317.9271666666666,153.8 317.9271666666666,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Store&#x22; data-to=&#x22;Detail&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;320.89116666666655,129.8 320.89116666666655,153.8 484.2071666666666,153.8 484.2071666666666,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Uploads&#x22; data-to=&#x22;Tracker&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;751.0918333333332,129.8 751.0918333333334,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Picker&#x22; data-to=&#x22;Store&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;170.49483333333325,44.900000000000006 170.49483333333325,68.9 320.89116666666655,68.9 320.89116666666655,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Mention&#x22; data-to=&#x22;Store&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;346.0373333333332,44.900000000000006 346.0373333333332,68.9 320.89116666666655,68.9 320.89116666666655,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;node&#x22; data-id=&#x22;Shell&#x22; data-label=&#x22;WorkspacesShell&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;434.1618333333333&#x22; y=&#x22;92.9&#x22; width=&#x22;147.913&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;508.1183333333333&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>WorkspacesShell</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;List&#x22; data-label=&#x22;WorkspaceList&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;251.38066666666657&#x22; y=&#x22;177.8&#x22; width=&#x22;133.09300000000002&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;317.9271666666666&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>WorkspaceList</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Detail&#x22; data-label=&#x22;WorkspaceDetail&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;412.4736666666666&#x22; y=&#x22;177.8&#x22; width=&#x22;143.467&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;484.2071666666666&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>WorkspaceDetail</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Tracker&#x22; data-label=&#x22;UploadTracker&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;661.8691666666666&#x22; y=&#x22;177.8&#x22; width=&#x22;133.834&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;728.7861666666666&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>UploadTracker</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Preview&#x22; data-label=&#x22;DocumentPreviewPanel&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;250.70000000000005&#x22; width=&#x22;182.73999999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;99.36999999999999&#x22; y=&#x22;269.15000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>DocumentPreviewPanel</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Dialogs&#x22; data-label=&#x22;Dialogs: EditWorkspace, ShareWorkspace, UploadDocuments, ConfirmAction&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;218.73999999999995&#x22; y=&#x22;250.70000000000005&#x22; width=&#x22;492.47799999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;464.9789999999999&#x22; y=&#x22;269.15000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Dialogs: EditWorkspace, ShareWorkspace, UploadDocuments, ConfirmAction</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Store&#x22; data-label=&#x22;WorkspacesStore&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;245.45266666666657&#x22; y=&#x22;92.9&#x22; width=&#x22;150.877&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;320.89116666666655&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>WorkspacesStore</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Uploads&#x22; data-label=&#x22;UploadService and UploadTrackerStore&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;610.0748333333333&#x22; y=&#x22;92.9&#x22; width=&#x22;282.034&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;751.0918333333334&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>UploadService and UploadTrackerStore</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Picker&#x22; data-label=&#x22;PickWorkspace&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;101.72533333333325&#x22; y=&#x22;8&#x22; width=&#x22;137.539&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;170.49483333333325&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>PickWorkspace</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Mention&#x22; data-label=&#x22;WorkspaceMention&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;267.26433333333324&#x22; y=&#x22;8&#x22; width=&#x22;157.546&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;346.0373333333332&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>WorkspaceMention</text>
</g>
</svg>"
  chart="flowchart TD
  Shell[&#x22;WorkspacesShell&#x22;] --> List[&#x22;WorkspaceList&#x22;]
  Shell --> Detail[&#x22;WorkspaceDetail&#x22;]
  Shell --> Tracker[&#x22;UploadTracker&#x22;]
  Detail --> Preview[&#x22;DocumentPreviewPanel&#x22;]
  Detail --> Dialogs[&#x22;Dialogs: EditWorkspace, ShareWorkspace, UploadDocuments, ConfirmAction&#x22;]
  List --> Dialogs
  Store[&#x22;WorkspacesStore&#x22;] --> List
  Store --> Detail
  Uploads[&#x22;UploadService and UploadTrackerStore&#x22;] --> Tracker
  Picker[&#x22;PickWorkspace&#x22;] --> Store
  Mention[&#x22;WorkspaceMention&#x22;] --> Store"
/>

All of them read the same \`WorkspacesStore\`, so a change made in one — a role changed from "Manage access", a
status patched by the upload flow — shows in the others without anything being pushed.

## Prerequisites [#prerequisites]

* \`@sinequa/atomic\` 2.9 or later, which carries the Agent Workspace API the store calls (\`listWorkspaces\`,
  \`createWorkspace\`, \`addWorkspaceDocuments\`…), a backend that exposes \`api/v2/agent-workspace/*\`, and a configured
  client (\`setGlobalConfig\`, or the application's own bootstrap).
* Transloco, with the \`document-workspaces\` translation scope the package ships, and \`provideTranslocoMessageformat()\`:
  the plurals ("3 people have access") are written in ICU.
* The styles: the components are styled with galactik tokens and Tailwind utilities, so the application's Tailwind
  build scans the library, as it does for the rest of \`@sinequa/atomic-angular\`.

## What's next [#whats-next]

<Cards>
  <Card title="WorkspacesShell" href="/atomic-angular/workspaces/workspaces-shell">
    The whole view in one component.
  </Card>

  <Card title="List and detail" href="/atomic-angular/workspaces/list-and-detail">
    The parts the shell is made of, to lay out yourself.
  </Card>

  <Card title="Upload documents" href="/atomic-angular/workspaces/upload-documents">
    Staging files, sending them as one batch, and following their progress.
  </Card>

  <Card title="Mention workspaces" href="/atomic-angular/workspaces/mention-workspaces">
    Tick workspaces from a menu: search, select all, categories.
  </Card>

  <Card title="Custom elements" href="/atomic-angular/workspaces/custom-elements">
    The same view for a page that is not Angular.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"A *workspace* is a named set of documents that a user creates, fills by uploading files, shares with other\npeople and previews. It is backed by the Agent Workspace API of `@sinequa/atomic` (`api/v2/agent-workspace/*`)."},{heading:void 0,content:"The components ship from `@sinequa/atomic-angular/document-workspaces`. The custom elements built on them\n(`<lexiq-workspaces>`, `<lexiq-workspace-picker>`, `<lexiq-workspace-mention-list>`) ship from\n`@sinequa/atomic-angular/workspace-elements`, whose `@angular/elements` peer is optional — an Angular application\nnever needs it."},{heading:`how-the-parts-fit`,content:`\`WorkspacesShell\` is the whole view in one component. Every part it is made of is exported too, for a host that
wants its own layout. None of the parts navigates or opens a dialog it does not own: each one *says* what the user
asked for, and whoever hosts it decides.`},{heading:`how-the-parts-fit`,content:'All of them read the same `WorkspacesStore`, so a change made in one — a role changed from "Manage access", a\nstatus patched by the upload flow — shows in the others without anything being pushed.'},{heading:`prerequisites`,content:"`@sinequa/atomic` 2.9 or later, which carries the Agent Workspace API the store calls (`listWorkspaces`,\n`createWorkspace`, `addWorkspaceDocuments`…), a backend that exposes `api/v2/agent-workspace/*`, and a configured\nclient (`setGlobalConfig`, or the application's own bootstrap)."},{heading:`prerequisites`,content:'Transloco, with the `document-workspaces` translation scope the package ships, and `provideTranslocoMessageformat()`:\nthe plurals ("3 people have access") are written in ICU.'},{heading:`prerequisites`,content:"The styles: the components are styled with galactik tokens and Tailwind utilities, so the application's Tailwind\nbuild scans the library, as it does for the rest of `@sinequa/atomic-angular`."},{heading:`whats-next`,content:`The whole view in one component.`},{heading:`whats-next`,content:`The parts the shell is made of, to lay out yourself.`},{heading:`whats-next`,content:`Staging files, sending them as one batch, and following their progress.`},{heading:`whats-next`,content:`Tick workspaces from a menu: search, select all, categories.`},{heading:`whats-next`,content:`The same view for a page that is not Angular.`}],headings:[{id:`how-the-parts-fit`,content:`How the parts fit`},{id:`prerequisites`,content:`Prerequisites`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#how-the-parts-fit`,title:(0,n.jsx)(n.Fragment,{children:`How the parts fit`})},{depth:2,url:`#prerequisites`,title:(0,n.jsx)(n.Fragment,{children:`Prerequisites`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,em:`em`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...e.components},{Callout:r,Card:i,Cards:a,Mermaid:o}=t;return r||l(`Callout`,!0),i||l(`Card`,!0),a||l(`Cards`,!0),o||l(`Mermaid`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`A `,(0,n.jsx)(t.em,{children:`workspace`}),` is a named set of documents that a user creates, fills by uploading files, shares with other
people and previews. It is backed by the Agent Workspace API of `,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),` (`,(0,n.jsx)(t.code,{children:`api/v2/agent-workspace/*`}),`).`]}),`
`,(0,n.jsx)(r,{title:`Two entry points`,children:(0,n.jsxs)(t.p,{children:[`The components ship from `,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular/document-workspaces`}),`. The custom elements built on them
(`,(0,n.jsx)(t.code,{children:`<lexiq-workspaces>`}),`, `,(0,n.jsx)(t.code,{children:`<lexiq-workspace-picker>`}),`, `,(0,n.jsx)(t.code,{children:`<lexiq-workspace-mention-list>`}),`) ship from
`,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular/workspace-elements`}),`, whose `,(0,n.jsx)(t.code,{children:`@angular/elements`}),` peer is optional — an Angular application
never needs it.`]})}),`
`,(0,n.jsx)(t.h2,{id:`how-the-parts-fit`,children:`How the parts fit`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`WorkspacesShell`}),` is the whole view in one component. Every part it is made of is exported too, for a host that
wants its own layout. None of the parts navigates or opens a dialog it does not own: each one `,(0,n.jsx)(t.em,{children:`says`}),` what the user
asked for, and whoever hosts it decides.`]}),`
`,(0,n.jsx)(o,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900.1088333333332 307.6" width="900.1088333333332" height="307.6" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="Shell" data-to="List" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="508.1183333333333,129.8 508.1183333333333,153.8 317.9271666666666,153.8 317.9271666666666,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Shell" data-to="Detail" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="508.1183333333333,129.8 508.1183333333333,153.8 484.2071666666666,153.8 484.2071666666666,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Shell" data-to="Tracker" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="508.1183333333333,129.8 508.1183333333333,153.8 728.7861666666666,153.8 728.7861666666666,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Detail" data-to="Preview" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="484.2071666666666,214.70000000000002 484.2071666666666,232.70000000000005 99.36999999999999,232.70000000000005 99.36999999999999,250.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Detail" data-to="Dialogs" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="484.2071666666666,214.70000000000002 484.2071666666666,232.70000000000005 464.9789999999999,232.70000000000005 464.9789999999999,250.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="List" data-to="Dialogs" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="317.92716666666655,214.70000000000002 317.92716666666655,250.70000000000002 382.89933333333323,250.70000000000002 382.89933333333323,250.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Store" data-to="List" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="320.89116666666655,129.8 320.89116666666655,153.8 317.9271666666666,153.8 317.9271666666666,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Store" data-to="Detail" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="320.89116666666655,129.8 320.89116666666655,153.8 484.2071666666666,153.8 484.2071666666666,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Uploads" data-to="Tracker" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="751.0918333333332,129.8 751.0918333333334,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Picker" data-to="Store" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="170.49483333333325,44.900000000000006 170.49483333333325,68.9 320.89116666666655,68.9 320.89116666666655,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Mention" data-to="Store" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="346.0373333333332,44.900000000000006 346.0373333333332,68.9 320.89116666666655,68.9 320.89116666666655,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="node" data-id="Shell" data-label="WorkspacesShell" data-shape="rectangle">
  <rect x="434.1618333333333" y="92.9" width="147.913" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="508.1183333333333" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">WorkspacesShell</text>
</g>
<g class="node" data-id="List" data-label="WorkspaceList" data-shape="rectangle">
  <rect x="251.38066666666657" y="177.8" width="133.09300000000002" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="317.9271666666666" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">WorkspaceList</text>
</g>
<g class="node" data-id="Detail" data-label="WorkspaceDetail" data-shape="rectangle">
  <rect x="412.4736666666666" y="177.8" width="143.467" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="484.2071666666666" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">WorkspaceDetail</text>
</g>
<g class="node" data-id="Tracker" data-label="UploadTracker" data-shape="rectangle">
  <rect x="661.8691666666666" y="177.8" width="133.834" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="728.7861666666666" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">UploadTracker</text>
</g>
<g class="node" data-id="Preview" data-label="DocumentPreviewPanel" data-shape="rectangle">
  <rect x="8" y="250.70000000000005" width="182.73999999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="99.36999999999999" y="269.15000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">DocumentPreviewPanel</text>
</g>
<g class="node" data-id="Dialogs" data-label="Dialogs: EditWorkspace, ShareWorkspace, UploadDocuments, ConfirmAction" data-shape="rectangle">
  <rect x="218.73999999999995" y="250.70000000000005" width="492.47799999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="464.9789999999999" y="269.15000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Dialogs: EditWorkspace, ShareWorkspace, UploadDocuments, ConfirmAction</text>
</g>
<g class="node" data-id="Store" data-label="WorkspacesStore" data-shape="rectangle">
  <rect x="245.45266666666657" y="92.9" width="150.877" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="320.89116666666655" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">WorkspacesStore</text>
</g>
<g class="node" data-id="Uploads" data-label="UploadService and UploadTrackerStore" data-shape="rectangle">
  <rect x="610.0748333333333" y="92.9" width="282.034" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="751.0918333333334" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">UploadService and UploadTrackerStore</text>
</g>
<g class="node" data-id="Picker" data-label="PickWorkspace" data-shape="rectangle">
  <rect x="101.72533333333325" y="8" width="137.539" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="170.49483333333325" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">PickWorkspace</text>
</g>
<g class="node" data-id="Mention" data-label="WorkspaceMention" data-shape="rectangle">
  <rect x="267.26433333333324" y="8" width="157.546" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="346.0373333333332" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">WorkspaceMention</text>
</g>
</svg>`,chart:`flowchart TD
  Shell["WorkspacesShell"] --> List["WorkspaceList"]
  Shell --> Detail["WorkspaceDetail"]
  Shell --> Tracker["UploadTracker"]
  Detail --> Preview["DocumentPreviewPanel"]
  Detail --> Dialogs["Dialogs: EditWorkspace, ShareWorkspace, UploadDocuments, ConfirmAction"]
  List --> Dialogs
  Store["WorkspacesStore"] --> List
  Store --> Detail
  Uploads["UploadService and UploadTrackerStore"] --> Tracker
  Picker["PickWorkspace"] --> Store
  Mention["WorkspaceMention"] --> Store`}),`
`,(0,n.jsxs)(t.p,{children:[`All of them read the same `,(0,n.jsx)(t.code,{children:`WorkspacesStore`}),`, so a change made in one — a role changed from "Manage access", a
status patched by the upload flow — shows in the others without anything being pushed.`]}),`
`,(0,n.jsx)(t.h2,{id:`prerequisites`,children:`Prerequisites`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),` 2.9 or later, which carries the Agent Workspace API the store calls (`,(0,n.jsx)(t.code,{children:`listWorkspaces`}),`,
`,(0,n.jsx)(t.code,{children:`createWorkspace`}),`, `,(0,n.jsx)(t.code,{children:`addWorkspaceDocuments`}),`…), a backend that exposes `,(0,n.jsx)(t.code,{children:`api/v2/agent-workspace/*`}),`, and a configured
client (`,(0,n.jsx)(t.code,{children:`setGlobalConfig`}),`, or the application's own bootstrap).`]}),`
`,(0,n.jsxs)(t.li,{children:[`Transloco, with the `,(0,n.jsx)(t.code,{children:`document-workspaces`}),` translation scope the package ships, and `,(0,n.jsx)(t.code,{children:`provideTranslocoMessageformat()`}),`:
the plurals ("3 people have access") are written in ICU.`]}),`
`,(0,n.jsxs)(t.li,{children:[`The styles: the components are styled with galactik tokens and Tailwind utilities, so the application's Tailwind
build scans the library, as it does for the rest of `,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular`}),`.`]}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(a,{children:[(0,n.jsx)(i,{title:`WorkspacesShell`,href:`/atomic-angular/workspaces/workspaces-shell`,children:(0,n.jsx)(t.p,{children:`The whole view in one component.`})}),(0,n.jsx)(i,{title:`List and detail`,href:`/atomic-angular/workspaces/list-and-detail`,children:(0,n.jsx)(t.p,{children:`The parts the shell is made of, to lay out yourself.`})}),(0,n.jsx)(i,{title:`Upload documents`,href:`/atomic-angular/workspaces/upload-documents`,children:(0,n.jsx)(t.p,{children:`Staging files, sending them as one batch, and following their progress.`})}),(0,n.jsx)(i,{title:`Mention workspaces`,href:`/atomic-angular/workspaces/mention-workspaces`,children:(0,n.jsx)(t.p,{children:`Tick workspaces from a menu: search, select all, categories.`})}),(0,n.jsx)(i,{title:`Custom elements`,href:`/atomic-angular/workspaces/custom-elements`,children:(0,n.jsx)(t.p,{children:`The same view for a page that is not Angular.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};