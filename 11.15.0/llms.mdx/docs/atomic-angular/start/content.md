# Getting started (/atomic-angular/start)



This walks through the whole path from an empty Angular application to a first authenticated screen showing
search results and a facet. Each step links to the page that covers it in full — this tutorial only shows the
minimum needed to reach the next step.

<Callout title="Want every file in one place?">
  [Minimal application](/atomic-angular/minimal-app) assembles a complete, buildable test application — `ng new`, Tailwind,
  the galactik styles, translations and a search page — file by file.
</Callout>

<Callout title="Prerequisite — a Sinequa server">
  You need a Sinequa server reachable from the browser, with at least one query web service configured. Nothing
  here works against a mock — the client, the guard and the query service all make real HTTP requests.
</Callout>

<Steps>
  <Step>
    ### Install [#install]

    `@sinequa/atomic-angular` composes two lower-level libraries — `@sinequa/galactik` (presentation) and
    `@sinequa/atomic` (the framework-agnostic client). Both are peer dependencies, alongside `@angular/aria`.

    <CodeSample id="start-install" title="Install the library and its peer dependencies">
      <Lang value="angular">
        ```bash title="terminal" partial
        npm install @sinequa/atomic-angular @sinequa/atomic @sinequa/galactik @angular/aria
        ```
      </Lang>
    </CodeSample>

    `chart.js`/`chartjs-chart-matrix` and `markdown-it` are also peer dependencies, but only needed if you import
    the Chart.js-based [data visualization components](/atomic-angular/dataviz) (`@sinequa/atomic-angular/charts`) or the
    [Markdown renderer](/atomic-angular/preview/preview-content#render-markdown-conversions) (`@sinequa/atomic-angular/markdown`) —
    skip them otherwise. Up to `@sinequa/atomic-angular` 2.33.0, however, the main entry point still imports
    `markdown-it`: install it whatever you use, or the build fails with `Could not resolve "markdown-it"`.
    Likewise `vanilla-calendar-pro`, with the `@sinequa/atomic-angular/styles/calendar.css`
    stylesheet, is only needed for the custom range of a [date facet](/atomic-angular/filters/aggregation-date#set-up-the-calendar).
  </Step>

  <Step>
    ### Provide a client and bootstrap the application [#provide-a-client-and-bootstrap-the-application]

    Every store, service and component reaches the backend through one client. Registering it and bootstrapping
    the application are two providers in `app.config.ts`.

    <CodeSample id="start-bootstrap" title="app.config.ts">
      <Lang value="angular">
        ```ts title="app.config.ts"
        import { ApplicationConfig, provideAppInitializer } from "@angular/core";
        import { bootstrapApp, provideAtomicClient } from "@sinequa/atomic-angular";

        export const appConfig: ApplicationConfig = {
          providers: [
            // backendUrl may be omitted — bootstrapApp derives it from the browser URL.
            provideAtomicClient({ app: "my-app" }),
            provideAppInitializer(() => bootstrapApp({ createRoutes: true })),
          ],
        };
        ```
      </Lang>
    </CodeSample>

    `bootstrapApp()` resolves the authentication mode, signs the user in if a session already exists, and
    initializes the application's stores before the first view renders — see [Provide a
    client](/atomic-angular/integration/atomic-client) and [Bootstrap the application](/atomic-angular/integration/bootstrap-app)
    for the full contract, including what to do when part of the configuration is only known at runtime.
  </Step>

  <Step>
    ### Authenticate the user [#authenticate-the-user]

    Route `/login` and `/logout` to `AuthPageComponent` — it switches between the credentials form,
    change-password and forgot-password based on the route and the `mode` query param — and guard every protected
    route with `AuthGuard()`.

    <CodeSample id="start-routes" title="app.routes.ts">
      <Lang value="angular">
        ```ts title="app.routes.ts"
        import { AuthGuard, AuthPageComponent, ErrorComponent } from "@sinequa/atomic-angular";
        import type { Routes } from "@angular/router";
        import { SearchComponent } from "./search.component";

        export const routes: Routes = [
          { path: "login", component: AuthPageComponent },
          { path: "logout", component: AuthPageComponent },
          { path: "error", component: ErrorComponent },
          { path: "search", component: SearchComponent, canActivate: [AuthGuard()] },
          { path: "", redirectTo: "search", pathMatch: "full" },
        ];
        ```
      </Lang>
    </CodeSample>

    `AuthGuard()` checks the session, loads the signed-in user, and — in `credentials` mode — redirects to
    change-password when the session's password has expired; it never guards `/login`/`/logout` themselves. See
    [Sign In](/atomic-angular/auth/sign-in) for embedding the form outside a full page, and [Authentication
    flows](/atomic-angular/auth/authentication-flows) for how the guard, the interceptor, sign-in and logout fit together
    end to end.
  </Step>

  <Step>
    ### Render a first search screen [#render-a-first-search-screen]

    `QueryService` runs the search and exposes the result as a signal; `<Aggregation>` renders one facet from that
    same result and turns a click into an applied filter.

    <CodeSample id="start-search" title="search.component.ts">
      <Lang value="angular">
        ```ts title="search.component.ts"
        import { Component, inject } from "@angular/core";
        import { AggregationComponent, AggregationsStore, QueryService } from "@sinequa/atomic-angular";

        @Component({
          selector: "search-page",
          imports: [AggregationComponent],
          template: `
            <input type="search" (change)="search($any($event.target).value)" placeholder="Search…" />

            <Aggregation name="Sources" column="treepath" [showFiltersCount]="true" />

            @if (queryService.failure(); as error) {
              <p>Search failed: {{ error.message }}</p>
            } @else if (queryService.result().rowCount === 0) {
              <p>No results</p>
            } @else {
              <ul>
                @for (record of queryService.result().records; track record.id) {
                  <li>{{ record.title }}</li>
                }
              </ul>
            }
          `,
        })
        export class SearchComponent {
          protected readonly queryService = inject(QueryService);
          private readonly aggregations = inject(AggregationsStore);

          constructor() {
            this.search("");
          }

          protected search(text: string) {
            // <Aggregation> reads AggregationsStore, not the result: fill it with each answer.
            this.queryService.search({ text }).subscribe(result => this.aggregations.update(result.aggregations ?? []));
          }
        }
        ```
      </Lang>
    </CodeSample>

    Clicking a value in the "Sources" facet applies a filter to the shared query state (and the URL) — it does not run
    the search: nothing in the library does, so a real page watches the URL or the store and calls
    `QueryService.search()` itself, as [Who runs the search](/atomic-angular/results/query#who-runs-the-search) shows. The sample
    above only searches when the input changes. See [Filtering
    results](/atomic-angular/filters/aggregation) for facet types, controlled mode and custom item templates, and
    [Query](/atomic-angular/results/query) for paging, running several queries in parallel, and telling a failed request
    apart from a genuine zero-match.
  </Step>
</Steps>

## What's next [#whats-next]

<Cards>
  <Card title="Authentication flows" href="/atomic-angular/auth/authentication-flows">
    How the guard, the interceptor, sign-in and logout fit together end to end.
  </Card>

  <Card title="Filtering results" href="/atomic-angular/filters/aggregation">
    Facet types, controlled mode, custom item templates, and every input and pitfall in depth.
  </Card>

  <Card title="Provide a client" href="/atomic-angular/integration/atomic-client">
    Configuration resolved at runtime, reading the client without redirecting, and serving a second backend.
  </Card>

  <Card title="Query" href="/atomic-angular/results/query">
    Paging, running several queries in parallel, and the result/failure contract in full.
  </Card>
</Cards>
