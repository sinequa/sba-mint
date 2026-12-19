# Document Workspaces

The workspaces view as Angular components, from the `@sinequa/atomic-angular/document-workspaces` entry point: list, detail, upload tracker, dialogs, and the menu to mention workspaces in a chat. The workspaces API is mocked in memory, so nothing needs a backend. Try the _IP Portfolio 2026_ workspace (you are a reader there: no delete) and _Large archive_.

## Dialogs

Add or edit, manage access, picker (save to / move from a workspace) and confirmation. Each one is a callable: `await Dialog.call(props)` resolves with what the user did.

<demo-workspaces-dialogs></demo-workspaces-dialogs>

```ts
import { ConfirmAction, EditWorkspace, PickWorkspace, ShareWorkspace } from "@sinequa/atomic-angular/document-workspaces";

const created = await EditWorkspace.call({ mode: "add" });
const shared = await ShareWorkspace.call({ workspaceId: "w1" });
const picked = await PickWorkspace.call({ mode: "save", anchor, documents: [{ name: "report.pdf" }] });
const confirmed = await ConfirmAction.call({ title: "Delete workspace?", destructive: true, action: () => remove() });
```

## Upload tracker

`<upload-tracker>` only reads `UploadTrackerStore`, so it is driven here without any network. It shows what the status API reports, job by job: the upload status and progress, the indexing status and progress. It builds no file list: the only files named are the ones a job reports in `errors` and `rejected`. It also shows the uploads this page did not start: the status API reports every user's jobs, but only those in progress or finished less than two minutes ago, on the workspaces you can write to. Inside a workspace only that workspace's jobs are shown; on the workspaces list they are grouped by workspace name. The popup stays two minutes after the end of an upload, unless a file of _your own_ upload failed.

<demo-workspaces-upload-tracker></demo-workspaces-upload-tracker>

```html
<upload-tracker />
```

## List and detail

`<workspace-list>` opens a workspace into `<workspace-detail>`; the detail uploads, previews and shares documents.

<demo-workspaces-list-detail></demo-workspaces-list-detail>

```html
@if (workspaceId(); as id) {
  <workspace-detail [workspaceId]="id" uploadEndpoint="/tus" (back)="workspaceId.set(null)" (deleted)="onDeleted($event)" />
} @else {
  <workspace-list (opened)="workspaceId.set($event.id)" (createRequested)="create()" />
}
```

## List in a narrow container

In a narrow container (a phone, a side panel) the tabs stack vertically and keep their label, never reduced to an icon, and the cards take the whole width. The layout follows the width of the list, not the screen.

<demo-workspaces-list-narrow></demo-workspaces-list-narrow>

```html
<div class="w-[20rem]">
  <workspace-list />
</div>
```

## List in a short frame

When the host is too short for the header, the tabs and the toolbar (200 % zoom, a small window), the list scrolls as a whole and the workspaces keep a usable height instead of collapsing to nothing.

<demo-workspaces-list-short></demo-workspaces-list-short>

```html
<div class="h-[22rem]">
  <workspace-list />
</div>
```

## List with increased text spacing

With the WCAG 1.4.12 text-spacing overrides (line height 1.5, letter spacing 0.12em, word spacing 0.16em) names, descriptions, dates and filters wrap onto the next line: nothing is truncated.

<demo-workspaces-list-text-spacing></demo-workspaces-list-text-spacing>

```css
* {
  line-height: 1.5 !important;
  letter-spacing: 0.12em !important;
  word-spacing: 0.16em !important;
}
```

## Tags and sort

The list has a **Tags** filter and a **Sort by** select, like the Agents page. Tags is a multiple choice built from the `tags` aggregation of the workspace search: the administrator configures an aggregation named `tags` on the `tags` column (Administration > Agent Workspace > Aggregations), and without it the select is left out. Sort by offers Name (the default) and Last modified, the most recent first. Both are done by the server, combine with the search box and the tabs, and are kept by "Load more".

`WorkspacesStore` holds them (`tagFilter`, `sort`, `tagOptions`; `filterByTags()`, `sortBy()`), and the selects are `<workspace-list-filters>` (`options`, two-way `tags` and `sort`) for a layout of your own.

## Folders

The workspace search answers flat. The detail rebuilds the folder tree from each record: `doctype` `folder` marks a folder, and `treepath` is the path of the folder that holds the record. A folder is listed first, a click opens it (no preview, no extra request), and the breadcrumb gets one crumb per level, up to three below "Workspaces". This workspace nests `design/mockups`, and has an empty folder.

<demo-workspaces-folders></demo-workspaces-folders>

```html
<workspace-detail workspaceId="w5" uploadEndpoint="/tus" />
```

## Search — where a match sits

A search lists its matches from every folder, flat, so the breadcrumb cannot say where one is. Each card and row shows the path under its name: the workspace name, then the folders (`Project files / design / mockups`). A document at the root shows the workspace name alone. Try `png` (three levels deep), `brief` (at the root), then clear the box: browsing a folder shows no path. Switch to the list view with the toggle: the path is there too.

<demo-workspaces-search-path></demo-workspaces-search-path>

```html
<workspace-detail workspaceId="w5" uploadEndpoint="/tus" />
```

## Search — a long path in a narrow view

When the path does not fit it is cut with an ellipsis, and the full path is the element's `title`. On a touch screen it wraps on two lines instead, since a `title` is never shown there. Search `png` again: `spring-campaign-hero-banner.png` has the deepest path, and the card keeps its layout.

<demo-workspaces-search-path-narrow></demo-workspaces-search-path-narrow>

```html
<div class="w-[22rem] max-w-full">
  <workspace-detail workspaceId="w5" uploadEndpoint="/tus" />
</div>
```

## Deep folders

Past three levels, the breadcrumb folds the intermediate ones: `Workspaces › … › parent › current`. The "…" opens a menu listing the hidden levels in path order (the workspace first), and picking one goes there. The parent and the current folder stay readable: a name too long for the bar is never cut with an ellipsis, the trail wraps on several lines instead. This workspace goes five levels deep, with a long folder name at the end.

<demo-workspaces-deep-folders></demo-workspaces-deep-folders>

```html
<workspace-detail workspaceId="w6" uploadEndpoint="/tus" />
```

## Mention list

`<workspace-mention-list>` for a chat's "+" / "@" menu. The ticks live in the store: a second list, or the detail above, would show the same ones.

<demo-workspaces-mention-list></demo-workspaces-mention-list>

```html
<workspace-mention-list (selectionChanged)="lastMention.set($event.ids.join(', ') || '—')" />
```

## Mention — search, select all and new workspace

Each part is switched on by an input (`searchable`, `selectAll`, `allowCreate`), all off by default. "Select all" works on what is displayed: type _fin_ first and only the matches are ticked, the other ticks are kept. "New workspace" opens the add dialog and ticks what it made.

<demo-workspaces-mention-toolbar></demo-workspaces-mention-toolbar>

```html
<workspace-mention searchable selectAll allowCreate (selectionChanged)="lastMention.set($event.ids.join(', ') || '—')" />
```

## Mention — search on the name

By default the search matches the name only. Try _patents_: only a description holds it, so nothing matches. The menu owns its ticks (`[selectedIds]`): the store is left alone.

<demo-workspaces-mention-name></demo-workspaces-mention-name>

```html
<workspace-mention searchable [selectedIds]="nameIds()" (selectionChanged)="nameIds.set($event.ids)" />
```

## Mention — search on name and description

`searchFields="name+description"` — try _patents_: the rows show no description, the match comes from it.

<demo-workspaces-mention-description></demo-workspaces-mention-description>

```html
<workspace-mention searchable searchFields="name+description" [selectedIds]="descIds()" (selectionChanged)="descIds.set($event.ids)" />
```

## Mention — only the workspaces you can write to

`[predicate]` narrows what is offered, on top of the search. Here `writableOnly` is `(workspace: Workspace) => workspace.currentUserRole !== "reader"`.

<demo-workspaces-mention-writable></demo-workspaces-mention-writable>

```html
<workspace-mention searchable selectAll [predicate]="writableOnly" [selectedIds]="writableIds()" (selectionChanged)="writableIds.set($event.ids)" />
```

## Mention — static workspaces

An agent can impose workspaces: a **static** workspace is ticked, listed first, with a disabled box and a "Set by the agent" line, and "select all" leaves it ticked. `selectionChanged` emits a `MentionSelection`: `ids` to send as they are (static ones always), and `count` for a chip.

<demo-workspaces-mention-static></demo-workspaces-mention-static>

```html
<workspace-mention-list selectAll [staticIds]="['w3']" [selectedIds]="staticOnly().ids" (selectionChanged)="staticOnly.set($event)" />
```

## Mention — pre-applied workspaces

A **pre-applied** workspace is ticked at the start; the user can untick it. The menu tells the host the starting selection as soon as the list is ready.

<demo-workspaces-mention-pre-applied></demo-workspaces-mention-pre-applied>

```html
<workspace-mention-list selectAll [preAppliedIds]="['w1', 'w2']" [selectedIds]="preApplied().ids" (selectionChanged)="preApplied.set($event)" />
```

## Mention — static, pre-applied, unreachable and reset

`w1` is in both lists: static wins. `ghost` (static) is sent but neither listed nor counted — the search enforces the rights. `gone` (pre-applied) is dropped. `reset()` goes back to static + pre-applied, for a new chat or an agent switch.

<demo-workspaces-mention-both></demo-workspaces-mention-both>

```html
<workspace-mention-list
  #bothList
  searchable
  selectAll
  [staticIds]="['w1', 'ghost']"
  [preAppliedIds]="['w1', 'w2', 'gone']"
  [selectedIds]="both().ids"
  (selectionChanged)="both.set($event)" />
<button (click)="bothList.reset()">Reset (new chat)</button>
```

## Mention — pieces, laid out freely

`<workspace-mention>` with its own content only provides the state: the pieces go where you want and the rows are yours. The categories are all / owned / shared, the selection is **controlled** — the ids belong to this page — and the search matches the name _and_ the description. There is no "favorites" category: the workspaces have no such notion yet. Import `WorkspaceMention`, `WorkspaceMentionTabs`, `WorkspaceMentionSearch`, `WorkspaceMentionNew` and `WorkspaceMentionSelectAll` from `@sinequa/atomic-angular/document-workspaces`; `agentIds` is a `signal<readonly string[]>([])` saved in the configuration as `{ "workspaces": [...] }`.

<demo-workspaces-mention-pieces></demo-workspaces-mention-pieces>

```html
<workspace-mention #ws="workspaceMention" searchFields="name+description" [selectedIds]="agentIds()" (selectionChanged)="agentIds.set($event.ids)">
  <workspace-mention-tabs />
  <div class="flex flex-wrap items-center gap-2">
    <workspace-mention-search class="min-w-44 flex-1" />
    <workspace-mention-new />
  </div>
  <workspace-mention-select-all />
  <ul class="flex max-h-64 flex-col gap-1 overflow-auto">
    @for (w of ws.items(); track w.id) {
      <li>
        <checkbox class="w-full items-start gap-3 rounded-lg border p-2" [checked]="w.selected" (checkedChange)="ws.toggle(w.id, $event)">
          <span class="flex w-full min-w-0 items-start gap-3">
            <span class="flex min-w-0 flex-col">
              <strong class="truncate text-sm">{{ w.name }}</strong>
              <span class="truncate text-xs">{{ w.description || '—' }}</span>
            </span>
            <span class="ml-auto shrink-0 text-xs">{{ w.documentCount }} docs</span>
          </span>
        </checkbox>
      </li>
    }
  </ul>
</workspace-mention>
```

## Mention — the look of the pieces

`<workspace-mention-search>` takes `size`, `placeholder` and `aria-label`. `<workspace-mention-new>` takes the button's `variant`, `scheme` and `size`, and content placed inside replaces its icon and label.

<demo-workspaces-mention-look></demo-workspaces-mention-look>

```html
<workspace-mention>
  <div class="flex flex-wrap items-center gap-2">
    <workspace-mention-search class="min-w-44 flex-1" size="sm" placeholder="Small search" />
    <workspace-mention-new size="sm" />
  </div>
  <div class="flex flex-wrap items-center gap-2">
    <workspace-mention-search class="min-w-44 flex-1" size="lg" placeholder="Large search, own placeholder" />
    <workspace-mention-new variant="primary" scheme="default" size="lg">Add a workspace</workspace-mention-new>
  </div>
</workspace-mention>
```

## Mention — categories in a sidebar

The same state, drawn as a dialog: the categories are not a piece but buttons built from `side.tabs`, `side.tab` and `side.counts()`, in a sidebar. The search, "select all" and "new workspace" are still pieces. `tabLabels` is `{ all: "All", editor: "Owned", reader: "Shared" }`.

<demo-workspaces-mention-sidebar></demo-workspaces-mention-sidebar>

```html
<workspace-mention #side="workspaceMention" searchFields="name+description" [selectedIds]="sideIds()" (selectionChanged)="sideIds.set($event.ids)">
  <div class="grid grid-cols-[11rem_1fr]">
    <nav aria-label="Categories">
      @for (t of side.tabs; track t.id) {
        <button
          variant="none"
          class="flex items-center justify-between rounded-lg px-3 py-2 text-left text-sm aria-pressed:bg-(--bg-primary-lighter) aria-pressed:font-semibold"
          [attr.aria-pressed]="side.tab() === t.id"
          (click)="side.tab.set(t.id)">
          <span>{{ tabLabels[t.id] }}</span>
          <span class="text-xs">{{ side.counts()[t.id] }}</span>
        </button>
      }
    </nav>
    <div class="flex min-w-0 flex-col gap-3 p-3">
      <div class="flex flex-wrap items-center gap-2">
        <workspace-mention-search class="min-w-44 flex-1" />
        <workspace-mention-new />
      </div>
      <workspace-mention-select-all />
      <ul class="flex max-h-56 flex-col gap-1 overflow-auto">
        @for (w of side.items(); track w.id) {
          <li>
            <checkbox class="w-full items-center gap-3 px-2 py-1" [checked]="w.selected" (checkedChange)="side.toggle(w.id, $event)">
              <span class="text-sm">{{ w.name }}</span>
            </checkbox>
          </li>
        } @empty {
          <li class="px-2 py-1 text-sm">Nothing here.</li>
        }
      </ul>
      <p class="text-xs">{{ side.count() }} selected</p>
    </div>
  </div>
</workspace-mention>
```

## Mention — no components, just the state

`injectWorkspaceMention()` in a component of your own, with your own markup — here the workspaces as chips and a plain text box. No `<workspace-mention>` is involved: the component only holds `mention = injectWorkspaceMention({ searchFields: () => "name+description" })`, imported from `@sinequa/atomic-angular/document-workspaces`.

<demo-workspaces-mention-headless></demo-workspaces-mention-headless>

```html
<input #search placeholder="Filter by name or description…" [value]="mention.query()" (input)="mention.query.set(search.value)" />
<div class="flex flex-wrap gap-2">
  @for (w of mention.items(); track w.id) {
    <button
      variant="none"
      class="rounded-full border px-3 py-1 text-xs aria-pressed:bg-(--bg-primary-lighter) aria-pressed:font-semibold"
      [attr.aria-pressed]="w.selected"
      (click)="mention.toggle(w.id, !w.selected)">
      {{ w.name }}
    </button>
  }
</div>
<button size="sm" variant="secondary" (click)="mention.toggleAll()">{{ mention.allSelected() ? "Unselect all" : "Select all" }}</button>
<button size="sm" variant="tertiary" scheme="neutral" (click)="mention.create()">New workspace…</button>
<span>{{ mention.count() }} selected: <code>{{ mention.ids().join(", ") || "—" }}</code></span>
```

## API Reference

### WorkspaceList

Selector: `workspace-list`. The workspaces as a list or a grid, with search, sort, selection and bulk actions.

| Output            | Payload     | Description                         |
| ----------------- | ----------- | ----------------------------------- |
| `opened`          | `Workspace` | A workspace was opened.             |
| `createRequested` | `void`      | The user asked for a new workspace. |

### WorkspaceDetail

Selector: `workspace-detail`. One workspace: its documents, upload, preview, sharing.

| Input                 | Type                | Default    | Description                                 |
| --------------------- | ------------------- | ---------- | ------------------------------------------- |
| `workspaceId`         | `string` (required) |            | The workspace to show.                      |
| `uploadEndpoint`      | `string`            | `""`       | The tus endpoint documents are uploaded to. |
| `queryName`           | `string`            | `"_mint_query"` | The query the preview is rendered with (falls back to it on error). |
| `previewedDocumentId` | `string \| null`    | `null`     | The previewed document; two-way (`model`).  |

| Output             | Payload       | Description                                  |
| ------------------ | ------------- | -------------------------------------------- |
| `back`             | `void`        | The user left the detail.                    |
| `deleted`          | `Workspace`   | The workspace was deleted.                   |
| `workspaceUpdated` | `Workspace`   | The workspace was edited.                    |
| `askFollowUp`      | `AskFollowUp` | The user asked a follow-up about a document. |

### UploadTracker

Selector: `upload-tracker`. No input: it reads `UploadTrackerStore` and shows the upload jobs the status API reports — their upload and indexing progress, and the files in error or refused.

### WorkspaceMention

Selector: `workspace-mention` (`exportAs: workspaceMention`). Empty, it is the ready-made menu; with content, it only provides the state to the pieces and to a template reference.

| Input           | Type                                | Default     | Description                                                                                                        |
| --------------- | ----------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------ |
| `searchFields`  | `"name" \| "name+description"`      | `"name"`    | What the search matches.                                                                                           |
| `selectedIds`   | `readonly string[] \| undefined`    | `undefined` | The ticked ids when the host owns the selection; absent, they live in the store.                                   |
| `staticIds`     | `readonly string[] \| undefined`    | `undefined` | Workspaces the agent imposes: ticked, listed first, not removable, kept by select all. Always in the ids you hear. |
| `preAppliedIds` | `readonly string[] \| undefined`    | `undefined` | Workspaces ticked at the start that the user can untick. An unreachable one is dropped.                            |
| `predicate`     | `(workspace: Workspace) => boolean` | `undefined` | An extra condition a workspace must meet to be offered.                                                            |
| `searchable`    | `boolean`                           | `false`     | Ready-made menu only: shows the search box.                                                                        |
| `selectAll`     | `boolean`                           | `false`     | Ready-made menu only: shows "select all".                                                                          |
| `allowCreate`   | `boolean`                           | `false`     | Ready-made menu only: shows "new workspace".                                                                       |

| Output             | Payload            | Description                                                                                        |
| ------------------ | ------------------ | -------------------------------------------------------------------------------------------------- |
| `selectionChanged` | `MentionSelection` | `ids` to send as they are (static ones included), `count` for a chip. Also the starting selection. |
| `workspaceCreated` | `Workspace`        | A workspace was created from here, and ticked.                                                     |

| Method                | Returns                      | Description                                                                                                                    |
| --------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `items()`             | `Signal<MentionItem[]>`      | The rows offered, each with `id`, `name`, `description`, `color`, `documentCount`, `currentUserRole`, `selected` and `locked`. |
| `toggle(id, checked)` | `void`                       | Ticks or unticks one workspace (a static one stays ticked).                                                                    |
| `toggleAll()`         | `void`                       | Ticks every displayed workspace, or unticks them all when they already are.                                                    |
| `select(id)`          | `void`                       | Ticks one from outside.                                                                                                        |
| `reset()`             | `void`                       | Back to the static and pre-applied workspaces.                                                                                 |
| `create()`            | `Promise<Workspace \| null>` | Opens the new-workspace dialog; resolves with the workspace it made, or `null`.                                                |

### WorkspaceMentionList

Selector: `workspace-mention-list`. The ready-made `<workspace-mention>` with the same inputs and outputs, except `predicate` (not exposed), and `select(id)`, `reset()`, `items()` and `initialIds()`.

### WorkspaceMentionSearch

| Input         | Type                            | Default | Description                                       |
| ------------- | ------------------------------- | ------- | ------------------------------------------------- |
| `size`        | `InputWrapVariants["size"]`     | `"md"`  | The size of the box.                              |
| `placeholder` | `string`                        | —       | The hint in the empty box.                        |
| `aria-label`  | `string`                        | —       | Accessible name of the box.                       |

### WorkspaceMentionNew

| Input     | Type                        | Default      | Description                 |
| --------- | --------------------------- | ------------ | --------------------------- |
| `variant` | `ButtonVariants["variant"]` | `"tertiary"` | The button's variant.       |
| `scheme`  | `ButtonVariants["scheme"]`  | `"neutral"`  | The button's colour scheme. |
| `size`    | `ButtonVariants["size"]`    | `"md"`       | The button's size.          |
