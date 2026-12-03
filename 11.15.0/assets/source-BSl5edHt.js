import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Provide a client`,description:`Give an application its own Sinequa client — its own configuration, session and event subscribers — instead of the default one backing the free functions.`,icon:`Plug`},i=`

Every store, service and component in this library reaches the Sinequa backend through **one client**,
resolved from the \`ATOMIC_CLIENT\` injection token. \`provideAtomicClient()\` is how an application gives that
token its own client instead of the default one.

<Callout title="Concept — the default client">
  \`ATOMIC_CLIENT\` defaults to the client backing \`@sinequa/atomic\`'s free functions (\`login()\`, \`fetchQuery()\`,
  …), whose configuration **is** \`globalConfig\`. An application that never calls \`provideAtomicClient()\` behaves
  exactly as before — there is nothing to migrate.
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="atomic-client-basic" title="An isolated client at the application root">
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

## How it works [#how-it-works]

\`provideAtomicClient(config)\` registers a factory for \`ATOMIC_CLIENT\` that calls
\`createAtomicClient(config)\` from \`@sinequa/atomic\` — one client, one configuration, one session, one set of
event subscribers, isolated from whatever the default client is doing. \`injectAtomicClient()\` is
\`inject(ATOMIC_CLIENT)\` under a clearer name.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 519.889 362.40000000000003&#x22; width=&#x22;519.889&#x22; height=&#x22;362.40000000000003&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;App&#x22; data-to=&#x22;Token&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;provideAtomicClient(config)&#x22; points=&#x22;116.413,44.900000000000006 116.413,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Route&#x22; data-to=&#x22;Token2&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;provideAtomicClient(config2) — shadows the token&#x22; points=&#x22;382.3575,44.900000000000006 382.3575,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Token&#x22; data-to=&#x22;Store&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;injectAtomicClient()&#x22; points=&#x22;116.413,198.10000000000002 116.413,314.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Token2&#x22; data-to=&#x22;SubtreeStore&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;injectAtomicClient()&#x22; points=&#x22;382.3575,198.10000000000002 382.3575,314.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;App&#x22; data-to=&#x22;Token&#x22; data-label=&#x22;provideAtomicClient(config)&#x22;>
  <rect x=&#x22;43.41299999999998&#x22; y=&#x22;87.9&#x22; width=&#x22;145.954&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;116.38999999999999&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>provideAtomicClient(config)</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Route&#x22; data-to=&#x22;Token2&#x22; data-label=&#x22;provideAtomicClient(config2) — shadows the token&#x22;>
  <rect x=&#x22;257.8575&#x22; y=&#x22;87.9&#x22; width=&#x22;248.12199999999999&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;381.9185&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>provideAtomicClient(config2) — shadows the token</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Token&#x22; data-to=&#x22;Store&#x22; data-label=&#x22;injectAtomicClient()&#x22;>
  <rect x=&#x22;63.41299999999998&#x22; y=&#x22;241.1&#x22; width=&#x22;105.56200000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;116.19399999999999&#x22; y=&#x22;256.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>injectAtomicClient()</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Token2&#x22; data-to=&#x22;SubtreeStore&#x22; data-label=&#x22;injectAtomicClient()&#x22;>
  <rect x=&#x22;329.35749999999996&#x22; y=&#x22;241.1&#x22; width=&#x22;105.56200000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;382.13849999999996&#x22; y=&#x22;256.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>injectAtomicClient()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;App&#x22; data-label=&#x22;Application root&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;49.866499999999995&#x22; y=&#x22;8&#x22; width=&#x22;133.09300000000002&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;116.41300000000001&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Application root</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Token&#x22; data-label=&#x22;ATOMIC_CLIENT&#x22; data-shape=&#x22;subroutine&#x22;>
  <rect x=&#x22;43.19750000000001&#x22; y=&#x22;161.2&#x22; width=&#x22;146.43099999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;51.19750000000001&#x22; y1=&#x22;161.2&#x22; x2=&#x22;51.19750000000001&#x22; y2=&#x22;198.1&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;181.6285&#x22; y1=&#x22;161.2&#x22; x2=&#x22;181.6285&#x22; y2=&#x22;198.1&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;116.41300000000001&#x22; y=&#x22;179.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>ATOMIC_CLIENT</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Route&#x22; data-label=&#x22;A route/component subtree&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;282.466&#x22; y=&#x22;8&#x22; width=&#x22;199.783&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;382.3575&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>A route/component subtree</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Token2&#x22; data-label=&#x22;ATOMIC_CLIENT (subtree)&#x22; data-shape=&#x22;subroutine&#x22;>
  <rect x=&#x22;281.35450000000003&#x22; y=&#x22;161.2&#x22; width=&#x22;202.00599999999994&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;289.35450000000003&#x22; y1=&#x22;161.2&#x22; x2=&#x22;289.35450000000003&#x22; y2=&#x22;198.1&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;475.3605&#x22; y1=&#x22;161.2&#x22; x2=&#x22;475.3605&#x22; y2=&#x22;198.1&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;382.3575&#x22; y=&#x22;179.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>ATOMIC_CLIENT (subtree)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Store&#x22; data-label=&#x22;Stores, services, components&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;314.40000000000003&#x22; width=&#x22;216.826&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;116.413&#x22; y=&#x22;332.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Stores, services, components</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;SubtreeStore&#x22; data-label=&#x22;Same stores/services, in that subtree&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;252.82600000000002&#x22; y=&#x22;314.40000000000003&#x22; width=&#x22;259.063&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;382.3575&#x22; y=&#x22;332.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Same stores/services, in that subtree</text>
</g>
</svg>"
  chart="flowchart TD
    App[&#x22;Application root&#x22;] -- &#x22;provideAtomicClient(config)&#x22; --> Token[[&#x22;ATOMIC_CLIENT&#x22;]]
    Route[&#x22;A route/component subtree&#x22;] -- &#x22;provideAtomicClient(config2) — shadows the token&#x22; --> Token2[[&#x22;ATOMIC_CLIENT (subtree)&#x22;]]
    Token -- &#x22;injectAtomicClient()&#x22; --> Store[&#x22;Stores, services, components&#x22;]
    Token2 -- &#x22;injectAtomicClient()&#x22; --> SubtreeStore[&#x22;Same stores/services, in that subtree&#x22;]"
/>

Registering \`provideAtomicClient()\` again in a route or component injector shadows the token for that subtree
only — which is how a second backend is served (see [Serve a second backend](/atomic-angular/integration/atomic-scope)).
Providing the client alone is rarely what a subtree serving a second backend wants, though: the library's
stores and services stay bound to whichever client was in scope when they were first constructed — use
\`provideAtomicScope()\` for a self-contained subtree.

## Recipes [#recipes]

### Configuration known only at start-up [#configuration-known-only-at-start-up]

Pass a **function** instead of an object when part of the configuration is resolved after this module is
evaluated — an SPFx web part supplying \`backendUrl\` at runtime, say. The object form is captured when the
providers are declared; the function form runs when the injector actually builds the client.

<CodeSample id="atomic-client-late-config" title="Configuration resolved at runtime">
  <Lang value="angular">
    \`\`\`ts title="app.config.ts" partial
    provideAtomicClient(() => ({ ...environment, ...hostOverrides() }))
    \`\`\`
  </Lang>
</CodeSample>

### Reading the client and checking the session without redirecting [#reading-the-client-and-checking-the-session-without-redirecting]

\`login()\` is not a question — for \`oauth\`/\`saml\` it navigates away to the identity provider. Ask
\`hasSession()\` instead to decide what to render.

<CodeSample id="atomic-client-read" title="Deciding what to render">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, inject } from "@angular/core";
    import { injectAtomicClient } from "@sinequa/atomic-angular";

    @Component({ selector: "sample-component", template: \`\` })
    export class SampleComponent {
      private readonly client = injectAtomicClient(); // or inject(ATOMIC_CLIENT)

      protected readonly isCredentialsMode = this.client.config.authMode?.kind === "credentials";

      async checkSession() {
        // Answers from the stored token when there is one, asks the server otherwise —
        // never redirects, never throws.
        return this.client.auth.hasSession();
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

\`client.auth.isRedirectPending()\` tells a provider handshake apart from a plain missing session.
\`client.storagePrefix\` reads back the prefix namespacing this client's storage keys.

## Options [#options]

<TypeTable
  type="{
  &#x22;provideAtomicClient(config)&#x22;: {
    type: &#x22;AtomicClientConfig | (() => AtomicClientConfig)&#x22;,
    description: &#x22;Registers an isolated client on ATOMIC_CLIENT for the injector it is called from. Returns EnvironmentProviders.&#x22;,
  },
  &#x22;atomicClientProvider(config)&#x22;: {
    type: &#x22;AtomicClientConfig | (() => AtomicClientConfig)&#x22;,
    description: &#x22;The same client as an ordinary Provider, for a component's providers array (typed Provider[], rejects EnvironmentProviders).&#x22;,
  },
  &#x22;injectAtomicClient()&#x22;: {
    type: &#x22;() => AtomicClient&#x22;,
    description: &#x22;inject(ATOMIC_CLIENT), for readability. Must be called from an injection context.&#x22;,
  },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="An application using @sinequa/agent or @sinequa/assistant stops working after adding provideAtomicClient()">
    Those packages read \`globalConfig.backendUrl\`/\`.app\`/\`.userOverride*\` directly — they know nothing of
    \`ATOMIC_CLIENT\`. A client created by \`provideAtomicClient()\` keeps a *snapshot* of the configuration it was
    handed, so \`initializeConfig()\` resolves \`backendUrl\` on that client alone, and the other packages go on
    building requests against \`undefined\`. Nothing warns you — the rest of the application keeps working, since
    it goes through the client.

    Leave the root on the default client instead (no \`provideAtomicClient()\` call), and configure it from your
    entry point:

    \`\`\`ts title="main.ts" partial
    setGlobalConfig(environment);
    \`\`\`

    Do not set \`uiLanguage\` there — \`bootstrapApp()\` keeps it on the interface language instead (see
    [Bootstrap the application](/atomic-angular/integration/bootstrap-app)).
  </Accordion>

  <Accordion title="Requests silently use a configuration nobody maintains">
    Once an application provides a client, calling a **free function** (\`fetchQuery()\`, \`login()\`, …) still runs
    on the *default* client — configured from \`globalConfig\`, which the provided client never updates. The two
    share the browser session (same storage keys, unless \`storagePrefix\` differs — and the \`HttpOnly\` session cookie
    is shared whenever the backends are reached through the same host and path, whatever the prefix), so requests
    still succeed; only the configuration silently diverges. \`backendUrl\` is the one that bites, since \`initializeConfig()\` writes it
    to the client only.

    Adopt \`injectAtomicClient()\` everywhere once a client is provided; do not mix free functions and a provided
    client in the same application.
  </Accordion>

  <Accordion title="A 401 recovery hook seems to hang forever">
    A recovery hook (\`client.config.auth.recoverFromUnauthorized\`) usually performs requests of its own. If one of
    those comes back 401, the client calls the hook again — and a hook that returns the recovery already in flight
    waits on itself, silently. Pass \`noRecovery: true\` on the requests your recovery makes, and have it refuse
    re-entry while a recovery is already running.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Serve a second backend" href="/atomic-angular/integration/atomic-scope">
    Give a route or component subtree its own client, plus the stores and services it needs.
  </Card>

  <Card title="Bootstrap the application" href="/atomic-angular/integration/bootstrap-app">
    Sign the user in and initialize the application's stores before the first view renders.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"Every store, service and component in this library reaches the Sinequa backend through **one client**,\nresolved from the `ATOMIC_CLIENT` injection token. `provideAtomicClient()` is how an application gives that\ntoken its own client instead of the default one."},{heading:void 0,content:"`ATOMIC_CLIENT` defaults to the client backing `@sinequa/atomic`'s free functions (`login()`, `fetchQuery()`,\n…), whose configuration **is** `globalConfig`. An application that never calls `provideAtomicClient()` behaves\nexactly as before — there is nothing to migrate."},{heading:`how-it-works`,content:"`provideAtomicClient(config)` registers a factory for `ATOMIC_CLIENT` that calls\n`createAtomicClient(config)` from `@sinequa/atomic` — one client, one configuration, one session, one set of\nevent subscribers, isolated from whatever the default client is doing. `injectAtomicClient()` is\n`inject(ATOMIC_CLIENT)` under a clearer name."},{heading:`how-it-works`,content:`Registering \`provideAtomicClient()\` again in a route or component injector shadows the token for that subtree
only — which is how a second backend is served (see Serve a second backend).
Providing the client alone is rarely what a subtree serving a second backend wants, though: the library's
stores and services stay bound to whichever client was in scope when they were first constructed — use
\`provideAtomicScope()\` for a self-contained subtree.`},{heading:`configuration-known-only-at-start-up`,content:`Pass a **function** instead of an object when part of the configuration is resolved after this module is
evaluated — an SPFx web part supplying \`backendUrl\` at runtime, say. The object form is captured when the
providers are declared; the function form runs when the injector actually builds the client.`},{heading:`reading-the-client-and-checking-the-session-without-redirecting`,content:"`login()` is not a question — for `oauth`/`saml` it navigates away to the identity provider. Ask\n`hasSession()` instead to decide what to render."},{heading:`reading-the-client-and-checking-the-session-without-redirecting`,content:"`client.auth.isRedirectPending()` tells a provider handshake apart from a plain missing session.\n`client.storagePrefix` reads back the prefix namespacing this client's storage keys."},{heading:`options`,content:`<TypeTable
  type="{
  &#x22;provideAtomicClient(config)&#x22;: {
    type: &#x22;AtomicClientConfig | (() => AtomicClientConfig)&#x22;,
    description: &#x22;Registers an isolated client on ATOMIC_CLIENT for the injector it is called from. Returns EnvironmentProviders.&#x22;,
  },
  &#x22;atomicClientProvider(config)&#x22;: {
    type: &#x22;AtomicClientConfig | (() => AtomicClientConfig)&#x22;,
    description: &#x22;The same client as an ordinary Provider, for a component's providers array (typed Provider[], rejects EnvironmentProviders).&#x22;,
  },
  &#x22;injectAtomicClient()&#x22;: {
    type: &#x22;() => AtomicClient&#x22;,
    description: &#x22;inject(ATOMIC_CLIENT), for readability. Must be called from an injection context.&#x22;,
  },
}"
/>`},{heading:`pitfalls`,content:"Those packages read `globalConfig.backendUrl`/`.app`/`.userOverride*` directly — they know nothing of\n`ATOMIC_CLIENT`. A client created by `provideAtomicClient()` keeps a *snapshot* of the configuration it was\nhanded, so `initializeConfig()` resolves `backendUrl` on that client alone, and the other packages go on\nbuilding requests against `undefined`. Nothing warns you — the rest of the application keeps working, since\nit goes through the client."},{heading:`pitfalls`,content:"Leave the root on the default client instead (no `provideAtomicClient()` call), and configure it from your\nentry point:"},{heading:`pitfalls`,content:"Do not set `uiLanguage` there — `bootstrapApp()` keeps it on the interface language instead (see\nBootstrap the application)."},{heading:`pitfalls`,content:"Once an application provides a client, calling a **free function** (`fetchQuery()`, `login()`, …) still runs\non the *default* client — configured from `globalConfig`, which the provided client never updates. The two\nshare the browser session (same storage keys, unless `storagePrefix` differs — and the `HttpOnly` session cookie\nis shared whenever the backends are reached through the same host and path, whatever the prefix), so requests\nstill succeed; only the configuration silently diverges. `backendUrl` is the one that bites, since `initializeConfig()` writes it\nto the client only."},{heading:`pitfalls`,content:"Adopt `injectAtomicClient()` everywhere once a client is provided; do not mix free functions and a provided\nclient in the same application."},{heading:`pitfalls`,content:"A recovery hook (`client.config.auth.recoverFromUnauthorized`) usually performs requests of its own. If one of\nthose comes back 401, the client calls the hook again — and a hook that returns the recovery already in flight\nwaits on itself, silently. Pass `noRecovery: true` on the requests your recovery makes, and have it refuse\nre-entry while a recovery is already running."},{heading:`whats-next`,content:`Give a route or component subtree its own client, plus the stores and services it needs.`},{heading:`whats-next`,content:`Sign the user in and initialize the application's stores before the first view renders.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`configuration-known-only-at-start-up`,content:`Configuration known only at start-up`},{id:`reading-the-client-and-checking-the-session-without-redirecting`,content:`Reading the client and checking the session without redirecting`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#configuration-known-only-at-start-up`,title:(0,n.jsx)(n.Fragment,{children:`Configuration known only at start-up`})},{depth:3,url:`#reading-the-client-and-checking-the-session-without-redirecting`,title:(0,n.jsx)(n.Fragment,{children:`Reading the client and checking the session without redirecting`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,TypeTable:f}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`Every store, service and component in this library reaches the Sinequa backend through `,(0,n.jsx)(t.strong,{children:`one client`}),`,
resolved from the `,(0,n.jsx)(t.code,{children:`ATOMIC_CLIENT`}),` injection token. `,(0,n.jsx)(t.code,{children:`provideAtomicClient()`}),` is how an application gives that
token its own client instead of the default one.`]}),`
`,(0,n.jsx)(a,{title:`Concept — the default client`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`ATOMIC_CLIENT`}),` defaults to the client backing `,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),`'s free functions (`,(0,n.jsx)(t.code,{children:`login()`}),`, `,(0,n.jsx)(t.code,{children:`fetchQuery()`}),`,
…), whose configuration `,(0,n.jsx)(t.strong,{children:`is`}),` `,(0,n.jsx)(t.code,{children:`globalConfig`}),`. An application that never calls `,(0,n.jsx)(t.code,{children:`provideAtomicClient()`}),` behaves
exactly as before — there is nothing to migrate.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`atomic-client-basic`,title:`An isolated client at the application root`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`app.config.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ApplicationConfig, provideAppInitializer } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { bootstrapApp, provideAtomicClient } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` appConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ApplicationConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  providers: [`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // backendUrl may be omitted — bootstrapApp derives it from the browser URL.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    provideAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ app: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"my-app"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }),`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    provideAppInitializer`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` bootstrapApp`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ createRoutes: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` })),`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ],`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`};`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`provideAtomicClient(config)`}),` registers a factory for `,(0,n.jsx)(t.code,{children:`ATOMIC_CLIENT`}),` that calls
`,(0,n.jsx)(t.code,{children:`createAtomicClient(config)`}),` from `,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),` — one client, one configuration, one session, one set of
event subscribers, isolated from whatever the default client is doing. `,(0,n.jsx)(t.code,{children:`injectAtomicClient()`}),` is
`,(0,n.jsx)(t.code,{children:`inject(ATOMIC_CLIENT)`}),` under a clearer name.`]}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 519.889 362.40000000000003" width="519.889" height="362.40000000000003" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="App" data-to="Token" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="provideAtomicClient(config)" points="116.413,44.900000000000006 116.413,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Route" data-to="Token2" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="provideAtomicClient(config2) — shadows the token" points="382.3575,44.900000000000006 382.3575,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Token" data-to="Store" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="injectAtomicClient()" points="116.413,198.10000000000002 116.413,314.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Token2" data-to="SubtreeStore" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="injectAtomicClient()" points="382.3575,198.10000000000002 382.3575,314.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="App" data-to="Token" data-label="provideAtomicClient(config)">
  <rect x="43.41299999999998" y="87.9" width="145.954" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="116.38999999999999" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">provideAtomicClient(config)</text>
</g>
<g class="edge-label" data-from="Route" data-to="Token2" data-label="provideAtomicClient(config2) — shadows the token">
  <rect x="257.8575" y="87.9" width="248.12199999999999" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="381.9185" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">provideAtomicClient(config2) — shadows the token</text>
</g>
<g class="edge-label" data-from="Token" data-to="Store" data-label="injectAtomicClient()">
  <rect x="63.41299999999998" y="241.1" width="105.56200000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="116.19399999999999" y="256.25" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">injectAtomicClient()</text>
</g>
<g class="edge-label" data-from="Token2" data-to="SubtreeStore" data-label="injectAtomicClient()">
  <rect x="329.35749999999996" y="241.1" width="105.56200000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="382.13849999999996" y="256.25" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">injectAtomicClient()</text>
</g>
<g class="node" data-id="App" data-label="Application root" data-shape="rectangle">
  <rect x="49.866499999999995" y="8" width="133.09300000000002" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="116.41300000000001" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Application root</text>
</g>
<g class="node" data-id="Token" data-label="ATOMIC_CLIENT" data-shape="subroutine">
  <rect x="43.19750000000001" y="161.2" width="146.43099999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="51.19750000000001" y1="161.2" x2="51.19750000000001" y2="198.1" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="181.6285" y1="161.2" x2="181.6285" y2="198.1" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="116.41300000000001" y="179.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">ATOMIC_CLIENT</text>
</g>
<g class="node" data-id="Route" data-label="A route/component subtree" data-shape="rectangle">
  <rect x="282.466" y="8" width="199.783" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="382.3575" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">A route/component subtree</text>
</g>
<g class="node" data-id="Token2" data-label="ATOMIC_CLIENT (subtree)" data-shape="subroutine">
  <rect x="281.35450000000003" y="161.2" width="202.00599999999994" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="289.35450000000003" y1="161.2" x2="289.35450000000003" y2="198.1" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="475.3605" y1="161.2" x2="475.3605" y2="198.1" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="382.3575" y="179.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">ATOMIC_CLIENT (subtree)</text>
</g>
<g class="node" data-id="Store" data-label="Stores, services, components" data-shape="rectangle">
  <rect x="8" y="314.40000000000003" width="216.826" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="116.413" y="332.85" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Stores, services, components</text>
</g>
<g class="node" data-id="SubtreeStore" data-label="Same stores/services, in that subtree" data-shape="rectangle">
  <rect x="252.82600000000002" y="314.40000000000003" width="259.063" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="382.3575" y="332.85" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Same stores/services, in that subtree</text>
</g>
</svg>`,chart:`flowchart TD
    App["Application root"] -- "provideAtomicClient(config)" --> Token[["ATOMIC_CLIENT"]]
    Route["A route/component subtree"] -- "provideAtomicClient(config2) — shadows the token" --> Token2[["ATOMIC_CLIENT (subtree)"]]
    Token -- "injectAtomicClient()" --> Store["Stores, services, components"]
    Token2 -- "injectAtomicClient()" --> SubtreeStore["Same stores/services, in that subtree"]`}),`
`,(0,n.jsxs)(t.p,{children:[`Registering `,(0,n.jsx)(t.code,{children:`provideAtomicClient()`}),` again in a route or component injector shadows the token for that subtree
only — which is how a second backend is served (see `,(0,n.jsx)(t.a,{href:`/atomic-angular/integration/atomic-scope`,children:`Serve a second backend`}),`).
Providing the client alone is rarely what a subtree serving a second backend wants, though: the library's
stores and services stay bound to whichever client was in scope when they were first constructed — use
`,(0,n.jsx)(t.code,{children:`provideAtomicScope()`}),` for a self-contained subtree.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`configuration-known-only-at-start-up`,children:`Configuration known only at start-up`}),`
`,(0,n.jsxs)(t.p,{children:[`Pass a `,(0,n.jsx)(t.strong,{children:`function`}),` instead of an object when part of the configuration is resolved after this module is
evaluated — an SPFx web part supplying `,(0,n.jsx)(t.code,{children:`backendUrl`}),` at runtime, say. The object form is captured when the
providers are declared; the function form runs when the injector actually builds the client.`]}),`
`,(0,n.jsx)(c,{id:`atomic-client-late-config`,title:`Configuration resolved at runtime`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`app.config.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`provideAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` ({ `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`...`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`environment, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`...`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`hostOverrides`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() }))`})]})})})})})}),`
`,(0,n.jsx)(t.h3,{id:`reading-the-client-and-checking-the-session-without-redirecting`,children:`Reading the client and checking the session without redirecting`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`login()`}),` is not a question — for `,(0,n.jsx)(t.code,{children:`oauth`}),`/`,(0,n.jsx)(t.code,{children:`saml`}),` it navigates away to the identity provider. Ask
`,(0,n.jsx)(t.code,{children:`hasSession()`}),` instead to decide what to render.`]}),`
`,(0,n.jsx)(c,{id:`atomic-client-read`,title:`Deciding what to render`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, inject } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { injectAtomicClient } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"``"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` })`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` client`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` injectAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(); `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// or inject(ATOMIC_CLIENT)`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` isCredentialsMode`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.client.config.authMode?.kind `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`===`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "credentials"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` checkSession`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // Answers from the stored token when there is one, asks the server otherwise —`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // never redirects, never throws.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.client.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`hasSession`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`client.auth.isRedirectPending()`}),` tells a provider handshake apart from a plain missing session.
`,(0,n.jsx)(t.code,{children:`client.storagePrefix`}),` reads back the prefix namespacing this client's storage keys.`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(f,{type:{"provideAtomicClient(config)":{type:`AtomicClientConfig | (() => AtomicClientConfig)`,description:`Registers an isolated client on ATOMIC_CLIENT for the injector it is called from. Returns EnvironmentProviders.`},"atomicClientProvider(config)":{type:`AtomicClientConfig | (() => AtomicClientConfig)`,description:`The same client as an ordinary Provider, for a component's providers array (typed Provider[], rejects EnvironmentProviders).`},"injectAtomicClient()":{type:`() => AtomicClient`,description:`inject(ATOMIC_CLIENT), for readability. Must be called from an injection context.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`An application using @sinequa/agent or @sinequa/assistant stops working after adding provideAtomicClient()`,children:[(0,n.jsxs)(t.p,{children:[`Those packages read `,(0,n.jsx)(t.code,{children:`globalConfig.backendUrl`}),`/`,(0,n.jsx)(t.code,{children:`.app`}),`/`,(0,n.jsx)(t.code,{children:`.userOverride*`}),` directly — they know nothing of
`,(0,n.jsx)(t.code,{children:`ATOMIC_CLIENT`}),`. A client created by `,(0,n.jsx)(t.code,{children:`provideAtomicClient()`}),` keeps a `,(0,n.jsx)(t.em,{children:`snapshot`}),` of the configuration it was
handed, so `,(0,n.jsx)(t.code,{children:`initializeConfig()`}),` resolves `,(0,n.jsx)(t.code,{children:`backendUrl`}),` on that client alone, and the other packages go on
building requests against `,(0,n.jsx)(t.code,{children:`undefined`}),`. Nothing warns you — the rest of the application keeps working, since
it goes through the client.`]}),(0,n.jsxs)(t.p,{children:[`Leave the root on the default client instead (no `,(0,n.jsx)(t.code,{children:`provideAtomicClient()`}),` call), and configure it from your
entry point:`]}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`main.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`setGlobalConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(environment);`})]})})})}),(0,n.jsxs)(t.p,{children:[`Do not set `,(0,n.jsx)(t.code,{children:`uiLanguage`}),` there — `,(0,n.jsx)(t.code,{children:`bootstrapApp()`}),` keeps it on the interface language instead (see
`,(0,n.jsx)(t.a,{href:`/atomic-angular/integration/bootstrap-app`,children:`Bootstrap the application`}),`).`]})]}),(0,n.jsxs)(r,{title:`Requests silently use a configuration nobody maintains`,children:[(0,n.jsxs)(t.p,{children:[`Once an application provides a client, calling a `,(0,n.jsx)(t.strong,{children:`free function`}),` (`,(0,n.jsx)(t.code,{children:`fetchQuery()`}),`, `,(0,n.jsx)(t.code,{children:`login()`}),`, …) still runs
on the `,(0,n.jsx)(t.em,{children:`default`}),` client — configured from `,(0,n.jsx)(t.code,{children:`globalConfig`}),`, which the provided client never updates. The two
share the browser session (same storage keys, unless `,(0,n.jsx)(t.code,{children:`storagePrefix`}),` differs — and the `,(0,n.jsx)(t.code,{children:`HttpOnly`}),` session cookie
is shared whenever the backends are reached through the same host and path, whatever the prefix), so requests
still succeed; only the configuration silently diverges. `,(0,n.jsx)(t.code,{children:`backendUrl`}),` is the one that bites, since `,(0,n.jsx)(t.code,{children:`initializeConfig()`}),` writes it
to the client only.`]}),(0,n.jsxs)(t.p,{children:[`Adopt `,(0,n.jsx)(t.code,{children:`injectAtomicClient()`}),` everywhere once a client is provided; do not mix free functions and a provided
client in the same application.`]})]}),(0,n.jsx)(r,{title:`A 401 recovery hook seems to hang forever`,children:(0,n.jsxs)(t.p,{children:[`A recovery hook (`,(0,n.jsx)(t.code,{children:`client.config.auth.recoverFromUnauthorized`}),`) usually performs requests of its own. If one of
those comes back 401, the client calls the hook again — and a hook that returns the recovery already in flight
waits on itself, silently. Pass `,(0,n.jsx)(t.code,{children:`noRecovery: true`}),` on the requests your recovery makes, and have it refuse
re-entry while a recovery is already running.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Serve a second backend`,href:`/atomic-angular/integration/atomic-scope`,children:(0,n.jsx)(t.p,{children:`Give a route or component subtree its own client, plus the stores and services it needs.`})}),(0,n.jsx)(o,{title:`Bootstrap the application`,href:`/atomic-angular/integration/bootstrap-app`,children:(0,n.jsx)(t.p,{children:`Sign the user in and initialize the application's stores before the first view renders.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};