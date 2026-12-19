import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Session lifecycle`,description:`Knowing whether you are signed in, signing out cleanly, and reacting to both through typed events.`,icon:`Activity`},i=`

Three questions, three different answers — and picking the wrong one is how an application either asks for
credentials it already has, or navigates away when it meant to check.

<TypeTable
  type="{
  &#x22;isAuthenticated()&#x22;: {
    type: &#x22;boolean&#x22;,
    description:
      &#x22;Synchronous and purely local: is a token stored, or the token-less flag set? Makes no request. Answers 'do I hold something that looks like a session'.&#x22;,
  },
  &#x22;hasSession()&#x22;: {
    type: &#x22;Promise<boolean>&#x22;,
    description:
      &#x22;Asks the server when nothing is stored, and NEVER redirects. Stores the token it obtains, absorbs a request failure as 'no session', and deliberately does not emit \`authenticated\` — that event means a sign-in completed.&#x22;,
  },
  &#x22;isRedirectPending()&#x22;: {
    type: &#x22;boolean&#x22;,
    description:
      &#x22;Is a provider redirect in flight without having established a session? The way to detect a return-from-provider that failed.&#x22;,
  },
  &#x22;clearRedirectGuard()&#x22;: {
    type: &#x22;void&#x22;,
    description:
      &#x22;Forgets the redirect loop guard, and only that: the session is untouched. Call it before \`login()\` to offer a retry after a failed provider sign-in. The client's \`storagePrefix\` is applied.&#x22;,
  },
}"
/>

Use \`isAuthenticated()\` to render, \`hasSession()\` to decide, \`login()\` to act.

## Observing the session [#observing-the-session]

Six typed events cover the lifecycle. Subscribe once and the whole application can react:

| Event            | Fires when                                                     | Payload                       |
| ---------------- | -------------------------------------------------------------- | ----------------------------- |
| \`authenticated\`  | A sign-in completes — **or fails**                             | \`{ authenticated: boolean }\`  |
| \`loggedOut\`      | \`logout()\` finished its local cleanup, before the network call | \`{}\`                          |
| \`tokenRefreshed\` | A token is stored, including the sliding refresh               | \`{ token }\`                   |
| \`unauthorized\`   | A request came back \`401\`, just before it throws               | \`{ endpoint, error }\`         |
| \`sessionLost\`    | A \`401\` reached the caller: the session could not be recovered | \`{ endpoint, error, reason }\` |
| \`requestFailed\`  | **Any** request failed                                         | \`{ endpoint, status, error }\` |

<CodeSample id="session-observe" title="A session state the whole application can read">
  <Lang value="js">
    \`\`\`ts title="src/session-state.ts"
    import { createAtomicClient } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    const stops = [
      // Fires on success AND failure — read the payload, do not assume.
      client.auth.on("authenticated", ({ authenticated }) => {
        document.body.dataset.signedIn = String(authenticated);
      }),

      // Also fires on the sliding refresh, so it is chatty by design.
      client.auth.on("tokenRefreshed", () => {
        console.debug("session extended");
      }),

      client.auth.on("loggedOut", () => {
        window.location.assign("/");
      }),
    ];

    await client.initializeConfig();
    await client.auth.login();

    // Render from the local check; it is synchronous.
    if (client.auth.isAuthenticated()) {
      const principal = await client.api.principal.get();
      console.log("signed in as", principal.name);
    }

    // On teardown, so a reload does not stack handlers.
    export function dispose() {
      for (const stop of stops) stop();
    }
    \`\`\`
  </Lang>

  <Lang value="angular">
    \`\`\`ts title="src/app/session.service.ts"
    import { DestroyRef, Injectable, inject, signal } from "@angular/core";
    import { SINEQUA } from "./sinequa";

    /**
     * Mirrors the session into a signal, so templates read it synchronously and views
     * update the moment a sign-in, a sign-out or a refresh happens.
     */
    @Injectable({ providedIn: "root" })
    export class SessionService {
      private readonly client = inject(SINEQUA);

      readonly signedIn = signal(this.client.auth.isAuthenticated());

      constructor() {
        const destroyRef = inject(DestroyRef);

        // Fires on success and on failure alike — read the payload.
        const stopAuth = this.client.auth.on("authenticated", ({ authenticated }) =>
          this.signedIn.set(authenticated),
        );

        const stopOut = this.client.auth.on("loggedOut", () => this.signedIn.set(false));

        destroyRef.onDestroy(() => {
          stopAuth();
          stopOut();
        });
      }

      /** Asks the server only when nothing is stored, and never redirects. */
      probe() {
        return this.client.auth.hasSession();
      }

      async signOut() {
        const logoutUrl = await this.client.auth.logout();
        // The server may hand back a URL to finish signing out at the provider.
        if (logoutUrl) window.location.assign(logoutUrl);
      }
    }
    \`\`\`
  </Lang>

  <Lang value="react">
    \`\`\`tsx title="src/useSession.ts"
    import { useEffect, useState } from "react";
    import { sinequa } from "./sinequa";

    /**
     * The session as React state. \`isAuthenticated()\` is synchronous, so it seeds the
     * initial value without a loading phase.
     */
    export function useSession() {
      const [signedIn, setSignedIn] = useState(() => sinequa.auth.isAuthenticated());

      useEffect(() => {
        // Fires on success and on failure alike — read the payload.
        const stopAuth = sinequa.auth.on("authenticated", ({ authenticated }) =>
          setSignedIn(authenticated),
        );
        const stopOut = sinequa.auth.on("loggedOut", () => setSignedIn(false));

        return () => {
          stopAuth();
          stopOut();
        };
      }, []);

      async function signOut() {
        const logoutUrl = await sinequa.auth.logout();
        // The server may hand back a URL to finish signing out at the provider.
        if (logoutUrl) window.location.assign(logoutUrl);
      }

      return { signedIn, signOut, probe: () => sinequa.auth.hasSession() };
    }
    \`\`\`
  </Lang>
</CodeSample>

The free-function equivalent is \`onAuthEvent(name, handler)\`, which subscribes on the default client. Both
return the unsubscribe function.

<Callout title="A DOM event is still emitted, for compatibility">
  An \`authenticated\` \`CustomEvent\` is dispatched on \`document\` — bubbling to \`window\` — alongside the typed
  channel. Prefer \`on()\`: it is typed, and it works with no DOM at all, which the DOM event obviously cannot do in
  Node, in a worker or under SSR.
</Callout>

## Signing out [#signing-out]

\`logout()\` does more than clear a token, and the order matters:

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 229.12099999999998 646.8000000000001&#x22; width=&#x22;229.12099999999998&#x22; height=&#x22;646.8000000000001&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;logout&#x22; data-to=&#x22;local&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;114.56049999999999,44.900000000000006 114.56049999999999,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;local&#x22; data-to=&#x22;markers&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;114.56049999999999,146.70000000000002 114.56049999999999,194.70000000000002&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;markers&#x22; data-to=&#x22;guard&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;114.56049999999999,248.50000000000003 114.56049999999999,296.5&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;guard&#x22; data-to=&#x22;evt&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;114.56049999999999,350.30000000000007 114.56049999999999,398.30000000000007&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;evt&#x22; data-to=&#x22;net&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;114.56049999999999,435.20000000000005 114.56049999999999,483.20000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;net&#x22; data-to=&#x22;url&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;114.56049999999999,537.0000000000001 114.56049999999999,585.0000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;node&#x22; data-id=&#x22;logout&#x22; data-label=&#x22;logout()&#x22; data-shape=&#x22;stadium&#x22;>
  <rect x=&#x22;72.09649999999999&#x22; y=&#x22;8&#x22; width=&#x22;84.928&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;18.450000000000003&#x22; ry=&#x22;18.450000000000003&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;114.56049999999999&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>logout()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;local&#x22; data-label=&#x22;clear the stored token,
emit authenticated: false&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;25.4135&#x22; y=&#x22;92.9&#x22; width=&#x22;178.29399999999998&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;114.56049999999999&#x22; y=&#x22;119.80000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;114.56049999999999&#x22; dy=&#x22;-3.9000000000000012&#x22;>clear the stored token,</tspan><tspan x=&#x22;114.56049999999999&#x22; dy=&#x22;16.900000000000002&#x22;>emit authenticated: false</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;markers&#x22; data-label=&#x22;forget the credentials marker,
clear the redirect guard&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;194.70000000000002&#x22; width=&#x22;213.12099999999998&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;114.56049999999999&#x22; y=&#x22;221.60000000000002&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;114.56049999999999&#x22; dy=&#x22;-3.9000000000000012&#x22;>forget the credentials marker,</tspan><tspan x=&#x22;114.56049999999999&#x22; dy=&#x22;16.900000000000002&#x22;>clear the redirect guard</tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;guard&#x22; data-label=&#x22;mark this client signed out
&lt;i&gt;in memory&lt;/i&gt;&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;19.485499999999988&#x22; y=&#x22;296.5&#x22; width=&#x22;190.15&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;114.56049999999999&#x22; y=&#x22;323.4&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;114.56049999999999&#x22; dy=&#x22;-3.9000000000000012&#x22;>mark this client signed out</tspan><tspan x=&#x22;114.56049999999999&#x22; dy=&#x22;16.900000000000002&#x22;><tspan font-style=&#x22;italic&#x22;>in memory</tspan></tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;evt&#x22; data-label=&#x22;emit loggedOut&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;51.719&#x22; y=&#x22;398.30000000000007&#x22; width=&#x22;125.68299999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;114.56049999999999&#x22; y=&#x22;416.75000000000006&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>emit loggedOut</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;net&#x22; data-label=&#x22;delete the session cookie
&lt;i&gt;unless impersonating&lt;/i&gt;&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;19.85600000000001&#x22; y=&#x22;483.20000000000005&#x22; width=&#x22;189.40899999999996&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;114.56049999999999&#x22; y=&#x22;510.1&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;114.56049999999999&#x22; dy=&#x22;-3.9000000000000012&#x22;>delete the session cookie</tspan><tspan x=&#x22;114.56049999999999&#x22; dy=&#x22;16.900000000000002&#x22;><tspan font-style=&#x22;italic&#x22;>unless impersonating</tspan></tspan></text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;url&#x22; data-label=&#x22;return the server's logoutUrl,
if it gave one&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8.741&#x22; y=&#x22;585.0000000000001&#x22; width=&#x22;211.63899999999998&#x22; height=&#x22;53.800000000000004&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;114.56049999999999&#x22; y=&#x22;611.9000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22;><tspan x=&#x22;114.56049999999999&#x22; dy=&#x22;-3.9000000000000012&#x22;>return the server&#39;s logoutUrl,</tspan><tspan x=&#x22;114.56049999999999&#x22; dy=&#x22;16.900000000000002&#x22;>if it gave one</tspan></text>
</g>
</svg>"
  chart="flowchart TB
  logout([&#x22;logout()&#x22;]) --> local[&#x22;clear the stored token,<br/>emit authenticated: false&#x22;]
  local --> markers[&#x22;forget the credentials marker,<br/>clear the redirect guard&#x22;]
  markers --> guard[&#x22;mark this client signed out<br/><i>in memory</i>&#x22;]
  guard --> evt[&#x22;emit loggedOut&#x22;]
  evt --> net[&#x22;delete the session cookie<br/><i>unless impersonating</i>&#x22;]
  net --> url[&#x22;return the server's logoutUrl,<br/>if it gave one&#x22;]"
/>

The returned URL is how a provider-based deployment finishes signing out at the identity provider. It is
\`undefined\` when the server did not supply one.

### \`logout()\` versus \`clearSession()\` [#logout-versus-clearsession]

They are not interchangeable, and the difference is deliberate:

|                                    | \`logout()\`      | \`clearSession()\` |
| ---------------------------------- | --------------- | ---------------- |
| Clears the stored token            | yes             | yes              |
| Deletes the session cookie         | yes (a request) | no               |
| Forgets the credentials marker     | **yes**         | no               |
| Clears the provider redirect guard | **yes**         | no               |
| Marks the client signed out        | yes             | no               |

\`clearSession()\` also runs as a pre-flight reset immediately before every \`login()\`. That is why it must not
touch the last two: clearing the redirect guard there would defeat the loop protection, and forgetting the
marker would make an ambiguous mode unresolvable.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A late 401 signing the user back in">
    An application does not stop the instant "sign out" is clicked: a view being torn down, a save already in
    flight, a telemetry event — all reach the server moments later, on a cookie that was just deleted, and answer
    \`401\`.

    From a deliberate \`logout()\` until the next successful sign-in, session recovery is **refused** for that client.
    The \`401\` still reaches its caller unchanged; only the repair is declined. A reload starts over, and two clients
    on one page sign out independently.

    You get this for free. It is worth knowing so the refused recovery does not look like a bug.
  </Accordion>

  <Accordion title="Using hasSession() to render">
    It is a promise, and it may make a request. Calling it from a template or a render function issues a request per
    render.

    Render from \`isAuthenticated()\`, which is synchronous and local, and keep \`hasSession()\` for start-up decisions.
  </Accordion>

  <Accordion title="Waiting for \`authenticated\` after hasSession()">
    It never comes. \`hasSession()\` deliberately does not emit it, because that event means "a sign-in completed",
    not "a session exists". A probe that finds a live session has completed no sign-in.

    Read its return value.
  </Accordion>

  <Accordion title="Assuming \`authenticated\` means success">
    It fires on failure too, with \`authenticated: false\` — a refused password, a failed handshake. A handler that
    treats the event itself as success signs the user in on every failure.
  </Accordion>

  <Accordion title="logout() leaves the cookie when impersonating">
    With impersonation active, the session cookie is deliberately **not** deleted: it belongs to the administrator,
    not to the impersonated identity. The local session is cleared in every case.

    See [Impersonation](/atomic/users/impersonation).
  </Accordion>

  <Accordion title="A duplicated tab looks signed out">
    The token lives in \`sessionStorage\`, which is per tab. A new tab has the cookie but no token, so
    \`isAuthenticated()\` is \`false\` there while the session is alive.

    \`hasSession()\` fixes it: it finds nothing stored, asks the server, and stores what it gets.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Handling a 401" href="/atomic/auth/handling-401">
    Recovering an expired session, and the deadlock to avoid.
  </Card>

  <Card title="Errors" href="/atomic/core/errors">
    The events that report failed requests, and the error classes they carry.
  </Card>

  <Card title="Multiple backends" href="/atomic/integration/multiple-backends">
    Why two clients need distinct storage prefixes to sign out independently.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`Three questions, three different answers — and picking the wrong one is how an application either asks for
credentials it already has, or navigates away when it meant to check.`},{heading:void 0,content:`<TypeTable
  type="{
  &#x22;isAuthenticated()&#x22;: {
    type: &#x22;boolean&#x22;,
    description:
      &#x22;Synchronous and purely local: is a token stored, or the token-less flag set? Makes no request. Answers 'do I hold something that looks like a session'.&#x22;,
  },
  &#x22;hasSession()&#x22;: {
    type: &#x22;Promise<boolean>&#x22;,
    description:
      &#x22;Asks the server when nothing is stored, and NEVER redirects. Stores the token it obtains, absorbs a request failure as 'no session', and deliberately does not emit \`authenticated\` — that event means a sign-in completed.&#x22;,
  },
  &#x22;isRedirectPending()&#x22;: {
    type: &#x22;boolean&#x22;,
    description:
      &#x22;Is a provider redirect in flight without having established a session? The way to detect a return-from-provider that failed.&#x22;,
  },
  &#x22;clearRedirectGuard()&#x22;: {
    type: &#x22;void&#x22;,
    description:
      &#x22;Forgets the redirect loop guard, and only that: the session is untouched. Call it before \`login()\` to offer a retry after a failed provider sign-in. The client's \`storagePrefix\` is applied.&#x22;,
  },
}"
/>`},{heading:void 0,content:"Use `isAuthenticated()` to render, `hasSession()` to decide, `login()` to act."},{heading:`observing-the-session`,content:`Six typed events cover the lifecycle. Subscribe once and the whole application can react:`},{heading:`observing-the-session`,content:`Event`},{heading:`observing-the-session`,content:`Fires when`},{heading:`observing-the-session`,content:`Payload`},{heading:`observing-the-session`,content:"`authenticated`"},{heading:`observing-the-session`,content:`A sign-in completes — **or fails**`},{heading:`observing-the-session`,content:"`{ authenticated: boolean }`"},{heading:`observing-the-session`,content:"`loggedOut`"},{heading:`observing-the-session`,content:"`logout()` finished its local cleanup, before the network call"},{heading:`observing-the-session`,content:"`{}`"},{heading:`observing-the-session`,content:"`tokenRefreshed`"},{heading:`observing-the-session`,content:`A token is stored, including the sliding refresh`},{heading:`observing-the-session`,content:"`{ token }`"},{heading:`observing-the-session`,content:"`unauthorized`"},{heading:`observing-the-session`,content:"A request came back `401`, just before it throws"},{heading:`observing-the-session`,content:"`{ endpoint, error }`"},{heading:`observing-the-session`,content:"`sessionLost`"},{heading:`observing-the-session`,content:"A `401` reached the caller: the session could not be recovered"},{heading:`observing-the-session`,content:"`{ endpoint, error, reason }`"},{heading:`observing-the-session`,content:"`requestFailed`"},{heading:`observing-the-session`,content:`**Any** request failed`},{heading:`observing-the-session`,content:"`{ endpoint, status, error }`"},{heading:`observing-the-session`,content:"The free-function equivalent is `onAuthEvent(name, handler)`, which subscribes on the default client. Both\nreturn the unsubscribe function."},{heading:`observing-the-session`,content:"An `authenticated` `CustomEvent` is dispatched on `document` — bubbling to `window` — alongside the typed\nchannel. Prefer `on()`: it is typed, and it works with no DOM at all, which the DOM event obviously cannot do in\nNode, in a worker or under SSR."},{heading:`signing-out`,content:"`logout()` does more than clear a token, and the order matters:"},{heading:`signing-out`,content:"The returned URL is how a provider-based deployment finishes signing out at the identity provider. It is\n`undefined` when the server did not supply one."},{heading:`logout-versus-clearsession`,content:`They are not interchangeable, and the difference is deliberate:`},{heading:`logout-versus-clearsession`,content:"`logout()`"},{heading:`logout-versus-clearsession`,content:"`clearSession()`"},{heading:`logout-versus-clearsession`,content:`Clears the stored token`},{heading:`logout-versus-clearsession`,content:`yes`},{heading:`logout-versus-clearsession`,content:`yes`},{heading:`logout-versus-clearsession`,content:`Deletes the session cookie`},{heading:`logout-versus-clearsession`,content:`yes (a request)`},{heading:`logout-versus-clearsession`,content:`no`},{heading:`logout-versus-clearsession`,content:`Forgets the credentials marker`},{heading:`logout-versus-clearsession`,content:`**yes**`},{heading:`logout-versus-clearsession`,content:`no`},{heading:`logout-versus-clearsession`,content:`Clears the provider redirect guard`},{heading:`logout-versus-clearsession`,content:`**yes**`},{heading:`logout-versus-clearsession`,content:`no`},{heading:`logout-versus-clearsession`,content:`Marks the client signed out`},{heading:`logout-versus-clearsession`,content:`yes`},{heading:`logout-versus-clearsession`,content:`no`},{heading:`logout-versus-clearsession`,content:"`clearSession()` also runs as a pre-flight reset immediately before every `login()`. That is why it must not\ntouch the last two: clearing the redirect guard there would defeat the loop protection, and forgetting the\nmarker would make an ambiguous mode unresolvable."},{heading:`pitfalls`,content:`An application does not stop the instant "sign out" is clicked: a view being torn down, a save already in
flight, a telemetry event — all reach the server moments later, on a cookie that was just deleted, and answer
\`401\`.`},{heading:`pitfalls`,content:"From a deliberate `logout()` until the next successful sign-in, session recovery is **refused** for that client.\nThe `401` still reaches its caller unchanged; only the repair is declined. A reload starts over, and two clients\non one page sign out independently."},{heading:`pitfalls`,content:`You get this for free. It is worth knowing so the refused recovery does not look like a bug.`},{heading:`pitfalls`,content:`It is a promise, and it may make a request. Calling it from a template or a render function issues a request per
render.`},{heading:`pitfalls`,content:"Render from `isAuthenticated()`, which is synchronous and local, and keep `hasSession()` for start-up decisions."},{heading:`pitfalls`,content:'It never comes. `hasSession()` deliberately does not emit it, because that event means "a sign-in completed",\nnot "a session exists". A probe that finds a live session has completed no sign-in.'},{heading:`pitfalls`,content:`Read its return value.`},{heading:`pitfalls`,content:"It fires on failure too, with `authenticated: false` — a refused password, a failed handshake. A handler that\ntreats the event itself as success signs the user in on every failure."},{heading:`pitfalls`,content:`With impersonation active, the session cookie is deliberately **not** deleted: it belongs to the administrator,
not to the impersonated identity. The local session is cleared in every case.`},{heading:`pitfalls`,content:`See Impersonation.`},{heading:`pitfalls`,content:"The token lives in `sessionStorage`, which is per tab. A new tab has the cookie but no token, so\n`isAuthenticated()` is `false` there while the session is alive."},{heading:`pitfalls`,content:"`hasSession()` fixes it: it finds nothing stored, asks the server, and stores what it gets."},{heading:`whats-next`,content:`Recovering an expired session, and the deadlock to avoid.`},{heading:`whats-next`,content:`The events that report failed requests, and the error classes they carry.`},{heading:`whats-next`,content:`Why two clients need distinct storage prefixes to sign out independently.`}],headings:[{id:`observing-the-session`,content:`Observing the session`},{id:`signing-out`,content:`Signing out`},{id:`logout-versus-clearsession`,content:"`logout()` versus `clearSession()`"},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#observing-the-session`,title:(0,n.jsx)(n.Fragment,{children:`Observing the session`})},{depth:2,url:`#signing-out`,title:(0,n.jsx)(n.Fragment,{children:`Signing out`})},{depth:3,url:`#logout-versus-clearsession`,title:(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(`code`,{children:`logout()`}),` versus `,(0,n.jsx)(`code`,{children:`clearSession()`})]})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,TypeTable:f}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.p,{children:`Three questions, three different answers — and picking the wrong one is how an application either asks for
credentials it already has, or navigates away when it meant to check.`}),`
`,(0,n.jsx)(f,{type:{"isAuthenticated()":{type:`boolean`,description:`Synchronous and purely local: is a token stored, or the token-less flag set? Makes no request. Answers 'do I hold something that looks like a session'.`},"hasSession()":{type:`Promise<boolean>`,description:"Asks the server when nothing is stored, and NEVER redirects. Stores the token it obtains, absorbs a request failure as 'no session', and deliberately does not emit `authenticated` — that event means a sign-in completed."},"isRedirectPending()":{type:`boolean`,description:`Is a provider redirect in flight without having established a session? The way to detect a return-from-provider that failed.`},"clearRedirectGuard()":{type:`void`,description:"Forgets the redirect loop guard, and only that: the session is untouched. Call it before `login()` to offer a retry after a failed provider sign-in. The client's `storagePrefix` is applied."}}}),`
`,(0,n.jsxs)(t.p,{children:[`Use `,(0,n.jsx)(t.code,{children:`isAuthenticated()`}),` to render, `,(0,n.jsx)(t.code,{children:`hasSession()`}),` to decide, `,(0,n.jsx)(t.code,{children:`login()`}),` to act.`]}),`
`,(0,n.jsx)(t.h2,{id:`observing-the-session`,children:`Observing the session`}),`
`,(0,n.jsx)(t.p,{children:`Six typed events cover the lifecycle. Subscribe once and the whole application can react:`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Event`}),(0,n.jsx)(t.th,{children:`Fires when`}),(0,n.jsx)(t.th,{children:`Payload`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`authenticated`})}),(0,n.jsxs)(t.td,{children:[`A sign-in completes — `,(0,n.jsx)(t.strong,{children:`or fails`})]}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`{ authenticated: boolean }`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`loggedOut`})}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`logout()`}),` finished its local cleanup, before the network call`]}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`{}`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`tokenRefreshed`})}),(0,n.jsx)(t.td,{children:`A token is stored, including the sliding refresh`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`{ token }`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`unauthorized`})}),(0,n.jsxs)(t.td,{children:[`A request came back `,(0,n.jsx)(t.code,{children:`401`}),`, just before it throws`]}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`{ endpoint, error }`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`sessionLost`})}),(0,n.jsxs)(t.td,{children:[`A `,(0,n.jsx)(t.code,{children:`401`}),` reached the caller: the session could not be recovered`]}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`{ endpoint, error, reason }`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`requestFailed`})}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.strong,{children:`Any`}),` request failed`]}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`{ endpoint, status, error }`})})]})]})]}),`
`,(0,n.jsxs)(c,{id:`session-observe`,title:`A session state the whole application can read`,children:[(0,n.jsx)(u,{value:`js`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/session-state.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { createAtomicClient } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` client`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` createAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  app: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"<your-app>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  backendUrl: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"https://<your-sinequa-server>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` stops`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // Fires on success AND failure — read the payload, do not assume.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  client.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`on`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"authenticated"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, ({ `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`authenticated`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    document.body.dataset.signedIn `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` String`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(authenticated);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }),`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // Also fires on the sliding refresh, so it is chatty by design.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  client.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`on`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"tokenRefreshed"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`debug`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"session extended"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }),`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  client.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`on`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"loggedOut"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    window.location.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`assign`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }),`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`];`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`initializeConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`login`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// Render from the local check; it is synchronous.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (client.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`isAuthenticated`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` principal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.api.principal.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`get`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"signed in as"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, principal.name);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// On teardown, so a reload does not stack handlers.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` function`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` dispose`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  for`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` stop`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` of`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` stops) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`stop`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})}),(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/app/session.service.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { DestroyRef, Injectable, inject, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SINEQUA } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "./sinequa"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`/**`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` * Mirrors the session into a signal, so templates read it synchronously and views`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` * update the moment a sign-in, a sign-out or a refresh happens.`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` */`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Injectable`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ providedIn: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"root"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` })`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SessionService`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` client`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`SINEQUA`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` signedIn`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.client.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`isAuthenticated`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`());`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  constructor`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` destroyRef`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(DestroyRef);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // Fires on success and on failure alike — read the payload.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` stopAuth`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.client.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`on`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"authenticated"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, ({ `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`authenticated`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`      this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.signedIn.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`set`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(authenticated),`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    );`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` stopOut`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.client.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`on`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"loggedOut"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.signedIn.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`set`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`));`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    destroyRef.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`onDestroy`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`      stopAuth`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`      stopOut`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    });`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  /** Asks the server only when nothing is stored, and never redirects. */`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  probe`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.client.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`hasSession`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signOut`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` logoutUrl`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.client.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`logout`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // The server may hand back a URL to finish signing out at the provider.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (logoutUrl) window.location.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`assign`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(logoutUrl);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})}),(0,n.jsx)(u,{value:`react`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/useSession.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { useEffect, useState } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "react"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { sinequa } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "./sinequa"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`/**`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:" * The session as React state. `isAuthenticated()` is synchronous, so it seeds the"})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` * initial value without a loading phase.`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` */`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` function`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` useSession`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`signedIn`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`setSignedIn`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`] `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` useState`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` sinequa.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`isAuthenticated`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`());`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  useEffect`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // Fires on success and on failure alike — read the payload.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` stopAuth`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` sinequa.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`on`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"authenticated"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, ({ `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`authenticated`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`      setSignedIn`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(authenticated),`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    );`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` stopOut`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` sinequa.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`on`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"loggedOut"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` setSignedIn`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`));`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`      stopAuth`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`      stopOut`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    };`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }, []);`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` function`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signOut`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` logoutUrl`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` sinequa.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`logout`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // The server may hand back a URL to finish signing out at the provider.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (logoutUrl) window.location.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`assign`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(logoutUrl);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { signedIn, signOut, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`probe`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` sinequa.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`hasSession`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() };`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})]}),`
`,(0,n.jsxs)(t.p,{children:[`The free-function equivalent is `,(0,n.jsx)(t.code,{children:`onAuthEvent(name, handler)`}),`, which subscribes on the default client. Both
return the unsubscribe function.`]}),`
`,(0,n.jsx)(a,{title:`A DOM event is still emitted, for compatibility`,children:(0,n.jsxs)(t.p,{children:[`An `,(0,n.jsx)(t.code,{children:`authenticated`}),` `,(0,n.jsx)(t.code,{children:`CustomEvent`}),` is dispatched on `,(0,n.jsx)(t.code,{children:`document`}),` — bubbling to `,(0,n.jsx)(t.code,{children:`window`}),` — alongside the typed
channel. Prefer `,(0,n.jsx)(t.code,{children:`on()`}),`: it is typed, and it works with no DOM at all, which the DOM event obviously cannot do in
Node, in a worker or under SSR.`]})}),`
`,(0,n.jsx)(t.h2,{id:`signing-out`,children:`Signing out`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`logout()`}),` does more than clear a token, and the order matters:`]}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 229.12099999999998 646.8000000000001" width="229.12099999999998" height="646.8000000000001" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="logout" data-to="local" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="114.56049999999999,44.900000000000006 114.56049999999999,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="local" data-to="markers" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="114.56049999999999,146.70000000000002 114.56049999999999,194.70000000000002" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="markers" data-to="guard" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="114.56049999999999,248.50000000000003 114.56049999999999,296.5" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="guard" data-to="evt" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="114.56049999999999,350.30000000000007 114.56049999999999,398.30000000000007" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="evt" data-to="net" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="114.56049999999999,435.20000000000005 114.56049999999999,483.20000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="net" data-to="url" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="114.56049999999999,537.0000000000001 114.56049999999999,585.0000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="node" data-id="logout" data-label="logout()" data-shape="stadium">
  <rect x="72.09649999999999" y="8" width="84.928" height="36.900000000000006" rx="18.450000000000003" ry="18.450000000000003" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="114.56049999999999" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">logout()</text>
</g>
<g class="node" data-id="local" data-label="clear the stored token,
emit authenticated: false" data-shape="rectangle">
  <rect x="25.4135" y="92.9" width="178.29399999999998" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="114.56049999999999" y="119.80000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="114.56049999999999" dy="-3.9000000000000012">clear the stored token,</tspan><tspan x="114.56049999999999" dy="16.900000000000002">emit authenticated: false</tspan></text>
</g>
<g class="node" data-id="markers" data-label="forget the credentials marker,
clear the redirect guard" data-shape="rectangle">
  <rect x="8" y="194.70000000000002" width="213.12099999999998" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="114.56049999999999" y="221.60000000000002" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="114.56049999999999" dy="-3.9000000000000012">forget the credentials marker,</tspan><tspan x="114.56049999999999" dy="16.900000000000002">clear the redirect guard</tspan></text>
</g>
<g class="node" data-id="guard" data-label="mark this client signed out
&lt;i&gt;in memory&lt;/i&gt;" data-shape="rectangle">
  <rect x="19.485499999999988" y="296.5" width="190.15" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="114.56049999999999" y="323.4" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="114.56049999999999" dy="-3.9000000000000012">mark this client signed out</tspan><tspan x="114.56049999999999" dy="16.900000000000002"><tspan font-style="italic">in memory</tspan></tspan></text>
</g>
<g class="node" data-id="evt" data-label="emit loggedOut" data-shape="rectangle">
  <rect x="51.719" y="398.30000000000007" width="125.68299999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="114.56049999999999" y="416.75000000000006" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">emit loggedOut</text>
</g>
<g class="node" data-id="net" data-label="delete the session cookie
&lt;i&gt;unless impersonating&lt;/i&gt;" data-shape="rectangle">
  <rect x="19.85600000000001" y="483.20000000000005" width="189.40899999999996" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="114.56049999999999" y="510.1" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="114.56049999999999" dy="-3.9000000000000012">delete the session cookie</tspan><tspan x="114.56049999999999" dy="16.900000000000002"><tspan font-style="italic">unless impersonating</tspan></tspan></text>
</g>
<g class="node" data-id="url" data-label="return the server's logoutUrl,
if it gave one" data-shape="rectangle">
  <rect x="8.741" y="585.0000000000001" width="211.63899999999998" height="53.800000000000004" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="114.56049999999999" y="611.9000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)"><tspan x="114.56049999999999" dy="-3.9000000000000012">return the server&#39;s logoutUrl,</tspan><tspan x="114.56049999999999" dy="16.900000000000002">if it gave one</tspan></text>
</g>
</svg>`,chart:`flowchart TB
  logout(["logout()"]) --> local["clear the stored token,<br/>emit authenticated: false"]
  local --> markers["forget the credentials marker,<br/>clear the redirect guard"]
  markers --> guard["mark this client signed out<br/><i>in memory</i>"]
  guard --> evt["emit loggedOut"]
  evt --> net["delete the session cookie<br/><i>unless impersonating</i>"]
  net --> url["return the server's logoutUrl,<br/>if it gave one"]`}),`
`,(0,n.jsxs)(t.p,{children:[`The returned URL is how a provider-based deployment finishes signing out at the identity provider. It is
`,(0,n.jsx)(t.code,{children:`undefined`}),` when the server did not supply one.`]}),`
`,(0,n.jsxs)(t.h3,{id:`logout-versus-clearsession`,children:[(0,n.jsx)(t.code,{children:`logout()`}),` versus `,(0,n.jsx)(t.code,{children:`clearSession()`})]}),`
`,(0,n.jsx)(t.p,{children:`They are not interchangeable, and the difference is deliberate:`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{}),(0,n.jsx)(t.th,{children:(0,n.jsx)(t.code,{children:`logout()`})}),(0,n.jsx)(t.th,{children:(0,n.jsx)(t.code,{children:`clearSession()`})})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Clears the stored token`}),(0,n.jsx)(t.td,{children:`yes`}),(0,n.jsx)(t.td,{children:`yes`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Deletes the session cookie`}),(0,n.jsx)(t.td,{children:`yes (a request)`}),(0,n.jsx)(t.td,{children:`no`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Forgets the credentials marker`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.strong,{children:`yes`})}),(0,n.jsx)(t.td,{children:`no`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Clears the provider redirect guard`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.strong,{children:`yes`})}),(0,n.jsx)(t.td,{children:`no`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Marks the client signed out`}),(0,n.jsx)(t.td,{children:`yes`}),(0,n.jsx)(t.td,{children:`no`})]})]})]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`clearSession()`}),` also runs as a pre-flight reset immediately before every `,(0,n.jsx)(t.code,{children:`login()`}),`. That is why it must not
touch the last two: clearing the redirect guard there would defeat the loop protection, and forgetting the
marker would make an ambiguous mode unresolvable.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`A late 401 signing the user back in`,children:[(0,n.jsxs)(t.p,{children:[`An application does not stop the instant "sign out" is clicked: a view being torn down, a save already in
flight, a telemetry event — all reach the server moments later, on a cookie that was just deleted, and answer
`,(0,n.jsx)(t.code,{children:`401`}),`.`]}),(0,n.jsxs)(t.p,{children:[`From a deliberate `,(0,n.jsx)(t.code,{children:`logout()`}),` until the next successful sign-in, session recovery is `,(0,n.jsx)(t.strong,{children:`refused`}),` for that client.
The `,(0,n.jsx)(t.code,{children:`401`}),` still reaches its caller unchanged; only the repair is declined. A reload starts over, and two clients
on one page sign out independently.`]}),(0,n.jsx)(t.p,{children:`You get this for free. It is worth knowing so the refused recovery does not look like a bug.`})]}),(0,n.jsxs)(r,{title:`Using hasSession() to render`,children:[(0,n.jsx)(t.p,{children:`It is a promise, and it may make a request. Calling it from a template or a render function issues a request per
render.`}),(0,n.jsxs)(t.p,{children:[`Render from `,(0,n.jsx)(t.code,{children:`isAuthenticated()`}),`, which is synchronous and local, and keep `,(0,n.jsx)(t.code,{children:`hasSession()`}),` for start-up decisions.`]})]}),(0,n.jsxs)(r,{title:"Waiting for `authenticated` after hasSession()",children:[(0,n.jsxs)(t.p,{children:[`It never comes. `,(0,n.jsx)(t.code,{children:`hasSession()`}),` deliberately does not emit it, because that event means "a sign-in completed",
not "a session exists". A probe that finds a live session has completed no sign-in.`]}),(0,n.jsx)(t.p,{children:`Read its return value.`})]}),(0,n.jsx)(r,{title:"Assuming `authenticated` means success",children:(0,n.jsxs)(t.p,{children:[`It fires on failure too, with `,(0,n.jsx)(t.code,{children:`authenticated: false`}),` — a refused password, a failed handshake. A handler that
treats the event itself as success signs the user in on every failure.`]})}),(0,n.jsxs)(r,{title:`logout() leaves the cookie when impersonating`,children:[(0,n.jsxs)(t.p,{children:[`With impersonation active, the session cookie is deliberately `,(0,n.jsx)(t.strong,{children:`not`}),` deleted: it belongs to the administrator,
not to the impersonated identity. The local session is cleared in every case.`]}),(0,n.jsxs)(t.p,{children:[`See `,(0,n.jsx)(t.a,{href:`/atomic/users/impersonation`,children:`Impersonation`}),`.`]})]}),(0,n.jsxs)(r,{title:`A duplicated tab looks signed out`,children:[(0,n.jsxs)(t.p,{children:[`The token lives in `,(0,n.jsx)(t.code,{children:`sessionStorage`}),`, which is per tab. A new tab has the cookie but no token, so
`,(0,n.jsx)(t.code,{children:`isAuthenticated()`}),` is `,(0,n.jsx)(t.code,{children:`false`}),` there while the session is alive.`]}),(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`hasSession()`}),` fixes it: it finds nothing stored, asks the server, and stores what it gets.`]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Handling a 401`,href:`/atomic/auth/handling-401`,children:(0,n.jsx)(t.p,{children:`Recovering an expired session, and the deadlock to avoid.`})}),(0,n.jsx)(o,{title:`Errors`,href:`/atomic/core/errors`,children:(0,n.jsx)(t.p,{children:`The events that report failed requests, and the error classes they carry.`})}),(0,n.jsx)(o,{title:`Multiple backends`,href:`/atomic/integration/multiple-backends`,children:(0,n.jsx)(t.p,{children:`Why two clients need distinct storage prefixes to sign out independently.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};