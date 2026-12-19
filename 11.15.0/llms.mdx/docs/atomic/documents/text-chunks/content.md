# Text chunks (/atomic/documents/text-chunks)



A search gives you documents and passages; a text chunk gives you the **actual text** at a given position, plus
as many surrounding sentences as you ask for. It is what you send to a language model, and what you show when a
snippet needs context.

```ts title="one call" partial
const { chunks } = await client.api.preview.textChunks(
  record.id,
  [{ offset: 1200, length: 300 }], // where
  ["contract", "renewal"],          // terms to highlight
  query,
  1, // sentences before
  1, // sentences after
);
```

## The parameters, in order [#the-parameters-in-order]

The signature is positional and long, so it is worth naming each part:

<TypeTable
  type="{
  id: { type: &#x22;string&#x22;, description: &#x22;The document's id, as `record.id`.&#x22; },
  textChunks: {
    type: &#x22;TextLocation[]&#x22;,
    description:
      &#x22;Where to cut: an array of { offset, length }. Both are optional, and several locations can be requested in one call.&#x22;,
  },
  highlights: {
    type: &#x22;string[]&#x22;,
    description: &#x22;Terms to mark inside the returned text. Usually the query's terms, or an entity's values.&#x22;,
  },
  query: {
    type: &#x22;Query&#x22;,
    description: &#x22;The query the document came from — what lets the server resolve the same highlighting.&#x22;,
  },
  leftSentencesCount: {
    type: &#x22;number&#x22;,
    description: &#x22;Sentences of context to include before each chunk. 0 for the chunk alone.&#x22;,
  },
  rightSentencesCount: { type: &#x22;number&#x22;, description: &#x22;The same, after.&#x22; },
}"
/>

Each returned `TextChunk` carries its `offset`, `length`, the `text` itself, and a `sql` field that is
informational — the statement the server used.

## Widening a passage into context [#widening-a-passage-into-context]

The natural pairing: a search returns passages with locations, and chunks turn one of them into readable text.

<CodeSample id="chunks-from-passage" title="From a passage to a quotable paragraph">
  <Lang value="js">
    ```ts title="src/context.ts"
    import { createAtomicClient } from "@sinequa/atomic";
    import type { Query, TextChunk } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    await client.initializeConfig();
    await client.auth.login();

    const query: Query = { name: "<your-query>", text: "contract renewal terms", pageSize: 5 };
    const result = await client.api.query.search(query);

    const passage = result.topPassages?.passages?.[0];

    if (passage) {
      // A passage's `location` is a [start, end] pair of offsets into the document.
      const [start, end] = passage.location;

      const { chunks } = await client.api.preview.textChunks(
        passage.recordId,
        [{ offset: start, length: end - start }],
        // Highlight the terms the user actually searched for.
        (query.text ?? "").split(/\s+/).filter(Boolean),
        query,
        1,
        1,
      );

      for (const chunk of chunks) {
        console.log(quote(chunk));
      }
    }

    function quote(chunk: TextChunk) {
      return `…${chunk.text.trim()}… (offset ${chunk.offset})`;
    }
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/chunk.service.ts"
    import { Injectable, inject } from "@angular/core";
    import type { Query, TextChunk, TopPassage } from "@sinequa/atomic";
    import { SINEQUA } from "./sinequa";

    @Injectable({ providedIn: "root" })
    export class ChunkService {
      private readonly client = inject(SINEQUA);

      /**
       * Turns a passage into readable text with a sentence of context on each side.
       * A passage's `location` is a [start, end] pair of document offsets.
       */
      async contextFor(passage: TopPassage, query: Query, sentences = 1): Promise<TextChunk[]> {
        const [start, end] = passage.location;

        const { chunks } = await this.client.api.preview.textChunks(
          passage.recordId,
          [{ offset: start, length: end - start }],
          (query.text ?? "").split(/\s+/).filter(Boolean),
          query,
          sentences,
          sentences,
        );

        return chunks;
      }
    }
    ```
  </Lang>

  <Lang value="react">
    ```ts title="src/useChunkContext.ts"
    import type { Query, TextChunk, TopPassage } from "@sinequa/atomic";
    import { useCallback } from "react";
    import { ready, sinequa } from "./sinequa";

    export function useChunkContext() {
      /**
       * Turns a passage into readable text with a sentence of context on each side.
       * A passage's `location` is a [start, end] pair of document offsets.
       */
      return useCallback(
        async (passage: TopPassage, query: Query, sentences = 1): Promise<TextChunk[]> => {
          const [start, end] = passage.location;

          await ready;
          const { chunks } = await sinequa.api.preview.textChunks(
            passage.recordId,
            [{ offset: start, length: end - start }],
            (query.text ?? "").split(/\s+/).filter(Boolean),
            query,
            sentences,
            sentences,
          );

          return chunks;
        },
        [],
      );
    }
    ```
  </Lang>
</CodeSample>

## Assembling context for a model [#assembling-context-for-a-model]

For retrieval-augmented generation the pattern is: search, take the best passages, widen each into a chunk, and
concatenate with attribution. Requesting several locations in one call keeps it to one round trip per document.

```ts title="several locations at once" partial
const locations = passages
  .filter((passage) => passage.recordId === record.id)
  .map(({ location: [start, end] }) => ({ offset: start, length: end - start }));

const { chunks } = await client.api.preview.textChunks(
  record.id,
  locations,
  terms,
  query,
  2,
  2,
);
```

Keep the `offset` with the text: it is what lets you cite a position, and what lets a preview scroll to it.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Sending a passage's location as { offset, length } unchanged">
    `passage.location` is `[start, end]` — two positions. `TextLocation` wants `{ offset, length }`. Passing `end`
    as a length asks for a chunk that runs far past the passage, and on a long document that is a lot of text.

    `length: end - start`, as above.
  </Accordion>

  <Accordion title="Requesting one chunk per passage in a loop">
    `textChunks` takes an **array** of locations. A document with five relevant passages is one call with five
    locations, not five calls — which matters when you are assembling context for a model under a latency budget.
  </Accordion>

  <Accordion title="Asking for a lot of surrounding sentences">
    `leftSentencesCount` and `rightSentencesCount` widen every chunk, and the cost is paid on the server and on the
    wire. Two on each side is usually enough for a human to judge relevance; more is rarely more useful, and for a
    model it eats the context window.
  </Accordion>

  <Accordion title="Expecting chunks in the order you asked for them">
    Nothing documents that guarantee. Each chunk carries its `offset`, so match on that rather than on array
    position — and sort by it when you concatenate.
  </Accordion>

  <Accordion title="Treating the sql field as something to use">
    It is the statement the server ran, exposed for debugging. It is not a query you can send back, and it should
    not reach a user interface.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Preview" href="/atomic/documents/preview">
    Showing the document the chunks came from, with highlights.
  </Card>

  <Card title="Language features" href="/atomic/search/nlp-features">
    Where passages and their locations come from.
  </Card>

  <Card title="Similar documents" href="/atomic/documents/similar-documents">
    Finding more documents like this one.
  </Card>
</Cards>
