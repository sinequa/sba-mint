# Migrating from 1.x (/atomic/reference/migrating-from-1x)



The jump from `1.1.4` to `2.0.0` had a single breaking change. The rest of what you will notice is either a type
becoming honest — which turns a latent runtime failure into a compile error — or a new way of writing something
that already worked.

<Steps>
  <Step>
    ## Replace the three auth booleans with `authMode` [#replace-the-three-auth-booleans-with-authmode]

    The one real break. `useCredentials`, `useSSO` and `useSAML` were three overlapping booleans; they are now
    read-only getters derived from a single discriminated union.

    <CodeSample id="migrate-authmode" title="Before and after">
      <Lang value="js">
        ```ts title="1.x → 2.x" partial
        // 1.x
        setGlobalConfig({ useCredentials: true });
        setGlobalConfig({ useSSO: true });
        setGlobalConfig({ useSAML: true, autoSAMLProvider: "okta" });

        // 2.x
        import { AuthMode } from "@sinequa/atomic";

        setGlobalConfig({ authMode: AuthMode.credentials() });
        setGlobalConfig({ authMode: AuthMode.sso() });
        setGlobalConfig({ authMode: AuthMode.saml("okta") });
        setGlobalConfig({ authMode: AuthMode.oauth("azure-ad") });
        setGlobalConfig({ authMode: AuthMode.bearer(token) });
        ```
      </Lang>

      <Lang value="angular">
        ```ts title="src/app/app.config.ts" partial
        // 1.x
        setGlobalConfig({ useSSO: true, backendUrl: environment.backendUrl });

        // 2.x — on a client, which is what the rest of this documentation uses
        import { AuthMode, createAtomicClient } from "@sinequa/atomic";

        const client = createAtomicClient({
          app: environment.app,
          backendUrl: environment.backendUrl,
          authMode: AuthMode.sso(),
        });
        ```
      </Lang>

      <Lang value="react">
        ```ts title="src/sinequa.ts" partial
        // 1.x
        setGlobalConfig({ useCredentials: true, backendUrl: import.meta.env.VITE_BACKEND });

        // 2.x
        import { AuthMode, createAtomicClient } from "@sinequa/atomic";

        export const sinequa = createAtomicClient({
          app: import.meta.env.VITE_APP,
          backendUrl: import.meta.env.VITE_BACKEND,
          authMode: AuthMode.credentials(),
        });
        ```
      </Lang>
    </CodeSample>

    **Writes still work**, translated: `setGlobalConfig({ useSSO: true })` sets `authMode` for you, and an explicit
    `authMode` always wins over a boolean in the same call. **Reads still work** too — they are getters. So nothing
    breaks at runtime; what breaks is any code that *assigned* one of them directly on `globalConfig`, since a
    getter has no setter.

    Two behaviours changed with the rewrite, and both are improvements you should know about:

    * The `unknown` mode now really does "try SSO, then fall back to credentials". In 1.x that resolution block was
      dead code. On fallback it sets `authMode = credentials`, so a sign-in screen renders deterministically.
    * `initializeAppConfig()` resolves the mode from the server's pre-login response when your configuration
      declares none. See [Automatic detection](/atomic/auth/auto-detect).
  </Step>

  <Step>
    ## Fix the compile errors the honest types produce [#fix-the-compile-errors-the-honest-types-produce]

    Nothing was removed here — three types stopped over-promising. Each error was a bug already.

    | The change                                         | The error you get                           | What to do                                                                                                                                                 |
    | -------------------------------------------------- | ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
    | `Result.queryIntents` is now optional              | `possibly 'undefined'`                      | Guard it. The server omits the key unless the query carries a query-intent configuration, so you were reading `undefined` while the type promised an array |
    | `AggregateResult` exists                           | Assigning an aggregate response to `Result` | An `action: "aggregate"` query answers four fields, not sixteen. Type those responses `AggregateResult` — [Reading a result](/atomic/core/result)          |
    | `logout()` declares `Promise<string \| undefined>` | An unused-value or unhandled-type warning   | It returns the provider's `logoutUrl` when the server gave one. Navigate to it, or ignore it explicitly                                                    |

    One silent behaviour change with no compile error, worth checking by hand: `fetchQuery` and `fetchBulkQuery` no
    longer compute `nextPage` / `previousPage` from fields the response does not carry. `Math.ceil(undefined /
    undefined)` is `NaN`, and every comparison against `NaN` is `false` — so in 1.x a response with **no** pagination
    read exactly like one on its **last** page. Both are now `undefined` explicitly. A pager that tested
    `nextPage > page` needs to test for `undefined` instead.
  </Step>

  <Step>
    ## Set `uiLanguage` if you localise [#set-uilanguage-if-you-localise]

    The `locale` sent in every request body used to be `body.locale || navigator.language`, so the **browser** had
    the last word: an interface switched to English still asked the server in `fr-FR`, and the server localised
    accordingly. It is now `body.locale || uiLanguage || navigator.language`.

    If your application switched language through its own mechanism and relied on the browser locale reaching the
    server, set `uiLanguage` explicitly — [Localisation](/atomic/integration/localization).
  </Step>

  <Step>
    ## Rename what was renamed [#rename-what-was-renamed]

    Aliases, all still exported, all `@deprecated`. A find-and-replace, and your editor already flags them.

    | 1.x                                | 2.x                                                                |
    | ---------------------------------- | ------------------------------------------------------------------ |
    | `getJWToken`                       | `requestWebTokenSession`                                           |
    | `appInitializerFn`                 | `initializeAppConfig`                                              |
    | `fetchSuggestQuery`                | `fetchSuggestions`                                                 |
    | `PrincipalChangedEvent`            | `PrincipalEvent`                                                   |
    | `ExportQuery`                      | `ExportQueryModel`                                                 |
    | `initializeAadHttpClient` (global) | `createSpfxHttpAdapter(aadHttpClient)` from `@sinequa/atomic/spfx` |
  </Step>

  <Step>
    ## Consider a client instead of `globalConfig` [#consider-a-client-instead-of-globalconfig]

    Not required — the free functions run on a default client whose configuration **is** `globalConfig`, read live,
    and `getDefaultClient()` hands you that same instance. Both APIs are two views of one state and work side by
    side.

    Worth doing when any of the following applies:

    * **Two backends, or two apps on one backend.** Impossible with process-wide state. Give each client a distinct
      `storagePrefix` or they overwrite each other's token — [Several backends](/atomic/integration/multiple-backends).
    * **Tests.** A client takes its `fetch`, `storage` and `logger` as configuration, so no module mocking and no
      leakage between test files — [Testing](/atomic/integration/testing).
    * **SharePoint.** `createSpfxHttpAdapter(aadHttpClient)` replaces the `initializeAadHttpClient` global —
      [SPFx](/atomic/integration/spfx).

    [The client](/atomic/core/client) covers the trade-off, including the `@experimental` tag it carries.
  </Step>

  <Step>
    ## Adopt what 2.x added, where it removes code you wrote [#adopt-what-2x-added-where-it-removes-code-you-wrote]

    Each of these existed in some form in every application built on 1.x, usually written by hand.

    <Cards>
      <Card title="onAuthEvent / client.auth.on" href="/atomic/auth/session">
        A typed lifecycle channel — `authenticated`, `unauthorized`, `requestFailed`, `tokenRefreshed`,
        `loggedOut` — that works without a DOM, unlike the `authenticated` CustomEvent it replaces.
      </Card>

      <Card title="recoverFromUnauthorized" href="/atomic/auth/handling-401">
        Repair the session on a 401 and the request is replayed once. Concurrent 401s share a single call.
      </Card>

      <Card title="isExternalAuthMode" href="/atomic/auth">
        Whether a mode needs a password form. The set every application enumerated by hand, and the member
        everyone forgot was `bearer` — which showed a password prompt for an authentication that has none.
      </Card>

      <Card title="filter.distribution" href="/atomic/search/filters">
        Filtering on a date or size bucket. Passing such an item's value to `filter.eq` earns a `500`; this
        parsing used to live only inside the Angular companion package.
      </Card>

      <Card title="hasSession" href="/atomic/auth/session">
        Asks the server when nothing is stored, and never redirects. What a route guard wants, where `login()`
        would navigate away.
      </Card>

      <Card title="searchPrincipals" href="/atomic/users/security-principals">
        Paginated, cancellable people picker. `fetchPrincipalList` targets a different endpoint and cannot do it.
      </Card>

      <Card title="Agent Workspace workspaces" href="/atomic/integration/agent-workspace">
        The API v2 workspace endpoints, with their `409 while indexing` contract.
      </Card>

      <Card title="aggregationCounts" href="/atomic/search/aggregations">
        Declare the administrator's page size per aggregation so `$hasMore` is computed against the real one
        instead of the default 10.
      </Card>
    </Cards>
  </Step>
</Steps>

## What is not on this list [#what-is-not-on-this-list]

No endpoint was removed. No response shape changed. No configuration key was renamed. If something stopped
working across the upgrade and it is not on this page, it is worth reporting rather than working around — see
[Errors](/atomic/core/errors) for how to capture enough detail to make that report useful.

## What's next [#whats-next]

<Cards>
  <Card title="Helpers and utilities" href="/atomic/reference/helpers">
    Grouped by task, with the renames in one table.
  </Card>

  <Card title="Choosing an auth mode" href="/atomic/auth">
    The decision tree, now that the booleans are gone.
  </Card>

  <Card title="The client" href="/atomic/core/client">
    The shape 2.x is converging on.
  </Card>
</Cards>
