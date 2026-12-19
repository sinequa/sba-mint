import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Mention workspaces`,description:`Let the user tick the workspaces to mention — in a chat's "+" menu or an agent's configuration — with search, select all, categories and a new-workspace button, as a ready-made menu or as pieces you lay out yourself.`,icon:`AtSign`},i=`

\`<workspace-mention>\` is the workspaces as rows to tick. Empty, it is a ready-made menu; with your own content inside, it only
provides the state — search, category, ticks, "select all", "new workspace" — and you lay out the pieces and the rows as you like.

## Minimal example [#minimal-example]

<CodeSample id="mention-workspaces-basic" title="The ready-made menu">
  <Lang value="angular">
    \`\`\`ts title="mention-menu.component.ts"
    import { Component } from "@angular/core";
    import { type MentionSelection, WorkspaceMention } from "@sinequa/atomic-angular/document-workspaces";

    @Component({
      selector: "mention-menu-example",
      imports: [WorkspaceMention],
      template: \`
        <workspace-mention
          searchable
          selectAll
          allowCreate
          (selectionChanged)="changed($event)"
          (workspaceCreated)="created($event.id)" />
      \`,
    })
    export class MentionMenuExample {
      changed(selection: MentionSelection) {
        console.log(selection.ids, selection.count);
      }

      created(id: string) {
        console.log("created", id);
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

The search box, "select all" and "new workspace" are each switched on by an input, all off by default: with none of them,
\`<workspace-mention>\` is just the rows (and \`<workspace-mention-list>\`, which predates it, is the same menu under its old
name, with the same inputs).

## How it works [#how-it-works]

\`<workspace-mention>\` owns the state, and everything inside it reads it. The state comes from \`injectWorkspaceMention()\`, so a
component that wants no markup of ours can call that directly.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 849.3299999999999 204.25&#x22; width=&#x22;849.3299999999999&#x22; height=&#x22;204.25&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;Root&#x22; data-to=&#x22;State&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;315.2180000000001,152.175 327.2180000000001,152.175 327.2180000000001,100.57499999999999 339.2180000000001,100.57499999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Store&#x22; data-to=&#x22;State&#x22; data-style=&#x22;dotted&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no selectedIds&#x22; points=&#x22;189.258,30.524999999999977 327.2180000000001,30.524999999999977 327.2180000000001,82.125 339.2180000000001,82.125&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; stroke-dasharray=&#x22;4 4&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Host&#x22; data-to=&#x22;State&#x22; data-style=&#x22;dotted&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;selectedIds&#x22; points=&#x22;178.92000000000004,95.425 327.2180000000001,95.425 327.2180000000001,91.35 339.2180000000001,91.35&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; stroke-dasharray=&#x22;4 4&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;State&#x22; data-to=&#x22;Pieces&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;527.886,91.35 545.886,91.35 545.886,26.450000000000003 563.886,26.450000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;State&#x22; data-to=&#x22;Rows&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;527.886,91.35 545.886,91.35 545.886,91.35 563.886,91.35&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;State&#x22; data-to=&#x22;Out&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;527.886,91.35 545.886,91.35 545.886,156.25 563.886,156.25&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Store&#x22; data-to=&#x22;State&#x22; data-label=&#x22;no selectedIds&#x22;>
  <rect x=&#x22;233.25799999999998&#x22; y=&#x22;14.524999999999975&#x22; width=&#x22;85.96000000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;276.238&#x22; y=&#x22;29.674999999999976&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no selectedIds</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Host&#x22; data-to=&#x22;State&#x22; data-label=&#x22;selectedIds&#x22;>
  <rect x=&#x22;222.92000000000007&#x22; y=&#x22;79.425&#x22; width=&#x22;72.298&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;259.0690000000001&#x22; y=&#x22;94.575&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>selectedIds</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Root&#x22; data-label=&#x22;workspace-mention&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;158.41300000000004&#x22; y=&#x22;133.725&#x22; width=&#x22;156.805&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;236.81550000000004&#x22; y=&#x22;152.175&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>workspace-mention</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;State&#x22; data-label=&#x22;injectWorkspaceMention&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;339.2180000000001&#x22; y=&#x22;72.89999999999999&#x22; width=&#x22;188.66799999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;433.552&#x22; y=&#x22;91.35&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>injectWorkspaceMention</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Store&#x22; data-label=&#x22;WorkspacesStore ticks&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;12.074999999999989&#x22; width=&#x22;181.258&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;98.629&#x22; y=&#x22;30.52499999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>WorkspacesStore ticks</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Host&#x22; data-label=&#x22;Your selectedIds&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;36.93500000000003&#x22; y=&#x22;76.975&#x22; width=&#x22;141.985&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;107.92750000000004&#x22; y=&#x22;95.425&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Your selectedIds</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Pieces&#x22; data-label=&#x22;search, select-all, new, tabs&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;563.886&#x22; y=&#x22;8&#x22; width=&#x22;202.00599999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;664.8889999999999&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>search, select-all, new, tabs</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Rows&#x22; data-label=&#x22;Your rows from items&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;563.886&#x22; y=&#x22;72.89999999999999&#x22; width=&#x22;162.73300000000003&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;645.2524999999999&#x22; y=&#x22;91.35&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Your rows from items</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Out&#x22; data-label=&#x22;selectionChanged and workspaceCreated&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;563.886&#x22; y=&#x22;137.8&#x22; width=&#x22;289.44399999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;708.608&#x22; y=&#x22;156.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>selectionChanged and workspaceCreated</text>
</g>
</svg>"
  chart="flowchart LR
  Root[&#x22;workspace-mention&#x22;] --> State[&#x22;injectWorkspaceMention&#x22;]
  Store[&#x22;WorkspacesStore ticks&#x22;] -. no selectedIds .-> State
  Host[&#x22;Your selectedIds&#x22;] -. selectedIds .-> State
  State --> Pieces[&#x22;search, select-all, new, tabs&#x22;]
  State --> Rows[&#x22;Your rows from items&#x22;]
  State --> Out[&#x22;selectionChanged and workspaceCreated&#x22;]"
/>

* **Where the ticks live.** Without \`selectedIds\` they are in \`WorkspacesStore\`, so every menu on screen shows the same ones. With
  \`selectedIds\` they are yours: the store is left alone, and you hear each change from \`selectionChanged\` and feed it back.
* **Select all** works on what is displayed — the current category and search — and unticks them all when they already are.
  What the search hides keeps its tick. It shows a mixed state when only some of the displayed rows are ticked.
* **New workspace** opens the dialog of the workspaces page. The workspace it makes is ticked and shown: the category goes back
  to "all" and the search is cleared, so it is not hidden.
* **Every workspace is offered**, the ones shared read-only too — mentioning one only reads it. A \`predicate\` narrows that.
* **With content inside**, the ready-made menu is not drawn: the element is only the provider of the state.

## Recipes [#recipes]

### Search the description too, or narrow what is offered [#search-the-description-too-or-narrow-what-is-offered]

<CodeSample id="mention-workspaces-search" title="searchFields and predicate">
  <Lang value="angular">
    \`\`\`ts title="mention-search.component.ts"
    import { Component, signal } from "@angular/core";
    import { WorkspaceMention, type Workspace } from "@sinequa/atomic-angular/document-workspaces";

    @Component({
      selector: "mention-search-example",
      imports: [WorkspaceMention],
      template: \`
        <workspace-mention searchable searchFields="name+description" />
        <workspace-mention searchable selectAll [predicate]="writableOnly" [selectedIds]="ids()" (selectionChanged)="ids.set($event.ids)" />
      \`,
    })
    export class MentionSearchExample {
      readonly ids = signal<readonly string[]>([]);
      readonly writableOnly = (workspace: Workspace) => workspace.currentUserRole !== "reader";
    }
    \`\`\`
  </Lang>
</CodeSample>

The search ignores case and accents. By default it matches the name only; \`name+description\` matches either.

### Lay the pieces out yourself, and keep the ticks in a configuration [#lay-the-pieces-out-yourself-and-keep-the-ticks-in-a-configuration]

Put content inside \`<workspace-mention>\` and take the state with a template reference. The ticks here belong to an agent's
configuration, not to the store.

<CodeSample id="mention-workspaces-pieces" title="Pieces and your own rows">
  <Lang value="angular">
    \`\`\`ts title="mention-pieces.component.ts"
    import { Component, signal } from "@angular/core";
    import {
      WorkspaceMention,
      WorkspaceMentionNew,
      WorkspaceMentionSearch,
      WorkspaceMentionSelectAll,
      WorkspaceMentionTabs,
    } from "@sinequa/atomic-angular/document-workspaces";
    import { CheckboxComponent } from "@sinequa/galactik";

    @Component({
      selector: "mention-pieces-example",
      imports: [WorkspaceMention, WorkspaceMentionNew, WorkspaceMentionSearch, WorkspaceMentionSelectAll, WorkspaceMentionTabs, CheckboxComponent],
      template: \`
        <workspace-mention
          #ws="workspaceMention"
          searchFields="name+description"
          [selectedIds]="config().workspaces"
          (selectionChanged)="save($event.ids)">
          <workspace-mention-tabs />
          <div class="flex flex-wrap items-center gap-2">
            <workspace-mention-search class="min-w-44 flex-1" />
            <workspace-mention-new />
          </div>
          <workspace-mention-select-all />
          @for (w of ws.items(); track w.id) {
            <checkbox [checked]="w.selected" (checkedChange)="ws.toggle(w.id, $event)">
              <strong>{{ w.name }}</strong> — {{ w.description }} ({{ w.documentCount }} docs)
            </checkbox>
          }
        </workspace-mention>
      \`,
    })
    export class MentionPiecesExample {
      readonly config = signal({ name: "My agent", workspaces: [] as string[] });

      save(ids: string[]) {
        this.config.update(config => ({ ...config, workspaces: ids }));
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

\`ws.items()\` are the rows the search, the category and the predicate leave, each with its \`id\`, \`name\`, \`description\`, \`color\`,
\`documentCount\` and whether it is \`selected\`.

### Impose workspaces, or tick some at the start [#impose-workspaces-or-tick-some-at-the-start]

An agent can carry workspaces the chat must always search (**static**), and a host can pre-select some the user may still
untick (**pre-applied**). Pass the two lists; either, both or none. The menu does the rest.

<CodeSample id="mention-workspaces-static" title="Static and pre-applied workspaces">
  <Lang value="angular">
    \`\`\`ts title="mention-static.component.ts"
    import { Component, signal, viewChild } from "@angular/core";
    import { type MentionSelection, WorkspaceMentionList } from "@sinequa/atomic-angular/document-workspaces";

    @Component({
      selector: "mention-static-example",
      imports: [WorkspaceMentionList],
      template: \`
        <workspace-mention-list
          searchable
          selectAll
          [staticIds]="['ws1']"
          [preAppliedIds]="['ws2', 'ws3']"
          [selectedIds]="ids()"
          (selectionChanged)="changed($event)" />
        <p>{{ count() }} selected</p>
        <button type="button" (click)="newChat()">New chat</button>
      \`,
    })
    export class MentionStaticExample {
      readonly list = viewChild.required(WorkspaceMentionList);
      readonly ids = signal<readonly string[]>([]);
      readonly count = signal(0);

      changed(selection: MentionSelection) {
        // \`ids\` goes into contextProperties.applicationContext.workspaces as it is
        this.ids.set(selection.ids);
        this.count.set(selection.count);
      }

      newChat() {
        this.list().reset();
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

With static \`["ws1"]\`, pre-applied \`["ws2", "ws3"]\`, \`ws3\` unticked and \`ws4\` ticked, \`selectionChanged\` carries \`ids: ["ws1", "ws2", "ws4"]\`.

|                                 | Static                                            | Pre-applied | Others      |
| ------------------------------- | ------------------------------------------------- | ----------- | ----------- |
| Ticked at the start             | yes                                               | yes         | no          |
| The user can untick             | no (the box is disabled, with "Set by the agent") | yes         | yes         |
| "Select all" and "Unselect all" | stays ticked                                      | follows     | follows     |
| In \`ids\`                        | always                                            | when ticked | when ticked |
| In \`count\`                      | yes                                               | when ticked | when ticked |

An id in both lists is static. Static workspaces are listed first. A workspace the user cannot reach (deleted, or not shared with them)
is never listed. A static one is still in \`ids\` — the search enforces the rights — but not in \`count\`; a pre-applied one is neither sent nor counted.

The menu tells the host the starting selection through \`selectionChanged\` as soon as the list is ready, unless the host already ticked
something. Call \`reset()\` for a new chat or an agent switch: it goes back to static + pre-applied, not to empty.

### Put the categories in a sidebar [#put-the-categories-in-a-sidebar]

\`<workspace-mention-tabs>\` draws the categories as tabs. To draw them another way, read \`tabs\`, \`tab\` and \`counts()\` from the
state: \`all\`, owned (\`creator\` or \`owner\`) and shared (\`reader\`).

<CodeSample id="mention-workspaces-sidebar" title="Categories in a sidebar">
  <Lang value="angular">
    \`\`\`ts title="mention-sidebar.component.ts"
    import { Component, signal } from "@angular/core";
    import { WorkspaceMention, WorkspaceMentionSearch, WorkspaceMentionSelectAll } from "@sinequa/atomic-angular/document-workspaces";
    import { CheckboxComponent } from "@sinequa/galactik";

    @Component({
      selector: "mention-sidebar-example",
      imports: [WorkspaceMention, WorkspaceMentionSearch, WorkspaceMentionSelectAll, CheckboxComponent],
      template: \`
        <workspace-mention #side="workspaceMention" [selectedIds]="ids()" (selectionChanged)="ids.set($event.ids)">
          <nav aria-label="Categories">
            @for (t of side.tabs; track t.id) {
              <button type="button" [attr.aria-pressed]="side.tab() === t.id" (click)="side.tab.set(t.id)">
                {{ labels[t.id] }} ({{ side.counts()[t.id] }})
              </button>
            }
          </nav>
          <workspace-mention-search />
          <workspace-mention-select-all />
          @for (w of side.items(); track w.id) {
            <checkbox [checked]="w.selected" (checkedChange)="side.toggle(w.id, $event)">{{ w.name }}</checkbox>
          } @empty {
            <p>Nothing here.</p>
          }
        </workspace-mention>
      \`,
    })
    export class MentionSidebarExample {
      readonly ids = signal<readonly string[]>([]);
      readonly labels = { all: "All", editor: "Owned", reader: "Shared" };
    }
    \`\`\`
  </Lang>
</CodeSample>

A workspace has no "favorites" notion yet, so there is no such category. \`predicate\` is where one would plug in.

### Change the look of the search box and the button [#change-the-look-of-the-search-box-and-the-button]

\`<workspace-mention-search>\` takes \`size\`, \`placeholder\` and \`aria-label\`. \`<workspace-mention-new>\` takes the button's
own \`variant\`, \`scheme\` and \`size\`, and content placed inside replaces its icon and label.

<CodeSample id="mention-workspaces-look" title="Size, variant and label">
  <Lang value="angular">
    \`\`\`ts title="mention-look.component.ts"
    import { Component } from "@angular/core";
    import { WorkspaceMention, WorkspaceMentionNew, WorkspaceMentionSearch } from "@sinequa/atomic-angular/document-workspaces";

    @Component({
      selector: "mention-look-example",
      imports: [WorkspaceMention, WorkspaceMentionNew, WorkspaceMentionSearch],
      template: \`
        <workspace-mention>
          <workspace-mention-search size="lg" placeholder="Find a workspace" aria-label="Workspaces" />
          <workspace-mention-new variant="primary" scheme="default" size="lg">Add a workspace</workspace-mention-new>
        </workspace-mention>
      \`,
    })
    export class MentionLookExample {}
    \`\`\`
  </Lang>
</CodeSample>

### Use the state with no component of ours [#use-the-state-with-no-component-of-ours]

\`injectWorkspaceMention()\` gives the same state with no markup. Call it from a component's field initializer.

<CodeSample id="mention-workspaces-headless" title="injectWorkspaceMention">
  <Lang value="angular">
    \`\`\`ts title="mention-headless.component.ts"
    import { Component } from "@angular/core";
    import { injectWorkspaceMention } from "@sinequa/atomic-angular/document-workspaces";

    @Component({
      selector: "mention-headless-example",
      template: \`
        <input #search placeholder="Filter…" [value]="mention.query()" (input)="mention.query.set(search.value)" />
        @for (w of mention.items(); track w.id) {
          <button type="button" [attr.aria-pressed]="w.selected" (click)="mention.toggle(w.id, !w.selected)">{{ w.name }}</button>
        }
        <button type="button" (click)="mention.toggleAll()">{{ mention.allSelected() ? "Unselect all" : "Select all" }}</button>
        <button type="button" (click)="mention.create()">New workspace…</button>
        <p>{{ mention.count() }} selected</p>
      \`,
    })
    export class MentionHeadlessExample {
      protected readonly mention = injectWorkspaceMention({ searchFields: () => "name+description" });
    }
    \`\`\`
  </Lang>
</CodeSample>

Its options are read reactively, so they are functions: \`searchFields\`, \`selectedIds\`, \`predicate\`, and the callbacks \`onSelectionChange\`
and \`onCreated\`.

## Options [#options]

<TypeTable
  type="{
  searchFields: { type: '&#x22;name&#x22; | &#x22;name+description&#x22;', default: '&#x22;name&#x22;', description: &#x22;<workspace-mention>: what the search matches.&#x22; },
  selectedIds: { type: &#x22;readonly string[] | undefined&#x22;, default: &#x22;undefined&#x22;, description: &#x22;<workspace-mention>: the ticked ids when you own the selection. Left alone, the ticks live in WorkspacesStore, which is then not written to.&#x22; },
  predicate: { type: &#x22;(workspace: Workspace) => boolean&#x22;, default: &#x22;undefined&#x22;, description: &#x22;<workspace-mention>: an extra condition a workspace must meet to be offered, on top of the category and the search.&#x22; },
  staticIds: { type: &#x22;readonly string[] | undefined&#x22;, default: &#x22;undefined&#x22;, description: &#x22;The workspaces the agent imposes: ticked, listed first, not removable, kept by select all. Always in the ids you hear, reachable or not.&#x22; },
  preAppliedIds: { type: &#x22;readonly string[] | undefined&#x22;, default: &#x22;undefined&#x22;, description: &#x22;The workspaces ticked at the start that the user can untick. One the user cannot reach is neither listed, counted nor sent.&#x22; },
  searchable: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Empty <workspace-mention> only: shows the search box.&#x22; },
  selectAll: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Empty <workspace-mention> only: shows select all.&#x22; },
  allowCreate: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Empty <workspace-mention> only: shows new workspace.&#x22; },
  size: { type: &#x22;InputWrapVariants['size']&#x22;, default: '&#x22;md&#x22;', description: &#x22;<workspace-mention-search>: the size of the box. <workspace-mention-new>: the button's size, default md (the height of the default search box).&#x22; },
  placeholder: { type: &#x22;string&#x22;, description: &#x22;<workspace-mention-search>: the hint in the empty box. The translated Search workspace when absent.&#x22; },
  variant: { type: &#x22;ButtonVariants['variant']&#x22;, default: '&#x22;tertiary&#x22;', description: &#x22;<workspace-mention-new>: the button's variant.&#x22; },
  scheme: { type: &#x22;ButtonVariants['scheme']&#x22;, default: '&#x22;neutral&#x22;', description: &#x22;<workspace-mention-new>: the button's colour scheme.&#x22; },
}"
/>

\`<workspace-mention>\` has two outputs: \`selectionChanged\` (\`MentionSelection\`: \`ids\` and \`count\`) and \`workspaceCreated\` (the \`Workspace\`).

What a template reference (\`#ws="workspaceMention"\`) or \`injectWorkspaceMention()\` gives:

<TypeTable
  type="{
  items: { type: &#x22;Signal<MentionItem[]>&#x22;, description: &#x22;What is offered: the category, the search and the predicate applied. Each row has id, name, description, color, documentCount, currentUserRole (to mark the read-only ones) and selected.&#x22; },
  query: { type: &#x22;WritableSignal<string>&#x22;, description: &#x22;The search text. Writable, so a text box can bind to it.&#x22; },
  tab: { type: &#x22;WritableSignal<'all' | 'editor' | 'reader'>&#x22;, description: &#x22;The category: all, owned (editor), shared (reader).&#x22; },
  tabs: { type: &#x22;{ id, labelKey }[]&#x22;, description: &#x22;The categories in order, with the translation key of each label.&#x22; },
  counts: { type: &#x22;Signal<{ all, editor, reader }>&#x22;, description: &#x22;The workspaces in each category — the whole list, not what the search left.&#x22; },
  count: { type: &#x22;Signal<number>&#x22;, description: &#x22;How many are ticked, displayed or not.&#x22; },
  ids: { type: &#x22;Signal<readonly string[]>&#x22;, description: &#x22;The ticked ids, displayed or not. With selectedIds, those of a workspace that no longer exists are dropped (once the whole list is loaded) and selectionChanged says so.&#x22; },
  allSelected: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;Every displayed workspace is ticked (never true when none is displayed).&#x22; },
  partiallySelected: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;Some, but not all, are ticked: the mixed state of a select-all checkbox.&#x22; },
  status: { type: &#x22;Signal<'loading' | 'ready' | 'error'>&#x22;, description: &#x22;Whether the first page was read. Read-only.&#x22; },
  hasMore: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;More workspaces than the loaded ones exist on the server.&#x22; },
  truncated: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;The loading cap is reached: the workspaces past it are never offered, search included.&#x22; },
  loadingMore: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;A page is being fetched by loadMore().&#x22; },
  loadMore: { type: &#x22;() => Promise<void>&#x22;, description: &#x22;Loads the next page. The default menu does not call it: a host that expects many workspaces does.&#x22; },
  toggle: { type: &#x22;(id: string, checked: boolean) => void&#x22;, description: &#x22;Ticks or unticks one workspace.&#x22; },
  toggleAll: { type: &#x22;() => void&#x22;, description: &#x22;Ticks every displayed workspace, or unticks them all when they already are.&#x22; },
  select: { type: &#x22;(id: string) => void&#x22;, description: &#x22;Ticks one from outside.&#x22; },
  initialIds: { type: &#x22;Signal<readonly string[]>&#x22;, description: &#x22;The selection at the start: the static ids, then the pre-applied ones the user can reach.&#x22; },
  reset: { type: &#x22;() => void&#x22;, description: &#x22;Back to the static and pre-applied workspaces. With selectedIds, the host hears it and applies it.&#x22; },
  selectableCount: { type: &#x22;Signal<number>&#x22;, description: &#x22;How many displayed workspaces select all acts on (the static ones are left out). 0: nothing to toggle.&#x22; },
  create: { type: &#x22;() => Promise<Workspace | null>&#x22;, description: &#x22;Opens the new-workspace dialog. Resolves with the workspace it made, ticked, or null when dismissed.&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The ticks of one menu show in another">
    Both read \`WorkspacesStore\`. Give each menu its own \`selectedIds\` to keep them apart: the store is then left alone.
  </Accordion>

  <Accordion title="Ticking does nothing once selectedIds is set">
    The ticks are then yours: the menu only says what changed, through \`selectionChanged\`. Write \`$event.ids\` back into the signal you
    pass as \`selectedIds\`, or the rows keep showing the ticks you gave.
  </Accordion>

  <Accordion title="count is lower than ids.length">
    A static workspace the user cannot reach is sent (the search enforces the rights) but not counted: \`ids\` is what to send, \`count\` what a chip shows. Send \`ids\` as it is,
    and do not merge the static ids yourself.
  </Accordion>

  <Accordion title="The store does not hold the static workspaces">
    Static ids come from the inputs, not from \`WorkspacesStore\`: reading \`store.selectedIds()\` elsewhere misses them. Read \`selectionChanged\` (or \`ids\`) instead.
  </Accordion>

  <Accordion title="A piece throws “must be placed inside a <workspace-mention>”">
    \`<workspace-mention-search>\`, \`-select-all\`, \`-new\` and \`-tabs\` read the state of the nearest \`<workspace-mention>\` above them; there is none.
  </Accordion>

  <Accordion title="The ready-made menu is not drawn">
    The \`<workspace-mention>\` has content. Any projected content makes it a container for your own pieces; remove it to get the default menu back.
  </Accordion>

  <Accordion title="The search misses a workspace I know exists">
    The search runs on the workspaces loaded, one page of 100 at first. Call \`loadMore()\` while \`hasMore()\` is true to bring in the next pages; once \`truncated()\`
    is true the rest is out of reach.
  </Accordion>

  <Accordion title="I need the rows or the state in my own component">
    \`WorkspaceMentionRows\` (the default rows), \`WORKSPACE_MENTION\` and \`injectWorkspaceMentionScope()\` are exported: a host can provide the scope itself
    or reuse the rows. The rows fill the height they are given; \`--workspace-mention-rows-max-height\` (18rem by default) caps them.
  </Accordion>

  <Accordion title="A workspace I just made is not in the list">
    The new-workspace button resets the category and the search so it shows. A \`predicate\` is not reset: if it rules the workspace out, it stays hidden.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Save to a workspace" href="/atomic-angular/workspaces/save-to-workspace">
    The picker that puts documents into a workspace, or moves them.
  </Card>

  <Card title="Custom elements" href="/atomic-angular/workspaces/custom-elements">
    The mention list as \`<lexiq-workspace-mention-list>\`, for a page that is not Angular.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:'`<workspace-mention>` is the workspaces as rows to tick. Empty, it is a ready-made menu; with your own content inside, it only\nprovides the state — search, category, ticks, "select all", "new workspace" — and you lay out the pieces and the rows as you like.'},{heading:`minimal-example`,content:'The search box, "select all" and "new workspace" are each switched on by an input, all off by default: with none of them,\n`<workspace-mention>` is just the rows (and `<workspace-mention-list>`, which predates it, is the same menu under its old\nname, with the same inputs).'},{heading:`how-it-works`,content:"`<workspace-mention>` owns the state, and everything inside it reads it. The state comes from `injectWorkspaceMention()`, so a\ncomponent that wants no markup of ours can call that directly."},{heading:`how-it-works`,content:"**Where the ticks live.** Without `selectedIds` they are in `WorkspacesStore`, so every menu on screen shows the same ones. With\n`selectedIds` they are yours: the store is left alone, and you hear each change from `selectionChanged` and feed it back."},{heading:`how-it-works`,content:`**Select all** works on what is displayed — the current category and search — and unticks them all when they already are.
What the search hides keeps its tick. It shows a mixed state when only some of the displayed rows are ticked.`},{heading:`how-it-works`,content:`**New workspace** opens the dialog of the workspaces page. The workspace it makes is ticked and shown: the category goes back
to "all" and the search is cleared, so it is not hidden.`},{heading:`how-it-works`,content:"**Every workspace is offered**, the ones shared read-only too — mentioning one only reads it. A `predicate` narrows that."},{heading:`how-it-works`,content:`**With content inside**, the ready-made menu is not drawn: the element is only the provider of the state.`},{heading:`search-the-description-too-or-narrow-what-is-offered`,content:"The search ignores case and accents. By default it matches the name only; `name+description` matches either."},{heading:`lay-the-pieces-out-yourself-and-keep-the-ticks-in-a-configuration`,content:"Put content inside `<workspace-mention>` and take the state with a template reference. The ticks here belong to an agent's\nconfiguration, not to the store."},{heading:`lay-the-pieces-out-yourself-and-keep-the-ticks-in-a-configuration`,content:"`ws.items()` are the rows the search, the category and the predicate leave, each with its `id`, `name`, `description`, `color`,\n`documentCount` and whether it is `selected`."},{heading:`impose-workspaces-or-tick-some-at-the-start`,content:`An agent can carry workspaces the chat must always search (**static**), and a host can pre-select some the user may still
untick (**pre-applied**). Pass the two lists; either, both or none. The menu does the rest.`},{heading:`impose-workspaces-or-tick-some-at-the-start`,content:'With static `["ws1"]`, pre-applied `["ws2", "ws3"]`, `ws3` unticked and `ws4` ticked, `selectionChanged` carries `ids: ["ws1", "ws2", "ws4"]`.'},{heading:`impose-workspaces-or-tick-some-at-the-start`,content:`Static`},{heading:`impose-workspaces-or-tick-some-at-the-start`,content:`Pre-applied`},{heading:`impose-workspaces-or-tick-some-at-the-start`,content:`Others`},{heading:`impose-workspaces-or-tick-some-at-the-start`,content:`Ticked at the start`},{heading:`impose-workspaces-or-tick-some-at-the-start`,content:`yes`},{heading:`impose-workspaces-or-tick-some-at-the-start`,content:`yes`},{heading:`impose-workspaces-or-tick-some-at-the-start`,content:`no`},{heading:`impose-workspaces-or-tick-some-at-the-start`,content:`The user can untick`},{heading:`impose-workspaces-or-tick-some-at-the-start`,content:`no (the box is disabled, with "Set by the agent")`},{heading:`impose-workspaces-or-tick-some-at-the-start`,content:`yes`},{heading:`impose-workspaces-or-tick-some-at-the-start`,content:`yes`},{heading:`impose-workspaces-or-tick-some-at-the-start`,content:`"Select all" and "Unselect all"`},{heading:`impose-workspaces-or-tick-some-at-the-start`,content:`stays ticked`},{heading:`impose-workspaces-or-tick-some-at-the-start`,content:`follows`},{heading:`impose-workspaces-or-tick-some-at-the-start`,content:`follows`},{heading:`impose-workspaces-or-tick-some-at-the-start`,content:"In `ids`"},{heading:`impose-workspaces-or-tick-some-at-the-start`,content:`always`},{heading:`impose-workspaces-or-tick-some-at-the-start`,content:`when ticked`},{heading:`impose-workspaces-or-tick-some-at-the-start`,content:`when ticked`},{heading:`impose-workspaces-or-tick-some-at-the-start`,content:"In `count`"},{heading:`impose-workspaces-or-tick-some-at-the-start`,content:`yes`},{heading:`impose-workspaces-or-tick-some-at-the-start`,content:`when ticked`},{heading:`impose-workspaces-or-tick-some-at-the-start`,content:`when ticked`},{heading:`impose-workspaces-or-tick-some-at-the-start`,content:"An id in both lists is static. Static workspaces are listed first. A workspace the user cannot reach (deleted, or not shared with them)\nis never listed. A static one is still in `ids` — the search enforces the rights — but not in `count`; a pre-applied one is neither sent nor counted."},{heading:`impose-workspaces-or-tick-some-at-the-start`,content:"The menu tells the host the starting selection through `selectionChanged` as soon as the list is ready, unless the host already ticked\nsomething. Call `reset()` for a new chat or an agent switch: it goes back to static + pre-applied, not to empty."},{heading:`put-the-categories-in-a-sidebar`,content:"`<workspace-mention-tabs>` draws the categories as tabs. To draw them another way, read `tabs`, `tab` and `counts()` from the\nstate: `all`, owned (`creator` or `owner`) and shared (`reader`)."},{heading:`put-the-categories-in-a-sidebar`,content:'A workspace has no "favorites" notion yet, so there is no such category. `predicate` is where one would plug in.'},{heading:`change-the-look-of-the-search-box-and-the-button`,content:"`<workspace-mention-search>` takes `size`, `placeholder` and `aria-label`. `<workspace-mention-new>` takes the button's\nown `variant`, `scheme` and `size`, and content placed inside replaces its icon and label."},{heading:`use-the-state-with-no-component-of-ours`,content:"`injectWorkspaceMention()` gives the same state with no markup. Call it from a component's field initializer."},{heading:`use-the-state-with-no-component-of-ours`,content:"Its options are read reactively, so they are functions: `searchFields`, `selectedIds`, `predicate`, and the callbacks `onSelectionChange`\nand `onCreated`."},{heading:`options`,content:`<TypeTable
  type="{
  searchFields: { type: '&#x22;name&#x22; | &#x22;name+description&#x22;', default: '&#x22;name&#x22;', description: &#x22;<workspace-mention>: what the search matches.&#x22; },
  selectedIds: { type: &#x22;readonly string[] | undefined&#x22;, default: &#x22;undefined&#x22;, description: &#x22;<workspace-mention>: the ticked ids when you own the selection. Left alone, the ticks live in WorkspacesStore, which is then not written to.&#x22; },
  predicate: { type: &#x22;(workspace: Workspace) => boolean&#x22;, default: &#x22;undefined&#x22;, description: &#x22;<workspace-mention>: an extra condition a workspace must meet to be offered, on top of the category and the search.&#x22; },
  staticIds: { type: &#x22;readonly string[] | undefined&#x22;, default: &#x22;undefined&#x22;, description: &#x22;The workspaces the agent imposes: ticked, listed first, not removable, kept by select all. Always in the ids you hear, reachable or not.&#x22; },
  preAppliedIds: { type: &#x22;readonly string[] | undefined&#x22;, default: &#x22;undefined&#x22;, description: &#x22;The workspaces ticked at the start that the user can untick. One the user cannot reach is neither listed, counted nor sent.&#x22; },
  searchable: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Empty <workspace-mention> only: shows the search box.&#x22; },
  selectAll: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Empty <workspace-mention> only: shows select all.&#x22; },
  allowCreate: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Empty <workspace-mention> only: shows new workspace.&#x22; },
  size: { type: &#x22;InputWrapVariants['size']&#x22;, default: '&#x22;md&#x22;', description: &#x22;<workspace-mention-search>: the size of the box. <workspace-mention-new>: the button's size, default md (the height of the default search box).&#x22; },
  placeholder: { type: &#x22;string&#x22;, description: &#x22;<workspace-mention-search>: the hint in the empty box. The translated Search workspace when absent.&#x22; },
  variant: { type: &#x22;ButtonVariants['variant']&#x22;, default: '&#x22;tertiary&#x22;', description: &#x22;<workspace-mention-new>: the button's variant.&#x22; },
  scheme: { type: &#x22;ButtonVariants['scheme']&#x22;, default: '&#x22;neutral&#x22;', description: &#x22;<workspace-mention-new>: the button's colour scheme.&#x22; },
}"
/>`},{heading:`options`,content:"`<workspace-mention>` has two outputs: `selectionChanged` (`MentionSelection`: `ids` and `count`) and `workspaceCreated` (the `Workspace`)."},{heading:`options`,content:'What a template reference (`#ws="workspaceMention"`) or `injectWorkspaceMention()` gives:'},{heading:`options`,content:`<TypeTable
  type="{
  items: { type: &#x22;Signal<MentionItem[]>&#x22;, description: &#x22;What is offered: the category, the search and the predicate applied. Each row has id, name, description, color, documentCount, currentUserRole (to mark the read-only ones) and selected.&#x22; },
  query: { type: &#x22;WritableSignal<string>&#x22;, description: &#x22;The search text. Writable, so a text box can bind to it.&#x22; },
  tab: { type: &#x22;WritableSignal<'all' | 'editor' | 'reader'>&#x22;, description: &#x22;The category: all, owned (editor), shared (reader).&#x22; },
  tabs: { type: &#x22;{ id, labelKey }[]&#x22;, description: &#x22;The categories in order, with the translation key of each label.&#x22; },
  counts: { type: &#x22;Signal<{ all, editor, reader }>&#x22;, description: &#x22;The workspaces in each category — the whole list, not what the search left.&#x22; },
  count: { type: &#x22;Signal<number>&#x22;, description: &#x22;How many are ticked, displayed or not.&#x22; },
  ids: { type: &#x22;Signal<readonly string[]>&#x22;, description: &#x22;The ticked ids, displayed or not. With selectedIds, those of a workspace that no longer exists are dropped (once the whole list is loaded) and selectionChanged says so.&#x22; },
  allSelected: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;Every displayed workspace is ticked (never true when none is displayed).&#x22; },
  partiallySelected: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;Some, but not all, are ticked: the mixed state of a select-all checkbox.&#x22; },
  status: { type: &#x22;Signal<'loading' | 'ready' | 'error'>&#x22;, description: &#x22;Whether the first page was read. Read-only.&#x22; },
  hasMore: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;More workspaces than the loaded ones exist on the server.&#x22; },
  truncated: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;The loading cap is reached: the workspaces past it are never offered, search included.&#x22; },
  loadingMore: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;A page is being fetched by loadMore().&#x22; },
  loadMore: { type: &#x22;() => Promise<void>&#x22;, description: &#x22;Loads the next page. The default menu does not call it: a host that expects many workspaces does.&#x22; },
  toggle: { type: &#x22;(id: string, checked: boolean) => void&#x22;, description: &#x22;Ticks or unticks one workspace.&#x22; },
  toggleAll: { type: &#x22;() => void&#x22;, description: &#x22;Ticks every displayed workspace, or unticks them all when they already are.&#x22; },
  select: { type: &#x22;(id: string) => void&#x22;, description: &#x22;Ticks one from outside.&#x22; },
  initialIds: { type: &#x22;Signal<readonly string[]>&#x22;, description: &#x22;The selection at the start: the static ids, then the pre-applied ones the user can reach.&#x22; },
  reset: { type: &#x22;() => void&#x22;, description: &#x22;Back to the static and pre-applied workspaces. With selectedIds, the host hears it and applies it.&#x22; },
  selectableCount: { type: &#x22;Signal<number>&#x22;, description: &#x22;How many displayed workspaces select all acts on (the static ones are left out). 0: nothing to toggle.&#x22; },
  create: { type: &#x22;() => Promise<Workspace | null>&#x22;, description: &#x22;Opens the new-workspace dialog. Resolves with the workspace it made, ticked, or null when dismissed.&#x22; },
}"
/>`},{heading:`pitfalls`,content:"Both read `WorkspacesStore`. Give each menu its own `selectedIds` to keep them apart: the store is then left alone."},{heading:`pitfalls`,content:"The ticks are then yours: the menu only says what changed, through `selectionChanged`. Write `$event.ids` back into the signal you\npass as `selectedIds`, or the rows keep showing the ticks you gave."},{heading:`pitfalls`,content:"A static workspace the user cannot reach is sent (the search enforces the rights) but not counted: `ids` is what to send, `count` what a chip shows. Send `ids` as it is,\nand do not merge the static ids yourself."},{heading:`pitfalls`,content:"Static ids come from the inputs, not from `WorkspacesStore`: reading `store.selectedIds()` elsewhere misses them. Read `selectionChanged` (or `ids`) instead."},{heading:`pitfalls`,content:"`<workspace-mention-search>`, `-select-all`, `-new` and `-tabs` read the state of the nearest `<workspace-mention>` above them; there is none."},{heading:`pitfalls`,content:"The `<workspace-mention>` has content. Any projected content makes it a container for your own pieces; remove it to get the default menu back."},{heading:`pitfalls`,content:"The search runs on the workspaces loaded, one page of 100 at first. Call `loadMore()` while `hasMore()` is true to bring in the next pages; once `truncated()`\nis true the rest is out of reach."},{heading:`pitfalls`,content:"`WorkspaceMentionRows` (the default rows), `WORKSPACE_MENTION` and `injectWorkspaceMentionScope()` are exported: a host can provide the scope itself\nor reuse the rows. The rows fill the height they are given; `--workspace-mention-rows-max-height` (18rem by default) caps them."},{heading:`pitfalls`,content:"The new-workspace button resets the category and the search so it shows. A `predicate` is not reset: if it rules the workspace out, it stays hidden."},{heading:`whats-next`,content:`The picker that puts documents into a workspace, or moves them.`},{heading:`whats-next`,content:"The mention list as `<lexiq-workspace-mention-list>`, for a page that is not Angular."}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`search-the-description-too-or-narrow-what-is-offered`,content:`Search the description too, or narrow what is offered`},{id:`lay-the-pieces-out-yourself-and-keep-the-ticks-in-a-configuration`,content:`Lay the pieces out yourself, and keep the ticks in a configuration`},{id:`impose-workspaces-or-tick-some-at-the-start`,content:`Impose workspaces, or tick some at the start`},{id:`put-the-categories-in-a-sidebar`,content:`Put the categories in a sidebar`},{id:`change-the-look-of-the-search-box-and-the-button`,content:`Change the look of the search box and the button`},{id:`use-the-state-with-no-component-of-ours`,content:`Use the state with no component of ours`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#search-the-description-too-or-narrow-what-is-offered`,title:(0,n.jsx)(n.Fragment,{children:`Search the description too, or narrow what is offered`})},{depth:3,url:`#lay-the-pieces-out-yourself-and-keep-the-ticks-in-a-configuration`,title:(0,n.jsx)(n.Fragment,{children:`Lay the pieces out yourself, and keep the ticks in a configuration`})},{depth:3,url:`#impose-workspaces-or-tick-some-at-the-start`,title:(0,n.jsx)(n.Fragment,{children:`Impose workspaces, or tick some at the start`})},{depth:3,url:`#put-the-categories-in-a-sidebar`,title:(0,n.jsx)(n.Fragment,{children:`Put the categories in a sidebar`})},{depth:3,url:`#change-the-look-of-the-search-box-and-the-button`,title:(0,n.jsx)(n.Fragment,{children:`Change the look of the search box and the button`})},{depth:3,url:`#use-the-state-with-no-component-of-ours`,title:(0,n.jsx)(n.Fragment,{children:`Use the state with no component of ours`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<workspace-mention>`}),` is the workspaces as rows to tick. Empty, it is a ready-made menu; with your own content inside, it only
provides the state — search, category, ticks, "select all", "new workspace" — and you lay out the pieces and the rows as you like.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`mention-workspaces-basic`,title:`The ready-made menu`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`mention-menu.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` MentionSelection, WorkspaceMention } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular/document-workspaces"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"mention-menu-example"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [WorkspaceMention],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <workspace-mention`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      searchable`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      selectAll`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      allowCreate`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      (selectionChanged)="changed($event)"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      (workspaceCreated)="created($event.id)" />`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` MentionMenuExample`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  changed`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`selection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` MentionSelection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(selection.ids, selection.count);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  created`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`id`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"created"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, id);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`The search box, "select all" and "new workspace" are each switched on by an input, all off by default: with none of them,
`,(0,n.jsx)(t.code,{children:`<workspace-mention>`}),` is just the rows (and `,(0,n.jsx)(t.code,{children:`<workspace-mention-list>`}),`, which predates it, is the same menu under its old
name, with the same inputs).`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<workspace-mention>`}),` owns the state, and everything inside it reads it. The state comes from `,(0,n.jsx)(t.code,{children:`injectWorkspaceMention()`}),`, so a
component that wants no markup of ours can call that directly.`]}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 849.3299999999999 204.25" width="849.3299999999999" height="204.25" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="Root" data-to="State" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="315.2180000000001,152.175 327.2180000000001,152.175 327.2180000000001,100.57499999999999 339.2180000000001,100.57499999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Store" data-to="State" data-style="dotted" data-arrow-start="false" data-arrow-end="true" data-label="no selectedIds" points="189.258,30.524999999999977 327.2180000000001,30.524999999999977 327.2180000000001,82.125 339.2180000000001,82.125" fill="none" stroke="var(--_line)" stroke-width="1" stroke-dasharray="4 4" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Host" data-to="State" data-style="dotted" data-arrow-start="false" data-arrow-end="true" data-label="selectedIds" points="178.92000000000004,95.425 327.2180000000001,95.425 327.2180000000001,91.35 339.2180000000001,91.35" fill="none" stroke="var(--_line)" stroke-width="1" stroke-dasharray="4 4" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="State" data-to="Pieces" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="527.886,91.35 545.886,91.35 545.886,26.450000000000003 563.886,26.450000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="State" data-to="Rows" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="527.886,91.35 545.886,91.35 545.886,91.35 563.886,91.35" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="State" data-to="Out" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="527.886,91.35 545.886,91.35 545.886,156.25 563.886,156.25" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Store" data-to="State" data-label="no selectedIds">
  <rect x="233.25799999999998" y="14.524999999999975" width="85.96000000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="276.238" y="29.674999999999976" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no selectedIds</text>
</g>
<g class="edge-label" data-from="Host" data-to="State" data-label="selectedIds">
  <rect x="222.92000000000007" y="79.425" width="72.298" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="259.0690000000001" y="94.575" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">selectedIds</text>
</g>
<g class="node" data-id="Root" data-label="workspace-mention" data-shape="rectangle">
  <rect x="158.41300000000004" y="133.725" width="156.805" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="236.81550000000004" y="152.175" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">workspace-mention</text>
</g>
<g class="node" data-id="State" data-label="injectWorkspaceMention" data-shape="rectangle">
  <rect x="339.2180000000001" y="72.89999999999999" width="188.66799999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="433.552" y="91.35" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">injectWorkspaceMention</text>
</g>
<g class="node" data-id="Store" data-label="WorkspacesStore ticks" data-shape="rectangle">
  <rect x="8" y="12.074999999999989" width="181.258" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="98.629" y="30.52499999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">WorkspacesStore ticks</text>
</g>
<g class="node" data-id="Host" data-label="Your selectedIds" data-shape="rectangle">
  <rect x="36.93500000000003" y="76.975" width="141.985" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="107.92750000000004" y="95.425" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Your selectedIds</text>
</g>
<g class="node" data-id="Pieces" data-label="search, select-all, new, tabs" data-shape="rectangle">
  <rect x="563.886" y="8" width="202.00599999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="664.8889999999999" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">search, select-all, new, tabs</text>
</g>
<g class="node" data-id="Rows" data-label="Your rows from items" data-shape="rectangle">
  <rect x="563.886" y="72.89999999999999" width="162.73300000000003" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="645.2524999999999" y="91.35" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Your rows from items</text>
</g>
<g class="node" data-id="Out" data-label="selectionChanged and workspaceCreated" data-shape="rectangle">
  <rect x="563.886" y="137.8" width="289.44399999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="708.608" y="156.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">selectionChanged and workspaceCreated</text>
</g>
</svg>`,chart:`flowchart LR
  Root["workspace-mention"] --> State["injectWorkspaceMention"]
  Store["WorkspacesStore ticks"] -. no selectedIds .-> State
  Host["Your selectedIds"] -. selectedIds .-> State
  State --> Pieces["search, select-all, new, tabs"]
  State --> Rows["Your rows from items"]
  State --> Out["selectionChanged and workspaceCreated"]`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Where the ticks live.`}),` Without `,(0,n.jsx)(t.code,{children:`selectedIds`}),` they are in `,(0,n.jsx)(t.code,{children:`WorkspacesStore`}),`, so every menu on screen shows the same ones. With
`,(0,n.jsx)(t.code,{children:`selectedIds`}),` they are yours: the store is left alone, and you hear each change from `,(0,n.jsx)(t.code,{children:`selectionChanged`}),` and feed it back.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Select all`}),` works on what is displayed — the current category and search — and unticks them all when they already are.
What the search hides keeps its tick. It shows a mixed state when only some of the displayed rows are ticked.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`New workspace`}),` opens the dialog of the workspaces page. The workspace it makes is ticked and shown: the category goes back
to "all" and the search is cleared, so it is not hidden.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Every workspace is offered`}),`, the ones shared read-only too — mentioning one only reads it. A `,(0,n.jsx)(t.code,{children:`predicate`}),` narrows that.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`With content inside`}),`, the ready-made menu is not drawn: the element is only the provider of the state.`]}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`search-the-description-too-or-narrow-what-is-offered`,children:`Search the description too, or narrow what is offered`}),`
`,(0,n.jsx)(s,{id:`mention-workspaces-search`,title:`searchFields and predicate`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`mention-search.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { WorkspaceMention, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` Workspace } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular/document-workspaces"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"mention-search-example"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [WorkspaceMention],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <workspace-mention searchable searchFields="name+description" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <workspace-mention searchable selectAll [predicate]="writableOnly" [selectedIds]="ids()" (selectionChanged)="ids.set($event.ids)" />`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` MentionSearchExample`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` ids`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[]>([]);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` writableOnly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`workspace`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Workspace`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` workspace.currentUserRole `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`!==`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "reader"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`The search ignores case and accents. By default it matches the name only; `,(0,n.jsx)(t.code,{children:`name+description`}),` matches either.`]}),`
`,(0,n.jsx)(t.h3,{id:`lay-the-pieces-out-yourself-and-keep-the-ticks-in-a-configuration`,children:`Lay the pieces out yourself, and keep the ticks in a configuration`}),`
`,(0,n.jsxs)(t.p,{children:[`Put content inside `,(0,n.jsx)(t.code,{children:`<workspace-mention>`}),` and take the state with a template reference. The ticks here belong to an agent's
configuration, not to the store.`]}),`
`,(0,n.jsx)(s,{id:`mention-workspaces-pieces`,title:`Pieces and your own rows`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`mention-pieces.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  WorkspaceMention,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  WorkspaceMentionNew,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  WorkspaceMentionSearch,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  WorkspaceMentionSelectAll,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  WorkspaceMentionTabs,`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`} `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular/document-workspaces"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { CheckboxComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"mention-pieces-example"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [WorkspaceMention, WorkspaceMentionNew, WorkspaceMentionSearch, WorkspaceMentionSelectAll, WorkspaceMentionTabs, CheckboxComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <workspace-mention`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      #ws="workspaceMention"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      searchFields="name+description"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [selectedIds]="config().workspaces"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      (selectionChanged)="save($event.ids)">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <workspace-mention-tabs />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <div class="flex flex-wrap items-center gap-2">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <workspace-mention-search class="min-w-44 flex-1" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <workspace-mention-new />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </div>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <workspace-mention-select-all />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      @for (w of ws.items(); track w.id) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <checkbox [checked]="w.selected" (checkedChange)="ws.toggle(w.id, $event)">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <strong>{{ w.name }}</strong> — {{ w.description }} ({{ w.documentCount }} docs)`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </checkbox>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </workspace-mention>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` MentionPiecesExample`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` config`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ name: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"My agent"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, workspaces: [] `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`as`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[] });`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  save`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`ids`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[]) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.config.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`update`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`config`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` ({ `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`...`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`config, workspaces: ids }));`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`ws.items()`}),` are the rows the search, the category and the predicate leave, each with its `,(0,n.jsx)(t.code,{children:`id`}),`, `,(0,n.jsx)(t.code,{children:`name`}),`, `,(0,n.jsx)(t.code,{children:`description`}),`, `,(0,n.jsx)(t.code,{children:`color`}),`,
`,(0,n.jsx)(t.code,{children:`documentCount`}),` and whether it is `,(0,n.jsx)(t.code,{children:`selected`}),`.`]}),`
`,(0,n.jsx)(t.h3,{id:`impose-workspaces-or-tick-some-at-the-start`,children:`Impose workspaces, or tick some at the start`}),`
`,(0,n.jsxs)(t.p,{children:[`An agent can carry workspaces the chat must always search (`,(0,n.jsx)(t.strong,{children:`static`}),`), and a host can pre-select some the user may still
untick (`,(0,n.jsx)(t.strong,{children:`pre-applied`}),`). Pass the two lists; either, both or none. The menu does the rest.`]}),`
`,(0,n.jsx)(s,{id:`mention-workspaces-static`,title:`Static and pre-applied workspaces`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`mention-static.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal, viewChild } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` MentionSelection, WorkspaceMentionList } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular/document-workspaces"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"mention-static-example"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [WorkspaceMentionList],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <workspace-mention-list`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      searchable`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      selectAll`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [staticIds]="['ws1']"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [preAppliedIds]="['ws2', 'ws3']"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [selectedIds]="ids()"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      (selectionChanged)="changed($event)" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <p>{{ count() }} selected</p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button type="button" (click)="newChat()">New chat</button>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` MentionStaticExample`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` list`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` viewChild.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`required`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(WorkspaceMentionList);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` ids`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[]>([]);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` count`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`0`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  changed`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`selection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` MentionSelection`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:"    // `ids` goes into contextProperties.applicationContext.workspaces as it is"})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.ids.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`set`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(selection.ids);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.count.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`set`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(selection.count);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  newChat`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`list`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`().`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`reset`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`With static `,(0,n.jsx)(t.code,{children:`["ws1"]`}),`, pre-applied `,(0,n.jsx)(t.code,{children:`["ws2", "ws3"]`}),`, `,(0,n.jsx)(t.code,{children:`ws3`}),` unticked and `,(0,n.jsx)(t.code,{children:`ws4`}),` ticked, `,(0,n.jsx)(t.code,{children:`selectionChanged`}),` carries `,(0,n.jsx)(t.code,{children:`ids: ["ws1", "ws2", "ws4"]`}),`.`]}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{}),(0,n.jsx)(t.th,{children:`Static`}),(0,n.jsx)(t.th,{children:`Pre-applied`}),(0,n.jsx)(t.th,{children:`Others`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Ticked at the start`}),(0,n.jsx)(t.td,{children:`yes`}),(0,n.jsx)(t.td,{children:`yes`}),(0,n.jsx)(t.td,{children:`no`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`The user can untick`}),(0,n.jsx)(t.td,{children:`no (the box is disabled, with "Set by the agent")`}),(0,n.jsx)(t.td,{children:`yes`}),(0,n.jsx)(t.td,{children:`yes`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`"Select all" and "Unselect all"`}),(0,n.jsx)(t.td,{children:`stays ticked`}),(0,n.jsx)(t.td,{children:`follows`}),(0,n.jsx)(t.td,{children:`follows`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[`In `,(0,n.jsx)(t.code,{children:`ids`})]}),(0,n.jsx)(t.td,{children:`always`}),(0,n.jsx)(t.td,{children:`when ticked`}),(0,n.jsx)(t.td,{children:`when ticked`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[`In `,(0,n.jsx)(t.code,{children:`count`})]}),(0,n.jsx)(t.td,{children:`yes`}),(0,n.jsx)(t.td,{children:`when ticked`}),(0,n.jsx)(t.td,{children:`when ticked`})]})]})]}),`
`,(0,n.jsxs)(t.p,{children:[`An id in both lists is static. Static workspaces are listed first. A workspace the user cannot reach (deleted, or not shared with them)
is never listed. A static one is still in `,(0,n.jsx)(t.code,{children:`ids`}),` — the search enforces the rights — but not in `,(0,n.jsx)(t.code,{children:`count`}),`; a pre-applied one is neither sent nor counted.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The menu tells the host the starting selection through `,(0,n.jsx)(t.code,{children:`selectionChanged`}),` as soon as the list is ready, unless the host already ticked
something. Call `,(0,n.jsx)(t.code,{children:`reset()`}),` for a new chat or an agent switch: it goes back to static + pre-applied, not to empty.`]}),`
`,(0,n.jsx)(t.h3,{id:`put-the-categories-in-a-sidebar`,children:`Put the categories in a sidebar`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<workspace-mention-tabs>`}),` draws the categories as tabs. To draw them another way, read `,(0,n.jsx)(t.code,{children:`tabs`}),`, `,(0,n.jsx)(t.code,{children:`tab`}),` and `,(0,n.jsx)(t.code,{children:`counts()`}),` from the
state: `,(0,n.jsx)(t.code,{children:`all`}),`, owned (`,(0,n.jsx)(t.code,{children:`creator`}),` or `,(0,n.jsx)(t.code,{children:`owner`}),`) and shared (`,(0,n.jsx)(t.code,{children:`reader`}),`).`]}),`
`,(0,n.jsx)(s,{id:`mention-workspaces-sidebar`,title:`Categories in a sidebar`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`mention-sidebar.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { WorkspaceMention, WorkspaceMentionSearch, WorkspaceMentionSelectAll } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular/document-workspaces"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { CheckboxComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"mention-sidebar-example"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [WorkspaceMention, WorkspaceMentionSearch, WorkspaceMentionSelectAll, CheckboxComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <workspace-mention #side="workspaceMention" [selectedIds]="ids()" (selectionChanged)="ids.set($event.ids)">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <nav aria-label="Categories">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        @for (t of side.tabs; track t.id) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <button type="button" [attr.aria-pressed]="side.tab() === t.id" (click)="side.tab.set(t.id)">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`            {{ labels[t.id] }} ({{ side.counts()[t.id] }})`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          </button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </nav>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <workspace-mention-search />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <workspace-mention-select-all />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      @for (w of side.items(); track w.id) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <checkbox [checked]="w.selected" (checkedChange)="side.toggle(w.id, $event)">{{ w.name }}</checkbox>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      } @empty {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <p>Nothing here.</p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </workspace-mention>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` MentionSidebarExample`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` ids`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[]>([]);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` labels`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { all: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"All"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, editor: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Owned"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, reader: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Shared"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` };`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`A workspace has no "favorites" notion yet, so there is no such category. `,(0,n.jsx)(t.code,{children:`predicate`}),` is where one would plug in.`]}),`
`,(0,n.jsx)(t.h3,{id:`change-the-look-of-the-search-box-and-the-button`,children:`Change the look of the search box and the button`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<workspace-mention-search>`}),` takes `,(0,n.jsx)(t.code,{children:`size`}),`, `,(0,n.jsx)(t.code,{children:`placeholder`}),` and `,(0,n.jsx)(t.code,{children:`aria-label`}),`. `,(0,n.jsx)(t.code,{children:`<workspace-mention-new>`}),` takes the button's
own `,(0,n.jsx)(t.code,{children:`variant`}),`, `,(0,n.jsx)(t.code,{children:`scheme`}),` and `,(0,n.jsx)(t.code,{children:`size`}),`, and content placed inside replaces its icon and label.`]}),`
`,(0,n.jsx)(s,{id:`mention-workspaces-look`,title:`Size, variant and label`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`mention-look.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { WorkspaceMention, WorkspaceMentionNew, WorkspaceMentionSearch } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular/document-workspaces"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"mention-look-example"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [WorkspaceMention, WorkspaceMentionNew, WorkspaceMentionSearch],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <workspace-mention>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <workspace-mention-search size="lg" placeholder="Find a workspace" aria-label="Workspaces" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <workspace-mention-new variant="primary" scheme="default" size="lg">Add a workspace</workspace-mention-new>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </workspace-mention>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` MentionLookExample`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`use-the-state-with-no-component-of-ours`,children:`Use the state with no component of ours`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`injectWorkspaceMention()`}),` gives the same state with no markup. Call it from a component's field initializer.`]}),`
`,(0,n.jsx)(s,{id:`mention-workspaces-headless`,title:`injectWorkspaceMention`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`mention-headless.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { injectWorkspaceMention } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular/document-workspaces"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"mention-headless-example"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <input #search placeholder="Filter…" [value]="mention.query()" (input)="mention.query.set(search.value)" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    @for (w of mention.items(); track w.id) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <button type="button" [attr.aria-pressed]="w.selected" (click)="mention.toggle(w.id, !w.selected)">{{ w.name }}</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button type="button" (click)="mention.toggleAll()">{{ mention.allSelected() ? "Unselect all" : "Select all" }}</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button type="button" (click)="mention.create()">New workspace…</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <p>{{ mention.count() }} selected</p>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` MentionHeadlessExample`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` mention`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` injectWorkspaceMention`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`searchFields`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "name+description"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Its options are read reactively, so they are functions: `,(0,n.jsx)(t.code,{children:`searchFields`}),`, `,(0,n.jsx)(t.code,{children:`selectedIds`}),`, `,(0,n.jsx)(t.code,{children:`predicate`}),`, and the callbacks `,(0,n.jsx)(t.code,{children:`onSelectionChange`}),`
and `,(0,n.jsx)(t.code,{children:`onCreated`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{searchFields:{type:`"name" | "name+description"`,default:`"name"`,description:`<workspace-mention>: what the search matches.`},selectedIds:{type:`readonly string[] | undefined`,default:`undefined`,description:`<workspace-mention>: the ticked ids when you own the selection. Left alone, the ticks live in WorkspacesStore, which is then not written to.`},predicate:{type:`(workspace: Workspace) => boolean`,default:`undefined`,description:`<workspace-mention>: an extra condition a workspace must meet to be offered, on top of the category and the search.`},staticIds:{type:`readonly string[] | undefined`,default:`undefined`,description:`The workspaces the agent imposes: ticked, listed first, not removable, kept by select all. Always in the ids you hear, reachable or not.`},preAppliedIds:{type:`readonly string[] | undefined`,default:`undefined`,description:`The workspaces ticked at the start that the user can untick. One the user cannot reach is neither listed, counted nor sent.`},searchable:{type:`boolean`,default:`false`,description:`Empty <workspace-mention> only: shows the search box.`},selectAll:{type:`boolean`,default:`false`,description:`Empty <workspace-mention> only: shows select all.`},allowCreate:{type:`boolean`,default:`false`,description:`Empty <workspace-mention> only: shows new workspace.`},size:{type:`InputWrapVariants['size']`,default:`"md"`,description:`<workspace-mention-search>: the size of the box. <workspace-mention-new>: the button's size, default md (the height of the default search box).`},placeholder:{type:`string`,description:`<workspace-mention-search>: the hint in the empty box. The translated Search workspace when absent.`},variant:{type:`ButtonVariants['variant']`,default:`"tertiary"`,description:`<workspace-mention-new>: the button's variant.`},scheme:{type:`ButtonVariants['scheme']`,default:`"neutral"`,description:`<workspace-mention-new>: the button's colour scheme.`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<workspace-mention>`}),` has two outputs: `,(0,n.jsx)(t.code,{children:`selectionChanged`}),` (`,(0,n.jsx)(t.code,{children:`MentionSelection`}),`: `,(0,n.jsx)(t.code,{children:`ids`}),` and `,(0,n.jsx)(t.code,{children:`count`}),`) and `,(0,n.jsx)(t.code,{children:`workspaceCreated`}),` (the `,(0,n.jsx)(t.code,{children:`Workspace`}),`).`]}),`
`,(0,n.jsxs)(t.p,{children:[`What a template reference (`,(0,n.jsx)(t.code,{children:`#ws="workspaceMention"`}),`) or `,(0,n.jsx)(t.code,{children:`injectWorkspaceMention()`}),` gives:`]}),`
`,(0,n.jsx)(d,{type:{items:{type:`Signal<MentionItem[]>`,description:`What is offered: the category, the search and the predicate applied. Each row has id, name, description, color, documentCount, currentUserRole (to mark the read-only ones) and selected.`},query:{type:`WritableSignal<string>`,description:`The search text. Writable, so a text box can bind to it.`},tab:{type:`WritableSignal<'all' | 'editor' | 'reader'>`,description:`The category: all, owned (editor), shared (reader).`},tabs:{type:`{ id, labelKey }[]`,description:`The categories in order, with the translation key of each label.`},counts:{type:`Signal<{ all, editor, reader }>`,description:`The workspaces in each category — the whole list, not what the search left.`},count:{type:`Signal<number>`,description:`How many are ticked, displayed or not.`},ids:{type:`Signal<readonly string[]>`,description:`The ticked ids, displayed or not. With selectedIds, those of a workspace that no longer exists are dropped (once the whole list is loaded) and selectionChanged says so.`},allSelected:{type:`Signal<boolean>`,description:`Every displayed workspace is ticked (never true when none is displayed).`},partiallySelected:{type:`Signal<boolean>`,description:`Some, but not all, are ticked: the mixed state of a select-all checkbox.`},status:{type:`Signal<'loading' | 'ready' | 'error'>`,description:`Whether the first page was read. Read-only.`},hasMore:{type:`Signal<boolean>`,description:`More workspaces than the loaded ones exist on the server.`},truncated:{type:`Signal<boolean>`,description:`The loading cap is reached: the workspaces past it are never offered, search included.`},loadingMore:{type:`Signal<boolean>`,description:`A page is being fetched by loadMore().`},loadMore:{type:`() => Promise<void>`,description:`Loads the next page. The default menu does not call it: a host that expects many workspaces does.`},toggle:{type:`(id: string, checked: boolean) => void`,description:`Ticks or unticks one workspace.`},toggleAll:{type:`() => void`,description:`Ticks every displayed workspace, or unticks them all when they already are.`},select:{type:`(id: string) => void`,description:`Ticks one from outside.`},initialIds:{type:`Signal<readonly string[]>`,description:`The selection at the start: the static ids, then the pre-applied ones the user can reach.`},reset:{type:`() => void`,description:`Back to the static and pre-applied workspaces. With selectedIds, the host hears it and applies it.`},selectableCount:{type:`Signal<number>`,description:`How many displayed workspaces select all acts on (the static ones are left out). 0: nothing to toggle.`},create:{type:`() => Promise<Workspace | null>`,description:`Opens the new-workspace dialog. Resolves with the workspace it made, ticked, or null when dismissed.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`The ticks of one menu show in another`,children:(0,n.jsxs)(t.p,{children:[`Both read `,(0,n.jsx)(t.code,{children:`WorkspacesStore`}),`. Give each menu its own `,(0,n.jsx)(t.code,{children:`selectedIds`}),` to keep them apart: the store is then left alone.`]})}),(0,n.jsx)(r,{title:`Ticking does nothing once selectedIds is set`,children:(0,n.jsxs)(t.p,{children:[`The ticks are then yours: the menu only says what changed, through `,(0,n.jsx)(t.code,{children:`selectionChanged`}),`. Write `,(0,n.jsx)(t.code,{children:`$event.ids`}),` back into the signal you
pass as `,(0,n.jsx)(t.code,{children:`selectedIds`}),`, or the rows keep showing the ticks you gave.`]})}),(0,n.jsx)(r,{title:`count is lower than ids.length`,children:(0,n.jsxs)(t.p,{children:[`A static workspace the user cannot reach is sent (the search enforces the rights) but not counted: `,(0,n.jsx)(t.code,{children:`ids`}),` is what to send, `,(0,n.jsx)(t.code,{children:`count`}),` what a chip shows. Send `,(0,n.jsx)(t.code,{children:`ids`}),` as it is,
and do not merge the static ids yourself.`]})}),(0,n.jsx)(r,{title:`The store does not hold the static workspaces`,children:(0,n.jsxs)(t.p,{children:[`Static ids come from the inputs, not from `,(0,n.jsx)(t.code,{children:`WorkspacesStore`}),`: reading `,(0,n.jsx)(t.code,{children:`store.selectedIds()`}),` elsewhere misses them. Read `,(0,n.jsx)(t.code,{children:`selectionChanged`}),` (or `,(0,n.jsx)(t.code,{children:`ids`}),`) instead.`]})}),(0,n.jsx)(r,{title:`A piece throws “must be placed inside a <workspace-mention>”`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<workspace-mention-search>`}),`, `,(0,n.jsx)(t.code,{children:`-select-all`}),`, `,(0,n.jsx)(t.code,{children:`-new`}),` and `,(0,n.jsx)(t.code,{children:`-tabs`}),` read the state of the nearest `,(0,n.jsx)(t.code,{children:`<workspace-mention>`}),` above them; there is none.`]})}),(0,n.jsx)(r,{title:`The ready-made menu is not drawn`,children:(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.code,{children:`<workspace-mention>`}),` has content. Any projected content makes it a container for your own pieces; remove it to get the default menu back.`]})}),(0,n.jsx)(r,{title:`The search misses a workspace I know exists`,children:(0,n.jsxs)(t.p,{children:[`The search runs on the workspaces loaded, one page of 100 at first. Call `,(0,n.jsx)(t.code,{children:`loadMore()`}),` while `,(0,n.jsx)(t.code,{children:`hasMore()`}),` is true to bring in the next pages; once `,(0,n.jsx)(t.code,{children:`truncated()`}),`
is true the rest is out of reach.`]})}),(0,n.jsx)(r,{title:`I need the rows or the state in my own component`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`WorkspaceMentionRows`}),` (the default rows), `,(0,n.jsx)(t.code,{children:`WORKSPACE_MENTION`}),` and `,(0,n.jsx)(t.code,{children:`injectWorkspaceMentionScope()`}),` are exported: a host can provide the scope itself
or reuse the rows. The rows fill the height they are given; `,(0,n.jsx)(t.code,{children:`--workspace-mention-rows-max-height`}),` (18rem by default) caps them.`]})}),(0,n.jsx)(r,{title:`A workspace I just made is not in the list`,children:(0,n.jsxs)(t.p,{children:[`The new-workspace button resets the category and the search so it shows. A `,(0,n.jsx)(t.code,{children:`predicate`}),` is not reset: if it rules the workspace out, it stays hidden.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`Save to a workspace`,href:`/atomic-angular/workspaces/save-to-workspace`,children:(0,n.jsx)(t.p,{children:`The picker that puts documents into a workspace, or moves them.`})}),(0,n.jsx)(a,{title:`Custom elements`,href:`/atomic-angular/workspaces/custom-elements`,children:(0,n.jsxs)(t.p,{children:[`The mention list as `,(0,n.jsx)(t.code,{children:`<lexiq-workspace-mention-list>`}),`, for a page that is not Angular.`]})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};