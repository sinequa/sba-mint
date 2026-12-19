# Audit (/atomic/integration/audit)



Audit events are how a Sinequa deployment learns what people search for and what they click. They feed the
analytics dashboards, and — more importantly — the **relevance models**: a click recorded as a click is what
makes RFM improve ranking over time.

<Callout title="Concept — RFM">
  **RFM** is Sinequa's *Relevance Feedback Model*: relevance learned from what users do — which results they
  click, which they like, which they mark as important. It is computed on the server from the audit events your
  interface sends, which is why recording a click accurately matters more than recording it at all.
</Callout>

Two ways to send them, and the first is almost always the right one.

|                     | Use it for                                                               |
| ------------------- | ------------------------------------------------------------------------ |
| **Riding a search** | An event that *belongs* to a query — the search itself, a facet click    |
| `Audit.notify()`    | An event with no request of its own — a document opened, a result copied |

## Events that ride a request [#events-that-ride-a-request]

Most calls take an audit argument. Sending the event with the request it describes is cheaper and more accurate
than a separate call, because the server sees both together:

<CodeSample id="audit-with-query" title="Record the search, and a facet click">
  <Lang value="js">
    ```ts title="src/audited-search.ts"
    import { AuditEventType, createAtomicClient, filter } from "@sinequa/atomic";
    import type { AuditEvents, Query } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    await client.initializeConfig();
    await client.auth.login();

    /** The search itself, audited as a text search. */
    export function search(text: string) {
      const audit: AuditEvents = {
        type: AuditEventType.Search_Text,
        detail: { text },
      };

      // The event travels with the query it describes — one request, not two.
      return client.api.query.search({ name: "<your-query>", text, pageSize: 10 }, audit);
    }

    /** A facet click is a refinement, not a new search: say so. */
    export function refine(query: Query, column: string, value: string) {
      const audit: AuditEvents = {
        type: AuditEventType.Search_Refine,
        detail: { column, value },
      };

      return client.api.query.search(
        { ...query, filters: filter.eq(column, value) },
        audit,
      );
    }
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/audited-search.service.ts"
    import { Injectable, inject } from "@angular/core";
    import { AuditEventType, filter } from "@sinequa/atomic";
    import type { AuditEvents, Query } from "@sinequa/atomic";
    import { SINEQUA } from "./sinequa";

    @Injectable({ providedIn: "root" })
    export class AuditedSearchService {
      private readonly client = inject(SINEQUA);

      /** The event travels with the query it describes — one request, not two. */
      search(text: string) {
        const audit: AuditEvents = { type: AuditEventType.Search_Text, detail: { text } };

        return this.client.api.query.search(
          { name: "<your-query>", text, pageSize: 10 },
          audit,
        );
      }

      /** A facet click is a refinement, not a new search: say so. */
      refine(query: Query, column: string, value: string) {
        const audit: AuditEvents = {
          type: AuditEventType.Search_Refine,
          detail: { column, value },
        };

        return this.client.api.query.search({ ...query, filters: filter.eq(column, value) }, audit);
      }
    }
    ```
  </Lang>

  <Lang value="react">
    ```ts title="src/auditedSearch.ts"
    import { AuditEventType, filter } from "@sinequa/atomic";
    import type { AuditEvents, Query } from "@sinequa/atomic";
    import { ready, sinequa } from "./sinequa";

    /** The event travels with the query it describes — one request, not two. */
    export async function search(text: string) {
      await ready;

      const audit: AuditEvents = { type: AuditEventType.Search_Text, detail: { text } };

      return sinequa.api.query.search({ name: "<your-query>", text, pageSize: 10 }, audit);
    }

    /** A facet click is a refinement, not a new search: say so. */
    export async function refine(query: Query, column: string, value: string) {
      await ready;

      const audit: AuditEvents = {
        type: AuditEventType.Search_Refine,
        detail: { column, value },
      };

      return sinequa.api.query.search({ ...query, filters: filter.eq(column, value) }, audit);
    }
    ```
  </Lang>
</CodeSample>

## Standalone events [#standalone-events]

`Audit.notify()` is for what has no request of its own — the user opened a document, copied a link, expanded a
passage:

```ts title="a click on a result" partial
import { Audit, AuditEventType } from "@sinequa/atomic";

// Fire and forget: never await it in a click handler's critical path.
void Audit.notify({
  type: AuditEventType.Click_ResultLink,
  detail: { recordId: record.id, rank: record.rank },
});
```

<Callout title="It is deliberately fire-and-forget">
  `Audit.notify` carries `noRecovery`, so a `401` on it is **not** treated as a session to repair. Telemetry
  arriving after a sign-out used to trigger session recovery and put a login form in front of a user who had just
  signed out — which is the one thing an audit call must never cause.
</Callout>

## What the event carries [#what-the-event-carries]

An `AuditEvent` is a `type` and an optional `detail`. `AuditEventType` is a large enum aligned with the server's
own list — `Search_Text`, `Search_Refine`, `Click_ResultLink`, `RFM_Like` — and the type also accepts a **custom
string**, so a deployment can record its own events.

The library adds two things to whatever you send:

* **A session id** — a GUID regenerated after ten minutes of inactivity, which is what groups events into a
  "session" in the analytics.
* **The current URL**, unless you pass `false` as the second argument.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Awaiting an audit call in a click handler">
    It is telemetry. Awaiting it puts a network round trip between the user's click and whatever the click was
    supposed to do, and a slow analytics endpoint then feels like a slow application.

    `void Audit.notify(...)` — send it and move on.
  </Accordion>

  <Accordion title="Sending a separate audit call for a search">
    The search already accepts the event. Two requests where one would do is not just wasteful: the server sees the
    click and the query as unrelated, which is exactly the correlation the relevance model needs.

    Pass it to `query.search(query, audit)`.
  </Accordion>

  <Accordion title="Recording a sponsored-link click as a document click">
    A sponsored link is not a ranked result. Counting its clicks as document clicks inflates the click-through rate
    and feeds relevance feedback with a signal that has nothing to do with ranking.

    Give it its own event type — a custom string is allowed precisely for this.
  </Accordion>

  <Accordion title="The session id is shared across clients">
    It lives in module scope, not on a client, so two clients on one page share one audit session whatever their
    `storagePrefix`. For federated analytics that may be wrong, and there is no way to separate them from the
    outside.
  </Accordion>

  <Accordion title="Expecting label operations to be enriched">
    `labels.add` and `labels.remove` send their audit event under the key the library enriches; `rename`, `delete`,
    `bulkAdd` and `bulkRemove` do not, so those arrive without the session id and URL.

    Verify what reaches your analytics before building a report on label activity. It is listed as a defect.
  </Accordion>

  <Accordion title="Putting anything sensitive in detail">
    `detail` is free-form and goes to the server's audit store, which is read by administrators and analysts. Search
    text is already there by design; a document's contents, a user's personal data or a token are not things to add
    to it.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Labels" href="/atomic/documents/labels">
    Where the audit inconsistency shows up.
  </Card>

  <Card title="Language features" href="/atomic/search/nlp-features">
    Answers and passages, whose feedback events feed the models.
  </Card>

  <Card title="Notifications" href="/atomic/integration/notifications">
    The other fire-and-forget channel, aimed at the user instead.
  </Card>
</Cards>
