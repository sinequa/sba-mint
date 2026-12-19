# Bootstrap (/mint/core/bootstrap)



Startup is one blocking initialiser, and everything it does is finished before a single component
exists. That is the fact that explains most startup symptoms: if something is missing at first paint,
the cause is upstream of rendering.

## Two phases, not one [#two-phases-not-one]

Angular runs **environment** initialisers first, then awaits all **application** initialisers as a group.
Mint uses both, and which side a provider is on decides what it can protect.

```mermaid
flowchart TD
  A["environment initialisers"] --> B["keyboard shortcuts, toasts, notifications, the agent renderer"]
  B --> C["application initialisers"]
  C --> D["bootstrapApp"]
  C --> E["callable"]
  D --> F["the first render"]
  E --> F
```

Toasts and notifications are installed **eagerly, in the environment phase**, and the comment beside them
says why: nothing must be able to fail before the channel that reports failures exists. That ordering is
load-bearing, not stylistic.

## What `bootstrapApp` does, in order [#what-bootstrapapp-does-in-order]

<Steps>
  <Step>
    **Configure the client**

     with 

    `createRoutes`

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
    **Await `initializeConfig()`**

     — the pre-login exchange that settles the authentication mode.
  </Step>

  <Step>
    **Inject the application service**

    , after that await and not before.
  </Step>

  <Step>
    **Await `signIn()`**

    .
  </Step>

  <Step>
    **Await `initialize()`**

     — the application configuration, the principal, the user settings, and route building.
  </Step>
</Steps>

Two of those steps are ordered for a reason worth knowing.

**Configuring the client first** matters because the credentials sign-in form reads `createRoutes` back
off the client configuration, with a default of `false` — while the bootstrap passes `true`. Without that
early configure, logging in with credentials would build no routes at all.

**Injecting the application service after the await** matters because injecting it earlier would
construct the stores before the backend URL is set.

<Callout type="warn" title="`ROUTE_COMPONENTS` is a precondition, not an option">
  The comment beside it reads like a customisation point — *use it if you want a different component*. In
  fact route building **throws** on an empty list, so clearing it fails the bootstrap outright. And the
  search component entry is overwritten unconditionally, so overriding that one does nothing.
</Callout>

## What re-runs initialisation [#what-re-runs-initialisation]

Three things, all inside the library, none of them in Mint:

* signing in with credentials,
* changing a password,
* **overriding the user** (impersonation).

All three re-run `initialize()` — so the application configuration, the user settings and the route table
are all rebuilt without a page reload. That is exactly why the theme and title effects in
`app.component.ts` are reactive rather than one-shot: a sign-out followed by a sign-in never reloads the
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
    Both of those are reached *before* `initialize()` has run, and `initialize()` is what reads the `general`
    admin JSON and writes the logo custom properties onto `<html>`. Until then the built-in Sinequa
    fallbacks apply.

    Not a bug, but it does mean branding cannot be verified from the login screen.
  </Accordion>

  <Accordion title="The application lands on a bare static page that says nothing useful">
    Distinguish two failures, because only one of them is silent.

    **A failure inside the startup sequence** — including an empty `ROUTE_COMPONENTS` — is caught and routed
    to the application's own `/error` route **with the message as a query parameter**, and the error page
    displays it. Nothing is hidden.

    **A failure of `bootstrapApplication` itself** — an invalid provider configuration, before any of that
    runs — is the silent one. The entry point writes the diagnosis to `localStorage` under `errorMessage` and
    redirects to a static page. &#x2A;*Nothing reads that key.** The only reader ever written lives in a different
    static page that is no longer the redirect target, and the page that *is* the target ends with an empty
    `<script>` tag, the vestige of that reader.

    So on the static page, open the developer tools and read `localStorage` — it is never displayed and never
    cleared.
  </Accordion>

  <Accordion title="`src/config/bootstrap-new-app.ts` looks like the startup path and is dead">
    It is exported and imported by nobody. It duplicates the entry point's logic and diverges from it — it
    redirects to a different static page. Fixing a startup problem there produces no change at runtime,
    which is a very confusing hour.
  </Accordion>

  <Accordion title="`ng build --configuration insight` fails">
    `angular.json` declares that configuration and points it at an environment file and a proxy
    configuration, neither of which exists in the repository. Either the files are missing or the
    configuration should be removed.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Configuration and state" href="/mint/core/configuration">
    What `initializeConfig` settles, and where the result lives.
  </Card>

  <Card title="Routing" href="/mint/core/routing">
    What `initialize()` does to the route table.
  </Card>

  <Card title="Errors" href="/mint/core/errors">
    The three exits above, and everything downstream of them.
  </Card>
</Cards>
