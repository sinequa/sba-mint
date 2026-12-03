import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Configuration and state`,description:`Two planes that look alike and never talk — the live configuration object and the signal stores — plus the precedence rules that decide whether your build or the server wins.`,icon:`Layers`},i=`

There are two planes of configuration in Mint, they resemble each other, and **nothing bridges them**.
Confusing one for the other is the most common way to spend an afternoon here.

<Callout title="The two planes">
  **\`globalConfig\`** — the client, authentication, URLs. A plain module-level object, mutated in place,
  shared by reference. Written by the environment file, the SPFx host and the bootstrap.

  **The signal stores** — the server's answer: the application configuration, the principal, the user
  settings, the current query. Provided at the root, written only through their own methods.

  Nothing copies one into the other. The application configuration never reaches \`globalConfig\`.
</Callout>

## Plane one: the live configuration object [#plane-one-the-live-configuration-object]

It is not injected, and \`app.config.ts\` explains at length why not: the library's free functions,
and \`@sinequa/agent\` both read that **module-level** object directly rather than
through Angular. The default client is built from it, by reference.

Provide a second client through DI and the Angular tree gets one configuration while those two
consumers keep another — the agent would build its URLs from an \`undefined\` backend.

So the configuration path is \`setGlobalConfig\`, not a provider.

### Precedence, in order [#precedence-in-order]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 381.7669999999998 480.5&#x22; width=&#x22;381.7669999999998&#x22; height=&#x22;480.5&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;190.8834999999999,44.900000000000006 190.8834999999999,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;190.8834999999999,129.8 190.8834999999999,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;190.8834999999999,214.70000000000002 190.8834999999999,262.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D&#x22; data-to=&#x22;E&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;190.8834999999999,299.6 190.8834999999999,347.6&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;E&#x22; data-to=&#x22;F&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;190.8834999999999,384.5 190.8834999999999,432.5&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;the environment file&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;114.33349999999992&#x22; y=&#x22;8&#x22; width=&#x22;153.1&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;190.8834999999999&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>the environment file</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;the SPFx host context, which wins&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;72.46699999999993&#x22; y=&#x22;92.9&#x22; width=&#x22;236.83299999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;190.8834999999999&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>the SPFx host context, which wins</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;bootstrapApp: createRoutes, uiLanguage, the auth hook&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;177.8&#x22; width=&#x22;365.7669999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;190.8834999999999&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>bootstrapApp: createRoutes, uiLanguage, the auth hook</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;initializeConfig, the pre-login exchange&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;58.01749999999993&#x22; y=&#x22;262.70000000000005&#x22; width=&#x22;265.73199999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;190.8834999999999&#x22; y=&#x22;281.15000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>initializeConfig, the pre-login exchange</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;signIn&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;152.1244999999999&#x22; y=&#x22;347.6&#x22; width=&#x22;77.518&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;190.8834999999999&#x22; y=&#x22;366.05&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>signIn</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;F&#x22; data-label=&#x22;initialize: the stores only&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;100.62499999999991&#x22; y=&#x22;432.5&#x22; width=&#x22;180.517&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;190.8834999999999&#x22; y=&#x22;450.95&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>initialize: the stores only</text>
</g>
</svg>"
  chart="flowchart TD
  A[&#x22;the environment file&#x22;] --> B[&#x22;the SPFx host context, which wins&#x22;]
  B --> C[&#x22;bootstrapApp: createRoutes, uiLanguage, the auth hook&#x22;]
  C --> D[&#x22;initializeConfig, the pre-login exchange&#x22;]
  D --> E[&#x22;signIn&#x22;]
  E --> F[&#x22;initialize: the stores only&#x22;]"
/>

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

**Mint defines no store.** No \`signalStore\`, no \`withState\`, no \`patchState\` anywhere in the
application. Every store comes from the library, every one is \`providedIn: "root"\`, and none is provided
at a component or route level.

So the "is this local or global" question has one answer: **global, uniformly**.

| Store               | Mint writes to it?                            |
| ------------------- | --------------------------------------------- |
| \`AppStore\`          | no — read as configuration only               |
| \`PrincipalStore\`    | no                                            |
| \`UserSettingsStore\` | yes                                           |
| \`QueryParamsStore\`  | yes                                           |
| \`SelectionStore\`    | yes                                           |
| \`AggregationsStore\` | yes                                           |
| \`ApplicationStore\`  | one write                                     |
| \`ThemeStore\`        | **never — see [Theming](/mint/core/theming)** |

Every write goes through a store method. The only ngrx API the application imports directly is
\`getState()\`, and it is often used for its dependency side effect rather than its value — making a
computed or an effect depend on the whole of a store.

## The customisation JSON, and one asymmetry [#the-customisation-json-and-one-asymmetry]

Five of the six admin JSON files are resolved with a fallback: a **side file** of that name first, then
the key of the same name inside the application's own customisation blob. An empty object counts as
absent.

<Callout type="warn" title="The agent configuration does not get that fallback">
  The agent library resolves its file with a **different helper**, one that looks only at side files. So
  the agent configuration must be a side file named \`agents\` — a key inside the main blob is never seen.
</Callout>

The full inventory, with which keys have readers, is on
[Admin JSON files](/mint/reference/admin-json-files).

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A misspelled customisation key produces no error at all">
    The customisation type is intersected with \`Record<string, any>\`, and the features type carries an index
    signature. So **every** property read on the customisation JSON compiles.

    A typo gives you no compile error, no runtime error, and a feature that stays off. When something
    declared does not take effect, check the spelling first.
  </Accordion>

  <Accordion title="\`app\` is set in development and absent from the production build">
    Deliberate. A deployed SBA is served from \`/app/<name>/\` and the name is derived from that path; under
    \`ng serve\` there is no such segment, so development has to state it.

    If your deployment does not use that URL shape, the production environment needs the key too — otherwise
    the app name is empty and pre-login fails.
  </Accordion>

  <Accordion title="\`LOCALE_ID\` is \`fr-FR\`, and it is not the interface language">
    It is hardcoded, and it does **not** set the interface language — that is Transloco's, and the two are
    independent. Mint uses no native \`date\`, \`number\` or \`currency\` pipe anywhere, so it changes no formatting
    either.

    But it is not inert, and this is the part worth knowing: **the agent sends it to
    its backend**, as the \`x-language\` and \`ui-language\` headers of its connections. So \`fr-FR\` is
    announced for every user, whatever language they are reading the interface in.

    The one reader where it genuinely does nothing is a date pipe from the library, which passes Transloco's
    active language as a later argument and overrides it.
  </Accordion>

  <Accordion title="A user override changes the stores and not the configuration">
    Impersonation re-runs \`initialize()\`, which refreshes the application configuration, the principal and
    the user settings. It does not touch \`globalConfig\`.

    And the user settings are **layered over the defaults** on each initialise, so a key the new user does
    not have goes back to empty rather than keeping the previous user's value. That is deliberate, and it is
    what makes impersonation safe.
  </Accordion>

  <Accordion title="Six sites read \`general.features\` eagerly">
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
`,a={contents:[{heading:void 0,content:`There are two planes of configuration in Mint, they resemble each other, and **nothing bridges them**.
Confusing one for the other is the most common way to spend an afternoon here.`},{heading:void 0,content:"**`globalConfig`** — the client, authentication, URLs. A plain module-level object, mutated in place,\nshared by reference. Written by the environment file, the SPFx host and the bootstrap."},{heading:void 0,content:`**The signal stores** — the server's answer: the application configuration, the principal, the user
settings, the current query. Provided at the root, written only through their own methods.`},{heading:void 0,content:"Nothing copies one into the other. The application configuration never reaches `globalConfig`."},{heading:`plane-one-the-live-configuration-object`,content:"It is not injected, and `app.config.ts` explains at length why not: the library's free functions,\nand `@sinequa/agent` both read that **module-level** object directly rather than\nthrough Angular. The default client is built from it, by reference."},{heading:`plane-one-the-live-configuration-object`,content:"Provide a second client through DI and the Angular tree gets one configuration while those two\nconsumers keep another — the agent would build its URLs from an `undefined` backend."},{heading:`plane-one-the-live-configuration-object`,content:"So the configuration path is `setGlobalConfig`, not a provider."},{heading:`precedence-in-order`,content:`Inside the pre-login exchange, three different rules apply — and they are not the same rule:`},{heading:`precedence-in-order`,content:`<TypeTable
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
/>`},{heading:`plane-two-the-stores`,content:'**Mint defines no store.** No `signalStore`, no `withState`, no `patchState` anywhere in the\napplication. Every store comes from the library, every one is `providedIn: "root"`, and none is provided\nat a component or route level.'},{heading:`plane-two-the-stores`,content:`So the "is this local or global" question has one answer: **global, uniformly**.`},{heading:`plane-two-the-stores`,content:`Store`},{heading:`plane-two-the-stores`,content:`Mint writes to it?`},{heading:`plane-two-the-stores`,content:"`AppStore`"},{heading:`plane-two-the-stores`,content:`no — read as configuration only`},{heading:`plane-two-the-stores`,content:"`PrincipalStore`"},{heading:`plane-two-the-stores`,content:`no`},{heading:`plane-two-the-stores`,content:"`UserSettingsStore`"},{heading:`plane-two-the-stores`,content:`yes`},{heading:`plane-two-the-stores`,content:"`QueryParamsStore`"},{heading:`plane-two-the-stores`,content:`yes`},{heading:`plane-two-the-stores`,content:"`SelectionStore`"},{heading:`plane-two-the-stores`,content:`yes`},{heading:`plane-two-the-stores`,content:"`AggregationsStore`"},{heading:`plane-two-the-stores`,content:`yes`},{heading:`plane-two-the-stores`,content:"`ApplicationStore`"},{heading:`plane-two-the-stores`,content:`one write`},{heading:`plane-two-the-stores`,content:"`ThemeStore`"},{heading:`plane-two-the-stores`,content:`**never — see Theming**`},{heading:`plane-two-the-stores`,content:`Every write goes through a store method. The only ngrx API the application imports directly is
\`getState()\`, and it is often used for its dependency side effect rather than its value — making a
computed or an effect depend on the whole of a store.`},{heading:`the-customisation-json-and-one-asymmetry`,content:`Five of the six admin JSON files are resolved with a fallback: a **side file** of that name first, then
the key of the same name inside the application's own customisation blob. An empty object counts as
absent.`},{heading:`the-customisation-json-and-one-asymmetry`,content:"The agent library resolves its file with a **different helper**, one that looks only at side files. So\nthe agent configuration must be a side file named `agents` — a key inside the main blob is never seen."},{heading:`the-customisation-json-and-one-asymmetry`,content:`The full inventory, with which keys have readers, is on
Admin JSON files.`},{heading:`pitfalls`,content:"The customisation type is intersected with `Record<string, any>`, and the features type carries an index\nsignature. So **every** property read on the customisation JSON compiles."},{heading:`pitfalls`,content:`A typo gives you no compile error, no runtime error, and a feature that stays off. When something
declared does not take effect, check the spelling first.`},{heading:`pitfalls`,content:"Deliberate. A deployed SBA is served from `/app/<name>/` and the name is derived from that path; under\n`ng serve` there is no such segment, so development has to state it."},{heading:`pitfalls`,content:`If your deployment does not use that URL shape, the production environment needs the key too — otherwise
the app name is empty and pre-login fails.`},{heading:`pitfalls`,content:"It is hardcoded, and it does **not** set the interface language — that is Transloco's, and the two are\nindependent. Mint uses no native `date`, `number` or `currency` pipe anywhere, so it changes no formatting\neither."},{heading:`pitfalls`,content:"But it is not inert, and this is the part worth knowing: **the agent sends it to\nits backend**, as the `x-language` and `ui-language` headers of its connections. So `fr-FR` is\nannounced for every user, whatever language they are reading the interface in."},{heading:`pitfalls`,content:`The one reader where it genuinely does nothing is a date pipe from the library, which passes Transloco's
active language as a later argument and overrides it.`},{heading:`pitfalls`,content:"Impersonation re-runs `initialize()`, which refreshes the application configuration, the principal and\nthe user settings. It does not touch `globalConfig`."},{heading:`pitfalls`,content:`And the user settings are **layered over the defaults** on each initialise, so a key the new user does
not have goes back to empty rather than keeping the previous user's value. That is deliberate, and it is
what makes impersonation safe.`},{heading:`pitfalls`,content:`They read it at field initialisation rather than inside a computed. If the application configuration is
re-fetched — which a user override does — those six keep the value they saw at construction.`},{heading:`pitfalls`,content:`Not verified at runtime and no symptom reported. Worth knowing before adding a seventh.`},{heading:`whats-next`,content:`The two transports that read this configuration, and why there are two.`},{heading:`whats-next`,content:`The six files, key by key, with their readers.`},{heading:`whats-next`,content:`What each key falls back to when you leave it out.`}],headings:[{id:`plane-one-the-live-configuration-object`,content:`Plane one: the live configuration object`},{id:`precedence-in-order`,content:`Precedence, in order`},{id:`plane-two-the-stores`,content:`Plane two: the stores`},{id:`the-customisation-json-and-one-asymmetry`,content:`The customisation JSON, and one asymmetry`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#plane-one-the-live-configuration-object`,title:(0,n.jsx)(n.Fragment,{children:`Plane one: the live configuration object`})},{depth:3,url:`#precedence-in-order`,title:(0,n.jsx)(n.Fragment,{children:`Precedence, in order`})},{depth:2,url:`#plane-two-the-stores`,title:(0,n.jsx)(n.Fragment,{children:`Plane two: the stores`})},{depth:2,url:`#the-customisation-json-and-one-asymmetry`,title:(0,n.jsx)(n.Fragment,{children:`The customisation JSON, and one asymmetry`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,Mermaid:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`Mermaid`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`There are two planes of configuration in Mint, they resemble each other, and `,(0,n.jsx)(t.strong,{children:`nothing bridges them`}),`.
Confusing one for the other is the most common way to spend an afternoon here.`]}),`
`,(0,n.jsxs)(a,{title:`The two planes`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:(0,n.jsx)(t.code,{children:`globalConfig`})}),` — the client, authentication, URLs. A plain module-level object, mutated in place,
shared by reference. Written by the environment file, the SPFx host and the bootstrap.`]}),(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`The signal stores`}),` — the server's answer: the application configuration, the principal, the user
settings, the current query. Provided at the root, written only through their own methods.`]}),(0,n.jsxs)(t.p,{children:[`Nothing copies one into the other. The application configuration never reaches `,(0,n.jsx)(t.code,{children:`globalConfig`}),`.`]})]}),`
`,(0,n.jsx)(t.h2,{id:`plane-one-the-live-configuration-object`,children:`Plane one: the live configuration object`}),`
`,(0,n.jsxs)(t.p,{children:[`It is not injected, and `,(0,n.jsx)(t.code,{children:`app.config.ts`}),` explains at length why not: the library's free functions,
and `,(0,n.jsx)(t.code,{children:`@sinequa/agent`}),` both read that `,(0,n.jsx)(t.strong,{children:`module-level`}),` object directly rather than
through Angular. The default client is built from it, by reference.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Provide a second client through DI and the Angular tree gets one configuration while those two
consumers keep another — the agent would build its URLs from an `,(0,n.jsx)(t.code,{children:`undefined`}),` backend.`]}),`
`,(0,n.jsxs)(t.p,{children:[`So the configuration path is `,(0,n.jsx)(t.code,{children:`setGlobalConfig`}),`, not a provider.`]}),`
`,(0,n.jsx)(t.h3,{id:`precedence-in-order`,children:`Precedence, in order`}),`
`,(0,n.jsx)(c,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 381.7669999999998 480.5" width="381.7669999999998" height="480.5" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="190.8834999999999,44.900000000000006 190.8834999999999,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="190.8834999999999,129.8 190.8834999999999,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="190.8834999999999,214.70000000000002 190.8834999999999,262.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D" data-to="E" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="190.8834999999999,299.6 190.8834999999999,347.6" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="E" data-to="F" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="190.8834999999999,384.5 190.8834999999999,432.5" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="node" data-id="A" data-label="the environment file" data-shape="rectangle">
  <rect x="114.33349999999992" y="8" width="153.1" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="190.8834999999999" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">the environment file</text>
</g>
<g class="node" data-id="B" data-label="the SPFx host context, which wins" data-shape="rectangle">
  <rect x="72.46699999999993" y="92.9" width="236.83299999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="190.8834999999999" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">the SPFx host context, which wins</text>
</g>
<g class="node" data-id="C" data-label="bootstrapApp: createRoutes, uiLanguage, the auth hook" data-shape="rectangle">
  <rect x="8" y="177.8" width="365.7669999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="190.8834999999999" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">bootstrapApp: createRoutes, uiLanguage, the auth hook</text>
</g>
<g class="node" data-id="D" data-label="initializeConfig, the pre-login exchange" data-shape="rectangle">
  <rect x="58.01749999999993" y="262.70000000000005" width="265.73199999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="190.8834999999999" y="281.15000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">initializeConfig, the pre-login exchange</text>
</g>
<g class="node" data-id="E" data-label="signIn" data-shape="rectangle">
  <rect x="152.1244999999999" y="347.6" width="77.518" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="190.8834999999999" y="366.05" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">signIn</text>
</g>
<g class="node" data-id="F" data-label="initialize: the stores only" data-shape="rectangle">
  <rect x="100.62499999999991" y="432.5" width="180.517" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="190.8834999999999" y="450.95" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">initialize: the stores only</text>
</g>
</svg>`,chart:`flowchart TD
  A["the environment file"] --> B["the SPFx host context, which wins"]
  B --> C["bootstrapApp: createRoutes, uiLanguage, the auth hook"]
  C --> D["initializeConfig, the pre-login exchange"]
  D --> E["signIn"]
  E --> F["initialize: the stores only"]`}),`
`,(0,n.jsx)(t.p,{children:`Inside the pre-login exchange, three different rules apply — and they are not the same rule:`}),`
`,(0,n.jsx)(u,{type:{"backendUrl and app":{type:`the build wins`,description:`Only derived from the URL when falsy. A value in the environment file is never overwritten.`},autoOAuthProvider:{type:`the build wins`,description:`Configuration first, then the server's pre-login response as a fallback.`},authMode:{type:`the build wins here too`,description:`The write is unconditional, but the VALUE written is a resolution that prefers your configuration: an explicit authMode first, then a bearer token, then your OAuth provider, then your SAML provider, then the server's OAuth, then the server's SAML, then unknown. An explicit credentials mode is special only in that it short-circuits the pre-login request and clears both auto providers and the bearer token.`}}}),`
`,(0,n.jsx)(t.h2,{id:`plane-two-the-stores`,children:`Plane two: the stores`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Mint defines no store.`}),` No `,(0,n.jsx)(t.code,{children:`signalStore`}),`, no `,(0,n.jsx)(t.code,{children:`withState`}),`, no `,(0,n.jsx)(t.code,{children:`patchState`}),` anywhere in the
application. Every store comes from the library, every one is `,(0,n.jsx)(t.code,{children:`providedIn: "root"`}),`, and none is provided
at a component or route level.`]}),`
`,(0,n.jsxs)(t.p,{children:[`So the "is this local or global" question has one answer: `,(0,n.jsx)(t.strong,{children:`global, uniformly`}),`.`]}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Store`}),(0,n.jsx)(t.th,{children:`Mint writes to it?`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`AppStore`})}),(0,n.jsx)(t.td,{children:`no — read as configuration only`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`PrincipalStore`})}),(0,n.jsx)(t.td,{children:`no`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`UserSettingsStore`})}),(0,n.jsx)(t.td,{children:`yes`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`QueryParamsStore`})}),(0,n.jsx)(t.td,{children:`yes`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`SelectionStore`})}),(0,n.jsx)(t.td,{children:`yes`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`AggregationsStore`})}),(0,n.jsx)(t.td,{children:`yes`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`ApplicationStore`})}),(0,n.jsx)(t.td,{children:`one write`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`ThemeStore`})}),(0,n.jsx)(t.td,{children:(0,n.jsxs)(t.strong,{children:[`never — see `,(0,n.jsx)(t.a,{href:`/mint/core/theming`,children:`Theming`})]})})]})]})]}),`
`,(0,n.jsxs)(t.p,{children:[`Every write goes through a store method. The only ngrx API the application imports directly is
`,(0,n.jsx)(t.code,{children:`getState()`}),`, and it is often used for its dependency side effect rather than its value — making a
computed or an effect depend on the whole of a store.`]}),`
`,(0,n.jsx)(t.h2,{id:`the-customisation-json-and-one-asymmetry`,children:`The customisation JSON, and one asymmetry`}),`
`,(0,n.jsxs)(t.p,{children:[`Five of the six admin JSON files are resolved with a fallback: a `,(0,n.jsx)(t.strong,{children:`side file`}),` of that name first, then
the key of the same name inside the application's own customisation blob. An empty object counts as
absent.`]}),`
`,(0,n.jsx)(a,{type:`warn`,title:`The agent configuration does not get that fallback`,children:(0,n.jsxs)(t.p,{children:[`The agent library resolves its file with a `,(0,n.jsx)(t.strong,{children:`different helper`}),`, one that looks only at side files. So
the agent configuration must be a side file named `,(0,n.jsx)(t.code,{children:`agents`}),` — a key inside the main blob is never seen.`]})}),`
`,(0,n.jsxs)(t.p,{children:[`The full inventory, with which keys have readers, is on
`,(0,n.jsx)(t.a,{href:`/mint/reference/admin-json-files`,children:`Admin JSON files`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`A misspelled customisation key produces no error at all`,children:[(0,n.jsxs)(t.p,{children:[`The customisation type is intersected with `,(0,n.jsx)(t.code,{children:`Record<string, any>`}),`, and the features type carries an index
signature. So `,(0,n.jsx)(t.strong,{children:`every`}),` property read on the customisation JSON compiles.`]}),(0,n.jsx)(t.p,{children:`A typo gives you no compile error, no runtime error, and a feature that stays off. When something
declared does not take effect, check the spelling first.`})]}),(0,n.jsxs)(r,{title:"`app` is set in development and absent from the production build",children:[(0,n.jsxs)(t.p,{children:[`Deliberate. A deployed SBA is served from `,(0,n.jsx)(t.code,{children:`/app/<name>/`}),` and the name is derived from that path; under
`,(0,n.jsx)(t.code,{children:`ng serve`}),` there is no such segment, so development has to state it.`]}),(0,n.jsx)(t.p,{children:`If your deployment does not use that URL shape, the production environment needs the key too — otherwise
the app name is empty and pre-login fails.`})]}),(0,n.jsxs)(r,{title:"`LOCALE_ID` is `fr-FR`, and it is not the interface language",children:[(0,n.jsxs)(t.p,{children:[`It is hardcoded, and it does `,(0,n.jsx)(t.strong,{children:`not`}),` set the interface language — that is Transloco's, and the two are
independent. Mint uses no native `,(0,n.jsx)(t.code,{children:`date`}),`, `,(0,n.jsx)(t.code,{children:`number`}),` or `,(0,n.jsx)(t.code,{children:`currency`}),` pipe anywhere, so it changes no formatting
either.`]}),(0,n.jsxs)(t.p,{children:[`But it is not inert, and this is the part worth knowing: `,(0,n.jsx)(t.strong,{children:`the agent sends it to
its backend`}),`, as the `,(0,n.jsx)(t.code,{children:`x-language`}),` and `,(0,n.jsx)(t.code,{children:`ui-language`}),` headers of its connections. So `,(0,n.jsx)(t.code,{children:`fr-FR`}),` is
announced for every user, whatever language they are reading the interface in.`]}),(0,n.jsx)(t.p,{children:`The one reader where it genuinely does nothing is a date pipe from the library, which passes Transloco's
active language as a later argument and overrides it.`})]}),(0,n.jsxs)(r,{title:`A user override changes the stores and not the configuration`,children:[(0,n.jsxs)(t.p,{children:[`Impersonation re-runs `,(0,n.jsx)(t.code,{children:`initialize()`}),`, which refreshes the application configuration, the principal and
the user settings. It does not touch `,(0,n.jsx)(t.code,{children:`globalConfig`}),`.`]}),(0,n.jsxs)(t.p,{children:[`And the user settings are `,(0,n.jsx)(t.strong,{children:`layered over the defaults`}),` on each initialise, so a key the new user does
not have goes back to empty rather than keeping the previous user's value. That is deliberate, and it is
what makes impersonation safe.`]})]}),(0,n.jsxs)(r,{title:"Six sites read `general.features` eagerly",children:[(0,n.jsx)(t.p,{children:`They read it at field initialisation rather than inside a computed. If the application configuration is
re-fetched — which a user override does — those six keep the value they saw at construction.`}),(0,n.jsx)(t.p,{children:`Not verified at runtime and no symptom reported. Worth knowing before adding a seventh.`})]})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Request channels`,href:`/mint/core/request-channels`,children:(0,n.jsx)(t.p,{children:`The two transports that read this configuration, and why there are two.`})}),(0,n.jsx)(o,{title:`Admin JSON files`,href:`/mint/reference/admin-json-files`,children:(0,n.jsx)(t.p,{children:`The six files, key by key, with their readers.`})}),(0,n.jsx)(o,{title:`Environment keys`,href:`/mint/reference/environment-keys`,children:(0,n.jsx)(t.p,{children:`What each key falls back to when you leave it out.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};