import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Prerequisites`,description:`The four things that must exist on the server before your first request can succeed, and how to verify each one.`,icon:`ServerCog`},i=`

This library talks to a configured Sinequa server. Nothing you write on the client can substitute for that
configuration, so it is worth confirming it before debugging your own code — most first-run failures are a
missing piece here, not a mistake in the application.

## What you need [#what-you-need]

<TypeTable
  type="{
  backendUrl: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Origin of the Sinequa server, e.g. https://search.example.com. Optional when your application is served from that same origin.&#x22;,
  },
  app: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Name of the web application declared on the server. Optional when the page URL contains /app/<name>, from which it is derived.&#x22;,
  },
  &#x22;authentication method&#x22;: {
    type: &#x22;credentials | sso | oauth | saml | bearer&#x22;,
    description:
      &#x22;Decided by the server, not by you. It is announced in the pre-login response and resolved automatically.&#x22;,
  },
  &#x22;a query web service&#x22;: {
    type: &#x22;string&#x22;,
    description:
      &#x22;The name passed as a query's \`name\`, conventionally _query. It must exist in the web application.&#x22;,
  },
}"
/>

Ask whoever administers the server for the first two. If a Sinequa interface is already deployed, both are
readable from its URL: \`https://search.example.com/app/my-app\` gives you the origin and the app name.

## Verifying it, in order [#verifying-it-in-order]

Each step depends only on the ones before it, so the first failure tells you where the problem is. The last
two steps continue from the client created in step 2 rather than repeating it.

<Steps>
  <Step>
    ### The server answers, and the app exists [#the-server-answers-and-the-app-exists]

    The pre-login endpoint needs no session, which makes it the cleanest first probe. A \`200\` proves the origin is
    right, the app name is right, and nothing between you and the server is blocking the request.

    \`\`\`ts title="check-1-reachable.ts"
    import { createAtomicClient } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    // Resolves configuration and reads the pre-login response.
    const preLogin = await client.initializeConfig();

    console.log("reachable. announced providers:", preLogin.providers ?? "(none)");
    \`\`\`

    A failure here is a URL, an app name, or CORS — never authentication.
  </Step>

  <Step>
    ### Signing in succeeds [#signing-in-succeeds]

    \`login()\` branches on whatever the server announced. What "success" looks like depends on the mode, so read the
    returned value rather than assuming an exception:

    \`\`\`ts title="check-2-signin.ts"
    import { createAtomicClient, isExternalAuthMode } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    await client.initializeConfig();

    const signedIn = await client.auth.login();
    const mode = client.config.authMode;

    if (signedIn) {
      console.log("signed in, mode:", mode?.kind);
    } else if (isExternalAuthMode(mode)) {
      // oauth and saml navigate away; this line is reached only if that did not happen.
      console.log("provider sign-in did not establish a session, mode:", mode?.kind);
    } else {
      console.log("this server expects a username and password");
    }
    \`\`\`

    If it reports that the server expects credentials when you know it uses SSO, the server did not authenticate
    the request — see [Windows and reverse-proxy SSO](/atomic/auth/sso).
  </Step>

  <Step>
    ### The session is real [#the-session-is-real]

    \`login()\` returning \`true\` says the handshake completed. A protected endpoint says the session actually works:

    \`\`\`ts title="check-3-session.ts — continues from step 2" partial
    const principal = await client.api.principal.get();

    console.log("signed in as:", principal.name, principal.id);
    console.log("administrator:", principal.isAdministrator);
    \`\`\`

    A \`401\` here, after a successful sign-in, means the session was established but is not being sent — usually a
    cross-origin cookie problem. See the CORS note below.
  </Step>

  <Step>
    ### A search returns something [#a-search-returns-something]

    The last step exercises the query web service, which is the one piece of configuration the previous steps did
    not touch:

    \`\`\`ts title="check-4-search.ts — continues from step 2" partial
    const result = await client.api.query.search({
      name: "<your-query>",
      text: "*",
      pageSize: 1,
    });

    console.log("total documents visible to you:", result.rowCount);
    console.log("facets configured:", result.aggregations?.map((a) => a.name));
    \`\`\`

    \`rowCount: 0\` with no error is a legitimate answer — the index may be empty, or this user may see nothing.
    A failed request does not look like that: it throws. An error naming the web service means \`_query\`
    is not the right name: list \`app.queries\` to find the real one.
  </Step>
</Steps>

## Cross-origin setups [#cross-origin-setups]

If your application is not served from the Sinequa origin — a local dev server against a remote backend, the
usual case — **use a development proxy**: see
[Developing against a remote server](/atomic/start/proxy). CORS alone is not enough, because the session is a cookie and a
third-party cookie is restricted by default.

Should you configure CORS anyway, the requirements are:

* The **origin** of your application must be allowed by the server's CORS configuration.
* **Credentials must be allowed**, because the session lives in a cookie. \`Access-Control-Allow-Origin: *\` is
  not sufficient with credentials; the origin must be named.
* The library sends \`credentials: "include"\` by default. Do not turn that off to "fix" a CORS error — it
  removes the session instead.

<Callout type="warn" title="A development proxy changes the picture for OAuth and SAML">
  With a provider redirect, the identity provider returns to whichever origin the callback is registered against.
  If that is the backend host while your application runs on \`localhost\`, the session cookie is set on the wrong
  origin: the provider completes its part and your application still has no session. This surfaces as a
  sign-in loop, guarded against — see [OAuth and SAML](/atomic/auth/oauth-saml).
</Callout>

## Keeping the placeholders [#keeping-the-placeholders]

Every example in this documentation uses \`https://<your-sinequa-server>\` and \`app: "<your-app>"\` rather than a
real deployment. Substitute your own values, or read them from the environment so the same code runs against a
development and a production server:

\`\`\`ts title="src/sinequa.ts"
import { createAtomicClient } from "@sinequa/atomic";

export const sinequa = createAtomicClient({
  app: process.env.SINEQUA_APP,
  backendUrl: process.env.SINEQUA_URL,
});
\`\`\`

Both keys are optional: with the application served from the Sinequa origin under \`/app/<name>\`, the client
derives them from the page URL.

## What's next [#whats-next]

<Cards>
  <Card title="Your first search" href="/atomic/start/first-search">
    Now build the real thing.
  </Card>

  <Card title="Choosing an auth mode" href="/atomic/auth">
    Which mode your deployment uses, and what each one requires.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`This library talks to a configured Sinequa server. Nothing you write on the client can substitute for that
configuration, so it is worth confirming it before debugging your own code — most first-run failures are a
missing piece here, not a mistake in the application.`},{heading:`what-you-need`,content:`<TypeTable
  type="{
  backendUrl: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Origin of the Sinequa server, e.g. https://search.example.com. Optional when your application is served from that same origin.&#x22;,
  },
  app: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Name of the web application declared on the server. Optional when the page URL contains /app/<name>, from which it is derived.&#x22;,
  },
  &#x22;authentication method&#x22;: {
    type: &#x22;credentials | sso | oauth | saml | bearer&#x22;,
    description:
      &#x22;Decided by the server, not by you. It is announced in the pre-login response and resolved automatically.&#x22;,
  },
  &#x22;a query web service&#x22;: {
    type: &#x22;string&#x22;,
    description:
      &#x22;The name passed as a query's \`name\`, conventionally _query. It must exist in the web application.&#x22;,
  },
}"
/>`},{heading:`what-you-need`,content:"Ask whoever administers the server for the first two. If a Sinequa interface is already deployed, both are\nreadable from its URL: `https://search.example.com/app/my-app` gives you the origin and the app name."},{heading:`verifying-it-in-order`,content:`Each step depends only on the ones before it, so the first failure tells you where the problem is. The last
two steps continue from the client created in step 2 rather than repeating it.`},{heading:`the-server-answers-and-the-app-exists`,content:"The pre-login endpoint needs no session, which makes it the cleanest first probe. A `200` proves the origin is\nright, the app name is right, and nothing between you and the server is blocking the request."},{heading:`the-server-answers-and-the-app-exists`,content:`A failure here is a URL, an app name, or CORS — never authentication.`},{heading:`signing-in-succeeds`,content:'`login()` branches on whatever the server announced. What "success" looks like depends on the mode, so read the\nreturned value rather than assuming an exception:'},{heading:`signing-in-succeeds`,content:`If it reports that the server expects credentials when you know it uses SSO, the server did not authenticate
the request — see Windows and reverse-proxy SSO.`},{heading:`the-session-is-real`,content:"`login()` returning `true` says the handshake completed. A protected endpoint says the session actually works:"},{heading:`the-session-is-real`,content:"A `401` here, after a successful sign-in, means the session was established but is not being sent — usually a\ncross-origin cookie problem. See the CORS note below."},{heading:`a-search-returns-something`,content:`The last step exercises the query web service, which is the one piece of configuration the previous steps did
not touch:`},{heading:`a-search-returns-something`,content:"`rowCount: 0` with no error is a legitimate answer — the index may be empty, or this user may see nothing.\nA failed request does not look like that: it throws. An error naming the web service means `_query`\nis not the right name: list `app.queries` to find the real one."},{heading:`cross-origin-setups`,content:`If your application is not served from the Sinequa origin — a local dev server against a remote backend, the
usual case — **use a development proxy**: see
Developing against a remote server. CORS alone is not enough, because the session is a cookie and a
third-party cookie is restricted by default.`},{heading:`cross-origin-setups`,content:`Should you configure CORS anyway, the requirements are:`},{heading:`cross-origin-setups`,content:`The **origin** of your application must be allowed by the server's CORS configuration.`},{heading:`cross-origin-setups`,content:"**Credentials must be allowed**, because the session lives in a cookie. `Access-Control-Allow-Origin: *` is\nnot sufficient with credentials; the origin must be named."},{heading:`cross-origin-setups`,content:'The library sends `credentials: "include"` by default. Do not turn that off to "fix" a CORS error — it\nremoves the session instead.'},{heading:`cross-origin-setups`,content:`With a provider redirect, the identity provider returns to whichever origin the callback is registered against.
If that is the backend host while your application runs on \`localhost\`, the session cookie is set on the wrong
origin: the provider completes its part and your application still has no session. This surfaces as a
sign-in loop, guarded against — see OAuth and SAML.`},{heading:`keeping-the-placeholders`,content:'Every example in this documentation uses `https://<your-sinequa-server>` and `app: "<your-app>"` rather than a\nreal deployment. Substitute your own values, or read them from the environment so the same code runs against a\ndevelopment and a production server:'},{heading:`keeping-the-placeholders`,content:"Both keys are optional: with the application served from the Sinequa origin under `/app/<name>`, the client\nderives them from the page URL."},{heading:`whats-next`,content:`Now build the real thing.`},{heading:`whats-next`,content:`Which mode your deployment uses, and what each one requires.`}],headings:[{id:`what-you-need`,content:`What you need`},{id:`verifying-it-in-order`,content:`Verifying it, in order`},{id:`the-server-answers-and-the-app-exists`,content:`The server answers, and the app exists`},{id:`signing-in-succeeds`,content:`Signing in succeeds`},{id:`the-session-is-real`,content:`The session is real`},{id:`a-search-returns-something`,content:`A search returns something`},{id:`cross-origin-setups`,content:`Cross-origin setups`},{id:`keeping-the-placeholders`,content:`Keeping the placeholders`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#what-you-need`,title:(0,n.jsx)(n.Fragment,{children:`What you need`})},{depth:2,url:`#verifying-it-in-order`,title:(0,n.jsx)(n.Fragment,{children:`Verifying it, in order`})},{depth:3,url:`#the-server-answers-and-the-app-exists`,title:(0,n.jsx)(n.Fragment,{children:`The server answers, and the app exists`})},{depth:3,url:`#signing-in-succeeds`,title:(0,n.jsx)(n.Fragment,{children:`Signing in succeeds`})},{depth:3,url:`#the-session-is-real`,title:(0,n.jsx)(n.Fragment,{children:`The session is real`})},{depth:3,url:`#a-search-returns-something`,title:(0,n.jsx)(n.Fragment,{children:`A search returns something`})},{depth:2,url:`#cross-origin-setups`,title:(0,n.jsx)(n.Fragment,{children:`Cross-origin setups`})},{depth:2,url:`#keeping-the-placeholders`,title:(0,n.jsx)(n.Fragment,{children:`Keeping the placeholders`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components},{Callout:r,Card:i,Cards:a,Step:o,Steps:s,TypeTable:c}=t;return r||l(`Callout`,!0),i||l(`Card`,!0),a||l(`Cards`,!0),o||l(`Step`,!0),s||l(`Steps`,!0),c||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.p,{children:`This library talks to a configured Sinequa server. Nothing you write on the client can substitute for that
configuration, so it is worth confirming it before debugging your own code — most first-run failures are a
missing piece here, not a mistake in the application.`}),`
`,(0,n.jsx)(t.h2,{id:`what-you-need`,children:`What you need`}),`
`,(0,n.jsx)(c,{type:{backendUrl:{type:`string`,description:`Origin of the Sinequa server, e.g. https://search.example.com. Optional when your application is served from that same origin.`},app:{type:`string`,description:`Name of the web application declared on the server. Optional when the page URL contains /app/<name>, from which it is derived.`},"authentication method":{type:`credentials | sso | oauth | saml | bearer`,description:`Decided by the server, not by you. It is announced in the pre-login response and resolved automatically.`},"a query web service":{type:`string`,description:"The name passed as a query's `name`, conventionally _query. It must exist in the web application."}}}),`
`,(0,n.jsxs)(t.p,{children:[`Ask whoever administers the server for the first two. If a Sinequa interface is already deployed, both are
readable from its URL: `,(0,n.jsx)(t.code,{children:`https://search.example.com/app/my-app`}),` gives you the origin and the app name.`]}),`
`,(0,n.jsx)(t.h2,{id:`verifying-it-in-order`,children:`Verifying it, in order`}),`
`,(0,n.jsx)(t.p,{children:`Each step depends only on the ones before it, so the first failure tells you where the problem is. The last
two steps continue from the client created in step 2 rather than repeating it.`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsxs)(o,{children:[(0,n.jsx)(t.h3,{id:`the-server-answers-and-the-app-exists`,children:`The server answers, and the app exists`}),(0,n.jsxs)(t.p,{children:[`The pre-login endpoint needs no session, which makes it the cleanest first probe. A `,(0,n.jsx)(t.code,{children:`200`}),` proves the origin is
right, the app name is right, and nothing between you and the server is blocking the request.`]}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`check-1-reachable.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { createAtomicClient } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` client`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` createAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  app: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"<your-app>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  backendUrl: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"https://<your-sinequa-server>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// Resolves configuration and reads the pre-login response.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` preLogin`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`initializeConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"reachable. announced providers:"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, preLogin.providers `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`??`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "(none)"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]})]})})}),(0,n.jsx)(t.p,{children:`A failure here is a URL, an app name, or CORS — never authentication.`})]}),(0,n.jsxs)(o,{children:[(0,n.jsx)(t.h3,{id:`signing-in-succeeds`,children:`Signing in succeeds`}),(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`login()`}),` branches on whatever the server announced. What "success" looks like depends on the mode, so read the
returned value rather than assuming an exception:`]}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`check-2-signin.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { createAtomicClient, isExternalAuthMode } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` client`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` createAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  app: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"<your-app>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  backendUrl: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"https://<your-sinequa-server>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`initializeConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` signedIn`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`login`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` mode`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.config.authMode;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (signedIn) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"signed in, mode:"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, mode?.kind);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`} `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`else`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`isExternalAuthMode`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(mode)) {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // oauth and saml navigate away; this line is reached only if that did not happen.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"provider sign-in did not establish a session, mode:"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, mode?.kind);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`} `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`else`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"this server expects a username and password"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})}),(0,n.jsxs)(t.p,{children:[`If it reports that the server expects credentials when you know it uses SSO, the server did not authenticate
the request — see `,(0,n.jsx)(t.a,{href:`/atomic/auth/sso`,children:`Windows and reverse-proxy SSO`}),`.`]})]}),(0,n.jsxs)(o,{children:[(0,n.jsx)(t.h3,{id:`the-session-is-real`,children:`The session is real`}),(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`login()`}),` returning `,(0,n.jsx)(t.code,{children:`true`}),` says the handshake completed. A protected endpoint says the session actually works:`]}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`check-3-session.ts — continues from step 2`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` principal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.api.principal.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`get`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"signed in as:"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, principal.name, principal.id);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"administrator:"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, principal.isAdministrator);`})]})]})})}),(0,n.jsxs)(t.p,{children:[`A `,(0,n.jsx)(t.code,{children:`401`}),` here, after a successful sign-in, means the session was established but is not being sent — usually a
cross-origin cookie problem. See the CORS note below.`]})]}),(0,n.jsxs)(o,{children:[(0,n.jsx)(t.h3,{id:`a-search-returns-something`,children:`A search returns something`}),(0,n.jsx)(t.p,{children:`The last step exercises the query web service, which is the one piece of configuration the previous steps did
not touch:`}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`check-4-search.ts — continues from step 2`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` result`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.api.query.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`search`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  name: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"<your-query>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  text: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"*"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  pageSize: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`1`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"total documents visible to you:"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, result.rowCount);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"facets configured:"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, result.aggregations?.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`map`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`((`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`a`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` a.name));`})]})]})})}),(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`rowCount: 0`}),` with no error is a legitimate answer — the index may be empty, or this user may see nothing.
A failed request does not look like that: it throws. An error naming the web service means `,(0,n.jsx)(t.code,{children:`_query`}),`
is not the right name: list `,(0,n.jsx)(t.code,{children:`app.queries`}),` to find the real one.`]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`cross-origin-setups`,children:`Cross-origin setups`}),`
`,(0,n.jsxs)(t.p,{children:[`If your application is not served from the Sinequa origin — a local dev server against a remote backend, the
usual case — `,(0,n.jsx)(t.strong,{children:`use a development proxy`}),`: see
`,(0,n.jsx)(t.a,{href:`/atomic/start/proxy`,children:`Developing against a remote server`}),`. CORS alone is not enough, because the session is a cookie and a
third-party cookie is restricted by default.`]}),`
`,(0,n.jsx)(t.p,{children:`Should you configure CORS anyway, the requirements are:`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[`The `,(0,n.jsx)(t.strong,{children:`origin`}),` of your application must be allowed by the server's CORS configuration.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Credentials must be allowed`}),`, because the session lives in a cookie. `,(0,n.jsx)(t.code,{children:`Access-Control-Allow-Origin: *`}),` is
not sufficient with credentials; the origin must be named.`]}),`
`,(0,n.jsxs)(t.li,{children:[`The library sends `,(0,n.jsx)(t.code,{children:`credentials: "include"`}),` by default. Do not turn that off to "fix" a CORS error — it
removes the session instead.`]}),`
`]}),`
`,(0,n.jsx)(r,{type:`warn`,title:`A development proxy changes the picture for OAuth and SAML`,children:(0,n.jsxs)(t.p,{children:[`With a provider redirect, the identity provider returns to whichever origin the callback is registered against.
If that is the backend host while your application runs on `,(0,n.jsx)(t.code,{children:`localhost`}),`, the session cookie is set on the wrong
origin: the provider completes its part and your application still has no session. This surfaces as a
sign-in loop, guarded against — see `,(0,n.jsx)(t.a,{href:`/atomic/auth/oauth-saml`,children:`OAuth and SAML`}),`.`]})}),`
`,(0,n.jsx)(t.h2,{id:`keeping-the-placeholders`,children:`Keeping the placeholders`}),`
`,(0,n.jsxs)(t.p,{children:[`Every example in this documentation uses `,(0,n.jsx)(t.code,{children:`https://<your-sinequa-server>`}),` and `,(0,n.jsx)(t.code,{children:`app: "<your-app>"`}),` rather than a
real deployment. Substitute your own values, or read them from the environment so the same code runs against a
development and a production server:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/sinequa.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { createAtomicClient } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` sinequa`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` createAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  app: process.env.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`SINEQUA_APP`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  backendUrl: process.env.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`SINEQUA_URL`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`Both keys are optional: with the application served from the Sinequa origin under `,(0,n.jsx)(t.code,{children:`/app/<name>`}),`, the client
derives them from the page URL.`]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(a,{children:[(0,n.jsx)(i,{title:`Your first search`,href:`/atomic/start/first-search`,children:(0,n.jsx)(t.p,{children:`Now build the real thing.`})}),(0,n.jsx)(i,{title:`Choosing an auth mode`,href:`/atomic/auth`,children:(0,n.jsx)(t.p,{children:`Which mode your deployment uses, and what each one requires.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};