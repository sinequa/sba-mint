import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Authentication`,description:`Sign-in, password reset and change, session guards and interceptors, and the principal store.`,icon:`KeyRound`},i=`

Every mode a Sinequa application signs a user in with — credentials, SSO, OAuth, SAML, bearer — funnels
through the same handful of pieces: a guard that protects routes, an interceptor that carries the session on
the \`HttpClient\` channel, and four views \`AuthPageComponent\` switches between.

## What's next [#whats-next]

<Cards>
  <Card title="Sign In" href="/atomic-angular/auth/sign-in">
    The credentials form, and the entry point of the whole authentication sequence.
  </Card>

  <Card title="Authentication flows" href="/atomic-angular/auth/authentication-flows">
    How the guard, the interceptor, sign-in and logout fit together end to end.
  </Card>

  <Card title="AuthGuard" href="/atomic-angular/auth/auth-guard">
    Protects routes, and redirects to change-password when the session's password has expired.
  </Card>

  <Card title="Principal store" href="/atomic-angular/auth/principal-store">
    The signed-in user's data, loaded once and shared through a signal store.
  </Card>

  <Card title="Auth interceptor" href="/atomic-angular/auth/auth-interceptor">
    Carries the session on the Angular HttpClient channel, which the atomic client never sees.
  </Card>

  <Card title="Change Password" href="/atomic-angular/auth/change-password">
    Current/new/confirm, then signs the user back in — standalone or embedded.
  </Card>

  <Card title="Forgot Password" href="/atomic-angular/auth/forgot-password">
    A one-field reset-email request, safe to embed anywhere.
  </Card>

  <Card title="Signed Out" href="/atomic-angular/auth/signed-out">
    The post-logout confirmation that breaks the external-mode re-authentication loop.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"Every mode a Sinequa application signs a user in with — credentials, SSO, OAuth, SAML, bearer — funnels\nthrough the same handful of pieces: a guard that protects routes, an interceptor that carries the session on\nthe `HttpClient` channel, and four views `AuthPageComponent` switches between."},{heading:`whats-next`,content:`The credentials form, and the entry point of the whole authentication sequence.`},{heading:`whats-next`,content:`How the guard, the interceptor, sign-in and logout fit together end to end.`},{heading:`whats-next`,content:`Protects routes, and redirects to change-password when the session's password has expired.`},{heading:`whats-next`,content:`The signed-in user's data, loaded once and shared through a signal store.`},{heading:`whats-next`,content:`Carries the session on the Angular HttpClient channel, which the atomic client never sees.`},{heading:`whats-next`,content:`Current/new/confirm, then signs the user back in — standalone or embedded.`},{heading:`whats-next`,content:`A one-field reset-email request, safe to embed anywhere.`},{heading:`whats-next`,content:`The post-logout confirmation that breaks the external-mode re-authentication loop.`}],headings:[{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,p:`p`,...e.components},{Card:r,Cards:i}=t;return r||l(`Card`,!0),i||l(`Cards`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`Every mode a Sinequa application signs a user in with — credentials, SSO, OAuth, SAML, bearer — funnels
through the same handful of pieces: a guard that protects routes, an interceptor that carries the session on
the `,(0,n.jsx)(t.code,{children:`HttpClient`}),` channel, and four views `,(0,n.jsx)(t.code,{children:`AuthPageComponent`}),` switches between.`]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`Sign In`,href:`/atomic-angular/auth/sign-in`,children:(0,n.jsx)(t.p,{children:`The credentials form, and the entry point of the whole authentication sequence.`})}),(0,n.jsx)(r,{title:`Authentication flows`,href:`/atomic-angular/auth/authentication-flows`,children:(0,n.jsx)(t.p,{children:`How the guard, the interceptor, sign-in and logout fit together end to end.`})}),(0,n.jsx)(r,{title:`AuthGuard`,href:`/atomic-angular/auth/auth-guard`,children:(0,n.jsx)(t.p,{children:`Protects routes, and redirects to change-password when the session's password has expired.`})}),(0,n.jsx)(r,{title:`Principal store`,href:`/atomic-angular/auth/principal-store`,children:(0,n.jsx)(t.p,{children:`The signed-in user's data, loaded once and shared through a signal store.`})}),(0,n.jsx)(r,{title:`Auth interceptor`,href:`/atomic-angular/auth/auth-interceptor`,children:(0,n.jsx)(t.p,{children:`Carries the session on the Angular HttpClient channel, which the atomic client never sees.`})}),(0,n.jsx)(r,{title:`Change Password`,href:`/atomic-angular/auth/change-password`,children:(0,n.jsx)(t.p,{children:`Current/new/confirm, then signs the user back in — standalone or embedded.`})}),(0,n.jsx)(r,{title:`Forgot Password`,href:`/atomic-angular/auth/forgot-password`,children:(0,n.jsx)(t.p,{children:`A one-field reset-email request, safe to embed anywhere.`})}),(0,n.jsx)(r,{title:`Signed Out`,href:`/atomic-angular/auth/signed-out`,children:(0,n.jsx)(t.p,{children:`The post-logout confirmation that breaks the external-mode re-authentication loop.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};