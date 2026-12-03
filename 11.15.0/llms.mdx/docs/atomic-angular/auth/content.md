# Authentication (/atomic-angular/auth)



Every mode a Sinequa application signs a user in with — credentials, SSO, OAuth, SAML, bearer — funnels
through the same handful of pieces: a guard that protects routes, an interceptor that carries the session on
the `HttpClient` channel, and four views `AuthPageComponent` switches between.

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
