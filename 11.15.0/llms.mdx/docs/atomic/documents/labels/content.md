# Labels (/atomic/documents/labels)



A label is a tag a user puts on documents. Two kinds, and the distinction runs through every call:

|             | Who sees it         | Who may change it         |
| ----------- | ------------------- | ------------------------- |
| **Public**  | Everyone            | Only users with the right |
| **Private** | The user who set it | That user                 |

Every operation takes a `publicOnly` flag, &#x2A;*defaulting to `true`**. So a call that forgets it acts on public
labels — which is the kind a user may well not be allowed to touch.

## Check the rights first [#check-the-rights-first]

`labels.rights()` returns what the current user may do. An interface that offers a "manage public labels"
control to someone without the right produces a failed request the user cannot understand.

```ts title="what may this user do?" partial
const rights = await client.api.labels.rights();

// canEditPublicLabels: may add and remove public labels on documents
// canManagePublicLabels: may rename and delete them altogether
if (rights.canEditPublicLabels) showPublicTagging();
if (rights.canManagePublicLabels) showLabelAdministration();
```

## Tagging documents [#tagging-documents]

<CodeSample id="labels-tag" title="Suggest, apply, and remove a private label">
  <Lang value="js">
    ```ts title="src/labels.ts"
    import { createAtomicClient } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    await client.initializeConfig();
    await client.auth.login();

    const rights = await client.api.labels.rights();

    /** Autocomplete over existing labels, so users converge on the same vocabulary. */
    export function suggest(prefix: string, isPublic = false) {
      // The locale matters: labels can be configured per language.
      return client.api.labels.get(prefix, isPublic, navigator.language);
    }

    /** Private by default — public tagging needs the right. */
    export async function tag(ids: string[], label: string, isPublic = false) {
      if (isPublic && !rights.canEditPublicLabels) {
        throw new Error("You cannot edit public labels.");
      }

      // Note the third argument: omitting it means PUBLIC, not private.
      await client.api.labels.add([label], ids, isPublic);
    }

    export function untag(ids: string[], label: string, isPublic = false) {
      return client.api.labels.remove([label], ids, isPublic);
    }
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/labels.service.ts"
    import { Injectable, inject, resource, signal } from "@angular/core";
    import { SINEQUA } from "./sinequa";

    @Injectable({ providedIn: "root" })
    export class LabelsService {
      private readonly client = inject(SINEQUA);

      /** What the current user is allowed to do — drives which controls to render. */
      readonly rights = resource({ loader: () => this.client.api.labels.rights() });

      readonly prefix = signal("");

      /** Autocomplete over existing labels, so users converge on one vocabulary. */
      readonly suggestions = resource({
        params: () => ({ prefix: this.prefix() }),
        loader: ({ params }) =>
          params.prefix.length < 2
            ? Promise.resolve([])
            : // The locale matters: labels can be configured per language.
              this.client.api.labels.get(params.prefix, false, navigator.language),
      });

      /** Private by default. The third argument defaults to PUBLIC when omitted. */
      async tag(ids: string[], label: string, isPublic = false) {
        if (isPublic && !this.rights.value()?.canEditPublicLabels) {
          throw new Error("You cannot edit public labels.");
        }

        await this.client.api.labels.add([label], ids, isPublic);
      }

      untag(ids: string[], label: string, isPublic = false) {
        return this.client.api.labels.remove([label], ids, isPublic);
      }
    }
    ```
  </Lang>

  <Lang value="react">
    ```ts title="src/useLabels.ts"
    import type { LabelsRights } from "@sinequa/atomic";
    import { useCallback, useEffect, useState } from "react";
    import { ready, sinequa } from "./sinequa";

    export function useLabels() {
      const [rights, setRights] = useState<LabelsRights>();

      // What the current user is allowed to do — drives which controls to render.
      useEffect(() => {
        ready.then(() => sinequa.api.labels.rights()).then(setRights);
      }, []);

      /** Autocomplete over existing labels, so users converge on one vocabulary. */
      const suggest = useCallback(async (prefix: string, isPublic = false) => {
        if (prefix.length < 2) return [];
        await ready;
        // The locale matters: labels can be configured per language.
        return sinequa.api.labels.get(prefix, isPublic, navigator.language);
      }, []);

      /** Private by default. The third argument defaults to PUBLIC when omitted. */
      const tag = useCallback(
        async (ids: string[], label: string, isPublic = false) => {
          if (isPublic && !rights?.canEditPublicLabels) {
            throw new Error("You cannot edit public labels.");
          }
          await sinequa.api.labels.add([label], ids, isPublic);
        },
        [rights],
      );

      const untag = useCallback(
        (ids: string[], label: string, isPublic = false) =>
          sinequa.api.labels.remove([label], ids, isPublic),
        [],
      );

      return { rights, suggest, tag, untag };
    }
    ```
  </Lang>
</CodeSample>

## The calls [#the-calls]

<TypeTable
  type="{
  &#x22;labels.get(prefix, publicOnly?, locale?)&#x22;: {
    type: &#x22;Promise<string[]>&#x22;,
    description: &#x22;Existing labels starting with a prefix — the autocomplete source.&#x22;,
  },
  &#x22;labels.rights()&#x22;: {
    type: &#x22;Promise<LabelsRights>&#x22;,
    description: &#x22;canEditPublicLabels and canManagePublicLabels for the current user.&#x22;,
  },
  &#x22;labels.add(labels, ids, publicOnly?)&#x22;: {
    type: &#x22;Promise<void>&#x22;,
    description: &#x22;Tags the given documents.&#x22;,
  },
  &#x22;labels.remove(labels, ids, publicOnly?)&#x22;: {
    type: &#x22;Promise<void>&#x22;,
    description: &#x22;Untags them.&#x22;,
  },
  &#x22;labels.rename(labels, newLabel, publicOnly?)&#x22;: {
    type: &#x22;Promise<void>&#x22;,
    description: &#x22;Renames across every document. Needs canManagePublicLabels for public ones.&#x22;,
  },
  &#x22;labels.delete(labels, publicOnly?)&#x22;: {
    type: &#x22;Promise<void>&#x22;,
    description: &#x22;Removes the labels entirely, from every document.&#x22;,
  },
  &#x22;labels.bulkAdd(labels, query, publicOnly?)&#x22;: {
    type: &#x22;Promise<void>&#x22;,
    description: &#x22;Tags every document matching a query — not a list of ids. Powerful, and unbounded.&#x22;,
  },
  &#x22;labels.bulkRemove(labels, query, publicOnly?)&#x22;: {
    type: &#x22;Promise<void>&#x22;,
    description: &#x22;The same, removing.&#x22;,
  },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="publicOnly defaults to true">
    `labels.add(["urgent"], ids)` adds a **public** label. On a deployment where most users may not edit public
    labels, that call fails for them — and reads as "labels are broken" rather than "you asked for a public label".

    Pass the flag explicitly at every call site. The examples above default their own wrapper to *private*, which is
    the safer default for an interface.
  </Accordion>

  <Accordion title="bulkAdd applies to a whole result set">
    It takes a `Query`, not ids: every document the query matches gets the label, however many that is. A query with
    no filters tags the entire corpus.

    Show the user the count they are about to affect — `result.rowCount` from the same query — and confirm before
    sending.
  </Accordion>

  <Accordion title="rename and delete are not per-document">
    They act on the label itself, across every document that carries it. `labels.delete(["draft"])` does not
    untag one document; it removes the label from the deployment.

    To untag one document, use `remove`.
  </Accordion>

  <Accordion title="What the audit record of a label operation contains">
    Every mutation sends its event under `$auditRecord`, enriched with the audit `sessionid` and the current page
    URL, so label activity joins the same session as the searches around it.

    Before 2.5.0, `rename`, `delete`, `bulkAdd` and `bulkRemove` sent theirs under a plain `auditEvents` key the
    server does not read as an audit record — those four were effectively not audited — and none of the six was
    enriched. If your analytics cover a period before that version, expect label events to be missing or
    session-less.
  </Accordion>

  <Accordion title="Errors surface at the call site">
    A failing label call rejects, and the library logs it on the way through. Handle rejections at the call site as
    with any other call — nothing is swallowed.

    (Before 2.5.0 the `try`/`catch` in those functions wrapped the body construction rather than the `await`, so
    the logging never happened. The rejection always reached the caller.)
  </Accordion>

  <Accordion title="Ignoring the locale in labels.get">
    Labels can be configured per language, and the third argument selects which set to complete over. Omitting it on
    a multilingual deployment gives suggestions from the wrong language.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="User settings" href="/atomic/users/user-settings">
    Where per-user preferences and baskets live.
  </Card>

  <Card title="Audit" href="/atomic/integration/audit">
    What the audit record carries, and what it is for.
  </Card>

  <Card title="Filtering results" href="/atomic/search/filters">
    Searching by label once documents are tagged.
  </Card>
</Cards>
