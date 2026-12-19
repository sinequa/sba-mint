# Result anatomy (/atomic/core/result)



A search response carries the documents **and** the facet counts in one object. There is no second request for
aggregations, and no assembling to do on your side.

## A failed request throws [#a-failed-request-throws]

`fetchQuery`, `fetchBulkQuery` and `client.api.query.search` **throw** on any non-2xx answer — `UnauthorizedError`
(401), `ServerError` (500) or a plain `ApiError`. So a result you hold is a result the server answered: an empty
one is a corpus that legitimately matched nothing, never a swallowed failure.

```ts title="telling a failure from an empty result" partial
try {
  const result = await client.api.query.search(query);

  if (result.rowCount === 0) {
    // The corpus legitimately matched nothing.
    showEmptyState();
  }
} catch (err) {
  // The request failed: a 500 on a malformed filter, a lost session, a timeout...
  showError(err instanceof Error ? err.message : String(err));
}
```

`Result.$error&#x60; is declared on the type, but **`@sinequa/atomic` never sets it**: it is a field of the
`QueryService` of `@sinequa/atomic-angular`, which catches the error and returns `{ $error }` instead of
rethrowing. Reading `result.$error` after a `@sinequa/atomic` call is always `undefined` — and a failure
never reaches that line, since the call has already thrown. See [Errors](/atomic/core/errors).

## The response [#the-response]

### Documents and counts [#documents-and-counts]

<TypeTable
  type="{
  records: {
    type: &#x22;Article[]&#x22;,
    description: &#x22;The documents of this page. See below for what an Article declares.&#x22;,
  },
  rowCount: {
    type: &#x22;number&#x22;,
    description: &#x22;Documents matching the query — the number to display, and the basis of pagination.&#x22;,
  },
  totalRowCount: { type: &#x22;number&#x22;, description: &#x22;Engine-level total, before some post-processing.&#x22; },
  cursorRowCount: { type: &#x22;number&#x22;, description: &#x22;Rows the engine walked. A performance signal, not a count to show.&#x22; },
  page: { type: &#x22;number&#x22;, description: &#x22;The page returned, one-based.&#x22; },
  pageSize: { type: &#x22;number&#x22;, description: &#x22;Documents per page, as applied.&#x22; },
  &#x22;nextPage · previousPage&#x22;: {
    type: &#x22;number | undefined&#x22;,
    description:
      &#x22;Added by this library, computed from the response. Undefined at the ends — and undefined, never NaN, when the response carries no pagination at all. They come from ResultPages, which fetchQuery intersects into its return type.&#x22;,
  },
}"
/>

### Facets, tabs and sorting [#facets-tabs-and-sorting]

<TypeTable
  type="{
  aggregations: {
    type: &#x22;(Aggregation | TreeAggregation)[]&#x22;,
    description: &#x22;The facet counts, computed over the whole result set. Match them by `column` or `name`.&#x22;,
  },
  tabs: {
    type: &#x22;Tab[]&#x22;,
    description: &#x22;Each tab with its own count, from the query web service's tabSearch configuration.&#x22;,
  },
  tab: { type: &#x22;string&#x22;, description: &#x22;The tab actually applied.&#x22; },
  sort: { type: &#x22;string&#x22;, description: &#x22;The sorting choice applied.&#x22; },
  hasRelevance: {
    type: &#x22;boolean&#x22;,
    description:
      &#x22;Whether the query had text to rank by. This is what decides which sorting choice is the default — a corpus listing has no relevance to sort on.&#x22;,
  },
}"
/>

### Language features [#language-features]

Present only when the query web service is configured for them, which is why most are optional.

<TypeTable
  type="{
  answers: {
    type: &#x22;{ answers: Answer[] } | null&#x22;,
    description: &#x22;Short extracted spans that answer the question, each with a score and a source document.&#x22;,
  },
  topPassages: {
    type: &#x22;{ passages?: TopPassage[] } | null&#x22;,
    description: &#x22;Relevant passages found across the corpus rather than per document. Neural search.&#x22;,
  },
  didYouMean: {
    type: &#x22;DidYouMean&#x22;,
    description: &#x22;The spelling correction: what was typed, what it became, and which of the two was run.&#x22;,
  },
  queryAnalysis: {
    type: &#x22;QueryAnalysis&#x22;,
    description: &#x22;How the engine understood the query — lemmas, entities, synonyms, reformulations.&#x22;,
  },
  queryIntents: {
    type: &#x22;QueryIntent[] | undefined&#x22;,
    description:
      &#x22;Optional, and the key is absent unless the query carries a query-intent configuration. Guard before iterating.&#x22;,
  },
  attributes: {
    type: &#x22;Attributes&#x22;,
    description: &#x22;Engine metadata: queryid (needed for strict refine), searchid, processing time.&#x22;,
  },
}"
/>

## `Article` — one document [#article--one-document]

`Article` declares the columns every Sinequa index has:

| Group       | Fields                                                                                                                                                                        |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Identity    | `id`, `rank`, `databasealias`, `containerid`                                                                                                                                  |
| Display     | `title`, `displayTitle` (with highlight markup), `filename`, `fileext`, `docformat`, `doctype`, `size`, `modified`, `treepath`, `authors`, `collection`, `connector`, `flags` |
| Links       | `url1`, `url2`, `originalUrl`, `pdfUrl`, `thumbnailUrl`                                                                                                                       |
| Relevance   | `globalrelevance`, `documentweight`, `relevantExtracts` (HTML), `extracts`, `matchlocations`, `matchingpartnames`, `termspresence`                                            |
| Neural      | `matchingpassages`, `$hasPassages`                                                                                                                                            |
| Security    | `accesslists`                                                                                                                                                                 |
| Duplicates  | `nearhash`, `exacthash`, `groupcount`, `$isDuplicate`, `$duplicateCount`                                                                                                      |
| Client-side | `$selected`, `$page`                                                                                                                                                          |

**Everything else your index holds is not on the type.** Custom metadata — `sourcestr1`, a mapped
`department` — exists on the object but is not declared, and its value may be a string, a comma-separated
string, an array, or an array of `{ display, value }` objects depending on the column.

`getMetadata` normalises all of those to `string[]`:

<CodeSample id="result-render" title="Rendering a hit list, custom metadata included">
  <Lang value="js">
    ```ts title="src/render.ts"
    import { createAtomicClient, getMetadata, getMetadataWithValues } from "@sinequa/atomic";
    import type { Article, Result } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    await client.initializeConfig();
    await client.auth.login();

    const result: Result = await client.api.query.search({
      name: "<your-query>",
      text: "quarterly report",
      pageSize: 10,
    });

    // A failed request throws above: from here on, `result` is a real answer.
    for (const record of result.records) {
      console.log(describe(record));
    }

    function describe(record: Article) {
      // Declared columns: read them directly.
      const parts = [record.title, record.docformat, `${record.size} bytes`];

      // Custom columns: always a string[], whatever shape the server sent.
      const departments = getMetadata(record, "department");
      if (departments.length) parts.push(departments.join(" / "));

      // When you need the value behind the label — to filter on it, typically.
      for (const { display, value } of getMetadataWithValues(record, "department")) {
        console.log(`  facet on ${value}, shown as ${display}`);
      }

      // The highlighted snippet is HTML: render it as such, or strip it.
      if (record.relevantExtracts) parts.push(record.relevantExtracts);

      return parts.join(" — ");
    }
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/hit.component.ts"
    import { ChangeDetectionStrategy, Component, computed, input } from "@angular/core";
    import { getMetadata } from "@sinequa/atomic";
    import type { Article } from "@sinequa/atomic";

    @Component({
      selector: "app-hit",
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `
        <article>
          <!-- displayTitle carries highlight markup; title is plain text. -->
          <h3 [innerHTML]="record().displayTitle ?? record().title"></h3>

          <p>
            {{ record().docformat }} · {{ record().modified | date }}
            @if (departments().length) {
              · {{ departments().join(' / ') }}
            }
          </p>

          @if (record().relevantExtracts) {
            <p class="extract" [innerHTML]="record().relevantExtracts"></p>
          }
        </article>
      `,
    })
    export class HitComponent {
      readonly record = input.required<Article>();

      /** Custom columns are not on Article, and their shape varies. */
      readonly departments = computed(() => getMetadata(this.record(), "department"));
    }
    ```
  </Lang>

  <Lang value="react">
    ```tsx title="src/Hit.tsx"
    import { getMetadata } from "@sinequa/atomic";
    import type { Article } from "@sinequa/atomic";

    export function Hit({ record }: { record: Article }) {
      // Custom columns are not on Article, and their shape varies.
      const departments = getMetadata(record, "department");

      return (
        <article>
          {/* displayTitle carries highlight markup; title is plain text. */}
          <h3 dangerouslySetInnerHTML={{ __html: record.displayTitle ?? record.title }} />

          <p>
            {record.docformat} · {new Date(record.modified).toLocaleDateString()}
            {departments.length > 0 && ` · ${departments.join(" / ")}`}
          </p>

          {record.relevantExtracts && (
            <p className="extract" dangerouslySetInnerHTML={{ __html: record.relevantExtracts }} />
          )}
        </article>
      );
    }
    ```
  </Lang>
</CodeSample>

## `AggregateResult` — a different response [#aggregateresult--a-different-response]

A query sent with `action: "aggregate"` answers with four keys and nothing else:

```ts title="the whole type" partial
type AggregateResult = {
  id: string;
  queryName: string;
  aggregations: (Aggregation | TreeAggregation)[];
  attributes: Attributes;
};
```

No `records`, no `rowCount`, no `page`, no `tab`. Casting one to `Result` makes twelve absent fields look
present, and arithmetic on them yields `NaN` — where every comparison is false, so a response with *no*
pagination reads exactly like one on its *last* page.

## The `$` convention [#the--convention]

A `$`-prefixed field is added by the client, never sent by the server:

| Field                             | On                           | Meaning                                                                                                                        |
| --------------------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `$error`                          | `Result`                     | Declared by the type, never set by `@sinequa/atomic` (failures throw). Set by the `QueryService` of `@sinequa/atomic-angular`. |
| `$selected`                       | `Article`, `AggregationItem` | Your selection state, for you to maintain.                                                                                     |
| `$page`                           | `Article`                    | Which page this document came from, when accumulating pages.                                                                   |
| `$hasMore`                        | `Aggregation`                | More items are available than were returned.                                                                                   |
| `$path`, `$level`, `$opened`      | `TreeAggregationNode`        | Computed when a tree is expanded.                                                                                              |
| `$isDuplicate`, `$duplicateCount` | `Article`                    | Duplicate grouping.                                                                                                            |
| `$hasPassages`                    | `Article`                    | Whether neural passages were attached.                                                                                         |

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="queryIntents is optional, and code assumed it was not">
    The server omits the key entirely unless the query carries a query-intent configuration. Iterating without a
    guard reads `undefined` while the type used to promise an array.

    ```ts title="guard it" partial
    for (const intent of result.queryIntents ?? []) {
      // …
    }
    ```
  </Accordion>

  <Accordion title="records carry two fields Article does not declare">
    `fetchQuery` adds `value` (a copy of the title) and `type: "default"` to every record before returning it.
    Neither is on the `Article` type, and neither comes from the server.

    They exist for consumers that treat records and facet items uniformly. Do not rely on them: read `title`.
  </Accordion>

  <Accordion title="An extract is HTML, not text">
    `relevantExtracts`, `displayTitle` and a passage's `highlightedText` contain markup — `<b>` around the matched
    terms. Rendering them as text shows the tags; rendering them as HTML is what they are for, so sanitise if your
    framework does not.

    `extracts` is the structured form of the same thing, with locations and scores, when you need to place the
    highlights yourself.
  </Accordion>

  <Accordion title="Matching an aggregation by name when you meant column">
    `aggregations` entries have both. `name` is the aggregation's configured name; `column` is the index column it
    counts. A facet UI usually wants `column`, because that is what a filter needs:

    ```ts title="find, then filter" partial
    const formats = result.aggregations.find((a) => a.column === "docformat");
    const applied = filter.eq(formats.column, item.value);
    ```
  </Accordion>

  <Accordion title="Two users get different counts for the same query">
    That is correct behaviour. Security is applied in the index, per document, so results are already filtered by
    what the user may see. A document missing from your colleague's results is not a bug to chase client-side.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Aggregations" href="/atomic/search/aggregations">
    Working with the facet counts that came back.
  </Card>

  <Card title="Language features" href="/atomic/search/nlp-features">
    Answers, passages, spelling correction and query intents.
  </Card>

  <Card title="Errors" href="/atomic/core/errors">
    The exceptions a failed request throws, and why `$error` stays unset.
  </Card>
</Cards>
