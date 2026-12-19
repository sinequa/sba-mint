import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Result anatomy`,description:`What a search returns — the documents, the facet counts, and how a failed request differs from an empty result.`,icon:`FileOutput`},i=`

A search response carries the documents **and** the facet counts in one object. There is no second request for
aggregations, and no assembling to do on your side.

## A failed request throws [#a-failed-request-throws]

\`fetchQuery\`, \`fetchBulkQuery\` and \`client.api.query.search\` **throw** on any non-2xx answer — \`UnauthorizedError\`
(401), \`ServerError\` (500) or a plain \`ApiError\`. So a result you hold is a result the server answered: an empty
one is a corpus that legitimately matched nothing, never a swallowed failure.

\`\`\`ts title="telling a failure from an empty result" partial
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
\`\`\`

\`Result.$error&#x60; is declared on the type, but **\`@sinequa/atomic\` never sets it**: it is a field of the
\`QueryService\` of \`@sinequa/atomic-angular\`, which catches the error and returns \`{ $error }\` instead of
rethrowing. Reading \`result.$error\` after a \`@sinequa/atomic\` call is always \`undefined\` — and a failure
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
    description: &#x22;The facet counts, computed over the whole result set. Match them by \`column\` or \`name\`.&#x22;,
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

## \`Article\` — one document [#article--one-document]

\`Article\` declares the columns every Sinequa index has:

| Group       | Fields                                                                                                                                                                        |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Identity    | \`id\`, \`rank\`, \`databasealias\`, \`containerid\`                                                                                                                                  |
| Display     | \`title\`, \`displayTitle\` (with highlight markup), \`filename\`, \`fileext\`, \`docformat\`, \`doctype\`, \`size\`, \`modified\`, \`treepath\`, \`authors\`, \`collection\`, \`connector\`, \`flags\` |
| Links       | \`url1\`, \`url2\`, \`originalUrl\`, \`pdfUrl\`, \`thumbnailUrl\`                                                                                                                       |
| Relevance   | \`globalrelevance\`, \`documentweight\`, \`relevantExtracts\` (HTML), \`extracts\`, \`matchlocations\`, \`matchingpartnames\`, \`termspresence\`                                            |
| Neural      | \`matchingpassages\`, \`$hasPassages\`                                                                                                                                            |
| Security    | \`accesslists\`                                                                                                                                                                 |
| Duplicates  | \`nearhash\`, \`exacthash\`, \`groupcount\`, \`$isDuplicate\`, \`$duplicateCount\`                                                                                                      |
| Client-side | \`$selected\`, \`$page\`                                                                                                                                                          |

**Everything else your index holds is not on the type.** Custom metadata — \`sourcestr1\`, a mapped
\`department\` — exists on the object but is not declared, and its value may be a string, a comma-separated
string, an array, or an array of \`{ display, value }\` objects depending on the column.

\`getMetadata\` normalises all of those to \`string[]\`:

<CodeSample id="result-render" title="Rendering a hit list, custom metadata included">
  <Lang value="js">
    \`\`\`ts title="src/render.ts"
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

    // A failed request throws above: from here on, \`result\` is a real answer.
    for (const record of result.records) {
      console.log(describe(record));
    }

    function describe(record: Article) {
      // Declared columns: read them directly.
      const parts = [record.title, record.docformat, \`\${record.size} bytes\`];

      // Custom columns: always a string[], whatever shape the server sent.
      const departments = getMetadata(record, "department");
      if (departments.length) parts.push(departments.join(" / "));

      // When you need the value behind the label — to filter on it, typically.
      for (const { display, value } of getMetadataWithValues(record, "department")) {
        console.log(\`  facet on \${value}, shown as \${display}\`);
      }

      // The highlighted snippet is HTML: render it as such, or strip it.
      if (record.relevantExtracts) parts.push(record.relevantExtracts);

      return parts.join(" — ");
    }
    \`\`\`
  </Lang>

  <Lang value="angular">
    \`\`\`ts title="src/app/hit.component.ts"
    import { ChangeDetectionStrategy, Component, computed, input } from "@angular/core";
    import { getMetadata } from "@sinequa/atomic";
    import type { Article } from "@sinequa/atomic";

    @Component({
      selector: "app-hit",
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: \`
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
      \`,
    })
    export class HitComponent {
      readonly record = input.required<Article>();

      /** Custom columns are not on Article, and their shape varies. */
      readonly departments = computed(() => getMetadata(this.record(), "department"));
    }
    \`\`\`
  </Lang>

  <Lang value="react">
    \`\`\`tsx title="src/Hit.tsx"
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
            {departments.length > 0 && \` · \${departments.join(" / ")}\`}
          </p>

          {record.relevantExtracts && (
            <p className="extract" dangerouslySetInnerHTML={{ __html: record.relevantExtracts }} />
          )}
        </article>
      );
    }
    \`\`\`
  </Lang>
</CodeSample>

## \`AggregateResult\` — a different response [#aggregateresult--a-different-response]

A query sent with \`action: "aggregate"\` answers with four keys and nothing else:

\`\`\`ts title="the whole type" partial
type AggregateResult = {
  id: string;
  queryName: string;
  aggregations: (Aggregation | TreeAggregation)[];
  attributes: Attributes;
};
\`\`\`

No \`records\`, no \`rowCount\`, no \`page\`, no \`tab\`. Casting one to \`Result\` makes twelve absent fields look
present, and arithmetic on them yields \`NaN\` — where every comparison is false, so a response with *no*
pagination reads exactly like one on its *last* page.

## The \`$\` convention [#the--convention]

A \`$\`-prefixed field is added by the client, never sent by the server:

| Field                             | On                           | Meaning                                                                                                                        |
| --------------------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| \`$error\`                          | \`Result\`                     | Declared by the type, never set by \`@sinequa/atomic\` (failures throw). Set by the \`QueryService\` of \`@sinequa/atomic-angular\`. |
| \`$selected\`                       | \`Article\`, \`AggregationItem\` | Your selection state, for you to maintain.                                                                                     |
| \`$page\`                           | \`Article\`                    | Which page this document came from, when accumulating pages.                                                                   |
| \`$hasMore\`                        | \`Aggregation\`                | More items are available than were returned.                                                                                   |
| \`$path\`, \`$level\`, \`$opened\`      | \`TreeAggregationNode\`        | Computed when a tree is expanded.                                                                                              |
| \`$isDuplicate\`, \`$duplicateCount\` | \`Article\`                    | Duplicate grouping.                                                                                                            |
| \`$hasPassages\`                    | \`Article\`                    | Whether neural passages were attached.                                                                                         |

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="queryIntents is optional, and code assumed it was not">
    The server omits the key entirely unless the query carries a query-intent configuration. Iterating without a
    guard reads \`undefined\` while the type used to promise an array.

    \`\`\`ts title="guard it" partial
    for (const intent of result.queryIntents ?? []) {
      // …
    }
    \`\`\`
  </Accordion>

  <Accordion title="records carry two fields Article does not declare">
    \`fetchQuery\` adds \`value\` (a copy of the title) and \`type: "default"\` to every record before returning it.
    Neither is on the \`Article\` type, and neither comes from the server.

    They exist for consumers that treat records and facet items uniformly. Do not rely on them: read \`title\`.
  </Accordion>

  <Accordion title="An extract is HTML, not text">
    \`relevantExtracts\`, \`displayTitle\` and a passage's \`highlightedText\` contain markup — \`<b>\` around the matched
    terms. Rendering them as text shows the tags; rendering them as HTML is what they are for, so sanitise if your
    framework does not.

    \`extracts\` is the structured form of the same thing, with locations and scores, when you need to place the
    highlights yourself.
  </Accordion>

  <Accordion title="Matching an aggregation by name when you meant column">
    \`aggregations\` entries have both. \`name\` is the aggregation's configured name; \`column\` is the index column it
    counts. A facet UI usually wants \`column\`, because that is what a filter needs:

    \`\`\`ts title="find, then filter" partial
    const formats = result.aggregations.find((a) => a.column === "docformat");
    const applied = filter.eq(formats.column, item.value);
    \`\`\`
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
    The exceptions a failed request throws, and why \`$error\` stays unset.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`A search response carries the documents **and** the facet counts in one object. There is no second request for
aggregations, and no assembling to do on your side.`},{heading:`a-failed-request-throws`,content:"`fetchQuery`, `fetchBulkQuery` and `client.api.query.search` **throw** on any non-2xx answer — `UnauthorizedError`\n(401), `ServerError` (500) or a plain `ApiError`. So a result you hold is a result the server answered: an empty\none is a corpus that legitimately matched nothing, never a swallowed failure."},{heading:`a-failed-request-throws`,content:"`Result.$error&#x60; is declared on the type, but **`@sinequa/atomic` never sets it**: it is a field of the\n`QueryService` of `@sinequa/atomic-angular`, which catches the error and returns `{ $error }` instead of\nrethrowing. Reading `result.$error` after a `@sinequa/atomic` call is always `undefined` — and a failure\nnever reaches that line, since the call has already thrown. See Errors."},{heading:`documents-and-counts`,content:`<TypeTable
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
/>`},{heading:`facets-tabs-and-sorting`,content:`<TypeTable
  type="{
  aggregations: {
    type: &#x22;(Aggregation | TreeAggregation)[]&#x22;,
    description: &#x22;The facet counts, computed over the whole result set. Match them by \`column\` or \`name\`.&#x22;,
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
/>`},{heading:`language-features`,content:`Present only when the query web service is configured for them, which is why most are optional.`},{heading:`language-features`,content:`<TypeTable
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
/>`},{heading:`article--one-document`,content:"`Article` declares the columns every Sinequa index has:"},{heading:`article--one-document`,content:`Group`},{heading:`article--one-document`,content:`Fields`},{heading:`article--one-document`,content:`Identity`},{heading:`article--one-document`,content:"`id`, `rank`, `databasealias`, `containerid`"},{heading:`article--one-document`,content:`Display`},{heading:`article--one-document`,content:"`title`, `displayTitle` (with highlight markup), `filename`, `fileext`, `docformat`, `doctype`, `size`, `modified`, `treepath`, `authors`, `collection`, `connector`, `flags`"},{heading:`article--one-document`,content:`Links`},{heading:`article--one-document`,content:"`url1`, `url2`, `originalUrl`, `pdfUrl`, `thumbnailUrl`"},{heading:`article--one-document`,content:`Relevance`},{heading:`article--one-document`,content:"`globalrelevance`, `documentweight`, `relevantExtracts` (HTML), `extracts`, `matchlocations`, `matchingpartnames`, `termspresence`"},{heading:`article--one-document`,content:`Neural`},{heading:`article--one-document`,content:"`matchingpassages`, `$hasPassages`"},{heading:`article--one-document`,content:`Security`},{heading:`article--one-document`,content:"`accesslists`"},{heading:`article--one-document`,content:`Duplicates`},{heading:`article--one-document`,content:"`nearhash`, `exacthash`, `groupcount`, `$isDuplicate`, `$duplicateCount`"},{heading:`article--one-document`,content:`Client-side`},{heading:`article--one-document`,content:"`$selected`, `$page`"},{heading:`article--one-document`,content:"**Everything else your index holds is not on the type.** Custom metadata — `sourcestr1`, a mapped\n`department` — exists on the object but is not declared, and its value may be a string, a comma-separated\nstring, an array, or an array of `{ display, value }` objects depending on the column."},{heading:`article--one-document`,content:"`getMetadata` normalises all of those to `string[]`:"},{heading:`aggregateresult--a-different-response`,content:'A query sent with `action: "aggregate"` answers with four keys and nothing else:'},{heading:`aggregateresult--a-different-response`,content:"No `records`, no `rowCount`, no `page`, no `tab`. Casting one to `Result` makes twelve absent fields look\npresent, and arithmetic on them yields `NaN` — where every comparison is false, so a response with *no*\npagination reads exactly like one on its *last* page."},{heading:`the--convention`,content:"A `$`-prefixed field is added by the client, never sent by the server:"},{heading:`the--convention`,content:`Field`},{heading:`the--convention`,content:`On`},{heading:`the--convention`,content:`Meaning`},{heading:`the--convention`,content:"`$error`"},{heading:`the--convention`,content:"`Result`"},{heading:`the--convention`,content:"Declared by the type, never set by `@sinequa/atomic` (failures throw). Set by the `QueryService` of `@sinequa/atomic-angular`."},{heading:`the--convention`,content:"`$selected`"},{heading:`the--convention`,content:"`Article`, `AggregationItem`"},{heading:`the--convention`,content:`Your selection state, for you to maintain.`},{heading:`the--convention`,content:"`$page`"},{heading:`the--convention`,content:"`Article`"},{heading:`the--convention`,content:`Which page this document came from, when accumulating pages.`},{heading:`the--convention`,content:"`$hasMore`"},{heading:`the--convention`,content:"`Aggregation`"},{heading:`the--convention`,content:`More items are available than were returned.`},{heading:`the--convention`,content:"`$path`, `$level`, `$opened`"},{heading:`the--convention`,content:"`TreeAggregationNode`"},{heading:`the--convention`,content:`Computed when a tree is expanded.`},{heading:`the--convention`,content:"`$isDuplicate`, `$duplicateCount`"},{heading:`the--convention`,content:"`Article`"},{heading:`the--convention`,content:`Duplicate grouping.`},{heading:`the--convention`,content:"`$hasPassages`"},{heading:`the--convention`,content:"`Article`"},{heading:`the--convention`,content:`Whether neural passages were attached.`},{heading:`pitfalls`,content:"The server omits the key entirely unless the query carries a query-intent configuration. Iterating without a\nguard reads `undefined` while the type used to promise an array."},{heading:`pitfalls`,content:'`fetchQuery` adds `value` (a copy of the title) and `type: "default"` to every record before returning it.\nNeither is on the `Article` type, and neither comes from the server.'},{heading:`pitfalls`,content:"They exist for consumers that treat records and facet items uniformly. Do not rely on them: read `title`."},{heading:`pitfalls`,content:"`relevantExtracts`, `displayTitle` and a passage's `highlightedText` contain markup — `<b>` around the matched\nterms. Rendering them as text shows the tags; rendering them as HTML is what they are for, so sanitise if your\nframework does not."},{heading:`pitfalls`,content:"`extracts` is the structured form of the same thing, with locations and scores, when you need to place the\nhighlights yourself."},{heading:`pitfalls`,content:"`aggregations` entries have both. `name` is the aggregation's configured name; `column` is the index column it\ncounts. A facet UI usually wants `column`, because that is what a filter needs:"},{heading:`pitfalls`,content:`That is correct behaviour. Security is applied in the index, per document, so results are already filtered by
what the user may see. A document missing from your colleague's results is not a bug to chase client-side.`},{heading:`whats-next`,content:`Working with the facet counts that came back.`},{heading:`whats-next`,content:`Answers, passages, spelling correction and query intents.`},{heading:`whats-next`,content:"The exceptions a failed request throws, and why `$error` stays unset."}],headings:[{id:`a-failed-request-throws`,content:`A failed request throws`},{id:`the-response`,content:`The response`},{id:`documents-and-counts`,content:`Documents and counts`},{id:`facets-tabs-and-sorting`,content:`Facets, tabs and sorting`},{id:`language-features`,content:`Language features`},{id:`article--one-document`,content:"`Article` — one document"},{id:`aggregateresult--a-different-response`,content:"`AggregateResult` — a different response"},{id:`the--convention`,content:"The `$` convention"},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#a-failed-request-throws`,title:(0,n.jsx)(n.Fragment,{children:`A failed request throws`})},{depth:2,url:`#the-response`,title:(0,n.jsx)(n.Fragment,{children:`The response`})},{depth:3,url:`#documents-and-counts`,title:(0,n.jsx)(n.Fragment,{children:`Documents and counts`})},{depth:3,url:`#facets-tabs-and-sorting`,title:(0,n.jsx)(n.Fragment,{children:`Facets, tabs and sorting`})},{depth:3,url:`#language-features`,title:(0,n.jsx)(n.Fragment,{children:`Language features`})},{depth:2,url:`#article--one-document`,title:(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(`code`,{children:`Article`}),` — one document`]})},{depth:2,url:`#aggregateresult--a-different-response`,title:(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(`code`,{children:`AggregateResult`}),` — a different response`]})},{depth:2,url:`#the--convention`,title:(0,n.jsxs)(n.Fragment,{children:[`The `,(0,n.jsx)(`code`,{children:`$`}),` convention`]})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`A search response carries the documents `,(0,n.jsx)(t.strong,{children:`and`}),` the facet counts in one object. There is no second request for
aggregations, and no assembling to do on your side.`]}),`
`,(0,n.jsx)(t.h2,{id:`a-failed-request-throws`,children:`A failed request throws`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`fetchQuery`}),`, `,(0,n.jsx)(t.code,{children:`fetchBulkQuery`}),` and `,(0,n.jsx)(t.code,{children:`client.api.query.search`}),` `,(0,n.jsx)(t.strong,{children:`throw`}),` on any non-2xx answer — `,(0,n.jsx)(t.code,{children:`UnauthorizedError`}),`
(401), `,(0,n.jsx)(t.code,{children:`ServerError`}),` (500) or a plain `,(0,n.jsx)(t.code,{children:`ApiError`}),`. So a result you hold is a result the server answered: an empty
one is a corpus that legitimately matched nothing, never a swallowed failure.`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`telling a failure from an empty result`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`try`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` result`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.api.query.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`search`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(query);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (result.rowCount `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`===`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` 0`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // The corpus legitimately matched nothing.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    showEmptyState`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`} `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`catch`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (err) {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // The request failed: a 500 on a malformed filter, a lost session, a timeout...`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  showError`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(err `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`instanceof`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Error`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` ?`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` err.message `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` String`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(err));`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Result.$error`}),` is declared on the type, but `,(0,n.jsxs)(t.strong,{children:[(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),` never sets it`]}),`: it is a field of the
`,(0,n.jsx)(t.code,{children:`QueryService`}),` of `,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular`}),`, which catches the error and returns `,(0,n.jsx)(t.code,{children:`{ $error }`}),` instead of
rethrowing. Reading `,(0,n.jsx)(t.code,{children:`result.$error`}),` after a `,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),` call is always `,(0,n.jsx)(t.code,{children:`undefined`}),` — and a failure
never reaches that line, since the call has already thrown. See `,(0,n.jsx)(t.a,{href:`/atomic/core/errors`,children:`Errors`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`the-response`,children:`The response`}),`
`,(0,n.jsx)(t.h3,{id:`documents-and-counts`,children:`Documents and counts`}),`
`,(0,n.jsx)(u,{type:{records:{type:`Article[]`,description:`The documents of this page. See below for what an Article declares.`},rowCount:{type:`number`,description:`Documents matching the query — the number to display, and the basis of pagination.`},totalRowCount:{type:`number`,description:`Engine-level total, before some post-processing.`},cursorRowCount:{type:`number`,description:`Rows the engine walked. A performance signal, not a count to show.`},page:{type:`number`,description:`The page returned, one-based.`},pageSize:{type:`number`,description:`Documents per page, as applied.`},"nextPage · previousPage":{type:`number | undefined`,description:`Added by this library, computed from the response. Undefined at the ends — and undefined, never NaN, when the response carries no pagination at all. They come from ResultPages, which fetchQuery intersects into its return type.`}}}),`
`,(0,n.jsx)(t.h3,{id:`facets-tabs-and-sorting`,children:`Facets, tabs and sorting`}),`
`,(0,n.jsx)(u,{type:{aggregations:{type:`(Aggregation | TreeAggregation)[]`,description:"The facet counts, computed over the whole result set. Match them by `column` or `name`."},tabs:{type:`Tab[]`,description:`Each tab with its own count, from the query web service's tabSearch configuration.`},tab:{type:`string`,description:`The tab actually applied.`},sort:{type:`string`,description:`The sorting choice applied.`},hasRelevance:{type:`boolean`,description:`Whether the query had text to rank by. This is what decides which sorting choice is the default — a corpus listing has no relevance to sort on.`}}}),`
`,(0,n.jsx)(t.h3,{id:`language-features`,children:`Language features`}),`
`,(0,n.jsx)(t.p,{children:`Present only when the query web service is configured for them, which is why most are optional.`}),`
`,(0,n.jsx)(u,{type:{answers:{type:`{ answers: Answer[] } | null`,description:`Short extracted spans that answer the question, each with a score and a source document.`},topPassages:{type:`{ passages?: TopPassage[] } | null`,description:`Relevant passages found across the corpus rather than per document. Neural search.`},didYouMean:{type:`DidYouMean`,description:`The spelling correction: what was typed, what it became, and which of the two was run.`},queryAnalysis:{type:`QueryAnalysis`,description:`How the engine understood the query — lemmas, entities, synonyms, reformulations.`},queryIntents:{type:`QueryIntent[] | undefined`,description:`Optional, and the key is absent unless the query carries a query-intent configuration. Guard before iterating.`},attributes:{type:`Attributes`,description:`Engine metadata: queryid (needed for strict refine), searchid, processing time.`}}}),`
`,(0,n.jsxs)(t.h2,{id:`article--one-document`,children:[(0,n.jsx)(t.code,{children:`Article`}),` — one document`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Article`}),` declares the columns every Sinequa index has:`]}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Group`}),(0,n.jsx)(t.th,{children:`Fields`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Identity`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`id`}),`, `,(0,n.jsx)(t.code,{children:`rank`}),`, `,(0,n.jsx)(t.code,{children:`databasealias`}),`, `,(0,n.jsx)(t.code,{children:`containerid`})]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Display`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`title`}),`, `,(0,n.jsx)(t.code,{children:`displayTitle`}),` (with highlight markup), `,(0,n.jsx)(t.code,{children:`filename`}),`, `,(0,n.jsx)(t.code,{children:`fileext`}),`, `,(0,n.jsx)(t.code,{children:`docformat`}),`, `,(0,n.jsx)(t.code,{children:`doctype`}),`, `,(0,n.jsx)(t.code,{children:`size`}),`, `,(0,n.jsx)(t.code,{children:`modified`}),`, `,(0,n.jsx)(t.code,{children:`treepath`}),`, `,(0,n.jsx)(t.code,{children:`authors`}),`, `,(0,n.jsx)(t.code,{children:`collection`}),`, `,(0,n.jsx)(t.code,{children:`connector`}),`, `,(0,n.jsx)(t.code,{children:`flags`})]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Links`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`url1`}),`, `,(0,n.jsx)(t.code,{children:`url2`}),`, `,(0,n.jsx)(t.code,{children:`originalUrl`}),`, `,(0,n.jsx)(t.code,{children:`pdfUrl`}),`, `,(0,n.jsx)(t.code,{children:`thumbnailUrl`})]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Relevance`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`globalrelevance`}),`, `,(0,n.jsx)(t.code,{children:`documentweight`}),`, `,(0,n.jsx)(t.code,{children:`relevantExtracts`}),` (HTML), `,(0,n.jsx)(t.code,{children:`extracts`}),`, `,(0,n.jsx)(t.code,{children:`matchlocations`}),`, `,(0,n.jsx)(t.code,{children:`matchingpartnames`}),`, `,(0,n.jsx)(t.code,{children:`termspresence`})]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Neural`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`matchingpassages`}),`, `,(0,n.jsx)(t.code,{children:`$hasPassages`})]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Security`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`accesslists`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Duplicates`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`nearhash`}),`, `,(0,n.jsx)(t.code,{children:`exacthash`}),`, `,(0,n.jsx)(t.code,{children:`groupcount`}),`, `,(0,n.jsx)(t.code,{children:`$isDuplicate`}),`, `,(0,n.jsx)(t.code,{children:`$duplicateCount`})]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Client-side`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`$selected`}),`, `,(0,n.jsx)(t.code,{children:`$page`})]})]})]})]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Everything else your index holds is not on the type.`}),` Custom metadata — `,(0,n.jsx)(t.code,{children:`sourcestr1`}),`, a mapped
`,(0,n.jsx)(t.code,{children:`department`}),` — exists on the object but is not declared, and its value may be a string, a comma-separated
string, an array, or an array of `,(0,n.jsx)(t.code,{children:`{ display, value }`}),` objects depending on the column.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`getMetadata`}),` normalises all of those to `,(0,n.jsx)(t.code,{children:`string[]`}),`:`]}),`
`,(0,n.jsxs)(s,{id:`result-render`,title:`Rendering a hit list, custom metadata included`,children:[(0,n.jsx)(c,{value:`js`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/render.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { createAtomicClient, getMetadata, getMetadataWithValues } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Article, Result } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` client`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` createAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  app: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"<your-app>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  backendUrl: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"https://<your-sinequa-server>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`initializeConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`login`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` result`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Result`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.api.query.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`search`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  name: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"<your-query>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  text: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"quarterly report"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  pageSize: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`10`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:"// A failed request throws above: from here on, `result` is a real answer."})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`for`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` record`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` of`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` result.records) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`describe`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(record));`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`function`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` describe`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`record`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // Declared columns: read them directly.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` parts`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [record.title, record.docformat, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`${"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`record`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`size`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"} bytes`"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`];`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // Custom columns: always a string[], whatever shape the server sent.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` departments`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` getMetadata`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(record, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"department"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (departments.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`length`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) parts.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`push`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(departments.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`join`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`" / "`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`));`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // When you need the value behind the label — to filter on it, typically.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  for`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`display`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`value`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`of`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` getMetadataWithValues`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(record, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"department"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`)) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`  facet on ${"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`value`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"}, shown as ${"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`display`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"}`"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // The highlighted snippet is HTML: render it as such, or strip it.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (record.relevantExtracts) parts.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`push`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(record.relevantExtracts);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` parts.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`join`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`" — "`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})}),(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/app/hit.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ChangeDetectionStrategy, Component, computed, input } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { getMetadata } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Article } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"app-hit"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  changeDetection: ChangeDetectionStrategy.OnPush,`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <article>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <!-- displayTitle carries highlight markup; title is plain text. -->`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <h3 [innerHTML]="record().displayTitle ?? record().title"></h3>`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        {{ record().docformat }} · {{ record().modified | date }}`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        @if (departments().length) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          · {{ departments().join(' / ') }}`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      @if (record().relevantExtracts) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <p class="extract" [innerHTML]="record().relevantExtracts"></p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </article>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` HitComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` record`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` input.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`required`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  /** Custom columns are not on Article, and their shape varies. */`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` departments`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` computed`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` getMetadata`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`record`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(), `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"department"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`));`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})}),(0,n.jsx)(c,{value:`react`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/Hit.tsx`,icon:`<svg viewBox="0 0 24 24"><path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { getMetadata } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Article } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` function`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Hit`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`record`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`record`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }) {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // Custom columns are not on Article, and their shape varies.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` departments`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` getMetadata`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(record, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"department"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      {`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`/* displayTitle carries highlight markup; title is plain text. */`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`h3`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` dangerouslySetInnerHTML`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{{ __html: record.displayTitle `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`??`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` record.title }} />`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`p`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        {record.docformat} · {`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`new`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Date`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(record.modified).`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`toLocaleDateString`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()}`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        {departments.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`length`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` >`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` 0`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` &&`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:" ` · ${"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`departments`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`join`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`" / "`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`)`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"}`"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      </`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`p`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      {record.relevantExtracts `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`&&`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`p`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` className`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"extract"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` dangerouslySetInnerHTML`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{{ __html: record.relevantExtracts }} />`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      )}`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    </`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  );`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})]}),`
`,(0,n.jsxs)(t.h2,{id:`aggregateresult--a-different-response`,children:[(0,n.jsx)(t.code,{children:`AggregateResult`}),` — a different response`]}),`
`,(0,n.jsxs)(t.p,{children:[`A query sent with `,(0,n.jsx)(t.code,{children:`action: "aggregate"`}),` answers with four keys and nothing else:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`the whole type`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` AggregateResult`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  id`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  queryName`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  aggregations`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Aggregation`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` TreeAggregation`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`)[];`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  attributes`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Attributes`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`};`})})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`No `,(0,n.jsx)(t.code,{children:`records`}),`, no `,(0,n.jsx)(t.code,{children:`rowCount`}),`, no `,(0,n.jsx)(t.code,{children:`page`}),`, no `,(0,n.jsx)(t.code,{children:`tab`}),`. Casting one to `,(0,n.jsx)(t.code,{children:`Result`}),` makes twelve absent fields look
present, and arithmetic on them yields `,(0,n.jsx)(t.code,{children:`NaN`}),` — where every comparison is false, so a response with `,(0,n.jsx)(t.em,{children:`no`}),`
pagination reads exactly like one on its `,(0,n.jsx)(t.em,{children:`last`}),` page.`]}),`
`,(0,n.jsxs)(t.h2,{id:`the--convention`,children:[`The `,(0,n.jsx)(t.code,{children:`$`}),` convention`]}),`
`,(0,n.jsxs)(t.p,{children:[`A `,(0,n.jsx)(t.code,{children:`$`}),`-prefixed field is added by the client, never sent by the server:`]}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Field`}),(0,n.jsx)(t.th,{children:`On`}),(0,n.jsx)(t.th,{children:`Meaning`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`$error`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`Result`})}),(0,n.jsxs)(t.td,{children:[`Declared by the type, never set by `,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),` (failures throw). Set by the `,(0,n.jsx)(t.code,{children:`QueryService`}),` of `,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular`}),`.`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`$selected`})}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`Article`}),`, `,(0,n.jsx)(t.code,{children:`AggregationItem`})]}),(0,n.jsx)(t.td,{children:`Your selection state, for you to maintain.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`$page`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`Article`})}),(0,n.jsx)(t.td,{children:`Which page this document came from, when accumulating pages.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`$hasMore`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`Aggregation`})}),(0,n.jsx)(t.td,{children:`More items are available than were returned.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`$path`}),`, `,(0,n.jsx)(t.code,{children:`$level`}),`, `,(0,n.jsx)(t.code,{children:`$opened`})]}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`TreeAggregationNode`})}),(0,n.jsx)(t.td,{children:`Computed when a tree is expanded.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`$isDuplicate`}),`, `,(0,n.jsx)(t.code,{children:`$duplicateCount`})]}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`Article`})}),(0,n.jsx)(t.td,{children:`Duplicate grouping.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`$hasPassages`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`Article`})}),(0,n.jsx)(t.td,{children:`Whether neural passages were attached.`})]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`queryIntents is optional, and code assumed it was not`,children:[(0,n.jsxs)(t.p,{children:[`The server omits the key entirely unless the query carries a query-intent configuration. Iterating without a
guard reads `,(0,n.jsx)(t.code,{children:`undefined`}),` while the type used to promise an array.`]}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`guard it`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`for`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` intent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` of`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` result.queryIntents `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`??`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` []) {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // …`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})]}),(0,n.jsxs)(r,{title:`records carry two fields Article does not declare`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`fetchQuery`}),` adds `,(0,n.jsx)(t.code,{children:`value`}),` (a copy of the title) and `,(0,n.jsx)(t.code,{children:`type: "default"`}),` to every record before returning it.
Neither is on the `,(0,n.jsx)(t.code,{children:`Article`}),` type, and neither comes from the server.`]}),(0,n.jsxs)(t.p,{children:[`They exist for consumers that treat records and facet items uniformly. Do not rely on them: read `,(0,n.jsx)(t.code,{children:`title`}),`.`]})]}),(0,n.jsxs)(r,{title:`An extract is HTML, not text`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`relevantExtracts`}),`, `,(0,n.jsx)(t.code,{children:`displayTitle`}),` and a passage's `,(0,n.jsx)(t.code,{children:`highlightedText`}),` contain markup — `,(0,n.jsx)(t.code,{children:`<b>`}),` around the matched
terms. Rendering them as text shows the tags; rendering them as HTML is what they are for, so sanitise if your
framework does not.`]}),(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`extracts`}),` is the structured form of the same thing, with locations and scores, when you need to place the
highlights yourself.`]})]}),(0,n.jsxs)(r,{title:`Matching an aggregation by name when you meant column`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`aggregations`}),` entries have both. `,(0,n.jsx)(t.code,{children:`name`}),` is the aggregation's configured name; `,(0,n.jsx)(t.code,{children:`column`}),` is the index column it
counts. A facet UI usually wants `,(0,n.jsx)(t.code,{children:`column`}),`, because that is what a filter needs:`]}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`find, then filter`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` formats`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` result.aggregations.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`find`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`((`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`a`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` a.column `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`===`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "docformat"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` applied`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` filter.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`eq`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(formats.column, item.value);`})]})]})})})]}),(0,n.jsx)(r,{title:`Two users get different counts for the same query`,children:(0,n.jsx)(t.p,{children:`That is correct behaviour. Security is applied in the index, per document, so results are already filtered by
what the user may see. A document missing from your colleague's results is not a bug to chase client-side.`})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`Aggregations`,href:`/atomic/search/aggregations`,children:(0,n.jsx)(t.p,{children:`Working with the facet counts that came back.`})}),(0,n.jsx)(a,{title:`Language features`,href:`/atomic/search/nlp-features`,children:(0,n.jsx)(t.p,{children:`Answers, passages, spelling correction and query intents.`})}),(0,n.jsx)(a,{title:`Errors`,href:`/atomic/core/errors`,children:(0,n.jsxs)(t.p,{children:[`The exceptions a failed request throws, and why `,(0,n.jsx)(t.code,{children:`$error`}),` stays unset.`]})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};