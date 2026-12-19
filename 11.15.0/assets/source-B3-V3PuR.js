import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Warn before the session expires`,description:`Tell the user shortly before their session expires, and when it already has, whatever way they signed in.`,icon:`Hourglass`},i=`

\`provideSessionExpiry()\` raises a warning toast — with an "Extend session" action — shortly before the session ends, and an error toast — with a
"Sign in again" action — when the backend says it has. Both are \`notify\` events, rendered by your application's
toast bridge.

<Callout type="info" title="Session">
  The server-side state that says the user is signed in. Its lifetime is the **backend's** setting, not the
  library's: some backends end it a fixed time after sign-in, others push it forward as the user works.
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="session-expiry-basic" title="Registered next to the client and the failed-request toasts">
  <Lang value="angular">
    \`\`\`ts title="app.config.ts"
    import { ApplicationConfig } from "@angular/core";
    import { provideAtomicClient, provideAtomicNotifications, provideSessionExpiry } from "@sinequa/atomic-angular";

    export const appConfig: ApplicationConfig = {
      providers: [provideAtomicClient({ app: "my-app" }), provideAtomicNotifications(), provideSessionExpiry()],
    };
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

Two independent signals, because no single one works for every way of signing in.

**Proactive.** The token \`@sinequa/atomic\` stores — the \`csrfToken\` of the sign-in and challenge responses, and the
\`sinequa-jwt-refresh\` header — looks like \`<opaque token>|<epoch in seconds>\`, and the suffix is the expiry of the
session. It is the only expiry date a browser can read, since the session cookie is \`HttpOnly\`. The provider reads it
at start-up and on every \`tokenRefreshed\`, and schedules the warning \`warnBeforeMs\` before it. The warning is raised
once: it is armed again only when a renewal takes the expiry back out of that window.

**Reactive.** A \`401\` that reaches its caller on a session that had been established means it is gone, whatever the
sign-in, and raises the error toast once. The provider follows the client's \`sessionLost\` event (\`@sinequa/atomic\`
2.8 or later), not \`unauthorized\`: \`unauthorized\` fires as soon as the \`401\` is read, before the recovery that
\`bootstrapApp\` installs gets its chance, so a session it re-establishes silently (single sign-on) would be announced
lost. The client already leaves out the \`401\`s that are answers rather than expiries — the sign-in, the start-up
probe, audit events — and the requests trailing behind a logout. Requests sent with \`HttpClient\`, which the client
never sees, are covered by [\`errorInterceptorFn\`](/atomic-angular/integration/interceptors) when its own recovery gives up. A \`401\`
while a user is impersonated is left to its own message in [\`provideAtomicNotifications()\`](/atomic-angular/integration/atomic-notifications).

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 712.7545 500&#x22; width=&#x22;712.7545&#x22; height=&#x22;500&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<line class=&#x22;lifeline&#x22; data-actor=&#x22;S&#x22; x1=&#x22;73.651&#x22; y1=&#x22;70&#x22; x2=&#x22;73.651&#x22; y2=&#x22;470&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;C&#x22; x1=&#x22;213.651&#x22; y1=&#x22;70&#x22; x2=&#x22;213.651&#x22; y2=&#x22;470&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;P&#x22; x1=&#x22;390.9705&#x22; y1=&#x22;70&#x22; x2=&#x22;390.9705&#x22; y2=&#x22;470&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;T&#x22; x1=&#x22;569.7719999999999&#x22; y1=&#x22;70&#x22; x2=&#x22;569.7719999999999&#x22; y2=&#x22;470&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<g class=&#x22;message&#x22; data-from=&#x22;S&#x22; data-to=&#x22;C&#x22; data-label=&#x22;response carrying the token and its expiry&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;73.651&#x22; y1=&#x22;90&#x22; x2=&#x22;213.651&#x22; y2=&#x22;90&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;143.651&#x22; y=&#x22;80&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>response carrying the token and its expiry</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;C&#x22; data-to=&#x22;P&#x22; data-label=&#x22;tokenRefreshed&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;213.651&#x22; y1=&#x22;130&#x22; x2=&#x22;390.9705&#x22; y2=&#x22;130&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;302.31075&#x22; y=&#x22;120&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>tokenRefreshed</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;P&#x22; data-to=&#x22;P&#x22; data-label=&#x22;schedule the warning at expiry minus warnBeforeMs&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;true&#x22;>
  <polyline points=&#x22;390.9705,170 420.9705,170 420.9705,190 390.9705,190&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;428.9705&#x22; y=&#x22;180&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;start&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>schedule the warning at expiry minus warnBeforeMs</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;P&#x22; data-to=&#x22;T&#x22; data-label=&#x22;notify.warning&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;390.9705&#x22; y1=&#x22;240&#x22; x2=&#x22;569.7719999999999&#x22; y2=&#x22;240&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;480.37125&#x22; y=&#x22;230&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>notify.warning</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;S&#x22; data-to=&#x22;C&#x22; data-label=&#x22;401 on an established session&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;73.651&#x22; y1=&#x22;280&#x22; x2=&#x22;213.651&#x22; y2=&#x22;280&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;143.651&#x22; y=&#x22;270&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>401 on an established session</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;C&#x22; data-to=&#x22;C&#x22; data-label=&#x22;recoverFromUnauthorized, the request replayed once&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;true&#x22;>
  <polyline points=&#x22;213.651,320 243.651,320 243.651,340 213.651,340&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;251.651&#x22; y=&#x22;330&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;start&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>recoverFromUnauthorized, the request replayed once</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;C&#x22; data-to=&#x22;P&#x22; data-label=&#x22;sessionLost, only if the session could not be re-established&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;213.651&#x22; y1=&#x22;390&#x22; x2=&#x22;390.9705&#x22; y2=&#x22;390&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;302.31075&#x22; y=&#x22;380&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>sessionLost, only if the session could not be re-established</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;P&#x22; data-to=&#x22;T&#x22; data-label=&#x22;notify.error with a Sign in again action&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;390.9705&#x22; y1=&#x22;430&#x22; x2=&#x22;569.7719999999999&#x22; y2=&#x22;430&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;480.37125&#x22; y=&#x22;420&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>notify.error with a Sign in again action</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;S&#x22; data-label=&#x22;Backend&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;30&#x22; y=&#x22;30&#x22; width=&#x22;87.30199999999999&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;73.651&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Backend</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;C&#x22; data-label=&#x22;Atomic client&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;160.7375&#x22; y=&#x22;30&#x22; width=&#x22;105.827&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;213.651&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Atomic client</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;P&#x22; data-label=&#x22;provideSessionExpiry&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;306.5645&#x22; y=&#x22;30&#x22; width=&#x22;168.81199999999998&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;390.9705&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>provideSessionExpiry</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;T&#x22; data-label=&#x22;Toast bridge&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;515.3765&#x22; y=&#x22;30&#x22; width=&#x22;108.791&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;569.7719999999999&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Toast bridge</text>
</g>
</svg>"
  chart="sequenceDiagram
    participant S as Backend
    participant C as Atomic client
    participant P as provideSessionExpiry
    participant T as Toast bridge
    S->>C: response carrying the token and its expiry
    C->>P: tokenRefreshed
    P->>P: schedule the warning at expiry minus warnBeforeMs
    P->>T: notify.warning
    S->>C: 401 on an established session
    C->>C: recoverFromUnauthorized, the request replayed once
    C->>P: sessionLost, only if the session could not be re-established
    P->>T: notify.error with a Sign in again action"
/>

The texts live in the \`session-expiry\` Transloco scope, extracted into your application like the library's other
scopes (\`transloco-scoped-libs\`). Without Transloco, or when the scope was not extracted, the English texts built into the
provider are used instead of a raw key.

<Callout type="warn" title="The token format is not a documented contract">
  The \`|<epoch>\` suffix is what the backends observed so far send, not something Sinequa promises. When a token has no
  readable suffix — a backend that sends bare tokens, or an ambient single sign-on that leaves no token at all — the
  proactive warning simply never arms, and the reactive toast still works. Nothing is shown that the provider is not
  sure of.
</Callout>

## Recipes [#recipes]

<CodeSample id="session-expiry-custom" title="Warn two minutes ahead and send the user to your own sign-in page">
  <Lang value="angular">
    \`\`\`ts title="app.config.ts"
    import { ApplicationConfig } from "@angular/core";
    import { provideAtomicClient, provideAtomicNotifications, provideSessionExpiry } from "@sinequa/atomic-angular";

    export const appConfig: ApplicationConfig = {
      providers: [
        provideAtomicClient({ app: "my-app" }),
        provideAtomicNotifications(),
        provideSessionExpiry({
          warnBeforeMs: 2 * 60_000,
          // 30 s instead of "never closes": see the pitfall about the toast duration
          expiredDuration: 30_000,
          onReconnect: () => window.location.assign("/login"),
        }),
      ],
    };
    \`\`\`
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{
  warnBeforeMs: { type: &#x22;number&#x22;, default: &#x22;300000&#x22;, description: &#x22;How long before the expiry the user is warned, in milliseconds.&#x22; },
  startupGraceMs: {
    type: &#x22;number&#x22;,
    default: &#x22;5000&#x22;,
    description:
      &#x22;How long after start-up the interface language is considered settled. A warning already due at start-up waits for it, so it is worded in the user's language. 0 disables the delay.&#x22;,
  },
  expiredDuration: {
    type: &#x22;number&#x22;,
    default: &#x22;0&#x22;,
    description:
      'The \`duration\` of the &#x22;session expired&#x22; toast. 0 keeps it until the user dismisses it or signs in again — for a bridge where 0 means &#x22;never closes&#x22;.',
  },
  onReconnect: {
    type: &#x22;() => void&#x22;,
    default: &#x22;() => location.reload()&#x22;,
    description: 'The action of the &#x22;session expired&#x22; toast. Reloading the page starts a new sign-in.',
  },
  onExtend: {
    type: &#x22;() => Promise<void> | void&#x22;,
    default: &#x22;renews the session through \`security.webtoken\`, else one \`principal\` request, then \`onReconnect\` if the expiry did not move&#x22;,
    description:
      'The action of the &#x22;about to expire&#x22; toast. \`security.webtoken\` renews the session without credentials while the JSON Web Token cookie is valid, whatever the way the user signed in; it cannot revive a session that already expired, and a bearer access token whose JSON method rules exclude \`webtoken\` is refused. In those cases a \`principal\` request is tried: the token is then only renewed as a side effect, when the JSON Web Token auto-refresh of the server is enabled and the maximum lifetime of the token is not reached. A custom handler replaces the default, fallback included.',
  },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The expired toast disappears after a few seconds">
    The library has no toast layer of its own: it only emits \`notify\` events, so what a \`duration\` means belongs to
    your toast bridge. \`0\` is "never closes on its own" for \`sonner-a11y\`; \`Infinity\` is not, because a non-finite delay
    reaches a timer that fires straight away. If your bridge reads \`0\` differently, set \`expiredDuration\` to what it
    needs.
  </Accordion>

  <Accordion title="No warning ever appears, but the session does expire">
    The token the client holds has no readable expiry: a backend that sends bare tokens, an ambient single sign-on
    (Windows authentication, a proxy) that leaves no token at all, or a session held by a reverse proxy that the
    client cannot see. The reactive toast is still raised on the \`401\`. There is no way to warn ahead without a date.
  </Accordion>

  <Accordion title="An active user is warned although their session is not about to end">
    The warning follows the date the client was last told. A server that **extends** active sessions without sending the
    renewed token (no \`sinequa-jwt-refresh\`) lets that date run out while the session carries on, and the user is warned
    for nothing. The client cannot tell the two apart. The backends observed so far do not behave this way: one ends the
    session a fixed time after sign-in whatever the user does, the other sends the renewed token on every response.
  </Accordion>

  <Accordion title="The expired toast never shows with OAuth, SAML or an ambient sign-in">
    Expected. When the session lapses, the client signs in again by itself — a redirect to the identity provider, which
    reloads the page — so there is nothing to ask the user to do. The toast appears when signing in again is not
    possible without them: a credentials form, an OIDC session whose identity provider session has also ended.
  </Accordion>

  <Accordion title="The warning is worded in the wrong language right after start-up">
    Transloco answers in its default language until the application applies the user's one, typically once their
    settings are loaded, and nothing signals that moment. \`startupGraceMs\` holds a warning that is already due at start-up
    back until then. Raise it if your settings take longer to load; later warnings are not affected.
  </Accordion>

  <Accordion title="A second backend's session is never watched">
    Registered at the root, the provider listens to the root client's events only. A [scope](/atomic-angular/integration/atomic-scope) serving a
    second backend has its own — register \`provideSessionExpiry()\` in the scope's providers too.
  </Accordion>

  <Accordion title="Nothing happens when a reverse proxy's own session lapses">
    A proxy that authenticates in front of the backend (OIDC) answers an expired session with a cross-origin redirect to the
    identity provider. \`fetch\` rejects with a \`TypeError\` before the client sees a response, so no event is raised and
    neither signal fires. Signing in again is then up to the proxy.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Notify failed requests" href="/atomic-angular/integration/atomic-notifications">
    The toasts for failed backend requests, which this complements.
  </Card>

  <Card title="Provide a client" href="/atomic-angular/integration/atomic-client">
    The client whose authentication events this listens to.
  </Card>

  <Card title="Scope a second backend" href="/atomic-angular/integration/atomic-scope">
    Where to register it again when a second backend has its own client.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:'`provideSessionExpiry()` raises a warning toast — with an "Extend session" action — shortly before the session ends, and an error toast — with a\n"Sign in again" action — when the backend says it has. Both are `notify` events, rendered by your application\'s\ntoast bridge.'},{heading:void 0,content:`The server-side state that says the user is signed in. Its lifetime is the **backend's** setting, not the
library's: some backends end it a fixed time after sign-in, others push it forward as the user works.`},{heading:`how-it-works`,content:`Two independent signals, because no single one works for every way of signing in.`},{heading:`how-it-works`,content:"**Proactive.** The token `@sinequa/atomic` stores — the `csrfToken` of the sign-in and challenge responses, and the\n`sinequa-jwt-refresh` header — looks like `<opaque token>|<epoch in seconds>`, and the suffix is the expiry of the\nsession. It is the only expiry date a browser can read, since the session cookie is `HttpOnly`. The provider reads it\nat start-up and on every `tokenRefreshed`, and schedules the warning `warnBeforeMs` before it. The warning is raised\nonce: it is armed again only when a renewal takes the expiry back out of that window."},{heading:`how-it-works`,content:"**Reactive.** A `401` that reaches its caller on a session that had been established means it is gone, whatever the\nsign-in, and raises the error toast once. The provider follows the client's `sessionLost` event (`@sinequa/atomic`\n2.8 or later), not `unauthorized`: `unauthorized` fires as soon as the `401` is read, before the recovery that\n`bootstrapApp` installs gets its chance, so a session it re-establishes silently (single sign-on) would be announced\nlost. The client already leaves out the `401`s that are answers rather than expiries — the sign-in, the start-up\nprobe, audit events — and the requests trailing behind a logout. Requests sent with `HttpClient`, which the client\nnever sees, are covered by `errorInterceptorFn` when its own recovery gives up. A `401`\nwhile a user is impersonated is left to its own message in `provideAtomicNotifications()`."},{heading:`how-it-works`,content:"The texts live in the `session-expiry` Transloco scope, extracted into your application like the library's other\nscopes (`transloco-scoped-libs`). Without Transloco, or when the scope was not extracted, the English texts built into the\nprovider are used instead of a raw key."},{heading:`how-it-works`,content:`The \`|<epoch>\` suffix is what the backends observed so far send, not something Sinequa promises. When a token has no
readable suffix — a backend that sends bare tokens, or an ambient single sign-on that leaves no token at all — the
proactive warning simply never arms, and the reactive toast still works. Nothing is shown that the provider is not
sure of.`},{heading:`options`,content:`<TypeTable
  type="{
  warnBeforeMs: { type: &#x22;number&#x22;, default: &#x22;300000&#x22;, description: &#x22;How long before the expiry the user is warned, in milliseconds.&#x22; },
  startupGraceMs: {
    type: &#x22;number&#x22;,
    default: &#x22;5000&#x22;,
    description:
      &#x22;How long after start-up the interface language is considered settled. A warning already due at start-up waits for it, so it is worded in the user's language. 0 disables the delay.&#x22;,
  },
  expiredDuration: {
    type: &#x22;number&#x22;,
    default: &#x22;0&#x22;,
    description:
      'The \`duration\` of the &#x22;session expired&#x22; toast. 0 keeps it until the user dismisses it or signs in again — for a bridge where 0 means &#x22;never closes&#x22;.',
  },
  onReconnect: {
    type: &#x22;() => void&#x22;,
    default: &#x22;() => location.reload()&#x22;,
    description: 'The action of the &#x22;session expired&#x22; toast. Reloading the page starts a new sign-in.',
  },
  onExtend: {
    type: &#x22;() => Promise<void> | void&#x22;,
    default: &#x22;renews the session through \`security.webtoken\`, else one \`principal\` request, then \`onReconnect\` if the expiry did not move&#x22;,
    description:
      'The action of the &#x22;about to expire&#x22; toast. \`security.webtoken\` renews the session without credentials while the JSON Web Token cookie is valid, whatever the way the user signed in; it cannot revive a session that already expired, and a bearer access token whose JSON method rules exclude \`webtoken\` is refused. In those cases a \`principal\` request is tried: the token is then only renewed as a side effect, when the JSON Web Token auto-refresh of the server is enabled and the maximum lifetime of the token is not reached. A custom handler replaces the default, fallback included.',
  },
}"
/>`},{heading:`pitfalls`,content:'The library has no toast layer of its own: it only emits `notify` events, so what a `duration` means belongs to\nyour toast bridge. `0` is "never closes on its own" for `sonner-a11y`; `Infinity` is not, because a non-finite delay\nreaches a timer that fires straight away. If your bridge reads `0` differently, set `expiredDuration` to what it\nneeds.'},{heading:`pitfalls`,content:`The token the client holds has no readable expiry: a backend that sends bare tokens, an ambient single sign-on
(Windows authentication, a proxy) that leaves no token at all, or a session held by a reverse proxy that the
client cannot see. The reactive toast is still raised on the \`401\`. There is no way to warn ahead without a date.`},{heading:`pitfalls`,content:`The warning follows the date the client was last told. A server that **extends** active sessions without sending the
renewed token (no \`sinequa-jwt-refresh\`) lets that date run out while the session carries on, and the user is warned
for nothing. The client cannot tell the two apart. The backends observed so far do not behave this way: one ends the
session a fixed time after sign-in whatever the user does, the other sends the renewed token on every response.`},{heading:`pitfalls`,content:`Expected. When the session lapses, the client signs in again by itself — a redirect to the identity provider, which
reloads the page — so there is nothing to ask the user to do. The toast appears when signing in again is not
possible without them: a credentials form, an OIDC session whose identity provider session has also ended.`},{heading:`pitfalls`,content:`Transloco answers in its default language until the application applies the user's one, typically once their
settings are loaded, and nothing signals that moment. \`startupGraceMs\` holds a warning that is already due at start-up
back until then. Raise it if your settings take longer to load; later warnings are not affected.`},{heading:`pitfalls`,content:"Registered at the root, the provider listens to the root client's events only. A scope serving a\nsecond backend has its own — register `provideSessionExpiry()` in the scope's providers too."},{heading:`pitfalls`,content:"A proxy that authenticates in front of the backend (OIDC) answers an expired session with a cross-origin redirect to the\nidentity provider. `fetch` rejects with a `TypeError` before the client sees a response, so no event is raised and\nneither signal fires. Signing in again is then up to the proxy."},{heading:`whats-next`,content:`The toasts for failed backend requests, which this complements.`},{heading:`whats-next`,content:`The client whose authentication events this listens to.`},{heading:`whats-next`,content:`Where to register it again when a second backend has its own client.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,TypeTable:f}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`provideSessionExpiry()`}),` raises a warning toast — with an "Extend session" action — shortly before the session ends, and an error toast — with a
"Sign in again" action — when the backend says it has. Both are `,(0,n.jsx)(t.code,{children:`notify`}),` events, rendered by your application's
toast bridge.`]}),`
`,(0,n.jsx)(a,{type:`info`,title:`Session`,children:(0,n.jsxs)(t.p,{children:[`The server-side state that says the user is signed in. Its lifetime is the `,(0,n.jsx)(t.strong,{children:`backend's`}),` setting, not the
library's: some backends end it a fixed time after sign-in, others push it forward as the user works.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`session-expiry-basic`,title:`Registered next to the client and the failed-request toasts`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`app.config.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ApplicationConfig } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { provideAtomicClient, provideAtomicNotifications, provideSessionExpiry } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` appConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ApplicationConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  providers: [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`provideAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ app: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"my-app"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }), `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`provideAtomicNotifications`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(), `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`provideSessionExpiry`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()],`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`};`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(t.p,{children:`Two independent signals, because no single one works for every way of signing in.`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Proactive.`}),` The token `,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),` stores — the `,(0,n.jsx)(t.code,{children:`csrfToken`}),` of the sign-in and challenge responses, and the
`,(0,n.jsx)(t.code,{children:`sinequa-jwt-refresh`}),` header — looks like `,(0,n.jsx)(t.code,{children:`<opaque token>|<epoch in seconds>`}),`, and the suffix is the expiry of the
session. It is the only expiry date a browser can read, since the session cookie is `,(0,n.jsx)(t.code,{children:`HttpOnly`}),`. The provider reads it
at start-up and on every `,(0,n.jsx)(t.code,{children:`tokenRefreshed`}),`, and schedules the warning `,(0,n.jsx)(t.code,{children:`warnBeforeMs`}),` before it. The warning is raised
once: it is armed again only when a renewal takes the expiry back out of that window.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Reactive.`}),` A `,(0,n.jsx)(t.code,{children:`401`}),` that reaches its caller on a session that had been established means it is gone, whatever the
sign-in, and raises the error toast once. The provider follows the client's `,(0,n.jsx)(t.code,{children:`sessionLost`}),` event (`,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),`
2.8 or later), not `,(0,n.jsx)(t.code,{children:`unauthorized`}),`: `,(0,n.jsx)(t.code,{children:`unauthorized`}),` fires as soon as the `,(0,n.jsx)(t.code,{children:`401`}),` is read, before the recovery that
`,(0,n.jsx)(t.code,{children:`bootstrapApp`}),` installs gets its chance, so a session it re-establishes silently (single sign-on) would be announced
lost. The client already leaves out the `,(0,n.jsx)(t.code,{children:`401`}),`s that are answers rather than expiries — the sign-in, the start-up
probe, audit events — and the requests trailing behind a logout. Requests sent with `,(0,n.jsx)(t.code,{children:`HttpClient`}),`, which the client
never sees, are covered by `,(0,n.jsx)(t.a,{href:`/atomic-angular/integration/interceptors`,children:(0,n.jsx)(t.code,{children:`errorInterceptorFn`})}),` when its own recovery gives up. A `,(0,n.jsx)(t.code,{children:`401`}),`
while a user is impersonated is left to its own message in `,(0,n.jsx)(t.a,{href:`/atomic-angular/integration/atomic-notifications`,children:(0,n.jsx)(t.code,{children:`provideAtomicNotifications()`})}),`.`]}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 712.7545 500" width="712.7545" height="500" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<line class="lifeline" data-actor="S" x1="73.651" y1="70" x2="73.651" y2="470" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="C" x1="213.651" y1="70" x2="213.651" y2="470" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="P" x1="390.9705" y1="70" x2="390.9705" y2="470" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="T" x1="569.7719999999999" y1="70" x2="569.7719999999999" y2="470" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<g class="message" data-from="S" data-to="C" data-label="response carrying the token and its expiry" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="73.651" y1="90" x2="213.651" y2="90" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="143.651" y="80" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">response carrying the token and its expiry</text>
</g>
<g class="message" data-from="C" data-to="P" data-label="tokenRefreshed" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="213.651" y1="130" x2="390.9705" y2="130" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="302.31075" y="120" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">tokenRefreshed</text>
</g>
<g class="message" data-from="P" data-to="P" data-label="schedule the warning at expiry minus warnBeforeMs" data-line-style="solid" data-arrow-head="filled" data-self="true">
  <polyline points="390.9705,170 420.9705,170 420.9705,190 390.9705,190" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="428.9705" y="180" font-size="11" text-anchor="start" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">schedule the warning at expiry minus warnBeforeMs</text>
</g>
<g class="message" data-from="P" data-to="T" data-label="notify.warning" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="390.9705" y1="240" x2="569.7719999999999" y2="240" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="480.37125" y="230" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">notify.warning</text>
</g>
<g class="message" data-from="S" data-to="C" data-label="401 on an established session" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="73.651" y1="280" x2="213.651" y2="280" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="143.651" y="270" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">401 on an established session</text>
</g>
<g class="message" data-from="C" data-to="C" data-label="recoverFromUnauthorized, the request replayed once" data-line-style="solid" data-arrow-head="filled" data-self="true">
  <polyline points="213.651,320 243.651,320 243.651,340 213.651,340" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="251.651" y="330" font-size="11" text-anchor="start" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">recoverFromUnauthorized, the request replayed once</text>
</g>
<g class="message" data-from="C" data-to="P" data-label="sessionLost, only if the session could not be re-established" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="213.651" y1="390" x2="390.9705" y2="390" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="302.31075" y="380" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">sessionLost, only if the session could not be re-established</text>
</g>
<g class="message" data-from="P" data-to="T" data-label="notify.error with a Sign in again action" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="390.9705" y1="430" x2="569.7719999999999" y2="430" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="480.37125" y="420" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">notify.error with a Sign in again action</text>
</g>
<g class="actor" data-id="S" data-label="Backend" data-type="participant">
  <rect x="30" y="30" width="87.30199999999999" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="73.651" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">Backend</text>
</g>
<g class="actor" data-id="C" data-label="Atomic client" data-type="participant">
  <rect x="160.7375" y="30" width="105.827" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="213.651" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">Atomic client</text>
</g>
<g class="actor" data-id="P" data-label="provideSessionExpiry" data-type="participant">
  <rect x="306.5645" y="30" width="168.81199999999998" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="390.9705" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">provideSessionExpiry</text>
</g>
<g class="actor" data-id="T" data-label="Toast bridge" data-type="participant">
  <rect x="515.3765" y="30" width="108.791" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="569.7719999999999" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">Toast bridge</text>
</g>
</svg>`,chart:`sequenceDiagram
    participant S as Backend
    participant C as Atomic client
    participant P as provideSessionExpiry
    participant T as Toast bridge
    S->>C: response carrying the token and its expiry
    C->>P: tokenRefreshed
    P->>P: schedule the warning at expiry minus warnBeforeMs
    P->>T: notify.warning
    S->>C: 401 on an established session
    C->>C: recoverFromUnauthorized, the request replayed once
    C->>P: sessionLost, only if the session could not be re-established
    P->>T: notify.error with a Sign in again action`}),`
`,(0,n.jsxs)(t.p,{children:[`The texts live in the `,(0,n.jsx)(t.code,{children:`session-expiry`}),` Transloco scope, extracted into your application like the library's other
scopes (`,(0,n.jsx)(t.code,{children:`transloco-scoped-libs`}),`). Without Transloco, or when the scope was not extracted, the English texts built into the
provider are used instead of a raw key.`]}),`
`,(0,n.jsx)(a,{type:`warn`,title:`The token format is not a documented contract`,children:(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.code,{children:`|<epoch>`}),` suffix is what the backends observed so far send, not something Sinequa promises. When a token has no
readable suffix — a backend that sends bare tokens, or an ambient single sign-on that leaves no token at all — the
proactive warning simply never arms, and the reactive toast still works. Nothing is shown that the provider is not
sure of.`]})}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(c,{id:`session-expiry-custom`,title:`Warn two minutes ahead and send the user to your own sign-in page`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`app.config.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ApplicationConfig } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { provideAtomicClient, provideAtomicNotifications, provideSessionExpiry } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` appConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ApplicationConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  providers: [`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    provideAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ app: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"my-app"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }),`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    provideAtomicNotifications`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(),`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    provideSessionExpiry`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      warnBeforeMs: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`2`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` *`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` 60_000`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`      // 30 s instead of "never closes": see the pitfall about the toast duration`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      expiredDuration: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`30_000`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`      onReconnect`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` window.location.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`assign`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/login"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`),`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    }),`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ],`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`};`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(f,{type:{warnBeforeMs:{type:`number`,default:`300000`,description:`How long before the expiry the user is warned, in milliseconds.`},startupGraceMs:{type:`number`,default:`5000`,description:`How long after start-up the interface language is considered settled. A warning already due at start-up waits for it, so it is worded in the user's language. 0 disables the delay.`},expiredDuration:{type:`number`,default:`0`,description:'The `duration` of the "session expired" toast. 0 keeps it until the user dismisses it or signs in again — for a bridge where 0 means "never closes".'},onReconnect:{type:`() => void`,default:`() => location.reload()`,description:`The action of the "session expired" toast. Reloading the page starts a new sign-in.`},onExtend:{type:`() => Promise<void> | void`,default:"renews the session through `security.webtoken`, else one `principal` request, then `onReconnect` if the expiry did not move",description:'The action of the "about to expire" toast. `security.webtoken` renews the session without credentials while the JSON Web Token cookie is valid, whatever the way the user signed in; it cannot revive a session that already expired, and a bearer access token whose JSON method rules exclude `webtoken` is refused. In those cases a `principal` request is tried: the token is then only renewed as a side effect, when the JSON Web Token auto-refresh of the server is enabled and the maximum lifetime of the token is not reached. A custom handler replaces the default, fallback included.'}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`The expired toast disappears after a few seconds`,children:(0,n.jsxs)(t.p,{children:[`The library has no toast layer of its own: it only emits `,(0,n.jsx)(t.code,{children:`notify`}),` events, so what a `,(0,n.jsx)(t.code,{children:`duration`}),` means belongs to
your toast bridge. `,(0,n.jsx)(t.code,{children:`0`}),` is "never closes on its own" for `,(0,n.jsx)(t.code,{children:`sonner-a11y`}),`; `,(0,n.jsx)(t.code,{children:`Infinity`}),` is not, because a non-finite delay
reaches a timer that fires straight away. If your bridge reads `,(0,n.jsx)(t.code,{children:`0`}),` differently, set `,(0,n.jsx)(t.code,{children:`expiredDuration`}),` to what it
needs.`]})}),(0,n.jsx)(r,{title:`No warning ever appears, but the session does expire`,children:(0,n.jsxs)(t.p,{children:[`The token the client holds has no readable expiry: a backend that sends bare tokens, an ambient single sign-on
(Windows authentication, a proxy) that leaves no token at all, or a session held by a reverse proxy that the
client cannot see. The reactive toast is still raised on the `,(0,n.jsx)(t.code,{children:`401`}),`. There is no way to warn ahead without a date.`]})}),(0,n.jsx)(r,{title:`An active user is warned although their session is not about to end`,children:(0,n.jsxs)(t.p,{children:[`The warning follows the date the client was last told. A server that `,(0,n.jsx)(t.strong,{children:`extends`}),` active sessions without sending the
renewed token (no `,(0,n.jsx)(t.code,{children:`sinequa-jwt-refresh`}),`) lets that date run out while the session carries on, and the user is warned
for nothing. The client cannot tell the two apart. The backends observed so far do not behave this way: one ends the
session a fixed time after sign-in whatever the user does, the other sends the renewed token on every response.`]})}),(0,n.jsx)(r,{title:`The expired toast never shows with OAuth, SAML or an ambient sign-in`,children:(0,n.jsx)(t.p,{children:`Expected. When the session lapses, the client signs in again by itself — a redirect to the identity provider, which
reloads the page — so there is nothing to ask the user to do. The toast appears when signing in again is not
possible without them: a credentials form, an OIDC session whose identity provider session has also ended.`})}),(0,n.jsx)(r,{title:`The warning is worded in the wrong language right after start-up`,children:(0,n.jsxs)(t.p,{children:[`Transloco answers in its default language until the application applies the user's one, typically once their
settings are loaded, and nothing signals that moment. `,(0,n.jsx)(t.code,{children:`startupGraceMs`}),` holds a warning that is already due at start-up
back until then. Raise it if your settings take longer to load; later warnings are not affected.`]})}),(0,n.jsx)(r,{title:`A second backend's session is never watched`,children:(0,n.jsxs)(t.p,{children:[`Registered at the root, the provider listens to the root client's events only. A `,(0,n.jsx)(t.a,{href:`/atomic-angular/integration/atomic-scope`,children:`scope`}),` serving a
second backend has its own — register `,(0,n.jsx)(t.code,{children:`provideSessionExpiry()`}),` in the scope's providers too.`]})}),(0,n.jsx)(r,{title:`Nothing happens when a reverse proxy's own session lapses`,children:(0,n.jsxs)(t.p,{children:[`A proxy that authenticates in front of the backend (OIDC) answers an expired session with a cross-origin redirect to the
identity provider. `,(0,n.jsx)(t.code,{children:`fetch`}),` rejects with a `,(0,n.jsx)(t.code,{children:`TypeError`}),` before the client sees a response, so no event is raised and
neither signal fires. Signing in again is then up to the proxy.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Notify failed requests`,href:`/atomic-angular/integration/atomic-notifications`,children:(0,n.jsx)(t.p,{children:`The toasts for failed backend requests, which this complements.`})}),(0,n.jsx)(o,{title:`Provide a client`,href:`/atomic-angular/integration/atomic-client`,children:(0,n.jsx)(t.p,{children:`The client whose authentication events this listens to.`})}),(0,n.jsx)(o,{title:`Scope a second backend`,href:`/atomic-angular/integration/atomic-scope`,children:(0,n.jsx)(t.p,{children:`Where to register it again when a second backend has its own client.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};