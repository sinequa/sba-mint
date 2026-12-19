# Similar documents (/atomic/documents/similar-documents)



Given a document, the engine can find others like it. Unlike a search, there is no query text: the source
document *is* the query.

```ts title="one call" partial
const similar = await client.api.query.similarDocuments(record.id, "<your-query>");
```

It returns `Article[]` — the same shape as `result.records`, so an existing hit-list component renders them
without changes.

## With cancellation [#with-cancellation]

This call belongs in a panel that follows the user's selection, which means a request is often obsolete before
it answers. It is one of the few calls that takes an `AbortSignal` directly.

<CodeSample id="similar-panel" title="A panel that follows the selected document">
  <Lang value="js">
    ```ts title="src/similar.ts"
    import { createAtomicClient } from "@sinequa/atomic";
    import type { Article } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    await client.initializeConfig();
    await client.auth.login();

    let inFlight: AbortController | undefined;

    export async function showSimilar(recordId: string): Promise<Article[]> {
      // The user can select another document before this one answers.
      inFlight?.abort();
      inFlight = new AbortController();

      try {
        return await client.api.query.similarDocuments(recordId, "<your-query>", inFlight.signal);
      } catch (error) {
        // An aborted request is not a failure to report.
        if (error instanceof DOMException && error.name === "AbortError") return [];
        throw error;
      }
    }
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/similar.component.ts"
    import { ChangeDetectionStrategy, Component, inject, input, resource } from "@angular/core";
    import { SINEQUA } from "./sinequa";

    @Component({
      selector: "app-similar",
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `
        @if (similar.isLoading()) {
          <p>Looking for similar documents…</p>
        } @else if (similar.value()?.length) {
          <ul>
            @for (record of similar.value() ?? []; track record.id) {
              <li>{{ record.title }}</li>
            }
          </ul>
        } @else {
          <p>No similar documents.</p>
        }
      `,
    })
    export class SimilarComponent {
      private readonly client = inject(SINEQUA);

      readonly recordId = input.required<string>();

      readonly similar = resource({
        params: () => ({ id: this.recordId() }),
        // `resource` aborts the previous load when the selection changes, and this
        // call takes the signal directly.
        loader: ({ params, abortSignal }) =>
          this.client.api.query.similarDocuments(params.id, "<your-query>", abortSignal),
      });
    }
    ```
  </Lang>

  <Lang value="react">
    ```tsx title="src/Similar.tsx"
    import type { Article } from "@sinequa/atomic";
    import { useEffect, useState } from "react";
    import { ready, sinequa } from "./sinequa";

    export function Similar({ recordId }: { recordId: string }) {
      const [similar, setSimilar] = useState<Article[]>();

      useEffect(() => {
        // The user can select another document before this one answers.
        const controller = new AbortController();
        setSimilar(undefined);

        ready
          .then(() => sinequa.api.query.similarDocuments(recordId, "<your-query>", controller.signal))
          .then(setSimilar)
          .catch((error: unknown) => {
            // An aborted request is not a failure to report.
            if (error instanceof DOMException && error.name === "AbortError") return;
            throw error;
          });

        return () => controller.abort();
      }, [recordId]);

      if (!similar) return <p>Looking for similar documents…</p>;
      if (similar.length === 0) return <p>No similar documents.</p>;

      return (
        <ul>
          {similar.map((record) => (
            <li key={record.id}>{record.title}</li>
          ))}
        </ul>
      );
    }
    ```
  </Lang>
</CodeSample>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Passing a query object instead of a query name">
    The second argument is the **name** of the query web service — `"<your-query>"` — not a `Query`. There is no query
    text here; similarity is computed from the source document.
  </Accordion>

  <Accordion title="Not cancelling, in a panel that follows a selection">
    Click through five results quickly and five requests are in flight. They can answer in any order, so the panel
    ends up showing documents similar to the third one while the fourth is selected.

    All three examples abort the previous request. The signal is supported natively by this call, which is not true
    of every `fetch*`.
  </Accordion>

  <Accordion title="Reporting an abort as an error">
    Aborting rejects with an `AbortError`. A generic `catch` that shows a message will flash an error every time the
    user changes selection.

    Filter it out, as above.
  </Accordion>

  <Accordion title="Expecting relevance scores to compare across documents">
    The results are ranked relative to the source document. Two panels, for two different sources, produce scores
    that are not comparable with each other — so do not merge or sort them together.
  </Accordion>

  <Accordion title="Assuming there is always something similar">
    An empty array is a normal answer, common for short documents and for corpora where the feature is not tuned.
    Render an empty state rather than a spinner that never resolves.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Preview" href="/atomic/documents/preview">
    Showing the document a panel is anchored to.
  </Card>

  <Card title="Sponsored links" href="/atomic/documents/sponsored-links">
    The other kind of result that sits beside the ranked list.
  </Card>

  <Card title="Result anatomy" href="/atomic/core/result">
    The `Article` shape these come back in.
  </Card>
</Cards>
