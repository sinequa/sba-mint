# Session lifecycle (/atomic/auth/session)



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
      &#x22;Asks the server when nothing is stored, and NEVER redirects. Stores the token it obtains, absorbs a request failure as 'no session', and deliberately does not emit `authenticated` — that event means a sign-in completed.&#x22;,
  },
  &#x22;isRedirectPending()&#x22;: {
    type: &#x22;boolean&#x22;,
    description:
      &#x22;Is a provider redirect in flight without having established a session? The way to detect a return-from-provider that failed.&#x22;,
  },
  &#x22;clearRedirectGuard()&#x22;: {
    type: &#x22;void&#x22;,
    description:
      &#x22;Forgets the redirect loop guard, and only that: the session is untouched. Call it before `login()` to offer a retry after a failed provider sign-in. The client's `storagePrefix` is applied.&#x22;,
  },
}"
/>

Use `isAuthenticated()` to render, `hasSession()` to decide, `login()` to act.

## Observing the session [#observing-the-session]

Six typed events cover the lifecycle. Subscribe once and the whole application can react:

| Event            | Fires when                                                     | Payload                       |
| ---------------- | -------------------------------------------------------------- | ----------------------------- |
| `authenticated`  | A sign-in completes — **or fails**                             | `{ authenticated: boolean }`  |
| `loggedOut`      | `logout()` finished its local cleanup, before the network call | `{}`                          |
| `tokenRefreshed` | A token is stored, including the sliding refresh               | `{ token }`                   |
| `unauthorized`   | A request came back `401`, just before it throws               | `{ endpoint, error }`         |
| `sessionLost`    | A `401` reached the caller: the session could not be recovered | `{ endpoint, error, reason }` |
| `requestFailed`  | **Any** request failed                                         | `{ endpoint, status, error }` |

<CodeSample id="session-observe" title="A session state the whole application can read">
  <Lang value="js">
    ```ts title="src/session-state.ts"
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
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/session.service.ts"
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
    ```
  </Lang>

  <Lang value="react">
    ```tsx title="src/useSession.ts"
    import { useEffect, useState } from "react";
    import { sinequa } from "./sinequa";

    /**
     * The session as React state. `isAuthenticated()` is synchronous, so it seeds the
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
    ```
  </Lang>
</CodeSample>

The free-function equivalent is `onAuthEvent(name, handler)`, which subscribes on the default client. Both
return the unsubscribe function.

<Callout title="A DOM event is still emitted, for compatibility">
  An `authenticated` `CustomEvent` is dispatched on `document` — bubbling to `window` — alongside the typed
  channel. Prefer `on()`: it is typed, and it works with no DOM at all, which the DOM event obviously cannot do in
  Node, in a worker or under SSR.
</Callout>

## Signing out [#signing-out]

`logout()` does more than clear a token, and the order matters:

```mermaid
flowchart TB
  logout(["logout()"]) --> local["clear the stored token,<br/>emit authenticated: false"]
  local --> markers["forget the credentials marker,<br/>clear the redirect guard"]
  markers --> guard["mark this client signed out<br/><i>in memory</i>"]
  guard --> evt["emit loggedOut"]
  evt --> net["delete the session cookie<br/><i>unless impersonating</i>"]
  net --> url["return the server's logoutUrl,<br/>if it gave one"]
```

The returned URL is how a provider-based deployment finishes signing out at the identity provider. It is
`undefined` when the server did not supply one.

### `logout()` versus `clearSession()` [#logout-versus-clearsession]

They are not interchangeable, and the difference is deliberate:

|                                    | `logout()`      | `clearSession()` |
| ---------------------------------- | --------------- | ---------------- |
| Clears the stored token            | yes             | yes              |
| Deletes the session cookie         | yes (a request) | no               |
| Forgets the credentials marker     | **yes**         | no               |
| Clears the provider redirect guard | **yes**         | no               |
| Marks the client signed out        | yes             | no               |

`clearSession()` also runs as a pre-flight reset immediately before every `login()`. That is why it must not
touch the last two: clearing the redirect guard there would defeat the loop protection, and forgetting the
marker would make an ambiguous mode unresolvable.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A late 401 signing the user back in">
    An application does not stop the instant "sign out" is clicked: a view being torn down, a save already in
    flight, a telemetry event — all reach the server moments later, on a cookie that was just deleted, and answer
    `401`.

    From a deliberate `logout()` until the next successful sign-in, session recovery is **refused** for that client.
    The `401` still reaches its caller unchanged; only the repair is declined. A reload starts over, and two clients
    on one page sign out independently.

    You get this for free. It is worth knowing so the refused recovery does not look like a bug.
  </Accordion>

  <Accordion title="Using hasSession() to render">
    It is a promise, and it may make a request. Calling it from a template or a render function issues a request per
    render.

    Render from `isAuthenticated()`, which is synchronous and local, and keep `hasSession()` for start-up decisions.
  </Accordion>

  <Accordion title="Waiting for `authenticated` after hasSession()">
    It never comes. `hasSession()` deliberately does not emit it, because that event means "a sign-in completed",
    not "a session exists". A probe that finds a live session has completed no sign-in.

    Read its return value.
  </Accordion>

  <Accordion title="Assuming `authenticated` means success">
    It fires on failure too, with `authenticated: false` — a refused password, a failed handshake. A handler that
    treats the event itself as success signs the user in on every failure.
  </Accordion>

  <Accordion title="logout() leaves the cookie when impersonating">
    With impersonation active, the session cookie is deliberately **not** deleted: it belongs to the administrator,
    not to the impersonated identity. The local session is cleared in every case.

    See [Impersonation](/atomic/users/impersonation).
  </Accordion>

  <Accordion title="A duplicated tab looks signed out">
    The token lives in `sessionStorage`, which is per tab. A new tab has the cookie but no token, so
    `isAuthenticated()` is `false` there while the session is alive.

    `hasSession()` fixes it: it finds nothing stored, asks the server, and stores what it gets.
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
