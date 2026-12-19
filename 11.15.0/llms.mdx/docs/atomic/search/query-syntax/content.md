# Query syntax (/atomic/search/query-syntax)



The `text` of a query is not just words. Sinequa reads a small syntax in it, and a search interface usually has
to build and edit that syntax rather than let the user type it by hand.

## The syntax [#the-syntax]

| Written                  | Meaning                                                                                    | Parsed as           |
| ------------------------ | ------------------------------------------------------------------------------------------ | ------------------- |
| `report`                 | A word                                                                                     | token               |
| `"quarterly report"`     | An exact phrase                                                                            | exact               |
| `[knowledge management]` | A **concept** — the terms treated as one unit                                              | adjacent            |
| `(a b)`                  | A group — only meaningful after `+` or `-`, see [below](#operators-the-engine-understands) | group               |
| `/rep.*t/`               | A regular expression                                                                       | regex               |
| `+term`                  | Required                                                                                   | any, with `op: "+"` |
| `-term`                  | Excluded                                                                                   | any, with `op: "-"` |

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

## Operators the engine understands [#operators-the-engine-understands]

The table above lists what the helpers parse. The engine itself reads more, and the `text` you send can use all
of it. Two families exist, and they do not behave the same way.

### Examples, in plain words [#examples-in-plain-words]

Start here if the operators below look abstract. Each row is something a person wants, the text that gets it, and
what comes back. The documents are imaginary: a company intranet with contracts, invoices and meeting notes.

| I want…                                                 | I type                                | What I get                                                                                                                                    |
| ------------------------------------------------------- | ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Documents about invoices, but not the ones about quotes | `invoice -quote`                      | Documents about invoices. Any document that contains the word *quote* is dropped.                                                             |
| Several words to be skipped at once                     | `invoice -(quote draft)`              | Same as `invoice -quote -draft`: neither *quote* nor *draft* may appear.                                                                      |
| A document that really contains the word *contract*     | `+contract`                           | Only documents where the word *contract* is written. Without the `+`, the engine may also return documents that are merely *about* contracts. |
| The exact sentence, word for word                       | `"payment terms"`                     | Documents containing *payment terms* in that order. *terms of payment* is not a match.                                                        |
| Two words next to each other, in any form               | `[purchase order]`                    | *purchase order*, *purchase orders*, *order for purchase*… The engine is tolerant: plurals and small words in between are fine.               |
| Either of two words                                     | `invoice OR receipt`                  | Documents with *invoice*, with *receipt*, or with both. Both together rank higher.                                                            |
| Both words, anywhere in the document                    | `invoice AND supplier`                | Only documents that contain *invoice* and *supplier*.                                                                                         |
| Two words close to each other                           | `penalty NEAR/5 delay`                | Documents where *penalty* and *delay* are at most 5 words apart, for example *a penalty applies for any delay*.                               |
| Every word that begins the same way                     | `negotiat*`                           | *negotiate*, *negotiation*, *negotiating*…                                                                                                    |
| A word, or its spelling variant                         | `colour\|color`                       | Documents with either spelling, ranked as if it were one word. No spaces around the `\|`.                                                     |
| One word to matter more than another                    | `invoice^3 supplier`                  | Documents are ranked higher when they contain *invoice* than when they only contain *supplier*.                                               |
| Only the documents of one company                       | `company:acme`                        | Documents whose *company* column is *acme*. This is a field, not free text.                                                                   |
| Only the recent ones                                    | `modified:>=2026-01-01`               | Documents modified on or after 1 January 2026.                                                                                                |
| Documents of one year                                   | `modified:[2025-01-01 TO 2025-12-31]` | Documents modified during 2025, both dates included.                                                                                          |
| Free text and a field together                          | `invoice company:acme`                | Documents about invoices, restricted to the company *acme*.                                                                                   |

Combine them freely: `+"payment terms" -draft company:acme` reads as &#x2A;documents of Acme that contain the exact
phrase "payment terms" and that never mention "draft"*.

<Callout type="warn" title="Two classic mistakes">
  `-draft` on its own returns **nothing**: an exclusion needs at least one word to start from, as in
  `invoice -draft`. And `not draft` in lower case is just two ordinary words; the boolean form is `invoice NOT draft`,
  with `NOT` in uppercase and never at the start of the text.
</Callout>

### Main operators [#main-operators]

Handled by the engine, always available.

| Operator           | Rule                                                                                                                                                                       | Example                                             |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| `+word`            | The word must appear. A plain `word` may match by concept (Neural search or meaning weight) without the word being present.                                                | `+red rose`                                         |
| `-word`            | Excludes the word. It cannot be used alone: `-red` on its own returns nothing.                                                                                             | `-red rose`                                         |
| `"…"`              | Exact expression. No lemmatisation, no synonyms or reformulations, empty words kept. Case and accent insensitive.                                                          | `"A French castle"`                                 |
| `[…]`              | Adjacent terms. Lemmatised, empty words ignored, handles agglutinated words.                                                                                               | `[Sony 200S]`                                       |
| `+( … )`, `-( … )` | Distributes the prefix over the terms inside. Not nestable, and not a general grouping operator.                                                                           | `+([hello world] again)` is `+[hello world] +again` |
| `*`                | Wildcard at the end, start or middle of a word: `question*`, `*nation`, `organi*ation`. Works on word forms, not lemmas, and the wildcarded word must not contain accents. |                                                     |
| `a\|b`             | Non-exclusive OR with **no spaces** around the pipe. The pair counts as one word for relevance, unlike `OR`.                                                               | `dog\|cat`                                          |
| `/regex/`          | Regular expression: `()`, `[]`, `[^0-9]`, `\|`, `.`, `?`, `*`, `+`. Works on word forms; no accents in the pattern.                                                        |                                                     |
| `^weight`          | Weights a term: `Sinequa^2`, `"Sinequa Platform"^3`, `[A B C]^1.7`, `A\|B\|C^1.5`. Positive integer or decimal, `1` by default.                                            |                                                     |

A few details that decide whether a query works:

* Left and middle wildcards, and regular expressions, only work once the **Build lexicon** command has run on the
  backend. Left wildcards also cost disk and memory.
* On a `|` group, the right-most weight applies to every term: `A^1|B^2|C^3` weighs A, B and C at 3. On `[…]`
  the weight is spread over each term.
* A weight of 2 does not mean "twice as important". It only affects the word-score part of the relevance.
* `;` is not an operator. It separates words exactly like a space.

### Boolean operators [#boolean-operators]

`AND`, `OR`, `NOT` and `NEAR` are only recognised **in uppercase**, and only when *fielded search* is enabled
on the query. It is on by default in an SBA and off by default in a profile — a `text` that works against one
may be read as plain words by the other. Using a boolean operator also disables the `defop=+` and `defop=w+`
parameters.

| Operator | Rule                                                                                                 | Example                    |
| -------- | ---------------------------------------------------------------------------------------------------- | -------------------------- |
| `AND`    | Every term is required.                                                                              | `search AND engine`        |
| `OR`     | At least one term; documents with both rank higher.                                                  | `aircraft OR airplane`     |
| `NOT`    | Exclusion, &#x2A;*only as `a NOT b`**. At the start of a query, `NOT x` is read as an ordinary word. | `engine NOT search`        |
| `NEAR`   | Terms at most 10 words apart. `NEAR/n` sets the distance, up to 500.                                 | `Concorde NEAR/4 airplane` |

`titi AND toto` is rewritten to `+titi +toto`, and `titi NOT toto` to `+titi -toto`.

### Searching a field [#searching-a-field]

| Written                                                     | Meaning                                                                                                     |
| ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `company:sinequa`                                           | The column contains the value. Column aliases work.                                                         |
| `lastname:dup*`                                             | Right wildcard only — left and middle wildcards exist on full text, not on columns.                         |
| `<field>:~regex`                                            | Regular expression on a column, introduced by a tilde.                                                      |
| ``treepath:`/alpha/bravo/*` ``                              | A tree column. The **backquotes are mandatory**: without them the slashes are read as a regular expression. |
| `modified:>=2014-06-01`, `size:<123`                        | Comparison with `>`, `<`, `>=`, `<=`.                                                                       |
| `modified:[2012-04-01 TO 2014-12-31]`, `size:[123..988]`    | Inclusive range.                                                                                            |
| `phone ((brand:samsung model:S5) OR (brand:htc model:One))` | Several fields combined; `AND` is implicit between patterns.                                                |
| `documentation::engine`                                     | Targets a text part and boosts it. Part names are **case sensitive**.                                       |

<Callout type="warn" title="Do not mix the two levels up">
  The helpers above (`getConcepts`, `addConcepts`…) only know `[…]`, `"…"`, `+`, `-`, `(…)` and `/…/`. Anything
  else is split on spaces into plain tokens, and the text is rewritten with single spaces between them. `NEAR/4`,
  `field:value` and `a|b` survive that, but a weight glued to a pattern does not: `[A B C]^1.7` becomes
  `[A B C] ^1.7`, which no longer weights anything. Do not run text that carries weights or a
  `field:[a TO b]` range through `addConcepts` or `removeConcept`.
</Callout>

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
