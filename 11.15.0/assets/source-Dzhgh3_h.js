import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Bootstrap`,description:`The startup sequence in the order it actually runs, what blocks the first render, the three things that re-run it, and where a failure lands.`,icon:`Power`},i=`

Startup is one blocking initialiser, and everything it does is finished before a single component
exists. That is the fact that explains most startup symptoms: if something is missing at first paint,
the cause is upstream of rendering.

## Two phases, not one [#two-phases-not-one]

Angular runs **environment** initialisers first, then awaits all **application** initialisers as a group.
Mint uses both, and which side a provider is on decides what it can protect.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 404.7379999999998 395.6&#x22; width=&#x22;404.7379999999998&#x22; height=&#x22;395.6&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;202.3689999999999,44.900000000000006 202.3689999999999,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;202.3689999999999,129.8 202.3689999999999,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;202.3689999999999,214.70000000000002 202.3689999999999,238.70000000000005 135.9014999999999,238.70000000000005 135.9014999999999,262.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;E&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;202.3689999999999,214.70000000000002 202.3689999999999,238.70000000000005 268.8364999999999,238.70000000000005 268.8364999999999,262.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D&#x22; data-to=&#x22;F&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;135.9014999999999,299.6 135.9014999999999,323.6 202.3689999999999,323.6 202.3689999999999,347.6&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;E&#x22; data-to=&#x22;F&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;268.8364999999999,299.6 268.8364999999999,323.6 202.3689999999999,323.6 202.3689999999999,347.6&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;environment initialisers&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;113.59249999999987&#x22; y=&#x22;8&#x22; width=&#x22;177.55300000000003&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;202.3689999999999&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>environment initialisers</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;keyboard shortcuts, toasts, notifications, the agent renderer&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;92.9&#x22; width=&#x22;388.7379999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;202.3689999999999&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>keyboard shortcuts, toasts, notifications, the agent renderer</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;application initialisers&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;118.03849999999987&#x22; y=&#x22;177.8&#x22; width=&#x22;168.66100000000003&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;202.3689999999999&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>application initialisers</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;bootstrapApp&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;74.91249999999991&#x22; y=&#x22;262.70000000000005&#x22; width=&#x22;121.978&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;135.9014999999999&#x22; y=&#x22;281.15000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>bootstrapApp</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;callable&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;224.89049999999992&#x22; y=&#x22;262.70000000000005&#x22; width=&#x22;87.892&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;268.8364999999999&#x22; y=&#x22;281.15000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>callable</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;F&#x22; data-label=&#x22;the first render&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;138.41599999999988&#x22; y=&#x22;347.6&#x22; width=&#x22;127.906&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;202.3689999999999&#x22; y=&#x22;366.05&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>the first render</text>
</g>
</svg>"
  chart="flowchart TD
  A[&#x22;environment initialisers&#x22;] --> B[&#x22;keyboard shortcuts, toasts, notifications, the agent renderer&#x22;]
  B --> C[&#x22;application initialisers&#x22;]
  C --> D[&#x22;bootstrapApp&#x22;]
  C --> E[&#x22;callable&#x22;]
  D --> F[&#x22;the first render&#x22;]
  E --> F"
/>

Toasts and notifications are installed **eagerly, in the environment phase**, and the comment beside them
says why: nothing must be able to fail before the channel that reports failures exists. That ordering is
load-bearing, not stylistic.

## What \`bootstrapApp\` does, in order [#what-bootstrapapp-does-in-order]

<Steps>
  <Step>
    **Configure the client**

     with 

    \`createRoutes\`

    .
  </Step>

  <Step>
    **Bind the UI language**

     to Transloco's language changes — a subscription, so it keeps following.
  </Step>

  <Step>
    **Install the 401 recovery hook**

     on the client.
  </Step>

  <Step>
    **Await \`initializeConfig()\`**

     — the pre-login exchange that settles the authentication mode.
  </Step>

  <Step>
    **Inject the application service**

    , after that await and not before.
  </Step>

  <Step>
    **Await \`signIn()\`**

    .
  </Step>

  <Step>
    **Await \`initialize()\`**

     — the application configuration, the principal, the user settings, and route building.
  </Step>
</Steps>

Two of those steps are ordered for a reason worth knowing.

**Configuring the client first** matters because the credentials sign-in form reads \`createRoutes\` back
off the client configuration, with a default of \`false\` — while the bootstrap passes \`true\`. Without that
early configure, logging in with credentials would build no routes at all.

**Injecting the application service after the await** matters because injecting it earlier would
construct the stores before the backend URL is set.

<Callout type="warn" title="\`ROUTE_COMPONENTS\` is a precondition, not an option">
  The comment beside it reads like a customisation point — *use it if you want a different component*. In
  fact route building **throws** on an empty list, so clearing it fails the bootstrap outright. And the
  search component entry is overwritten unconditionally, so overriding that one does nothing.
</Callout>

## What re-runs initialisation [#what-re-runs-initialisation]

Three things, all inside the library, none of them in Mint:

* signing in with credentials,
* changing a password,
* **overriding the user** (impersonation).

All three re-run \`initialize()\` — so the application configuration, the user settings and the route table
are all rebuilt without a page reload. That is exactly why the theme and title effects in
\`app.component.ts\` are reactive rather than one-shot: a sign-out followed by a sign-in never reloads the
page.

## Where a failure lands [#where-a-failure-lands]

<TypeTable
  type="{
  &#x22;initializeConfig() fails&#x22;: {
    type: &#x22;/error&#x22;,
    description: &#x22;Navigates to the error route with the message as a query parameter.&#x22;
  },
  &#x22;signIn() fails&#x22;: {
    type: &#x22;it navigates itself&#x22;,
    description:
      &#x22;The bootstrap's own catch does nothing here, but signIn does not need it: it redirects to /login with a return URL in credentials mode and on a 401, and to /error with the message for any other failure. An SSO re-authentication either reloads the page or goes to /error.&#x22;
  },
  &#x22;initialize() fails&#x22;: {
    type: &#x22;/error&#x22;,
    description: &#x22;Same as the first.&#x22;
  },
  &#x22;the failure precedes Angular&#x22;: {
    type: &#x22;a static page&#x22;,
    description:
      &#x22;The entry point catches it and redirects to a static 500 page. The diagnosis is written to localStorage on the way — see the pitfalls, because nothing reads it.&#x22;
  }
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The client's logo never appears on the login or error page">
    Both of those are reached *before* \`initialize()\` has run, and \`initialize()\` is what reads the \`general\`
    admin JSON and writes the logo custom properties onto \`<html>\`. Until then the built-in Sinequa
    fallbacks apply.

    Not a bug, but it does mean branding cannot be verified from the login screen.
  </Accordion>

  <Accordion title="The application lands on a bare static page that says nothing useful">
    Distinguish two failures, because only one of them is silent.

    **A failure inside the startup sequence** — including an empty \`ROUTE_COMPONENTS\` — is caught and routed
    to the application's own \`/error\` route **with the message as a query parameter**, and the error page
    displays it. Nothing is hidden.

    **A failure of \`bootstrapApplication\` itself** — an invalid provider configuration, before any of that
    runs — is the silent one. The entry point writes the diagnosis to \`localStorage\` under \`errorMessage\` and
    redirects to a static page. &#x2A;*Nothing reads that key.** The only reader ever written lives in a different
    static page that is no longer the redirect target, and the page that *is* the target ends with an empty
    \`<script>\` tag, the vestige of that reader.

    So on the static page, open the developer tools and read \`localStorage\` — it is never displayed and never
    cleared.
  </Accordion>

  <Accordion title="\`src/config/bootstrap-new-app.ts\` looks like the startup path and is dead">
    It is exported and imported by nobody. It duplicates the entry point's logic and diverges from it — it
    redirects to a different static page. Fixing a startup problem there produces no change at runtime,
    which is a very confusing hour.
  </Accordion>

  <Accordion title="\`ng build --configuration insight\` fails">
    \`angular.json\` declares that configuration and points it at an environment file and a proxy
    configuration, neither of which exists in the repository. Either the files are missing or the
    configuration should be removed.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Configuration and state" href="/mint/core/configuration">
    What \`initializeConfig\` settles, and where the result lives.
  </Card>

  <Card title="Routing" href="/mint/core/routing">
    What \`initialize()\` does to the route table.
  </Card>

  <Card title="Errors" href="/mint/core/errors">
    The three exits above, and everything downstream of them.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`Startup is one blocking initialiser, and everything it does is finished before a single component
exists. That is the fact that explains most startup symptoms: if something is missing at first paint,
the cause is upstream of rendering.`},{heading:`two-phases-not-one`,content:`Angular runs **environment** initialisers first, then awaits all **application** initialisers as a group.
Mint uses both, and which side a provider is on decides what it can protect.`},{heading:`two-phases-not-one`,content:`Toasts and notifications are installed **eagerly, in the environment phase**, and the comment beside them
says why: nothing must be able to fail before the channel that reports failures exists. That ordering is
load-bearing, not stylistic.`},{heading:`what-bootstrapapp-does-in-order`,content:`Two of those steps are ordered for a reason worth knowing.`},{heading:`what-bootstrapapp-does-in-order`,content:"**Configuring the client first** matters because the credentials sign-in form reads `createRoutes` back\noff the client configuration, with a default of `false` — while the bootstrap passes `true`. Without that\nearly configure, logging in with credentials would build no routes at all."},{heading:`what-bootstrapapp-does-in-order`,content:`**Injecting the application service after the await** matters because injecting it earlier would
construct the stores before the backend URL is set.`},{heading:`what-bootstrapapp-does-in-order`,content:`The comment beside it reads like a customisation point — *use it if you want a different component*. In
fact route building **throws** on an empty list, so clearing it fails the bootstrap outright. And the
search component entry is overwritten unconditionally, so overriding that one does nothing.`},{heading:`what-re-runs-initialisation`,content:`Three things, all inside the library, none of them in Mint:`},{heading:`what-re-runs-initialisation`,content:`signing in with credentials,`},{heading:`what-re-runs-initialisation`,content:`changing a password,`},{heading:`what-re-runs-initialisation`,content:`**overriding the user** (impersonation).`},{heading:`what-re-runs-initialisation`,content:"All three re-run `initialize()` — so the application configuration, the user settings and the route table\nare all rebuilt without a page reload. That is exactly why the theme and title effects in\n`app.component.ts` are reactive rather than one-shot: a sign-out followed by a sign-in never reloads the\npage."},{heading:`where-a-failure-lands`,content:`<TypeTable
  type="{
  &#x22;initializeConfig() fails&#x22;: {
    type: &#x22;/error&#x22;,
    description: &#x22;Navigates to the error route with the message as a query parameter.&#x22;
  },
  &#x22;signIn() fails&#x22;: {
    type: &#x22;it navigates itself&#x22;,
    description:
      &#x22;The bootstrap's own catch does nothing here, but signIn does not need it: it redirects to /login with a return URL in credentials mode and on a 401, and to /error with the message for any other failure. An SSO re-authentication either reloads the page or goes to /error.&#x22;
  },
  &#x22;initialize() fails&#x22;: {
    type: &#x22;/error&#x22;,
    description: &#x22;Same as the first.&#x22;
  },
  &#x22;the failure precedes Angular&#x22;: {
    type: &#x22;a static page&#x22;,
    description:
      &#x22;The entry point catches it and redirects to a static 500 page. The diagnosis is written to localStorage on the way — see the pitfalls, because nothing reads it.&#x22;
  }
}"
/>`},{heading:`pitfalls`,content:"Both of those are reached *before* `initialize()` has run, and `initialize()` is what reads the `general`\nadmin JSON and writes the logo custom properties onto `<html>`. Until then the built-in Sinequa\nfallbacks apply."},{heading:`pitfalls`,content:`Not a bug, but it does mean branding cannot be verified from the login screen.`},{heading:`pitfalls`,content:`Distinguish two failures, because only one of them is silent.`},{heading:`pitfalls`,content:"**A failure inside the startup sequence** — including an empty `ROUTE_COMPONENTS` — is caught and routed\nto the application's own `/error` route **with the message as a query parameter**, and the error page\ndisplays it. Nothing is hidden."},{heading:`pitfalls`,content:"**A failure of `bootstrapApplication` itself** — an invalid provider configuration, before any of that\nruns — is the silent one. The entry point writes the diagnosis to `localStorage` under `errorMessage` and\nredirects to a static page. &#x2A;*Nothing reads that key.** The only reader ever written lives in a different\nstatic page that is no longer the redirect target, and the page that *is* the target ends with an empty\n`<script>` tag, the vestige of that reader."},{heading:`pitfalls`,content:"So on the static page, open the developer tools and read `localStorage` — it is never displayed and never\ncleared."},{heading:`pitfalls`,content:`It is exported and imported by nobody. It duplicates the entry point's logic and diverges from it — it
redirects to a different static page. Fixing a startup problem there produces no change at runtime,
which is a very confusing hour.`},{heading:`pitfalls`,content:`\`angular.json\` declares that configuration and points it at an environment file and a proxy
configuration, neither of which exists in the repository. Either the files are missing or the
configuration should be removed.`},{heading:`whats-next`,content:"What `initializeConfig` settles, and where the result lives."},{heading:`whats-next`,content:"What `initialize()` does to the route table."},{heading:`whats-next`,content:`The three exits above, and everything downstream of them.`}],headings:[{id:`two-phases-not-one`,content:`Two phases, not one`},{id:`what-bootstrapapp-does-in-order`,content:"What `bootstrapApp` does, in order"},{id:`what-re-runs-initialisation`,content:`What re-runs initialisation`},{id:`where-a-failure-lands`,content:`Where a failure lands`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#two-phases-not-one`,title:(0,n.jsx)(n.Fragment,{children:`Two phases, not one`})},{depth:2,url:`#what-bootstrapapp-does-in-order`,title:(0,n.jsxs)(n.Fragment,{children:[`What `,(0,n.jsx)(`code`,{children:`bootstrapApp`}),` does, in order`]})},{depth:2,url:`#what-re-runs-initialisation`,title:(0,n.jsx)(n.Fragment,{children:`What re-runs initialisation`})},{depth:2,url:`#where-a-failure-lands`,title:(0,n.jsx)(n.Fragment,{children:`Where a failure lands`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,em:`em`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,Mermaid:c,Step:u,Steps:d,TypeTable:f}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`Mermaid`,!0),u||l(`Step`,!0),d||l(`Steps`,!0),f||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.p,{children:`Startup is one blocking initialiser, and everything it does is finished before a single component
exists. That is the fact that explains most startup symptoms: if something is missing at first paint,
the cause is upstream of rendering.`}),`
`,(0,n.jsx)(t.h2,{id:`two-phases-not-one`,children:`Two phases, not one`}),`
`,(0,n.jsxs)(t.p,{children:[`Angular runs `,(0,n.jsx)(t.strong,{children:`environment`}),` initialisers first, then awaits all `,(0,n.jsx)(t.strong,{children:`application`}),` initialisers as a group.
Mint uses both, and which side a provider is on decides what it can protect.`]}),`
`,(0,n.jsx)(c,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 404.7379999999998 395.6" width="404.7379999999998" height="395.6" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="202.3689999999999,44.900000000000006 202.3689999999999,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="202.3689999999999,129.8 202.3689999999999,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="202.3689999999999,214.70000000000002 202.3689999999999,238.70000000000005 135.9014999999999,238.70000000000005 135.9014999999999,262.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="E" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="202.3689999999999,214.70000000000002 202.3689999999999,238.70000000000005 268.8364999999999,238.70000000000005 268.8364999999999,262.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D" data-to="F" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="135.9014999999999,299.6 135.9014999999999,323.6 202.3689999999999,323.6 202.3689999999999,347.6" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="E" data-to="F" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="268.8364999999999,299.6 268.8364999999999,323.6 202.3689999999999,323.6 202.3689999999999,347.6" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="node" data-id="A" data-label="environment initialisers" data-shape="rectangle">
  <rect x="113.59249999999987" y="8" width="177.55300000000003" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="202.3689999999999" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">environment initialisers</text>
</g>
<g class="node" data-id="B" data-label="keyboard shortcuts, toasts, notifications, the agent renderer" data-shape="rectangle">
  <rect x="8" y="92.9" width="388.7379999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="202.3689999999999" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">keyboard shortcuts, toasts, notifications, the agent renderer</text>
</g>
<g class="node" data-id="C" data-label="application initialisers" data-shape="rectangle">
  <rect x="118.03849999999987" y="177.8" width="168.66100000000003" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="202.3689999999999" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">application initialisers</text>
</g>
<g class="node" data-id="D" data-label="bootstrapApp" data-shape="rectangle">
  <rect x="74.91249999999991" y="262.70000000000005" width="121.978" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="135.9014999999999" y="281.15000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">bootstrapApp</text>
</g>
<g class="node" data-id="E" data-label="callable" data-shape="rectangle">
  <rect x="224.89049999999992" y="262.70000000000005" width="87.892" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="268.8364999999999" y="281.15000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">callable</text>
</g>
<g class="node" data-id="F" data-label="the first render" data-shape="rectangle">
  <rect x="138.41599999999988" y="347.6" width="127.906" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="202.3689999999999" y="366.05" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">the first render</text>
</g>
</svg>`,chart:`flowchart TD
  A["environment initialisers"] --> B["keyboard shortcuts, toasts, notifications, the agent renderer"]
  B --> C["application initialisers"]
  C --> D["bootstrapApp"]
  C --> E["callable"]
  D --> F["the first render"]
  E --> F`}),`
`,(0,n.jsxs)(t.p,{children:[`Toasts and notifications are installed `,(0,n.jsx)(t.strong,{children:`eagerly, in the environment phase`}),`, and the comment beside them
says why: nothing must be able to fail before the channel that reports failures exists. That ordering is
load-bearing, not stylistic.`]}),`
`,(0,n.jsxs)(t.h2,{id:`what-bootstrapapp-does-in-order`,children:[`What `,(0,n.jsx)(t.code,{children:`bootstrapApp`}),` does, in order`]}),`
`,(0,n.jsxs)(d,{children:[(0,n.jsxs)(u,{children:[(0,n.jsx)(t.strong,{children:`Configure the client`}),` with `,(0,n.jsx)(t.code,{children:`createRoutes`}),`.`]}),(0,n.jsxs)(u,{children:[(0,n.jsx)(t.strong,{children:`Bind the UI language`}),` to Transloco's language changes — a subscription, so it keeps following.`]}),(0,n.jsxs)(u,{children:[(0,n.jsx)(t.strong,{children:`Install the 401 recovery hook`}),` on the client.`]}),(0,n.jsxs)(u,{children:[(0,n.jsxs)(t.strong,{children:[`Await `,(0,n.jsx)(t.code,{children:`initializeConfig()`})]}),` — the pre-login exchange that settles the authentication mode.`]}),(0,n.jsxs)(u,{children:[(0,n.jsx)(t.strong,{children:`Inject the application service`}),`, after that await and not before.`]}),(0,n.jsxs)(u,{children:[(0,n.jsxs)(t.strong,{children:[`Await `,(0,n.jsx)(t.code,{children:`signIn()`})]}),`.`]}),(0,n.jsxs)(u,{children:[(0,n.jsxs)(t.strong,{children:[`Await `,(0,n.jsx)(t.code,{children:`initialize()`})]}),` — the application configuration, the principal, the user settings, and route building.`]})]}),`
`,(0,n.jsx)(t.p,{children:`Two of those steps are ordered for a reason worth knowing.`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Configuring the client first`}),` matters because the credentials sign-in form reads `,(0,n.jsx)(t.code,{children:`createRoutes`}),` back
off the client configuration, with a default of `,(0,n.jsx)(t.code,{children:`false`}),` — while the bootstrap passes `,(0,n.jsx)(t.code,{children:`true`}),`. Without that
early configure, logging in with credentials would build no routes at all.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Injecting the application service after the await`}),` matters because injecting it earlier would
construct the stores before the backend URL is set.`]}),`
`,(0,n.jsx)(a,{type:`warn`,title:"`ROUTE_COMPONENTS` is a precondition, not an option",children:(0,n.jsxs)(t.p,{children:[`The comment beside it reads like a customisation point — `,(0,n.jsx)(t.em,{children:`use it if you want a different component`}),`. In
fact route building `,(0,n.jsx)(t.strong,{children:`throws`}),` on an empty list, so clearing it fails the bootstrap outright. And the
search component entry is overwritten unconditionally, so overriding that one does nothing.`]})}),`
`,(0,n.jsx)(t.h2,{id:`what-re-runs-initialisation`,children:`What re-runs initialisation`}),`
`,(0,n.jsx)(t.p,{children:`Three things, all inside the library, none of them in Mint:`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsx)(t.li,{children:`signing in with credentials,`}),`
`,(0,n.jsx)(t.li,{children:`changing a password,`}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`overriding the user`}),` (impersonation).`]}),`
`]}),`
`,(0,n.jsxs)(t.p,{children:[`All three re-run `,(0,n.jsx)(t.code,{children:`initialize()`}),` — so the application configuration, the user settings and the route table
are all rebuilt without a page reload. That is exactly why the theme and title effects in
`,(0,n.jsx)(t.code,{children:`app.component.ts`}),` are reactive rather than one-shot: a sign-out followed by a sign-in never reloads the
page.`]}),`
`,(0,n.jsx)(t.h2,{id:`where-a-failure-lands`,children:`Where a failure lands`}),`
`,(0,n.jsx)(f,{type:{"initializeConfig() fails":{type:`/error`,description:`Navigates to the error route with the message as a query parameter.`},"signIn() fails":{type:`it navigates itself`,description:`The bootstrap's own catch does nothing here, but signIn does not need it: it redirects to /login with a return URL in credentials mode and on a 401, and to /error with the message for any other failure. An SSO re-authentication either reloads the page or goes to /error.`},"initialize() fails":{type:`/error`,description:`Same as the first.`},"the failure precedes Angular":{type:`a static page`,description:`The entry point catches it and redirects to a static 500 page. The diagnosis is written to localStorage on the way — see the pitfalls, because nothing reads it.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`The client's logo never appears on the login or error page`,children:[(0,n.jsxs)(t.p,{children:[`Both of those are reached `,(0,n.jsx)(t.em,{children:`before`}),` `,(0,n.jsx)(t.code,{children:`initialize()`}),` has run, and `,(0,n.jsx)(t.code,{children:`initialize()`}),` is what reads the `,(0,n.jsx)(t.code,{children:`general`}),`
admin JSON and writes the logo custom properties onto `,(0,n.jsx)(t.code,{children:`<html>`}),`. Until then the built-in Sinequa
fallbacks apply.`]}),(0,n.jsx)(t.p,{children:`Not a bug, but it does mean branding cannot be verified from the login screen.`})]}),(0,n.jsxs)(r,{title:`The application lands on a bare static page that says nothing useful`,children:[(0,n.jsx)(t.p,{children:`Distinguish two failures, because only one of them is silent.`}),(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`A failure inside the startup sequence`}),` — including an empty `,(0,n.jsx)(t.code,{children:`ROUTE_COMPONENTS`}),` — is caught and routed
to the application's own `,(0,n.jsx)(t.code,{children:`/error`}),` route `,(0,n.jsx)(t.strong,{children:`with the message as a query parameter`}),`, and the error page
displays it. Nothing is hidden.`]}),(0,n.jsxs)(t.p,{children:[(0,n.jsxs)(t.strong,{children:[`A failure of `,(0,n.jsx)(t.code,{children:`bootstrapApplication`}),` itself`]}),` — an invalid provider configuration, before any of that
runs — is the silent one. The entry point writes the diagnosis to `,(0,n.jsx)(t.code,{children:`localStorage`}),` under `,(0,n.jsx)(t.code,{children:`errorMessage`}),` and
redirects to a static page. `,(0,n.jsx)(t.strong,{children:`Nothing reads that key.`}),` The only reader ever written lives in a different
static page that is no longer the redirect target, and the page that `,(0,n.jsx)(t.em,{children:`is`}),` the target ends with an empty
`,(0,n.jsx)(t.code,{children:`<script>`}),` tag, the vestige of that reader.`]}),(0,n.jsxs)(t.p,{children:[`So on the static page, open the developer tools and read `,(0,n.jsx)(t.code,{children:`localStorage`}),` — it is never displayed and never
cleared.`]})]}),(0,n.jsx)(r,{title:"`src/config/bootstrap-new-app.ts` looks like the startup path and is dead",children:(0,n.jsx)(t.p,{children:`It is exported and imported by nobody. It duplicates the entry point's logic and diverges from it — it
redirects to a different static page. Fixing a startup problem there produces no change at runtime,
which is a very confusing hour.`})}),(0,n.jsx)(r,{title:"`ng build --configuration insight` fails",children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`angular.json`}),` declares that configuration and points it at an environment file and a proxy
configuration, neither of which exists in the repository. Either the files are missing or the
configuration should be removed.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Configuration and state`,href:`/mint/core/configuration`,children:(0,n.jsxs)(t.p,{children:[`What `,(0,n.jsx)(t.code,{children:`initializeConfig`}),` settles, and where the result lives.`]})}),(0,n.jsx)(o,{title:`Routing`,href:`/mint/core/routing`,children:(0,n.jsxs)(t.p,{children:[`What `,(0,n.jsx)(t.code,{children:`initialize()`}),` does to the route table.`]})}),(0,n.jsx)(o,{title:`Errors`,href:`/mint/core/errors`,children:(0,n.jsx)(t.p,{children:`The three exits above, and everything downstream of them.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};