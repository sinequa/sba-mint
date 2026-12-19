import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Toast interceptor`,description:`An HttpInterceptorFn that turns a failed HttpClient request into a toast for the status codes worth telling the user about, without wrapping HttpClient itself.`,icon:`MessageSquareExclamationPoint`},i=`

\`toastInterceptorFn\` watches the Angular \`HttpClient\` channel and raises a toast (through \`@sinequa/atomic\`'s
notification system) for the handful of error statuses a user should actually hear about — leaving every other
failure to whatever already handles it.

<Callout title="Two interceptors, disjoint requests">
  [\`provideAtomicNotifications()\`](/atomic-angular/integration/atomic-notifications) does the same job for the Sinequa
  client's **own** requests, by listening to its \`requestFailed\` event — a different channel entirely. The two
  cover disjoint request sets (the client's, versus \`HttpClient\` requests from \`@sinequa/agent\`,
  \`@sinequa/assistant\` or your own code), so registering both raises exactly one toast per failure, never two.
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="toast-interceptor-basic" title="Registering it alongside the HttpClient provider">
  <Lang value="angular">
    \`\`\`ts title="app.config.ts"
    import { ApplicationConfig } from "@angular/core";
    import { provideHttpClient, withInterceptors } from "@angular/common/http";
    import { toastInterceptorFn } from "@sinequa/atomic-angular";

    export const appConfig: ApplicationConfig = {
      providers: [provideHttpClient(withInterceptors([toastInterceptorFn]))],
    };
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

Requests to \`api/v1/audit.notify\` pass through untouched — auditing itself must never trigger a notification
about a failed audit call. Every other request is watched for:

* **\`401\` during an active user-override**, with a specific server error code — shown once as "Cannot override
  user: Unauthorized access", then a request-scoped flag suppresses a repeat toast for the same request context.
* **\`400\`, \`403\`, \`500\`, \`503\`** — the only statuses that produce a toast (\`404\`, \`429\`, \`502\`, \`504\` stay silent), shown as \`\${statusText}: \${errorCodeText} — \${errorMessage}\`, with two
  exceptions: a \`400\` from \`api/v2/user-profile\` (handled by the caller instead) and any status from
  \`api/v1/preview\` (preview failures are shown in the preview surface itself, not as a toast).
* **Statuses the application handles itself** — any status listed in the \`NOTIFICATION_IGNORED_STATUSES\` token
  (empty by default) is skipped too, for instance \`[503]\` when the application shows its own "service unavailable"
  page. See [\`provideAtomicNotifications()\`](/atomic-angular/integration/atomic-notifications#handling-a-status-yourself).

A toast here is a \`notify.error(…)\` call, which only dispatches a \`notification\` \`CustomEvent\` on \`window\`:
nothing in the library renders it, your application must provide a toaster listening to that event.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A preview request failure never shows a toast">
    Deliberate — every status code from a URL containing \`api/v1/preview\` is excluded, on the assumption that the
    preview surface already reports its own failure state. If you need a toast for a preview-related request of
    your own, route it through a different endpoint or handle the error yourself.
  </Accordion>

  <Accordion title="A 400 from the user-profile endpoint never shows a toast">
    Also deliberate — \`api/v2/user-profile\` requests are excluded so the caller (typically a form) can show the
    error inline instead of as a transient toast.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Notify failed requests as toasts (client channel)" href="/atomic-angular/integration/atomic-notifications">
    The equivalent for the Sinequa client's own requests, on a different channel.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`toastInterceptorFn` watches the Angular `HttpClient` channel and raises a toast (through `@sinequa/atomic`'s\nnotification system) for the handful of error statuses a user should actually hear about — leaving every other\nfailure to whatever already handles it."},{heading:void 0,content:"`provideAtomicNotifications()` does the same job for the Sinequa\nclient's **own** requests, by listening to its `requestFailed` event — a different channel entirely. The two\ncover disjoint request sets (the client's, versus `HttpClient` requests from `@sinequa/agent`,\n`@sinequa/assistant` or your own code), so registering both raises exactly one toast per failure, never two."},{heading:`how-it-works`,content:"Requests to `api/v1/audit.notify` pass through untouched — auditing itself must never trigger a notification\nabout a failed audit call. Every other request is watched for:"},{heading:`how-it-works`,content:'**`401` during an active user-override**, with a specific server error code — shown once as "Cannot override\nuser: Unauthorized access", then a request-scoped flag suppresses a repeat toast for the same request context.'},{heading:`how-it-works`,content:"**`400`, `403`, `500`, `503`** — the only statuses that produce a toast (`404`, `429`, `502`, `504` stay silent), shown as `${statusText}: ${errorCodeText} — ${errorMessage}`, with two\nexceptions: a `400` from `api/v2/user-profile` (handled by the caller instead) and any status from\n`api/v1/preview` (preview failures are shown in the preview surface itself, not as a toast)."},{heading:`how-it-works`,content:'**Statuses the application handles itself** — any status listed in the `NOTIFICATION_IGNORED_STATUSES` token\n(empty by default) is skipped too, for instance `[503]` when the application shows its own "service unavailable"\npage. See `provideAtomicNotifications()`.'},{heading:`how-it-works`,content:"A toast here is a `notify.error(…)` call, which only dispatches a `notification` `CustomEvent` on `window`:\nnothing in the library renders it, your application must provide a toaster listening to that event."},{heading:`pitfalls`,content:`Deliberate — every status code from a URL containing \`api/v1/preview\` is excluded, on the assumption that the
preview surface already reports its own failure state. If you need a toast for a preview-related request of
your own, route it through a different endpoint or handle the error yourself.`},{heading:`pitfalls`,content:"Also deliberate — `api/v2/user-profile` requests are excluded so the caller (typically a form) can show the\nerror inline instead of as a transient toast."},{heading:`whats-next`,content:`The equivalent for the Sinequa client's own requests, on a different channel.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`toastInterceptorFn`}),` watches the Angular `,(0,n.jsx)(t.code,{children:`HttpClient`}),` channel and raises a toast (through `,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),`'s
notification system) for the handful of error statuses a user should actually hear about — leaving every other
failure to whatever already handles it.`]}),`
`,(0,n.jsx)(a,{title:`Two interceptors, disjoint requests`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.a,{href:`/atomic-angular/integration/atomic-notifications`,children:(0,n.jsx)(t.code,{children:`provideAtomicNotifications()`})}),` does the same job for the Sinequa
client's `,(0,n.jsx)(t.strong,{children:`own`}),` requests, by listening to its `,(0,n.jsx)(t.code,{children:`requestFailed`}),` event — a different channel entirely. The two
cover disjoint request sets (the client's, versus `,(0,n.jsx)(t.code,{children:`HttpClient`}),` requests from `,(0,n.jsx)(t.code,{children:`@sinequa/agent`}),`,
`,(0,n.jsx)(t.code,{children:`@sinequa/assistant`}),` or your own code), so registering both raises exactly one toast per failure, never two.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`toast-interceptor-basic`,title:`Registering it alongside the HttpClient provider`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`app.config.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ApplicationConfig } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { provideHttpClient, withInterceptors } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/common/http"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { toastInterceptorFn } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` appConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ApplicationConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  providers: [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`provideHttpClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`withInterceptors`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`([toastInterceptorFn]))],`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`};`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[`Requests to `,(0,n.jsx)(t.code,{children:`api/v1/audit.notify`}),` pass through untouched — auditing itself must never trigger a notification
about a failed audit call. Every other request is watched for:`]}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsxs)(t.strong,{children:[(0,n.jsx)(t.code,{children:`401`}),` during an active user-override`]}),`, with a specific server error code — shown once as "Cannot override
user: Unauthorized access", then a request-scoped flag suppresses a repeat toast for the same request context.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsxs)(t.strong,{children:[(0,n.jsx)(t.code,{children:`400`}),`, `,(0,n.jsx)(t.code,{children:`403`}),`, `,(0,n.jsx)(t.code,{children:`500`}),`, `,(0,n.jsx)(t.code,{children:`503`})]}),` — the only statuses that produce a toast (`,(0,n.jsx)(t.code,{children:`404`}),`, `,(0,n.jsx)(t.code,{children:`429`}),`, `,(0,n.jsx)(t.code,{children:`502`}),`, `,(0,n.jsx)(t.code,{children:`504`}),` stay silent), shown as `,(0,n.jsx)(t.code,{children:"${statusText}: ${errorCodeText} — ${errorMessage}"}),`, with two
exceptions: a `,(0,n.jsx)(t.code,{children:`400`}),` from `,(0,n.jsx)(t.code,{children:`api/v2/user-profile`}),` (handled by the caller instead) and any status from
`,(0,n.jsx)(t.code,{children:`api/v1/preview`}),` (preview failures are shown in the preview surface itself, not as a toast).`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Statuses the application handles itself`}),` — any status listed in the `,(0,n.jsx)(t.code,{children:`NOTIFICATION_IGNORED_STATUSES`}),` token
(empty by default) is skipped too, for instance `,(0,n.jsx)(t.code,{children:`[503]`}),` when the application shows its own "service unavailable"
page. See `,(0,n.jsx)(t.a,{href:`/atomic-angular/integration/atomic-notifications#handling-a-status-yourself`,children:(0,n.jsx)(t.code,{children:`provideAtomicNotifications()`})}),`.`]}),`
`]}),`
`,(0,n.jsxs)(t.p,{children:[`A toast here is a `,(0,n.jsx)(t.code,{children:`notify.error(…)`}),` call, which only dispatches a `,(0,n.jsx)(t.code,{children:`notification`}),` `,(0,n.jsx)(t.code,{children:`CustomEvent`}),` on `,(0,n.jsx)(t.code,{children:`window`}),`:
nothing in the library renders it, your application must provide a toaster listening to that event.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`A preview request failure never shows a toast`,children:(0,n.jsxs)(t.p,{children:[`Deliberate — every status code from a URL containing `,(0,n.jsx)(t.code,{children:`api/v1/preview`}),` is excluded, on the assumption that the
preview surface already reports its own failure state. If you need a toast for a preview-related request of
your own, route it through a different endpoint or handle the error yourself.`]})}),(0,n.jsx)(r,{title:`A 400 from the user-profile endpoint never shows a toast`,children:(0,n.jsxs)(t.p,{children:[`Also deliberate — `,(0,n.jsx)(t.code,{children:`api/v2/user-profile`}),` requests are excluded so the caller (typically a form) can show the
error inline instead of as a transient toast.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(s,{children:(0,n.jsx)(o,{title:`Notify failed requests as toasts (client channel)`,href:`/atomic-angular/integration/atomic-notifications`,children:(0,n.jsx)(t.p,{children:`The equivalent for the Sinequa client's own requests, on a different channel.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};