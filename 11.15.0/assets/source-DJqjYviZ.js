import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Environment keys`,description:`The four environment files, and for each key the fallback that applies when you leave it out — which is most of them.`,icon:`Settings2`},i=`

An environment file is \`{ production: boolean }\` plus **any** key of the global configuration. Only
\`production\` is required by the type.

That makes the interesting column not "what does this key do" but &#x2A;*"what happens if I omit it"** — and
the answer is usually "something sensible", which is why the production build is nearly empty.

## The four files [#the-four-files]

| File                             | \`production\` | Other keys                 | Selected by                             |
| -------------------------------- | ------------ | -------------------------- | --------------------------------------- |
| \`environment.ts\`                 | \`false\`      | \`app\`, \`autoOAuthProvider\` | the default, and \`development\`          |
| \`environment.production.ts\`      | \`true\`       | **none**                   | \`production\`                            |
| \`environment.spfx.production.ts\` | \`true\`       | none, deliberately         | \`spfx-production\`                       |
| \`environment.insight.ts\`         | —            | —                          | \`insight\` — **the file does not exist** |

The \`assistant\` configuration and its \`environment.assistant.ts\` were removed along with the assistant, and
the [reintegration kit](/mint/integration/reintegrate-assistant) does not bring them back: \`npm start\` is enough.

<Callout type="warn" title="The \`insight\` configuration cannot build">
  \`angular.json\` declares both a build and a serve configuration named \`insight\`, replacing the
  environment with \`environment.insight.ts\` and the proxy with \`proxy.conf.insight.json\`. &#x2A;*Neither file is
  in the repository.**

  So \`ng build --configuration insight\` fails on a configuration that is advertised in \`angular.json\`.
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
  <Accordion title="Everything works under \`ng serve\` and the deployed build lands on /error">
    Almost always \`app\`. Development sets it explicitly; the production file does not, on purpose, because a
    deployed SBA is served from \`/app/<name>/\` and the name is derived from there.

    If your deployment does **not** use that URL shape, production needs the key too.
  </Accordion>

  <Accordion title="Under SPFx everything 404s against SharePoint">
    \`backendUrl\` falling back to \`window.location.origin\`. Inside a SharePoint page the origin is SharePoint,
    not the Sinequa server. The SPFx entry point exists to supply it from the web-part properties — check
    that the property is actually filled in.
  </Accordion>

  <Accordion title="Setting \`useSSO\` directly has no effect">
    \`useCredentials\`, \`useSSO\` and \`useSAML\` are declared as booleans but are non-enumerable read-only
    getters on the live configuration object. Writing them through an environment file works only because the
    apply step intercepts and translates them into an \`authMode\`.

    Assigning one at runtime is not silent either — they are getter-only, so in a module, which is always
    strict, the assignment **throws**. Set \`authMode\`.
  </Accordion>

  <Accordion title="\`production\` ends up in the global configuration as an untyped key">
    It is not a configuration key, but the whole environment object is copied in wholesale — so
    \`globalConfig.production\` exists, typed \`unknown\`, and is read by nothing. Harmless; worth knowing before
    you try to use it.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Connect a backend" href="/mint/start/connect-a-backend">
    These keys in use, with the authentication modes explained.
  </Card>

  <Card title="Injection tokens" href="/mint/reference/injection-tokens">
    Why the configuration path is \`setGlobalConfig\` and not a provider.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"An environment file is `{ production: boolean }` plus **any** key of the global configuration. Only\n`production` is required by the type."},{heading:void 0,content:`That makes the interesting column not "what does this key do" but &#x2A;*"what happens if I omit it"** — and
the answer is usually "something sensible", which is why the production build is nearly empty.`},{heading:`the-four-files`,content:`File`},{heading:`the-four-files`,content:"`production`"},{heading:`the-four-files`,content:`Other keys`},{heading:`the-four-files`,content:`Selected by`},{heading:`the-four-files`,content:"`environment.ts`"},{heading:`the-four-files`,content:"`false`"},{heading:`the-four-files`,content:"`app`, `autoOAuthProvider`"},{heading:`the-four-files`,content:"the default, and `development`"},{heading:`the-four-files`,content:"`environment.production.ts`"},{heading:`the-four-files`,content:"`true`"},{heading:`the-four-files`,content:`**none**`},{heading:`the-four-files`,content:"`production`"},{heading:`the-four-files`,content:"`environment.spfx.production.ts`"},{heading:`the-four-files`,content:"`true`"},{heading:`the-four-files`,content:`none, deliberately`},{heading:`the-four-files`,content:"`spfx-production`"},{heading:`the-four-files`,content:"`environment.insight.ts`"},{heading:`the-four-files`,content:`—`},{heading:`the-four-files`,content:`—`},{heading:`the-four-files`,content:"`insight` — **the file does not exist**"},{heading:`the-four-files`,content:"The `assistant` configuration and its `environment.assistant.ts` were removed along with the assistant, and\nthe reintegration kit does not bring them back: `npm start` is enough."},{heading:`the-four-files`,content:"`angular.json` declares both a build and a serve configuration named `insight`, replacing the\nenvironment with `environment.insight.ts` and the proxy with `proxy.conf.insight.json`. &#x2A;*Neither file is\nin the repository.**"},{heading:`the-four-files`,content:"So `ng build --configuration insight` fails on a configuration that is advertised in `angular.json`.\nEither the files are missing or the configuration should go."},{heading:`the-keys-and-what-happens-without-them`,content:`<TypeTable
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
/>`},{heading:`keys-where-the-obvious-reading-is-wrong`,content:`Three of these are commonly written off as dead. Only one of them is.`},{heading:`keys-where-the-obvious-reading-is-wrong`,content:`<TypeTable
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
/>`},{heading:`pitfalls`,content:"Almost always `app`. Development sets it explicitly; the production file does not, on purpose, because a\ndeployed SBA is served from `/app/<name>/` and the name is derived from there."},{heading:`pitfalls`,content:`If your deployment does **not** use that URL shape, production needs the key too.`},{heading:`pitfalls`,content:"`backendUrl` falling back to `window.location.origin`. Inside a SharePoint page the origin is SharePoint,\nnot the Sinequa server. The SPFx entry point exists to supply it from the web-part properties — check\nthat the property is actually filled in."},{heading:`pitfalls`,content:"`useCredentials`, `useSSO` and `useSAML` are declared as booleans but are non-enumerable read-only\ngetters on the live configuration object. Writing them through an environment file works only because the\napply step intercepts and translates them into an `authMode`."},{heading:`pitfalls`,content:"Assigning one at runtime is not silent either — they are getter-only, so in a module, which is always\nstrict, the assignment **throws**. Set `authMode`."},{heading:`pitfalls`,content:"It is not a configuration key, but the whole environment object is copied in wholesale — so\n`globalConfig.production` exists, typed `unknown`, and is read by nothing. Harmless; worth knowing before\nyou try to use it."},{heading:`whats-next`,content:`These keys in use, with the authentication modes explained.`},{heading:`whats-next`,content:"Why the configuration path is `setGlobalConfig` and not a provider."}],headings:[{id:`the-four-files`,content:`The four files`},{id:`the-keys-and-what-happens-without-them`,content:`The keys, and what happens without them`},{id:`keys-where-the-obvious-reading-is-wrong`,content:`Keys where the obvious reading is wrong`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#the-four-files`,title:(0,n.jsx)(n.Fragment,{children:`The four files`})},{depth:2,url:`#the-keys-and-what-happens-without-them`,title:(0,n.jsx)(n.Fragment,{children:`The keys, and what happens without them`})},{depth:2,url:`#keys-where-the-obvious-reading-is-wrong`,title:(0,n.jsx)(n.Fragment,{children:`Keys where the obvious reading is wrong`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,TypeTable:c}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`An environment file is `,(0,n.jsx)(t.code,{children:`{ production: boolean }`}),` plus `,(0,n.jsx)(t.strong,{children:`any`}),` key of the global configuration. Only
`,(0,n.jsx)(t.code,{children:`production`}),` is required by the type.`]}),`
`,(0,n.jsxs)(t.p,{children:[`That makes the interesting column not "what does this key do" but `,(0,n.jsx)(t.strong,{children:`"what happens if I omit it"`}),` — and
the answer is usually "something sensible", which is why the production build is nearly empty.`]}),`
`,(0,n.jsx)(t.h2,{id:`the-four-files`,children:`The four files`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`File`}),(0,n.jsx)(t.th,{children:(0,n.jsx)(t.code,{children:`production`})}),(0,n.jsx)(t.th,{children:`Other keys`}),(0,n.jsx)(t.th,{children:`Selected by`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`environment.ts`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`false`})}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`app`}),`, `,(0,n.jsx)(t.code,{children:`autoOAuthProvider`})]}),(0,n.jsxs)(t.td,{children:[`the default, and `,(0,n.jsx)(t.code,{children:`development`})]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`environment.production.ts`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`true`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.strong,{children:`none`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`production`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`environment.spfx.production.ts`})}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`true`})}),(0,n.jsx)(t.td,{children:`none, deliberately`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`spfx-production`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`environment.insight.ts`})}),(0,n.jsx)(t.td,{children:`—`}),(0,n.jsx)(t.td,{children:`—`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`insight`}),` — `,(0,n.jsx)(t.strong,{children:`the file does not exist`})]})]})]})]}),`
`,(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.code,{children:`assistant`}),` configuration and its `,(0,n.jsx)(t.code,{children:`environment.assistant.ts`}),` were removed along with the assistant, and
the `,(0,n.jsx)(t.a,{href:`/mint/integration/reintegrate-assistant`,children:`reintegration kit`}),` does not bring them back: `,(0,n.jsx)(t.code,{children:`npm start`}),` is enough.`]}),`
`,(0,n.jsxs)(a,{type:`warn`,title:"The `insight` configuration cannot build",children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`angular.json`}),` declares both a build and a serve configuration named `,(0,n.jsx)(t.code,{children:`insight`}),`, replacing the
environment with `,(0,n.jsx)(t.code,{children:`environment.insight.ts`}),` and the proxy with `,(0,n.jsx)(t.code,{children:`proxy.conf.insight.json`}),`. `,(0,n.jsx)(t.strong,{children:`Neither file is
in the repository.`})]}),(0,n.jsxs)(t.p,{children:[`So `,(0,n.jsx)(t.code,{children:`ng build --configuration insight`}),` fails on a configuration that is advertised in `,(0,n.jsx)(t.code,{children:`angular.json`}),`.
Either the files are missing or the configuration should go.`]})]}),`
`,(0,n.jsx)(t.h2,{id:`the-keys-and-what-happens-without-them`,children:`The keys, and what happens without them`}),`
`,(0,n.jsx)(c,{type:{production:{type:`boolean`,description:`The only key Mint's own code reads, and only in the SPFx entry point: when false and no SharePoint context is present, it fabricates a mocked one; when true it hard-fails to the 500 page. Getting it wrong means a SharePoint production build running against the playground mock.`},app:{type:`string`,description:`The Sinequa application name. Omitted, it is derived from the path — the /app/<name> segment of the URL. That works for a deployed SBA and NOT under ng serve, where there is no such segment: the result is an empty app name, a pre-login failure and a redirect to /error. Mandatory in development, optional in production.`},backendUrl:{type:`string`,description:`The API root. Omitted, it falls back to window.location.origin — correct for a same-origin deployment, and fatal under SPFx where the origin is SharePoint. That is why the SPFx entry point supplies it from the web-part property pane.`},autoOAuthProvider:{type:`string`,description:`Omitted, it falls back to whatever the server's pre-login response names. Configuration wins over the server.`},autoSAMLProvider:{type:`string`,description:`Same fallback as the OAuth one. Only ever present as a commented-out line.`},authMode:{type:`AuthMode`,description:`Your value wins, contrary to appearances: the write after pre-login is unconditional, but what it writes is a resolution that prefers an explicit authMode, then a bearer token, then your OAuth provider, then your SAML provider, and only then the server's. An explicit credentials mode also short-circuits pre-login entirely and clears both auto providers. Absent everywhere, the mode is unknown — try SSO, then fall back to credentials.`},uiLanguage:{type:`string`,description:`Sent in the BODY of requests that have one — the interceptor skips GET and HEAD. Leave it unset: the bootstrap binds it to Transloco's language changes, and that binding takes precedence over anything configured here. Setting it is a footgun, not a default.`}}}),`
`,(0,n.jsx)(t.h2,{id:`keys-where-the-obvious-reading-is-wrong`,children:`Keys where the obvious reading is wrong`}),`
`,(0,n.jsx)(t.p,{children:`Three of these are commonly written off as dead. Only one of them is.`}),`
`,(0,n.jsx)(c,{type:{loginPath:{type:`live, despite its own deprecation tag`,description:`@sinequa/atomic marks it read-by-nothing, and for itself that is true. But atomic-angular reads it in five places — the sign-in redirect, the auth guard, the navigation service. Setting it changes where an unauthenticated user lands and which URLs count as auth routes.`},createRoutes:{type:`live, but redundant here`,description:`Same atomic-versus-atomic-angular split as above: atomic ignores it, atomic-angular reads it. Mint already sets it through the bootstrap call, which is also that parameter's default — so setting it in an environment file changes nothing.`},logLevel:{type:`genuinely inert at the pinned version`,description:`At the version the lock pins it is declared and forwarded nowhere. A newer atomic does wire it to the logger — but the lock is what CI installs, so do not document it as working until the lock moves.`},"bearerToken, userOverride, auth":{type:`runtime state`,description:`Set by the application while it runs. Not build configuration.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:"Everything works under `ng serve` and the deployed build lands on /error",children:[(0,n.jsxs)(t.p,{children:[`Almost always `,(0,n.jsx)(t.code,{children:`app`}),`. Development sets it explicitly; the production file does not, on purpose, because a
deployed SBA is served from `,(0,n.jsx)(t.code,{children:`/app/<name>/`}),` and the name is derived from there.`]}),(0,n.jsxs)(t.p,{children:[`If your deployment does `,(0,n.jsx)(t.strong,{children:`not`}),` use that URL shape, production needs the key too.`]})]}),(0,n.jsx)(r,{title:`Under SPFx everything 404s against SharePoint`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`backendUrl`}),` falling back to `,(0,n.jsx)(t.code,{children:`window.location.origin`}),`. Inside a SharePoint page the origin is SharePoint,
not the Sinequa server. The SPFx entry point exists to supply it from the web-part properties — check
that the property is actually filled in.`]})}),(0,n.jsxs)(r,{title:"Setting `useSSO` directly has no effect",children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`useCredentials`}),`, `,(0,n.jsx)(t.code,{children:`useSSO`}),` and `,(0,n.jsx)(t.code,{children:`useSAML`}),` are declared as booleans but are non-enumerable read-only
getters on the live configuration object. Writing them through an environment file works only because the
apply step intercepts and translates them into an `,(0,n.jsx)(t.code,{children:`authMode`}),`.`]}),(0,n.jsxs)(t.p,{children:[`Assigning one at runtime is not silent either — they are getter-only, so in a module, which is always
strict, the assignment `,(0,n.jsx)(t.strong,{children:`throws`}),`. Set `,(0,n.jsx)(t.code,{children:`authMode`}),`.`]})]}),(0,n.jsx)(r,{title:"`production` ends up in the global configuration as an untyped key",children:(0,n.jsxs)(t.p,{children:[`It is not a configuration key, but the whole environment object is copied in wholesale — so
`,(0,n.jsx)(t.code,{children:`globalConfig.production`}),` exists, typed `,(0,n.jsx)(t.code,{children:`unknown`}),`, and is read by nothing. Harmless; worth knowing before
you try to use it.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Connect a backend`,href:`/mint/start/connect-a-backend`,children:(0,n.jsx)(t.p,{children:`These keys in use, with the authentication modes explained.`})}),(0,n.jsx)(o,{title:`Injection tokens`,href:`/mint/reference/injection-tokens`,children:(0,n.jsxs)(t.p,{children:[`Why the configuration path is `,(0,n.jsx)(t.code,{children:`setGlobalConfig`}),` and not a provider.`]})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};