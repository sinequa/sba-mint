import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Serve a second backend`,description:`Give a route or component subtree its own Sinequa client plus a self-contained copy of the library's stores and services, so two backends never leak into each other.`,icon:`SplitSquareHorizontal`},i=`

\`provideAtomicClient()\` alone is enough at the application root, where the root singletons already resolve to
the right client. A **route or component subtree that targets another backend** needs more: its own client
*and* its own copy of everything that holds per-backend state. \`provideAtomicScope()\` provides both.

## Minimal example [#minimal-example]

<CodeSample id="atomic-scope-basic" title="A route branch served by a second backend">
  <Lang value="angular">
    \`\`\`ts title="app.routes.ts" partial
    import { Routes } from "@angular/router";
    import { provideAtomicScope } from "@sinequa/atomic-angular";

    export const routes: Routes = [
      // The application root — first backend, provided at the application config level.
      { path: "research", loadComponent: () => import("./research/page") },

      // A branch served by a second backend, fully isolated.
      {
        path: "support",
        providers: [
          provideAtomicScope({
            app: "support",
            backendUrl: "https://support.example.com",
            storagePrefix: "support:",
          }),
        ],
        loadComponent: () => import("./support/page"),
      },
    ];
    \`\`\`
  </Lang>
</CodeSample>

Inside the \`support\` branch, \`inject(AppStore)\`, \`inject(QueryService)\`, \`injectAtomicClient()\` — everything
resolves to that scope's own instances, talking to the second backend with its own client. Outside it,
nothing changes. Whether that client also has its own *session* depends on how the two backends are reached: see
[Two clients can still share a session](#pitfalls).

## How it works [#how-it-works]

\`ATOMIC_SCOPED_PROVIDERS\` re-creates 21 providers alongside the client: seven stores, \`UserSettingsPersistence\` (the
helper that tracks whether this scope's settings have been read, which gates writing them back) and thirteen
services. Every one of them is \`providedIn: "root"\`, so a store left at the root would keep the **root** client and
silently read and write the *first* backend from inside the second backend's subtree.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 2479.0180000000014 294.1&#x22; width=&#x22;2479.0180000000014&#x22; height=&#x22;294.1&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
<style>
  
  text { font-family: inherit; }
  svg {
    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */
    --_text:          var(--fg);
    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) 60%, var(--bg)));
    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) 40%, var(--bg)));
    --_text-faint:    color-mix(in srgb, var(--fg) 25%, var(--bg));
    --_line:          var(--line, color-mix(in srgb, var(--fg) 50%, var(--bg)));
    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg)));
    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) 3%, var(--bg)));
    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) 20%, var(--bg)));
    --_group-fill:    var(--bg);
    --_group-hdr:     color-mix(in srgb, var(--fg) 5%, var(--bg));
    --_inner-stroke:  color-mix(in srgb, var(--fg) 12%, var(--bg));
    --_key-badge:     color-mix(in srgb, var(--fg) 10%, var(--bg));
  }
</style>
<defs>
  <marker id=&#x22;arrowhead&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;7&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto&#x22;>
    <polygon points=&#x22;0 0, 8 2.5, 0 5&#x22; fill=&#x22;var(--_arrow)&#x22; stroke=&#x22;var(--_arrow)&#x22; stroke-width=&#x22;0.75&#x22; stroke-linejoin=&#x22;round&#x22; />
  </marker>
  <marker id=&#x22;arrowhead-start&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;1&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto-start-reverse&#x22;>
    <polygon points=&#x22;8 0, 0 2.5, 8 5&#x22; fill=&#x22;var(--_arrow)&#x22; stroke=&#x22;var(--_arrow)&#x22; stroke-width=&#x22;0.75&#x22; stroke-linejoin=&#x22;round&#x22; />
  </marker>
</defs>
<polyline class=&#x22;edge&#x22; data-from=&#x22;Scope&#x22; data-to=&#x22;Client&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;473.5926250000001,44.900000000000006 473.5926250000001,74.9 465.71950000000015,74.9 465.71950000000015,246.10000000000002&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Scope&#x22; data-to=&#x22;Stores&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;473.5926250000001,44.900000000000006 473.5926250000001,74.9 465.71950000000015,74.9 465.71950000000015,104.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Scope&#x22; data-to=&#x22;Services&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;473.5926250000001,44.900000000000006 473.5926250000001,74.9 1705.708500000001,74.9 1705.708500000001,104.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Stores&#x22; data-to=&#x22;Client&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;constructed against&#x22; points=&#x22;465.71950000000015,141.8 465.71950000000015,246.10000000000002&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Services&#x22; data-to=&#x22;Client&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;constructed against&#x22; points=&#x22;1705.708500000001,141.8 1705.708500000001,234.10000000000002 533.4492500000001,234.10000000000002 533.4492500000001,246.10000000000002&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Stores&#x22; data-to=&#x22;Client&#x22; data-label=&#x22;constructed against&#x22;>
  <rect x=&#x22;410.21950000000015&#x22; y=&#x22;172.8&#x22; width=&#x22;110.90800000000003&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;465.67350000000016&#x22; y=&#x22;187.95000000000002&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>constructed against</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Services&#x22; data-to=&#x22;Client&#x22; data-label=&#x22;constructed against&#x22;>
  <rect x=&#x22;1650.208500000001&#x22; y=&#x22;196.8&#x22; width=&#x22;110.90800000000003&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;1705.662500000001&#x22; y=&#x22;211.95000000000002&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>constructed against</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Scope&#x22; data-label=&#x22;provideAtomicScope(config)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;369.6256250000001&#x22; y=&#x22;8&#x22; width=&#x22;207.93399999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;473.5926250000001&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>provideAtomicScope(config)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Client&#x22; data-label=&#x22;atomicClientProvider(config) — the client&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;330.2600000000002&#x22; y=&#x22;246.10000000000002&#x22; width=&#x22;270.9189999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;465.71950000000015&#x22; y=&#x22;264.55&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>atomicClientProvider(config) — the client</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Stores&#x22; data-label=&#x22;AppStore, PrincipalStore, UserSettingsStore, ApplicationStore, AggregationsStore, QueryParamsStore, SelectionStore, UserSettingsPersistence&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;19.039999999999964&#x22; y=&#x22;104.9&#x22; width=&#x22;893.3590000000004&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;465.71950000000015&#x22; y=&#x22;123.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>AppStore, PrincipalStore, UserSettingsStore, ApplicationStore, AggregationsStore, QueryParamsStore, SelectionStore, UserSettingsPersistence</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Services&#x22; data-label=&#x22;ApplicationService, QueryService, AggregationsService, PreviewService, TextChunkService, AuditService, JsonMethodPluginService, ExportService, UserOverrideService, LabelService, AutocompleteService, QueryIntentService, UserProfileService&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;940.3990000000003&#x22; y=&#x22;104.9&#x22; width=&#x22;1530.6190000000013&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;1705.708500000001&#x22; y=&#x22;123.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>ApplicationService, QueryService, AggregationsService, PreviewService, TextChunkService, AuditService, JsonMethodPluginService, ExportService, UserOverrideService, LabelService, AutocompleteService, QueryIntentService, UserProfileService</text>
</g>
</svg>"
  chart="flowchart TD
    Scope[&#x22;provideAtomicScope(config)&#x22;] --> Client[&#x22;atomicClientProvider(config) — the client&#x22;]
    Scope --> Stores[&#x22;AppStore, PrincipalStore, UserSettingsStore, ApplicationStore, AggregationsStore, QueryParamsStore, SelectionStore, UserSettingsPersistence&#x22;]
    Scope --> Services[&#x22;ApplicationService, QueryService, AggregationsService, PreviewService, TextChunkService, AuditService, JsonMethodPluginService, ExportService, UserOverrideService, LabelService, AutocompleteService, QueryIntentService, UserProfileService&#x22;]
    Stores -- &#x22;constructed against&#x22; --> Client
    Services -- &#x22;constructed against&#x22; --> Client"
/>

\`ThemeStore\` is deliberately absent from that list: the theme is a user-interface preference, not backend
state, and both scopes should keep sharing it.

## Prerequisites for a second scope [#prerequisites-for-a-second-scope]

A scope re-creates the stores and services, not the application infrastructure around them. Before adding one:

* **The root must provide \`provideRouter()\` and \`provideTransloco()\`.** The scoped \`QueryParamsStore\`,
  \`ApplicationService\` and \`QueryService\` inject the router, the activated route and \`TranslocoService\` from the
  root; without them the scope fails with a \`NullInjectorError\`.
* **Keep the scopes from fighting over the URL.** \`QueryParamsStore\` writes \`q\`, \`f\`, \`p\`, \`s\`, \`t\`, \`b\` and \`n\` into
  the one browser URL, and there is a single URL for both backends. In the scope that must not own it, pass
  \`{ syncUrl: false }\` to the store mutations (\`patch(params, audit, { syncUrl: false })\`, \`updateFilter\`,
  \`removeFilterByName\`, \`clearFilters\`…) and use \`<applied-filters [syncUrl]="false">\` (and \`[syncUrl]="false"\` on
  the facets): the scope's state is still updated, the URL is left alone.
* **\`bootstrapApp()\` and \`ApplicationService.initialize()\` are application-level.** They sign the user in on the
  root client and, with \`createRoutes\`, rewrite the root router configuration. Call them once, for the root; do not
  call them again from a scope. To load the second backend's configuration, principal and settings into the scope's
  stores, call \`initializeStores({ syncUrl: false })\` on the scope's own \`ApplicationService\` instance.

<CodeSample id="atomic-scope-sync-url" title="A scope that leaves the URL to the root">
  <Lang value="angular">
    \`\`\`ts title="support-search.component.ts" partial
    // inside a component served by provideAtomicScope(...)
    private readonly queryParams = inject(QueryParamsStore);

    search(text: string) {
      this.queryParams.patch({ text }, undefined, { syncUrl: false });
      this.queryService.search();
    }

    // and in its template: <applied-filters [syncUrl]="false" />
    \`\`\`
  </Lang>
</CodeSample>

## Recipes [#recipes]

### Two backends side by side [#two-backends-side-by-side]

Two backends on the same screen is a component-tree question, not a routing one — \`provideAtomicScope()\` also
works in a component's \`providers\`.

<CodeSample id="atomic-scope-side-by-side" title="One panel, one backend">
  <Lang value="angular">
    \`\`\`ts title="support-panel.component.ts"
    import { Component } from "@angular/core";
    import { provideAtomicScope } from "@sinequa/atomic-angular";

    @Component({
      selector: "support-panel",
      providers: [provideAtomicScope({ app: "support", backendUrl: "https://support.example.com", storagePrefix: "support:" })],
      template: \`<results />\`,
    })
    export class SupportPanelComponent {}
    \`\`\`
  </Lang>
</CodeSample>

Each panel then runs its own search, with its own stores, against its own backend. Two instances of the
*same* component cannot be configured differently, though — Angular resolves \`providers\` per component
**type**, before any \`input()\` exists. Write one thin wrapper per backend, each with its own literal
configuration, both delegating to a shared presentational component.

### Composing the provider list yourself [#composing-the-provider-list-yourself]

\`ATOMIC_SCOPED_PROVIDERS\` is exported, for an application that wants to add its own scoped service alongside
the library's.

<CodeSample id="atomic-scope-compose" title="Adding an application-owned scoped service">
  <Lang value="angular">
    \`\`\`ts title="app.routes.ts" partial
    providers: [provideAtomicClient(config), ...ATOMIC_SCOPED_PROVIDERS, MyOwnScopedService]
    \`\`\`
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{
  &#x22;provideAtomicScope(config)&#x22;: {
    type: &#x22;AtomicClientConfig | (() => AtomicClientConfig)&#x22;,
    description: &#x22;An isolated client and the library's stores/services alongside it, as a plain Provider[] (not EnvironmentProviders).&#x22;,
  },
  ATOMIC_SCOPED_PROVIDERS: {
    type: &#x22;Provider[]&#x22;,
    description: &#x22;The provider list alone, for an application composing its own — see Recipes.&#x22;,
  },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A free function inside a scoped subtree hits the wrong backend">
    Anything calling a **free function** (\`fetchQuery()\`, \`login()\`, \`globalConfig.…\`) runs on the default client,
    whatever subtree it sits in — inside a scope, that means querying the *first* backend, silently, since the
    request still succeeds. Audit your own components for those calls; the library's own code never makes them.
  </Accordion>

  <Accordion title="provideAtomicScope() does not compile in a component's providers">
    \`provideAtomicScope()\` deliberately returns a plain \`Provider[]\`, not \`EnvironmentProviders\` — a component's
    \`providers\` is typed \`Provider[]\` and rejects \`EnvironmentProviders\`. \`Route.providers\`,
    \`ApplicationConfig.providers\` and \`createEnvironmentInjector\` all accept
    \`Array<Provider | EnvironmentProviders>\` and flatten nested arrays, so the routing form works either way; only
    the component form depends on this.
  </Accordion>

  <Accordion title="Two clients can still share a session">
    \`storagePrefix\` only namespaces the keys the client writes in **Web Storage**, which holds the CSRF token. It does
    not isolate the session itself: the JSON Web Token lives in an \`HttpOnly\` cookie, and a browser keys a cookie by
    (domain, path, name). Two backends reached through the same host, with the same cookie name and path, therefore
    overwrite each other's session cookie whatever the prefixes say — signing in to one logs the other out.

    Isolation needs disjoint cookies: backends on **distinct hosts**, or **disjoint \`Path\`s** behind a reverse proxy.
    Set a distinct \`storagePrefix\` on top of that, so each client also keeps its own CSRF token — including for the
    default client if the application still uses it alongside a scoped one.
  </Accordion>

  <Accordion title="The scope fails with a NullInjectorError at creation">
    The scope's stores need the router and Transloco of the application root: add \`provideRouter()\` and
    \`provideTransloco()\` there. See [Prerequisites for a second scope](#prerequisites-for-a-second-scope).
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Provide a client" href="/atomic-angular/integration/atomic-client">
    The single-backend case, and the client every scope wraps.
  </Card>

  <Card title="Bootstrap the application" href="/atomic-angular/integration/bootstrap-app">
    Sign the user in and initialize the application's stores before the first view renders.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`provideAtomicClient()` alone is enough at the application root, where the root singletons already resolve to\nthe right client. A **route or component subtree that targets another backend** needs more: its own client\n*and* its own copy of everything that holds per-backend state. `provideAtomicScope()` provides both."},{heading:`minimal-example`,content:"Inside the `support` branch, `inject(AppStore)`, `inject(QueryService)`, `injectAtomicClient()` — everything\nresolves to that scope's own instances, talking to the second backend with its own client. Outside it,\nnothing changes. Whether that client also has its own *session* depends on how the two backends are reached: see\nTwo clients can still share a session."},{heading:`how-it-works`,content:"`ATOMIC_SCOPED_PROVIDERS` re-creates 21 providers alongside the client: seven stores, `UserSettingsPersistence` (the\nhelper that tracks whether this scope's settings have been read, which gates writing them back) and thirteen\nservices. Every one of them is `providedIn: \"root\"`, so a store left at the root would keep the **root** client and\nsilently read and write the *first* backend from inside the second backend's subtree."},{heading:`how-it-works`,content:"`ThemeStore` is deliberately absent from that list: the theme is a user-interface preference, not backend\nstate, and both scopes should keep sharing it."},{heading:`prerequisites-for-a-second-scope`,content:`A scope re-creates the stores and services, not the application infrastructure around them. Before adding one:`},{heading:`prerequisites-for-a-second-scope`,content:"**The root must provide `provideRouter()` and `provideTransloco()`.** The scoped `QueryParamsStore`,\n`ApplicationService` and `QueryService` inject the router, the activated route and `TranslocoService` from the\nroot; without them the scope fails with a `NullInjectorError`."},{heading:`prerequisites-for-a-second-scope`,content:'**Keep the scopes from fighting over the URL.** `QueryParamsStore` writes `q`, `f`, `p`, `s`, `t`, `b` and `n` into\nthe one browser URL, and there is a single URL for both backends. In the scope that must not own it, pass\n`{ syncUrl: false }` to the store mutations (`patch(params, audit, { syncUrl: false })`, `updateFilter`,\n`removeFilterByName`, `clearFilters`…) and use `<applied-filters [syncUrl]="false">` (and `[syncUrl]="false"` on\nthe facets): the scope\'s state is still updated, the URL is left alone.'},{heading:`prerequisites-for-a-second-scope`,content:"**`bootstrapApp()` and `ApplicationService.initialize()` are application-level.** They sign the user in on the\nroot client and, with `createRoutes`, rewrite the root router configuration. Call them once, for the root; do not\ncall them again from a scope. To load the second backend's configuration, principal and settings into the scope's\nstores, call `initializeStores({ syncUrl: false })` on the scope's own `ApplicationService` instance."},{heading:`two-backends-side-by-side`,content:"Two backends on the same screen is a component-tree question, not a routing one — `provideAtomicScope()` also\nworks in a component's `providers`."},{heading:`two-backends-side-by-side`,content:"Each panel then runs its own search, with its own stores, against its own backend. Two instances of the\n*same* component cannot be configured differently, though — Angular resolves `providers` per component\n**type**, before any `input()` exists. Write one thin wrapper per backend, each with its own literal\nconfiguration, both delegating to a shared presentational component."},{heading:`composing-the-provider-list-yourself`,content:"`ATOMIC_SCOPED_PROVIDERS` is exported, for an application that wants to add its own scoped service alongside\nthe library's."},{heading:`options`,content:`<TypeTable
  type="{
  &#x22;provideAtomicScope(config)&#x22;: {
    type: &#x22;AtomicClientConfig | (() => AtomicClientConfig)&#x22;,
    description: &#x22;An isolated client and the library's stores/services alongside it, as a plain Provider[] (not EnvironmentProviders).&#x22;,
  },
  ATOMIC_SCOPED_PROVIDERS: {
    type: &#x22;Provider[]&#x22;,
    description: &#x22;The provider list alone, for an application composing its own — see Recipes.&#x22;,
  },
}"
/>`},{heading:`pitfalls`,content:"Anything calling a **free function** (`fetchQuery()`, `login()`, `globalConfig.…`) runs on the default client,\nwhatever subtree it sits in — inside a scope, that means querying the *first* backend, silently, since the\nrequest still succeeds. Audit your own components for those calls; the library's own code never makes them."},{heading:`pitfalls`,content:"`provideAtomicScope()` deliberately returns a plain `Provider[]`, not `EnvironmentProviders` — a component's\n`providers` is typed `Provider[]` and rejects `EnvironmentProviders`. `Route.providers`,\n`ApplicationConfig.providers` and `createEnvironmentInjector` all accept\n`Array<Provider | EnvironmentProviders>` and flatten nested arrays, so the routing form works either way; only\nthe component form depends on this."},{heading:`pitfalls`,content:"`storagePrefix` only namespaces the keys the client writes in **Web Storage**, which holds the CSRF token. It does\nnot isolate the session itself: the JSON Web Token lives in an `HttpOnly` cookie, and a browser keys a cookie by\n(domain, path, name). Two backends reached through the same host, with the same cookie name and path, therefore\noverwrite each other's session cookie whatever the prefixes say — signing in to one logs the other out."},{heading:`pitfalls`,content:"Isolation needs disjoint cookies: backends on **distinct hosts**, or **disjoint `Path`s** behind a reverse proxy.\nSet a distinct `storagePrefix` on top of that, so each client also keeps its own CSRF token — including for the\ndefault client if the application still uses it alongside a scoped one."},{heading:`pitfalls`,content:"The scope's stores need the router and Transloco of the application root: add `provideRouter()` and\n`provideTransloco()` there. See Prerequisites for a second scope."},{heading:`whats-next`,content:`The single-backend case, and the client every scope wraps.`},{heading:`whats-next`,content:`Sign the user in and initialize the application's stores before the first view renders.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`prerequisites-for-a-second-scope`,content:`Prerequisites for a second scope`},{id:`recipes`,content:`Recipes`},{id:`two-backends-side-by-side`,content:`Two backends side by side`},{id:`composing-the-provider-list-yourself`,content:`Composing the provider list yourself`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#prerequisites-for-a-second-scope`,title:(0,n.jsx)(n.Fragment,{children:`Prerequisites for a second scope`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#two-backends-side-by-side`,title:(0,n.jsx)(n.Fragment,{children:`Two backends side by side`})},{depth:3,url:`#composing-the-provider-list-yourself`,title:(0,n.jsx)(n.Fragment,{children:`Composing the provider list yourself`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`provideAtomicClient()`}),` alone is enough at the application root, where the root singletons already resolve to
the right client. A `,(0,n.jsx)(t.strong,{children:`route or component subtree that targets another backend`}),` needs more: its own client
`,(0,n.jsx)(t.em,{children:`and`}),` its own copy of everything that holds per-backend state. `,(0,n.jsx)(t.code,{children:`provideAtomicScope()`}),` provides both.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`atomic-scope-basic`,title:`A route branch served by a second backend`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`app.routes.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Routes } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/router"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { provideAtomicScope } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` routes`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Routes`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // The application root — first backend, provided at the application config level.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { path: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"research"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`loadComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"./research/page"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) },`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // A branch served by a second backend, fully isolated.`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  {`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    path: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"support"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    providers: [`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`      provideAtomicScope`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        app: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"support"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        backendUrl: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"https://support.example.com"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        storagePrefix: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"support:"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      }),`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    ],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    loadComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"./support/page"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`),`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  },`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`];`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Inside the `,(0,n.jsx)(t.code,{children:`support`}),` branch, `,(0,n.jsx)(t.code,{children:`inject(AppStore)`}),`, `,(0,n.jsx)(t.code,{children:`inject(QueryService)`}),`, `,(0,n.jsx)(t.code,{children:`injectAtomicClient()`}),` — everything
resolves to that scope's own instances, talking to the second backend with its own client. Outside it,
nothing changes. Whether that client also has its own `,(0,n.jsx)(t.em,{children:`session`}),` depends on how the two backends are reached: see
`,(0,n.jsx)(t.a,{href:`#pitfalls`,children:`Two clients can still share a session`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`ATOMIC_SCOPED_PROVIDERS`}),` re-creates 21 providers alongside the client: seven stores, `,(0,n.jsx)(t.code,{children:`UserSettingsPersistence`}),` (the
helper that tracks whether this scope's settings have been read, which gates writing them back) and thirteen
services. Every one of them is `,(0,n.jsx)(t.code,{children:`providedIn: "root"`}),`, so a store left at the root would keep the `,(0,n.jsx)(t.strong,{children:`root`}),` client and
silently read and write the `,(0,n.jsx)(t.em,{children:`first`}),` backend from inside the second backend's subtree.`]}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2479.0180000000014 294.1" width="2479.0180000000014" height="294.1" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
<style>
  
  text { font-family: inherit; }
  svg {
    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */
    --_text:          var(--fg);
    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) 60%, var(--bg)));
    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) 40%, var(--bg)));
    --_text-faint:    color-mix(in srgb, var(--fg) 25%, var(--bg));
    --_line:          var(--line, color-mix(in srgb, var(--fg) 50%, var(--bg)));
    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg)));
    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) 3%, var(--bg)));
    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) 20%, var(--bg)));
    --_group-fill:    var(--bg);
    --_group-hdr:     color-mix(in srgb, var(--fg) 5%, var(--bg));
    --_inner-stroke:  color-mix(in srgb, var(--fg) 12%, var(--bg));
    --_key-badge:     color-mix(in srgb, var(--fg) 10%, var(--bg));
  }
</style>
<defs>
  <marker id="arrowhead" markerWidth="8" markerHeight="5" refX="7" refY="2.5" orient="auto">
    <polygon points="0 0, 8 2.5, 0 5" fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="0.75" stroke-linejoin="round" />
  </marker>
  <marker id="arrowhead-start" markerWidth="8" markerHeight="5" refX="1" refY="2.5" orient="auto-start-reverse">
    <polygon points="8 0, 0 2.5, 8 5" fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="0.75" stroke-linejoin="round" />
  </marker>
</defs>
<polyline class="edge" data-from="Scope" data-to="Client" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="473.5926250000001,44.900000000000006 473.5926250000001,74.9 465.71950000000015,74.9 465.71950000000015,246.10000000000002" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Scope" data-to="Stores" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="473.5926250000001,44.900000000000006 473.5926250000001,74.9 465.71950000000015,74.9 465.71950000000015,104.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Scope" data-to="Services" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="473.5926250000001,44.900000000000006 473.5926250000001,74.9 1705.708500000001,74.9 1705.708500000001,104.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Stores" data-to="Client" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="constructed against" points="465.71950000000015,141.8 465.71950000000015,246.10000000000002" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Services" data-to="Client" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="constructed against" points="1705.708500000001,141.8 1705.708500000001,234.10000000000002 533.4492500000001,234.10000000000002 533.4492500000001,246.10000000000002" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Stores" data-to="Client" data-label="constructed against">
  <rect x="410.21950000000015" y="172.8" width="110.90800000000003" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="465.67350000000016" y="187.95000000000002" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">constructed against</text>
</g>
<g class="edge-label" data-from="Services" data-to="Client" data-label="constructed against">
  <rect x="1650.208500000001" y="196.8" width="110.90800000000003" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="1705.662500000001" y="211.95000000000002" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">constructed against</text>
</g>
<g class="node" data-id="Scope" data-label="provideAtomicScope(config)" data-shape="rectangle">
  <rect x="369.6256250000001" y="8" width="207.93399999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="473.5926250000001" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">provideAtomicScope(config)</text>
</g>
<g class="node" data-id="Client" data-label="atomicClientProvider(config) — the client" data-shape="rectangle">
  <rect x="330.2600000000002" y="246.10000000000002" width="270.9189999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="465.71950000000015" y="264.55" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">atomicClientProvider(config) — the client</text>
</g>
<g class="node" data-id="Stores" data-label="AppStore, PrincipalStore, UserSettingsStore, ApplicationStore, AggregationsStore, QueryParamsStore, SelectionStore, UserSettingsPersistence" data-shape="rectangle">
  <rect x="19.039999999999964" y="104.9" width="893.3590000000004" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="465.71950000000015" y="123.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">AppStore, PrincipalStore, UserSettingsStore, ApplicationStore, AggregationsStore, QueryParamsStore, SelectionStore, UserSettingsPersistence</text>
</g>
<g class="node" data-id="Services" data-label="ApplicationService, QueryService, AggregationsService, PreviewService, TextChunkService, AuditService, JsonMethodPluginService, ExportService, UserOverrideService, LabelService, AutocompleteService, QueryIntentService, UserProfileService" data-shape="rectangle">
  <rect x="940.3990000000003" y="104.9" width="1530.6190000000013" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="1705.708500000001" y="123.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">ApplicationService, QueryService, AggregationsService, PreviewService, TextChunkService, AuditService, JsonMethodPluginService, ExportService, UserOverrideService, LabelService, AutocompleteService, QueryIntentService, UserProfileService</text>
</g>
</svg>`,chart:`flowchart TD
    Scope["provideAtomicScope(config)"] --> Client["atomicClientProvider(config) — the client"]
    Scope --> Stores["AppStore, PrincipalStore, UserSettingsStore, ApplicationStore, AggregationsStore, QueryParamsStore, SelectionStore, UserSettingsPersistence"]
    Scope --> Services["ApplicationService, QueryService, AggregationsService, PreviewService, TextChunkService, AuditService, JsonMethodPluginService, ExportService, UserOverrideService, LabelService, AutocompleteService, QueryIntentService, UserProfileService"]
    Stores -- "constructed against" --> Client
    Services -- "constructed against" --> Client`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`ThemeStore`}),` is deliberately absent from that list: the theme is a user-interface preference, not backend
state, and both scopes should keep sharing it.`]}),`
`,(0,n.jsx)(t.h2,{id:`prerequisites-for-a-second-scope`,children:`Prerequisites for a second scope`}),`
`,(0,n.jsx)(t.p,{children:`A scope re-creates the stores and services, not the application infrastructure around them. Before adding one:`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsxs)(t.strong,{children:[`The root must provide `,(0,n.jsx)(t.code,{children:`provideRouter()`}),` and `,(0,n.jsx)(t.code,{children:`provideTransloco()`}),`.`]}),` The scoped `,(0,n.jsx)(t.code,{children:`QueryParamsStore`}),`,
`,(0,n.jsx)(t.code,{children:`ApplicationService`}),` and `,(0,n.jsx)(t.code,{children:`QueryService`}),` inject the router, the activated route and `,(0,n.jsx)(t.code,{children:`TranslocoService`}),` from the
root; without them the scope fails with a `,(0,n.jsx)(t.code,{children:`NullInjectorError`}),`.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Keep the scopes from fighting over the URL.`}),` `,(0,n.jsx)(t.code,{children:`QueryParamsStore`}),` writes `,(0,n.jsx)(t.code,{children:`q`}),`, `,(0,n.jsx)(t.code,{children:`f`}),`, `,(0,n.jsx)(t.code,{children:`p`}),`, `,(0,n.jsx)(t.code,{children:`s`}),`, `,(0,n.jsx)(t.code,{children:`t`}),`, `,(0,n.jsx)(t.code,{children:`b`}),` and `,(0,n.jsx)(t.code,{children:`n`}),` into
the one browser URL, and there is a single URL for both backends. In the scope that must not own it, pass
`,(0,n.jsx)(t.code,{children:`{ syncUrl: false }`}),` to the store mutations (`,(0,n.jsx)(t.code,{children:`patch(params, audit, { syncUrl: false })`}),`, `,(0,n.jsx)(t.code,{children:`updateFilter`}),`,
`,(0,n.jsx)(t.code,{children:`removeFilterByName`}),`, `,(0,n.jsx)(t.code,{children:`clearFilters`}),`…) and use `,(0,n.jsx)(t.code,{children:`<applied-filters [syncUrl]="false">`}),` (and `,(0,n.jsx)(t.code,{children:`[syncUrl]="false"`}),` on
the facets): the scope's state is still updated, the URL is left alone.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsxs)(t.strong,{children:[(0,n.jsx)(t.code,{children:`bootstrapApp()`}),` and `,(0,n.jsx)(t.code,{children:`ApplicationService.initialize()`}),` are application-level.`]}),` They sign the user in on the
root client and, with `,(0,n.jsx)(t.code,{children:`createRoutes`}),`, rewrite the root router configuration. Call them once, for the root; do not
call them again from a scope. To load the second backend's configuration, principal and settings into the scope's
stores, call `,(0,n.jsx)(t.code,{children:`initializeStores({ syncUrl: false })`}),` on the scope's own `,(0,n.jsx)(t.code,{children:`ApplicationService`}),` instance.`]}),`
`]}),`
`,(0,n.jsx)(s,{id:`atomic-scope-sync-url`,title:`A scope that leaves the URL to the root`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`support-search.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// inside a component served by provideAtomicScope(...)`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`private readonly queryParams `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(QueryParamsStore);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`search`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(text: string) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`  this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.queryParams.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`patch`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ text }, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, { syncUrl: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`  this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.queryService.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`search`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// and in its template: <applied-filters [syncUrl]="false" />`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`two-backends-side-by-side`,children:`Two backends side by side`}),`
`,(0,n.jsxs)(t.p,{children:[`Two backends on the same screen is a component-tree question, not a routing one — `,(0,n.jsx)(t.code,{children:`provideAtomicScope()`}),` also
works in a component's `,(0,n.jsx)(t.code,{children:`providers`}),`.`]}),`
`,(0,n.jsx)(s,{id:`atomic-scope-side-by-side`,title:`One panel, one backend`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`support-panel.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { provideAtomicScope } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"support-panel"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  providers: [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`provideAtomicScope`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ app: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"support"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, backendUrl: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"https://support.example.com"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, storagePrefix: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"support:"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` })],`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`<results />`"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SupportPanelComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Each panel then runs its own search, with its own stores, against its own backend. Two instances of the
`,(0,n.jsx)(t.em,{children:`same`}),` component cannot be configured differently, though — Angular resolves `,(0,n.jsx)(t.code,{children:`providers`}),` per component
`,(0,n.jsx)(t.strong,{children:`type`}),`, before any `,(0,n.jsx)(t.code,{children:`input()`}),` exists. Write one thin wrapper per backend, each with its own literal
configuration, both delegating to a shared presentational component.`]}),`
`,(0,n.jsx)(t.h3,{id:`composing-the-provider-list-yourself`,children:`Composing the provider list yourself`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`ATOMIC_SCOPED_PROVIDERS`}),` is exported, for an application that wants to add its own scoped service alongside
the library's.`]}),`
`,(0,n.jsx)(s,{id:`atomic-scope-compose`,title:`Adding an application-owned scoped service`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`app.routes.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`providers`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`provideAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(config), `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`...`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`ATOMIC_SCOPED_PROVIDERS`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, MyOwnScopedService]`})]})})})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{"provideAtomicScope(config)":{type:`AtomicClientConfig | (() => AtomicClientConfig)`,description:`An isolated client and the library's stores/services alongside it, as a plain Provider[] (not EnvironmentProviders).`},ATOMIC_SCOPED_PROVIDERS:{type:`Provider[]`,description:`The provider list alone, for an application composing its own — see Recipes.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`A free function inside a scoped subtree hits the wrong backend`,children:(0,n.jsxs)(t.p,{children:[`Anything calling a `,(0,n.jsx)(t.strong,{children:`free function`}),` (`,(0,n.jsx)(t.code,{children:`fetchQuery()`}),`, `,(0,n.jsx)(t.code,{children:`login()`}),`, `,(0,n.jsx)(t.code,{children:`globalConfig.…`}),`) runs on the default client,
whatever subtree it sits in — inside a scope, that means querying the `,(0,n.jsx)(t.em,{children:`first`}),` backend, silently, since the
request still succeeds. Audit your own components for those calls; the library's own code never makes them.`]})}),(0,n.jsx)(r,{title:`provideAtomicScope() does not compile in a component's providers`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`provideAtomicScope()`}),` deliberately returns a plain `,(0,n.jsx)(t.code,{children:`Provider[]`}),`, not `,(0,n.jsx)(t.code,{children:`EnvironmentProviders`}),` — a component's
`,(0,n.jsx)(t.code,{children:`providers`}),` is typed `,(0,n.jsx)(t.code,{children:`Provider[]`}),` and rejects `,(0,n.jsx)(t.code,{children:`EnvironmentProviders`}),`. `,(0,n.jsx)(t.code,{children:`Route.providers`}),`,
`,(0,n.jsx)(t.code,{children:`ApplicationConfig.providers`}),` and `,(0,n.jsx)(t.code,{children:`createEnvironmentInjector`}),` all accept
`,(0,n.jsx)(t.code,{children:`Array<Provider | EnvironmentProviders>`}),` and flatten nested arrays, so the routing form works either way; only
the component form depends on this.`]})}),(0,n.jsxs)(r,{title:`Two clients can still share a session`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`storagePrefix`}),` only namespaces the keys the client writes in `,(0,n.jsx)(t.strong,{children:`Web Storage`}),`, which holds the CSRF token. It does
not isolate the session itself: the JSON Web Token lives in an `,(0,n.jsx)(t.code,{children:`HttpOnly`}),` cookie, and a browser keys a cookie by
(domain, path, name). Two backends reached through the same host, with the same cookie name and path, therefore
overwrite each other's session cookie whatever the prefixes say — signing in to one logs the other out.`]}),(0,n.jsxs)(t.p,{children:[`Isolation needs disjoint cookies: backends on `,(0,n.jsx)(t.strong,{children:`distinct hosts`}),`, or `,(0,n.jsxs)(t.strong,{children:[`disjoint `,(0,n.jsx)(t.code,{children:`Path`}),`s`]}),` behind a reverse proxy.
Set a distinct `,(0,n.jsx)(t.code,{children:`storagePrefix`}),` on top of that, so each client also keeps its own CSRF token — including for the
default client if the application still uses it alongside a scoped one.`]})]}),(0,n.jsx)(r,{title:`The scope fails with a NullInjectorError at creation`,children:(0,n.jsxs)(t.p,{children:[`The scope's stores need the router and Transloco of the application root: add `,(0,n.jsx)(t.code,{children:`provideRouter()`}),` and
`,(0,n.jsx)(t.code,{children:`provideTransloco()`}),` there. See `,(0,n.jsx)(t.a,{href:`#prerequisites-for-a-second-scope`,children:`Prerequisites for a second scope`}),`.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`Provide a client`,href:`/atomic-angular/integration/atomic-client`,children:(0,n.jsx)(t.p,{children:`The single-backend case, and the client every scope wraps.`})}),(0,n.jsx)(a,{title:`Bootstrap the application`,href:`/atomic-angular/integration/bootstrap-app`,children:(0,n.jsx)(t.p,{children:`Sign the user in and initialize the application's stores before the first view renders.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};