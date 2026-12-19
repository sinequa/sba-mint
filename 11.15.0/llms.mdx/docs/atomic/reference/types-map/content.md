# Map of the types (/atomic/reference/types-map)



The library exports around 130 types. Your editor holds their exhaustive declarations, so this page does not
repeat them: it answers the question autocompletion cannot, *which family is this in and what does it connect
to*.

## Nine families [#nine-families]

```mermaid
graph TD
  Query[Query<br/>what you send] --> Result[Result<br/>what comes back]
  Query --> Filter[Filter<br/>the filters field]
  Result --> Article[Article<br/>one record]
  Result --> Aggregation[Aggregation<br/>one facet]
  Result --> NLP[Answer · Passage · DidYouMean<br/>NLP blocks]
  Aggregation --> AggregationItem[AggregationItem<br/>one facet value]
  CCApp[CCApp<br/>server configuration] --> CCQuery[CCQuery<br/>a query web service]
  CCQuery --> CCAggregation[CCAggregation<br/>declares a facet]
  CCApp --> CCColumn[CCColumn<br/>declares a metadata field]
  Article --> Preview[PreviewData<br/>the viewer payload]
```

<Callout title="Reading that diagram">
  The left column is the **runtime** exchange: you build a `Query`, the server answers a `Result`. The bottom is
  the **configuration** an administrator wrote, which tells you what the left column is even allowed to contain.
  Most confusion about this library is a confusion between the two.
</Callout>

## The families in detail [#the-families-in-detail]

<Accordions>
  <Accordion title="Search — what you send and what comes back">
    `Query` · `Result` · `Article` · `Answer` · `Passage` · `TopPassage` · `MatchingPassage` · `RelevantExtract` ·
    `DidYouMean` · `QueryAnalysis` · `QueryIntent*` · `Tab` · `RFM*` · `AccessLists` · `EntityItem` ·
    `TermPresence` · `Attributes`

    Two you will touch constantly and the rest only when you render a specific block. `Query` and `Result` have
    their own pages: [Anatomy of a query](/atomic/core/query) and [Reading a result](/atomic/core/result).

    `Select` and `Open` (in `interfaces/`) belong here too: `Select` is the legacy shape of a filter, `Open` the
    tree-node expansion request.
  </Accordion>

  <Accordion title="Filters — the shape of a restriction">
    `Filter` is a union: `SimpleFilter` (a field, an operator, a value), `InFilter`, `BetweenFilter`, `NullFilter`,
    `NotNullFilter`, `ExprFilter` (`and` / `or` / `not`, holding children).

    You very rarely write one by hand — the `filter` builder produces them. See [Filtering](/atomic/search/filters).
    `legacy-filters.ts` holds the pre-2.0 shapes, kept so an old stored query still parses.
  </Accordion>

  <Accordion title="Aggregations — facets">
    `Aggregation` · `AggregationItem` · `TreeAggregation` · `TreeAggregationNode` · `AggregationOptions` ·
    `ListAggregation`

    An `Aggregation` is one facet: a name, a column, and `items`. A `TreeAggregation` is the same for a hierarchy,
    where items carry `$path` and `$level`. `ListAggregation` is a dead alias.

    The client-side `$`-prefixed fields — `$hasMore`, `$path`, `$level` — are computed by the library, never sent by
    the server. [Aggregations](/atomic/search/aggregations).
  </Accordion>

  <Accordion title="Config — what the administrator decided">
    `CCApp` · `CCAppPreLogin` · `CCAppRefresh` · `CCQuery` · `CCColumn` · `CCColumnInfo` · `CCAggregation` · `CCTab`
    · `CCScope` · `CCSortingChoice` · `CCAutocomplete` · `CCList` · `CCLabels` · `CCIndex` · `CCWebService` ·
    `CCRFM` · `EngineType` · `QueryPrecision` · `QueryStrategy` · `SpellingCorrectionMode`

    The `CC` prefix is Sinequa's own, from the administration console. These are read-only for you: they describe
    what exists on the server. `CCApp` is large and changes rarely, so fetch it once at start-up.

    [What the server decides](/atomic/core/server-config) explains which of them you actually need.
  </Accordion>

  <Accordion title="Preview — the document viewer">
    `PreviewData` · `Location` · `HighlightValue` · `CategoryHighlightData` · `HighlightDataPerCategory` ·
    `HighlightDataPerLocation` · `CustomHighlights` · `Conversion`

    The highlight types nest three deep because highlights are indexed by category *and* by location. You mostly
    read `PreviewData.documentCachedContentUrl` and the highlight categories. [Previewing](/atomic/documents/preview).
  </Accordion>

  <Accordion title="Principals — users and groups">
    `Principal` · `PrincipalParams` · `PrincipalUserIdsParams` · `PrincipalUserInfo` · `PrincipalEvent` ·
    `PrincipalChangedEvent` · `SecurityPrincipal` · `SecurityPrincipalSearchResponse`

    Two separate things sharing a word. `Principal` is *the signed-in user* — [The current
    user](/atomic/users/principal). `SecurityPrincipal` is *an entry in a directory lookup*, users and groups alike —
    [Finding principals](/atomic/users/security-principals).
  </Accordion>

  <Accordion title="User data">
    `UserSettings` · `UserSettingsKeys` · `UserProfile` · `UserProfileTimestamps`

    Both are per-user stores with different shapes and different endpoints. `UserSettings` is free-form and yours to
    extend; `UserProfile` is structured by category and property. [User settings](/atomic/users/user-settings) ·
    [User profile](/atomic/users/user-profile).
  </Accordion>

  <Accordion title="Agent Workspace — workspaces">
    `Workspace` · `WorkspaceDocument` · `WorkspaceSearchParams` ·
    `DeleteWorkspacesResult` · `CreateWorkspaceInput` · `UpdateWorkspaceInput` ·
    `UploadStatusResponse` · `UploadStatusWorkspace` · `UploadJobStatus` · `UploadJobProgress` ·
    `UploadJobError` · `UploadJobRejection` · `JobUploadStatus` · `JobIndexingStatus` · `UploadStatusParams`

    A workspace is an indexed folder whose `owners` and `readers` are principals. [Document
    upload](/atomic/integration/agent-workspace).
  </Accordion>

  <Accordion title="Everything else">
    `AuditEvent` · `AuditEventType` · `AuditRecord` — [Audit](/atomic/integration/audit).
    `TextChunk` · `TextLocation` — [Text chunks](/atomic/documents/text-chunks).
    `Suggestion` — [Autocomplete](/atomic/search/autocomplete).
    `LinkResult` · `LinksResults` — [Sponsored links](/atomic/documents/sponsored-links).
    `LabelsRights` — [Labels](/atomic/documents/labels).
    `Credentials` · `AuthMode` · `AuthOptions` · `TokenStorage` · `AtomicLogger` — the auth section.
    `API_ENDPOINTS` — [The HTTP layer](/atomic/integration/http-layer).

    `JsonValue`, `JsonObject`, `JsonArray` and `IMulti` are exported and referenced by nothing — neither by the
    library nor by any type on this page.
  </Accordion>
</Accordions>

## Two naming conventions worth knowing [#two-naming-conventions-worth-knowing]

**`CC` means server configuration.** Anything prefixed `CC` was authored in the Sinequa administration console.
You read it; you never build it.

**`$` means client-side.** A field whose name starts with `$` was added by the library after the response
arrived — `$hasMore`, `$path`, `$level`, `$hasRelevantExtracts` (and `$error`, declared on `Result` but never set by `@sinequa/atomic`). The server never sends one, so nothing
outside this library will recognise it, and serialising it back into a request achieves nothing.

## Where the declared type lies [#where-the-declared-type-lies]

Two cases where the type annotation is not the whole truth. Both are documented in their guide; collected here
because they are the ones that cost debugging time.

| Symbol             | Declared                                                           | Actually                                                                          |
| ------------------ | ------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| `Article`          | no `value` / `type`                                                | `fetchQuery` injects both into every record. Undeclared on purpose — read `title` |
| `fetchAggregation` | `Promise<Aggregation>`, or `Promise<Aggregation[]>` given an array | the response envelope is an `AggregateResult`, not a `Result`                     |

`fetchQuery` used to belong here, declaring `Promise<Result>` while returning the pagination fields too. Since
2.5.0 it declares `Promise<Result & ResultPages>`.

## What's next [#whats-next]

<Cards>
  <Card title="Anatomy of a query" href="/atomic/core/query">
    The type you will spend the most time with.
  </Card>

  <Card title="Reading a result" href="/atomic/core/result">
    And the one you will spend the second most time with.
  </Card>

  <Card title="Helpers" href="/atomic/reference/helpers">
    The functions that build and read these types for you.
  </Card>
</Cards>
