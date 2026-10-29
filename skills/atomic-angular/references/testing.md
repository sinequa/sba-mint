# Testing

Field evidence: a real production app of this size, built on these libs, has no automated tests; there is no field evidence for the Vitest setup or the `ATOMIC_CLIENT` stubs below. They come from the lib's own spec files (observed in its source, not tried in a consumer app): treat them as a starting point.

Contents: Runner - Providing the client - Services and stores - Components - Pitfalls.

## Runner

The lib's own setup is Angular's `@angular/build:unit-test` builder with `runner: "vitest"` (jsdom), `ng test`. Shared test providers (the builder's `providersFile`) are `[provideZonelessChangeDetection(), provideHttpClient()]`. jsdom lacks `Element.prototype.scrollIntoView`, which the aria listbox/combobox patterns call in effects: polyfill it in a setup file (`Element.prototype.scrollIntoView ??= function () {};`).

## Providing the client

Every service and store reaches the backend through `ATOMIC_CLIENT`. In tests provide a stub of the parts used instead of mocking `@sinequa/atomic` module-wide:

```ts
import { ATOMIC_CLIENT, QueryService, AppStore, QueryParamsStore } from "@sinequa/atomic-angular";

let post: ReturnType<typeof vi.fn>;
beforeEach(() => {
  post = vi.fn();
  TestBed.configureTestingModule({
    providers: [
      provideRouter([]),
      { provide: ATOMIC_CLIENT, useValue: { config: { app: "test-app" }, http: { post } } },
      { provide: AppStore, useValue: { allowEmptySearch: vi.fn(() => false) } },
      { provide: QueryParamsStore, useValue: {} },
      { provide: TranslocoService, useValue: { translate: (k: string) => k } },
      { provide: ActivatedRoute, useValue: { snapshot: { data: { queryName: "_default" }, queryParams: {} } } },
    ],
  });
});
```

(That is the set `QueryService` needs: it POSTs `api/v1/query` through `client.http.post`, reads `AppStore.allowEmptySearch`, `QueryParamsStore`, Transloco and the route's `data.queryName`.) Stub only what the code under test calls; real `signalStore`s (`QueryParamsStore`, `SelectionStore`) can also be used as they are root-provided. Create one stub client per test: sessions and config are per client.

## Services and stores

- `QueryService.search()` is cold: `await firstValueFrom(service.search({ text: "x" }))`. A rejected HTTP call still emits a `Result` with `$error`, so assert on `failure()`, not on a thrown error.
- `AuditService.notify` is a no-op unless `client.auth.isAuthenticated()` returns true (give the stub `auth: { isAuthenticated: () => true }` and `http: { post }`).
- Test components that open dialogs with `provideCallable()` in the TestBed, or replace the callable in the component under test (not verified: how to spy on `X.call`).

## Components

Provide Transloco (`provideTransloco` with an in-memory loader, `provideTranslocoMessageformat()` if the component uses ICU texts) and the router; use `TestBed.createComponent` and `fixture.componentRef.setInput(...)` for signal inputs, then `await fixture.whenStable()`. For facets, feed controlled mode (`[aggregation]`, `[query]`, `[selection]`) so no store or URL is involved.

## Pitfalls

- Mocking `@sinequa/atomic` with `vi.mock` in one spec can leak into others under the Angular unit-test runner; prefer provider stubs, or centralize the mock in a single setup file.
- A forgotten `provideRouter([])` breaks anything that injects `Router` or `ActivatedRoute` (most feature components).
- Zoneless apps: await `fixture.whenStable()` rather than relying on `fixture.detectChanges()` only.
