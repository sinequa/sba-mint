# Connect a backend (/mint/start/connect-a-backend)



Two settings decide which server Mint talks to, and they answer different questions: an
`environment.ts` file says *which application* on that server, and a proxy configuration says
*where the server is*. Getting one right and not the other is the usual first stumble.

<Callout title="Concept — app">
  A Sinequa server hosts several **apps**. An app is a named configuration: which query web
  services exist, which columns are indexed, which authentication providers are offered, and the
  customisation JSON the interface reads. `app: "mint_rnd"` is not a URL and not a database — it is
  the name of that configuration on the server.
</Callout>

## Minimal example [#minimal-example]

Point it at your own app, on your own server. Two files, and nothing else has to change.

```ts title="src/environments/environment.ts"
import { AuthMode } from "@sinequa/atomic";
import { Environment } from "./env.model";

export const environment: Environment = {
  production: false,
  app: "<your-app>",
  authMode: AuthMode.oauth("<your-oauth-provider>")
};
```

```json title="proxy.conf.json"
[
  {
    "context": ["/api", "/xdownload", "/auth/redirect", "/saml/redirect", "/r", "/endpoints", "/assets"],
    "target": "https://<your-sinequa-server>",
    "secure": false,
    "changeOrigin": true,
    "ws": true
  }
]
```

`secure: false` accepts a self-signed certificate on the target, which internal servers usually
have. `changeOrigin` rewrites the `Origin` header so the server does not reject the request as
cross-site.

<Callout title="authMode, not the older keys">
  `authMode` is the single source of truth for how the application authenticates, and the
  `AuthMode.*` constructors are how you build one — `oauth(provider)`, `saml(provider)`,
  `bearer(token)`, `sso()`, `credentials()`.

  The flat keys `autoOAuthProvider`, `autoSAMLProvider` and `bearerToken` still work, and each is
  consulted *second*. Not "whichever is set", though — the fallback triggers on a **mismatch of kind**:
  a `bearer` mode carrying an empty token returns that empty token and never looks at `bearerToken`.

  They are worth knowing rather than hiding, for two reasons. Mint's own `environment.ts` still uses
  `autoOAuthProvider`, so a reader meets it immediately. And the library writes resolved providers back
  into the configuration under those same keys, so "legacy" here does not mean "unused".

  New configuration belongs in `authMode` all the same, and there is a case where nothing else will do:
  `AtomicClientConfig`, which `createAtomicClient()` takes, has no `autoOAuthProvider` field at all. For
  a second client the mode is the only place left to say it.

  Nothing in an editor will tell you any of this. The three flat keys carry no deprecation marker —
  while the older `useCredentials` / `useSSO` / `useSAML` booleans, declared four lines below them in the
  same type, do.
</Callout>

## How it works [#how-it-works]

Four steps, and the order is what makes them work.

```mermaid
flowchart TD
  A["environment.ts"] --> B["setGlobalConfig(environment), in main.ts"]
  B --> C["globalConfig — the module-level object"]
  C --> D["bootstrapApp() — provideAppInitializer"]
  D --> E["GET api/v1/app?app=name&preLogin=true"]
  E --> F["authMode and backendUrl resolved into globalConfig"]
  F --> G["sign-in"]
  G --> H["services and stores are constructed"]
```

**There is one `globalConfig`, and the default client's configuration *is* it.** `setGlobalConfig`
copies your object into that module-level one — it does not keep your object — and the client
backing the free functions holds a reference to it, not a snapshot. Everything downstream therefore
sees the same values, including `@sinequa/agent`, which reads
`globalConfig.app`, `.backendUrl` and the impersonation fields directly and knows nothing of any
client.

That is why `app.config.ts` deliberately provides no `provideAtomicClient()`: an isolated client
gets its own configuration object, so `initializeConfig()` resolves `backendUrl` on that copy alone
and the agent goes on building `undefined/api/v2/agent/…`.

**Authentication is asked for, not declared.** The pre-login call is `GET api/v1/app` with
`?app=<name>&preLogin=true`, and it happens before anyone signs in: the response says which
providers the app offers, and `authMode` is resolved from it. `autoOAuthProvider` names which one to
use without asking. It is skipped entirely when the mode is already known to be `credentials`.

**`backendUrl` is resolved by that same step**, which is why nothing may be constructed before it.
When it is unset the fallback is simply `window.location.origin` — in development that is the dev
server, which is what the proxy makes correct; on a deployed build it is the Sinequa server itself.

### Why a proxy at all [#why-a-proxy-at-all]

A development build is served from `https://localhost:4200`, and the Sinequa server is somewhere
else. A browser refuses a cross-origin request that carries credentials unless the server opts in,
and authentication here rides on cookies. So the dev server forwards those paths itself: to the
browser everything is same-origin, and the cookie flows.

A **deployed** build has no such problem — the Sinequa server serves the application, so its API
calls are already same-origin. There is no proxy in production, and nothing to configure: this is
a development-only concern that looks like a deployment one.

## Recipes [#recipes]

### Use a server running on your own machine [#use-a-server-running-on-your-own-machine]

```sh
npm run start:backend -- local
```

Same as `npm start`, but proxied to `http://localhost` through the `local` backend of `backends.json`.
Override its app or authentication in `backends.local.json` (see below).

### Switch between several backends [#switch-between-several-backends]

When you move between servers, editing `environment.ts` and `proxy.conf.json` back and forth is both
tedious and risky — a local value ends up committed. Name the backends instead:

```sh
npm run start:backend                 # list them
npm run start:backend -- dev          # serve against one
npm run start:backend -- local --port=4300   # anything after the name goes to ng serve
```

The committed ones live in `backends.json`; yours go in `backends.local.json`, which git ignores. An
entry there adds a backend, or overrides a committed one key by key:

```json title="backends.local.json"
{
  "my-server": {
    "description": "Our staging server",
    "target": "https://sinequa.staging.example.com",
    "app": "<your-app>",
    "auth": "oauth:<your-oauth-provider>"
  },
  "local": { "app": "<your-local-app>" }
}
```

<TypeTable
  type="{
  target: { type: &#x22;string&#x22;, description: &#x22;The server the dev server proxies to. Required.&#x22; },
  app: { type: &#x22;string&#x22;, description: &#x22;The app name, written as `app` in the environment.&#x22; },
  auth: {
    type: &#x22;string&#x22;,
    description:
      &#x22;`oauth:<provider>`, `saml:<provider>`, `sso` or `credentials`, written as the matching `AuthMode.*` call. There is deliberately no bearer form: a token does not belong in a file.&#x22;
  },
  environment: { type: &#x22;object&#x22;, description: &#x22;Any other `Environment` key, copied as is (`uiLanguage`, `loginPath`…).&#x22; },
  proxy: {
    type: &#x22;object&#x22;,
    description: &#x22;Options merged into the proxy entry — `context` replaces the list of proxied paths, `headers` adds headers.&#x22;
  },
  description: { type: &#x22;string&#x22;, description: &#x22;Shown when the backends are listed.&#x22; }
}"
/>

The script writes two untracked files — `src/environments/environment.backend.ts` and
`proxy.conf.backend.json` — and runs `ng serve --configuration backend`, whose build configuration
swaps that environment in through `fileReplacements`. `environment.ts` and `proxy.conf.json` are never
touched, so `npm start` keeps its default. Edit `backends*.json`, not the generated files: they are
rewritten on every start.

### Authenticate with a server-to-server token [#authenticate-with-a-server-to-server-token]

For a script or a test harness, with no interactive sign-in.

```ts title="src/environments/environment.ts"
import { AuthMode } from "@sinequa/atomic";
import { Environment } from "./env.model";

export const environment: Environment = {
  production: false,
  app: "<your-app>",
  // sessionCookie: false — no browser here, so exchanging the token for a
  // server session buys nothing. It defaults to true.
  authMode: AuthMode.bearer("<your-token>", { sessionCookie: false })
};
```

`sessionCookie` is the option worth knowing about on this mode. Left at its default, the token is
exchanged through `security.webtoken` to open a real server session, and a server that refuses the
exchange falls back to sending the header alone. For a headless consumer that roundtrip has no
purpose, since there is nothing to load pages on its own.

<Callout type="warn">
  A token in a committed file is a credential in your version control history. This form is for
  local experiments; anything durable belongs in an untracked file or an environment-specific build
  configuration.
</Callout>

### Build for a different target [#build-for-a-different-target]

`src/environments/` holds one file per build configuration — `environment.production.ts`
and `environment.spfx.production.ts` — and `angular.json` swaps them in
through `fileReplacements`. Adding a target means adding a file and a configuration, not adding a
runtime switch.

## Options [#options]

The keys of `environment.ts` that matter here. `Environment` is
`Partial<AppGlobalConfig> & { production: boolean }`, so anything the library reads can go in it —
[the full list is in atomic's reference](/atomic/reference/config-keys), including the keys
nothing reads.

<TypeTable
  type="{
  production: {
    type: &#x22;boolean&#x22;,
    description:
      &#x22;Angular's own flag, not Sinequa's — the only key that is not part of AppGlobalConfig. It is what `environment.production.ts` sets to true.&#x22;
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
      &#x22;Sent as `ui-language` in the body of requests that have one, so GETs are excluded. Setting it here has little effect in Mint: bootstrapApp subscribes to transloco's language changes and calls client.configure({ uiLanguage }), which takes precedence. Note the request also always carries a `locale`, falling back to navigator.language — so the server is never left with nothing.&#x22;
  }
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Requests go to `/undefined/api/v1/...`">
    Something was constructed before `bootstrapApp()` resolved `backendUrl`. The order in
    `app.config.ts` is load-bearing: `provideAppInitializer(() => bootstrapApp(…))` runs first, and
    nothing in that factory may eagerly `inject(ApplicationService)` — doing so builds it and its
    stores while `backendUrl` is still unset.

    The same symptom on `api/v2/agent/…` specifically has a different cause: a client provided through
    `provideAtomicClient()`, which snapshots the configuration instead of sharing it. The agent reads
    `globalConfig` directly, so it never sees the snapshot's resolved value.
  </Accordion>

  <Accordion title="Every request answers 401, and only the agent page is affected">
    Two channels reach the backend and each carries its own authentication. `@sinequa/atomic`'s client
    adds the CSRF, bearer and impersonation headers itself. `@sinequa/agent`
    uses Angular's `HttpClient` and builds its own requests — for it, the headers come from the
    interceptor chain registered in `app.config.ts`.

    Dropping `provideHttpClient(withInterceptors(appInterceptors))` therefore leaves the client's
    requests working perfectly and answers 401 on every agent call. The chain lives in its own file
    because the SPFx build swaps it for one that inserts the Azure AD interceptor.
  </Accordion>

  <Accordion title="The browser reports a CORS error in development">
    The request escaped the proxy. Its path is not in the `context` array of `proxy.conf.json` — that
    list is exact, not a prefix tree with surprises, and a request to a path outside it goes straight
    to `localhost:4200`, which does not serve it.

    Add the path. If it is a Sinequa endpoint you did not expect to need, the network tab's full URL
    tells you which one.
  </Accordion>

  <Accordion title="A mode and a flat key are both in force, in different places">
    Setting `authMode: AuthMode.oauth("x")` *and* leaving a `bearerToken` in the configuration puts two
    authentications in play at once. Detection returns `oauth`, because an explicit mode wins — and the
    header builder still attaches `Authorization: Bearer t`, because the bearer resolver falls back to the
    flat key whenever the mode's kind is not `bearer`.

    Both behaviours are as written; nothing in the library asserts an intended outcome for the
    combination. Treat it as a configuration to avoid rather than a feature: say it once, in `authMode`.

    There is a matching write-time surprise. An explicit `authMode` in the same `setGlobalConfig` call
    short-circuits the translation of the legacy booleans, so
    `setGlobalConfig({ authMode: AuthMode.sso(), useCredentials: true })` yields `sso` and discards the
    boolean in silence.
  </Accordion>

  <Accordion title="No `autoOAuthProvider`, and the user gets a login form rather than a choice">
    There is **no provider picker**. When nothing selects a provider and no session or server-side
    authentication answers, the mode falls back to `credentials` — a username and password form. The
    library logs the reason ("No provider, no session and no server-side authentication — falling back
    to the credentials form"), which is the only signal you get.

    So an app that offers three OAuth providers still shows a password form unless one is named here.
    Choosing among them is not something the interface does for you.
  </Accordion>

  <Accordion title="Changing environment.ts appears to do nothing">
    `environment.ts` is compiled in, not read at runtime, so the dev server has to rebuild — usually it
    does. The case where nothing you edit is the file being used is a build configuration that swaps it
    through `fileReplacements`, and which ones do is worth checking rather than assuming: `production`
    and `spfx-production` replace the environment. The `spfx` configuration does **not** —
    it swaps only `main.ts` and the interceptors — so `ng serve --configuration spfx` really does read
    `environment.ts`.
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
