# Handling a 401 (/atomic/auth/handling-401)



A session that expires while the user was idle surfaces as a `401` on their next action. Without a hook that
`401` simply reaches the caller — the historical behaviour, and a perfectly valid choice. With one, the request
is repaired and replayed, and the user notices nothing.

This replaces the HTTP error interceptor that framework integrations used to implement.

```ts title="the hook" partial
client.configure({
  auth: {
    ...client.config.auth,
    recoverFromUnauthorized: async ({ endpoint, error }) => {
      // Return true once the session is usable again.
      return client.auth.hasSession();
    },
  },
});
```

## What the library does with it [#what-the-library-does-with-it]

```mermaid
flowchart TB
  r401(["a request answers 401"]) --> nr{"noRecovery<br/>on this request?"}
  nr -->|"yes"| throw1["throw — no sessionLost:<br/>this 401 is an answer, not a session loss"]
  nr -->|"no"| out{"deliberately<br/>signed out?"}
  out -->|"yes"| throw2["throw — no sessionLost:<br/>do not reopen a session the user closed"]
  out -->|"no"| hook{"a recovery hook?"}
  hook -->|"no"| throw3["sessionLost (noHook),<br/>then throw UnauthorizedError"]
  hook -->|"yes"| invoke["invoke it — once per client,<br/>shared by concurrent 401s"]
  invoke -->|"true"| replay["replay the request ONCE,<br/>with the refreshed CSRF token"]
  invoke -->|"false or throws"| throw4["sessionLost (refused),<br/>then throw the original error"]
  replay -->|"401 again"| throw5["sessionLost (replayUnauthorized),<br/>then throw"]
```

Four guarantees worth relying on:

* **The request is replayed exactly once.** An endpoint that keeps failing cannot loop.
* **Concurrent 401s share one recovery.** Three requests failing together produce one hook call and three
  requests waiting on the same verdict.
* **A hook that throws counts as `false`.** The original `401` is never masked by a failure inside your hook.
* **Without a hook, nothing changes.** One round trip, the error surfaces, exactly as before.

## Telling the user the session is gone [#telling-the-user-the-session-is-gone]

`unauthorized` fires the moment a `401` is read — **before** the hook gets its chance. A "your session has
expired" message hung on it therefore shows up even when the hook repairs the session silently and the replayed
request succeeds, which is the normal case in SSO.

`sessionLost` is the event for that message. It fires only when an `UnauthorizedError` actually reaches the
caller, just before it is thrown — and never for a `401` that was recovered. It fires **once per lost
session**, not once per request: a burst of requests failing together announces it for the first one only. It
is re-armed once the session is shown alive again: a successful sign-in, your hook returning `true`, or a
request **sent after** the announcement that succeeds. A request sent before the expiry, whose `200` lands while
the burst fails, proves nothing and does not make the same loss announce twice. And a `401` that was not a lost
session (an endpoint refusing on its own grounds) does not silence the session's real expiry later.

It never fires for:

* a `noRecovery` request — a sign-in whose credentials were refused, the auto-authentication probe of a visitor
  not signed in yet, a logout, an audit event. That `401` is an answer, which its caller handles;
* a request trailing behind a deliberate `logout()` — the user closed the session, nothing was lost;
* a request whose `signal` was aborted.

Its `reason` says why the `401` stood:

| `reason`             | The `401` stood because                                                |
| -------------------- | ---------------------------------------------------------------------- |
| `noHook`             | No `recoverFromUnauthorized` is configured                             |
| `refused`            | The hook returned `false` or threw                                     |
| `replayUnauthorized` | The hook reported success, but the replayed request was rejected again |

```ts title="a session-expired message that survives a silent recovery" partial
client.auth.on("sessionLost", () => {
  showSessionExpired(); // your own UI — fired once per lost session, not once per request
});
```

`unauthorized` and `requestFailed` are unchanged: they still fire for every `401`, the replayed one included.

## A hook that works [#a-hook-that-works]

<CodeSample id="recovery-hook" title="Repair the session, and replay">
  <Lang value="js">
    ```ts title="src/session-recovery.ts"
    import { createAtomicClient } from "@sinequa/atomic";

    export const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    client.configure({
      auth: {
        // Spread: configure() replaces a nested object wholesale.
        ...client.config.auth,

        recoverFromUnauthorized: async ({ endpoint }) => {
          console.debug("recovering the session for", endpoint);

          // hasSession() never redirects, and its own requests carry noRecovery — so
          // this cannot re-enter the recovery it was called from.
          if (await client.auth.hasSession()) return true;

          // No session to recover. For an ambient or provider deployment, login() can
          // re-establish one; in credentials mode it returns false and the form takes over.
          return client.auth.login().catch(() => false);
        },
      },
    });

    await client.initializeConfig();
    await client.auth.login();
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/sinequa.ts"
    import { InjectionToken, inject, provideAppInitializer } from "@angular/core";
    import { type AtomicClient, createAtomicClient } from "@sinequa/atomic";

    export const SINEQUA = new InjectionToken<AtomicClient>("Sinequa client", {
      factory: () =>
        createAtomicClient({
          app: "<your-app>",
          backendUrl: "https://<your-sinequa-server>",
        }),
    });

    export function provideSinequa() {
      return provideAppInitializer(async () => {
        const client = inject(SINEQUA);

        client.configure({
          auth: {
            // Spread: configure() replaces a nested object wholesale.
            ...client.config.auth,

            recoverFromUnauthorized: async () => {
              // Never redirects, and its own requests are exempt from recovery — so it
              // cannot re-enter the hook it was called from.
              if (await client.auth.hasSession()) return true;
              return client.auth.login().catch(() => false);
            },
          },
        });

        await client.initializeConfig();
        await client.auth.login();
      });
    }
    ```
  </Lang>

  <Lang value="react">
    ```ts title="src/sinequa.ts"
    import { createAtomicClient } from "@sinequa/atomic";

    export const sinequa = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    sinequa.configure({
      auth: {
        // Spread: configure() replaces a nested object wholesale.
        ...sinequa.config.auth,

        recoverFromUnauthorized: async () => {
          // Never redirects, and its own requests are exempt from recovery — so it
          // cannot re-enter the hook it was called from.
          if (await sinequa.auth.hasSession()) return true;
          return sinequa.auth.login().catch(() => false);
        },
      },
    });

    export const ready = (async () => {
      await sinequa.initializeConfig();
      await sinequa.auth.login();
    })();
    ```
  </Lang>
</CodeSample>

## The deadlock, and why `noRecovery` exists [#the-deadlock-and-why-norecovery-exists]

Wire the hook to your own sign-in and the naive version hangs at start-up. Here is the cycle:

```mermaid
flowchart LR
  signin["sign-in in flight"] --> req["it issues its own requests<br/><i>CSRF, probe, webtoken, logout</i>"]
  req --> r401["one answers 401"]
  r401 --> hook["the recovery hook runs"]
  hook --> reenter["it calls the sign-in —<br/>already in flight"]
  reenter --> pending["it returns that pending promise"]
  pending --> wait["which cannot settle until<br/>the request completes"]
  wait --> req
```

Nothing rejects. The caller waits forever — in an Angular application, the initializer never settles and the
page stays blank with an empty console.

The library breaks the cycle by marking its own sign-in requests `noRecovery`. Their `401` **is** the answer —
no session, credentials refused, no auto-authentication — never a session to repair:

| Request                                 | Why it is exempt                                                |
| --------------------------------------- | --------------------------------------------------------------- |
| `security.webtoken`                     | A wrong password must surface as an error, not trigger a repair |
| `challenge?action=getCsrfToken`         | Its `401` means "no session", which is what was asked           |
| The auto-authentication probe           | Its `401` is the negative result being tested for               |
| `challenge?action=deleteWebTokenCookie` | Signing out                                                     |
| `Audit.notify`                          | Fire-and-forget telemetry; its `401` was never a session        |

**Set it on your own requests too**, on anything that participates in establishing a session — in particular a
session probe called from inside your own hook:

```ts title="a probe that cannot re-enter" partial
// fetchPrincipal accepts request options, so a probe can opt out explicitly.
const principal = await client.api.principal.get({ noRecovery: true });
```

`noRecovery` is available on every HTTP helper. See [The HTTP layer](/atomic/integration/http-layer).

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The application hangs at start-up with an empty console">
    The deadlock above. Your hook re-enters a sign-in that is already in flight, and both wait on each other.

    Use `hasSession()` inside the hook — its own requests are exempt — or mark your probe `noRecovery: true`. Never
    call the same sign-in function the hook was reached from without a guard.
  </Accordion>

  <Accordion title="A recovered request loses its body or its headers">
    It should not: the replay reuses the original request, with only the `Sinequa-csrf-token` header refreshed. If
    you are seeing otherwise, check that you are not passing a consumed stream as a body — a `ReadableStream` cannot
    be replayed, which is a limitation of the platform rather than of this library.
  </Accordion>

  <Accordion title="Recovery is refused right after a sign-out">
    By design. From a deliberate `logout()` until the next successful sign-in, the hook is not called — otherwise a
    request still in flight when the user clicked "sign out" would reopen the session they just closed.

    The `401` still reaches its caller, without a `sessionLost`. A reload starts over.

    The same holds for a hook that calls `logout()` itself before sending the user to a login page: from that
    moment the session counts as deliberately closed, and the requests waiting on that recovery announce nothing.
    The library cannot tell it apart from a user clicking "sign out" while the recovery runs. Show your message
    from the hook in that case.
  </Accordion>

  <Accordion title="A session-expired message although the session was recovered">
    The message is wired to `unauthorized`, which fires as soon as the `401` is read, before the hook runs. Wire it to
    `sessionLost` instead: it fires only when the `401` reaches the caller. See
    [Telling the user the session is gone](#telling-the-user-the-session-is-gone).
  </Accordion>

  <Accordion title="A provider redirect loop after wiring the hook">
    The hook signs in; in `oauth` or `saml` mode signing in redirects. If the provider sends the user back without a
    usable session, the next `401` would redirect again — which is what the loop guard prevents, and why it is not
    consumed when it fires.

    If you see the guard's error, the problem is the callback's origin, not the hook. See
    [OAuth and SAML](/atomic/auth/oauth-saml).
  </Accordion>

  <Accordion title="A session-expired message flashes before the provider redirect">
    The hook started a redirect to the identity provider, then returned `false`. That is a refusal: the `401`
    reaches its caller and `sessionLost` fires while the page is leaving.

    Do not work around it with a hook that never settles: if the navigation does not happen (a "Leave site?"
    prompt the user dismisses, a blocked URL), every later `401` waits on that recovery forever and the
    application freezes. Mark the redirect instead, and let the message handler skip it:

    ```ts title="ignore the loss announced while redirecting" partial
    let redirecting = false;

    // in the hook, just before navigating to the identity provider:
    redirecting = true;
    // Still here a few seconds later: the navigation did not happen, so the next loss must show the
    // message again. Reset from the hook, not the handler: the event may not fire at all.
    setTimeout(() => (redirecting = false), 5_000);

    client.auth.on("sessionLost", () => {
      if (redirecting) return; // the page is leaving for the identity provider
      showSessionExpired();
    });
    ```
  </Accordion>

  <Accordion title="Configuring the hook by assigning auth wholesale">
    `configure({ auth: { recoverFromUnauthorized } })` **replaces** the whole `auth` object, dropping any
    `timeoutMs`, `storage`, `logger` or `fetch` you had configured.

    Spread the existing value, as all three examples do.
  </Accordion>

  <Accordion title="Expecting the hook to run for every failed request">
    It runs for `401` only. For anything else — 403, 404, 500, a timeout — use the `requestFailed` event to observe,
    and handle it at the call site. See [Errors](/atomic/core/errors).
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Session lifecycle" href="/atomic/auth/session">
    The events, and what logout() clears that clearSession() does not.
  </Card>

  <Card title="The HTTP layer" href="/atomic/integration/http-layer">
    noRecovery and the other per-request options.
  </Card>

  <Card title="Errors" href="/atomic/core/errors">
    Everything that is not a 401.
  </Card>
</Cards>
