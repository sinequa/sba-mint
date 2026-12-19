import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Cross-cutting services`,description:`Registering your own route components, sending custom audit events, calling a JsonMethod plugin, and reading the route the user navigated away from.`,icon:`Cog`},i=`

## \`ROUTE_COMPONENTS\` — registering components for dynamic routes [#route_components--registering-components-for-dynamic-routes]

<CodeSample id="services-route-components" title="Registering the components bootstrapApp's route creation needs">
  <Lang value="angular">
    \`\`\`ts title="app.config.ts"
    import { ApplicationConfig } from "@angular/core";
    import { ROUTE_COMPONENTS } from "@sinequa/atomic-angular";
    import { AllResultsComponent } from "./all-results.component";
    import { SearchLayoutComponent } from "./search-layout.component";

    export const appConfig: ApplicationConfig = {
      providers: [
        {
          provide: ROUTE_COMPONENTS,
          useValue: [
            { path: "search", component: SearchLayoutComponent, isRoot: true },
            { path: "all", component: AllResultsComponent },
          ],
        },
      ],
    };
    \`\`\`
  </Lang>
</CodeSample>

\`ApplicationService\` (injected internally by [\`bootstrapApp\`](/atomic-angular/integration/bootstrap-app) when \`createRoutes: true\`)
reads this token to know which component renders each tab of the query's \`tabSearch\` configuration, and which
one is the root layout (\`isRoot: true\`) wrapping the whole \`search\` route.

## \`AuditService\` — sending audit events by hand [#auditservice--sending-audit-events-by-hand]

<CodeSample id="services-audit" title="A custom audit event on a user action">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, inject } from "@angular/core";
    import { AuditService } from "@sinequa/atomic-angular";

    @Component({ selector: "sample-component", template: \`\` })
    export class SampleComponent {
      private readonly audit = inject(AuditService);

      protected onExport() {
        this.audit.notify({ type: "Search_Export_Results" });
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

\`notifyDocument(type, doc, resultOrId, parameters?, rfmParameters?)\` is the one most applications reach for
directly — it also listens for the tab losing and regaining visibility right after the call, to notify a
\`Navigation_Return\` event if the user opened the document and came back within a second. \`notify()\` is a no-op
while the client reports no session (\`client.auth.isAuthenticated()\` is false).

## \`JsonMethodPluginService\` — calling a JsonMethod plugin [#jsonmethodpluginservice--calling-a-jsonmethod-plugin]

<CodeSample id="services-json-method-plugin" title="Posting to a custom plugin">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts" partial
    import { JsonMethodPluginService } from "@sinequa/atomic-angular";

    private readonly plugin = inject(JsonMethodPluginService);

    this.plugin.post("myPlugin", { someParam: "value" }).subscribe((result) => { /* ... */ });
    \`\`\`
  </Lang>
</CodeSample>

\`post\`/\`get\` both call the client's own \`http\` transport (\`plugin/<method>\`) rather than Angular's
\`HttpClient\` — a plugin call issued this way is already covered by the client's own request/response handling
(interface language, audit metadata, 401 recovery), with nothing further to register.

## \`NavigationService\` — the URL to return to after sign-in [#navigationservice--the-url-to-return-to-after-sign-in]

<CodeSample id="services-navigation" title="Redirecting back where the user came from">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts" partial
    import { NavigationService } from "@sinequa/atomic-angular";

    private readonly navigation = inject(NavigationService);

    // null while the current URL IS an authentication screen (login, logout, change-password) — never
    // redirect a signed-in user back onto one of those.
    const returnUrl = this.navigation.urlAfterNavigation;
    \`\`\`
  </Lang>
</CodeSample>

\`navigationEnd$\` is the lower-level piece underneath it — an \`Observable<NavigationEnd>\` that also notifies
\`AuditService.notifyRouteChange()\` once per distinct route (query-parameter-only changes on the same route,
which make up most of a search session, do not re-notify).

## Options [#options]

<TypeTable
  type="{
  ROUTE_COMPONENTS: {
    type: &#x22;InjectionToken<ComponentMapping[]>&#x22;,
    description: 'ComponentMapping = { path: string; component: Type<unknown>; isRoot?: boolean }. Defaults to [].',
  },
  &#x22;AuditService.notify(event)&#x22;: { type: &#x22;(event: AuditEvents) => void&#x22;, description: &#x22;The low-level call every other method funnels through.&#x22; },
  &#x22;AuditService.notifyDocument(...)&#x22;: { type: &#x22;(type, doc, resultOrId, parameters?, rfmParameters?) => void&#x22;, description: &#x22;The one most applications call directly.&#x22; },
  &#x22;JsonMethodPluginService.post/get&#x22;: { type: &#x22;(method: string, query, options?) => Observable<any>&#x22;, description: &#x22;options is @sinequa/atomic's RequestOptions, not HttpClient's.&#x22; },
  &#x22;NavigationService.urlAfterNavigation&#x22;: { type: &#x22;string | null&#x22;, description: &#x22;null while the current route is an authentication screen.&#x22; },
  &#x22;NavigationService.navigationEnd$&#x22;: { type: &#x22;Observable<RouterEvent>&#x22;, description: &#x22;Deduped per distinct route, shareReplay(1).&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A route component never renders after createRoutes runs">
    Check its \`path\` was actually registered on \`ROUTE_COMPONENTS\` — \`ApplicationService.createRoutes()\` falls back
    silently to the layout component (\`isRoot: true\`) for any tab whose path has no matching entry, which reads as
    the wrong content rather than an error.
  </Accordion>

  <Accordion title="AppService or PrincipalService can't be found, or are marked deprecated">
    Both live under \`services/deprecated/\` now — \`AppService\` and \`PrincipalService\` are superseded by
    \`AppStore\`/\`PrincipalStore\` (the \`@ngrx/signals\` stores, exported from the same barrel). New code should inject
    the store directly; the deprecated services are kept only for applications not yet migrated.
  </Accordion>
</Accordions>
`,a={contents:[{heading:`route_components--registering-components-for-dynamic-routes`,content:"`ApplicationService` (injected internally by `bootstrapApp` when `createRoutes: true`)\nreads this token to know which component renders each tab of the query's `tabSearch` configuration, and which\none is the root layout (`isRoot: true`) wrapping the whole `search` route."},{heading:`auditservice--sending-audit-events-by-hand`,content:"`notifyDocument(type, doc, resultOrId, parameters?, rfmParameters?)` is the one most applications reach for\ndirectly — it also listens for the tab losing and regaining visibility right after the call, to notify a\n`Navigation_Return` event if the user opened the document and came back within a second. `notify()` is a no-op\nwhile the client reports no session (`client.auth.isAuthenticated()` is false)."},{heading:`jsonmethodpluginservice--calling-a-jsonmethod-plugin`,content:"`post`/`get` both call the client's own `http` transport (`plugin/<method>`) rather than Angular's\n`HttpClient` — a plugin call issued this way is already covered by the client's own request/response handling\n(interface language, audit metadata, 401 recovery), with nothing further to register."},{heading:`navigationservice--the-url-to-return-to-after-sign-in`,content:"`navigationEnd$` is the lower-level piece underneath it — an `Observable<NavigationEnd>` that also notifies\n`AuditService.notifyRouteChange()` once per distinct route (query-parameter-only changes on the same route,\nwhich make up most of a search session, do not re-notify)."},{heading:`options`,content:`<TypeTable
  type="{
  ROUTE_COMPONENTS: {
    type: &#x22;InjectionToken<ComponentMapping[]>&#x22;,
    description: 'ComponentMapping = { path: string; component: Type<unknown>; isRoot?: boolean }. Defaults to [].',
  },
  &#x22;AuditService.notify(event)&#x22;: { type: &#x22;(event: AuditEvents) => void&#x22;, description: &#x22;The low-level call every other method funnels through.&#x22; },
  &#x22;AuditService.notifyDocument(...)&#x22;: { type: &#x22;(type, doc, resultOrId, parameters?, rfmParameters?) => void&#x22;, description: &#x22;The one most applications call directly.&#x22; },
  &#x22;JsonMethodPluginService.post/get&#x22;: { type: &#x22;(method: string, query, options?) => Observable<any>&#x22;, description: &#x22;options is @sinequa/atomic's RequestOptions, not HttpClient's.&#x22; },
  &#x22;NavigationService.urlAfterNavigation&#x22;: { type: &#x22;string | null&#x22;, description: &#x22;null while the current route is an authentication screen.&#x22; },
  &#x22;NavigationService.navigationEnd$&#x22;: { type: &#x22;Observable<RouterEvent>&#x22;, description: &#x22;Deduped per distinct route, shareReplay(1).&#x22; },
}"
/>`},{heading:`pitfalls`,content:"Check its `path` was actually registered on `ROUTE_COMPONENTS` — `ApplicationService.createRoutes()` falls back\nsilently to the layout component (`isRoot: true`) for any tab whose path has no matching entry, which reads as\nthe wrong content rather than an error."},{heading:`pitfalls`,content:"Both live under `services/deprecated/` now — `AppService` and `PrincipalService` are superseded by\n`AppStore`/`PrincipalStore` (the `@ngrx/signals` stores, exported from the same barrel). New code should inject\nthe store directly; the deprecated services are kept only for applications not yet migrated."}],headings:[{id:`route_components--registering-components-for-dynamic-routes`,content:"`ROUTE_COMPONENTS` — registering components for dynamic routes"},{id:`auditservice--sending-audit-events-by-hand`,content:"`AuditService` — sending audit events by hand"},{id:`jsonmethodpluginservice--calling-a-jsonmethod-plugin`,content:"`JsonMethodPluginService` — calling a JsonMethod plugin"},{id:`navigationservice--the-url-to-return-to-after-sign-in`,content:"`NavigationService` — the URL to return to after sign-in"},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`}]},o=[{depth:2,url:`#route_components--registering-components-for-dynamic-routes`,title:(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(`code`,{children:`ROUTE_COMPONENTS`}),` — registering components for dynamic routes`]})},{depth:2,url:`#auditservice--sending-audit-events-by-hand`,title:(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(`code`,{children:`AuditService`}),` — sending audit events by hand`]})},{depth:2,url:`#jsonmethodpluginservice--calling-a-jsonmethod-plugin`,title:(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(`code`,{children:`JsonMethodPluginService`}),` — calling a JsonMethod plugin`]})},{depth:2,url:`#navigationservice--the-url-to-return-to-after-sign-in`,title:(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(`code`,{children:`NavigationService`}),` — the URL to return to after sign-in`]})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,...e.components},{Accordion:r,Accordions:i,CodeSample:a,Lang:o,TypeTable:s}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`CodeSample`,!0),o||l(`Lang`,!0),s||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.h2,{id:`route_components--registering-components-for-dynamic-routes`,children:[(0,n.jsx)(t.code,{children:`ROUTE_COMPONENTS`}),` — registering components for dynamic routes`]}),`
`,(0,n.jsx)(a,{id:`services-route-components`,title:`Registering the components bootstrapApp's route creation needs`,children:(0,n.jsx)(o,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`app.config.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ApplicationConfig } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ROUTE_COMPONENTS } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AllResultsComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "./all-results.component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SearchLayoutComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "./search-layout.component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` appConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ApplicationConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  providers: [`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    {`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      provide: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`ROUTE_COMPONENTS`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      useValue: [`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        { path: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"search"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, component: SearchLayoutComponent, isRoot: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        { path: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"all"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, component: AllResultsComponent },`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      ],`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    },`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ],`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`};`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`ApplicationService`}),` (injected internally by `,(0,n.jsx)(t.a,{href:`/atomic-angular/integration/bootstrap-app`,children:(0,n.jsx)(t.code,{children:`bootstrapApp`})}),` when `,(0,n.jsx)(t.code,{children:`createRoutes: true`}),`)
reads this token to know which component renders each tab of the query's `,(0,n.jsx)(t.code,{children:`tabSearch`}),` configuration, and which
one is the root layout (`,(0,n.jsx)(t.code,{children:`isRoot: true`}),`) wrapping the whole `,(0,n.jsx)(t.code,{children:`search`}),` route.`]}),`
`,(0,n.jsxs)(t.h2,{id:`auditservice--sending-audit-events-by-hand`,children:[(0,n.jsx)(t.code,{children:`AuditService`}),` — sending audit events by hand`]}),`
`,(0,n.jsx)(a,{id:`services-audit`,title:`A custom audit event on a user action`,children:(0,n.jsx)(o,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, inject } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AuditService } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"``"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` })`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` audit`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(AuditService);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` onExport`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.audit.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`notify`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ type: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Search_Export_Results"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`notifyDocument(type, doc, resultOrId, parameters?, rfmParameters?)`}),` is the one most applications reach for
directly — it also listens for the tab losing and regaining visibility right after the call, to notify a
`,(0,n.jsx)(t.code,{children:`Navigation_Return`}),` event if the user opened the document and came back within a second. `,(0,n.jsx)(t.code,{children:`notify()`}),` is a no-op
while the client reports no session (`,(0,n.jsx)(t.code,{children:`client.auth.isAuthenticated()`}),` is false).`]}),`
`,(0,n.jsxs)(t.h2,{id:`jsonmethodpluginservice--calling-a-jsonmethod-plugin`,children:[(0,n.jsx)(t.code,{children:`JsonMethodPluginService`}),` — calling a JsonMethod plugin`]}),`
`,(0,n.jsx)(a,{id:`services-json-method-plugin`,title:`Posting to a custom plugin`,children:(0,n.jsx)(o,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { JsonMethodPluginService } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`private readonly plugin `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(JsonMethodPluginService);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.plugin.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`post`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"myPlugin"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, { someParam: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"value"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }).`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`subscribe`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`((`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`result`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`/* ... */`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`post`}),`/`,(0,n.jsx)(t.code,{children:`get`}),` both call the client's own `,(0,n.jsx)(t.code,{children:`http`}),` transport (`,(0,n.jsx)(t.code,{children:`plugin/<method>`}),`) rather than Angular's
`,(0,n.jsx)(t.code,{children:`HttpClient`}),` — a plugin call issued this way is already covered by the client's own request/response handling
(interface language, audit metadata, 401 recovery), with nothing further to register.`]}),`
`,(0,n.jsxs)(t.h2,{id:`navigationservice--the-url-to-return-to-after-sign-in`,children:[(0,n.jsx)(t.code,{children:`NavigationService`}),` — the URL to return to after sign-in`]}),`
`,(0,n.jsx)(a,{id:`services-navigation`,title:`Redirecting back where the user came from`,children:(0,n.jsx)(o,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { NavigationService } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`private readonly navigation `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(NavigationService);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// null while the current URL IS an authentication screen (login, logout, change-password) — never`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// redirect a signed-in user back onto one of those.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` returnUrl`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.navigation.urlAfterNavigation;`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`navigationEnd$`}),` is the lower-level piece underneath it — an `,(0,n.jsx)(t.code,{children:`Observable<NavigationEnd>`}),` that also notifies
`,(0,n.jsx)(t.code,{children:`AuditService.notifyRouteChange()`}),` once per distinct route (query-parameter-only changes on the same route,
which make up most of a search session, do not re-notify).`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(s,{type:{ROUTE_COMPONENTS:{type:`InjectionToken<ComponentMapping[]>`,description:`ComponentMapping = { path: string; component: Type<unknown>; isRoot?: boolean }. Defaults to [].`},"AuditService.notify(event)":{type:`(event: AuditEvents) => void`,description:`The low-level call every other method funnels through.`},"AuditService.notifyDocument(...)":{type:`(type, doc, resultOrId, parameters?, rfmParameters?) => void`,description:`The one most applications call directly.`},"JsonMethodPluginService.post/get":{type:`(method: string, query, options?) => Observable<any>`,description:`options is @sinequa/atomic's RequestOptions, not HttpClient's.`},"NavigationService.urlAfterNavigation":{type:`string | null`,description:`null while the current route is an authentication screen.`},"NavigationService.navigationEnd$":{type:`Observable<RouterEvent>`,description:`Deduped per distinct route, shareReplay(1).`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`A route component never renders after createRoutes runs`,children:(0,n.jsxs)(t.p,{children:[`Check its `,(0,n.jsx)(t.code,{children:`path`}),` was actually registered on `,(0,n.jsx)(t.code,{children:`ROUTE_COMPONENTS`}),` — `,(0,n.jsx)(t.code,{children:`ApplicationService.createRoutes()`}),` falls back
silently to the layout component (`,(0,n.jsx)(t.code,{children:`isRoot: true`}),`) for any tab whose path has no matching entry, which reads as
the wrong content rather than an error.`]})}),(0,n.jsx)(r,{title:`AppService or PrincipalService can't be found, or are marked deprecated`,children:(0,n.jsxs)(t.p,{children:[`Both live under `,(0,n.jsx)(t.code,{children:`services/deprecated/`}),` now — `,(0,n.jsx)(t.code,{children:`AppService`}),` and `,(0,n.jsx)(t.code,{children:`PrincipalService`}),` are superseded by
`,(0,n.jsx)(t.code,{children:`AppStore`}),`/`,(0,n.jsx)(t.code,{children:`PrincipalStore`}),` (the `,(0,n.jsx)(t.code,{children:`@ngrx/signals`}),` stores, exported from the same barrel). New code should inject
the store directly; the deprecated services are kept only for applications not yet migrated.`]})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};