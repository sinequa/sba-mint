# Preview (/atomic/documents/preview)



A preview is a **cached rendition** of a document, prepared by the server so it can be displayed and
highlighted in a browser. One call gives you the URL to embed and the highlight data to build a panel from.

```ts title="one call" partial
const preview = await client.api.preview.get(record.id, query);
```

<Callout title="Concept — the preview cache">
  The server converts a document once — a PDF, an email, a spreadsheet — into a cached HTML rendition and keeps it
  under a `cacheId`. The preview you show is that rendition, not the original file, which is why the highlights
  can be positioned in it.
</Callout>

## What comes back [#what-comes-back]

<TypeTable
  type="{
  documentCachedContentUrl: {
    type: &#x22;string&#x22;,
    description: &#x22;The URL to put in the iframe. This is the cached rendition, not the original document.&#x22;,
  },
  record: {
    type: &#x22;Article&#x22;,
    description: &#x22;The document itself, so a preview panel needs no second call for the title and metadata.&#x22;,
  },
  cacheId: {
    type: &#x22;string&#x22;,
    description: &#x22;Identifies this cached rendition — needed by text-chunk extraction.&#x22;,
  },
  highlightsPerCategory: {
    type: &#x22;HighlightDataPerCategory&#x22;,
    description:
      &#x22;Highlights grouped by category, with display labels. Build the filter panel from this — 'People (12)', 'Companies (4)'.&#x22;,
  },
  highlightsPerLocation: {
    type: &#x22;HighlightDataPerLocation[]&#x22;,
    description:
      &#x22;The same highlights as positions: start, length, values. Use this to navigate between occurrences.&#x22;,
  },
  conversions: {
    type: &#x22;Conversion[]&#x22;,
    description: &#x22;The available renditions of the document.&#x22;,
  },
}"
/>

**Two views of the same data, for two jobs.** Grouped by category, you build a panel of entity filters. Listed
by location, you step through occurrences — "next mention of Alice" — because each entry carries its `start`,
`length` and its `positionInCategories`.

## A preview panel [#a-preview-panel]

<CodeSample id="preview-panel" title="Embed the rendition, list the highlight categories">
  <Lang value="js">
    ```ts title="src/preview.ts"
    import { createAtomicClient, sysLang } from "@sinequa/atomic";
    import type { PreviewData, Query } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    await client.initializeConfig();
    await client.auth.login();

    export async function openPreview(recordId: string, query: Query) {
      const preview = await client.api.preview.get(recordId, query);

      showDocument(preview);
      showCategories(preview);

      return preview;
    }

    function showDocument(preview: PreviewData) {
      const frame = document.querySelector("iframe")!;

      // The iframe cannot send an Authorization header: it relies on the session
      // cookie. A blank preview on a token-authenticated deployment is that.
      frame.src = preview.documentCachedContentUrl;
    }

    function showCategories(preview: PreviewData) {
      for (const [name, category] of Object.entries(preview.highlightsPerCategory ?? {})) {
        // Labels are multilingual strings; decode before displaying.
        const label = sysLang(category.categoryDisplayLabel ?? name, navigator.language);
        console.log(`${label}: ${category.values.length} value(s)`);
      }
    }

    /** Occurrences in document order, for "next mention" navigation. */
    export function occurrencesOf(preview: PreviewData, value: string) {
      return preview.highlightsPerLocation
        .filter((location) => location.values.includes(value))
        .sort((a, b) => a.start - b.start);
    }
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/preview.component.ts"
    import { ChangeDetectionStrategy, Component, computed, inject, input, resource } from "@angular/core";
    import { sysLang } from "@sinequa/atomic";
    import type { Query } from "@sinequa/atomic";
    import { SINEQUA } from "./sinequa";

    @Component({
      selector: "app-preview",
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `
        @if (preview.isLoading()) {
          <p>Preparing the preview…</p>
        } @else if (preview.value(); as data) {
          <h2>{{ data.record.title }}</h2>

          <!-- The iframe authenticates with the session cookie, not with a header. -->
          <iframe [src]="data.documentCachedContentUrl" title="Document preview"></iframe>

          <aside>
            @for (category of categories(); track category.name) {
              <section>
                <h3>{{ category.label }} ({{ category.count }})</h3>
              </section>
            }
          </aside>
        }
      `,
    })
    export class PreviewComponent {
      private readonly client = inject(SINEQUA);

      readonly recordId = input.required<string>();
      readonly query = input.required<Query>();

      readonly preview = resource({
        params: () => ({ id: this.recordId(), query: this.query() }),
        loader: ({ params }) => this.client.api.preview.get(params.id, params.query),
      });

      /** The panel is built from the by-category view; navigation uses by-location. */
      readonly categories = computed(() =>
        Object.entries(this.preview.value()?.highlightsPerCategory ?? {}).map(([name, category]) => ({
          name,
          label: sysLang(category.categoryDisplayLabel ?? name, navigator.language),
          count: category.values.length,
        })),
      );
    }
    ```
  </Lang>

  <Lang value="react">
    ```tsx title="src/Preview.tsx"
    import { sysLang } from "@sinequa/atomic";
    import type { PreviewData, Query } from "@sinequa/atomic";
    import { useEffect, useMemo, useState } from "react";
    import { ready, sinequa } from "./sinequa";

    export function Preview({ recordId, query }: { recordId: string; query: Query }) {
      const [preview, setPreview] = useState<PreviewData>();

      useEffect(() => {
        let active = true;
        ready
          .then(() => sinequa.api.preview.get(recordId, query))
          .then((next) => active && setPreview(next));
        return () => {
          active = false;
        };
      }, [recordId, query]);

      /** The panel is built from the by-category view; navigation uses by-location. */
      const categories = useMemo(
        () =>
          Object.entries(preview?.highlightsPerCategory ?? {}).map(([name, category]) => ({
            name,
            label: sysLang(category.categoryDisplayLabel ?? name, navigator.language),
            count: category.values.length,
          })),
        [preview],
      );

      if (!preview) return <p>Preparing the preview…</p>;

      return (
        <>
          <h2>{preview.record.title}</h2>

          {/* The iframe authenticates with the session cookie, not with a header. */}
          <iframe src={preview.documentCachedContentUrl} title="Document preview" />

          <aside>
            {categories.map((category) => (
              <section key={category.name}>
                <h3>
                  {category.label} ({category.count})
                </h3>
              </section>
            ))}
          </aside>
        </>
      );
    }
    ```
  </Lang>
</CodeSample>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The preview is blank while everything else works">
    Almost always authentication, and almost always in `bearer` mode. The `<iframe>`, the stylesheet and images the
    rendition references, and any thumbnail are fetched by the **browser** — none of them can carry an
    `Authorization` header, so they authenticate with the session cookie.

    Measured against a live backend, those requests answer `200` with the cookie and `559` without. See
    [Bearer token](/atomic/auth/bearer) for how to obtain the cookie in that mode.
  </Accordion>

  <Accordion title="Passing the query is not optional">
    `preview.get(id, query)` takes the query the document came from, and it is what lets the server highlight the
    *search terms* in the rendition. Passing an empty query gives you a preview with entity highlights but nothing
    marking what the user searched for.
  </Accordion>

  <Accordion title="Building navigation from highlightsPerCategory">
    That view groups values for a filter panel; it does not carry positions. Stepping through occurrences needs
    `highlightsPerLocation`, whose entries have `start` and `length` — and are not necessarily in document order, so
    sort by `start`.
  </Accordion>

  <Accordion title="Using fetchPreviewUrl">
    `fetchPreviewUrl(url)` fetches a cached rendition and resolves to it as text. Give it the
    `documentCachedContentUrl` of the preview data — an absolute URL is used as it stands, a relative one is
    resolved against `backendUrl`:

    ```ts title="reading the rendition yourself" partial
    const preview = await client.api.preview.get(id, query);
    const html = await fetchPreviewUrl(preview.documentCachedContentUrl);
    ```

    You rarely need it: an `<iframe>` pointed at that URL lets the browser fetch the rendition, with the session
    cookie, and renders it. Reach for `fetchPreviewUrl` when you want the markup itself — to post-process it, or
    to serve it from somewhere else.

    Before 2.5.0 it called the global `fetch` — no context, no headers, no error handling — and returned nothing
    whatever the server answered, so it was unusable.
  </Accordion>

  <Accordion title="Assuming a preview exists for every document">
    Previews come from a conversion the server performed at index time. A format nobody configured a conversion for
    has no cached rendition, and `conversions` tells you what is actually available.

    Fall back to `record.url1` or `record.originalUrl` rather than showing an empty frame.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Text chunks" href="/atomic/documents/text-chunks">
    Extracting the text around a highlight, by offset.
  </Card>

  <Card title="Bearer token" href="/atomic/auth/bearer">
    Why a token-authenticated application still needs a cookie.
  </Card>

  <Card title="Language features" href="/atomic/search/nlp-features">
    Passages, whose locations address the same text.
  </Card>
</Cards>
