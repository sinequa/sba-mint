# Sponsored links (/atomic/documents/sponsored-links)



A sponsored link is curated, not ranked. An administrator decided that a query about "expenses" should surface
the expenses policy page, whatever the index would have ranked first. They come back from a separate call, and
they belong in a separate area of the interface.

```ts title="one call" partial
const links = await client.api.query.sponsoredLinks(app.sponsoredLinks, query);
```

<Callout title="Concept — outside the ranking">
  These results do not come from the search engine's relevance computation. They are matched by rules on the
  query and returned as-is, which is exactly why they must not be mixed into the ranked list — a user cannot tell
  the difference, and the ranked list stops meaning what it says.
</Callout>

## Fetching them alongside a search [#fetching-them-alongside-a-search]

Two independent calls, run together, rendered apart.

<CodeSample id="sponsored-render" title="Promoted links above the ranked results">
  <Lang value="js">
    ```ts title="src/sponsored.ts"
    import { createAtomicClient } from "@sinequa/atomic";
    import type { LinkResult, Query } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    await client.initializeConfig();
    await client.auth.login();

    // The service is named in the configuration, and may be absent entirely.
    const app = await client.api.app.get();
    const service = app.sponsoredLinks;

    export async function searchWithPromoted(query: Query) {
      // Independent calls: run them together rather than in sequence.
      const [result, links] = await Promise.all([
        client.api.query.search(query),
        promoted(query),
      ]);

      return { result, links };
    }

    async function promoted(query: Query): Promise<LinkResult[]> {
      // No service configured means the feature is not in use — not an error.
      if (!service) return [];

      try {
        return await client.api.query.sponsoredLinks(service, query);
      } catch {
        // A promoted block is decoration: never let it fail the search.
        return [];
      }
    }
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/sponsored.component.ts"
    import { ChangeDetectionStrategy, Component, inject, input, resource } from "@angular/core";
    import type { Query } from "@sinequa/atomic";
    import { SINEQUA } from "./sinequa";

    @Component({
      selector: "app-sponsored",
      changeDetection: ChangeDetectionStrategy.OnPush,
      template: `
        @if (links.value()?.length) {
          <!-- Labelled, and visually separate from the ranked results. -->
          <aside aria-label="Suggested links">
            <ul>
              @for (link of links.value() ?? []; track link.id) {
                <li>
                  <a [href]="link.url" [title]="link.tooltip">{{ link.title }}</a>
                  @if (link.summary) {
                    <p>{{ link.summary }}</p>
                  }
                </li>
              }
            </ul>
          </aside>
        }
      `,
    })
    export class SponsoredComponent {
      private readonly client = inject(SINEQUA);

      readonly query = input.required<Query>();
      /** From `app.sponsoredLinks`; empty when the feature is not configured. */
      readonly service = input<string>("");

      readonly links = resource({
        params: () => ({ service: this.service(), query: this.query() }),
        loader: ({ params }) => {
          if (!params.service) return Promise.resolve([]);

          // Decoration: a failure here must not surface as a search error.
          return this.client.api.query
            .sponsoredLinks(params.service, params.query)
            .catch(() => []);
        },
      });
    }
    ```
  </Lang>

  <Lang value="react">
    ```tsx title="src/Sponsored.tsx"
    import type { LinkResult, Query } from "@sinequa/atomic";
    import { useEffect, useState } from "react";
    import { ready, sinequa } from "./sinequa";

    export function Sponsored({ service, query }: { service: string; query: Query }) {
      const [links, setLinks] = useState<LinkResult[]>([]);

      useEffect(() => {
        // No service configured means the feature is not in use — not an error.
        if (!service) return;

        let active = true;

        ready
          .then(() => sinequa.api.query.sponsoredLinks(service, query))
          // Decoration: a failure here must not surface as a search error.
          .catch(() => [] as LinkResult[])
          .then((next) => active && setLinks(next));

        return () => {
          active = false;
        };
      }, [service, query]);

      if (links.length === 0) return null;

      return (
        // Labelled, and visually separate from the ranked results.
        <aside aria-label="Suggested links">
          <ul>
            {links.map((link) => (
              <li key={link.id}>
                <a href={link.url} title={link.tooltip}>
                  {link.title}
                </a>
                {link.summary && <p>{link.summary}</p>}
              </li>
            ))}
          </ul>
        </aside>
      );
    }
    ```
  </Lang>
</CodeSample>

## What a link carries [#what-a-link-carries]

<TypeTable
  type="{
  title: { type: &#x22;string&#x22;, description: &#x22;The label to display.&#x22; },
  url: { type: &#x22;string&#x22;, description: &#x22;Where it points. Often outside the indexed corpus entirely.&#x22; },
  summary: { type: &#x22;string&#x22;, description: &#x22;A short description, when the administrator wrote one.&#x22; },
  tooltip: { type: &#x22;string&#x22;, description: &#x22;Hover text.&#x22; },
  &#x22;icon · thumbnail&#x22;: { type: &#x22;string&#x22;, description: &#x22;Optional imagery, both URLs.&#x22; },
  rank: { type: &#x22;number&#x22;, description: &#x22;The editorial order to present them in.&#x22; },
  relevance: {
    type: &#x22;number&#x22;,
    description: &#x22;How well the rule matched. Not comparable with a document's relevance score.&#x22;,
  },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Mixing them into the ranked results">
    The whole point is that they are not ranked. Interleaving them makes the result list dishonest: a user sees
    position 1 and reads it as "the best match", when it was placed there by a rule.

    Give them their own labelled block — `<aside aria-label="Suggested links">`, a heading, a visual boundary.
  </Accordion>

  <Accordion title="Letting the call fail the search">
    A promoted block is decoration. If the service is misconfigured or slow, the search must still render. All three
    examples swallow the failure and fall back to no links.

    Run it in parallel with the search, not before it.
  </Accordion>

  <Accordion title="Assuming the service exists">
    `app.sponsoredLinks` is empty when the feature is not configured, which is common. Calling with an empty service
    name is a request that cannot succeed.

    Check it first, and treat "no links" as the normal case.
  </Accordion>

  <Accordion title="Promoted links in an order the administrator did not choose">
    `rank` is the editorial order the administrator chose; `relevance` describes how well the rule matched and is
    not comparable with a document's score. Present them in `rank` order.
  </Accordion>

  <Accordion title="Auditing clicks as document clicks">
    A sponsored link is not a search result, and counting its clicks alongside document clicks distorts both the
    click-through metrics and any relevance feedback derived from them. Record it as its own event; see
    [Audit](/atomic/integration/audit).
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Labels" href="/atomic/documents/labels">
    Tags users apply themselves, as opposed to editorial curation.
  </Card>

  <Card title="Audit" href="/atomic/integration/audit">
    Recording interactions without distorting the metrics.
  </Card>

  <Card title="Server configuration" href="/atomic/core/server-config">
    Where `app.sponsoredLinks` comes from.
  </Card>
</Cards>
