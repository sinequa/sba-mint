import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Connect a backend`,description:`Point Mint at your own Sinequa server — the four things that decide which server it talks to, why a development build needs a proxy, and how it signs the user in.`,icon:`PlugZap`},i=`

Two settings decide which server Mint talks to, and they answer different questions: an
\`environment.ts\` file says *which application* on that server, and a proxy configuration says
*where the server is*. Getting one right and not the other is the usual first stumble.

<Callout title="Concept — app">
  A Sinequa server hosts several **apps**. An app is a named configuration: which query web
  services exist, which columns are indexed, which authentication providers are offered, and the
  customisation JSON the interface reads. \`app: "mint_rnd"\` is not a URL and not a database — it is
  the name of that configuration on the server.
</Callout>

## Minimal example [#minimal-example]

Point it at your own app, on your own server. Two files, and nothing else has to change.

\`\`\`ts title="src/environments/environment.ts"
import { AuthMode } from "@sinequa/atomic";
import { Environment } from "./env.model";

export const environment: Environment = {
  production: false,
  app: "<your-app>",
  authMode: AuthMode.oauth("<your-oauth-provider>")
};
\`\`\`

\`\`\`json title="proxy.conf.json"
[
  {
    "context": ["/api", "/xdownload", "/auth/redirect", "/saml/redirect", "/r", "/endpoints", "/assets"],
    "target": "https://<your-sinequa-server>",
    "secure": false,
    "changeOrigin": true,
    "ws": true
  }
]
\`\`\`

\`secure: false\` accepts a self-signed certificate on the target, which internal servers usually
have. \`changeOrigin\` rewrites the \`Origin\` header so the server does not reject the request as
cross-site.

<Callout title="authMode, not the older keys">
  \`authMode\` is the single source of truth for how the application authenticates, and the
  \`AuthMode.*\` constructors are how you build one — \`oauth(provider)\`, \`saml(provider)\`,
  \`bearer(token)\`, \`sso()\`, \`credentials()\`.

  The flat keys \`autoOAuthProvider\`, \`autoSAMLProvider\` and \`bearerToken\` still work, and each is
  consulted *second*. Not "whichever is set", though — the fallback triggers on a **mismatch of kind**:
  a \`bearer\` mode carrying an empty token returns that empty token and never looks at \`bearerToken\`.

  They are worth knowing rather than hiding, for two reasons. Mint's own \`environment.ts\` still uses
  \`autoOAuthProvider\`, so a reader meets it immediately. And the library writes resolved providers back
  into the configuration under those same keys, so "legacy" here does not mean "unused".

  New configuration belongs in \`authMode\` all the same, and there is a case where nothing else will do:
  \`AtomicClientConfig\`, which \`createAtomicClient()\` takes, has no \`autoOAuthProvider\` field at all. For
  a second client the mode is the only place left to say it.

  Nothing in an editor will tell you any of this. The three flat keys carry no deprecation marker —
  while the older \`useCredentials\` / \`useSSO\` / \`useSAML\` booleans, declared four lines below them in the
  same type, do.
</Callout>

## How it works [#how-it-works]

Four steps, and the order is what makes them work.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 366.20599999999996 650.3&#x22; width=&#x22;366.20599999999996&#x22; height=&#x22;650.3&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;183.10299999999998,44.900000000000006 183.10299999999998,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;183.10299999999998,129.8 183.10299999999998,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;183.10299999999998,214.70000000000002 183.10299999999998,262.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D&#x22; data-to=&#x22;E&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;183.10299999999998,299.6 183.10299999999998,347.6&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;E&#x22; data-to=&#x22;F&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;183.10299999999998,384.5 183.10299999999998,432.5&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;F&#x22; data-to=&#x22;G&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;183.10299999999998,469.4 183.10299999999995,517.4&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;G&#x22; data-to=&#x22;H&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;183.10299999999995,554.3 183.10299999999995,602.3&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;environment.ts&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;119.14999999999998&#x22; y=&#x22;8&#x22; width=&#x22;127.906&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;183.10299999999998&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>environment.ts</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;setGlobalConfig(environment), in main.ts&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;47.273000000000025&#x22; y=&#x22;92.9&#x22; width=&#x22;271.6599999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;183.10299999999998&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>setGlobalConfig(environment), in main.ts</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;globalConfig — the module-level object&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;54.31250000000003&#x22; y=&#x22;177.8&#x22; width=&#x22;257.5809999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;183.10299999999998&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>globalConfig — the module-level object</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;bootstrapApp() — provideAppInitializer&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;50.97800000000004&#x22; y=&#x22;262.70000000000005&#x22; width=&#x22;264.2499999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;183.10299999999998&#x22; y=&#x22;281.15000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>bootstrapApp() — provideAppInitializer</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;GET api/v1/app?app=name&amp;preLogin=true&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;38.01050000000001&#x22; y=&#x22;347.6&#x22; width=&#x22;290.18499999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;183.10299999999998&#x22; y=&#x22;366.05&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>GET api/v1/app?app=name&amp;preLogin=true</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;F&#x22; data-label=&#x22;authMode and backendUrl resolved into globalConfig&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;432.5&#x22; width=&#x22;350.20599999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;183.10299999999998&#x22; y=&#x22;450.95&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>authMode and backendUrl resolved into globalConfig</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;G&#x22; data-label=&#x22;sign-in&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;142.49149999999997&#x22; y=&#x22;517.4&#x22; width=&#x22;81.22299999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;183.10299999999995&#x22; y=&#x22;535.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>sign-in</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;H&#x22; data-label=&#x22;services and stores are constructed&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;54.68299999999998&#x22; y=&#x22;602.3&#x22; width=&#x22;256.84&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;183.10299999999995&#x22; y=&#x22;620.75&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>services and stores are constructed</text>
</g>
</svg>"
  chart="flowchart TD
  A[&#x22;environment.ts&#x22;] --> B[&#x22;setGlobalConfig(environment), in main.ts&#x22;]
  B --> C[&#x22;globalConfig — the module-level object&#x22;]
  C --> D[&#x22;bootstrapApp() — provideAppInitializer&#x22;]
  D --> E[&#x22;GET api/v1/app?app=name&preLogin=true&#x22;]
  E --> F[&#x22;authMode and backendUrl resolved into globalConfig&#x22;]
  F --> G[&#x22;sign-in&#x22;]
  G --> H[&#x22;services and stores are constructed&#x22;]"
/>

**There is one \`globalConfig\`, and the default client's configuration *is* it.** \`setGlobalConfig\`
copies your object into that module-level one — it does not keep your object — and the client
backing the free functions holds a reference to it, not a snapshot. Everything downstream therefore
sees the same values, including \`@sinequa/agent\`, which reads
\`globalConfig.app\`, \`.backendUrl\` and the impersonation fields directly and knows nothing of any
client.

That is why \`app.config.ts\` deliberately provides no \`provideAtomicClient()\`: an isolated client
gets its own configuration object, so \`initializeConfig()\` resolves \`backendUrl\` on that copy alone
and the agent goes on building \`undefined/api/v2/agent/…\`.

**Authentication is asked for, not declared.** The pre-login call is \`GET api/v1/app\` with
\`?app=<name>&preLogin=true\`, and it happens before anyone signs in: the response says which
providers the app offers, and \`authMode\` is resolved from it. \`autoOAuthProvider\` names which one to
use without asking. It is skipped entirely when the mode is already known to be \`credentials\`.

**\`backendUrl\` is resolved by that same step**, which is why nothing may be constructed before it.
When it is unset the fallback is simply \`window.location.origin\` — in development that is the dev
server, which is what the proxy makes correct; on a deployed build it is the Sinequa server itself.

### Why a proxy at all [#why-a-proxy-at-all]

A development build is served from \`https://localhost:4200\`, and the Sinequa server is somewhere
else. A browser refuses a cross-origin request that carries credentials unless the server opts in,
and authentication here rides on cookies. So the dev server forwards those paths itself: to the
browser everything is same-origin, and the cookie flows.

A **deployed** build has no such problem — the Sinequa server serves the application, so its API
calls are already same-origin. There is no proxy in production, and nothing to configure: this is
a development-only concern that looks like a deployment one.

## Recipes [#recipes]

### Use a server running on your own machine [#use-a-server-running-on-your-own-machine]

\`\`\`sh
npm run start:backend -- local
\`\`\`

Same as \`npm start\`, but proxied to \`http://localhost\` through the \`local\` backend of \`backends.json\`.
Override its app or authentication in \`backends.local.json\` (see below).

### Switch between several backends [#switch-between-several-backends]

When you move between servers, editing \`environment.ts\` and \`proxy.conf.json\` back and forth is both
tedious and risky — a local value ends up committed. Name the backends instead:

\`\`\`sh
npm run start:backend                 # list them
npm run start:backend -- dev          # serve against one
npm run start:backend -- local --port=4300   # anything after the name goes to ng serve
\`\`\`

The committed ones live in \`backends.json\`; yours go in \`backends.local.json\`, which git ignores. An
entry there adds a backend, or overrides a committed one key by key:

\`\`\`json title="backends.local.json"
{
  "my-server": {
    "description": "Our staging server",
    "target": "https://sinequa.staging.example.com",
    "app": "<your-app>",
    "auth": "oauth:<your-oauth-provider>"
  },
  "local": { "app": "<your-local-app>" }
}
\`\`\`

<TypeTable
  type="{
  target: { type: &#x22;string&#x22;, description: &#x22;The server the dev server proxies to. Required.&#x22; },
  app: { type: &#x22;string&#x22;, description: &#x22;The app name, written as \`app\` in the environment.&#x22; },
  auth: {
    type: &#x22;string&#x22;,
    description:
      &#x22;\`oauth:<provider>\`, \`saml:<provider>\`, \`sso\` or \`credentials\`, written as the matching \`AuthMode.*\` call. There is deliberately no bearer form: a token does not belong in a file.&#x22;
  },
  environment: { type: &#x22;object&#x22;, description: &#x22;Any other \`Environment\` key, copied as is (\`uiLanguage\`, \`loginPath\`…).&#x22; },
  proxy: {
    type: &#x22;object&#x22;,
    description: &#x22;Options merged into the proxy entry — \`context\` replaces the list of proxied paths, \`headers\` adds headers.&#x22;
  },
  description: { type: &#x22;string&#x22;, description: &#x22;Shown when the backends are listed.&#x22; }
}"
/>

The script writes two untracked files — \`src/environments/environment.backend.ts\` and
\`proxy.conf.backend.json\` — and runs \`ng serve --configuration backend\`, whose build configuration
swaps that environment in through \`fileReplacements\`. \`environment.ts\` and \`proxy.conf.json\` are never
touched, so \`npm start\` keeps its default. Edit \`backends*.json\`, not the generated files: they are
rewritten on every start.

### Authenticate with a server-to-server token [#authenticate-with-a-server-to-server-token]

For a script or a test harness, with no interactive sign-in.

\`\`\`ts title="src/environments/environment.ts"
import { AuthMode } from "@sinequa/atomic";
import { Environment } from "./env.model";

export const environment: Environment = {
  production: false,
  app: "<your-app>",
  // sessionCookie: false — no browser here, so exchanging the token for a
  // server session buys nothing. It defaults to true.
  authMode: AuthMode.bearer("<your-token>", { sessionCookie: false })
};
\`\`\`

\`sessionCookie\` is the option worth knowing about on this mode. Left at its default, the token is
exchanged through \`security.webtoken\` to open a real server session, and a server that refuses the
exchange falls back to sending the header alone. For a headless consumer that roundtrip has no
purpose, since there is nothing to load pages on its own.

<Callout type="warn">
  A token in a committed file is a credential in your version control history. This form is for
  local experiments; anything durable belongs in an untracked file or an environment-specific build
  configuration.
</Callout>

### Build for a different target [#build-for-a-different-target]

\`src/environments/\` holds one file per build configuration — \`environment.production.ts\`
and \`environment.spfx.production.ts\` — and \`angular.json\` swaps them in
through \`fileReplacements\`. Adding a target means adding a file and a configuration, not adding a
runtime switch.

## Options [#options]

The keys of \`environment.ts\` that matter here. \`Environment\` is
\`Partial<AppGlobalConfig> & { production: boolean }\`, so anything the library reads can go in it —
[the full list is in atomic's reference](/atomic/reference/config-keys), including the keys
nothing reads.

<TypeTable
  type="{
  production: {
    type: &#x22;boolean&#x22;,
    description:
      &#x22;Angular's own flag, not Sinequa's — the only key that is not part of AppGlobalConfig. It is what \`environment.production.ts\` sets to true.&#x22;
  },
  app: {
    type: &#x22;string&#x22;,
    description:
      &#x22;The name of the app configuration on the server. Not strictly required: when it is unset, start-up derives it from the URL path, matching /app/<name> or /app-debug/<name> — which is exactly how a build served by Sinequa works. On a dev server at the root that regex misses, and the first call goes out with an empty app name, so in development it is required in practice.&#x22;
  },
  backendUrl: {
    type: &#x22;string&#x22;,
    description:
      &#x22;The server's address. Left unset here, and start-up then falls back to window.location.origin — unconditionally, not only in development. In development the proxy makes that origin the right answer; on a deployed build the server is the origin anyway. Set it only when neither is true.&#x22;
  },
  authMode: {
    type: &#x22;AuthMode&#x22;,
    description:
      &#x22;The single source of truth for how the application authenticates. Built with the AuthMode.* constructors: oauth(provider), saml(provider), bearer(token, { sessionCookie }), sso(), credentials(), unknown(). Resolved before sign-in, and consulted before any of the older keys below.&#x22;
  },
  autoOAuthProvider: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Legacy shorthand for AuthMode.oauth(provider) — consulted only when the mode does not name a provider. The string is passed through as given; nothing checks it against what the app declares. Mint's own environment.ts still uses this key.&#x22;
  },
  autoSAMLProvider: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Legacy shorthand for AuthMode.saml(provider), same precedence. Mint's default environment has it commented out beside the OAuth one.&#x22;
  },
  bearerToken: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Legacy shorthand for AuthMode.bearer(token) — consulted only when the mode carries no token, and it cannot express the sessionCookie option. A bearer mode is checked before any session probe or sign-in form, so it skips interactive authentication entirely, and throws if the server refuses the token rather than falling back.&#x22;
  },
  uiLanguage: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Sent as \`ui-language\` in the body of requests that have one, so GETs are excluded. Setting it here has little effect in Mint: bootstrapApp subscribes to transloco's language changes and calls client.configure({ uiLanguage }), which takes precedence. Note the request also always carries a \`locale\`, falling back to navigator.language — so the server is never left with nothing.&#x22;
  }
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Requests go to \`/undefined/api/v1/...\`">
    Something was constructed before \`bootstrapApp()\` resolved \`backendUrl\`. The order in
    \`app.config.ts\` is load-bearing: \`provideAppInitializer(() => bootstrapApp(…))\` runs first, and
    nothing in that factory may eagerly \`inject(ApplicationService)\` — doing so builds it and its
    stores while \`backendUrl\` is still unset.

    The same symptom on \`api/v2/agent/…\` specifically has a different cause: a client provided through
    \`provideAtomicClient()\`, which snapshots the configuration instead of sharing it. The agent reads
    \`globalConfig\` directly, so it never sees the snapshot's resolved value.
  </Accordion>

  <Accordion title="Every request answers 401, and only the agent page is affected">
    Two channels reach the backend and each carries its own authentication. \`@sinequa/atomic\`'s client
    adds the CSRF, bearer and impersonation headers itself. \`@sinequa/agent\`
    uses Angular's \`HttpClient\` and builds its own requests — for it, the headers come from the
    interceptor chain registered in \`app.config.ts\`.

    Dropping \`provideHttpClient(withInterceptors(appInterceptors))\` therefore leaves the client's
    requests working perfectly and answers 401 on every agent call. The chain lives in its own file
    because the SPFx build swaps it for one that inserts the Azure AD interceptor.
  </Accordion>

  <Accordion title="The browser reports a CORS error in development">
    The request escaped the proxy. Its path is not in the \`context\` array of \`proxy.conf.json\` — that
    list is exact, not a prefix tree with surprises, and a request to a path outside it goes straight
    to \`localhost:4200\`, which does not serve it.

    Add the path. If it is a Sinequa endpoint you did not expect to need, the network tab's full URL
    tells you which one.
  </Accordion>

  <Accordion title="A mode and a flat key are both in force, in different places">
    Setting \`authMode: AuthMode.oauth("x")\` *and* leaving a \`bearerToken\` in the configuration puts two
    authentications in play at once. Detection returns \`oauth\`, because an explicit mode wins — and the
    header builder still attaches \`Authorization: Bearer t\`, because the bearer resolver falls back to the
    flat key whenever the mode's kind is not \`bearer\`.

    Both behaviours are as written; nothing in the library asserts an intended outcome for the
    combination. Treat it as a configuration to avoid rather than a feature: say it once, in \`authMode\`.

    There is a matching write-time surprise. An explicit \`authMode\` in the same \`setGlobalConfig\` call
    short-circuits the translation of the legacy booleans, so
    \`setGlobalConfig({ authMode: AuthMode.sso(), useCredentials: true })\` yields \`sso\` and discards the
    boolean in silence.
  </Accordion>

  <Accordion title="No \`autoOAuthProvider\`, and the user gets a login form rather than a choice">
    There is **no provider picker**. When nothing selects a provider and no session or server-side
    authentication answers, the mode falls back to \`credentials\` — a username and password form. The
    library logs the reason ("No provider, no session and no server-side authentication — falling back
    to the credentials form"), which is the only signal you get.

    So an app that offers three OAuth providers still shows a password form unless one is named here.
    Choosing among them is not something the interface does for you.
  </Accordion>

  <Accordion title="Changing environment.ts appears to do nothing">
    \`environment.ts\` is compiled in, not read at runtime, so the dev server has to rebuild — usually it
    does. The case where nothing you edit is the file being used is a build configuration that swaps it
    through \`fileReplacements\`, and which ones do is worth checking rather than assuming: \`production\`
    and \`spfx-production\` replace the environment. The \`spfx\` configuration does **not** —
    it swaps only \`main.ts\` and the interceptors — so \`ng serve --configuration spfx\` really does read
    \`environment.ts\`.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Your first change" href="/mint/start/first-customization">
    Replace the logo, and meet the layering that every other customisation follows.
  </Card>

  <Card title="Configuration keys" href="/atomic/reference/config-keys">
    Every key the library reads — including the ones it does not, whose names promise otherwise.
  </Card>

  <Card title="How authentication works" href="/atomic/auth/how-it-works">
    Provider detection, sign-in and session recovery, in the library that performs them.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`Two settings decide which server Mint talks to, and they answer different questions: an
\`environment.ts\` file says *which application* on that server, and a proxy configuration says
*where the server is*. Getting one right and not the other is the usual first stumble.`},{heading:void 0,content:`A Sinequa server hosts several **apps**. An app is a named configuration: which query web
services exist, which columns are indexed, which authentication providers are offered, and the
customisation JSON the interface reads. \`app: "mint_rnd"\` is not a URL and not a database — it is
the name of that configuration on the server.`},{heading:`minimal-example`,content:`Point it at your own app, on your own server. Two files, and nothing else has to change.`},{heading:`minimal-example`,content:"`secure: false` accepts a self-signed certificate on the target, which internal servers usually\nhave. `changeOrigin` rewrites the `Origin` header so the server does not reject the request as\ncross-site."},{heading:`minimal-example`,content:"`authMode` is the single source of truth for how the application authenticates, and the\n`AuthMode.*` constructors are how you build one — `oauth(provider)`, `saml(provider)`,\n`bearer(token)`, `sso()`, `credentials()`."},{heading:`minimal-example`,content:'The flat keys `autoOAuthProvider`, `autoSAMLProvider` and `bearerToken` still work, and each is\nconsulted *second*. Not "whichever is set", though — the fallback triggers on a **mismatch of kind**:\na `bearer` mode carrying an empty token returns that empty token and never looks at `bearerToken`.'},{heading:`minimal-example`,content:'They are worth knowing rather than hiding, for two reasons. Mint\'s own `environment.ts` still uses\n`autoOAuthProvider`, so a reader meets it immediately. And the library writes resolved providers back\ninto the configuration under those same keys, so "legacy" here does not mean "unused".'},{heading:`minimal-example`,content:"New configuration belongs in `authMode` all the same, and there is a case where nothing else will do:\n`AtomicClientConfig`, which `createAtomicClient()` takes, has no `autoOAuthProvider` field at all. For\na second client the mode is the only place left to say it."},{heading:`minimal-example`,content:"Nothing in an editor will tell you any of this. The three flat keys carry no deprecation marker —\nwhile the older `useCredentials` / `useSSO` / `useSAML` booleans, declared four lines below them in the\nsame type, do."},{heading:`how-it-works`,content:`Four steps, and the order is what makes them work.`},{heading:`how-it-works`,content:"**There is one `globalConfig`, and the default client's configuration *is* it.** `setGlobalConfig`\ncopies your object into that module-level one — it does not keep your object — and the client\nbacking the free functions holds a reference to it, not a snapshot. Everything downstream therefore\nsees the same values, including `@sinequa/agent`, which reads\n`globalConfig.app`, `.backendUrl` and the impersonation fields directly and knows nothing of any\nclient."},{heading:`how-it-works`,content:"That is why `app.config.ts` deliberately provides no `provideAtomicClient()`: an isolated client\ngets its own configuration object, so `initializeConfig()` resolves `backendUrl` on that copy alone\nand the agent goes on building `undefined/api/v2/agent/…`."},{heading:`how-it-works`,content:"**Authentication is asked for, not declared.** The pre-login call is `GET api/v1/app` with\n`?app=<name>&preLogin=true`, and it happens before anyone signs in: the response says which\nproviders the app offers, and `authMode` is resolved from it. `autoOAuthProvider` names which one to\nuse without asking. It is skipped entirely when the mode is already known to be `credentials`."},{heading:`how-it-works`,content:"**`backendUrl` is resolved by that same step**, which is why nothing may be constructed before it.\nWhen it is unset the fallback is simply `window.location.origin` — in development that is the dev\nserver, which is what the proxy makes correct; on a deployed build it is the Sinequa server itself."},{heading:`why-a-proxy-at-all`,content:`A development build is served from \`https://localhost:4200\`, and the Sinequa server is somewhere
else. A browser refuses a cross-origin request that carries credentials unless the server opts in,
and authentication here rides on cookies. So the dev server forwards those paths itself: to the
browser everything is same-origin, and the cookie flows.`},{heading:`why-a-proxy-at-all`,content:`A **deployed** build has no such problem — the Sinequa server serves the application, so its API
calls are already same-origin. There is no proxy in production, and nothing to configure: this is
a development-only concern that looks like a deployment one.`},{heading:`use-a-server-running-on-your-own-machine`,content:"Same as `npm start`, but proxied to `http://localhost` through the `local` backend of `backends.json`.\nOverride its app or authentication in `backends.local.json` (see below)."},{heading:`switch-between-several-backends`,content:"When you move between servers, editing `environment.ts` and `proxy.conf.json` back and forth is both\ntedious and risky — a local value ends up committed. Name the backends instead:"},{heading:`switch-between-several-backends`,content:"The committed ones live in `backends.json`; yours go in `backends.local.json`, which git ignores. An\nentry there adds a backend, or overrides a committed one key by key:"},{heading:`switch-between-several-backends`,content:'<TypeTable\n  type="{\n  target: { type: &#x22;string&#x22;, description: &#x22;The server the dev server proxies to. Required.&#x22; },\n  app: { type: &#x22;string&#x22;, description: &#x22;The app name, written as `app` in the environment.&#x22; },\n  auth: {\n    type: &#x22;string&#x22;,\n    description:\n      &#x22;`oauth:<provider>`, `saml:<provider>`, `sso` or `credentials`, written as the matching `AuthMode.*` call. There is deliberately no bearer form: a token does not belong in a file.&#x22;\n  },\n  environment: { type: &#x22;object&#x22;, description: &#x22;Any other `Environment` key, copied as is (`uiLanguage`, `loginPath`…).&#x22; },\n  proxy: {\n    type: &#x22;object&#x22;,\n    description: &#x22;Options merged into the proxy entry — `context` replaces the list of proxied paths, `headers` adds headers.&#x22;\n  },\n  description: { type: &#x22;string&#x22;, description: &#x22;Shown when the backends are listed.&#x22; }\n}"\n/>'},{heading:`switch-between-several-backends`,content:"The script writes two untracked files — `src/environments/environment.backend.ts` and\n`proxy.conf.backend.json` — and runs `ng serve --configuration backend`, whose build configuration\nswaps that environment in through `fileReplacements`. `environment.ts` and `proxy.conf.json` are never\ntouched, so `npm start` keeps its default. Edit `backends*.json`, not the generated files: they are\nrewritten on every start."},{heading:`authenticate-with-a-server-to-server-token`,content:`For a script or a test harness, with no interactive sign-in.`},{heading:`authenticate-with-a-server-to-server-token`,content:"`sessionCookie` is the option worth knowing about on this mode. Left at its default, the token is\nexchanged through `security.webtoken` to open a real server session, and a server that refuses the\nexchange falls back to sending the header alone. For a headless consumer that roundtrip has no\npurpose, since there is nothing to load pages on its own."},{heading:`authenticate-with-a-server-to-server-token`,content:`A token in a committed file is a credential in your version control history. This form is for
local experiments; anything durable belongs in an untracked file or an environment-specific build
configuration.`},{heading:`build-for-a-different-target`,content:"`src/environments/` holds one file per build configuration — `environment.production.ts`\nand `environment.spfx.production.ts` — and `angular.json` swaps them in\nthrough `fileReplacements`. Adding a target means adding a file and a configuration, not adding a\nruntime switch."},{heading:`options`,content:"The keys of `environment.ts` that matter here. `Environment` is\n`Partial<AppGlobalConfig> & { production: boolean }`, so anything the library reads can go in it —\nthe full list is in atomic's reference, including the keys\nnothing reads."},{heading:`options`,content:`<TypeTable
  type="{
  production: {
    type: &#x22;boolean&#x22;,
    description:
      &#x22;Angular's own flag, not Sinequa's — the only key that is not part of AppGlobalConfig. It is what \`environment.production.ts\` sets to true.&#x22;
  },
  app: {
    type: &#x22;string&#x22;,
    description:
      &#x22;The name of the app configuration on the server. Not strictly required: when it is unset, start-up derives it from the URL path, matching /app/<name> or /app-debug/<name> — which is exactly how a build served by Sinequa works. On a dev server at the root that regex misses, and the first call goes out with an empty app name, so in development it is required in practice.&#x22;
  },
  backendUrl: {
    type: &#x22;string&#x22;,
    description:
      &#x22;The server's address. Left unset here, and start-up then falls back to window.location.origin — unconditionally, not only in development. In development the proxy makes that origin the right answer; on a deployed build the server is the origin anyway. Set it only when neither is true.&#x22;
  },
  authMode: {
    type: &#x22;AuthMode&#x22;,
    description:
      &#x22;The single source of truth for how the application authenticates. Built with the AuthMode.* constructors: oauth(provider), saml(provider), bearer(token, { sessionCookie }), sso(), credentials(), unknown(). Resolved before sign-in, and consulted before any of the older keys below.&#x22;
  },
  autoOAuthProvider: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Legacy shorthand for AuthMode.oauth(provider) — consulted only when the mode does not name a provider. The string is passed through as given; nothing checks it against what the app declares. Mint's own environment.ts still uses this key.&#x22;
  },
  autoSAMLProvider: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Legacy shorthand for AuthMode.saml(provider), same precedence. Mint's default environment has it commented out beside the OAuth one.&#x22;
  },
  bearerToken: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Legacy shorthand for AuthMode.bearer(token) — consulted only when the mode carries no token, and it cannot express the sessionCookie option. A bearer mode is checked before any session probe or sign-in form, so it skips interactive authentication entirely, and throws if the server refuses the token rather than falling back.&#x22;
  },
  uiLanguage: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Sent as \`ui-language\` in the body of requests that have one, so GETs are excluded. Setting it here has little effect in Mint: bootstrapApp subscribes to transloco's language changes and calls client.configure({ uiLanguage }), which takes precedence. Note the request also always carries a \`locale\`, falling back to navigator.language — so the server is never left with nothing.&#x22;
  }
}"
/>`},{heading:`pitfalls`,content:"Something was constructed before `bootstrapApp()` resolved `backendUrl`. The order in\n`app.config.ts` is load-bearing: `provideAppInitializer(() => bootstrapApp(…))` runs first, and\nnothing in that factory may eagerly `inject(ApplicationService)` — doing so builds it and its\nstores while `backendUrl` is still unset."},{heading:`pitfalls`,content:"The same symptom on `api/v2/agent/…` specifically has a different cause: a client provided through\n`provideAtomicClient()`, which snapshots the configuration instead of sharing it. The agent reads\n`globalConfig` directly, so it never sees the snapshot's resolved value."},{heading:`pitfalls`,content:"Two channels reach the backend and each carries its own authentication. `@sinequa/atomic`'s client\nadds the CSRF, bearer and impersonation headers itself. `@sinequa/agent`\nuses Angular's `HttpClient` and builds its own requests — for it, the headers come from the\ninterceptor chain registered in `app.config.ts`."},{heading:`pitfalls`,content:`Dropping \`provideHttpClient(withInterceptors(appInterceptors))\` therefore leaves the client's
requests working perfectly and answers 401 on every agent call. The chain lives in its own file
because the SPFx build swaps it for one that inserts the Azure AD interceptor.`},{heading:`pitfalls`,content:"The request escaped the proxy. Its path is not in the `context` array of `proxy.conf.json` — that\nlist is exact, not a prefix tree with surprises, and a request to a path outside it goes straight\nto `localhost:4200`, which does not serve it."},{heading:`pitfalls`,content:`Add the path. If it is a Sinequa endpoint you did not expect to need, the network tab's full URL
tells you which one.`},{heading:`pitfalls`,content:'Setting `authMode: AuthMode.oauth("x")` *and* leaving a `bearerToken` in the configuration puts two\nauthentications in play at once. Detection returns `oauth`, because an explicit mode wins — and the\nheader builder still attaches `Authorization: Bearer t`, because the bearer resolver falls back to the\nflat key whenever the mode\'s kind is not `bearer`.'},{heading:`pitfalls`,content:"Both behaviours are as written; nothing in the library asserts an intended outcome for the\ncombination. Treat it as a configuration to avoid rather than a feature: say it once, in `authMode`."},{heading:`pitfalls`,content:"There is a matching write-time surprise. An explicit `authMode` in the same `setGlobalConfig` call\nshort-circuits the translation of the legacy booleans, so\n`setGlobalConfig({ authMode: AuthMode.sso(), useCredentials: true })` yields `sso` and discards the\nboolean in silence."},{heading:`pitfalls`,content:`There is **no provider picker**. When nothing selects a provider and no session or server-side
authentication answers, the mode falls back to \`credentials\` — a username and password form. The
library logs the reason ("No provider, no session and no server-side authentication — falling back
to the credentials form"), which is the only signal you get.`},{heading:`pitfalls`,content:`So an app that offers three OAuth providers still shows a password form unless one is named here.
Choosing among them is not something the interface does for you.`},{heading:`pitfalls`,content:"`environment.ts` is compiled in, not read at runtime, so the dev server has to rebuild — usually it\ndoes. The case where nothing you edit is the file being used is a build configuration that swaps it\nthrough `fileReplacements`, and which ones do is worth checking rather than assuming: `production`\nand `spfx-production` replace the environment. The `spfx` configuration does **not** —\nit swaps only `main.ts` and the interceptors — so `ng serve --configuration spfx` really does read\n`environment.ts`."},{heading:`whats-next`,content:`Replace the logo, and meet the layering that every other customisation follows.`},{heading:`whats-next`,content:`Every key the library reads — including the ones it does not, whose names promise otherwise.`},{heading:`whats-next`,content:`Provider detection, sign-in and session recovery, in the library that performs them.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`why-a-proxy-at-all`,content:`Why a proxy at all`},{id:`recipes`,content:`Recipes`},{id:`use-a-server-running-on-your-own-machine`,content:`Use a server running on your own machine`},{id:`switch-between-several-backends`,content:`Switch between several backends`},{id:`authenticate-with-a-server-to-server-token`,content:`Authenticate with a server-to-server token`},{id:`build-for-a-different-target`,content:`Build for a different target`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:3,url:`#why-a-proxy-at-all`,title:(0,n.jsx)(n.Fragment,{children:`Why a proxy at all`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#use-a-server-running-on-your-own-machine`,title:(0,n.jsx)(n.Fragment,{children:`Use a server running on your own machine`})},{depth:3,url:`#switch-between-several-backends`,title:(0,n.jsx)(n.Fragment,{children:`Switch between several backends`})},{depth:3,url:`#authenticate-with-a-server-to-server-token`,title:(0,n.jsx)(n.Fragment,{children:`Authenticate with a server-to-server token`})},{depth:3,url:`#build-for-a-different-target`,title:(0,n.jsx)(n.Fragment,{children:`Build for a different target`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,Mermaid:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`Mermaid`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`Two settings decide which server Mint talks to, and they answer different questions: an
`,(0,n.jsx)(t.code,{children:`environment.ts`}),` file says `,(0,n.jsx)(t.em,{children:`which application`}),` on that server, and a proxy configuration says
`,(0,n.jsx)(t.em,{children:`where the server is`}),`. Getting one right and not the other is the usual first stumble.`]}),`
`,(0,n.jsx)(a,{title:`Concept — app`,children:(0,n.jsxs)(t.p,{children:[`A Sinequa server hosts several `,(0,n.jsx)(t.strong,{children:`apps`}),`. An app is a named configuration: which query web
services exist, which columns are indexed, which authentication providers are offered, and the
customisation JSON the interface reads. `,(0,n.jsx)(t.code,{children:`app: "mint_rnd"`}),` is not a URL and not a database — it is
the name of that configuration on the server.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(t.p,{children:`Point it at your own app, on your own server. Two files, and nothing else has to change.`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/environments/environment.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AuthMode } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Environment } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "./env.model"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` environment`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Environment`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  production: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  app: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"<your-app>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  authMode: AuthMode.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`oauth`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"<your-oauth-provider>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`)`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`};`})})]})})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`proxy.conf.json`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  {`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    "context"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/api"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/xdownload"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/auth/redirect"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/saml/redirect"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/r"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/endpoints"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/assets"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`],`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    "target"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"https://<your-sinequa-server>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    "secure"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    "changeOrigin"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    "ws"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]`})})]})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`secure: false`}),` accepts a self-signed certificate on the target, which internal servers usually
have. `,(0,n.jsx)(t.code,{children:`changeOrigin`}),` rewrites the `,(0,n.jsx)(t.code,{children:`Origin`}),` header so the server does not reject the request as
cross-site.`]}),`
`,(0,n.jsxs)(a,{title:`authMode, not the older keys`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`authMode`}),` is the single source of truth for how the application authenticates, and the
`,(0,n.jsx)(t.code,{children:`AuthMode.*`}),` constructors are how you build one — `,(0,n.jsx)(t.code,{children:`oauth(provider)`}),`, `,(0,n.jsx)(t.code,{children:`saml(provider)`}),`,
`,(0,n.jsx)(t.code,{children:`bearer(token)`}),`, `,(0,n.jsx)(t.code,{children:`sso()`}),`, `,(0,n.jsx)(t.code,{children:`credentials()`}),`.`]}),(0,n.jsxs)(t.p,{children:[`The flat keys `,(0,n.jsx)(t.code,{children:`autoOAuthProvider`}),`, `,(0,n.jsx)(t.code,{children:`autoSAMLProvider`}),` and `,(0,n.jsx)(t.code,{children:`bearerToken`}),` still work, and each is
consulted `,(0,n.jsx)(t.em,{children:`second`}),`. Not "whichever is set", though — the fallback triggers on a `,(0,n.jsx)(t.strong,{children:`mismatch of kind`}),`:
a `,(0,n.jsx)(t.code,{children:`bearer`}),` mode carrying an empty token returns that empty token and never looks at `,(0,n.jsx)(t.code,{children:`bearerToken`}),`.`]}),(0,n.jsxs)(t.p,{children:[`They are worth knowing rather than hiding, for two reasons. Mint's own `,(0,n.jsx)(t.code,{children:`environment.ts`}),` still uses
`,(0,n.jsx)(t.code,{children:`autoOAuthProvider`}),`, so a reader meets it immediately. And the library writes resolved providers back
into the configuration under those same keys, so "legacy" here does not mean "unused".`]}),(0,n.jsxs)(t.p,{children:[`New configuration belongs in `,(0,n.jsx)(t.code,{children:`authMode`}),` all the same, and there is a case where nothing else will do:
`,(0,n.jsx)(t.code,{children:`AtomicClientConfig`}),`, which `,(0,n.jsx)(t.code,{children:`createAtomicClient()`}),` takes, has no `,(0,n.jsx)(t.code,{children:`autoOAuthProvider`}),` field at all. For
a second client the mode is the only place left to say it.`]}),(0,n.jsxs)(t.p,{children:[`Nothing in an editor will tell you any of this. The three flat keys carry no deprecation marker —
while the older `,(0,n.jsx)(t.code,{children:`useCredentials`}),` / `,(0,n.jsx)(t.code,{children:`useSSO`}),` / `,(0,n.jsx)(t.code,{children:`useSAML`}),` booleans, declared four lines below them in the
same type, do.`]})]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(t.p,{children:`Four steps, and the order is what makes them work.`}),`
`,(0,n.jsx)(c,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 366.20599999999996 650.3" width="366.20599999999996" height="650.3" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="183.10299999999998,44.900000000000006 183.10299999999998,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="183.10299999999998,129.8 183.10299999999998,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="183.10299999999998,214.70000000000002 183.10299999999998,262.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D" data-to="E" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="183.10299999999998,299.6 183.10299999999998,347.6" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="E" data-to="F" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="183.10299999999998,384.5 183.10299999999998,432.5" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="F" data-to="G" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="183.10299999999998,469.4 183.10299999999995,517.4" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="G" data-to="H" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="183.10299999999995,554.3 183.10299999999995,602.3" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="node" data-id="A" data-label="environment.ts" data-shape="rectangle">
  <rect x="119.14999999999998" y="8" width="127.906" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="183.10299999999998" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">environment.ts</text>
</g>
<g class="node" data-id="B" data-label="setGlobalConfig(environment), in main.ts" data-shape="rectangle">
  <rect x="47.273000000000025" y="92.9" width="271.6599999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="183.10299999999998" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">setGlobalConfig(environment), in main.ts</text>
</g>
<g class="node" data-id="C" data-label="globalConfig — the module-level object" data-shape="rectangle">
  <rect x="54.31250000000003" y="177.8" width="257.5809999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="183.10299999999998" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">globalConfig — the module-level object</text>
</g>
<g class="node" data-id="D" data-label="bootstrapApp() — provideAppInitializer" data-shape="rectangle">
  <rect x="50.97800000000004" y="262.70000000000005" width="264.2499999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="183.10299999999998" y="281.15000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">bootstrapApp() — provideAppInitializer</text>
</g>
<g class="node" data-id="E" data-label="GET api/v1/app?app=name&amp;preLogin=true" data-shape="rectangle">
  <rect x="38.01050000000001" y="347.6" width="290.18499999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="183.10299999999998" y="366.05" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">GET api/v1/app?app=name&amp;preLogin=true</text>
</g>
<g class="node" data-id="F" data-label="authMode and backendUrl resolved into globalConfig" data-shape="rectangle">
  <rect x="8" y="432.5" width="350.20599999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="183.10299999999998" y="450.95" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">authMode and backendUrl resolved into globalConfig</text>
</g>
<g class="node" data-id="G" data-label="sign-in" data-shape="rectangle">
  <rect x="142.49149999999997" y="517.4" width="81.22299999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="183.10299999999995" y="535.85" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">sign-in</text>
</g>
<g class="node" data-id="H" data-label="services and stores are constructed" data-shape="rectangle">
  <rect x="54.68299999999998" y="602.3" width="256.84" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="183.10299999999995" y="620.75" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">services and stores are constructed</text>
</g>
</svg>`,chart:`flowchart TD
  A["environment.ts"] --> B["setGlobalConfig(environment), in main.ts"]
  B --> C["globalConfig — the module-level object"]
  C --> D["bootstrapApp() — provideAppInitializer"]
  D --> E["GET api/v1/app?app=name&preLogin=true"]
  E --> F["authMode and backendUrl resolved into globalConfig"]
  F --> G["sign-in"]
  G --> H["services and stores are constructed"]`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsxs)(t.strong,{children:[`There is one `,(0,n.jsx)(t.code,{children:`globalConfig`}),`, and the default client's configuration `,(0,n.jsx)(t.em,{children:`is`}),` it.`]}),` `,(0,n.jsx)(t.code,{children:`setGlobalConfig`}),`
copies your object into that module-level one — it does not keep your object — and the client
backing the free functions holds a reference to it, not a snapshot. Everything downstream therefore
sees the same values, including `,(0,n.jsx)(t.code,{children:`@sinequa/agent`}),`, which reads
`,(0,n.jsx)(t.code,{children:`globalConfig.app`}),`, `,(0,n.jsx)(t.code,{children:`.backendUrl`}),` and the impersonation fields directly and knows nothing of any
client.`]}),`
`,(0,n.jsxs)(t.p,{children:[`That is why `,(0,n.jsx)(t.code,{children:`app.config.ts`}),` deliberately provides no `,(0,n.jsx)(t.code,{children:`provideAtomicClient()`}),`: an isolated client
gets its own configuration object, so `,(0,n.jsx)(t.code,{children:`initializeConfig()`}),` resolves `,(0,n.jsx)(t.code,{children:`backendUrl`}),` on that copy alone
and the agent goes on building `,(0,n.jsx)(t.code,{children:`undefined/api/v2/agent/…`}),`.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Authentication is asked for, not declared.`}),` The pre-login call is `,(0,n.jsx)(t.code,{children:`GET api/v1/app`}),` with
`,(0,n.jsx)(t.code,{children:`?app=<name>&preLogin=true`}),`, and it happens before anyone signs in: the response says which
providers the app offers, and `,(0,n.jsx)(t.code,{children:`authMode`}),` is resolved from it. `,(0,n.jsx)(t.code,{children:`autoOAuthProvider`}),` names which one to
use without asking. It is skipped entirely when the mode is already known to be `,(0,n.jsx)(t.code,{children:`credentials`}),`.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsxs)(t.strong,{children:[(0,n.jsx)(t.code,{children:`backendUrl`}),` is resolved by that same step`]}),`, which is why nothing may be constructed before it.
When it is unset the fallback is simply `,(0,n.jsx)(t.code,{children:`window.location.origin`}),` — in development that is the dev
server, which is what the proxy makes correct; on a deployed build it is the Sinequa server itself.`]}),`
`,(0,n.jsx)(t.h3,{id:`why-a-proxy-at-all`,children:`Why a proxy at all`}),`
`,(0,n.jsxs)(t.p,{children:[`A development build is served from `,(0,n.jsx)(t.code,{children:`https://localhost:4200`}),`, and the Sinequa server is somewhere
else. A browser refuses a cross-origin request that carries credentials unless the server opts in,
and authentication here rides on cookies. So the dev server forwards those paths itself: to the
browser everything is same-origin, and the cookie flows.`]}),`
`,(0,n.jsxs)(t.p,{children:[`A `,(0,n.jsx)(t.strong,{children:`deployed`}),` build has no such problem — the Sinequa server serves the application, so its API
calls are already same-origin. There is no proxy in production, and nothing to configure: this is
a development-only concern that looks like a deployment one.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`use-a-server-running-on-your-own-machine`,children:`Use a server running on your own machine`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`npm`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` run`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` start:backend`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` --`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` local`})]})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Same as `,(0,n.jsx)(t.code,{children:`npm start`}),`, but proxied to `,(0,n.jsx)(t.code,{children:`http://localhost`}),` through the `,(0,n.jsx)(t.code,{children:`local`}),` backend of `,(0,n.jsx)(t.code,{children:`backends.json`}),`.
Override its app or authentication in `,(0,n.jsx)(t.code,{children:`backends.local.json`}),` (see below).`]}),`
`,(0,n.jsx)(t.h3,{id:`switch-between-several-backends`,children:`Switch between several backends`}),`
`,(0,n.jsxs)(t.p,{children:[`When you move between servers, editing `,(0,n.jsx)(t.code,{children:`environment.ts`}),` and `,(0,n.jsx)(t.code,{children:`proxy.conf.json`}),` back and forth is both
tedious and risky — a local value ends up committed. Name the backends instead:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`npm`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` run`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` start:backend`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`                 # list them`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`npm`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` run`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` start:backend`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` --`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` dev`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`          # serve against one`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`npm`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` run`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` start:backend`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` --`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` local`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` --port=4300`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`   # anything after the name goes to ng serve`})]})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`The committed ones live in `,(0,n.jsx)(t.code,{children:`backends.json`}),`; yours go in `,(0,n.jsx)(t.code,{children:`backends.local.json`}),`, which git ignores. An
entry there adds a backend, or overrides a committed one key by key:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`backends.local.json`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`  "my-server"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    "description"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Our staging server"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    "target"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"https://sinequa.staging.example.com"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    "app"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"<your-app>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    "auth"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"oauth:<your-oauth-provider>"`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  },`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`  "local"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"app"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"<your-local-app>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})}),`
`,(0,n.jsx)(u,{type:{target:{type:`string`,description:`The server the dev server proxies to. Required.`},app:{type:`string`,description:"The app name, written as `app` in the environment."},auth:{type:`string`,description:"`oauth:<provider>`, `saml:<provider>`, `sso` or `credentials`, written as the matching `AuthMode.*` call. There is deliberately no bearer form: a token does not belong in a file."},environment:{type:`object`,description:"Any other `Environment` key, copied as is (`uiLanguage`, `loginPath`…)."},proxy:{type:`object`,description:"Options merged into the proxy entry — `context` replaces the list of proxied paths, `headers` adds headers."},description:{type:`string`,description:`Shown when the backends are listed.`}}}),`
`,(0,n.jsxs)(t.p,{children:[`The script writes two untracked files — `,(0,n.jsx)(t.code,{children:`src/environments/environment.backend.ts`}),` and
`,(0,n.jsx)(t.code,{children:`proxy.conf.backend.json`}),` — and runs `,(0,n.jsx)(t.code,{children:`ng serve --configuration backend`}),`, whose build configuration
swaps that environment in through `,(0,n.jsx)(t.code,{children:`fileReplacements`}),`. `,(0,n.jsx)(t.code,{children:`environment.ts`}),` and `,(0,n.jsx)(t.code,{children:`proxy.conf.json`}),` are never
touched, so `,(0,n.jsx)(t.code,{children:`npm start`}),` keeps its default. Edit `,(0,n.jsx)(t.code,{children:`backends*.json`}),`, not the generated files: they are
rewritten on every start.`]}),`
`,(0,n.jsx)(t.h3,{id:`authenticate-with-a-server-to-server-token`,children:`Authenticate with a server-to-server token`}),`
`,(0,n.jsx)(t.p,{children:`For a script or a test harness, with no interactive sign-in.`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/environments/environment.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AuthMode } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Environment } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "./env.model"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` environment`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Environment`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  production: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  app: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"<your-app>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // sessionCookie: false — no browser here, so exchanging the token for a`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // server session buys nothing. It defaults to true.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  authMode: AuthMode.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`bearer`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"<your-token>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, { sessionCookie: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` })`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`};`})})]})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`sessionCookie`}),` is the option worth knowing about on this mode. Left at its default, the token is
exchanged through `,(0,n.jsx)(t.code,{children:`security.webtoken`}),` to open a real server session, and a server that refuses the
exchange falls back to sending the header alone. For a headless consumer that roundtrip has no
purpose, since there is nothing to load pages on its own.`]}),`
`,(0,n.jsx)(a,{type:`warn`,children:(0,n.jsx)(t.p,{children:`A token in a committed file is a credential in your version control history. This form is for
local experiments; anything durable belongs in an untracked file or an environment-specific build
configuration.`})}),`
`,(0,n.jsx)(t.h3,{id:`build-for-a-different-target`,children:`Build for a different target`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`src/environments/`}),` holds one file per build configuration — `,(0,n.jsx)(t.code,{children:`environment.production.ts`}),`
and `,(0,n.jsx)(t.code,{children:`environment.spfx.production.ts`}),` — and `,(0,n.jsx)(t.code,{children:`angular.json`}),` swaps them in
through `,(0,n.jsx)(t.code,{children:`fileReplacements`}),`. Adding a target means adding a file and a configuration, not adding a
runtime switch.`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsxs)(t.p,{children:[`The keys of `,(0,n.jsx)(t.code,{children:`environment.ts`}),` that matter here. `,(0,n.jsx)(t.code,{children:`Environment`}),` is
`,(0,n.jsx)(t.code,{children:`Partial<AppGlobalConfig> & { production: boolean }`}),`, so anything the library reads can go in it —
`,(0,n.jsx)(t.a,{href:`/atomic/reference/config-keys`,children:`the full list is in atomic's reference`}),`, including the keys
nothing reads.`]}),`
`,(0,n.jsx)(u,{type:{production:{type:`boolean`,description:"Angular's own flag, not Sinequa's — the only key that is not part of AppGlobalConfig. It is what `environment.production.ts` sets to true."},app:{type:`string`,description:`The name of the app configuration on the server. Not strictly required: when it is unset, start-up derives it from the URL path, matching /app/<name> or /app-debug/<name> — which is exactly how a build served by Sinequa works. On a dev server at the root that regex misses, and the first call goes out with an empty app name, so in development it is required in practice.`},backendUrl:{type:`string`,description:`The server's address. Left unset here, and start-up then falls back to window.location.origin — unconditionally, not only in development. In development the proxy makes that origin the right answer; on a deployed build the server is the origin anyway. Set it only when neither is true.`},authMode:{type:`AuthMode`,description:`The single source of truth for how the application authenticates. Built with the AuthMode.* constructors: oauth(provider), saml(provider), bearer(token, { sessionCookie }), sso(), credentials(), unknown(). Resolved before sign-in, and consulted before any of the older keys below.`},autoOAuthProvider:{type:`string`,description:`Legacy shorthand for AuthMode.oauth(provider) — consulted only when the mode does not name a provider. The string is passed through as given; nothing checks it against what the app declares. Mint's own environment.ts still uses this key.`},autoSAMLProvider:{type:`string`,description:`Legacy shorthand for AuthMode.saml(provider), same precedence. Mint's default environment has it commented out beside the OAuth one.`},bearerToken:{type:`string`,description:`Legacy shorthand for AuthMode.bearer(token) — consulted only when the mode carries no token, and it cannot express the sessionCookie option. A bearer mode is checked before any session probe or sign-in form, so it skips interactive authentication entirely, and throws if the server refuses the token rather than falling back.`},uiLanguage:{type:`string`,description:"Sent as `ui-language` in the body of requests that have one, so GETs are excluded. Setting it here has little effect in Mint: bootstrapApp subscribes to transloco's language changes and calls client.configure({ uiLanguage }), which takes precedence. Note the request also always carries a `locale`, falling back to navigator.language — so the server is never left with nothing."}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:"Requests go to `/undefined/api/v1/...`",children:[(0,n.jsxs)(t.p,{children:[`Something was constructed before `,(0,n.jsx)(t.code,{children:`bootstrapApp()`}),` resolved `,(0,n.jsx)(t.code,{children:`backendUrl`}),`. The order in
`,(0,n.jsx)(t.code,{children:`app.config.ts`}),` is load-bearing: `,(0,n.jsx)(t.code,{children:`provideAppInitializer(() => bootstrapApp(…))`}),` runs first, and
nothing in that factory may eagerly `,(0,n.jsx)(t.code,{children:`inject(ApplicationService)`}),` — doing so builds it and its
stores while `,(0,n.jsx)(t.code,{children:`backendUrl`}),` is still unset.`]}),(0,n.jsxs)(t.p,{children:[`The same symptom on `,(0,n.jsx)(t.code,{children:`api/v2/agent/…`}),` specifically has a different cause: a client provided through
`,(0,n.jsx)(t.code,{children:`provideAtomicClient()`}),`, which snapshots the configuration instead of sharing it. The agent reads
`,(0,n.jsx)(t.code,{children:`globalConfig`}),` directly, so it never sees the snapshot's resolved value.`]})]}),(0,n.jsxs)(r,{title:`Every request answers 401, and only the agent page is affected`,children:[(0,n.jsxs)(t.p,{children:[`Two channels reach the backend and each carries its own authentication. `,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),`'s client
adds the CSRF, bearer and impersonation headers itself. `,(0,n.jsx)(t.code,{children:`@sinequa/agent`}),`
uses Angular's `,(0,n.jsx)(t.code,{children:`HttpClient`}),` and builds its own requests — for it, the headers come from the
interceptor chain registered in `,(0,n.jsx)(t.code,{children:`app.config.ts`}),`.`]}),(0,n.jsxs)(t.p,{children:[`Dropping `,(0,n.jsx)(t.code,{children:`provideHttpClient(withInterceptors(appInterceptors))`}),` therefore leaves the client's
requests working perfectly and answers 401 on every agent call. The chain lives in its own file
because the SPFx build swaps it for one that inserts the Azure AD interceptor.`]})]}),(0,n.jsxs)(r,{title:`The browser reports a CORS error in development`,children:[(0,n.jsxs)(t.p,{children:[`The request escaped the proxy. Its path is not in the `,(0,n.jsx)(t.code,{children:`context`}),` array of `,(0,n.jsx)(t.code,{children:`proxy.conf.json`}),` — that
list is exact, not a prefix tree with surprises, and a request to a path outside it goes straight
to `,(0,n.jsx)(t.code,{children:`localhost:4200`}),`, which does not serve it.`]}),(0,n.jsx)(t.p,{children:`Add the path. If it is a Sinequa endpoint you did not expect to need, the network tab's full URL
tells you which one.`})]}),(0,n.jsxs)(r,{title:`A mode and a flat key are both in force, in different places`,children:[(0,n.jsxs)(t.p,{children:[`Setting `,(0,n.jsx)(t.code,{children:`authMode: AuthMode.oauth("x")`}),` `,(0,n.jsx)(t.em,{children:`and`}),` leaving a `,(0,n.jsx)(t.code,{children:`bearerToken`}),` in the configuration puts two
authentications in play at once. Detection returns `,(0,n.jsx)(t.code,{children:`oauth`}),`, because an explicit mode wins — and the
header builder still attaches `,(0,n.jsx)(t.code,{children:`Authorization: Bearer t`}),`, because the bearer resolver falls back to the
flat key whenever the mode's kind is not `,(0,n.jsx)(t.code,{children:`bearer`}),`.`]}),(0,n.jsxs)(t.p,{children:[`Both behaviours are as written; nothing in the library asserts an intended outcome for the
combination. Treat it as a configuration to avoid rather than a feature: say it once, in `,(0,n.jsx)(t.code,{children:`authMode`}),`.`]}),(0,n.jsxs)(t.p,{children:[`There is a matching write-time surprise. An explicit `,(0,n.jsx)(t.code,{children:`authMode`}),` in the same `,(0,n.jsx)(t.code,{children:`setGlobalConfig`}),` call
short-circuits the translation of the legacy booleans, so
`,(0,n.jsx)(t.code,{children:`setGlobalConfig({ authMode: AuthMode.sso(), useCredentials: true })`}),` yields `,(0,n.jsx)(t.code,{children:`sso`}),` and discards the
boolean in silence.`]})]}),(0,n.jsxs)(r,{title:"No `autoOAuthProvider`, and the user gets a login form rather than a choice",children:[(0,n.jsxs)(t.p,{children:[`There is `,(0,n.jsx)(t.strong,{children:`no provider picker`}),`. When nothing selects a provider and no session or server-side
authentication answers, the mode falls back to `,(0,n.jsx)(t.code,{children:`credentials`}),` — a username and password form. The
library logs the reason ("No provider, no session and no server-side authentication — falling back
to the credentials form"), which is the only signal you get.`]}),(0,n.jsx)(t.p,{children:`So an app that offers three OAuth providers still shows a password form unless one is named here.
Choosing among them is not something the interface does for you.`})]}),(0,n.jsx)(r,{title:`Changing environment.ts appears to do nothing`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`environment.ts`}),` is compiled in, not read at runtime, so the dev server has to rebuild — usually it
does. The case where nothing you edit is the file being used is a build configuration that swaps it
through `,(0,n.jsx)(t.code,{children:`fileReplacements`}),`, and which ones do is worth checking rather than assuming: `,(0,n.jsx)(t.code,{children:`production`}),`
and `,(0,n.jsx)(t.code,{children:`spfx-production`}),` replace the environment. The `,(0,n.jsx)(t.code,{children:`spfx`}),` configuration does `,(0,n.jsx)(t.strong,{children:`not`}),` —
it swaps only `,(0,n.jsx)(t.code,{children:`main.ts`}),` and the interceptors — so `,(0,n.jsx)(t.code,{children:`ng serve --configuration spfx`}),` really does read
`,(0,n.jsx)(t.code,{children:`environment.ts`}),`.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Your first change`,href:`/mint/start/first-customization`,children:(0,n.jsx)(t.p,{children:`Replace the logo, and meet the layering that every other customisation follows.`})}),(0,n.jsx)(o,{title:`Configuration keys`,href:`/atomic/reference/config-keys`,children:(0,n.jsx)(t.p,{children:`Every key the library reads — including the ones it does not, whose names promise otherwise.`})}),(0,n.jsx)(o,{title:`How authentication works`,href:`/atomic/auth/how-it-works`,children:(0,n.jsx)(t.p,{children:`Provider detection, sign-in and session recovery, in the library that performs them.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};