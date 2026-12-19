# Adding a page (/mint/customize/adding-a-page)



Adding a page is two mandatory steps. Making it feel like part of the application is five more, spread
across seven files — which is why this page is a checklist rather than prose.

<Callout type="warn" title="No customisation JSON can do this">
  Route building only ever produces the tabs under `/search`. Every step below needs a rebuild. See
  [Routes and tabs](/mint/customize/routes-and-tabs).
</Callout>

## The two mandatory steps [#the-two-mandatory-steps]

<Steps>
  <Step>
    **Create the component** under `src/app/pages/<name>/`. Six page folders already exist as models.

    Path aliases available: `@components`, `@config`, `@pipes`, `@registry`, `@services`, `@utils`. There is
    deliberately **no alias for the page layer** — which is why pages reach sideways with relative paths.
  </Step>

  <Step>
    **Declare the route** in `src/app/routes.ts`, with the guard and a `display` key:

    ```ts title="src/app/routes.ts" partial
    {
      path: "reports",
      component: ReportsPage,
      canActivate: [AuthGuard()],
      data: { display: "pageTitle.reports" }
    }
    ```

    Add `resolve: { queryName: queryNameResolver }` only if the page queries the engine.

    **Order matters**: the table ends with a catch-all redirect to the home page (`/`), and anything after it is
    unreachable.
  </Step>
</Steps>

That is enough for a working, guarded, reachable page. The shell — sidebar, skip link, `<main>` — wraps it
automatically, for every route whose path does not start with `login`, `logout`, `auth` or `error`.

## The optional five [#the-optional-five]

<TypeTable
  type="{
  &#x22;The page title&#x22;: {
    type: &#x22;one call&#x22;,
    description:
      &#x22;Call the application service's setTitle, which prefixes it with the configured application name. Use transloco.selectTranslate rather than the signal helper — the helper resolves against the active scope and returns the key.&#x22;
  },
  &#x22;The translation keys&#x22;: {
    type: &#x22;three files&#x22;,
    description: &#x22;src/assets/i18n/{en,fr,de}.json. Page titles live under pageTitle.*.&#x22;
  },
  &#x22;A sidebar entry&#x22;: {
    type: &#x22;hardcoded&#x22;,
    description:
      &#x22;src/app/shell/sidebar/sidebar-group-navigation.ts, written by hand: an anchor with the sidebarItem directive, a routerLink, an icon and a label, plus its tooltip when the sidebar is collapsed. An entry that opens something instead of going somewhere, like History, is a button that reports aria-expanded.&#x22;
  },
  &#x22;A keyboard shortcut&#x22;: {
    type: &#x22;three places&#x22;,
    description:
      &#x22;Add it to the shortcuts table, register it with the shortcuts service, and put aria-keyshortcuts on the link. The table's own comment explains that all three consumers are fed from it deliberately.&#x22;
  },
  &#x22;Freezing the page between navigations&#x22;: {
    type: &#x22;one data key&#x22;,
    description: &#x22;data: { reuse: true }, read by CustomReuseStrategy. No route uses it by default (it was `/assistant`, no longer shipped).&#x22;
  }
}"
/>

The site map needs nothing: any route carrying `data.display` appears in it automatically. A route without
one is excluded, which is how technical routes opt out.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The new route redirects straight to the home page">
    It was added after the catch-all at the end of the table. Move it up.
  </Accordion>

  <Accordion title="The page renders with no sidebar and no skip links">
    Its path starts with `login`, `logout`, `auth` or `error` — the shell tests for those prefixes and renders
    chromeless. A fifth chromeless route means editing that test.
  </Accordion>

  <Accordion title="`Alt+K` does nothing although the link announces it">
    The shortcut was added to the table but never registered with the shortcuts service. The table's own
    comment names this failure mode, because the three consumers are separate on purpose.
  </Accordion>

  <Accordion title="The application lands on /error instead of your page">
    The likely cause when adding a page is an empty `ROUTE_COMPONENTS`: startup throws
    `No components registered`.

    The good news is that this one is **not** silent — the bootstrap catches it and navigates to `/error`
    with the message as a query parameter, which the error page displays. So read the URL.

    The genuinely silent failure is a different one: an invalid provider configuration, which makes
    `bootstrapApplication` itself reject and lands on a bare static page. See
    [Bootstrap](/mint/core/bootstrap) for where that diagnosis hides.
  </Accordion>

  <Accordion title="The page title shows the translation key">
    The signal helper instead of `selectTranslate`. It captures the active scope, and a page that provides its
    own scope resolves the key in the wrong namespace.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Routing" href="/mint/core/routing">
    The two route tables, and what the library rewrites.
  </Card>

  <Card title="Translations" href="/mint/customize/translations">
    Which i18n files you may edit, and which are regenerated.
  </Card>

  <Card title="Routes and tabs" href="/mint/customize/routes-and-tabs">
    The customisation JSON that cannot do any of this.
  </Card>
</Cards>
