import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Auth interceptor`,description:`Attaches the CSRF token, bearer authorization and impersonation headers to every request built with Angular's HttpClient — the one channel the atomic client itself never sees.`,icon:`ShieldHalf`},i=`

\`authInterceptorFn\` serves the **Angular \`HttpClient\` channel**, which \`@sinequa/atomic\`'s own client does not
see. The library's stores and services no longer use \`HttpClient\` — they go through the client, which sets
these headers itself, per client — but \`@sinequa/agent\` and \`@sinequa/assistant\` build their requests with
\`HttpClient\`, as may your own code. Without this interceptor, those requests leave with no CSRF token and the
server answers 401.

## Minimal example [#minimal-example]

<CodeSample id="auth-interceptor-basic" title="Registering the interceptor">
  <Lang value="angular">
    \`\`\`ts title="app.config.ts"
    import { provideHttpClient, withInterceptors } from "@angular/common/http";
    import { authInterceptorFn } from "@sinequa/atomic-angular";
    import type { ApplicationConfig } from "@angular/core";

    export const appConfig: ApplicationConfig = {
      providers: [provideHttpClient(withInterceptors([authInterceptorFn]))],
    };
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

On every request it adds \`Sinequa-csrf-token\` (read from the stored session token),
\`Authorization: Bearer <token>\` when a bearer token is configured, \`sinequa-override-user\`/
\`sinequa-override-domain\` when an impersonation is active, and \`withCredentials: true\` — aligning the
\`HttpClient\` path with the client's own \`fetch\`, which uses \`credentials: "include"\`. It also refreshes the
stored CSRF token from the \`sinequa-csrf-token\` response header whenever the server sends a new one.

The bearer token is resolved from \`authMode: AuthMode.bearer(token)\` first, then from the legacy \`bearerToken\`
configuration key.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Requests through HttpClient answer 401 with no CSRF token, even though the app is signed in">
    Confirm this interceptor is actually registered on the \`provideHttpClient\` used by the request — an
    application that only calls \`@sinequa/atomic\`'s client never needs it, but the moment \`@sinequa/agent\`,
    \`@sinequa/assistant\`, or your own code issues an \`HttpClient\` request, this interceptor is what carries the
    session across.
  </Accordion>

  <Accordion title="Every HttpClient request is unauthenticated in bearer mode">
    Only reading the legacy \`bearerToken\` key would leave every \`HttpClient\` request unauthenticated once an
    application sets \`authMode: AuthMode.bearer(token)\` explicitly — there is no reason to also repeat the token
    under the legacy key. Prefer \`authMode.bearer(token)\` going forward; the legacy key stays as a fallback for
    older configuration.
  </Accordion>

  <Accordion title="A client provided at the application root never gets impersonation headers">
    This interceptor reads the configuration and session of the **default** client. A client provided at the root
    holds its own snapshot of the configuration, so the \`backendUrl\` it resolves and the impersonation state it
    records never reach this code — keep the application root on the default client if you need this interceptor
    to see it.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Authentication flows" href="/atomic-angular/auth/authentication-flows">
    The two channels — this interceptor and atomic's own recovery — never handle the same request.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`authInterceptorFn` serves the **Angular `HttpClient` channel**, which `@sinequa/atomic`'s own client does not\nsee. The library's stores and services no longer use `HttpClient` — they go through the client, which sets\nthese headers itself, per client — but `@sinequa/agent` and `@sinequa/assistant` build their requests with\n`HttpClient`, as may your own code. Without this interceptor, those requests leave with no CSRF token and the\nserver answers 401."},{heading:`how-it-works`,content:'On every request it adds `Sinequa-csrf-token` (read from the stored session token),\n`Authorization: Bearer <token>` when a bearer token is configured, `sinequa-override-user`/\n`sinequa-override-domain` when an impersonation is active, and `withCredentials: true` — aligning the\n`HttpClient` path with the client\'s own `fetch`, which uses `credentials: "include"`. It also refreshes the\nstored CSRF token from the `sinequa-csrf-token` response header whenever the server sends a new one.'},{heading:`how-it-works`,content:"The bearer token is resolved from `authMode: AuthMode.bearer(token)` first, then from the legacy `bearerToken`\nconfiguration key."},{heading:`pitfalls`,content:"Confirm this interceptor is actually registered on the `provideHttpClient` used by the request — an\napplication that only calls `@sinequa/atomic`'s client never needs it, but the moment `@sinequa/agent`,\n`@sinequa/assistant`, or your own code issues an `HttpClient` request, this interceptor is what carries the\nsession across."},{heading:`pitfalls`,content:"Only reading the legacy `bearerToken` key would leave every `HttpClient` request unauthenticated once an\napplication sets `authMode: AuthMode.bearer(token)` explicitly — there is no reason to also repeat the token\nunder the legacy key. Prefer `authMode.bearer(token)` going forward; the legacy key stays as a fallback for\nolder configuration."},{heading:`pitfalls`,content:`This interceptor reads the configuration and session of the **default** client. A client provided at the root
holds its own snapshot of the configuration, so the \`backendUrl\` it resolves and the impersonation state it
records never reach this code — keep the application root on the default client if you need this interceptor
to see it.`},{heading:`whats-next`,content:`The two channels — this interceptor and atomic's own recovery — never handle the same request.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`authInterceptorFn`}),` serves the `,(0,n.jsxs)(t.strong,{children:[`Angular `,(0,n.jsx)(t.code,{children:`HttpClient`}),` channel`]}),`, which `,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),`'s own client does not
see. The library's stores and services no longer use `,(0,n.jsx)(t.code,{children:`HttpClient`}),` — they go through the client, which sets
these headers itself, per client — but `,(0,n.jsx)(t.code,{children:`@sinequa/agent`}),` and `,(0,n.jsx)(t.code,{children:`@sinequa/assistant`}),` build their requests with
`,(0,n.jsx)(t.code,{children:`HttpClient`}),`, as may your own code. Without this interceptor, those requests leave with no CSRF token and the
server answers 401.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`auth-interceptor-basic`,title:`Registering the interceptor`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`app.config.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { provideHttpClient, withInterceptors } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/common/http"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { authInterceptorFn } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ApplicationConfig } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` appConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ApplicationConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  providers: [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`provideHttpClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`withInterceptors`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`([authInterceptorFn]))],`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`};`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[`On every request it adds `,(0,n.jsx)(t.code,{children:`Sinequa-csrf-token`}),` (read from the stored session token),
`,(0,n.jsx)(t.code,{children:`Authorization: Bearer <token>`}),` when a bearer token is configured, `,(0,n.jsx)(t.code,{children:`sinequa-override-user`}),`/
`,(0,n.jsx)(t.code,{children:`sinequa-override-domain`}),` when an impersonation is active, and `,(0,n.jsx)(t.code,{children:`withCredentials: true`}),` — aligning the
`,(0,n.jsx)(t.code,{children:`HttpClient`}),` path with the client's own `,(0,n.jsx)(t.code,{children:`fetch`}),`, which uses `,(0,n.jsx)(t.code,{children:`credentials: "include"`}),`. It also refreshes the
stored CSRF token from the `,(0,n.jsx)(t.code,{children:`sinequa-csrf-token`}),` response header whenever the server sends a new one.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The bearer token is resolved from `,(0,n.jsx)(t.code,{children:`authMode: AuthMode.bearer(token)`}),` first, then from the legacy `,(0,n.jsx)(t.code,{children:`bearerToken`}),`
configuration key.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`Requests through HttpClient answer 401 with no CSRF token, even though the app is signed in`,children:(0,n.jsxs)(t.p,{children:[`Confirm this interceptor is actually registered on the `,(0,n.jsx)(t.code,{children:`provideHttpClient`}),` used by the request — an
application that only calls `,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),`'s client never needs it, but the moment `,(0,n.jsx)(t.code,{children:`@sinequa/agent`}),`,
`,(0,n.jsx)(t.code,{children:`@sinequa/assistant`}),`, or your own code issues an `,(0,n.jsx)(t.code,{children:`HttpClient`}),` request, this interceptor is what carries the
session across.`]})}),(0,n.jsx)(r,{title:`Every HttpClient request is unauthenticated in bearer mode`,children:(0,n.jsxs)(t.p,{children:[`Only reading the legacy `,(0,n.jsx)(t.code,{children:`bearerToken`}),` key would leave every `,(0,n.jsx)(t.code,{children:`HttpClient`}),` request unauthenticated once an
application sets `,(0,n.jsx)(t.code,{children:`authMode: AuthMode.bearer(token)`}),` explicitly — there is no reason to also repeat the token
under the legacy key. Prefer `,(0,n.jsx)(t.code,{children:`authMode.bearer(token)`}),` going forward; the legacy key stays as a fallback for
older configuration.`]})}),(0,n.jsx)(r,{title:`A client provided at the application root never gets impersonation headers`,children:(0,n.jsxs)(t.p,{children:[`This interceptor reads the configuration and session of the `,(0,n.jsx)(t.strong,{children:`default`}),` client. A client provided at the root
holds its own snapshot of the configuration, so the `,(0,n.jsx)(t.code,{children:`backendUrl`}),` it resolves and the impersonation state it
records never reach this code — keep the application root on the default client if you need this interceptor
to see it.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(a,{title:`Authentication flows`,href:`/atomic-angular/auth/authentication-flows`,children:(0,n.jsx)(t.p,{children:`The two channels — this interceptor and atomic's own recovery — never handle the same request.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};