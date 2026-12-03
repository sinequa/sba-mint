import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Migrating from 1.x`,description:`The one breaking change between 1.x and 2.x, the type changes that surface as compile errors, and what is worth rewriting even though it still runs.`,icon:`GitCompareArrows`},i=`

The jump from \`1.1.4\` to \`2.0.0\` had a single breaking change. The rest of what you will notice is either a type
becoming honest — which turns a latent runtime failure into a compile error — or a new way of writing something
that already worked.

<Steps>
  <Step>
    ## Replace the three auth booleans with \`authMode\` [#replace-the-three-auth-booleans-with-authmode]

    The one real break. \`useCredentials\`, \`useSSO\` and \`useSAML\` were three overlapping booleans; they are now
    read-only getters derived from a single discriminated union.

    <CodeSample id="migrate-authmode" title="Before and after">
      <Lang value="js">
        \`\`\`ts title="1.x → 2.x" partial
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
        \`\`\`
      </Lang>

      <Lang value="angular">
        \`\`\`ts title="src/app/app.config.ts" partial
        // 1.x
        setGlobalConfig({ useSSO: true, backendUrl: environment.backendUrl });

        // 2.x — on a client, which is what the rest of this documentation uses
        import { AuthMode, createAtomicClient } from "@sinequa/atomic";

        const client = createAtomicClient({
          app: environment.app,
          backendUrl: environment.backendUrl,
          authMode: AuthMode.sso(),
        });
        \`\`\`
      </Lang>

      <Lang value="react">
        \`\`\`ts title="src/sinequa.ts" partial
        // 1.x
        setGlobalConfig({ useCredentials: true, backendUrl: import.meta.env.VITE_BACKEND });

        // 2.x
        import { AuthMode, createAtomicClient } from "@sinequa/atomic";

        export const sinequa = createAtomicClient({
          app: import.meta.env.VITE_APP,
          backendUrl: import.meta.env.VITE_BACKEND,
          authMode: AuthMode.credentials(),
        });
        \`\`\`
      </Lang>
    </CodeSample>

    **Writes still work**, translated: \`setGlobalConfig({ useSSO: true })\` sets \`authMode\` for you, and an explicit
    \`authMode\` always wins over a boolean in the same call. **Reads still work** too — they are getters. So nothing
    breaks at runtime; what breaks is any code that *assigned* one of them directly on \`globalConfig\`, since a
    getter has no setter.

    Two behaviours changed with the rewrite, and both are improvements you should know about:

    * The \`unknown\` mode now really does "try SSO, then fall back to credentials". In 1.x that resolution block was
      dead code. On fallback it sets \`authMode = credentials\`, so a sign-in screen renders deterministically.
    * \`initializeAppConfig()\` resolves the mode from the server's pre-login response when your configuration
      declares none. See [Automatic detection](/atomic/auth/auto-detect).
  </Step>

  <Step>
    ## Fix the compile errors the honest types produce [#fix-the-compile-errors-the-honest-types-produce]

    Nothing was removed here — three types stopped over-promising. Each error was a bug already.

    | The change                                         | The error you get                           | What to do                                                                                                                                                 |
    | -------------------------------------------------- | ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
    | \`Result.queryIntents\` is now optional              | \`possibly 'undefined'\`                      | Guard it. The server omits the key unless the query carries a query-intent configuration, so you were reading \`undefined\` while the type promised an array |
    | \`AggregateResult\` exists                           | Assigning an aggregate response to \`Result\` | An \`action: "aggregate"\` query answers four fields, not sixteen. Type those responses \`AggregateResult\` — [Reading a result](/atomic/core/result)          |
    | \`logout()\` declares \`Promise<string \\| undefined>\` | An unused-value or unhandled-type warning   | It returns the provider's \`logoutUrl\` when the server gave one. Navigate to it, or ignore it explicitly                                                    |

    One silent behaviour change with no compile error, worth checking by hand: \`fetchQuery\` and \`fetchBulkQuery\` no
    longer compute \`nextPage\` / \`previousPage\` from fields the response does not carry. \`Math.ceil(undefined /
    undefined)\` is \`NaN\`, and every comparison against \`NaN\` is \`false\` — so in 1.x a response with **no** pagination
    read exactly like one on its **last** page. Both are now \`undefined\` explicitly. A pager that tested
    \`nextPage > page\` needs to test for \`undefined\` instead.
  </Step>

  <Step>
    ## Set \`uiLanguage\` if you localise [#set-uilanguage-if-you-localise]

    The \`locale\` sent in every request body used to be \`body.locale || navigator.language\`, so the **browser** had
    the last word: an interface switched to English still asked the server in \`fr-FR\`, and the server localised
    accordingly. It is now \`body.locale || uiLanguage || navigator.language\`.

    If your application switched language through its own mechanism and relied on the browser locale reaching the
    server, set \`uiLanguage\` explicitly — [Localisation](/atomic/integration/localization).
  </Step>

  <Step>
    ## Rename what was renamed [#rename-what-was-renamed]

    Aliases, all still exported, all \`@deprecated\`. A find-and-replace, and your editor already flags them.

    | 1.x                                | 2.x                                                                |
    | ---------------------------------- | ------------------------------------------------------------------ |
    | \`getJWToken\`                       | \`requestWebTokenSession\`                                           |
    | \`appInitializerFn\`                 | \`initializeAppConfig\`                                              |
    | \`fetchSuggestQuery\`                | \`fetchSuggestions\`                                                 |
    | \`PrincipalChangedEvent\`            | \`PrincipalEvent\`                                                   |
    | \`ExportQuery\`                      | \`ExportQueryModel\`                                                 |
    | \`initializeAadHttpClient\` (global) | \`createSpfxHttpAdapter(aadHttpClient)\` from \`@sinequa/atomic/spfx\` |
  </Step>

  <Step>
    ## Consider a client instead of \`globalConfig\` [#consider-a-client-instead-of-globalconfig]

    Not required — the free functions run on a default client whose configuration **is** \`globalConfig\`, read live,
    and \`getDefaultClient()\` hands you that same instance. Both APIs are two views of one state and work side by
    side.

    Worth doing when any of the following applies:

    * **Two backends, or two apps on one backend.** Impossible with process-wide state. Give each client a distinct
      \`storagePrefix\` or they overwrite each other's token — [Several backends](/atomic/integration/multiple-backends).
    * **Tests.** A client takes its \`fetch\`, \`storage\` and \`logger\` as configuration, so no module mocking and no
      leakage between test files — [Testing](/atomic/integration/testing).
    * **SharePoint.** \`createSpfxHttpAdapter(aadHttpClient)\` replaces the \`initializeAadHttpClient\` global —
      [SPFx](/atomic/integration/spfx).

    [The client](/atomic/core/client) covers the trade-off, including the \`@experimental\` tag it carries.
  </Step>

  <Step>
    ## Adopt what 2.x added, where it removes code you wrote [#adopt-what-2x-added-where-it-removes-code-you-wrote]

    Each of these existed in some form in every application built on 1.x, usually written by hand.

    <Cards>
      <Card title="onAuthEvent / client.auth.on" href="/atomic/auth/session">
        A typed lifecycle channel — \`authenticated\`, \`unauthorized\`, \`requestFailed\`, \`tokenRefreshed\`,
        \`loggedOut\` — that works without a DOM, unlike the \`authenticated\` CustomEvent it replaces.
      </Card>

      <Card title="recoverFromUnauthorized" href="/atomic/auth/handling-401">
        Repair the session on a 401 and the request is replayed once. Concurrent 401s share a single call.
      </Card>

      <Card title="isExternalAuthMode" href="/atomic/auth">
        Whether a mode needs a password form. The set every application enumerated by hand, and the member
        everyone forgot was \`bearer\` — which showed a password prompt for an authentication that has none.
      </Card>

      <Card title="filter.distribution" href="/atomic/search/filters">
        Filtering on a date or size bucket. Passing such an item's value to \`filter.eq\` earns a \`500\`; this
        parsing used to live only inside the Angular companion package.
      </Card>

      <Card title="hasSession" href="/atomic/auth/session">
        Asks the server when nothing is stored, and never redirects. What a route guard wants, where \`login()\`
        would navigate away.
      </Card>

      <Card title="searchPrincipals" href="/atomic/users/security-principals">
        Paginated, cancellable people picker. \`fetchPrincipalList\` targets a different endpoint and cannot do it.
      </Card>

      <Card title="Agent Workspace workspaces" href="/atomic/integration/agent-workspace">
        The API v2 workspace endpoints, with their \`409 while indexing\` contract.
      </Card>

      <Card title="aggregationCounts" href="/atomic/search/aggregations">
        Declare the administrator's page size per aggregation so \`$hasMore\` is computed against the real one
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
`,a={contents:[{heading:void 0,content:"The jump from `1.1.4` to `2.0.0` had a single breaking change. The rest of what you will notice is either a type\nbecoming honest — which turns a latent runtime failure into a compile error — or a new way of writing something\nthat already worked."},{heading:`replace-the-three-auth-booleans-with-authmode`,content:"The one real break. `useCredentials`, `useSSO` and `useSAML` were three overlapping booleans; they are now\nread-only getters derived from a single discriminated union."},{heading:`replace-the-three-auth-booleans-with-authmode`,content:"**Writes still work**, translated: `setGlobalConfig({ useSSO: true })` sets `authMode` for you, and an explicit\n`authMode` always wins over a boolean in the same call. **Reads still work** too — they are getters. So nothing\nbreaks at runtime; what breaks is any code that *assigned* one of them directly on `globalConfig`, since a\ngetter has no setter."},{heading:`replace-the-three-auth-booleans-with-authmode`,content:`Two behaviours changed with the rewrite, and both are improvements you should know about:`},{heading:`replace-the-three-auth-booleans-with-authmode`,content:'The `unknown` mode now really does "try SSO, then fall back to credentials". In 1.x that resolution block was\ndead code. On fallback it sets `authMode = credentials`, so a sign-in screen renders deterministically.'},{heading:`replace-the-three-auth-booleans-with-authmode`,content:"`initializeAppConfig()` resolves the mode from the server's pre-login response when your configuration\ndeclares none. See Automatic detection."},{heading:`fix-the-compile-errors-the-honest-types-produce`,content:`Nothing was removed here — three types stopped over-promising. Each error was a bug already.`},{heading:`fix-the-compile-errors-the-honest-types-produce`,content:`The change`},{heading:`fix-the-compile-errors-the-honest-types-produce`,content:`The error you get`},{heading:`fix-the-compile-errors-the-honest-types-produce`,content:`What to do`},{heading:`fix-the-compile-errors-the-honest-types-produce`,content:"`Result.queryIntents` is now optional"},{heading:`fix-the-compile-errors-the-honest-types-produce`,content:"`possibly 'undefined'`"},{heading:`fix-the-compile-errors-the-honest-types-produce`,content:"Guard it. The server omits the key unless the query carries a query-intent configuration, so you were reading `undefined` while the type promised an array"},{heading:`fix-the-compile-errors-the-honest-types-produce`,content:"`AggregateResult` exists"},{heading:`fix-the-compile-errors-the-honest-types-produce`,content:"Assigning an aggregate response to `Result`"},{heading:`fix-the-compile-errors-the-honest-types-produce`,content:'An `action: "aggregate"` query answers four fields, not sixteen. Type those responses `AggregateResult` — Reading a result'},{heading:`fix-the-compile-errors-the-honest-types-produce`,content:"`logout()` declares `Promise<string \\| undefined>`"},{heading:`fix-the-compile-errors-the-honest-types-produce`,content:`An unused-value or unhandled-type warning`},{heading:`fix-the-compile-errors-the-honest-types-produce`,content:"It returns the provider's `logoutUrl` when the server gave one. Navigate to it, or ignore it explicitly"},{heading:`fix-the-compile-errors-the-honest-types-produce`,content:"One silent behaviour change with no compile error, worth checking by hand: `fetchQuery` and `fetchBulkQuery` no\nlonger compute `nextPage` / `previousPage` from fields the response does not carry. `Math.ceil(undefined /\nundefined)` is `NaN`, and every comparison against `NaN` is `false` — so in 1.x a response with **no** pagination\nread exactly like one on its **last** page. Both are now `undefined` explicitly. A pager that tested\n`nextPage > page` needs to test for `undefined` instead."},{heading:`set-uilanguage-if-you-localise`,content:"The `locale` sent in every request body used to be `body.locale || navigator.language`, so the **browser** had\nthe last word: an interface switched to English still asked the server in `fr-FR`, and the server localised\naccordingly. It is now `body.locale || uiLanguage || navigator.language`."},{heading:`set-uilanguage-if-you-localise`,content:"If your application switched language through its own mechanism and relied on the browser locale reaching the\nserver, set `uiLanguage` explicitly — Localisation."},{heading:`rename-what-was-renamed`,content:"Aliases, all still exported, all `@deprecated`. A find-and-replace, and your editor already flags them."},{heading:`rename-what-was-renamed`,content:`1.x`},{heading:`rename-what-was-renamed`,content:`2.x`},{heading:`rename-what-was-renamed`,content:"`getJWToken`"},{heading:`rename-what-was-renamed`,content:"`requestWebTokenSession`"},{heading:`rename-what-was-renamed`,content:"`appInitializerFn`"},{heading:`rename-what-was-renamed`,content:"`initializeAppConfig`"},{heading:`rename-what-was-renamed`,content:"`fetchSuggestQuery`"},{heading:`rename-what-was-renamed`,content:"`fetchSuggestions`"},{heading:`rename-what-was-renamed`,content:"`PrincipalChangedEvent`"},{heading:`rename-what-was-renamed`,content:"`PrincipalEvent`"},{heading:`rename-what-was-renamed`,content:"`ExportQuery`"},{heading:`rename-what-was-renamed`,content:"`ExportQueryModel`"},{heading:`rename-what-was-renamed`,content:"`initializeAadHttpClient` (global)"},{heading:`rename-what-was-renamed`,content:"`createSpfxHttpAdapter(aadHttpClient)` from `@sinequa/atomic/spfx`"},{heading:`consider-a-client-instead-of-globalconfig`,content:"Not required — the free functions run on a default client whose configuration **is** `globalConfig`, read live,\nand `getDefaultClient()` hands you that same instance. Both APIs are two views of one state and work side by\nside."},{heading:`consider-a-client-instead-of-globalconfig`,content:`Worth doing when any of the following applies:`},{heading:`consider-a-client-instead-of-globalconfig`,content:"**Two backends, or two apps on one backend.** Impossible with process-wide state. Give each client a distinct\n`storagePrefix` or they overwrite each other's token — Several backends."},{heading:`consider-a-client-instead-of-globalconfig`,content:"**Tests.** A client takes its `fetch`, `storage` and `logger` as configuration, so no module mocking and no\nleakage between test files — Testing."},{heading:`consider-a-client-instead-of-globalconfig`,content:"**SharePoint.** `createSpfxHttpAdapter(aadHttpClient)` replaces the `initializeAadHttpClient` global —\nSPFx."},{heading:`consider-a-client-instead-of-globalconfig`,content:"The client covers the trade-off, including the `@experimental` tag it carries."},{heading:`adopt-what-2x-added-where-it-removes-code-you-wrote`,content:`Each of these existed in some form in every application built on 1.x, usually written by hand.`},{heading:`adopt-what-2x-added-where-it-removes-code-you-wrote`,content:"A typed lifecycle channel — `authenticated`, `unauthorized`, `requestFailed`, `tokenRefreshed`,\n`loggedOut` — that works without a DOM, unlike the `authenticated` CustomEvent it replaces."},{heading:`adopt-what-2x-added-where-it-removes-code-you-wrote`,content:`Repair the session on a 401 and the request is replayed once. Concurrent 401s share a single call.`},{heading:`adopt-what-2x-added-where-it-removes-code-you-wrote`,content:"Whether a mode needs a password form. The set every application enumerated by hand, and the member\neveryone forgot was `bearer` — which showed a password prompt for an authentication that has none."},{heading:`adopt-what-2x-added-where-it-removes-code-you-wrote`,content:"Filtering on a date or size bucket. Passing such an item's value to `filter.eq` earns a `500`; this\nparsing used to live only inside the Angular companion package."},{heading:`adopt-what-2x-added-where-it-removes-code-you-wrote`,content:"Asks the server when nothing is stored, and never redirects. What a route guard wants, where `login()`\nwould navigate away."},{heading:`adopt-what-2x-added-where-it-removes-code-you-wrote`,content:"Paginated, cancellable people picker. `fetchPrincipalList` targets a different endpoint and cannot do it."},{heading:`adopt-what-2x-added-where-it-removes-code-you-wrote`,content:"The API v2 workspace endpoints, with their `409 while indexing` contract."},{heading:`adopt-what-2x-added-where-it-removes-code-you-wrote`,content:"Declare the administrator's page size per aggregation so `$hasMore` is computed against the real one\ninstead of the default 10."},{heading:`what-is-not-on-this-list`,content:`No endpoint was removed. No response shape changed. No configuration key was renamed. If something stopped
working across the upgrade and it is not on this page, it is worth reporting rather than working around — see
Errors for how to capture enough detail to make that report useful.`},{heading:`whats-next`,content:`Grouped by task, with the renames in one table.`},{heading:`whats-next`,content:`The decision tree, now that the booleans are gone.`},{heading:`whats-next`,content:`The shape 2.x is converging on.`}],headings:[{id:`replace-the-three-auth-booleans-with-authmode`,content:"Replace the three auth booleans with `authMode`"},{id:`fix-the-compile-errors-the-honest-types-produce`,content:`Fix the compile errors the honest types produce`},{id:`set-uilanguage-if-you-localise`,content:"Set `uiLanguage` if you localise"},{id:`rename-what-was-renamed`,content:`Rename what was renamed`},{id:`consider-a-client-instead-of-globalconfig`,content:"Consider a client instead of `globalConfig`"},{id:`adopt-what-2x-added-where-it-removes-code-you-wrote`,content:`Adopt what 2.x added, where it removes code you wrote`},{id:`what-is-not-on-this-list`,content:`What is not on this list`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#replace-the-three-auth-booleans-with-authmode`,title:(0,n.jsxs)(n.Fragment,{children:[`Replace the three auth booleans with `,(0,n.jsx)(`code`,{children:`authMode`})]})},{depth:2,url:`#fix-the-compile-errors-the-honest-types-produce`,title:(0,n.jsx)(n.Fragment,{children:`Fix the compile errors the honest types produce`})},{depth:2,url:`#set-uilanguage-if-you-localise`,title:(0,n.jsxs)(n.Fragment,{children:[`Set `,(0,n.jsx)(`code`,{children:`uiLanguage`}),` if you localise`]})},{depth:2,url:`#rename-what-was-renamed`,title:(0,n.jsx)(n.Fragment,{children:`Rename what was renamed`})},{depth:2,url:`#consider-a-client-instead-of-globalconfig`,title:(0,n.jsxs)(n.Fragment,{children:[`Consider a client instead of `,(0,n.jsx)(`code`,{children:`globalConfig`})]})},{depth:2,url:`#adopt-what-2x-added-where-it-removes-code-you-wrote`,title:(0,n.jsx)(n.Fragment,{children:`Adopt what 2.x added, where it removes code you wrote`})},{depth:2,url:`#what-is-not-on-this-list`,title:(0,n.jsx)(n.Fragment,{children:`What is not on this list`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Card:r,Cards:i,CodeSample:a,Lang:o,Step:s,Steps:c}=t;return r||l(`Card`,!0),i||l(`Cards`,!0),a||l(`CodeSample`,!0),o||l(`Lang`,!0),s||l(`Step`,!0),c||l(`Steps`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`The jump from `,(0,n.jsx)(t.code,{children:`1.1.4`}),` to `,(0,n.jsx)(t.code,{children:`2.0.0`}),` had a single breaking change. The rest of what you will notice is either a type
becoming honest — which turns a latent runtime failure into a compile error — or a new way of writing something
that already worked.`]}),`
`,(0,n.jsxs)(c,{children:[(0,n.jsxs)(s,{children:[(0,n.jsxs)(t.h2,{id:`replace-the-three-auth-booleans-with-authmode`,children:[`Replace the three auth booleans with `,(0,n.jsx)(t.code,{children:`authMode`})]}),(0,n.jsxs)(t.p,{children:[`The one real break. `,(0,n.jsx)(t.code,{children:`useCredentials`}),`, `,(0,n.jsx)(t.code,{children:`useSSO`}),` and `,(0,n.jsx)(t.code,{children:`useSAML`}),` were three overlapping booleans; they are now
read-only getters derived from a single discriminated union.`]}),(0,n.jsxs)(a,{id:`migrate-authmode`,title:`Before and after`,children:[(0,n.jsx)(o,{value:`js`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`1.x → 2.x`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// 1.x`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`setGlobalConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ useCredentials: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`setGlobalConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ useSSO: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`setGlobalConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ useSAML: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, autoSAMLProvider: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"okta"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// 2.x`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AuthMode } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`setGlobalConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ authMode: AuthMode.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`credentials`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() });`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`setGlobalConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ authMode: AuthMode.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`sso`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() });`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`setGlobalConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ authMode: AuthMode.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`saml`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"okta"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) });`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`setGlobalConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ authMode: AuthMode.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`oauth`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"azure-ad"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) });`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`setGlobalConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ authMode: AuthMode.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`bearer`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(token) });`})]})]})})})}),(0,n.jsx)(o,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/app/app.config.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// 1.x`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`setGlobalConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ useSSO: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, backendUrl: environment.backendUrl });`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// 2.x — on a client, which is what the rest of this documentation uses`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AuthMode, createAtomicClient } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` client`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` createAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  app: environment.app,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  backendUrl: environment.backendUrl,`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  authMode: AuthMode.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`sso`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(),`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})})]})})})}),(0,n.jsx)(o,{value:`react`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/sinequa.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// 1.x`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`setGlobalConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ useCredentials: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, backendUrl: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`meta`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.env.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`VITE_BACKEND`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// 2.x`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AuthMode, createAtomicClient } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` sinequa`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` createAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  app: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`meta`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.env.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`VITE_APP`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  backendUrl: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`meta`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.env.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`VITE_BACKEND`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  authMode: AuthMode.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`credentials`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(),`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})})]})})})})]}),(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Writes still work`}),`, translated: `,(0,n.jsx)(t.code,{children:`setGlobalConfig({ useSSO: true })`}),` sets `,(0,n.jsx)(t.code,{children:`authMode`}),` for you, and an explicit
`,(0,n.jsx)(t.code,{children:`authMode`}),` always wins over a boolean in the same call. `,(0,n.jsx)(t.strong,{children:`Reads still work`}),` too — they are getters. So nothing
breaks at runtime; what breaks is any code that `,(0,n.jsx)(t.em,{children:`assigned`}),` one of them directly on `,(0,n.jsx)(t.code,{children:`globalConfig`}),`, since a
getter has no setter.`]}),(0,n.jsx)(t.p,{children:`Two behaviours changed with the rewrite, and both are improvements you should know about:`}),(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[`The `,(0,n.jsx)(t.code,{children:`unknown`}),` mode now really does "try SSO, then fall back to credentials". In 1.x that resolution block was
dead code. On fallback it sets `,(0,n.jsx)(t.code,{children:`authMode = credentials`}),`, so a sign-in screen renders deterministically.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.code,{children:`initializeAppConfig()`}),` resolves the mode from the server's pre-login response when your configuration
declares none. See `,(0,n.jsx)(t.a,{href:`/atomic/auth/auto-detect`,children:`Automatic detection`}),`.`]}),`
`]})]}),(0,n.jsxs)(s,{children:[(0,n.jsx)(t.h2,{id:`fix-the-compile-errors-the-honest-types-produce`,children:`Fix the compile errors the honest types produce`}),(0,n.jsx)(t.p,{children:`Nothing was removed here — three types stopped over-promising. Each error was a bug already.`}),(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`The change`}),(0,n.jsx)(t.th,{children:`The error you get`}),(0,n.jsx)(t.th,{children:`What to do`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`Result.queryIntents`}),` is now optional`]}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`possibly 'undefined'`})}),(0,n.jsxs)(t.td,{children:[`Guard it. The server omits the key unless the query carries a query-intent configuration, so you were reading `,(0,n.jsx)(t.code,{children:`undefined`}),` while the type promised an array`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`AggregateResult`}),` exists`]}),(0,n.jsxs)(t.td,{children:[`Assigning an aggregate response to `,(0,n.jsx)(t.code,{children:`Result`})]}),(0,n.jsxs)(t.td,{children:[`An `,(0,n.jsx)(t.code,{children:`action: "aggregate"`}),` query answers four fields, not sixteen. Type those responses `,(0,n.jsx)(t.code,{children:`AggregateResult`}),` — `,(0,n.jsx)(t.a,{href:`/atomic/core/result`,children:`Reading a result`})]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`logout()`}),` declares `,(0,n.jsx)(t.code,{children:`Promise<string | undefined>`})]}),(0,n.jsx)(t.td,{children:`An unused-value or unhandled-type warning`}),(0,n.jsxs)(t.td,{children:[`It returns the provider's `,(0,n.jsx)(t.code,{children:`logoutUrl`}),` when the server gave one. Navigate to it, or ignore it explicitly`]})]})]})]}),(0,n.jsxs)(t.p,{children:[`One silent behaviour change with no compile error, worth checking by hand: `,(0,n.jsx)(t.code,{children:`fetchQuery`}),` and `,(0,n.jsx)(t.code,{children:`fetchBulkQuery`}),` no
longer compute `,(0,n.jsx)(t.code,{children:`nextPage`}),` / `,(0,n.jsx)(t.code,{children:`previousPage`}),` from fields the response does not carry. `,(0,n.jsx)(t.code,{children:`Math.ceil(undefined / undefined)`}),` is `,(0,n.jsx)(t.code,{children:`NaN`}),`, and every comparison against `,(0,n.jsx)(t.code,{children:`NaN`}),` is `,(0,n.jsx)(t.code,{children:`false`}),` — so in 1.x a response with `,(0,n.jsx)(t.strong,{children:`no`}),` pagination
read exactly like one on its `,(0,n.jsx)(t.strong,{children:`last`}),` page. Both are now `,(0,n.jsx)(t.code,{children:`undefined`}),` explicitly. A pager that tested
`,(0,n.jsx)(t.code,{children:`nextPage > page`}),` needs to test for `,(0,n.jsx)(t.code,{children:`undefined`}),` instead.`]})]}),(0,n.jsxs)(s,{children:[(0,n.jsxs)(t.h2,{id:`set-uilanguage-if-you-localise`,children:[`Set `,(0,n.jsx)(t.code,{children:`uiLanguage`}),` if you localise`]}),(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.code,{children:`locale`}),` sent in every request body used to be `,(0,n.jsx)(t.code,{children:`body.locale || navigator.language`}),`, so the `,(0,n.jsx)(t.strong,{children:`browser`}),` had
the last word: an interface switched to English still asked the server in `,(0,n.jsx)(t.code,{children:`fr-FR`}),`, and the server localised
accordingly. It is now `,(0,n.jsx)(t.code,{children:`body.locale || uiLanguage || navigator.language`}),`.`]}),(0,n.jsxs)(t.p,{children:[`If your application switched language through its own mechanism and relied on the browser locale reaching the
server, set `,(0,n.jsx)(t.code,{children:`uiLanguage`}),` explicitly — `,(0,n.jsx)(t.a,{href:`/atomic/integration/localization`,children:`Localisation`}),`.`]})]}),(0,n.jsxs)(s,{children:[(0,n.jsx)(t.h2,{id:`rename-what-was-renamed`,children:`Rename what was renamed`}),(0,n.jsxs)(t.p,{children:[`Aliases, all still exported, all `,(0,n.jsx)(t.code,{children:`@deprecated`}),`. A find-and-replace, and your editor already flags them.`]}),(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`1.x`}),(0,n.jsx)(t.th,{children:`2.x`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`getJWToken`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`requestWebTokenSession`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`appInitializerFn`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`initializeAppConfig`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`fetchSuggestQuery`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`fetchSuggestions`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`PrincipalChangedEvent`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`PrincipalEvent`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`ExportQuery`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`ExportQueryModel`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`initializeAadHttpClient`}),` (global)`]}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`createSpfxHttpAdapter(aadHttpClient)`}),` from `,(0,n.jsx)(t.code,{children:`@sinequa/atomic/spfx`})]})]})]})]})]}),(0,n.jsxs)(s,{children:[(0,n.jsxs)(t.h2,{id:`consider-a-client-instead-of-globalconfig`,children:[`Consider a client instead of `,(0,n.jsx)(t.code,{children:`globalConfig`})]}),(0,n.jsxs)(t.p,{children:[`Not required — the free functions run on a default client whose configuration `,(0,n.jsx)(t.strong,{children:`is`}),` `,(0,n.jsx)(t.code,{children:`globalConfig`}),`, read live,
and `,(0,n.jsx)(t.code,{children:`getDefaultClient()`}),` hands you that same instance. Both APIs are two views of one state and work side by
side.`]}),(0,n.jsx)(t.p,{children:`Worth doing when any of the following applies:`}),(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Two backends, or two apps on one backend.`}),` Impossible with process-wide state. Give each client a distinct
`,(0,n.jsx)(t.code,{children:`storagePrefix`}),` or they overwrite each other's token — `,(0,n.jsx)(t.a,{href:`/atomic/integration/multiple-backends`,children:`Several backends`}),`.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Tests.`}),` A client takes its `,(0,n.jsx)(t.code,{children:`fetch`}),`, `,(0,n.jsx)(t.code,{children:`storage`}),` and `,(0,n.jsx)(t.code,{children:`logger`}),` as configuration, so no module mocking and no
leakage between test files — `,(0,n.jsx)(t.a,{href:`/atomic/integration/testing`,children:`Testing`}),`.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`SharePoint.`}),` `,(0,n.jsx)(t.code,{children:`createSpfxHttpAdapter(aadHttpClient)`}),` replaces the `,(0,n.jsx)(t.code,{children:`initializeAadHttpClient`}),` global —
`,(0,n.jsx)(t.a,{href:`/atomic/integration/spfx`,children:`SPFx`}),`.`]}),`
`]}),(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.a,{href:`/atomic/core/client`,children:`The client`}),` covers the trade-off, including the `,(0,n.jsx)(t.code,{children:`@experimental`}),` tag it carries.`]})]}),(0,n.jsxs)(s,{children:[(0,n.jsx)(t.h2,{id:`adopt-what-2x-added-where-it-removes-code-you-wrote`,children:`Adopt what 2.x added, where it removes code you wrote`}),(0,n.jsx)(t.p,{children:`Each of these existed in some form in every application built on 1.x, usually written by hand.`}),(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`onAuthEvent / client.auth.on`,href:`/atomic/auth/session`,children:(0,n.jsxs)(t.p,{children:[`A typed lifecycle channel — `,(0,n.jsx)(t.code,{children:`authenticated`}),`, `,(0,n.jsx)(t.code,{children:`unauthorized`}),`, `,(0,n.jsx)(t.code,{children:`requestFailed`}),`, `,(0,n.jsx)(t.code,{children:`tokenRefreshed`}),`,
`,(0,n.jsx)(t.code,{children:`loggedOut`}),` — that works without a DOM, unlike the `,(0,n.jsx)(t.code,{children:`authenticated`}),` CustomEvent it replaces.`]})}),(0,n.jsx)(r,{title:`recoverFromUnauthorized`,href:`/atomic/auth/handling-401`,children:(0,n.jsx)(t.p,{children:`Repair the session on a 401 and the request is replayed once. Concurrent 401s share a single call.`})}),(0,n.jsx)(r,{title:`isExternalAuthMode`,href:`/atomic/auth`,children:(0,n.jsxs)(t.p,{children:[`Whether a mode needs a password form. The set every application enumerated by hand, and the member
everyone forgot was `,(0,n.jsx)(t.code,{children:`bearer`}),` — which showed a password prompt for an authentication that has none.`]})}),(0,n.jsx)(r,{title:`filter.distribution`,href:`/atomic/search/filters`,children:(0,n.jsxs)(t.p,{children:[`Filtering on a date or size bucket. Passing such an item's value to `,(0,n.jsx)(t.code,{children:`filter.eq`}),` earns a `,(0,n.jsx)(t.code,{children:`500`}),`; this
parsing used to live only inside the Angular companion package.`]})}),(0,n.jsx)(r,{title:`hasSession`,href:`/atomic/auth/session`,children:(0,n.jsxs)(t.p,{children:[`Asks the server when nothing is stored, and never redirects. What a route guard wants, where `,(0,n.jsx)(t.code,{children:`login()`}),`
would navigate away.`]})}),(0,n.jsx)(r,{title:`searchPrincipals`,href:`/atomic/users/security-principals`,children:(0,n.jsxs)(t.p,{children:[`Paginated, cancellable people picker. `,(0,n.jsx)(t.code,{children:`fetchPrincipalList`}),` targets a different endpoint and cannot do it.`]})}),(0,n.jsx)(r,{title:`Agent Workspace workspaces`,href:`/atomic/integration/agent-workspace`,children:(0,n.jsxs)(t.p,{children:[`The API v2 workspace endpoints, with their `,(0,n.jsx)(t.code,{children:`409 while indexing`}),` contract.`]})}),(0,n.jsx)(r,{title:`aggregationCounts`,href:`/atomic/search/aggregations`,children:(0,n.jsxs)(t.p,{children:[`Declare the administrator's page size per aggregation so `,(0,n.jsx)(t.code,{children:`$hasMore`}),` is computed against the real one
instead of the default 10.`]})})]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`what-is-not-on-this-list`,children:`What is not on this list`}),`
`,(0,n.jsxs)(t.p,{children:[`No endpoint was removed. No response shape changed. No configuration key was renamed. If something stopped
working across the upgrade and it is not on this page, it is worth reporting rather than working around — see
`,(0,n.jsx)(t.a,{href:`/atomic/core/errors`,children:`Errors`}),` for how to capture enough detail to make that report useful.`]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`Helpers and utilities`,href:`/atomic/reference/helpers`,children:(0,n.jsx)(t.p,{children:`Grouped by task, with the renames in one table.`})}),(0,n.jsx)(r,{title:`Choosing an auth mode`,href:`/atomic/auth`,children:(0,n.jsx)(t.p,{children:`The decision tree, now that the booleans are gone.`})}),(0,n.jsx)(r,{title:`The client`,href:`/atomic/core/client`,children:(0,n.jsx)(t.p,{children:`The shape 2.x is converging on.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};