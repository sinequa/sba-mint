# Query syntax (/atomic/search/query-syntax)



The `text` of a query is not just words. Sinequa reads a small syntax in it, and a search interface usually has
to build and edit that syntax rather than let the user type it by hand.

## The syntax [#the-syntax]

| Written                  | Meaning                                       | Parsed as           |
| ------------------------ | --------------------------------------------- | ------------------- |
| `report`                 | A word                                        | token               |
| `"quarterly report"`     | An exact phrase                               | exact               |
| `[knowledge management]` | A **concept** — the terms treated as one unit | adjacent            |
| `(a b)`                  | A group                                       | group               |
| `/rep.*t/`               | A regular expression                          | regex               |
| `+term`                  | Required                                      | any, with `op: "+"` |
| `-term`                  | Excluded                                      | any, with `op: "-"` |

<Callout title="Concept — a concept">
  Square brackets mark a *concept*: a multi-word expression the engine treats as a single searchable unit rather
  than as separate words. Interfaces usually surface them as removable chips next to the search box.
</Callout>

## Editing concepts as data [#editing-concepts-as-data]

Rather than manipulating the string with regular expressions, four helpers read and write it:

<TypeTable
  type="{
  &#x22;getConcepts(text)&#x22;: {
    type: &#x22;string[]&#x22;,
    description: &#x22;The concepts currently in the text, without their brackets.&#x22;,
  },
  &#x22;addConcepts(text, concepts, op?)&#x22;: {
    type: &#x22;string&#x22;,
    description: 'Adds concepts, with an optional &#x22;+&#x22; or &#x22;-&#x22; prefix. Returns the new text.',
  },
  &#x22;removeConcept(concept, text)&#x22;: {
    type: &#x22;string&#x22;,
    description: &#x22;Removes one concept, leaving the rest of the text intact.&#x22;,
  },
  &#x22;removeConcepts(text)&#x22;: {
    type: &#x22;string&#x22;,
    description: &#x22;Strips every concept, keeping words, phrases and patterns.&#x22;,
  },
}"
/>

<CodeSample id="syntax-concepts" title="A search box with concept chips">
  <Lang value="js">
    ```ts title="src/concept-chips.ts"
    import { addConcepts, createAtomicClient, getConcepts, removeConcept } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    await client.initializeConfig();
    await client.auth.login();

    let text = 'report +[knowledge management] "Q3 2024"';

    // Chips to render, without touching the rest of the text.
    console.log(getConcepts(text)); // ["knowledge management"]

    // The user adds one.
    text = addConcepts(text, ["data governance"], "+");
    console.log(text); // report +[knowledge management] "Q3 2024" +[data governance]

    // The user removes a chip — the phrase and the plain word survive.
    text = removeConcept("knowledge management", text);
    console.log(text); // report "Q3 2024" +[data governance]

    const result = await client.api.query.search({ name: "<your-query>", text, pageSize: 10 });
    console.log(result.rowCount);
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/concept-chips.component.ts"
    import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
    import { addConcepts, getConcepts, removeConcept } from "@sinequa/atomic";

    @Component({
      selector: "app-concept-chips",
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `
        <input [value]="text()" (change)="text.set(value($event))" aria-label="Search" />

        <!-- Chips derive from the text, so editing either stays consistent. -->
        <ul>
          @for (concept of concepts(); track concept) {
            <li>
              {{ concept }}
              <button type="button" (click)="remove(concept)" [attr.aria-label]="'Remove ' + concept">×</button>
            </li>
          }
        </ul>
      `,
    })
    export class ConceptChipsComponent {
      readonly text = signal('report +[knowledge management] "Q3 2024"');

      readonly concepts = computed(() => getConcepts(this.text()));

      add(concept: string) {
        this.text.update((text) => addConcepts(text, [concept], "+"));
      }

      /** Removes only that concept; words, phrases and patterns are untouched. */
      remove(concept: string) {
        this.text.update((text) => removeConcept(concept, text));
      }

      value(event: Event) {
        return (event.target as HTMLInputElement).value;
      }
    }
    ```
  </Lang>

  <Lang value="react">
    ```tsx title="src/ConceptChips.tsx"
    import { addConcepts, getConcepts, removeConcept } from "@sinequa/atomic";
    import { useMemo, useState } from "react";

    export function ConceptChips() {
      const [text, setText] = useState('report +[knowledge management] "Q3 2024"');

      // Chips derive from the text, so editing either stays consistent.
      const concepts = useMemo(() => getConcepts(text), [text]);

      return (
        <>
          <input value={text} onChange={(event) => setText(event.target.value)} aria-label="Search" />

          <ul>
            {concepts.map((concept) => (
              <li key={concept}>
                {concept}
                <button
                  type="button"
                  aria-label={`Remove ${concept}`}
                  /* Removes only that concept; words and phrases are untouched. */
                  onClick={() => setText(removeConcept(concept, text))}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>

          <button type="button" onClick={() => setText(addConcepts(text, ["data governance"], "+"))}>
            Add a concept
          </button>
        </>
      );
    }
    ```
  </Lang>
</CodeSample>

## Influencing interpretation from the query [#influencing-interpretation-from-the-query]

Three query properties change how the text is read, without changing the text itself:

| Property                 | Effect                                                                                     |
| ------------------------ | ------------------------------------------------------------------------------------------ |
| `questionLanguage`       | The language the terms are interpreted in, overriding detection                            |
| `spellingCorrectionMode` | Whether a correction is *applied* or merely *suggested* — what `result.didYouMean` reports |
| `neuralSearch`           | Turns vector retrieval off, leaving keyword matching only                                  |

The query web service also carries a configured precision and strategy (`questionPrecision`,
`questionStrategy`), which is why an identical text can behave differently across two services. See
[Server configuration](/atomic/core/server-config).

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Building the syntax by string concatenation">
    `text += ' +[' + concept + ']'` works until a concept contains a bracket, a quote or a backtick. The helpers
    parse the text into patterns and rewrite it, which keeps it valid.

    For a *fielded* expression rather than free text, `escapeExpr(value)` is the escaping helper — it handles
    backslashes and backticks and wraps the value.
  </Accordion>

  <Accordion title="Removing a concept with a string replace">
    `text.replace('[' + concept + ']', '')` leaves the `+` or `-` prefix behind, and can match inside a phrase.
    `removeConcept` removes the whole pattern.
  </Accordion>

  <Accordion title="Expecting parseText to be the API">
    `parseText` and `rewriteText` are the low-level pair the four helpers are built on. They are exported, but the
    useful API is `get`/`add`/`removeConcept(s)` — reach for the primitives only if you are implementing something
    those cannot express.
  </Accordion>

  <Accordion title="Assuming the user typed the syntax">
    Most users type words. The syntax exists so *your interface* can express intent — a chip they clicked, a
    suggestion they accepted, a filter that is better expressed as an excluded term. Do not require users to learn
    it.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Autocomplete" href="/atomic/search/autocomplete">
    Where concepts usually come from: accepted suggestions.
  </Card>

  <Card title="Language features" href="/atomic/search/nlp-features">
    Spelling correction, and how the engine reports its reading of the query.
  </Card>

  <Card title="Filtering results" href="/atomic/search/filters">
    Conditions on columns, as opposed to text.
  </Card>
</Cards>
