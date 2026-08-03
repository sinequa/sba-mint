---
title: Query
sidebar_class_name: update
---

The `QueryService` handles search queries, including fetching results and navigating between pages.

## Methods

### `search()`

Executes a search with the given query parameters.

```typescript
search(q?: Partial<Query>, includeQueryParams?: boolean, audit?: AuditEvents): Observable<Result>
```

| Name | Type | Required | Description |
|------|------|:--------:|-------------|
| `q` | `Partial<Query>` | | Partial query object to override current query parameters. |
| `includeQueryParams` | `boolean` | | Whether to include URL query parameters automatically. |
| `audit` | `AuditEvents` | | Audit events to associate with the search. |

**Returns** `Observable<Result>` — emits the search results.

**Example**

```typescript title="example.component.ts"
import { inject } from '@angular/core';
import { QueryService } from '@sinequa/atomic-angular';

inject(QueryService).search({ text: 'example' }).subscribe(results => {
  console.log(results);
});
```

#### Handling a failed search

**The observable does not error.** A failed request still emits, because throwing would cancel the navigation of any route resolver built on this service, where it used to render an empty page. The failure is carried by the result instead, as `$error`:

```typescript
this.queryService.search({ text }).subscribe(result => {
  if (result.$error) {
    // The request failed — a 500 on a malformed filter, most often.
    console.error(result.$error.status, result.$error.message);
    return;
  }
  // Only now does an empty `records` mean the corpus matched nothing.
});
```

Check it **before** concluding anything from an empty result. Without it the two states are indistinguishable: both arrive as a result with no records, so a broken backend reads as "0 results".

The same information is available as a signal, which is what a template wants:

```html
@if (queries.failure(); as err) {
  <p class="error">Search failed: {{ err.message }}</p>
} @else if (!queries.result().rowCount) {
  <p>No results</p>
}
```

| Member | Type | Description |
|--------|------|-------------|
| `result` | `Signal<Result>` | The last result, failed or not |
| `failure` | `Signal<ApiError \| undefined>` | `result().$error` — the error the last search failed with |

:::note A global toast is not a substitute
`provideAtomicNotifications` already surfaces every failed request as a toast, but that tells the *user*; it leaves the *component* rendering "0 results" underneath. The two are complementary.
:::

### `bulkSearch()`

Executes multiple search queries in parallel.

```typescript
bulkSearch(q: Query[], audit?: AuditEvents): Observable<Result[]>
```

| Name | Type | Required | Description |
|------|------|:--------:|-------------|
| `q` | `Query[]` | ✓ | Array of query objects to execute. |
| `audit` | `AuditEvents` | | Audit events to associate with the searches. |

**Returns** `Observable<Result[]>` — emits an array of results in the same order as the input queries.

**Example**

```typescript title="example.component.ts"
import { inject } from '@angular/core';
import { QueryService } from '@sinequa/atomic-angular';

inject(QueryService).bulkSearch([{ text: 'example1' }, { text: 'example2' }]).subscribe(results => {
  console.log(results);
});
```

### `gotoPage()`

Navigates to the specified page number and triggers a new search.

```typescript
gotoPage(page: number): void
```

| Name | Type | Required | Description |
|------|------|:--------:|-------------|
| `page` | `number` | ✓ | The page number to navigate to. |

**Example**

```typescript title="example.component.ts"
import { inject } from '@angular/core';
import { QueryService } from '@sinequa/atomic-angular';

inject(QueryService).gotoPage(2);
```
