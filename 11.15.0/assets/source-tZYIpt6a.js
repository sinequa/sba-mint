import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Authentication flows`,description:`How AuthGuard, the auth interceptor, SignIn and logout fit together end to end — the Angular-side orchestration on top of @sinequa/atomic's core authentication state machine.`,icon:`Workflow`},i=`

This page describes how \`@sinequa/atomic-angular\` **orchestrates** authentication — how the pieces fit
together and how every flow is handled. It is the Angular-side companion to the core state machine
documented by \`@sinequa/atomic\` (detection, \`login()\` resolution, the OAuth/SAML redirect loop guard, error
envelopes) — this page never repeats that part, only what Angular adds on top of it.

## The pieces [#the-pieces]

<TypeTable
  type="{
  bootstrapApp: { type: &#x22;APP_INITIALIZER&#x22;, description: &#x22;Resolves config, signs in, initializes the app.&#x22; },
  &#x22;signIn()&#x22;: { type: &#x22;function&#x22;, description: &#x22;Acts on globalConfig.authMode to start the right flow.&#x22; },
  AuthGuard: { type: &#x22;CanActivateFn factory&#x22;, description: &#x22;Protects routes; handles unauthenticated + expired-password.&#x22; },
  AuthPageComponent: { type: &#x22;component&#x22;, description: 'Hosts the signin / changepassword / forgotpassword / signedout views.' },
  SignInComponent: { type: &#x22;component&#x22;, description: &#x22;Credentials form or loader (external auth).&#x22; },
  SignedOutComponent: { type: &#x22;component&#x22;, description: &#x22;Post-logout confirmation shown on /logout (no auto re-auth).&#x22; },
  authInterceptorFn: { type: &#x22;HttpInterceptorFn&#x22;, description: &#x22;Retries a 401 once after re-auth, on the HttpClient channel.&#x22; },
  &#x22;auth.recoverFromUnauthorized&#x22;: { type: &#x22;@sinequa/atomic&#x22;, description: &#x22;Same recovery for the requests atomic issues itself, wired by bootstrapApp.&#x22; },
}"
/>

## Required routes [#required-routes]

\`\`\`ts title="app.routes.ts"
import { AuthGuard, AuthPageComponent, ErrorComponent } from "@sinequa/atomic-angular";
import type { Routes } from "@angular/router";

export const routes: Routes = [
  { path: "login", component: AuthPageComponent }, // not SignInComponent directly
  { path: "logout", component: AuthPageComponent },
  { path: "error", component: ErrorComponent },
  // ...protected routes use canActivate: [AuthGuard()]
];
\`\`\`

<Callout title="Route /login and /logout to AuthPageComponent">
  \`AuthPageComponent\` switches between the sign-in, change-password, forgot-password and signed-out views (from
  the route path and the \`mode\` query param) — in particular \`/logout\` renders the signed-out confirmation, not
  the sign-in form. \`SignInComponent\` alone only renders the credentials form and ignores the route.
</Callout>

## Bootstrap sequence [#bootstrap-sequence]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 984.8319999999999 400&#x22; width=&#x22;984.8319999999999&#x22; height=&#x22;400&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
<style>
  
  text { font-family: inherit; }
  svg {
    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */
    --_text:          var(--fg);
    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) 60%, var(--bg)));
    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) 40%, var(--bg)));
    --_text-faint:    color-mix(in srgb, var(--fg) 25%, var(--bg));
    --_line:          var(--line, color-mix(in srgb, var(--fg) 50%, var(--bg)));
    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg)));
    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) 3%, var(--bg)));
    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) 20%, var(--bg)));
    --_group-fill:    var(--bg);
    --_group-hdr:     color-mix(in srgb, var(--fg) 5%, var(--bg));
    --_inner-stroke:  color-mix(in srgb, var(--fg) 12%, var(--bg));
    --_key-badge:     color-mix(in srgb, var(--fg) 10%, var(--bg));
  }
</style>
<defs>
  <marker id=&#x22;seq-arrow&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;8&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto-start-reverse&#x22;>
    <polygon points=&#x22;0 0, 8 2.5, 0 5&#x22; fill=&#x22;var(--_arrow)&#x22; />
  </marker>
  <marker id=&#x22;seq-arrow-open&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;8&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto-start-reverse&#x22;>
    <polyline points=&#x22;0 0, 8 2.5, 0 5&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_arrow)&#x22; stroke-width=&#x22;1&#x22; />
  </marker>
</defs>
<line class=&#x22;lifeline&#x22; data-actor=&#x22;Main&#x22; x1=&#x22;101.06799999999998&#x22; y1=&#x22;70&#x22; x2=&#x22;101.06799999999998&#x22; y2=&#x22;370&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;Boot&#x22; x1=&#x22;269.125&#x22; y1=&#x22;70&#x22; x2=&#x22;269.125&#x22; y2=&#x22;370&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;Init&#x22; x1=&#x22;437.182&#x22; y1=&#x22;70&#x22; x2=&#x22;437.182&#x22; y2=&#x22;370&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;Sign&#x22; x1=&#x22;588.25&#x22; y1=&#x22;70&#x22; x2=&#x22;588.25&#x22; y2=&#x22;370&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;Login&#x22; x1=&#x22;728.25&#x22; y1=&#x22;70&#x22; x2=&#x22;728.25&#x22; y2=&#x22;370&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;App&#x22; x1=&#x22;881.5409999999999&#x22; y1=&#x22;70&#x22; x2=&#x22;881.5409999999999&#x22; y2=&#x22;370&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<g class=&#x22;message&#x22; data-from=&#x22;Main&#x22; data-to=&#x22;Boot&#x22; data-label=&#x22;provideAppInitializer(bootstrapApp)&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;101.06799999999998&#x22; y1=&#x22;90&#x22; x2=&#x22;269.125&#x22; y2=&#x22;90&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;185.0965&#x22; y=&#x22;80&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>provideAppInitializer(bootstrapApp)</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;Boot&#x22; data-to=&#x22;Init&#x22; data-label=&#x22;await initializeAppConfig()&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;269.125&#x22; y1=&#x22;130&#x22; x2=&#x22;437.182&#x22; y2=&#x22;130&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;353.1535&#x22; y=&#x22;120&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>await initializeAppConfig()</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;Init&#x22; data-to=&#x22;Boot&#x22; data-label=&#x22;authMode + backendUrl, or throws to /error&#x22; data-line-style=&#x22;dashed&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;437.182&#x22; y1=&#x22;170&#x22; x2=&#x22;269.125&#x22; y2=&#x22;170&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; stroke-dasharray=&#x22;6 4&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;353.1535&#x22; y=&#x22;160&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>authMode + backendUrl, or throws to /error</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;Boot&#x22; data-to=&#x22;Sign&#x22; data-label=&#x22;signIn()&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;269.125&#x22; y1=&#x22;210&#x22; x2=&#x22;588.25&#x22; y2=&#x22;210&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;428.6875&#x22; y=&#x22;200&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>signIn()</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;Sign&#x22; data-to=&#x22;Login&#x22; data-label=&#x22;login(), per authMode&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;588.25&#x22; y1=&#x22;250&#x22; x2=&#x22;728.25&#x22; y2=&#x22;250&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;658.25&#x22; y=&#x22;240&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>login(), per authMode</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;Login&#x22; data-to=&#x22;Sign&#x22; data-label=&#x22;authenticated?&#x22; data-line-style=&#x22;dashed&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;728.25&#x22; y1=&#x22;290&#x22; x2=&#x22;588.25&#x22; y2=&#x22;290&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; stroke-dasharray=&#x22;6 4&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;658.25&#x22; y=&#x22;280&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>authenticated?</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;Sign&#x22; data-to=&#x22;Boot&#x22; data-label=&#x22;authenticated true or false&#x22; data-line-style=&#x22;dashed&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;588.25&#x22; y1=&#x22;330&#x22; x2=&#x22;269.125&#x22; y2=&#x22;330&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; stroke-dasharray=&#x22;6 4&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;428.6875&#x22; y=&#x22;320&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>authenticated true or false</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;Main&#x22; data-label=&#x22;APP_INITIALIZER&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;30&#x22; y=&#x22;30&#x22; width=&#x22;142.13599999999997&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;101.06799999999998&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>APP_INITIALIZER</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;Boot&#x22; data-label=&#x22;bootstrapApp&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;212.136&#x22; y=&#x22;30&#x22; width=&#x22;113.978&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;269.125&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>bootstrapApp</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;Init&#x22; data-label=&#x22;initializeAppConfig&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;366.11400000000003&#x22; y=&#x22;30&#x22; width=&#x22;142.13599999999997&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;437.182&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>initializeAppConfig</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;Sign&#x22; data-label=&#x22;signIn&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;548.25&#x22; y=&#x22;30&#x22; width=&#x22;80&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;588.25&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>signIn</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;Login&#x22; data-label=&#x22;login&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;688.25&#x22; y=&#x22;30&#x22; width=&#x22;80&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;728.25&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>login</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;App&#x22; data-label=&#x22;ApplicationService&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;808.25&#x22; y=&#x22;30&#x22; width=&#x22;146.582&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;881.5409999999999&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>ApplicationService</text>
</g>
</svg>"
  chart="sequenceDiagram
    participant Main as APP_INITIALIZER
    participant Boot as bootstrapApp
    participant Init as initializeAppConfig
    participant Sign as signIn
    participant Login as login
    participant App as ApplicationService

    Main->>Boot: provideAppInitializer(bootstrapApp)
    Boot->>Init: await initializeAppConfig()
    Init-->>Boot: authMode + backendUrl, or throws to /error
    Boot->>Sign: signIn()
    Sign->>Login: login(), per authMode
    Login-->>Sign: authenticated?
    Sign-->>Boot: authenticated true or false"
/>

When authenticated, \`bootstrapApp\` awaits \`initialize(createRoutes)\` (routing to \`/error\` on failure); when
not, \`signIn()\` has already navigated to \`/login\` (credentials) or reloaded the page (\`sso\`).

## \`signIn()\` per mode [#signin-per-mode]

<TypeTable
  type="{
  credentials: { type: '&#x22;credentials&#x22;', description: 'Navigate to loginPath (show the form) — resolves false.' },
  sso: { type: '&#x22;sso&#x22;', description: &#x22;window.location.reload() so the proxy/browser performs the handshake — resolves false.&#x22; },
  &#x22;oauth · saml&#x22;: { type: '&#x22;oauth&#x22; | &#x22;saml&#x22;', description: &#x22;Delegate to login(), which redirects to the provider.&#x22; },
  bearer: {
    type: '&#x22;bearer&#x22;',
    description:
      &#x22;Delegate to login(). No session is looked for — the token authenticates every request through its Authorization header — but a session cookie is still requested so the browser can load previews and thumbnails on its own.&#x22;,
  },
  unknown: {
    type: '&#x22;unknown&#x22;',
    description:
      &#x22;Delegate to login() (session-first; it probes server-side auto-authentication — e.g. OIDC, recorded as sso on success — then resolves to credentials on failure).&#x22;,
  },
}"
/>

On a recoverable **401** it routes to \`loginPath\`; on a &#x2A;*fatal (non-401)** error it routes to \`/error\` with
the reason and resolves \`false\`, so the app never fires further doomed authenticated calls.

## Token expiry and 401 re-authentication [#token-expiry-and-401-re-authentication]

Sessions use a **sliding refresh** (handled in \`@sinequa/atomic\`): every response carrying a
\`sinequa-jwt-refresh\` header re-stores the token, so an active user never expires mid-use. Expiry only
happens after idle time, or server-side revocation.

When a token has expired, the next API call answers **401**, and the recovery runs on two channels that never
handle the same request — registering both is correct, not duplicated:

<TypeTable
  type="{
  &#x22;auth.recoverFromUnauthorized&#x22;: { type: &#x22;wired by bootstrapApp&#x22;, description: &#x22;Every request @sinequa/atomic issues on its own transport.&#x22; },
  authInterceptorFn: { type: &#x22;HttpInterceptorFn&#x22;, description: &#x22;Every request built with Angular's HttpClient — @sinequa/agent, @sinequa/assistant, your own code.&#x22; },
}"
/>

Each calls \`signIn()\` and replays the original request at most once — an \`AUTH_RETRIED\` context guard
prevents an infinite loop on the interceptor side. Some requests never trigger a recovery at all: audit
events (fire-and-forget telemetry), the sign-in's own probes (their 401 is the answer being asked for), and
anything trailing behind a deliberate \`logout()\` (see below). \`signIn()\` also never redirects when the user
is already on an authentication screen — they are already where they belong.

## Logout [#logout]

The user menu's logout action clears the local token. The challenge response may carry a \`logoutUrl\` — the
provider end-session endpoint for OAuth/SAML:

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 615.4779999999998 601.877&#x22; width=&#x22;615.4779999999998&#x22; height=&#x22;601.877&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
<style>
  
  text { font-family: inherit; }
  svg {
    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */
    --_text:          var(--fg);
    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) 60%, var(--bg)));
    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) 40%, var(--bg)));
    --_text-faint:    color-mix(in srgb, var(--fg) 25%, var(--bg));
    --_line:          var(--line, color-mix(in srgb, var(--fg) 50%, var(--bg)));
    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg)));
    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) 3%, var(--bg)));
    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) 20%, var(--bg)));
    --_group-fill:    var(--bg);
    --_group-hdr:     color-mix(in srgb, var(--fg) 5%, var(--bg));
    --_inner-stroke:  color-mix(in srgb, var(--fg) 12%, var(--bg));
    --_key-badge:     color-mix(in srgb, var(--fg) 10%, var(--bg));
  }
</style>
<defs>
  <marker id=&#x22;arrowhead&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;7&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto&#x22;>
    <polygon points=&#x22;0 0, 8 2.5, 0 5&#x22; fill=&#x22;var(--_arrow)&#x22; stroke=&#x22;var(--_arrow)&#x22; stroke-width=&#x22;0.75&#x22; stroke-linejoin=&#x22;round&#x22; />
  </marker>
  <marker id=&#x22;arrowhead-start&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;1&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto-start-reverse&#x22;>
    <polygon points=&#x22;8 0, 0 2.5, 8 5&#x22; fill=&#x22;var(--_arrow)&#x22; stroke=&#x22;var(--_arrow)&#x22; stroke-width=&#x22;0.75&#x22; stroke-linejoin=&#x22;round&#x22; />
  </marker>
</defs>
<polyline class=&#x22;edge&#x22; data-from=&#x22;LO&#x22; data-to=&#x22;Q&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;276.24649999999997,44.900000000000006 276.24649999999997,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Q&#x22; data-to=&#x22;Prov&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes, oauth/saml&#x22; points=&#x22;247.1003333333333,238.63083333333338 247.1003333333333,303.77700000000004 153.09249999999997,303.77700000000004 153.09249999999997,384.077&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Q&#x22; data-to=&#x22;Nav&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;305.3926666666666,238.63083333333336 305.3926666666666,303.77700000000004 399.40049999999997,303.77700000000004 399.40049999999997,384.077&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Nav&#x22; data-to=&#x22;SO&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;399.40049999999997,420.977 399.40049999999997,468.977&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;SO&#x22; data-to=&#x22;Btn&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;399.40049999999997,505.87699999999995 399.40049999999997,553.877&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Q&#x22; data-to=&#x22;Prov&#x22; data-label=&#x22;yes, oauth/saml&#x22;>
  <rect x=&#x22;107.59249999999997&#x22; y=&#x22;310.77700000000004&#x22; width=&#x22;90.11800000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;152.65149999999997&#x22; y=&#x22;325.927&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes, oauth/saml</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Q&#x22; data-to=&#x22;Nav&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;384.40049999999997&#x22; y=&#x22;310.77700000000004&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;399.16549999999995&#x22; y=&#x22;325.927&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;LO&#x22; data-label=&#x22;handleLogout calls logout()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;176.72549999999995&#x22; y=&#x22;8&#x22; width=&#x22;199.042&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;276.24649999999997&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>handleLogout calls logout()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Q&#x22; data-label=&#x22;logoutUrl present?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;276.24649999999997,92.9 363.68499999999995,180.3385 276.24649999999997,267.77700000000004 188.80799999999996,180.3385&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;276.24649999999997&#x22; y=&#x22;180.3385&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>logoutUrl present?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Prov&#x22; data-label=&#x22;location.href = logoutUrl -&gt; IdP end-session&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;384.077&#x22; width=&#x22;290.18499999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;153.09249999999997&#x22; y=&#x22;402.527&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>location.href = logoutUrl -&gt; IdP end-session</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Nav&#x22; data-label=&#x22;navigate to /logout&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;326.18499999999995&#x22; y=&#x22;384.077&#x22; width=&#x22;146.43099999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;399.40049999999997&#x22; y=&#x22;402.527&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>navigate to /logout</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;SO&#x22; data-label=&#x22;AuthPageComponent: routeConfig.path = logout -&gt; signedout view&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;191.32300000000004&#x22; y=&#x22;468.977&#x22; width=&#x22;416.1549999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;399.40049999999997&#x22; y=&#x22;487.42699999999996&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>AuthPageComponent: routeConfig.path = logout -&gt; signedout view</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Btn&#x22; data-label=&#x22;Sign in -&gt; loginPath -&gt; normal handshake&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;261.34749999999997&#x22; y=&#x22;553.877&#x22; width=&#x22;276.106&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;399.40049999999997&#x22; y=&#x22;572.327&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Sign in -&gt; loginPath -&gt; normal handshake</text>
</g>
</svg>"
  chart="flowchart TD
    LO[&#x22;handleLogout calls logout()&#x22;] --> Q{&#x22;logoutUrl present?&#x22;}
    Q -->|&#x22;yes, oauth/saml&#x22;| Prov[&#x22;location.href = logoutUrl -> IdP end-session&#x22;]
    Q -->|no| Nav[&#x22;navigate to /logout&#x22;]
    Nav --> SO[&#x22;AuthPageComponent: routeConfig.path = logout -> signedout view&#x22;]
    SO --> Btn[&#x22;Sign in -> loginPath -> normal handshake&#x22;]"
/>

\`/logout\` renders the **signed-out** view, not the sign-in form — this matters for the external modes, where
\`SignInComponent\` auto-initiates its handshake on mount: rendering it on \`/logout\` would immediately
re-authenticate the user, a spinner that loops back in. See [Signed Out](/atomic-angular/auth/signed-out).

### Requests that trail behind the logout [#requests-that-trail-behind-the-logout]

A view being torn down as the router leaves the page, a save already in flight, a telemetry event — all of
them can reach the server moments later, on a cookie that has just been deleted, and answer 401. Nothing
recovers from those: \`@sinequa/atomic\` (2.3.2+) closes the recovery from a deliberate \`logout()\` until the
next successful authentication, and \`signIn()\` refuses to redirect away from an authentication screen. Without
either, the audit event's 401 re-probed the session, found it gone, and replaced the "signed out" confirmation
with \`/login?returnUrl=/logout\` — signing back in then returned the user to the logout page.

## Customizing the views [#customizing-the-views]

\`AuthPageComponent\` shows one of four views. Replace any of them by projecting your own element with the matching
attribute: \`auth-sign-in\`, \`auth-change-password\`, \`auth-forgot-password\` or \`auth-signed-out\`. The element
replaces the **whole** view — logo, card and content — so it brings its own surface. Build it from the form
components (\`<sign-in-form>\`, \`<signed-out-content>\`…), which carry the behaviour and have their own slots. A view
without a projected element keeps its default.

<CodeSample id="auth-page-custom-logout" title="A fully custom /logout">
  <Lang value="angular">
    \`\`\`ts title="logout-page.component.ts"
    import { Component } from "@angular/core";
    import { AuthPageComponent, SignedOutContentComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "logout-page",
      imports: [AuthPageComponent, SignedOutContentComponent],
      template: \`
        <auth-page>
          <section auth-signed-out class="card">
            <img src="logo.svg" alt="Acme" />

            <signed-out-content>
              <div signed-out-message>
                <h2>See you soon!</h2>
                <p>Your session on Acme Search has ended.</p>
              </div>
            </signed-out-content>
          </section>
        </auth-page>
      \`,
    })
    export class LogoutPageComponent {}
    \`\`\`
  </Lang>
</CodeSample>

Route it with \`{ path: "logout", component: LogoutPageComponent }\`: \`AuthPageComponent\` picks the signed-out view from the
route path, so the path must stay \`logout\`.

### A complete example: customizing an application's \`/login\` and \`/logout\` [#a-complete-example-customizing-an-applications-login-and-logout]

A typical application routes \`login\`, \`logout\` and \`auth/:mode\` straight to \`AuthPageComponent\` (Mint does exactly
this in its \`routes.ts\`). To customize it, keep the paths and swap the component of the routes you want to
change — the others keep the default screens:

\`\`\`ts title="routes.ts"
import { AuthGuard, AuthPageComponent, ErrorComponent } from "@sinequa/atomic-angular";
import type { Routes } from "@angular/router";
import { LoginPageComponent } from "./auth/login-page.component";
import { LogoutPageComponent } from "./auth/logout-page.component";

export const routes: Routes = [
  { path: "login", component: LoginPageComponent }, // was AuthPageComponent
  { path: "logout", component: LogoutPageComponent }, // was AuthPageComponent
  { path: "auth/:mode", component: AuthPageComponent }, // unchanged
  { path: "error", component: ErrorComponent },
  // ...protected routes use canActivate: [AuthGuard()]
];
\`\`\`

The custom \`/login\` below replaces the sign-in **and** the forgot-password views. The change-password view (reached
through \`page.passwordExpired($event)\` when the server reports an expired password) is not projected, so it keeps
its default. \`(forgotPassword)\` opens the custom forgot-password view, and Cancel / Send come back:

<CodeSample id="auth-page-custom-login" title="A custom /login with its own forgot-password">
  <Lang value="angular">
    \`\`\`ts title="login-page.component.ts"
    import { Component } from "@angular/core";
    import { AuthPageComponent, ForgotPasswordFormComponent, SignInFormComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "login-page",
      imports: [AuthPageComponent, SignInFormComponent, ForgotPasswordFormComponent],
      template: \`
        <auth-page #page>
          <section auth-sign-in class="card">
            <img src="logo.svg" alt="Acme" />

            <sign-in-form (forgotPassword)="page.show('forgotpassword')" (changePassword)="page.passwordExpired($event)">
              <p sign-in-message>Sign in with your Acme account.</p>
              <p>By signing in you accept the <a href="/terms">terms</a>.</p>
            </sign-in-form>
          </section>

          <section auth-forgot-password class="card">
            <img src="logo.svg" alt="Acme" />

            <forgot-password-form (cancel)="page.show('signin')" (success)="page.show('signin')">
              <div forgot-password-message>
                <h2>Lost your password?</h2>
                <p>Enter your Acme username, we will email you a link.</p>
              </div>
            </forgot-password-form>
          </section>
        </auth-page>
      \`,
    })
    export class LoginPageComponent {}
    \`\`\`
  </Lang>
</CodeSample>

<Callout title="A custom sign-in view works in every auth mode">
  \`AuthPageComponent\` always renders the sign-in view through \`<sign-in>\`, which keeps driving the SSO / OAuth / SAML /
  bearer handshake and its loader. Your \`auth-sign-in\` element only replaces the credentials form (logo, card and form):
  it is shown where that form would be — in \`credentials\` mode, or in an external mode that found no provider. It must
  contain a \`<sign-in-form>\`: that is how the page knows a custom view was provided. Never project \`<sign-in>\` itself
  into a slot — Angular creates projected content even when its view is hidden, so it would start the handshake on
  \`/logout\` too.
</Callout>

\`<sign-in>\` listens to the \`success\` of your \`<sign-in-form>\`, so the "password expires soon" notice still shows after a
successful sign-in, with its "change password" action pre-filled with the username.

\`AuthPageComponent\` also reads the route it is rendered under, so a custom component for \`/logout\` must stay on the
\`logout\` path.

To drive the page from the projected content, take a template reference — \`<auth-page #page>\` — then call
\`page.show('forgotpassword')\` to switch view, or \`page.passwordExpired($event)\` from \`(changePassword)\` of
\`<sign-in-form>\` to show the change-password view with the expired-password alert.

<Callout type="warn" title="Never project <sign-in> into a slot">
  Angular creates projected content even when its view is not shown. \`SignInComponent\` starts the external
  handshake as soon as it is created, so projecting it would re-authenticate the user on \`/logout\` — the loop this
  page exists to avoid. Project \`<sign-in-form>\`, which has no side effect.
</Callout>

## What's next [#whats-next]

<Cards>
  <Card title="Sign In" href="/atomic-angular/auth/sign-in">
    The credentials form and the entry point of the whole sequence above.
  </Card>

  <Card title="AuthGuard" href="/atomic-angular/auth/auth-guard">
    The route guard that starts this sequence for a protected route.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"This page describes how `@sinequa/atomic-angular` **orchestrates** authentication — how the pieces fit\ntogether and how every flow is handled. It is the Angular-side companion to the core state machine\ndocumented by `@sinequa/atomic` (detection, `login()` resolution, the OAuth/SAML redirect loop guard, error\nenvelopes) — this page never repeats that part, only what Angular adds on top of it."},{heading:`the-pieces`,content:`<TypeTable
  type="{
  bootstrapApp: { type: &#x22;APP_INITIALIZER&#x22;, description: &#x22;Resolves config, signs in, initializes the app.&#x22; },
  &#x22;signIn()&#x22;: { type: &#x22;function&#x22;, description: &#x22;Acts on globalConfig.authMode to start the right flow.&#x22; },
  AuthGuard: { type: &#x22;CanActivateFn factory&#x22;, description: &#x22;Protects routes; handles unauthenticated + expired-password.&#x22; },
  AuthPageComponent: { type: &#x22;component&#x22;, description: 'Hosts the signin / changepassword / forgotpassword / signedout views.' },
  SignInComponent: { type: &#x22;component&#x22;, description: &#x22;Credentials form or loader (external auth).&#x22; },
  SignedOutComponent: { type: &#x22;component&#x22;, description: &#x22;Post-logout confirmation shown on /logout (no auto re-auth).&#x22; },
  authInterceptorFn: { type: &#x22;HttpInterceptorFn&#x22;, description: &#x22;Retries a 401 once after re-auth, on the HttpClient channel.&#x22; },
  &#x22;auth.recoverFromUnauthorized&#x22;: { type: &#x22;@sinequa/atomic&#x22;, description: &#x22;Same recovery for the requests atomic issues itself, wired by bootstrapApp.&#x22; },
}"
/>`},{heading:`required-routes`,content:"`AuthPageComponent` switches between the sign-in, change-password, forgot-password and signed-out views (from\nthe route path and the `mode` query param) — in particular `/logout` renders the signed-out confirmation, not\nthe sign-in form. `SignInComponent` alone only renders the credentials form and ignores the route."},{heading:`bootstrap-sequence`,content:"When authenticated, `bootstrapApp` awaits `initialize(createRoutes)` (routing to `/error` on failure); when\nnot, `signIn()` has already navigated to `/login` (credentials) or reloaded the page (`sso`)."},{heading:`signin-per-mode`,content:`<TypeTable
  type="{
  credentials: { type: '&#x22;credentials&#x22;', description: 'Navigate to loginPath (show the form) — resolves false.' },
  sso: { type: '&#x22;sso&#x22;', description: &#x22;window.location.reload() so the proxy/browser performs the handshake — resolves false.&#x22; },
  &#x22;oauth · saml&#x22;: { type: '&#x22;oauth&#x22; | &#x22;saml&#x22;', description: &#x22;Delegate to login(), which redirects to the provider.&#x22; },
  bearer: {
    type: '&#x22;bearer&#x22;',
    description:
      &#x22;Delegate to login(). No session is looked for — the token authenticates every request through its Authorization header — but a session cookie is still requested so the browser can load previews and thumbnails on its own.&#x22;,
  },
  unknown: {
    type: '&#x22;unknown&#x22;',
    description:
      &#x22;Delegate to login() (session-first; it probes server-side auto-authentication — e.g. OIDC, recorded as sso on success — then resolves to credentials on failure).&#x22;,
  },
}"
/>`},{heading:`signin-per-mode`,content:"On a recoverable **401** it routes to `loginPath`; on a &#x2A;*fatal (non-401)** error it routes to `/error` with\nthe reason and resolves `false`, so the app never fires further doomed authenticated calls."},{heading:`token-expiry-and-401-re-authentication`,content:"Sessions use a **sliding refresh** (handled in `@sinequa/atomic`): every response carrying a\n`sinequa-jwt-refresh` header re-stores the token, so an active user never expires mid-use. Expiry only\nhappens after idle time, or server-side revocation."},{heading:`token-expiry-and-401-re-authentication`,content:`When a token has expired, the next API call answers **401**, and the recovery runs on two channels that never
handle the same request — registering both is correct, not duplicated:`},{heading:`token-expiry-and-401-re-authentication`,content:`<TypeTable
  type="{
  &#x22;auth.recoverFromUnauthorized&#x22;: { type: &#x22;wired by bootstrapApp&#x22;, description: &#x22;Every request @sinequa/atomic issues on its own transport.&#x22; },
  authInterceptorFn: { type: &#x22;HttpInterceptorFn&#x22;, description: &#x22;Every request built with Angular's HttpClient — @sinequa/agent, @sinequa/assistant, your own code.&#x22; },
}"
/>`},{heading:`token-expiry-and-401-re-authentication`,content:"Each calls `signIn()` and replays the original request at most once — an `AUTH_RETRIED` context guard\nprevents an infinite loop on the interceptor side. Some requests never trigger a recovery at all: audit\nevents (fire-and-forget telemetry), the sign-in's own probes (their 401 is the answer being asked for), and\nanything trailing behind a deliberate `logout()` (see below). `signIn()` also never redirects when the user\nis already on an authentication screen — they are already where they belong."},{heading:`logout`,content:"The user menu's logout action clears the local token. The challenge response may carry a `logoutUrl` — the\nprovider end-session endpoint for OAuth/SAML:"},{heading:`logout`,content:"`/logout` renders the **signed-out** view, not the sign-in form — this matters for the external modes, where\n`SignInComponent` auto-initiates its handshake on mount: rendering it on `/logout` would immediately\nre-authenticate the user, a spinner that loops back in. See Signed Out."},{heading:`requests-that-trail-behind-the-logout`,content:'A view being torn down as the router leaves the page, a save already in flight, a telemetry event — all of\nthem can reach the server moments later, on a cookie that has just been deleted, and answer 401. Nothing\nrecovers from those: `@sinequa/atomic` (2.3.2+) closes the recovery from a deliberate `logout()` until the\nnext successful authentication, and `signIn()` refuses to redirect away from an authentication screen. Without\neither, the audit event\'s 401 re-probed the session, found it gone, and replaced the "signed out" confirmation\nwith `/login?returnUrl=/logout` — signing back in then returned the user to the logout page.'},{heading:`customizing-the-views`,content:"`AuthPageComponent` shows one of four views. Replace any of them by projecting your own element with the matching\nattribute: `auth-sign-in`, `auth-change-password`, `auth-forgot-password` or `auth-signed-out`. The element\nreplaces the **whole** view — logo, card and content — so it brings its own surface. Build it from the form\ncomponents (`<sign-in-form>`, `<signed-out-content>`…), which carry the behaviour and have their own slots. A view\nwithout a projected element keeps its default."},{heading:`customizing-the-views`,content:'Route it with `{ path: "logout", component: LogoutPageComponent }`: `AuthPageComponent` picks the signed-out view from the\nroute path, so the path must stay `logout`.'},{heading:`a-complete-example-customizing-an-applications-login-and-logout`,content:"A typical application routes `login`, `logout` and `auth/:mode` straight to `AuthPageComponent` (Mint does exactly\nthis in its `routes.ts`). To customize it, keep the paths and swap the component of the routes you want to\nchange — the others keep the default screens:"},{heading:`a-complete-example-customizing-an-applications-login-and-logout`,content:"The custom `/login` below replaces the sign-in **and** the forgot-password views. The change-password view (reached\nthrough `page.passwordExpired($event)` when the server reports an expired password) is not projected, so it keeps\nits default. `(forgotPassword)` opens the custom forgot-password view, and Cancel / Send come back:"},{heading:`a-complete-example-customizing-an-applications-login-and-logout`,content:"`AuthPageComponent` always renders the sign-in view through `<sign-in>`, which keeps driving the SSO / OAuth / SAML /\nbearer handshake and its loader. Your `auth-sign-in` element only replaces the credentials form (logo, card and form):\nit is shown where that form would be — in `credentials` mode, or in an external mode that found no provider. It must\ncontain a `<sign-in-form>`: that is how the page knows a custom view was provided. Never project `<sign-in>` itself\ninto a slot — Angular creates projected content even when its view is hidden, so it would start the handshake on\n`/logout` too."},{heading:`a-complete-example-customizing-an-applications-login-and-logout`,content:'`<sign-in>` listens to the `success` of your `<sign-in-form>`, so the "password expires soon" notice still shows after a\nsuccessful sign-in, with its "change password" action pre-filled with the username.'},{heading:`a-complete-example-customizing-an-applications-login-and-logout`,content:"`AuthPageComponent` also reads the route it is rendered under, so a custom component for `/logout` must stay on the\n`logout` path."},{heading:`a-complete-example-customizing-an-applications-login-and-logout`,content:"To drive the page from the projected content, take a template reference — `<auth-page #page>` — then call\n`page.show('forgotpassword')` to switch view, or `page.passwordExpired($event)` from `(changePassword)` of\n`<sign-in-form>` to show the change-password view with the expired-password alert."},{heading:`a-complete-example-customizing-an-applications-login-and-logout`,content:"Angular creates projected content even when its view is not shown. `SignInComponent` starts the external\nhandshake as soon as it is created, so projecting it would re-authenticate the user on `/logout` — the loop this\npage exists to avoid. Project `<sign-in-form>`, which has no side effect."},{heading:`whats-next`,content:`The credentials form and the entry point of the whole sequence above.`},{heading:`whats-next`,content:`The route guard that starts this sequence for a protected route.`}],headings:[{id:`the-pieces`,content:`The pieces`},{id:`required-routes`,content:`Required routes`},{id:`bootstrap-sequence`,content:`Bootstrap sequence`},{id:`signin-per-mode`,content:"`signIn()` per mode"},{id:`token-expiry-and-401-re-authentication`,content:`Token expiry and 401 re-authentication`},{id:`logout`,content:`Logout`},{id:`requests-that-trail-behind-the-logout`,content:`Requests that trail behind the logout`},{id:`customizing-the-views`,content:`Customizing the views`},{id:`a-complete-example-customizing-an-applications-login-and-logout`,content:"A complete example: customizing an application's `/login` and `/logout`"},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#the-pieces`,title:(0,n.jsx)(n.Fragment,{children:`The pieces`})},{depth:2,url:`#required-routes`,title:(0,n.jsx)(n.Fragment,{children:`Required routes`})},{depth:2,url:`#bootstrap-sequence`,title:(0,n.jsx)(n.Fragment,{children:`Bootstrap sequence`})},{depth:2,url:`#signin-per-mode`,title:(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(`code`,{children:`signIn()`}),` per mode`]})},{depth:2,url:`#token-expiry-and-401-re-authentication`,title:(0,n.jsx)(n.Fragment,{children:`Token expiry and 401 re-authentication`})},{depth:2,url:`#logout`,title:(0,n.jsx)(n.Fragment,{children:`Logout`})},{depth:3,url:`#requests-that-trail-behind-the-logout`,title:(0,n.jsx)(n.Fragment,{children:`Requests that trail behind the logout`})},{depth:2,url:`#customizing-the-views`,title:(0,n.jsx)(n.Fragment,{children:`Customizing the views`})},{depth:3,url:`#a-complete-example-customizing-an-applications-login-and-logout`,title:(0,n.jsxs)(n.Fragment,{children:[`A complete example: customizing an application's `,(0,n.jsx)(`code`,{children:`/login`}),` and `,(0,n.jsx)(`code`,{children:`/logout`})]})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Callout:r,Card:i,Cards:a,CodeSample:o,Lang:s,Mermaid:c,TypeTable:u}=t;return r||l(`Callout`,!0),i||l(`Card`,!0),a||l(`Cards`,!0),o||l(`CodeSample`,!0),s||l(`Lang`,!0),c||l(`Mermaid`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`This page describes how `,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular`}),` `,(0,n.jsx)(t.strong,{children:`orchestrates`}),` authentication — how the pieces fit
together and how every flow is handled. It is the Angular-side companion to the core state machine
documented by `,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),` (detection, `,(0,n.jsx)(t.code,{children:`login()`}),` resolution, the OAuth/SAML redirect loop guard, error
envelopes) — this page never repeats that part, only what Angular adds on top of it.`]}),`
`,(0,n.jsx)(t.h2,{id:`the-pieces`,children:`The pieces`}),`
`,(0,n.jsx)(u,{type:{bootstrapApp:{type:`APP_INITIALIZER`,description:`Resolves config, signs in, initializes the app.`},"signIn()":{type:`function`,description:`Acts on globalConfig.authMode to start the right flow.`},AuthGuard:{type:`CanActivateFn factory`,description:`Protects routes; handles unauthenticated + expired-password.`},AuthPageComponent:{type:`component`,description:`Hosts the signin / changepassword / forgotpassword / signedout views.`},SignInComponent:{type:`component`,description:`Credentials form or loader (external auth).`},SignedOutComponent:{type:`component`,description:`Post-logout confirmation shown on /logout (no auto re-auth).`},authInterceptorFn:{type:`HttpInterceptorFn`,description:`Retries a 401 once after re-auth, on the HttpClient channel.`},"auth.recoverFromUnauthorized":{type:`@sinequa/atomic`,description:`Same recovery for the requests atomic issues itself, wired by bootstrapApp.`}}}),`
`,(0,n.jsx)(t.h2,{id:`required-routes`,children:`Required routes`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`app.routes.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AuthGuard, AuthPageComponent, ErrorComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Routes } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/router"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` routes`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Routes`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { path: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"login"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, component: AuthPageComponent }, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// not SignInComponent directly`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { path: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"logout"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, component: AuthPageComponent },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { path: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"error"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, component: ErrorComponent },`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // ...protected routes use canActivate: [AuthGuard()]`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`];`})})]})})}),`
`,(0,n.jsx)(r,{title:`Route /login and /logout to AuthPageComponent`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`AuthPageComponent`}),` switches between the sign-in, change-password, forgot-password and signed-out views (from
the route path and the `,(0,n.jsx)(t.code,{children:`mode`}),` query param) — in particular `,(0,n.jsx)(t.code,{children:`/logout`}),` renders the signed-out confirmation, not
the sign-in form. `,(0,n.jsx)(t.code,{children:`SignInComponent`}),` alone only renders the credentials form and ignores the route.`]})}),`
`,(0,n.jsx)(t.h2,{id:`bootstrap-sequence`,children:`Bootstrap sequence`}),`
`,(0,n.jsx)(c,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 984.8319999999999 400" width="984.8319999999999" height="400" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
<style>
  
  text { font-family: inherit; }
  svg {
    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */
    --_text:          var(--fg);
    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) 60%, var(--bg)));
    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) 40%, var(--bg)));
    --_text-faint:    color-mix(in srgb, var(--fg) 25%, var(--bg));
    --_line:          var(--line, color-mix(in srgb, var(--fg) 50%, var(--bg)));
    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg)));
    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) 3%, var(--bg)));
    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) 20%, var(--bg)));
    --_group-fill:    var(--bg);
    --_group-hdr:     color-mix(in srgb, var(--fg) 5%, var(--bg));
    --_inner-stroke:  color-mix(in srgb, var(--fg) 12%, var(--bg));
    --_key-badge:     color-mix(in srgb, var(--fg) 10%, var(--bg));
  }
</style>
<defs>
  <marker id="seq-arrow" markerWidth="8" markerHeight="5" refX="8" refY="2.5" orient="auto-start-reverse">
    <polygon points="0 0, 8 2.5, 0 5" fill="var(--_arrow)" />
  </marker>
  <marker id="seq-arrow-open" markerWidth="8" markerHeight="5" refX="8" refY="2.5" orient="auto-start-reverse">
    <polyline points="0 0, 8 2.5, 0 5" fill="none" stroke="var(--_arrow)" stroke-width="1" />
  </marker>
</defs>
<line class="lifeline" data-actor="Main" x1="101.06799999999998" y1="70" x2="101.06799999999998" y2="370" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="Boot" x1="269.125" y1="70" x2="269.125" y2="370" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="Init" x1="437.182" y1="70" x2="437.182" y2="370" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="Sign" x1="588.25" y1="70" x2="588.25" y2="370" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="Login" x1="728.25" y1="70" x2="728.25" y2="370" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="App" x1="881.5409999999999" y1="70" x2="881.5409999999999" y2="370" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<g class="message" data-from="Main" data-to="Boot" data-label="provideAppInitializer(bootstrapApp)" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="101.06799999999998" y1="90" x2="269.125" y2="90" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="185.0965" y="80" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">provideAppInitializer(bootstrapApp)</text>
</g>
<g class="message" data-from="Boot" data-to="Init" data-label="await initializeAppConfig()" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="269.125" y1="130" x2="437.182" y2="130" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="353.1535" y="120" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">await initializeAppConfig()</text>
</g>
<g class="message" data-from="Init" data-to="Boot" data-label="authMode + backendUrl, or throws to /error" data-line-style="dashed" data-arrow-head="filled" data-self="false">
  <line x1="437.182" y1="170" x2="269.125" y2="170" stroke="var(--_line)" stroke-width="1" stroke-dasharray="6 4" marker-end="url(#seq-arrow)" />
  <text x="353.1535" y="160" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">authMode + backendUrl, or throws to /error</text>
</g>
<g class="message" data-from="Boot" data-to="Sign" data-label="signIn()" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="269.125" y1="210" x2="588.25" y2="210" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="428.6875" y="200" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">signIn()</text>
</g>
<g class="message" data-from="Sign" data-to="Login" data-label="login(), per authMode" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="588.25" y1="250" x2="728.25" y2="250" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="658.25" y="240" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">login(), per authMode</text>
</g>
<g class="message" data-from="Login" data-to="Sign" data-label="authenticated?" data-line-style="dashed" data-arrow-head="filled" data-self="false">
  <line x1="728.25" y1="290" x2="588.25" y2="290" stroke="var(--_line)" stroke-width="1" stroke-dasharray="6 4" marker-end="url(#seq-arrow)" />
  <text x="658.25" y="280" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">authenticated?</text>
</g>
<g class="message" data-from="Sign" data-to="Boot" data-label="authenticated true or false" data-line-style="dashed" data-arrow-head="filled" data-self="false">
  <line x1="588.25" y1="330" x2="269.125" y2="330" stroke="var(--_line)" stroke-width="1" stroke-dasharray="6 4" marker-end="url(#seq-arrow)" />
  <text x="428.6875" y="320" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">authenticated true or false</text>
</g>
<g class="actor" data-id="Main" data-label="APP_INITIALIZER" data-type="participant">
  <rect x="30" y="30" width="142.13599999999997" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="101.06799999999998" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">APP_INITIALIZER</text>
</g>
<g class="actor" data-id="Boot" data-label="bootstrapApp" data-type="participant">
  <rect x="212.136" y="30" width="113.978" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="269.125" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">bootstrapApp</text>
</g>
<g class="actor" data-id="Init" data-label="initializeAppConfig" data-type="participant">
  <rect x="366.11400000000003" y="30" width="142.13599999999997" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="437.182" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">initializeAppConfig</text>
</g>
<g class="actor" data-id="Sign" data-label="signIn" data-type="participant">
  <rect x="548.25" y="30" width="80" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="588.25" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">signIn</text>
</g>
<g class="actor" data-id="Login" data-label="login" data-type="participant">
  <rect x="688.25" y="30" width="80" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="728.25" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">login</text>
</g>
<g class="actor" data-id="App" data-label="ApplicationService" data-type="participant">
  <rect x="808.25" y="30" width="146.582" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="881.5409999999999" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">ApplicationService</text>
</g>
</svg>`,chart:`sequenceDiagram
    participant Main as APP_INITIALIZER
    participant Boot as bootstrapApp
    participant Init as initializeAppConfig
    participant Sign as signIn
    participant Login as login
    participant App as ApplicationService

    Main->>Boot: provideAppInitializer(bootstrapApp)
    Boot->>Init: await initializeAppConfig()
    Init-->>Boot: authMode + backendUrl, or throws to /error
    Boot->>Sign: signIn()
    Sign->>Login: login(), per authMode
    Login-->>Sign: authenticated?
    Sign-->>Boot: authenticated true or false`}),`
`,(0,n.jsxs)(t.p,{children:[`When authenticated, `,(0,n.jsx)(t.code,{children:`bootstrapApp`}),` awaits `,(0,n.jsx)(t.code,{children:`initialize(createRoutes)`}),` (routing to `,(0,n.jsx)(t.code,{children:`/error`}),` on failure); when
not, `,(0,n.jsx)(t.code,{children:`signIn()`}),` has already navigated to `,(0,n.jsx)(t.code,{children:`/login`}),` (credentials) or reloaded the page (`,(0,n.jsx)(t.code,{children:`sso`}),`).`]}),`
`,(0,n.jsxs)(t.h2,{id:`signin-per-mode`,children:[(0,n.jsx)(t.code,{children:`signIn()`}),` per mode`]}),`
`,(0,n.jsx)(u,{type:{credentials:{type:`"credentials"`,description:`Navigate to loginPath (show the form) — resolves false.`},sso:{type:`"sso"`,description:`window.location.reload() so the proxy/browser performs the handshake — resolves false.`},"oauth · saml":{type:`"oauth" | "saml"`,description:`Delegate to login(), which redirects to the provider.`},bearer:{type:`"bearer"`,description:`Delegate to login(). No session is looked for — the token authenticates every request through its Authorization header — but a session cookie is still requested so the browser can load previews and thumbnails on its own.`},unknown:{type:`"unknown"`,description:`Delegate to login() (session-first; it probes server-side auto-authentication — e.g. OIDC, recorded as sso on success — then resolves to credentials on failure).`}}}),`
`,(0,n.jsxs)(t.p,{children:[`On a recoverable `,(0,n.jsx)(t.strong,{children:`401`}),` it routes to `,(0,n.jsx)(t.code,{children:`loginPath`}),`; on a `,(0,n.jsx)(t.strong,{children:`fatal (non-401)`}),` error it routes to `,(0,n.jsx)(t.code,{children:`/error`}),` with
the reason and resolves `,(0,n.jsx)(t.code,{children:`false`}),`, so the app never fires further doomed authenticated calls.`]}),`
`,(0,n.jsx)(t.h2,{id:`token-expiry-and-401-re-authentication`,children:`Token expiry and 401 re-authentication`}),`
`,(0,n.jsxs)(t.p,{children:[`Sessions use a `,(0,n.jsx)(t.strong,{children:`sliding refresh`}),` (handled in `,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),`): every response carrying a
`,(0,n.jsx)(t.code,{children:`sinequa-jwt-refresh`}),` header re-stores the token, so an active user never expires mid-use. Expiry only
happens after idle time, or server-side revocation.`]}),`
`,(0,n.jsxs)(t.p,{children:[`When a token has expired, the next API call answers `,(0,n.jsx)(t.strong,{children:`401`}),`, and the recovery runs on two channels that never
handle the same request — registering both is correct, not duplicated:`]}),`
`,(0,n.jsx)(u,{type:{"auth.recoverFromUnauthorized":{type:`wired by bootstrapApp`,description:`Every request @sinequa/atomic issues on its own transport.`},authInterceptorFn:{type:`HttpInterceptorFn`,description:`Every request built with Angular's HttpClient — @sinequa/agent, @sinequa/assistant, your own code.`}}}),`
`,(0,n.jsxs)(t.p,{children:[`Each calls `,(0,n.jsx)(t.code,{children:`signIn()`}),` and replays the original request at most once — an `,(0,n.jsx)(t.code,{children:`AUTH_RETRIED`}),` context guard
prevents an infinite loop on the interceptor side. Some requests never trigger a recovery at all: audit
events (fire-and-forget telemetry), the sign-in's own probes (their 401 is the answer being asked for), and
anything trailing behind a deliberate `,(0,n.jsx)(t.code,{children:`logout()`}),` (see below). `,(0,n.jsx)(t.code,{children:`signIn()`}),` also never redirects when the user
is already on an authentication screen — they are already where they belong.`]}),`
`,(0,n.jsx)(t.h2,{id:`logout`,children:`Logout`}),`
`,(0,n.jsxs)(t.p,{children:[`The user menu's logout action clears the local token. The challenge response may carry a `,(0,n.jsx)(t.code,{children:`logoutUrl`}),` — the
provider end-session endpoint for OAuth/SAML:`]}),`
`,(0,n.jsx)(c,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 615.4779999999998 601.877" width="615.4779999999998" height="601.877" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
<style>
  
  text { font-family: inherit; }
  svg {
    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */
    --_text:          var(--fg);
    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) 60%, var(--bg)));
    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) 40%, var(--bg)));
    --_text-faint:    color-mix(in srgb, var(--fg) 25%, var(--bg));
    --_line:          var(--line, color-mix(in srgb, var(--fg) 50%, var(--bg)));
    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg)));
    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) 3%, var(--bg)));
    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) 20%, var(--bg)));
    --_group-fill:    var(--bg);
    --_group-hdr:     color-mix(in srgb, var(--fg) 5%, var(--bg));
    --_inner-stroke:  color-mix(in srgb, var(--fg) 12%, var(--bg));
    --_key-badge:     color-mix(in srgb, var(--fg) 10%, var(--bg));
  }
</style>
<defs>
  <marker id="arrowhead" markerWidth="8" markerHeight="5" refX="7" refY="2.5" orient="auto">
    <polygon points="0 0, 8 2.5, 0 5" fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="0.75" stroke-linejoin="round" />
  </marker>
  <marker id="arrowhead-start" markerWidth="8" markerHeight="5" refX="1" refY="2.5" orient="auto-start-reverse">
    <polygon points="8 0, 0 2.5, 8 5" fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="0.75" stroke-linejoin="round" />
  </marker>
</defs>
<polyline class="edge" data-from="LO" data-to="Q" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="276.24649999999997,44.900000000000006 276.24649999999997,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Q" data-to="Prov" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes, oauth/saml" points="247.1003333333333,238.63083333333338 247.1003333333333,303.77700000000004 153.09249999999997,303.77700000000004 153.09249999999997,384.077" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Q" data-to="Nav" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="305.3926666666666,238.63083333333336 305.3926666666666,303.77700000000004 399.40049999999997,303.77700000000004 399.40049999999997,384.077" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Nav" data-to="SO" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="399.40049999999997,420.977 399.40049999999997,468.977" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="SO" data-to="Btn" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="399.40049999999997,505.87699999999995 399.40049999999997,553.877" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Q" data-to="Prov" data-label="yes, oauth/saml">
  <rect x="107.59249999999997" y="310.77700000000004" width="90.11800000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="152.65149999999997" y="325.927" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes, oauth/saml</text>
</g>
<g class="edge-label" data-from="Q" data-to="Nav" data-label="no">
  <rect x="384.40049999999997" y="310.77700000000004" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="399.16549999999995" y="325.927" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="node" data-id="LO" data-label="handleLogout calls logout()" data-shape="rectangle">
  <rect x="176.72549999999995" y="8" width="199.042" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="276.24649999999997" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">handleLogout calls logout()</text>
</g>
<g class="node" data-id="Q" data-label="logoutUrl present?" data-shape="diamond">
  <polygon points="276.24649999999997,92.9 363.68499999999995,180.3385 276.24649999999997,267.77700000000004 188.80799999999996,180.3385" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="276.24649999999997" y="180.3385" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">logoutUrl present?</text>
</g>
<g class="node" data-id="Prov" data-label="location.href = logoutUrl -&gt; IdP end-session" data-shape="rectangle">
  <rect x="8" y="384.077" width="290.18499999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="153.09249999999997" y="402.527" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">location.href = logoutUrl -&gt; IdP end-session</text>
</g>
<g class="node" data-id="Nav" data-label="navigate to /logout" data-shape="rectangle">
  <rect x="326.18499999999995" y="384.077" width="146.43099999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="399.40049999999997" y="402.527" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">navigate to /logout</text>
</g>
<g class="node" data-id="SO" data-label="AuthPageComponent: routeConfig.path = logout -&gt; signedout view" data-shape="rectangle">
  <rect x="191.32300000000004" y="468.977" width="416.1549999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="399.40049999999997" y="487.42699999999996" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">AuthPageComponent: routeConfig.path = logout -&gt; signedout view</text>
</g>
<g class="node" data-id="Btn" data-label="Sign in -&gt; loginPath -&gt; normal handshake" data-shape="rectangle">
  <rect x="261.34749999999997" y="553.877" width="276.106" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="399.40049999999997" y="572.327" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Sign in -&gt; loginPath -&gt; normal handshake</text>
</g>
</svg>`,chart:`flowchart TD
    LO["handleLogout calls logout()"] --> Q{"logoutUrl present?"}
    Q -->|"yes, oauth/saml"| Prov["location.href = logoutUrl -> IdP end-session"]
    Q -->|no| Nav["navigate to /logout"]
    Nav --> SO["AuthPageComponent: routeConfig.path = logout -> signedout view"]
    SO --> Btn["Sign in -> loginPath -> normal handshake"]`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`/logout`}),` renders the `,(0,n.jsx)(t.strong,{children:`signed-out`}),` view, not the sign-in form — this matters for the external modes, where
`,(0,n.jsx)(t.code,{children:`SignInComponent`}),` auto-initiates its handshake on mount: rendering it on `,(0,n.jsx)(t.code,{children:`/logout`}),` would immediately
re-authenticate the user, a spinner that loops back in. See `,(0,n.jsx)(t.a,{href:`/atomic-angular/auth/signed-out`,children:`Signed Out`}),`.`]}),`
`,(0,n.jsx)(t.h3,{id:`requests-that-trail-behind-the-logout`,children:`Requests that trail behind the logout`}),`
`,(0,n.jsxs)(t.p,{children:[`A view being torn down as the router leaves the page, a save already in flight, a telemetry event — all of
them can reach the server moments later, on a cookie that has just been deleted, and answer 401. Nothing
recovers from those: `,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),` (2.3.2+) closes the recovery from a deliberate `,(0,n.jsx)(t.code,{children:`logout()`}),` until the
next successful authentication, and `,(0,n.jsx)(t.code,{children:`signIn()`}),` refuses to redirect away from an authentication screen. Without
either, the audit event's 401 re-probed the session, found it gone, and replaced the "signed out" confirmation
with `,(0,n.jsx)(t.code,{children:`/login?returnUrl=/logout`}),` — signing back in then returned the user to the logout page.`]}),`
`,(0,n.jsx)(t.h2,{id:`customizing-the-views`,children:`Customizing the views`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`AuthPageComponent`}),` shows one of four views. Replace any of them by projecting your own element with the matching
attribute: `,(0,n.jsx)(t.code,{children:`auth-sign-in`}),`, `,(0,n.jsx)(t.code,{children:`auth-change-password`}),`, `,(0,n.jsx)(t.code,{children:`auth-forgot-password`}),` or `,(0,n.jsx)(t.code,{children:`auth-signed-out`}),`. The element
replaces the `,(0,n.jsx)(t.strong,{children:`whole`}),` view — logo, card and content — so it brings its own surface. Build it from the form
components (`,(0,n.jsx)(t.code,{children:`<sign-in-form>`}),`, `,(0,n.jsx)(t.code,{children:`<signed-out-content>`}),`…), which carry the behaviour and have their own slots. A view
without a projected element keeps its default.`]}),`
`,(0,n.jsx)(o,{id:`auth-page-custom-logout`,title:`A fully custom /logout`,children:(0,n.jsx)(s,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`logout-page.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AuthPageComponent, SignedOutContentComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"logout-page"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [AuthPageComponent, SignedOutContentComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <auth-page>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <section auth-signed-out class="card">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <img src="logo.svg" alt="Acme" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <signed-out-content>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <div signed-out-message>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`            <h2>See you soon!</h2>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`            <p>Your session on Acme Search has ended.</p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          </div>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </signed-out-content>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </section>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </auth-page>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` LogoutPageComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Route it with `,(0,n.jsx)(t.code,{children:`{ path: "logout", component: LogoutPageComponent }`}),`: `,(0,n.jsx)(t.code,{children:`AuthPageComponent`}),` picks the signed-out view from the
route path, so the path must stay `,(0,n.jsx)(t.code,{children:`logout`}),`.`]}),`
`,(0,n.jsxs)(t.h3,{id:`a-complete-example-customizing-an-applications-login-and-logout`,children:[`A complete example: customizing an application's `,(0,n.jsx)(t.code,{children:`/login`}),` and `,(0,n.jsx)(t.code,{children:`/logout`})]}),`
`,(0,n.jsxs)(t.p,{children:[`A typical application routes `,(0,n.jsx)(t.code,{children:`login`}),`, `,(0,n.jsx)(t.code,{children:`logout`}),` and `,(0,n.jsx)(t.code,{children:`auth/:mode`}),` straight to `,(0,n.jsx)(t.code,{children:`AuthPageComponent`}),` (Mint does exactly
this in its `,(0,n.jsx)(t.code,{children:`routes.ts`}),`). To customize it, keep the paths and swap the component of the routes you want to
change — the others keep the default screens:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`routes.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AuthGuard, AuthPageComponent, ErrorComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Routes } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/router"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { LoginPageComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "./auth/login-page.component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { LogoutPageComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "./auth/logout-page.component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` routes`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Routes`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { path: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"login"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, component: LoginPageComponent }, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// was AuthPageComponent`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { path: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"logout"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, component: LogoutPageComponent }, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// was AuthPageComponent`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { path: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"auth/:mode"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, component: AuthPageComponent }, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// unchanged`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { path: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"error"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, component: ErrorComponent },`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // ...protected routes use canActivate: [AuthGuard()]`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`];`})})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`The custom `,(0,n.jsx)(t.code,{children:`/login`}),` below replaces the sign-in `,(0,n.jsx)(t.strong,{children:`and`}),` the forgot-password views. The change-password view (reached
through `,(0,n.jsx)(t.code,{children:`page.passwordExpired($event)`}),` when the server reports an expired password) is not projected, so it keeps
its default. `,(0,n.jsx)(t.code,{children:`(forgotPassword)`}),` opens the custom forgot-password view, and Cancel / Send come back:`]}),`
`,(0,n.jsx)(o,{id:`auth-page-custom-login`,title:`A custom /login with its own forgot-password`,children:(0,n.jsx)(s,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`login-page.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AuthPageComponent, ForgotPasswordFormComponent, SignInFormComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"login-page"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [AuthPageComponent, SignInFormComponent, ForgotPasswordFormComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <auth-page #page>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <section auth-sign-in class="card">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <img src="logo.svg" alt="Acme" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <sign-in-form (forgotPassword)="page.show('forgotpassword')" (changePassword)="page.passwordExpired($event)">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <p sign-in-message>Sign in with your Acme account.</p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <p>By signing in you accept the <a href="/terms">terms</a>.</p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </sign-in-form>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </section>`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <section auth-forgot-password class="card">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <img src="logo.svg" alt="Acme" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <forgot-password-form (cancel)="page.show('signin')" (success)="page.show('signin')">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          <div forgot-password-message>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`            <h2>Lost your password?</h2>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`            <p>Enter your Acme username, we will email you a link.</p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          </div>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </forgot-password-form>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </section>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </auth-page>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` LoginPageComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(r,{title:`A custom sign-in view works in every auth mode`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`AuthPageComponent`}),` always renders the sign-in view through `,(0,n.jsx)(t.code,{children:`<sign-in>`}),`, which keeps driving the SSO / OAuth / SAML /
bearer handshake and its loader. Your `,(0,n.jsx)(t.code,{children:`auth-sign-in`}),` element only replaces the credentials form (logo, card and form):
it is shown where that form would be — in `,(0,n.jsx)(t.code,{children:`credentials`}),` mode, or in an external mode that found no provider. It must
contain a `,(0,n.jsx)(t.code,{children:`<sign-in-form>`}),`: that is how the page knows a custom view was provided. Never project `,(0,n.jsx)(t.code,{children:`<sign-in>`}),` itself
into a slot — Angular creates projected content even when its view is hidden, so it would start the handshake on
`,(0,n.jsx)(t.code,{children:`/logout`}),` too.`]})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<sign-in>`}),` listens to the `,(0,n.jsx)(t.code,{children:`success`}),` of your `,(0,n.jsx)(t.code,{children:`<sign-in-form>`}),`, so the "password expires soon" notice still shows after a
successful sign-in, with its "change password" action pre-filled with the username.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`AuthPageComponent`}),` also reads the route it is rendered under, so a custom component for `,(0,n.jsx)(t.code,{children:`/logout`}),` must stay on the
`,(0,n.jsx)(t.code,{children:`logout`}),` path.`]}),`
`,(0,n.jsxs)(t.p,{children:[`To drive the page from the projected content, take a template reference — `,(0,n.jsx)(t.code,{children:`<auth-page #page>`}),` — then call
`,(0,n.jsx)(t.code,{children:`page.show('forgotpassword')`}),` to switch view, or `,(0,n.jsx)(t.code,{children:`page.passwordExpired($event)`}),` from `,(0,n.jsx)(t.code,{children:`(changePassword)`}),` of
`,(0,n.jsx)(t.code,{children:`<sign-in-form>`}),` to show the change-password view with the expired-password alert.`]}),`
`,(0,n.jsx)(r,{type:`warn`,title:`Never project <sign-in> into a slot`,children:(0,n.jsxs)(t.p,{children:[`Angular creates projected content even when its view is not shown. `,(0,n.jsx)(t.code,{children:`SignInComponent`}),` starts the external
handshake as soon as it is created, so projecting it would re-authenticate the user on `,(0,n.jsx)(t.code,{children:`/logout`}),` — the loop this
page exists to avoid. Project `,(0,n.jsx)(t.code,{children:`<sign-in-form>`}),`, which has no side effect.`]})}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(a,{children:[(0,n.jsx)(i,{title:`Sign In`,href:`/atomic-angular/auth/sign-in`,children:(0,n.jsx)(t.p,{children:`The credentials form and the entry point of the whole sequence above.`})}),(0,n.jsx)(i,{title:`AuthGuard`,href:`/atomic-angular/auth/auth-guard`,children:(0,n.jsx)(t.p,{children:`The route guard that starts this sequence for a protected route.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};