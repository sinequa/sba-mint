# Localization (/atomic/integration/localization)



Two halves, and they are independent. One key tells the server what language to work in; one function decodes
the labels it sends back.

## Telling the server [#telling-the-server]

`uiLanguage` is sent as `ui-language` in the body of every request that has one, and it also becomes the request
`locale`:

```ts title="one key, two fields" partial
client.configure({ uiLanguage: "fr" });
```

The resolution order for `locale`, most specific first:

```mermaid
flowchart LR
  q["query.locale"] --> u["uiLanguage"] --> n["navigator.language"]
```

So a per-request `locale` overrides the configuration, and with neither set the browser's language is the
fallback. Omitted entirely when nothing is configured, which leaves the server on its own default.

<Callout title="The browser used to have the last word">
  `locale` was resolved as `body.locale || navigator.language`, so an interface switched to English still asked the
  server in `fr-FR` — and the server went on localising accordingly. Setting `uiLanguage` now moves both fields
  together.
</Callout>

## Decoding what comes back [#decoding-what-comes-back]

Labels in a Sinequa configuration are **multilingual strings**: one value carrying every translation.

```text title="what a raw label looks like"
all[fr]tous[de]alle
```

Rendered as-is, the user sees every language at once. `sysLang(label, locale)` returns the right one, and passes
a plain string through unchanged — so it is safe to apply to anything.

<CodeSample id="localization-labels" title="One language configured, labels decoded">
  <Lang value="js">
    ```ts title="src/localized.ts"
    import { createAtomicClient, sysLang } from "@sinequa/atomic";

    const language = navigator.language;

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
      // Sent as `ui-language`, and used as the request `locale`.
      uiLanguage: language,
    });

    await client.initializeConfig();
    await client.auth.login();

    const result = await client.api.query.search({
      name: "<your-query>",
      text: "report",
      pageSize: 10,
    });

    // Every label that comes from the configuration goes through sysLang.
    for (const aggregation of result.aggregations) {
      console.log(sysLang(aggregation.name, language));

      for (const item of aggregation.items ?? []) {
        // `display` is the label; `value` is what a filter uses. Only the label is
        // multilingual — never decode a value.
        console.log(" ", sysLang(String(item.display ?? item.value), language), item.count);
      }
    }

    for (const tab of result.tabs ?? []) {
      console.log("tab:", sysLang(tab.display, language));
    }
    ```
  </Lang>

  <Lang value="angular">
    <Tabs items="[&#x22;localized.pipe.ts&#x22;, &#x22;facet.component.ts&#x22;]">
      <Tab value="localized.pipe.ts">
        ```ts title="src/app/localized.pipe.ts"
        import { Pipe, type PipeTransform } from "@angular/core";
        import { sysLang } from "@sinequa/atomic";

        /**
         * Decodes a Sinequa multilingual label — `all[fr]tous[de]alle` — for the current
         * locale. A pipe rather than a call per template, so no label can be forgotten.
         */
        @Pipe({ name: "localized" })
        export class LocalizedPipe implements PipeTransform {
          transform(value: string | number | boolean | null | undefined): string {
            if (value === null || value === undefined) return "";
            return sysLang(String(value), navigator.language);
          }
        }
        ```
      </Tab>

      <Tab value="facet.component.ts">
        ```ts title="src/app/facet.component.ts"
        import { ChangeDetectionStrategy, Component, input } from "@angular/core";
        import type { Aggregation } from "@sinequa/atomic";
        import { LocalizedPipe } from "./localized.pipe";

        @Component({
          selector: "app-localized-facet",
          changeDetection: ChangeDetectionStrategy.OnPush,
          imports: [LocalizedPipe],
          template: `
            <h3>{{ aggregation().name | localized }}</h3>

            <ul>
              @for (item of aggregation().items ?? []; track item.value) {
                <!-- The label is localized; the value is not, and is what a filter uses. -->
                <li>{{ (item.display ?? item.value) | localized }} ({{ item.count }})</li>
              }
            </ul>
          `,
        })
        export class LocalizedFacetComponent {
          readonly aggregation = input.required<Aggregation>();
        }
        ```
      </Tab>
    </Tabs>
  </Lang>

  <Lang value="react">
    ```tsx title="src/Localized.tsx"
    import { sysLang } from "@sinequa/atomic";
    import type { Aggregation } from "@sinequa/atomic";

    /**
     * Decodes a Sinequa multilingual label — `all[fr]tous[de]alle` — for the current
     * locale. One component, so no label can be forgotten.
     */
    export function Localized({ value }: { value: string | number | boolean | null | undefined }) {
      if (value === null || value === undefined) return null;
      return <>{sysLang(String(value), navigator.language)}</>;
    }

    export function LocalizedFacet({ aggregation }: { aggregation: Aggregation }) {
      return (
        <>
          <h3>
            <Localized value={aggregation.name} />
          </h3>

          <ul>
            {(aggregation.items ?? []).map((item) => (
              <li key={String(item.value)}>
                {/* The label is localized; the value is not, and is what a filter uses. */}
                <Localized value={item.display ?? item.value} /> ({item.count})
              </li>
            ))}
          </ul>
        </>
      );
    }
    ```
  </Lang>
</CodeSample>

## Where multilingual labels appear [#where-multilingual-labels-appear]

Anywhere a label comes from the server's configuration:

|                                       |                             |
| ------------------------------------- | --------------------------- |
| Aggregation names, and item `display` | Facet headings and values   |
| `Tab.display`                         | Tab labels                  |
| `CCSortingChoice.display`             | Sort options                |
| `CCColumnInfo.label`, `labelPlural`   | Column headings             |
| `CCScope.display`                     | Scope names                 |
| Suggestion `category`                 | Autocomplete group headings |

Document titles and metadata **values** are not multilingual — they come from the indexed content, not from the
configuration. Passing them through `sysLang` is harmless but pointless.

## Search language versus interface language [#search-language-versus-interface-language]

Two different things, and the query keeps them apart:

* `uiLanguage` — what language the *server* answers in: labels, messages.
* `questionLanguage` on a query — what language the *search terms* are interpreted in, overriding automatic
  detection.

A French interface searching English documents sets `uiLanguage: "fr"` and leaves `questionLanguage` to
detection, or pins it to `"en"`. See [Query anatomy](/atomic/core/query).

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Rendering a label raw, and seeing several languages at once">
    The most visible symptom: a facet heading reading `all[fr]tous[de]alle`. Every label that came from the
    configuration needs `sysLang`.

    A pipe or a small component, as above, is worth more than remembering at each call site — one forgotten label is
    one bug report.
  </Accordion>

  <Accordion title="Only the first two characters of the locale are matched">
    `sysLang("…", "zh-Hans")` matches on `zh`. A configuration distinguishing `zh-Hans` from `zh-Hant` cannot be
    selected between, and the first `zh` wins.

    Worth knowing before designing a deployment around script variants.
  </Accordion>

  <Accordion title="Decoding a value instead of a label">
    `item.display` is the label; `item.value` is what a filter uses. Decoding the value and filtering on the result
    sends a translated string where the index expects its own value — which matches nothing.

    Decode for display, filter on `value`.
  </Accordion>

  <Accordion title="Setting uiLanguage after the first requests">
    The configuration is read per request, so changing it takes effect immediately for what follows — but the
    responses already received keep the labels they arrived with.

    Switching language at runtime means re-running the query, not just re-rendering.
  </Accordion>

  <Accordion title="Assuming the label is always multilingual">
    Many are plain strings. `sysLang` returns them unchanged, so there is no need to detect the format — and no
    reason to write a conditional around it.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Server configuration" href="/atomic/core/server-config">
    Where these labels come from.
  </Card>

  <Card title="Aggregations" href="/atomic/search/aggregations">
    The place labels are rendered most.
  </Card>

  <Card title="Configuration" href="/atomic/core/configuration">
    `uiLanguage` among the other keys.
  </Card>
</Cards>
