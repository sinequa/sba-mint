import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`List and detail`,description:`Lay out the workspace list and a single workspace yourself — each says what the user asked for, and your host decides where it goes.`,icon:`LayoutList`},i=`

\`<workspace-list>\` shows every workspace the user can reach, as a grid or a list; \`<workspace-detail>\` shows one\r
workspace and its documents. Use them instead of [\`WorkspacesShell\`](/atomic-angular/workspaces/workspaces-shell) when the two belong\r
in different places of your layout, or when navigation is the router's business.

## Minimal example [#minimal-example]

<CodeSample id="list-and-detail-basic" title="A list that opens a detail">
  <Lang value="angular">
    \`\`\`ts title="workspaces.page.ts"
    import { Component, signal } from "@angular/core";\r
    import { EditWorkspace, UploadTracker, WorkspaceDetail, WorkspaceList } from "@sinequa/atomic-angular/document-workspaces";\r
\r
    @Component({\r
      selector: "workspaces-page",\r
      imports: [UploadTracker, WorkspaceDetail, WorkspaceList],\r
      template: \`\r
        <div class="h-[40rem]">\r
          @if (workspaceId(); as id) {\r
            <workspace-detail [workspaceId]="id" uploadEndpoint="/tus" (back)="workspaceId.set(null)" (deleted)="workspaceId.set(null)" />\r
          } @else {\r
            <workspace-list (opened)="workspaceId.set($event.id)" (createRequested)="add()" />\r
          }\r
        </div>\r
        <upload-tracker />\r
      \`,\r
    })\r
    export class WorkspacesPage {\r
      protected readonly workspaceId = signal<string | null>(null);\r
\r
      protected async add() {\r
        const result = await EditWorkspace.call({ mode: "add" });\r
        if (typeof result === "object" && "workspace" in result) this.workspaceId.set((result["workspace"] as { id: string }).id);\r
      }\r
    }
    \`\`\`
  </Lang>
</CodeSample>

\`EditWorkspace.call()\` without an injector needs \`provideCallable()\` from \`@sinequa/galactik\` in the application's\r
providers; the components themselves pass their own injector and never do.

## How it works [#how-it-works]

Both read \`WorkspacesStore\`, which is shared: the workspace and its documents are cached, so opening the same one\r
twice is instant, and a change made anywhere shows everywhere.

* **The list** refreshes each time it is shown — workspaces created by others since the last time appear, and\r
  the document counts match the server. The list already on screen stays until the answer lands, and a failure leaves\r
  it untouched behind an inline error. It filters by tab (all, editor, reader) and by search, and offers multi-selection\r
  and deletion for the workspaces the user can write to.\r
  A **Tags** filter (a multiple choice) and a **Sort by** select (Name by default, or Last modified, the most recent first)\r
  sit next to the search box, laid out like the ones of the Agents page. Both are done by the server and combine with\r
  the search and the tabs. Tags are read from the \`tags\` aggregation of the workspace search: the administrator must\r
  configure an aggregation named \`tags\` on the \`tags\` column (Administration > Agent Workspace > Aggregations), and\r
  without it the Tags select is left out. \`WorkspacesStore\` holds them (\`tagFilter\`, \`sort\`, \`tagOptions\`, \`filterByTags()\`,\r
  \`sortBy()\`), and \`<workspace-list-filters>\` draws the two selects for a layout of your own.
* **The detail** reads the workspace and its documents, with search, multi-selection, upload, edit, share and delete.\r
  Only someone who can write to the workspace sees the edit, share, delete, upload and select controls. A workspace\r
  can hold folders: see [Folders](#folders) below.

### Folders [#folders]

<Callout title="A folder is a record like any other">
  A folder is a record whose \`doctype\` is \`folder\`, and each record's \`treepath\` is the path of the folder that\r
  **holds** it, not its own path. The detail never reads the whole workspace: it asks the server for **one level at a\r
  time**, with a filter on that \`treepath\`.
</Callout>

While a search is active the list is flat (matches come from every folder under the one shown), so each card and row\r
shows where the document sits under its name: \`Workspace / Folder / Subfolder\`. A \`treepath\` starts with the index's\r
prefix and the root folder of the workspace (\`/Agent/deep folders/test/rules/\`): both stand for the workspace, so the\r
path begins with the workspace name and goes on with the folders after them (\`deep folders / test / rules\`). A document\r
at the root shows the workspace name alone.\r
Browsing a folder shows no path — the breadcrumb already says it.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 1061.8559999999998 540.553&#x22; width=&#x22;1061.8559999999998&#x22; height=&#x22;540.553&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;542.4134999999999,44.900000000000006 542.4134999999999,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;542.4134999999999,129.8 542.4134999999999,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;Clicks a folder&#x22; points=&#x22;492.0252499999999,328.9647500000001 492.0252499999999,391.35300000000007 171.24699999999996,391.35300000000007 171.24699999999996,483.653&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;E&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;Types a text&#x22; points=&#x22;542.4134999999999,379.35300000000007 542.4134999999999,483.653&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;F&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;Load more&#x22; points=&#x22;592.8017499999999,328.9647500000001 592.8017499999999,391.35300000000007 902.0944999999998,391.35300000000007 902.0944999999998,483.653&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;C&#x22; data-to=&#x22;D&#x22; data-label=&#x22;Clicks a folder&#x22;>
  <rect x=&#x22;128.74699999999996&#x22; y=&#x22;398.35300000000007&#x22; width=&#x22;84.17800000000003&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;170.83599999999996&#x22; y=&#x22;413.50300000000004&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>Clicks a folder</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;C&#x22; data-to=&#x22;E&#x22; data-label=&#x22;Types a text&#x22;>
  <rect x=&#x22;504.9134999999999&#x22; y=&#x22;422.35300000000007&#x22; width=&#x22;74.674&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;542.2504999999999&#x22; y=&#x22;437.50300000000004&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>Types a text</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;C&#x22; data-to=&#x22;F&#x22; data-label=&#x22;Load more&#x22;>
  <rect x=&#x22;867.5944999999998&#x22; y=&#x22;398.35300000000007&#x22; width=&#x22;68.14&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;901.6644999999999&#x22; y=&#x22;413.50300000000004&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>Load more</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;Open the workspace&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;461.4174999999999&#x22; y=&#x22;8&#x22; width=&#x22;161.99200000000002&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;542.4134999999999&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Open the workspace</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;First page of the root, treepath equals the root&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;391.0224999999999&#x22; y=&#x22;92.9&#x22; width=&#x22;302.7819999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;542.4134999999999&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>First page of the root, treepath equals the root</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;What does the user do?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;542.4134999999999,177.8 643.1899999999999,278.5765 542.4134999999999,379.353 441.6369999999999,278.5765&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;542.4134999999999&#x22; y=&#x22;278.5765&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>What does the user do?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;First page of that folder, treepath equals the folder&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;483.653&#x22; width=&#x22;326.4939999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;171.24699999999996&#x22; y=&#x22;502.103&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>First page of that folder, treepath equals the folder</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;First page of the matches, treepath like the folder shown&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;362.4939999999999&#x22; y=&#x22;483.653&#x22; width=&#x22;359.83899999999994&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;542.4134999999999&#x22; y=&#x22;502.103&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>First page of the matches, treepath like the folder shown</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;F&#x22; data-label=&#x22;Next page of the same folder and the same text&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;750.3329999999999&#x22; y=&#x22;483.653&#x22; width=&#x22;303.52299999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;902.0944999999998&#x22; y=&#x22;502.103&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Next page of the same folder and the same text</text>
</g>
</svg>"
  chart="flowchart TD\r
  A[Open the workspace] --> B[First page of the root, treepath equals the root]\r
  B --> C{What does the user do?}\r
  C -->|Clicks a folder| D[First page of that folder, treepath equals the folder]\r
  C -->|Types a text| E[First page of the matches, treepath like the folder shown]\r
  C -->|Load more| F[Next page of the same folder and the same text]"
/>

* **The root path is read once.** The documents at the root of a workspace carry \`/Agent/<workspace name>/\` as their\r
  \`treepath\`, which the workspace record does not tell. The detail reads it from one document of the workspace (its\r
  first two segments), and asks again if the workspace is renamed. An empty workspace has none to read, and lists nothing.
* **A folder** is listed before the files, with a folder icon. A click opens it — no preview — and asks the server for\r
  what it holds: \`treepath\` equal to the folder's own path, so only the files and folders directly inside it come back.\r
  The breadcrumb gains one crumb per folder opened, each leading back to its level. Its crumbs are read from the path\r
  itself: nothing is loaded for the folders above.
* **What a folder says**: how many items it holds (its files and its folders, not what is inside the subfolders). It\r
  costs one more search per level, for all the folders shown at once, and is best effort: a failure, or a level whose\r
  folders hold more than 1000 records between them, leaves the folders without a count. A folder has no date — the\r
  index gives it none, and nothing under it is read.
* **The document count** of a workspace counts files: a folder is not a document. It comes from the search the list runs\r
  to count the documents of every workspace it shows, and is read again after a folder is deleted, since what the folder\r
  held was never in the cache.
* **Deleting a folder** works like deleting a file — only its id is sent, and the server deletes what it holds. A folder\r
  can be ticked with files and deleted together with them, and a search that lists a folder with what is inside it\r
  sends the folder alone.
* **The search covers the folder shown and what is under it**: \`treepath like\` the folder's path, so a match in a\r
  parent folder is not returned. From the root that is the whole workspace. Matches are listed flat whatever their\r
  folder, and the folders say nothing about their content (the matches are only some of it). Clearing the box brings the\r
  level back once it has been read again — nothing is listed until then, rather than files out of their folders.\r
  Opening a folder from the matches clears the box, while choosing a crumb keeps the text and runs it in that folder.
* **Pagination.** Only the first page (100 records) of a level is read. "Load more" appends the next page of the same\r
  folder and the same text, and disappears once the last page is loaded. The background refresh reads again as many\r
  pages as were loaded, so it does not undo "Load more".

Which index columns the detail reads from a record:

| Column                             | Used for                                                                                              |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------- |
| \`filename\`                         | The name of a file (\`title\` is what the converter extracted from its content). Falls back to \`title\`. |
| \`title\`                            | The name of a **folder** — its \`filename\` is the stub's (\`src.htm\`).                                  |
| \`fileext\`, \`docformat\`, \`filename\` | The icon of a file: the first of the three that names a known family.                                 |
| \`doctype\`                          | \`folder\` (any case) marks a folder.                                                                   |
| \`treepath\`                         | The first path is the folder that holds the record. The server filters on it to read one level.       |
| \`size\`, \`modified\`                 | The size and the last update of a file. A folder has neither.                                         |

## Recipes [#recipes]

### Work with the files of a workspace, not its folders [#work-with-the-files-of-a-workspace-not-its-folders]

\`WorkspacesStore.documentsOf()\` returns the cached list as the search answered it: the level the workspace shows (a\r
folder's content, or what the box's text matches in it and under it), folders included. A folder has \`isFolder: true\`\r
and \`type: "folder"\`, and a \`treepath\` — the path of the folder that holds it — on every record. Filter on \`isFolder\`\r
when you want files only.

<CodeSample id="list-and-detail-files-only" title="The files of a workspace">
  <Lang value="angular">
    \`\`\`ts title="workspace-files.ts"
    import { Component, computed, inject, input } from "@angular/core";\r
    import { WorkspacesStore } from "@sinequa/atomic-angular/document-workspaces";\r
\r
    @Component({\r
      selector: "workspace-files",\r
      template: \`\r
        <p>{{ files().length }} files in {{ folders().length }} folders</p>\r
        <ul>\r
          @for (file of files(); track file.id) {\r
            <li>{{ file.name }} <small>{{ file.treepath }}</small></li>\r
          }\r
        </ul>\r
      \`,\r
    })\r
    export class WorkspaceFiles {\r
      readonly workspaceId = input.required<string>();\r
\r
      private readonly store = inject(WorkspacesStore);\r
      private readonly documents = computed(() => this.store.documentsOf(this.workspaceId()));\r
\r
      protected readonly files = computed(() => this.documents().filter(d => !d.isFolder));\r
      protected readonly folders = computed(() => this.documents().filter(d => d.isFolder));\r
    }
    \`\`\`
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{\r
  workspaceId: { type: &#x22;string&#x22;, description: &#x22;Required on <workspace-detail>. The workspace shown; changing it loads the other one.&#x22; },\r
  uploadEndpoint: { type: &#x22;string&#x22;, default: '&#x22;&#x22;', description: &#x22;<workspace-detail>: the tus endpoint uploads go to.&#x22; },\r
  previewedDocumentId: { type: &#x22;string | null&#x22;, default: &#x22;null&#x22;, description: &#x22;<workspace-detail>: the document open in the preview. A two-way model, so the host can open one and is told when it changes.&#x22; },\r
  queryName: { type: &#x22;string&#x22;, default: '&#x22;_mint_query&#x22;', description: &#x22;<workspace-detail>: the query the preview web service renders a document for.&#x22; },\r
  focusOnReady: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;<workspace-detail>: move the focus into the view once the workspace is loaded — the Upload button when it is empty and the user can upload, the search box otherwise. Once per workspace shown.&#x22; },\r
}"
/>

\`<workspace-list>\` has two outputs: \`opened\` (the \`Workspace\` chosen) and \`createRequested\`. \`<workspace-detail>\` has\r
four: \`back\`, \`deleted\` (the \`Workspace\`), \`workspaceUpdated\` (the \`Workspace\` as the server now has it) and\r
\`askFollowUp\` (\`AskFollowUp\`).

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Add workspace does nothing">
    The list never creates a workspace itself: it emits \`createRequested\` and leaves the dialog to its host. Handle the\r
    output — as above, with \`EditWorkspace.call({ mode: "add" })\`.
  </Accordion>

  <Accordion title="The list or the detail is cut off at the bottom of the page">
    Both fill their parent and scroll inside it (\`h-full\`). Give the parent a height, or a flex layout with\r
    \`min-h-0 flex-1\`.
  </Accordion>

  <Accordion title="A search in a folder does not find a file that sits in a parent folder">
    That is deliberate. The search covers the folder shown and the folders under it, not the ones above. Go back to a\r
    crumb above (the text stays in the box) or to the root of the workspace to search wider.
  </Accordion>

  <Accordion title="A folder says nothing about its content while the search box is filled">
    That is deliberate. A search lists the matches only, so a count computed from them would be wrong. Clear the box and the\r
    folder shows its item count again.
  </Accordion>

  <Accordion title="A folder shows no item count">
    The count is a separate search, best effort. It is left out when that search fails, or when the folders of the level\r
    hold more than 1000 records between them (a partial count would be a wrong one). Reading the level again — the refresh\r
    button — tries again.
  </Accordion>

  <Accordion title="Where does an upload land when a folder is open?">
    Under that folder: every file and folder is sent with the open folder's path in front of its own, and the upload dialog\r
    says so ("Files and folders will be added to Legal / Contracts"). At the root of the workspace nothing is added. The\r
    server places a document by the path in its name, so the \`folder\` option of \`UploadDocuments\` (the names from the root\r
    down) is all a custom layout has to pass to get the same behaviour.
  </Accordion>

  <Accordion title="What does the upload dialog show for a folder?">
    One line per folder, with the number of files under it, and a summary of the selection ("2 folders, 98 files"): a folder\r
    is not listed file by file. Each line has a button that takes it off the selection, a whole folder at once. Nothing is\r
    sent until Upload is pressed. The number of files a single upload may hold is the server's limit, set by its\r
    administrator: above it the whole upload is refused and the tracker shows the server's own message.
  </Accordion>

  <Accordion title="An uploaded folder is missing from the list, or fewer files arrived">
    A folder is sent as the files it holds, each named by its path (\`docs/2024/a.pdf\`): the server rebuilds the folders from\r
    those names, so an empty folder is not created. \`.DS_Store\`, \`Thumbs.db\` and \`desktop.ini\` are left out. A folder\r
    follows the upload limits like any other batch (at most 100 files per upload): past them the whole upload is refused.\r
    The picker chooses one folder at a time, while a drop takes several, mixed with files if you like.
  </Accordion>

  <Accordion title="No edit, share, upload or select buttons on a workspace">
    The user is a reader of that workspace: those controls are for creators and owners, and the server refuses the\r
    rest anyway.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Upload documents" href="/atomic-angular/workspaces/upload-documents">
    What the upload button and the tracker do.
  </Card>

  <Card title="Share a workspace" href="/atomic-angular/workspaces/share-a-workspace">
    The "Manage access" dialog the detail opens.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`<workspace-list>` shows every workspace the user can reach, as a grid or a list; `<workspace-detail>` shows one\r\nworkspace and its documents. Use them instead of `WorkspacesShell` when the two belong\r\nin different places of your layout, or when navigation is the router's business."},{heading:`minimal-example`,content:"`EditWorkspace.call()` without an injector needs `provideCallable()` from `@sinequa/galactik` in the application's\r\nproviders; the components themselves pass their own injector and never do."},{heading:`how-it-works`,content:"Both read `WorkspacesStore`, which is shared: the workspace and its documents are cached, so opening the same one\r\ntwice is instant, and a change made anywhere shows everywhere."},{heading:`how-it-works`,content:"**The list** refreshes each time it is shown — workspaces created by others since the last time appear, and\r\nthe document counts match the server. The list already on screen stays until the answer lands, and a failure leaves\r\nit untouched behind an inline error. It filters by tab (all, editor, reader) and by search, and offers multi-selection\r\nand deletion for the workspaces the user can write to.\r\nA **Tags** filter (a multiple choice) and a **Sort by** select (Name by default, or Last modified, the most recent first)\r\nsit next to the search box, laid out like the ones of the Agents page. Both are done by the server and combine with\r\nthe search and the tabs. Tags are read from the `tags` aggregation of the workspace search: the administrator must\r\nconfigure an aggregation named `tags` on the `tags` column (Administration > Agent Workspace > Aggregations), and\r\nwithout it the Tags select is left out. `WorkspacesStore` holds them (`tagFilter`, `sort`, `tagOptions`, `filterByTags()`,\r\n`sortBy()`), and `<workspace-list-filters>` draws the two selects for a layout of your own."},{heading:`how-it-works`,content:`**The detail** reads the workspace and its documents, with search, multi-selection, upload, edit, share and delete.\r
Only someone who can write to the workspace sees the edit, share, delete, upload and select controls. A workspace\r
can hold folders: see Folders below.`},{heading:`folders`,content:"A folder is a record whose `doctype` is `folder`, and each record's `treepath` is the path of the folder that\r\n**holds** it, not its own path. The detail never reads the whole workspace: it asks the server for **one level at a\r\ntime**, with a filter on that `treepath`."},{heading:`folders`,content:"While a search is active the list is flat (matches come from every folder under the one shown), so each card and row\r\nshows where the document sits under its name: `Workspace / Folder / Subfolder`. A `treepath` starts with the index's\r\nprefix and the root folder of the workspace (`/Agent/deep folders/test/rules/`): both stand for the workspace, so the\r\npath begins with the workspace name and goes on with the folders after them (`deep folders / test / rules`). A document\r\nat the root shows the workspace name alone.\r\nBrowsing a folder shows no path — the breadcrumb already says it."},{heading:`folders`,content:"**The root path is read once.** The documents at the root of a workspace carry `/Agent/<workspace name>/` as their\r\n`treepath`, which the workspace record does not tell. The detail reads it from one document of the workspace (its\r\nfirst two segments), and asks again if the workspace is renamed. An empty workspace has none to read, and lists nothing."},{heading:`folders`,content:`**A folder** is listed before the files, with a folder icon. A click opens it — no preview — and asks the server for\r
what it holds: \`treepath\` equal to the folder's own path, so only the files and folders directly inside it come back.\r
The breadcrumb gains one crumb per folder opened, each leading back to its level. Its crumbs are read from the path\r
itself: nothing is loaded for the folders above.`},{heading:`folders`,content:`**What a folder says**: how many items it holds (its files and its folders, not what is inside the subfolders). It\r
costs one more search per level, for all the folders shown at once, and is best effort: a failure, or a level whose\r
folders hold more than 1000 records between them, leaves the folders without a count. A folder has no date — the\r
index gives it none, and nothing under it is read.`},{heading:`folders`,content:`**The document count** of a workspace counts files: a folder is not a document. It comes from the search the list runs\r
to count the documents of every workspace it shows, and is read again after a folder is deleted, since what the folder\r
held was never in the cache.`},{heading:`folders`,content:`**Deleting a folder** works like deleting a file — only its id is sent, and the server deletes what it holds. A folder\r
can be ticked with files and deleted together with them, and a search that lists a folder with what is inside it\r
sends the folder alone.`},{heading:`folders`,content:`**The search covers the folder shown and what is under it**: \`treepath like\` the folder's path, so a match in a\r
parent folder is not returned. From the root that is the whole workspace. Matches are listed flat whatever their\r
folder, and the folders say nothing about their content (the matches are only some of it). Clearing the box brings the\r
level back once it has been read again — nothing is listed until then, rather than files out of their folders.\r
Opening a folder from the matches clears the box, while choosing a crumb keeps the text and runs it in that folder.`},{heading:`folders`,content:`**Pagination.** Only the first page (100 records) of a level is read. "Load more" appends the next page of the same\r
folder and the same text, and disappears once the last page is loaded. The background refresh reads again as many\r
pages as were loaded, so it does not undo "Load more".`},{heading:`folders`,content:`Which index columns the detail reads from a record:`},{heading:`folders`,content:`Column`},{heading:`folders`,content:`Used for`},{heading:`folders`,content:"`filename`"},{heading:`folders`,content:"The name of a file (`title` is what the converter extracted from its content). Falls back to `title`."},{heading:`folders`,content:"`title`"},{heading:`folders`,content:"The name of a **folder** — its `filename` is the stub's (`src.htm`)."},{heading:`folders`,content:"`fileext`, `docformat`, `filename`"},{heading:`folders`,content:`The icon of a file: the first of the three that names a known family.`},{heading:`folders`,content:"`doctype`"},{heading:`folders`,content:"`folder` (any case) marks a folder."},{heading:`folders`,content:"`treepath`"},{heading:`folders`,content:`The first path is the folder that holds the record. The server filters on it to read one level.`},{heading:`folders`,content:"`size`, `modified`"},{heading:`folders`,content:`The size and the last update of a file. A folder has neither.`},{heading:`work-with-the-files-of-a-workspace-not-its-folders`,content:"`WorkspacesStore.documentsOf()` returns the cached list as the search answered it: the level the workspace shows (a\r\nfolder's content, or what the box's text matches in it and under it), folders included. A folder has `isFolder: true`\r\nand `type: \"folder\"`, and a `treepath` — the path of the folder that holds it — on every record. Filter on `isFolder`\r\nwhen you want files only."},{heading:`options`,content:`<TypeTable
  type="{\r
  workspaceId: { type: &#x22;string&#x22;, description: &#x22;Required on <workspace-detail>. The workspace shown; changing it loads the other one.&#x22; },\r
  uploadEndpoint: { type: &#x22;string&#x22;, default: '&#x22;&#x22;', description: &#x22;<workspace-detail>: the tus endpoint uploads go to.&#x22; },\r
  previewedDocumentId: { type: &#x22;string | null&#x22;, default: &#x22;null&#x22;, description: &#x22;<workspace-detail>: the document open in the preview. A two-way model, so the host can open one and is told when it changes.&#x22; },\r
  queryName: { type: &#x22;string&#x22;, default: '&#x22;_mint_query&#x22;', description: &#x22;<workspace-detail>: the query the preview web service renders a document for.&#x22; },\r
  focusOnReady: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;<workspace-detail>: move the focus into the view once the workspace is loaded — the Upload button when it is empty and the user can upload, the search box otherwise. Once per workspace shown.&#x22; },\r
}"
/>`},{heading:`options`,content:"`<workspace-list>` has two outputs: `opened` (the `Workspace` chosen) and `createRequested`. `<workspace-detail>` has\r\nfour: `back`, `deleted` (the `Workspace`), `workspaceUpdated` (the `Workspace` as the server now has it) and\r\n`askFollowUp` (`AskFollowUp`)."},{heading:`pitfalls`,content:'The list never creates a workspace itself: it emits `createRequested` and leaves the dialog to its host. Handle the\r\noutput — as above, with `EditWorkspace.call({ mode: "add" })`.'},{heading:`pitfalls`,content:"Both fill their parent and scroll inside it (`h-full`). Give the parent a height, or a flex layout with\r\n`min-h-0 flex-1`."},{heading:`pitfalls`,content:`That is deliberate. The search covers the folder shown and the folders under it, not the ones above. Go back to a\r
crumb above (the text stays in the box) or to the root of the workspace to search wider.`},{heading:`pitfalls`,content:`That is deliberate. A search lists the matches only, so a count computed from them would be wrong. Clear the box and the\r
folder shows its item count again.`},{heading:`pitfalls`,content:`The count is a separate search, best effort. It is left out when that search fails, or when the folders of the level\r
hold more than 1000 records between them (a partial count would be a wrong one). Reading the level again — the refresh\r
button — tries again.`},{heading:`pitfalls`,content:`Under that folder: every file and folder is sent with the open folder's path in front of its own, and the upload dialog\r
says so ("Files and folders will be added to Legal / Contracts"). At the root of the workspace nothing is added. The\r
server places a document by the path in its name, so the \`folder\` option of \`UploadDocuments\` (the names from the root\r
down) is all a custom layout has to pass to get the same behaviour.`},{heading:`pitfalls`,content:`One line per folder, with the number of files under it, and a summary of the selection ("2 folders, 98 files"): a folder\r
is not listed file by file. Each line has a button that takes it off the selection, a whole folder at once. Nothing is\r
sent until Upload is pressed. The number of files a single upload may hold is the server's limit, set by its\r
administrator: above it the whole upload is refused and the tracker shows the server's own message.`},{heading:`pitfalls`,content:"A folder is sent as the files it holds, each named by its path (`docs/2024/a.pdf`): the server rebuilds the folders from\r\nthose names, so an empty folder is not created. `.DS_Store`, `Thumbs.db` and `desktop.ini` are left out. A folder\r\nfollows the upload limits like any other batch (at most 100 files per upload): past them the whole upload is refused.\r\nThe picker chooses one folder at a time, while a drop takes several, mixed with files if you like."},{heading:`pitfalls`,content:`The user is a reader of that workspace: those controls are for creators and owners, and the server refuses the\r
rest anyway.`},{heading:`whats-next`,content:`What the upload button and the tracker do.`},{heading:`whats-next`,content:`The "Manage access" dialog the detail opens.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`folders`,content:`Folders`},{id:`recipes`,content:`Recipes`},{id:`work-with-the-files-of-a-workspace-not-its-folders`,content:`Work with the files of a workspace, not its folders`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:3,url:`#folders`,title:(0,n.jsx)(n.Fragment,{children:`Folders`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#work-with-the-files-of-a-workspace-not-its-folders`,title:(0,n.jsx)(n.Fragment,{children:`Work with the files of a workspace, not its folders`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,TypeTable:f}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<workspace-list>`}),` shows every workspace the user can reach, as a grid or a list; `,(0,n.jsx)(t.code,{children:`<workspace-detail>`}),` shows one\r
workspace and its documents. Use them instead of `,(0,n.jsx)(t.a,{href:`/atomic-angular/workspaces/workspaces-shell`,children:(0,n.jsx)(t.code,{children:`WorkspacesShell`})}),` when the two belong\r
in different places of your layout, or when navigation is the router's business.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`list-and-detail-basic`,title:`A list that opens a detail`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`workspaces.page.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { EditWorkspace, UploadTracker, WorkspaceDetail, WorkspaceList } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular/document-workspaces"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"workspaces-page"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [UploadTracker, WorkspaceDetail, WorkspaceList],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div class="h-[40rem]">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      @if (workspaceId(); as id) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <workspace-detail [workspaceId]="id" uploadEndpoint="/tus" (back)="workspaceId.set(null)" (deleted)="workspaceId.set(null)" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      } @else {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <workspace-list (opened)="workspaceId.set($event.id)" (createRequested)="add()" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <upload-tracker />`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` WorkspacesPage`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` workspaceId`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` null`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`null`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` add`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` result`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` EditWorkspace.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`call`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ mode: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"add"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`typeof`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` result `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`===`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "object"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` &&`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "workspace"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` in`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` result) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.workspaceId.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`set`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`((result[`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"workspace"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`] `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`as`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`id`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }).id);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`EditWorkspace.call()`}),` without an injector needs `,(0,n.jsx)(t.code,{children:`provideCallable()`}),` from `,(0,n.jsx)(t.code,{children:`@sinequa/galactik`}),` in the application's\r
providers; the components themselves pass their own injector and never do.`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[`Both read `,(0,n.jsx)(t.code,{children:`WorkspacesStore`}),`, which is shared: the workspace and its documents are cached, so opening the same one\r
twice is instant, and a change made anywhere shows everywhere.`]}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`The list`}),` refreshes each time it is shown — workspaces created by others since the last time appear, and\r
the document counts match the server. The list already on screen stays until the answer lands, and a failure leaves\r
it untouched behind an inline error. It filters by tab (all, editor, reader) and by search, and offers multi-selection\r
and deletion for the workspaces the user can write to.\r
A `,(0,n.jsx)(t.strong,{children:`Tags`}),` filter (a multiple choice) and a `,(0,n.jsx)(t.strong,{children:`Sort by`}),` select (Name by default, or Last modified, the most recent first)\r
sit next to the search box, laid out like the ones of the Agents page. Both are done by the server and combine with\r
the search and the tabs. Tags are read from the `,(0,n.jsx)(t.code,{children:`tags`}),` aggregation of the workspace search: the administrator must\r
configure an aggregation named `,(0,n.jsx)(t.code,{children:`tags`}),` on the `,(0,n.jsx)(t.code,{children:`tags`}),` column (Administration > Agent Workspace > Aggregations), and\r
without it the Tags select is left out. `,(0,n.jsx)(t.code,{children:`WorkspacesStore`}),` holds them (`,(0,n.jsx)(t.code,{children:`tagFilter`}),`, `,(0,n.jsx)(t.code,{children:`sort`}),`, `,(0,n.jsx)(t.code,{children:`tagOptions`}),`, `,(0,n.jsx)(t.code,{children:`filterByTags()`}),`,\r
`,(0,n.jsx)(t.code,{children:`sortBy()`}),`), and `,(0,n.jsx)(t.code,{children:`<workspace-list-filters>`}),` draws the two selects for a layout of your own.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`The detail`}),` reads the workspace and its documents, with search, multi-selection, upload, edit, share and delete.\r
Only someone who can write to the workspace sees the edit, share, delete, upload and select controls. A workspace\r
can hold folders: see `,(0,n.jsx)(t.a,{href:`#folders`,children:`Folders`}),` below.`]}),`
`]}),`
`,(0,n.jsx)(t.h3,{id:`folders`,children:`Folders`}),`
`,(0,n.jsx)(a,{title:`A folder is a record like any other`,children:(0,n.jsxs)(t.p,{children:[`A folder is a record whose `,(0,n.jsx)(t.code,{children:`doctype`}),` is `,(0,n.jsx)(t.code,{children:`folder`}),`, and each record's `,(0,n.jsx)(t.code,{children:`treepath`}),` is the path of the folder that\r
`,(0,n.jsx)(t.strong,{children:`holds`}),` it, not its own path. The detail never reads the whole workspace: it asks the server for `,(0,n.jsx)(t.strong,{children:`one level at a\r
time`}),`, with a filter on that `,(0,n.jsx)(t.code,{children:`treepath`}),`.`]})}),`
`,(0,n.jsxs)(t.p,{children:[`While a search is active the list is flat (matches come from every folder under the one shown), so each card and row\r
shows where the document sits under its name: `,(0,n.jsx)(t.code,{children:`Workspace / Folder / Subfolder`}),`. A `,(0,n.jsx)(t.code,{children:`treepath`}),` starts with the index's\r
prefix and the root folder of the workspace (`,(0,n.jsx)(t.code,{children:`/Agent/deep folders/test/rules/`}),`): both stand for the workspace, so the\r
path begins with the workspace name and goes on with the folders after them (`,(0,n.jsx)(t.code,{children:`deep folders / test / rules`}),`). A document\r
at the root shows the workspace name alone.\r
Browsing a folder shows no path — the breadcrumb already says it.`]}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1061.8559999999998 540.553" width="1061.8559999999998" height="540.553" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="542.4134999999999,44.900000000000006 542.4134999999999,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="542.4134999999999,129.8 542.4134999999999,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="Clicks a folder" points="492.0252499999999,328.9647500000001 492.0252499999999,391.35300000000007 171.24699999999996,391.35300000000007 171.24699999999996,483.653" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="E" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="Types a text" points="542.4134999999999,379.35300000000007 542.4134999999999,483.653" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="F" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="Load more" points="592.8017499999999,328.9647500000001 592.8017499999999,391.35300000000007 902.0944999999998,391.35300000000007 902.0944999999998,483.653" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="C" data-to="D" data-label="Clicks a folder">
  <rect x="128.74699999999996" y="398.35300000000007" width="84.17800000000003" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="170.83599999999996" y="413.50300000000004" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">Clicks a folder</text>
</g>
<g class="edge-label" data-from="C" data-to="E" data-label="Types a text">
  <rect x="504.9134999999999" y="422.35300000000007" width="74.674" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="542.2504999999999" y="437.50300000000004" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">Types a text</text>
</g>
<g class="edge-label" data-from="C" data-to="F" data-label="Load more">
  <rect x="867.5944999999998" y="398.35300000000007" width="68.14" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="901.6644999999999" y="413.50300000000004" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">Load more</text>
</g>
<g class="node" data-id="A" data-label="Open the workspace" data-shape="rectangle">
  <rect x="461.4174999999999" y="8" width="161.99200000000002" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="542.4134999999999" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Open the workspace</text>
</g>
<g class="node" data-id="B" data-label="First page of the root, treepath equals the root" data-shape="rectangle">
  <rect x="391.0224999999999" y="92.9" width="302.7819999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="542.4134999999999" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">First page of the root, treepath equals the root</text>
</g>
<g class="node" data-id="C" data-label="What does the user do?" data-shape="diamond">
  <polygon points="542.4134999999999,177.8 643.1899999999999,278.5765 542.4134999999999,379.353 441.6369999999999,278.5765" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="542.4134999999999" y="278.5765" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">What does the user do?</text>
</g>
<g class="node" data-id="D" data-label="First page of that folder, treepath equals the folder" data-shape="rectangle">
  <rect x="8" y="483.653" width="326.4939999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="171.24699999999996" y="502.103" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">First page of that folder, treepath equals the folder</text>
</g>
<g class="node" data-id="E" data-label="First page of the matches, treepath like the folder shown" data-shape="rectangle">
  <rect x="362.4939999999999" y="483.653" width="359.83899999999994" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="542.4134999999999" y="502.103" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">First page of the matches, treepath like the folder shown</text>
</g>
<g class="node" data-id="F" data-label="Next page of the same folder and the same text" data-shape="rectangle">
  <rect x="750.3329999999999" y="483.653" width="303.52299999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="902.0944999999998" y="502.103" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Next page of the same folder and the same text</text>
</g>
</svg>`,chart:`flowchart TD\r
  A[Open the workspace] --> B[First page of the root, treepath equals the root]\r
  B --> C{What does the user do?}\r
  C -->|Clicks a folder| D[First page of that folder, treepath equals the folder]\r
  C -->|Types a text| E[First page of the matches, treepath like the folder shown]\r
  C -->|Load more| F[Next page of the same folder and the same text]`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`The root path is read once.`}),` The documents at the root of a workspace carry `,(0,n.jsx)(t.code,{children:`/Agent/<workspace name>/`}),` as their\r
`,(0,n.jsx)(t.code,{children:`treepath`}),`, which the workspace record does not tell. The detail reads it from one document of the workspace (its\r
first two segments), and asks again if the workspace is renamed. An empty workspace has none to read, and lists nothing.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`A folder`}),` is listed before the files, with a folder icon. A click opens it — no preview — and asks the server for\r
what it holds: `,(0,n.jsx)(t.code,{children:`treepath`}),` equal to the folder's own path, so only the files and folders directly inside it come back.\r
The breadcrumb gains one crumb per folder opened, each leading back to its level. Its crumbs are read from the path\r
itself: nothing is loaded for the folders above.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`What a folder says`}),`: how many items it holds (its files and its folders, not what is inside the subfolders). It\r
costs one more search per level, for all the folders shown at once, and is best effort: a failure, or a level whose\r
folders hold more than 1000 records between them, leaves the folders without a count. A folder has no date — the\r
index gives it none, and nothing under it is read.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`The document count`}),` of a workspace counts files: a folder is not a document. It comes from the search the list runs\r
to count the documents of every workspace it shows, and is read again after a folder is deleted, since what the folder\r
held was never in the cache.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Deleting a folder`}),` works like deleting a file — only its id is sent, and the server deletes what it holds. A folder\r
can be ticked with files and deleted together with them, and a search that lists a folder with what is inside it\r
sends the folder alone.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`The search covers the folder shown and what is under it`}),`: `,(0,n.jsx)(t.code,{children:`treepath like`}),` the folder's path, so a match in a\r
parent folder is not returned. From the root that is the whole workspace. Matches are listed flat whatever their\r
folder, and the folders say nothing about their content (the matches are only some of it). Clearing the box brings the\r
level back once it has been read again — nothing is listed until then, rather than files out of their folders.\r
Opening a folder from the matches clears the box, while choosing a crumb keeps the text and runs it in that folder.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Pagination.`}),` Only the first page (100 records) of a level is read. "Load more" appends the next page of the same\r
folder and the same text, and disappears once the last page is loaded. The background refresh reads again as many\r
pages as were loaded, so it does not undo "Load more".`]}),`
`]}),`
`,(0,n.jsx)(t.p,{children:`Which index columns the detail reads from a record:`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Column`}),(0,n.jsx)(t.th,{children:`Used for`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`filename`})}),(0,n.jsxs)(t.td,{children:[`The name of a file (`,(0,n.jsx)(t.code,{children:`title`}),` is what the converter extracted from its content). Falls back to `,(0,n.jsx)(t.code,{children:`title`}),`.`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`title`})}),(0,n.jsxs)(t.td,{children:[`The name of a `,(0,n.jsx)(t.strong,{children:`folder`}),` — its `,(0,n.jsx)(t.code,{children:`filename`}),` is the stub's (`,(0,n.jsx)(t.code,{children:`src.htm`}),`).`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`fileext`}),`, `,(0,n.jsx)(t.code,{children:`docformat`}),`, `,(0,n.jsx)(t.code,{children:`filename`})]}),(0,n.jsx)(t.td,{children:`The icon of a file: the first of the three that names a known family.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`doctype`})}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`folder`}),` (any case) marks a folder.`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`treepath`})}),(0,n.jsx)(t.td,{children:`The first path is the folder that holds the record. The server filters on it to read one level.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`size`}),`, `,(0,n.jsx)(t.code,{children:`modified`})]}),(0,n.jsx)(t.td,{children:`The size and the last update of a file. A folder has neither.`})]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`work-with-the-files-of-a-workspace-not-its-folders`,children:`Work with the files of a workspace, not its folders`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`WorkspacesStore.documentsOf()`}),` returns the cached list as the search answered it: the level the workspace shows (a\r
folder's content, or what the box's text matches in it and under it), folders included. A folder has `,(0,n.jsx)(t.code,{children:`isFolder: true`}),`\r
and `,(0,n.jsx)(t.code,{children:`type: "folder"`}),`, and a `,(0,n.jsx)(t.code,{children:`treepath`}),` — the path of the folder that holds it — on every record. Filter on `,(0,n.jsx)(t.code,{children:`isFolder`}),`\r
when you want files only.`]}),`
`,(0,n.jsx)(c,{id:`list-and-detail-files-only`,title:`The files of a workspace`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`workspace-files.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, computed, inject, input } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { WorkspacesStore } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular/document-workspaces"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"workspace-files"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <p>{{ files().length }} files in {{ folders().length }} folders</p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <ul>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      @for (file of files(); track file.id) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <li>{{ file.name }} <small>{{ file.treepath }}</small></li>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </ul>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` WorkspaceFiles`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` workspaceId`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` input.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`required`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` store`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(WorkspacesStore);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` documents`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` computed`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.store.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`documentsOf`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`workspaceId`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()));`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` files`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` computed`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`documents`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`().`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`filter`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`d`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` !`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`d.isFolder));`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` folders`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` computed`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`documents`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`().`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`filter`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`d`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` d.isFolder));`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(f,{type:{workspaceId:{type:`string`,description:`Required on <workspace-detail>. The workspace shown; changing it loads the other one.`},uploadEndpoint:{type:`string`,default:`""`,description:`<workspace-detail>: the tus endpoint uploads go to.`},previewedDocumentId:{type:`string | null`,default:`null`,description:`<workspace-detail>: the document open in the preview. A two-way model, so the host can open one and is told when it changes.`},queryName:{type:`string`,default:`"_mint_query"`,description:`<workspace-detail>: the query the preview web service renders a document for.`},focusOnReady:{type:`boolean`,default:`false`,description:`<workspace-detail>: move the focus into the view once the workspace is loaded — the Upload button when it is empty and the user can upload, the search box otherwise. Once per workspace shown.`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<workspace-list>`}),` has two outputs: `,(0,n.jsx)(t.code,{children:`opened`}),` (the `,(0,n.jsx)(t.code,{children:`Workspace`}),` chosen) and `,(0,n.jsx)(t.code,{children:`createRequested`}),`. `,(0,n.jsx)(t.code,{children:`<workspace-detail>`}),` has\r
four: `,(0,n.jsx)(t.code,{children:`back`}),`, `,(0,n.jsx)(t.code,{children:`deleted`}),` (the `,(0,n.jsx)(t.code,{children:`Workspace`}),`), `,(0,n.jsx)(t.code,{children:`workspaceUpdated`}),` (the `,(0,n.jsx)(t.code,{children:`Workspace`}),` as the server now has it) and\r
`,(0,n.jsx)(t.code,{children:`askFollowUp`}),` (`,(0,n.jsx)(t.code,{children:`AskFollowUp`}),`).`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`Add workspace does nothing`,children:(0,n.jsxs)(t.p,{children:[`The list never creates a workspace itself: it emits `,(0,n.jsx)(t.code,{children:`createRequested`}),` and leaves the dialog to its host. Handle the\r
output — as above, with `,(0,n.jsx)(t.code,{children:`EditWorkspace.call({ mode: "add" })`}),`.`]})}),(0,n.jsx)(r,{title:`The list or the detail is cut off at the bottom of the page`,children:(0,n.jsxs)(t.p,{children:[`Both fill their parent and scroll inside it (`,(0,n.jsx)(t.code,{children:`h-full`}),`). Give the parent a height, or a flex layout with\r
`,(0,n.jsx)(t.code,{children:`min-h-0 flex-1`}),`.`]})}),(0,n.jsx)(r,{title:`A search in a folder does not find a file that sits in a parent folder`,children:(0,n.jsx)(t.p,{children:`That is deliberate. The search covers the folder shown and the folders under it, not the ones above. Go back to a\r
crumb above (the text stays in the box) or to the root of the workspace to search wider.`})}),(0,n.jsx)(r,{title:`A folder says nothing about its content while the search box is filled`,children:(0,n.jsx)(t.p,{children:`That is deliberate. A search lists the matches only, so a count computed from them would be wrong. Clear the box and the\r
folder shows its item count again.`})}),(0,n.jsx)(r,{title:`A folder shows no item count`,children:(0,n.jsx)(t.p,{children:`The count is a separate search, best effort. It is left out when that search fails, or when the folders of the level\r
hold more than 1000 records between them (a partial count would be a wrong one). Reading the level again — the refresh\r
button — tries again.`})}),(0,n.jsx)(r,{title:`Where does an upload land when a folder is open?`,children:(0,n.jsxs)(t.p,{children:[`Under that folder: every file and folder is sent with the open folder's path in front of its own, and the upload dialog\r
says so ("Files and folders will be added to Legal / Contracts"). At the root of the workspace nothing is added. The\r
server places a document by the path in its name, so the `,(0,n.jsx)(t.code,{children:`folder`}),` option of `,(0,n.jsx)(t.code,{children:`UploadDocuments`}),` (the names from the root\r
down) is all a custom layout has to pass to get the same behaviour.`]})}),(0,n.jsx)(r,{title:`What does the upload dialog show for a folder?`,children:(0,n.jsx)(t.p,{children:`One line per folder, with the number of files under it, and a summary of the selection ("2 folders, 98 files"): a folder\r
is not listed file by file. Each line has a button that takes it off the selection, a whole folder at once. Nothing is\r
sent until Upload is pressed. The number of files a single upload may hold is the server's limit, set by its\r
administrator: above it the whole upload is refused and the tracker shows the server's own message.`})}),(0,n.jsx)(r,{title:`An uploaded folder is missing from the list, or fewer files arrived`,children:(0,n.jsxs)(t.p,{children:[`A folder is sent as the files it holds, each named by its path (`,(0,n.jsx)(t.code,{children:`docs/2024/a.pdf`}),`): the server rebuilds the folders from\r
those names, so an empty folder is not created. `,(0,n.jsx)(t.code,{children:`.DS_Store`}),`, `,(0,n.jsx)(t.code,{children:`Thumbs.db`}),` and `,(0,n.jsx)(t.code,{children:`desktop.ini`}),` are left out. A folder\r
follows the upload limits like any other batch (at most 100 files per upload): past them the whole upload is refused.\r
The picker chooses one folder at a time, while a drop takes several, mixed with files if you like.`]})}),(0,n.jsx)(r,{title:`No edit, share, upload or select buttons on a workspace`,children:(0,n.jsx)(t.p,{children:`The user is a reader of that workspace: those controls are for creators and owners, and the server refuses the\r
rest anyway.`})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Upload documents`,href:`/atomic-angular/workspaces/upload-documents`,children:(0,n.jsx)(t.p,{children:`What the upload button and the tracker do.`})}),(0,n.jsx)(o,{title:`Share a workspace`,href:`/atomic-angular/workspaces/share-a-workspace`,children:(0,n.jsx)(t.p,{children:`The "Manage access" dialog the detail opens.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};