# Language features (/atomic/search/nlp-features)



A search response can carry more than documents: a short answer to the question, the passages that support it,
a spelling correction, and the engine's own reading of the query. All of it is **optional** — present only when
the query web service is configured for it, which is why every field here needs a guard.

## What can come back [#what-can-come-back]

<TypeTable
  type="{
  answers: {
    type: &#x22;{ answers: Answer[] } | null&#x22;,
    description:
      &#x22;Extracted spans that answer the question, each with a score and the document it came from. From the Answer Finder model.&#x22;,
  },
  topPassages: {
    type: &#x22;{ passages?: TopPassage[] } | null&#x22;,
    description:
      &#x22;The most relevant passages across the whole corpus, ranked by the neural model rather than per document.&#x22;,
  },
  didYouMean: {
    type: &#x22;DidYouMean&#x22;,
    description:
      &#x22;The spelling correction: what was typed, what it became, and — crucially — which of the two was actually run.&#x22;,
  },
  queryAnalysis: {
    type: &#x22;QueryAnalysis&#x22;,
    description: &#x22;How the engine understood the query: lemmas, entities, synonyms, reformulations, typos.&#x22;,
  },
  queryIntents: {
    type: &#x22;QueryIntent[] | undefined&#x22;,
    description:
      &#x22;Recognised intents, with structured data or actions attached. The key is absent entirely unless the query carries an intent configuration.&#x22;,
  },
}"
/>

## Answers and passages [#answers-and-passages]

An `Answer` is a short span with a `score`, the `recordId` it came from, and a `$article` the library attaches
when it can resolve the document. `matchingpassages` on a record are that document's relevant passages;
`topPassages` are the best across the corpus.

<CodeSample id="nlp-answers" title="Show an answer above the results, when there is one">
  <Lang value="js">
    ```ts title="src/answers.ts"
    import { createAtomicClient } from "@sinequa/atomic";
    import type { Answer, Result, TopPassage } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    await client.initializeConfig();
    await client.auth.login();

    const result = await client.api.query.search({
      name: "<your-query>",
      text: "how do I reset my password",
      pageSize: 10,
    });

    // A failed request throws at the call above (wrap it in try/catch): `result` is always an answer.
    render(result);

    function render(result: Result) {
      // Every one of these is optional — and `answers` can be explicitly null.
      const best = bestAnswer(result);

      if (best) {
        console.log(`Answer (${best.score.toFixed(2)}): ${best.text}`);
        // $article is attached by the library when the document is in the response.
        console.log(`from: ${best.$article?.title ?? best.recordId}`);
      }

      for (const passage of result.topPassages?.passages ?? []) {
        console.log(`passage (${passage.score.toFixed(2)}): ${excerpt(passage)}`);
      }

      console.log(`${result.rowCount} document(s)`);
    }

    function bestAnswer(result: Result): Answer | undefined {
      const answers = result.answers?.answers ?? [];
      // The server orders them, but do not rely on it for a single highlighted answer.
      return [...answers].sort((a, b) => b.score - a.score)[0];
    }

    function excerpt(passage: TopPassage) {
      // `location` is a [start, end] pair of offsets into the document's text.
      const [start, end] = passage.location;
      return `${passage.text} (offsets ${start}–${end})`;
    }
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/answer.component.ts"
    import { ChangeDetectionStrategy, Component, computed, input } from "@angular/core";
    import type { Result } from "@sinequa/atomic";

    @Component({
      selector: "app-answer",
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `
        @if (best(); as answer) {
          <section>
            <p>{{ answer.text }}</p>
            <footer>
              from {{ answer.$article?.title ?? answer.recordId }} · score
              {{ answer.score | number: '1.2-2' }}
            </footer>
          </section>
        }

        @if (passages().length) {
          <ul>
            @for (passage of passages(); track passage.id) {
              <li>{{ passage.text }}</li>
            }
          </ul>
        }
      `,
    })
    export class AnswerComponent {
      readonly result = input.required<Result>();

      /** answers can be absent OR explicitly null, hence the double guard. */
      readonly best = computed(() => {
        const answers = this.result().answers?.answers ?? [];
        return [...answers].sort((a, b) => b.score - a.score)[0];
      });

      readonly passages = computed(() => this.result().topPassages?.passages ?? []);
    }
    ```
  </Lang>

  <Lang value="react">
    ```tsx title="src/AnswerPanel.tsx"
    import type { Result } from "@sinequa/atomic";

    export function AnswerPanel({ result }: { result: Result }) {
      // answers can be absent OR explicitly null, hence the double guard.
      const answers = result.answers?.answers ?? [];
      const best = [...answers].sort((a, b) => b.score - a.score)[0];
      const passages = result.topPassages?.passages ?? [];

      return (
        <>
          {best && (
            <section>
              <p>{best.text}</p>
              <footer>
                {/* $article is attached by the library when the document is in the response. */}
                from {best.$article?.title ?? best.recordId} · score {best.score.toFixed(2)}
              </footer>
            </section>
          )}

          {passages.length > 0 && (
            <ul>
              {passages.map((passage) => (
                <li key={passage.id}>{passage.text}</li>
              ))}
            </ul>
          )}
        </>
      );
    }
    ```
  </Lang>
</CodeSample>

## Spelling correction [#spelling-correction]

`didYouMean` reports the correction **and** which version was executed — the distinction that decides what your
interface should offer:

```mermaid
flowchart LR
  typed["the user typed<br/><i>maangement</i>"] --> mode{"spellingCorrectionMode"}
  mode -->|"correct · force"| ran["the corrected query ran<br/><i>show: results for management</i>"]
  mode -->|"dymonly"| suggested["the original ran<br/><i>offer: did you mean management?</i>"]
  mode -->|"false"| none["no correction at all"]
```

```ts title="reacting to a correction" partial
const { original, corrected } = result.didYouMean?.text ?? {};

if (corrected && corrected !== original) {
  // Whether `corrected` was actually run depends on the configured mode: offer it
  // as a link when it was not, and say so when it was.
  console.log(`did you mean: ${corrected}?`);
}
```

`spellingCorrectionMode` on the query overrides the service's configured mode. `DidYouMeanKind` — `Original`
or `Corrected` — is the enum for expressing which one you are showing.

## Query analysis and intents [#query-analysis-and-intents]

`queryAnalysis` is the engine explaining itself: the lemmas it reduced words to, the entities it recognised,
the synonyms and reformulations it applied. Its `elements` are **recursive**, so a display walks a tree. It
answers "why did I get this result", which is worth surfacing in an advanced or debugging view.

`queryIntents` is a different thing: a server-side rule matched a *pattern* in the query — "flights to Paris",
"contract signed by X" — and attached structured data or an action to it. Use it to render something other than
a result list when an intent fires.

```ts title="acting on an intent" partial
// The key is absent, not empty, when no intent configuration exists.
for (const intent of result.queryIntents ?? []) {
  console.log(intent.name, intent.component);

  for (const action of intent.actions) {
    console.log(action.type, action.data);
  }
}
```

`fetchQuery` also accepts query-intent **input** as its third argument (`QueryIntentData`), for feeding context
back to the intent engine. And `client.api.query.intent(query)` asks for intents alone, without running a
search.

## Turning it off [#turning-it-off]

Neural search powers answers and top passages. It is on when available, and a query can decline it:

```ts title="keyword search only" partial
const result = await client.api.query.search({
  name: "<your-query>",
  text: "exact reference AB-1234",
  neuralSearch: false,
});
```

Worth doing when the user is looking for an exact identifier, where semantic matching adds noise rather than
recall.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="answers can be null, not just absent">
    The type is `{ answers: Answer[] } | null | undefined`. So `result.answers.answers` throws on two different
    shapes, and `result.answers?.answers.length` throws on one of them.

    `result.answers?.answers ?? []` covers all three. The same applies to `topPassages?.passages`.
  </Accordion>

  <Accordion title="queryIntents is absent, and used to be typed as always present">
    The server omits the key entirely unless the query carries a query-intent configuration. It was once typed as a
    required array, so code iterating it without a guard was reading `undefined` while the type promised otherwise.

    It is optional now, which turns that latent runtime failure into a compile-time one.
  </Accordion>

  <Accordion title="Showing a correction that was already applied">
    If the mode ran the corrected query, "did you mean *management*?" is confusing — those *are* the results for
    `management`. What the user needs then is the opposite: a way back to their original spelling.

    Read the mode alongside the correction before choosing the wording.
  </Accordion>

  <Accordion title="Assuming an answer has its document">
    `$article` is attached by the library when the answer's `recordId` matches a record in the same response. An
    answer extracted from a document outside the current page has `recordId` but no `$article`.

    Fall back to the id, or fetch the document; never render `answer.$article!.title`.
  </Accordion>

  <Accordion title="Treating passage.location as a character count">
    It is a `[start, end]` pair of offsets into the document's text, for highlighting a range — not a length, and
    not offsets into `passage.text`. To show a wider window around a passage, use
    [text chunks](/atomic/documents/text-chunks), which take offsets and return surrounding sentences.
  </Accordion>

  <Accordion title="Reading QueryIntent.datasets">
    It is typed `QueryIntentDatasets` — a record of `{ attributes, rows }`, one entry per dataset the intent's SQL
    queries returned. Both `attributes` and `rows` are `any[]`: their shape depends on the SQL the intent runs, so
    narrow them yourself.

    Before 2.5.0 the field was typed `QueryIntent`, the enclosing type itself, while `QueryIntentDatasets` sat
    unexported next to it.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Text chunks" href="/atomic/documents/text-chunks">
    Widening a passage into its surrounding sentences — the building block for RAG.
  </Card>

  <Card title="Result anatomy" href="/atomic/core/result">
    Where all these fields sit, and the `$` convention.
  </Card>

  <Card title="Query syntax" href="/atomic/search/query-syntax">
    What the user can type, and how the engine reads it.
  </Card>
</Cards>
