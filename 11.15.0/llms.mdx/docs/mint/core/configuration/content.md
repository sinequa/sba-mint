# Configuration and state (/mint/core/configuration)



There are two planes of configuration in Mint, they resemble each other, and **nothing bridges them**.
Confusing one for the other is the most common way to spend an afternoon here.

<Callout title="The two planes">
  **`globalConfig`** — the client, authentication, URLs. A plain module-level object, mutated in place,
  shared by reference. Written by the environment file, the SPFx host and the bootstrap.

  **The signal stores** — the server's answer: the application configuration, the principal, the user
  settings, the current query. Provided at the root, written only through their own methods.

  Nothing copies one into the other. The application configuration never reaches `globalConfig`.
</Callout>

## Plane one: the live configuration object [#plane-one-the-live-configuration-object]

It is not injected, and `app.config.ts` explains at length why not: the library's free functions,
and `@sinequa/agent` both read that **module-level** object directly rather than
through Angular. The default client is built from it, by reference.

Provide a second client through DI and the Angular tree gets one configuration while those two
consumers keep another — the agent would build its URLs from an `undefined` backend.

So the configuration path is `setGlobalConfig`, not a provider.

### Precedence, in order [#precedence-in-order]

```mermaid
flowchart TD
  A["the environment file"] --> B["the SPFx host context, which wins"]
  B --> C["bootstrapApp: createRoutes, uiLanguage, the auth hook"]
  C --> D["initializeConfig, the pre-login exchange"]
  D --> E["signIn"]
  E --> F["initialize: the stores only"]
```

Inside the pre-login exchange, three different rules apply — and they are not the same rule:

<TypeTable
  type="{
  &#x22;backendUrl and app&#x22;: {
    type: &#x22;the build wins&#x22;,
    description: &#x22;Only derived from the URL when falsy. A value in the environment file is never overwritten.&#x22;
  },
  autoOAuthProvider: {
    type: &#x22;the build wins&#x22;,
    description: &#x22;Configuration first, then the server's pre-login response as a fallback.&#x22;
  },
  authMode: {
    type: &#x22;the build wins here too&#x22;,
    description:
      &#x22;The write is unconditional, but the VALUE written is a resolution that prefers your configuration: an explicit authMode first, then a bearer token, then your OAuth provider, then your SAML provider, then the server's OAuth, then the server's SAML, then unknown. An explicit credentials mode is special only in that it short-circuits the pre-login request and clears both auto providers and the bearer token.&#x22;
  }
}"
/>

## Plane two: the stores [#plane-two-the-stores]

**Mint defines no store.** No `signalStore`, no `withState`, no `patchState` anywhere in the
application. Every store comes from the library, every one is `providedIn: "root"`, and none is provided
at a component or route level.

So the "is this local or global" question has one answer: **global, uniformly**.

| Store               | Mint writes to it?                            |
| ------------------- | --------------------------------------------- |
| `AppStore`          | no — read as configuration only               |
| `PrincipalStore`    | no                                            |
| `UserSettingsStore` | yes                                           |
| `QueryParamsStore`  | yes                                           |
| `SelectionStore`    | yes                                           |
| `AggregationsStore` | yes                                           |
| `ApplicationStore`  | one write                                     |
| `ThemeStore`        | **never — see [Theming](/mint/core/theming)** |

Every write goes through a store method. The only ngrx API the application imports directly is
`getState()`, and it is often used for its dependency side effect rather than its value — making a
computed or an effect depend on the whole of a store.

## The customisation JSON, and one asymmetry [#the-customisation-json-and-one-asymmetry]

Five of the six admin JSON files are resolved with a fallback: a **side file** of that name first, then
the key of the same name inside the application's own customisation blob. An empty object counts as
absent.

<Callout type="warn" title="The agent configuration does not get that fallback">
  The agent library resolves its file with a **different helper**, one that looks only at side files. So
  the agent configuration must be a side file named `agents` — a key inside the main blob is never seen.
</Callout>

The full inventory, with which keys have readers, is on
[Admin JSON files](/mint/reference/admin-json-files).

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A misspelled customisation key produces no error at all">
    The customisation type is intersected with `Record<string, any>`, and the features type carries an index
    signature. So **every** property read on the customisation JSON compiles.

    A typo gives you no compile error, no runtime error, and a feature that stays off. When something
    declared does not take effect, check the spelling first.
  </Accordion>

  <Accordion title="`app` is set in development and absent from the production build">
    Deliberate. A deployed SBA is served from `/app/<name>/` and the name is derived from that path; under
    `ng serve` there is no such segment, so development has to state it.

    If your deployment does not use that URL shape, the production environment needs the key too — otherwise
    the app name is empty and pre-login fails.
  </Accordion>

  <Accordion title="`LOCALE_ID` is `fr-FR`, and it is not the interface language">
    It is hardcoded, and it does **not** set the interface language — that is Transloco's, and the two are
    independent. Mint uses no native `date`, `number` or `currency` pipe anywhere, so it changes no formatting
    either.

    But it is not inert, and this is the part worth knowing: **the agent sends it to
    its backend**, as the `x-language` and `ui-language` headers of its connections. So `fr-FR` is
    announced for every user, whatever language they are reading the interface in.

    The one reader where it genuinely does nothing is a date pipe from the library, which passes Transloco's
    active language as a later argument and overrides it.
  </Accordion>

  <Accordion title="A user override changes the stores and not the configuration">
    Impersonation re-runs `initialize()`, which refreshes the application configuration, the principal and
    the user settings. It does not touch `globalConfig`.

    And the user settings are **layered over the defaults** on each initialise, so a key the new user does
    not have goes back to empty rather than keeping the previous user's value. That is deliberate, and it is
    what makes impersonation safe.
  </Accordion>

  <Accordion title="Six sites read `general.features` eagerly">
    They read it at field initialisation rather than inside a computed. If the application configuration is
    re-fetched — which a user override does — those six keep the value they saw at construction.

    Not verified at runtime and no symptom reported. Worth knowing before adding a seventh.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Request channels" href="/mint/core/request-channels">
    The two transports that read this configuration, and why there are two.
  </Card>

  <Card title="Admin JSON files" href="/mint/reference/admin-json-files">
    The six files, key by key, with their readers.
  </Card>

  <Card title="Environment keys" href="/mint/reference/environment-keys">
    What each key falls back to when you leave it out.
  </Card>
</Cards>
