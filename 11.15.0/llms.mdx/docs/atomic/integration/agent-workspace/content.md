# Agent Workspace (/atomic/integration/agent-workspace)



A **workspace** is a collection of documents a user uploaded, which the platform then indexes so they turn up in
search. The library covers managing workspaces and searching their contents; the upload itself is not part of these
endpoints.

<Callout title="Concept — a workspace">
  A named collection with an owner, readers, and a document count. It is a unit of *sharing*: rights are held on
  the workspace, not on each file. `currentUserRole` tells you what the signed-in user may do with the one you are
  looking at.
</Callout>

## Roles decide what you may render [#roles-decide-what-you-may-render]

`WorkspaceRole` is `"creator" | "owner" | "reader"`, and it comes back on every workspace as
`currentUserRole` — so an interface never has to guess:

| Role      | May                            |
| --------- | ------------------------------ |
| `creator` | Everything, including deleting |
| `owner`   | Update, manage documents       |
| `reader`  | List and read                  |

## Searching and creating [#searching-and-creating]

There is no listing endpoint any more: workspaces and their documents come from one search call,
`workspaces.search({ query, requiredAuthLevel? })`. Workspaces are `doctype = container`; the documents of one
are `workspace_id in [<id>]` (the dedicated column of the "Agent Workspace" index, built in: nothing to configure),
not `doctype neq container`: documents have an empty `doctype`. A missing or unconfigured index makes the search
fail (`503`). Engine errors can come back inside an HTTP 200, so check the result, not only the status.

<CodeSample id="workspaces-manage" title="Search workspaces, create one, search its documents">
  <Lang value="js">
    ```ts title="src/workspaces.ts"
    import { createAtomicClient } from "@sinequa/atomic";
    import type { Workspace } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    await client.initializeConfig();
    await client.auth.login();

    /** Paginated, so show the total rather than implying the page is everything. */
    export async function list(page = 1) {
      const result = await client.api.workspaces.search({
        query: { name: "query", text: "", page, pageSize: 20, filters: { field: "doctype", value: "container" } },
      });

      console.log(`${result.records.length} of ${result.rowCount}`);
      return result;
    }

    /** Owners and readers are principal ids — see Finding principals. */
    export function create(name: string, owners: string[], readers: string[]) {
      return client.api.workspaces.create({
        name,
        description: "",
        owners,
        readers,
        tags: [],
      });
    }

    export async function documentsOf(workspace: Workspace) {
      const result = await client.api.workspaces.search({
        query: {
          name: "query",
          text: "",
          page: 1,
          pageSize: 50,
          filters: { field: "workspace_id", operator: "in", values: [workspace.id] },
        },
      });

      for (const record of result.records) {
        console.log(record.title);
      }

      return result;
    }

    /** Render controls from the role the server reported, not from a guess. */
    export function mayEdit(workspace: Workspace) {
      return workspace.currentUserRole === "creator" || workspace.currentUserRole === "owner";
    }
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/workspaces.service.ts"
    import { Injectable, inject, resource, signal } from "@angular/core";
    import type { Workspace } from "@sinequa/atomic";
    import { SINEQUA } from "./sinequa";

    @Injectable({ providedIn: "root" })
    export class WorkspacesService {
      private readonly client = inject(SINEQUA);

      readonly page = signal(1);

      /** Paginated: show the total rather than implying the page is everything. */
      readonly workspaces = resource({
        params: () => ({ page: this.page() }),
        loader: ({ params }) =>
          this.client.api.workspaces.search({
            query: { name: "query", text: "", page: params.page, pageSize: 20, filters: { field: "doctype", value: "container" } },
          }),
      });

      /** Owners and readers are principal ids — see Finding principals. */
      create(name: string, owners: string[], readers: string[]) {
        return this.client.api.workspaces.create({ name, description: "", owners, readers, tags: [] });
      }

      /** Render controls from the role the server reported, not from a guess. */
      mayEdit(workspace: Workspace) {
        return workspace.currentUserRole === "creator" || workspace.currentUserRole === "owner";
      }
    }
    ```
  </Lang>

  <Lang value="react">
    ```ts title="src/useWorkspaces.ts"
    import type { Result, Workspace } from "@sinequa/atomic";
    import { useCallback, useEffect, useState } from "react";
    import { ready, sinequa } from "./sinequa";

    /** Render controls from the role the server reported, not from a guess. */
    export function mayEdit(workspace: Workspace) {
      return workspace.currentUserRole === "creator" || workspace.currentUserRole === "owner";
    }

    export function useWorkspaces(page = 1) {
      const [response, setResponse] = useState<Result>();

      useEffect(() => {
        let active = true;
        ready
          // Paginated: show the total rather than implying the page is everything.
          .then(() =>
            sinequa.api.workspaces.search({
              query: { name: "query", text: "", page, pageSize: 20, filters: { field: "doctype", value: "container" } },
            }),
          )
          .then((next) => active && setResponse(next));
        return () => {
          active = false;
        };
      }, [page]);

      /** Owners and readers are principal ids — see Finding principals. */
      const create = useCallback(
        (name: string, owners: string[], readers: string[]) =>
          sinequa.api.workspaces.create({ name, description: "", owners, readers, tags: [] }),
        [],
      );

      return { response, create };
    }
    ```
  </Lang>
</CodeSample>

Use [Finding principals](/atomic/users/security-principals) to pick owners and readers, rather than asking for
identifiers.

## Deleting is bulk-only, and reports per id [#deleting-is-bulk-only-and-reports-per-id]

There is no single-workspace route. `deleteWorkspaces` takes an array and answers with what succeeded and what
did not:

```ts title="partial success is the normal case" partial
const { succeeded, failed } = await client.api.workspaces.delete([a.id, b.id]);

for (const { workspaceId, error } of failed) {
  console.error(`${workspaceId} was not deleted: ${error}`);
}
```

So deleting three workspaces can leave one behind, and the promise still resolves. Report the failures rather
than assuming the operation was atomic.

## Locks during indexing [#locks-during-indexing]

An upload or an indexing job holds the workspace. While it does, `updateWorkspace` and
`deleteWorkspaceDocuments` throw an `ApiError&#x60; with &#x2A;*`status === 409`**:

```ts title="a lock is a temporary state, not an error to surface raw" partial
import { ApiError } from "@sinequa/atomic";

try {
  await client.api.workspaces.update(workspace.id, { name });
} catch (error) {
  if (error instanceof ApiError && error.status === 409) {
    notify("This workspace is being indexed. Try again in a moment.");
  } else {
    throw error;
  }
}
```

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Treating a 409 as a failure">
    It means "busy", not "wrong". The request is fine and will succeed once the indexing job releases the workspace.
    Surfacing the raw error makes users retry blindly; saying "being indexed" makes them wait.
  </Accordion>

  <Accordion title="Assuming delete is atomic">
    It is bulk-only and reports per id. `succeeded` is reconstructed client-side from what did *not* fail, so read
    both arrays — a resolved promise does not mean everything was deleted.
  </Accordion>

  <Accordion title="Sending a partial owners list to update">
    `updateWorkspace` **replaces** `owners` and `readers` wholesale; there is no delta. Sending one new owner
    removes every other one.

    Read the workspace, add to its list, send the whole thing.
  </Accordion>

  <Accordion title="Expecting file metadata that is not there">
    A workspace document carries `id`, `name`, `workspaceId` and `createdAt`. No size, no source, no uploader — the
    API does not return them, and the types say so honestly rather than declaring optional fields that are always
    absent.
  </Accordion>

  <Accordion title="Rendering edit controls for a reader">
    `currentUserRole` is on every workspace precisely so you do not have to infer rights from the owner list. A
    reader shown an edit button gets a failed request they cannot act on.
  </Accordion>

  <Accordion title="Twenty workspaces of two hundred, and a user certain theirs is gone">
    Both list calls are paginated and report `total`. An interface showing the first twenty of two hundred without
    saying so leads users to believe their workspace is missing.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Finding principals" href="/atomic/users/security-principals">
    Picking the owners and readers a workspace needs.
  </Card>

  <Card title="Errors" href="/atomic/core/errors">
    `ApiError` and its status, which the 409 arrives as.
  </Card>

  <Card title="The HTTP layer" href="/atomic/integration/http-layer">
    For the upload endpoints these calls do not cover.
  </Card>
</Cards>
