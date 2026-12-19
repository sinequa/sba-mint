import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Getting started`,description:`Install @sinequa/atomic-angular, connect a client, sign a user in, and render a first authenticated search screen with a facet.`,icon:`Rocket`},i=`

This walks through the whole path from an empty Angular application to a first authenticated screen showing
search results and a facet. Each step links to the page that covers it in full — this tutorial only shows the
minimum needed to reach the next step.

<Callout title="Want every file in one place?">
  [Minimal application](/atomic-angular/minimal-app) assembles a complete, buildable test application — \`ng new\`, Tailwind,
  the galactik styles, translations and a search page — file by file.
</Callout>

<Callout title="Prerequisite — a Sinequa server">
  You need a Sinequa server reachable from the browser, with at least one query web service configured. Nothing
  here works against a mock — the client, the guard and the query service all make real HTTP requests.
</Callout>

<Steps>
  <Step>
    ### Install [#install]

    \`@sinequa/atomic-angular\` composes two lower-level libraries — \`@sinequa/galactik\` (presentation) and
    \`@sinequa/atomic\` (the framework-agnostic client). Both are peer dependencies, alongside \`@angular/aria\`.

    <CodeSample id="start-install" title="Install the library and its peer dependencies">
      <Lang value="angular">
        \`\`\`bash title="terminal" partial
        npm install @sinequa/atomic-angular @sinequa/atomic @sinequa/galactik @angular/aria
        \`\`\`
      </Lang>
    </CodeSample>

    \`chart.js\`/\`chartjs-chart-matrix\` and \`markdown-it\` are also peer dependencies, but only needed if you import
    the Chart.js-based [data visualization components](/atomic-angular/dataviz) (\`@sinequa/atomic-angular/charts\`) or the
    [Markdown renderer](/atomic-angular/preview/preview-content#render-markdown-conversions) (\`@sinequa/atomic-angular/markdown\`) —
    skip them otherwise. Up to \`@sinequa/atomic-angular\` 2.33.0, however, the main entry point still imports
    \`markdown-it\`: install it whatever you use, or the build fails with \`Could not resolve "markdown-it"\`.
    Likewise \`vanilla-calendar-pro\`, with the \`@sinequa/atomic-angular/styles/calendar.css\`
    stylesheet, is only needed for the custom range of a [date facet](/atomic-angular/filters/aggregation-date#set-up-the-calendar).
  </Step>

  <Step>
    ### Provide a client and bootstrap the application [#provide-a-client-and-bootstrap-the-application]

    Every store, service and component reaches the backend through one client. Registering it and bootstrapping
    the application are two providers in \`app.config.ts\`.

    <CodeSample id="start-bootstrap" title="app.config.ts">
      <Lang value="angular">
        \`\`\`ts title="app.config.ts"
        import { ApplicationConfig, provideAppInitializer } from "@angular/core";
        import { bootstrapApp, provideAtomicClient } from "@sinequa/atomic-angular";

        export const appConfig: ApplicationConfig = {
          providers: [
            // backendUrl may be omitted — bootstrapApp derives it from the browser URL.
            provideAtomicClient({ app: "my-app" }),
            provideAppInitializer(() => bootstrapApp({ createRoutes: true })),
          ],
        };
        \`\`\`
      </Lang>
    </CodeSample>

    \`bootstrapApp()\` resolves the authentication mode, signs the user in if a session already exists, and
    initializes the application's stores before the first view renders — see [Provide a
    client](/atomic-angular/integration/atomic-client) and [Bootstrap the application](/atomic-angular/integration/bootstrap-app)
    for the full contract, including what to do when part of the configuration is only known at runtime.
  </Step>

  <Step>
    ### Authenticate the user [#authenticate-the-user]

    Route \`/login\` and \`/logout\` to \`AuthPageComponent\` — it switches between the credentials form,
    change-password and forgot-password based on the route and the \`mode\` query param — and guard every protected
    route with \`AuthGuard()\`.

    <CodeSample id="start-routes" title="app.routes.ts">
      <Lang value="angular">
        \`\`\`ts title="app.routes.ts"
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
        \`\`\`
      </Lang>
    </CodeSample>

    \`AuthGuard()\` checks the session, loads the signed-in user, and — in \`credentials\` mode — redirects to
    change-password when the session's password has expired; it never guards \`/login\`/\`/logout\` themselves. See
    [Sign In](/atomic-angular/auth/sign-in) for embedding the form outside a full page, and [Authentication
    flows](/atomic-angular/auth/authentication-flows) for how the guard, the interceptor, sign-in and logout fit together
    end to end.
  </Step>

  <Step>
    ### Render a first search screen [#render-a-first-search-screen]

    \`QueryService\` runs the search and exposes the result as a signal; \`<Aggregation>\` renders one facet from that
    same result and turns a click into an applied filter.

    <CodeSample id="start-search" title="search.component.ts">
      <Lang value="angular">
        \`\`\`ts title="search.component.ts"
        import { Component, inject } from "@angular/core";
        import { AggregationComponent, AggregationsStore, QueryService } from "@sinequa/atomic-angular";

        @Component({
          selector: "search-page",
          imports: [AggregationComponent],
          template: \`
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
          \`,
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
        \`\`\`
      </Lang>
    </CodeSample>

    Clicking a value in the "Sources" facet applies a filter to the shared query state (and the URL) — it does not run
    the search: nothing in the library does, so a real page watches the URL or the store and calls
    \`QueryService.search()\` itself, as [Who runs the search](/atomic-angular/results/query#who-runs-the-search) shows. The sample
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
`,a={contents:[{heading:void 0,content:`This walks through the whole path from an empty Angular application to a first authenticated screen showing
search results and a facet. Each step links to the page that covers it in full — this tutorial only shows the
minimum needed to reach the next step.`},{heading:void 0,content:"Minimal application assembles a complete, buildable test application — `ng new`, Tailwind,\nthe galactik styles, translations and a search page — file by file."},{heading:void 0,content:`You need a Sinequa server reachable from the browser, with at least one query web service configured. Nothing
here works against a mock — the client, the guard and the query service all make real HTTP requests.`},{heading:`install`,content:"`@sinequa/atomic-angular` composes two lower-level libraries — `@sinequa/galactik` (presentation) and\n`@sinequa/atomic` (the framework-agnostic client). Both are peer dependencies, alongside `@angular/aria`."},{heading:`install`,content:'`chart.js`/`chartjs-chart-matrix` and `markdown-it` are also peer dependencies, but only needed if you import\nthe Chart.js-based data visualization components (`@sinequa/atomic-angular/charts`) or the\nMarkdown renderer (`@sinequa/atomic-angular/markdown`) —\nskip them otherwise. Up to `@sinequa/atomic-angular` 2.33.0, however, the main entry point still imports\n`markdown-it`: install it whatever you use, or the build fails with `Could not resolve "markdown-it"`.\nLikewise `vanilla-calendar-pro`, with the `@sinequa/atomic-angular/styles/calendar.css`\nstylesheet, is only needed for the custom range of a date facet.'},{heading:`provide-a-client-and-bootstrap-the-application`,content:"Every store, service and component reaches the backend through one client. Registering it and bootstrapping\nthe application are two providers in `app.config.ts`."},{heading:`provide-a-client-and-bootstrap-the-application`,content:`\`bootstrapApp()\` resolves the authentication mode, signs the user in if a session already exists, and
initializes the application's stores before the first view renders — see Provide a
client and Bootstrap the application
for the full contract, including what to do when part of the configuration is only known at runtime.`},{heading:`authenticate-the-user`,content:"Route `/login` and `/logout` to `AuthPageComponent` — it switches between the credentials form,\nchange-password and forgot-password based on the route and the `mode` query param — and guard every protected\nroute with `AuthGuard()`."},{heading:`authenticate-the-user`,content:"`AuthGuard()` checks the session, loads the signed-in user, and — in `credentials` mode — redirects to\nchange-password when the session's password has expired; it never guards `/login`/`/logout` themselves. See\nSign In for embedding the form outside a full page, and Authentication\nflows for how the guard, the interceptor, sign-in and logout fit together\nend to end."},{heading:`render-a-first-search-screen`,content:"`QueryService` runs the search and exposes the result as a signal; `<Aggregation>` renders one facet from that\nsame result and turns a click into an applied filter."},{heading:`render-a-first-search-screen`,content:`Clicking a value in the "Sources" facet applies a filter to the shared query state (and the URL) — it does not run
the search: nothing in the library does, so a real page watches the URL or the store and calls
\`QueryService.search()\` itself, as Who runs the search shows. The sample
above only searches when the input changes. See Filtering
results for facet types, controlled mode and custom item templates, and
Query for paging, running several queries in parallel, and telling a failed request
apart from a genuine zero-match.`},{heading:`whats-next`,content:`How the guard, the interceptor, sign-in and logout fit together end to end.`},{heading:`whats-next`,content:`Facet types, controlled mode, custom item templates, and every input and pitfall in depth.`},{heading:`whats-next`,content:`Configuration resolved at runtime, reading the client without redirecting, and serving a second backend.`},{heading:`whats-next`,content:`Paging, running several queries in parallel, and the result/failure contract in full.`}],headings:[{id:`install`,content:`Install`},{id:`provide-a-client-and-bootstrap-the-application`,content:`Provide a client and bootstrap the application`},{id:`authenticate-the-user`,content:`Authenticate the user`},{id:`render-a-first-search-screen`,content:`Render a first search screen`},{id:`whats-next`,content:`What's next`}]},o=[{depth:3,url:`#install`,title:(0,n.jsx)(n.Fragment,{children:`Install`})},{depth:3,url:`#provide-a-client-and-bootstrap-the-application`,title:(0,n.jsx)(n.Fragment,{children:`Provide a client and bootstrap the application`})},{depth:3,url:`#authenticate-the-user`,title:(0,n.jsx)(n.Fragment,{children:`Authenticate the user`})},{depth:3,url:`#render-a-first-search-screen`,title:(0,n.jsx)(n.Fragment,{children:`Render a first search screen`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,...e.components},{Callout:r,Card:i,Cards:a,CodeSample:o,Lang:s,Step:c,Steps:u}=t;return r||l(`Callout`,!0),i||l(`Card`,!0),a||l(`Cards`,!0),o||l(`CodeSample`,!0),s||l(`Lang`,!0),c||l(`Step`,!0),u||l(`Steps`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.p,{children:`This walks through the whole path from an empty Angular application to a first authenticated screen showing
search results and a facet. Each step links to the page that covers it in full — this tutorial only shows the
minimum needed to reach the next step.`}),`
`,(0,n.jsx)(r,{title:`Want every file in one place?`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.a,{href:`/atomic-angular/minimal-app`,children:`Minimal application`}),` assembles a complete, buildable test application — `,(0,n.jsx)(t.code,{children:`ng new`}),`, Tailwind,
the galactik styles, translations and a search page — file by file.`]})}),`
`,(0,n.jsx)(r,{title:`Prerequisite — a Sinequa server`,children:(0,n.jsx)(t.p,{children:`You need a Sinequa server reachable from the browser, with at least one query web service configured. Nothing
here works against a mock — the client, the guard and the query service all make real HTTP requests.`})}),`
`,(0,n.jsxs)(u,{children:[(0,n.jsxs)(c,{children:[(0,n.jsx)(t.h3,{id:`install`,children:`Install`}),(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular`}),` composes two lower-level libraries — `,(0,n.jsx)(t.code,{children:`@sinequa/galactik`}),` (presentation) and
`,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),` (the framework-agnostic client). Both are peer dependencies, alongside `,(0,n.jsx)(t.code,{children:`@angular/aria`}),`.`]}),(0,n.jsx)(o,{id:`start-install`,title:`Install the library and its peer dependencies`,children:(0,n.jsx)(s,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`terminal`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`npm`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` install`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` @sinequa/atomic-angular`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` @sinequa/atomic`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` @sinequa/galactik`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` @angular/aria`})]})})})})})}),(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`chart.js`}),`/`,(0,n.jsx)(t.code,{children:`chartjs-chart-matrix`}),` and `,(0,n.jsx)(t.code,{children:`markdown-it`}),` are also peer dependencies, but only needed if you import
the Chart.js-based `,(0,n.jsx)(t.a,{href:`/atomic-angular/dataviz`,children:`data visualization components`}),` (`,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular/charts`}),`) or the
`,(0,n.jsx)(t.a,{href:`/atomic-angular/preview/preview-content#render-markdown-conversions`,children:`Markdown renderer`}),` (`,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular/markdown`}),`) —
skip them otherwise. Up to `,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular`}),` 2.33.0, however, the main entry point still imports
`,(0,n.jsx)(t.code,{children:`markdown-it`}),`: install it whatever you use, or the build fails with `,(0,n.jsx)(t.code,{children:`Could not resolve "markdown-it"`}),`.
Likewise `,(0,n.jsx)(t.code,{children:`vanilla-calendar-pro`}),`, with the `,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular/styles/calendar.css`}),`
stylesheet, is only needed for the custom range of a `,(0,n.jsx)(t.a,{href:`/atomic-angular/filters/aggregation-date#set-up-the-calendar`,children:`date facet`}),`.`]})]}),(0,n.jsxs)(c,{children:[(0,n.jsx)(t.h3,{id:`provide-a-client-and-bootstrap-the-application`,children:`Provide a client and bootstrap the application`}),(0,n.jsxs)(t.p,{children:[`Every store, service and component reaches the backend through one client. Registering it and bootstrapping
the application are two providers in `,(0,n.jsx)(t.code,{children:`app.config.ts`}),`.`]}),(0,n.jsx)(o,{id:`start-bootstrap`,title:`app.config.ts`,children:(0,n.jsx)(s,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`app.config.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ApplicationConfig, provideAppInitializer } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { bootstrapApp, provideAtomicClient } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` appConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ApplicationConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  providers: [`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // backendUrl may be omitted — bootstrapApp derives it from the browser URL.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    provideAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ app: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"my-app"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }),`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    provideAppInitializer`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` bootstrapApp`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ createRoutes: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` })),`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ],`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`};`})})]})})})})}),(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`bootstrapApp()`}),` resolves the authentication mode, signs the user in if a session already exists, and
initializes the application's stores before the first view renders — see `,(0,n.jsx)(t.a,{href:`/atomic-angular/integration/atomic-client`,children:`Provide a
client`}),` and `,(0,n.jsx)(t.a,{href:`/atomic-angular/integration/bootstrap-app`,children:`Bootstrap the application`}),`
for the full contract, including what to do when part of the configuration is only known at runtime.`]})]}),(0,n.jsxs)(c,{children:[(0,n.jsx)(t.h3,{id:`authenticate-the-user`,children:`Authenticate the user`}),(0,n.jsxs)(t.p,{children:[`Route `,(0,n.jsx)(t.code,{children:`/login`}),` and `,(0,n.jsx)(t.code,{children:`/logout`}),` to `,(0,n.jsx)(t.code,{children:`AuthPageComponent`}),` — it switches between the credentials form,
change-password and forgot-password based on the route and the `,(0,n.jsx)(t.code,{children:`mode`}),` query param — and guard every protected
route with `,(0,n.jsx)(t.code,{children:`AuthGuard()`}),`.`]}),(0,n.jsx)(o,{id:`start-routes`,title:`app.routes.ts`,children:(0,n.jsx)(s,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`app.routes.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AuthGuard, AuthPageComponent, ErrorComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Routes } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/router"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SearchComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "./search.component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` routes`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Routes`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { path: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"login"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, component: AuthPageComponent },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { path: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"logout"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, component: AuthPageComponent },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { path: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"error"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, component: ErrorComponent },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { path: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"search"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, component: SearchComponent, canActivate: [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`AuthGuard`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()] },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { path: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`""`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, redirectTo: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"search"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, pathMatch: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"full"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`];`})})]})})})})}),(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`AuthGuard()`}),` checks the session, loads the signed-in user, and — in `,(0,n.jsx)(t.code,{children:`credentials`}),` mode — redirects to
change-password when the session's password has expired; it never guards `,(0,n.jsx)(t.code,{children:`/login`}),`/`,(0,n.jsx)(t.code,{children:`/logout`}),` themselves. See
`,(0,n.jsx)(t.a,{href:`/atomic-angular/auth/sign-in`,children:`Sign In`}),` for embedding the form outside a full page, and `,(0,n.jsx)(t.a,{href:`/atomic-angular/auth/authentication-flows`,children:`Authentication
flows`}),` for how the guard, the interceptor, sign-in and logout fit together
end to end.`]})]}),(0,n.jsxs)(c,{children:[(0,n.jsx)(t.h3,{id:`render-a-first-search-screen`,children:`Render a first search screen`}),(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`QueryService`}),` runs the search and exposes the result as a signal; `,(0,n.jsx)(t.code,{children:`<Aggregation>`}),` renders one facet from that
same result and turns a click into an applied filter.`]}),(0,n.jsx)(o,{id:`start-search`,title:`search.component.ts`,children:(0,n.jsx)(s,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`search.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, inject } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AggregationComponent, AggregationsStore, QueryService } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"search-page"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [AggregationComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <input type="search" (change)="search($any($event.target).value)" placeholder="Search…" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <Aggregation name="Sources" column="treepath" [showFiltersCount]="true" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    @if (queryService.failure(); as error) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <p>Search failed: {{ error.message }}</p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    } @else if (queryService.result().rowCount === 0) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <p>No results</p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    } @else {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <ul>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        @for (record of queryService.result().records; track record.id) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <li>{{ record.title }}</li>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </ul>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    }`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SearchComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` queryService`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(QueryService);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` aggregations`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(AggregationsStore);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  constructor`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`search`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`""`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` search`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`text`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // <Aggregation> reads AggregationsStore, not the result: fill it with each answer.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.queryService.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`search`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ text }).`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`subscribe`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`result`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.aggregations.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`update`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(result.aggregations `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`??`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` []));`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),(0,n.jsxs)(t.p,{children:[`Clicking a value in the "Sources" facet applies a filter to the shared query state (and the URL) — it does not run
the search: nothing in the library does, so a real page watches the URL or the store and calls
`,(0,n.jsx)(t.code,{children:`QueryService.search()`}),` itself, as `,(0,n.jsx)(t.a,{href:`/atomic-angular/results/query#who-runs-the-search`,children:`Who runs the search`}),` shows. The sample
above only searches when the input changes. See `,(0,n.jsx)(t.a,{href:`/atomic-angular/filters/aggregation`,children:`Filtering
results`}),` for facet types, controlled mode and custom item templates, and
`,(0,n.jsx)(t.a,{href:`/atomic-angular/results/query`,children:`Query`}),` for paging, running several queries in parallel, and telling a failed request
apart from a genuine zero-match.`]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(a,{children:[(0,n.jsx)(i,{title:`Authentication flows`,href:`/atomic-angular/auth/authentication-flows`,children:(0,n.jsx)(t.p,{children:`How the guard, the interceptor, sign-in and logout fit together end to end.`})}),(0,n.jsx)(i,{title:`Filtering results`,href:`/atomic-angular/filters/aggregation`,children:(0,n.jsx)(t.p,{children:`Facet types, controlled mode, custom item templates, and every input and pitfall in depth.`})}),(0,n.jsx)(i,{title:`Provide a client`,href:`/atomic-angular/integration/atomic-client`,children:(0,n.jsx)(t.p,{children:`Configuration resolved at runtime, reading the client without redirecting, and serving a second backend.`})}),(0,n.jsx)(i,{title:`Query`,href:`/atomic-angular/results/query`,children:(0,n.jsx)(t.p,{children:`Paging, running several queries in parallel, and the result/failure contract in full.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};