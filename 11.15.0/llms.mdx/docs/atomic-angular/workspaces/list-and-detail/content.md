# List and detail (/atomic-angular/workspaces/list-and-detail)



`<workspace-list>` shows every workspace the user can reach, as a grid or a list; `<workspace-detail>` shows one
workspace and its documents. Use them instead of [`WorkspacesShell`](/atomic-angular/workspaces/workspaces-shell) when the two belong
in different places of your layout, or when navigation is the router's business.

## Minimal example [#minimal-example]

<CodeSample id="list-and-detail-basic" title="A list that opens a detail">
  <Lang value="angular">
    ```ts title="workspaces.page.ts"
    import { Component, signal } from "@angular/core";
    import { EditWorkspace, UploadTracker, WorkspaceDetail, WorkspaceList } from "@sinequa/atomic-angular/document-workspaces";

    @Component({
      selector: "workspaces-page",
      imports: [UploadTracker, WorkspaceDetail, WorkspaceList],
      template: `
        <div class="h-[40rem]">
          @if (workspaceId(); as id) {
            <workspace-detail [workspaceId]="id" uploadEndpoint="/tus" (back)="workspaceId.set(null)" (deleted)="workspaceId.set(null)" />
          } @else {
            <workspace-list (opened)="workspaceId.set($event.id)" (createRequested)="add()" />
          }
        </div>
        <upload-tracker />
      `,
    })
    export class WorkspacesPage {
      protected readonly workspaceId = signal<string | null>(null);

      protected async add() {
        const result = await EditWorkspace.call({ mode: "add" });
        if (typeof result === "object" && "workspace" in result) this.workspaceId.set((result["workspace"] as { id: string }).id);
      }
    }
    ```
  </Lang>
</CodeSample>

`EditWorkspace.call()` without an injector needs `provideCallable()` from `@sinequa/galactik` in the application's
providers; the components themselves pass their own injector and never do.

## How it works [#how-it-works]

Both read `WorkspacesStore`, which is shared: the workspace and its documents are cached, so opening the same one
twice is instant, and a change made anywhere shows everywhere.

* **The list** refreshes each time it is shown — workspaces created by others since the last time appear, and
  the document counts match the server. The list already on screen stays until the answer lands, and a failure leaves
  it untouched behind an inline error. It filters by tab (all, editor, reader) and by search, and offers multi-selection
  and deletion for the workspaces the user can write to.
  A **Tags** filter (a multiple choice) and a **Sort by** select (Name by default, or Last modified, the most recent first)
  sit next to the search box, laid out like the ones of the Agents page. Both are done by the server and combine with
  the search and the tabs. Tags are read from the `tags` aggregation of the workspace search: the administrator must
  configure an aggregation named `tags` on the `tags` column (Administration > Agent Workspace > Aggregations), and
  without it the Tags select is left out. `WorkspacesStore` holds them (`tagFilter`, `sort`, `tagOptions`, `filterByTags()`,
  `sortBy()`), and `<workspace-list-filters>` draws the two selects for a layout of your own.
* **The detail** reads the workspace and its documents, with search, multi-selection, upload, edit, share and delete.
  Only someone who can write to the workspace sees the edit, share, delete, upload and select controls. A workspace
  can hold folders: see [Folders](#folders) below.

### Folders [#folders]

<Callout title="A folder is a record like any other">
  A folder is a record whose `doctype` is `folder`, and each record's `treepath` is the path of the folder that
  **holds** it, not its own path. The detail never reads the whole workspace: it asks the server for **one level at a
  time**, with a filter on that `treepath`.
</Callout>

While a search is active the list is flat (matches come from every folder under the one shown), so each card and row
shows where the document sits under its name: `Workspace / Folder / Subfolder`. A `treepath` starts with the index's
prefix and the root folder of the workspace (`/Agent/deep folders/test/rules/`): both stand for the workspace, so the
path begins with the workspace name and goes on with the folders after them (`deep folders / test / rules`). A document
at the root shows the workspace name alone.
Browsing a folder shows no path — the breadcrumb already says it.

```mermaid
flowchart TD
  A[Open the workspace] --> B[First page of the root, treepath equals the root]
  B --> C{What does the user do?}
  C -->|Clicks a folder| D[First page of that folder, treepath equals the folder]
  C -->|Types a text| E[First page of the matches, treepath like the folder shown]
  C -->|Load more| F[Next page of the same folder and the same text]
```

* **The root path is read once.** The documents at the root of a workspace carry `/Agent/<workspace name>/` as their
  `treepath`, which the workspace record does not tell. The detail reads it from one document of the workspace (its
  first two segments), and asks again if the workspace is renamed. An empty workspace has none to read, and lists nothing.
* **A folder** is listed before the files, with a folder icon. A click opens it — no preview — and asks the server for
  what it holds: `treepath` equal to the folder's own path, so only the files and folders directly inside it come back.
  The breadcrumb gains one crumb per folder opened, each leading back to its level. Its crumbs are read from the path
  itself: nothing is loaded for the folders above.
* **What a folder says**: how many items it holds (its files and its folders, not what is inside the subfolders). It
  costs one more search per level, for all the folders shown at once, and is best effort: a failure, or a level whose
  folders hold more than 1000 records between them, leaves the folders without a count. A folder has no date — the
  index gives it none, and nothing under it is read.
* **The document count** of a workspace counts files: a folder is not a document. It comes from the search the list runs
  to count the documents of every workspace it shows, and is read again after a folder is deleted, since what the folder
  held was never in the cache.
* **Deleting a folder** works like deleting a file — only its id is sent, and the server deletes what it holds. A folder
  can be ticked with files and deleted together with them, and a search that lists a folder with what is inside it
  sends the folder alone.
* **The search covers the folder shown and what is under it**: `treepath like` the folder's path, so a match in a
  parent folder is not returned. From the root that is the whole workspace. Matches are listed flat whatever their
  folder, and the folders say nothing about their content (the matches are only some of it). Clearing the box brings the
  level back once it has been read again — nothing is listed until then, rather than files out of their folders.
  Opening a folder from the matches clears the box, while choosing a crumb keeps the text and runs it in that folder.
* **Pagination.** Only the first page (100 records) of a level is read. "Load more" appends the next page of the same
  folder and the same text, and disappears once the last page is loaded. The background refresh reads again as many
  pages as were loaded, so it does not undo "Load more".

Which index columns the detail reads from a record:

| Column                             | Used for                                                                                              |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `filename`                         | The name of a file (`title` is what the converter extracted from its content). Falls back to `title`. |
| `title`                            | The name of a **folder** — its `filename` is the stub's (`src.htm`).                                  |
| `fileext`, `docformat`, `filename` | The icon of a file: the first of the three that names a known family.                                 |
| `doctype`                          | `folder` (any case) marks a folder.                                                                   |
| `treepath`                         | The first path is the folder that holds the record. The server filters on it to read one level.       |
| `size`, `modified`                 | The size and the last update of a file. A folder has neither.                                         |

## Recipes [#recipes]

### Work with the files of a workspace, not its folders [#work-with-the-files-of-a-workspace-not-its-folders]

`WorkspacesStore.documentsOf()` returns the cached list as the search answered it: the level the workspace shows (a
folder's content, or what the box's text matches in it and under it), folders included. A folder has `isFolder: true`
and `type: "folder"`, and a `treepath` — the path of the folder that holds it — on every record. Filter on `isFolder`
when you want files only.

<CodeSample id="list-and-detail-files-only" title="The files of a workspace">
  <Lang value="angular">
    ```ts title="workspace-files.ts"
    import { Component, computed, inject, input } from "@angular/core";
    import { WorkspacesStore } from "@sinequa/atomic-angular/document-workspaces";

    @Component({
      selector: "workspace-files",
      template: `
        <p>{{ files().length }} files in {{ folders().length }} folders</p>
        <ul>
          @for (file of files(); track file.id) {
            <li>{{ file.name }} <small>{{ file.treepath }}</small></li>
          }
        </ul>
      `,
    })
    export class WorkspaceFiles {
      readonly workspaceId = input.required<string>();

      private readonly store = inject(WorkspacesStore);
      private readonly documents = computed(() => this.store.documentsOf(this.workspaceId()));

      protected readonly files = computed(() => this.documents().filter(d => !d.isFolder));
      protected readonly folders = computed(() => this.documents().filter(d => d.isFolder));
    }
    ```
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{
  workspaceId: { type: &#x22;string&#x22;, description: &#x22;Required on <workspace-detail>. The workspace shown; changing it loads the other one.&#x22; },
  uploadEndpoint: { type: &#x22;string&#x22;, default: '&#x22;&#x22;', description: &#x22;<workspace-detail>: the tus endpoint uploads go to.&#x22; },
  previewedDocumentId: { type: &#x22;string | null&#x22;, default: &#x22;null&#x22;, description: &#x22;<workspace-detail>: the document open in the preview. A two-way model, so the host can open one and is told when it changes.&#x22; },
  queryName: { type: &#x22;string&#x22;, default: '&#x22;_mint_query&#x22;', description: &#x22;<workspace-detail>: the query the preview web service renders a document for.&#x22; },
  focusOnReady: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;<workspace-detail>: move the focus into the view once the workspace is loaded — the Upload button when it is empty and the user can upload, the search box otherwise. Once per workspace shown.&#x22; },
}"
/>

`<workspace-list>` has two outputs: `opened` (the `Workspace` chosen) and `createRequested`. `<workspace-detail>` has
four: `back`, `deleted` (the `Workspace`), `workspaceUpdated` (the `Workspace` as the server now has it) and
`askFollowUp` (`AskFollowUp`).

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Add workspace does nothing">
    The list never creates a workspace itself: it emits `createRequested` and leaves the dialog to its host. Handle the
    output — as above, with `EditWorkspace.call({ mode: "add" })`.
  </Accordion>

  <Accordion title="The list or the detail is cut off at the bottom of the page">
    Both fill their parent and scroll inside it (`h-full`). Give the parent a height, or a flex layout with
    `min-h-0 flex-1`.
  </Accordion>

  <Accordion title="A search in a folder does not find a file that sits in a parent folder">
    That is deliberate. The search covers the folder shown and the folders under it, not the ones above. Go back to a
    crumb above (the text stays in the box) or to the root of the workspace to search wider.
  </Accordion>

  <Accordion title="A folder says nothing about its content while the search box is filled">
    That is deliberate. A search lists the matches only, so a count computed from them would be wrong. Clear the box and the
    folder shows its item count again.
  </Accordion>

  <Accordion title="A folder shows no item count">
    The count is a separate search, best effort. It is left out when that search fails, or when the folders of the level
    hold more than 1000 records between them (a partial count would be a wrong one). Reading the level again — the refresh
    button — tries again.
  </Accordion>

  <Accordion title="Where does an upload land when a folder is open?">
    Under that folder: every file and folder is sent with the open folder's path in front of its own, and the upload dialog
    says so ("Files and folders will be added to Legal / Contracts"). At the root of the workspace nothing is added. The
    server places a document by the path in its name, so the `folder` option of `UploadDocuments` (the names from the root
    down) is all a custom layout has to pass to get the same behaviour.
  </Accordion>

  <Accordion title="What does the upload dialog show for a folder?">
    One line per folder, with the number of files under it, and a summary of the selection ("2 folders, 98 files"): a folder
    is not listed file by file. Each line has a button that takes it off the selection, a whole folder at once. Nothing is
    sent until Upload is pressed. The number of files a single upload may hold is the server's limit, set by its
    administrator: above it the whole upload is refused and the tracker shows the server's own message.
  </Accordion>

  <Accordion title="An uploaded folder is missing from the list, or fewer files arrived">
    A folder is sent as the files it holds, each named by its path (`docs/2024/a.pdf`): the server rebuilds the folders from
    those names, so an empty folder is not created. `.DS_Store`, `Thumbs.db` and `desktop.ini` are left out. A folder
    follows the upload limits like any other batch (at most 100 files per upload): past them the whole upload is refused.
    The picker chooses one folder at a time, while a drop takes several, mixed with files if you like.
  </Accordion>

  <Accordion title="No edit, share, upload or select buttons on a workspace">
    The user is a reader of that workspace: those controls are for creators and owners, and the server refuses the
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
