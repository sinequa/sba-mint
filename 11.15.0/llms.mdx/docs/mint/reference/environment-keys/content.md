# Environment keys (/mint/reference/environment-keys)



An environment file is `{ production: boolean }` plus **any** key of the global configuration. Only
`production` is required by the type.

That makes the interesting column not "what does this key do" but &#x2A;*"what happens if I omit it"** — and
the answer is usually "something sensible", which is why the production build is nearly empty.

## The four files [#the-four-files]

| File                             | `production` | Other keys                 | Selected by                             |
| -------------------------------- | ------------ | -------------------------- | --------------------------------------- |
| `environment.ts`                 | `false`      | `app`, `autoOAuthProvider` | the default, and `development`          |
| `environment.production.ts`      | `true`       | **none**                   | `production`                            |
| `environment.spfx.production.ts` | `true`       | none, deliberately         | `spfx-production`                       |
| `environment.insight.ts`         | —            | —                          | `insight` — **the file does not exist** |

The `assistant` configuration and its `environment.assistant.ts` were removed along with the assistant, and
the [reintegration kit](/mint/integration/reintegrate-assistant) does not bring them back: `npm start` is enough.

<Callout type="warn" title="The `insight` configuration cannot build">
  `angular.json` declares both a build and a serve configuration named `insight`, replacing the
  environment with `environment.insight.ts` and the proxy with `proxy.conf.insight.json`. &#x2A;*Neither file is
  in the repository.**

  So `ng build --configuration insight` fails on a configuration that is advertised in `angular.json`.
  Either the files are missing or the configuration should go.
</Callout>

## The keys, and what happens without them [#the-keys-and-what-happens-without-them]

<TypeTable
  type="{
  production: {
    type: &#x22;boolean&#x22;,
    description:
      &#x22;The only key Mint's own code reads, and only in the SPFx entry point: when false and no SharePoint context is present, it fabricates a mocked one; when true it hard-fails to the 500 page. Getting it wrong means a SharePoint production build running against the playground mock.&#x22;
  },
  app: {
    type: &#x22;string&#x22;,
    description:
      &#x22;The Sinequa application name. Omitted, it is derived from the path — the /app/<name> segment of the URL. That works for a deployed SBA and NOT under ng serve, where there is no such segment: the result is an empty app name, a pre-login failure and a redirect to /error. Mandatory in development, optional in production.&#x22;
  },
  backendUrl: {
    type: &#x22;string&#x22;,
    description:
      &#x22;The API root. Omitted, it falls back to window.location.origin — correct for a same-origin deployment, and fatal under SPFx where the origin is SharePoint. That is why the SPFx entry point supplies it from the web-part property pane.&#x22;
  },
  autoOAuthProvider: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Omitted, it falls back to whatever the server's pre-login response names. Configuration wins over the server.&#x22;
  },
  autoSAMLProvider: {
    type: &#x22;string&#x22;,
    description: &#x22;Same fallback as the OAuth one. Only ever present as a commented-out line.&#x22;
  },
  authMode: {
    type: &#x22;AuthMode&#x22;,
    description:
      &#x22;Your value wins, contrary to appearances: the write after pre-login is unconditional, but what it writes is a resolution that prefers an explicit authMode, then a bearer token, then your OAuth provider, then your SAML provider, and only then the server's. An explicit credentials mode also short-circuits pre-login entirely and clears both auto providers. Absent everywhere, the mode is unknown — try SSO, then fall back to credentials.&#x22;
  },
  uiLanguage: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Sent in the BODY of requests that have one — the interceptor skips GET and HEAD. Leave it unset: the bootstrap binds it to Transloco's language changes, and that binding takes precedence over anything configured here. Setting it is a footgun, not a default.&#x22;
  }
}"
/>

## Keys where the obvious reading is wrong [#keys-where-the-obvious-reading-is-wrong]

Three of these are commonly written off as dead. Only one of them is.

<TypeTable
  type="{
  loginPath: {
    type: &#x22;live, despite its own deprecation tag&#x22;,
    description:
      &#x22;@sinequa/atomic marks it read-by-nothing, and for itself that is true. But atomic-angular reads it in five places — the sign-in redirect, the auth guard, the navigation service. Setting it changes where an unauthenticated user lands and which URLs count as auth routes.&#x22;
  },
  createRoutes: {
    type: &#x22;live, but redundant here&#x22;,
    description:
      &#x22;Same atomic-versus-atomic-angular split as above: atomic ignores it, atomic-angular reads it. Mint already sets it through the bootstrap call, which is also that parameter's default — so setting it in an environment file changes nothing.&#x22;
  },
  logLevel: {
    type: &#x22;genuinely inert at the pinned version&#x22;,
    description:
      &#x22;At the version the lock pins it is declared and forwarded nowhere. A newer atomic does wire it to the logger — but the lock is what CI installs, so do not document it as working until the lock moves.&#x22;
  },
  &#x22;bearerToken, userOverride, auth&#x22;: {
    type: &#x22;runtime state&#x22;,
    description: &#x22;Set by the application while it runs. Not build configuration.&#x22;
  }
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Everything works under `ng serve` and the deployed build lands on /error">
    Almost always `app`. Development sets it explicitly; the production file does not, on purpose, because a
    deployed SBA is served from `/app/<name>/` and the name is derived from there.

    If your deployment does **not** use that URL shape, production needs the key too.
  </Accordion>

  <Accordion title="Under SPFx everything 404s against SharePoint">
    `backendUrl` falling back to `window.location.origin`. Inside a SharePoint page the origin is SharePoint,
    not the Sinequa server. The SPFx entry point exists to supply it from the web-part properties — check
    that the property is actually filled in.
  </Accordion>

  <Accordion title="Setting `useSSO` directly has no effect">
    `useCredentials`, `useSSO` and `useSAML` are declared as booleans but are non-enumerable read-only
    getters on the live configuration object. Writing them through an environment file works only because the
    apply step intercepts and translates them into an `authMode`.

    Assigning one at runtime is not silent either — they are getter-only, so in a module, which is always
    strict, the assignment **throws**. Set `authMode`.
  </Accordion>

  <Accordion title="`production` ends up in the global configuration as an untyped key">
    It is not a configuration key, but the whole environment object is copied in wholesale — so
    `globalConfig.production` exists, typed `unknown`, and is read by nothing. Harmless; worth knowing before
    you try to use it.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Connect a backend" href="/mint/start/connect-a-backend">
    These keys in use, with the authentication modes explained.
  </Card>

  <Card title="Injection tokens" href="/mint/reference/injection-tokens">
    Why the configuration path is `setGlobalConfig` and not a provider.
  </Card>
</Cards>
