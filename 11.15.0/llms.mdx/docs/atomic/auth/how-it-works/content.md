# How it works (/atomic/auth/how-it-works)



Read this once and every mode-specific page becomes shorter. Four server endpoints and one response header
account for the entire authentication layer.

## The pieces [#the-pieces]

| Endpoint                              | What it does                                                                |
| ------------------------------------- | --------------------------------------------------------------------------- |
| `api/v1/security.webtoken`            | Trades credentials, or a configured token, for a session                    |
| `api/v1/challenge`                    | Fetches a CSRF token for an existing session, or deletes the session cookie |
| `api/v1/security.oauth` · `.saml`     | Returns the URL to redirect the browser to                                  |
| Response header `sinequa-jwt-refresh` | Present on **any** response: a refreshed CSRF token                         |

## Signing in produces two things [#signing-in-produces-two-things]

```mermaid
sequenceDiagram
  participant App as Your application
  participant Srv as Sinequa server
  App->>Srv: POST security.webtoken (user, password)
  Srv-->>App: Set-Cookie JWT, HttpOnly — body carries csrfToken
  Note over App: the JWT is never readable by JavaScript
  App->>Srv: POST api/v1/query, with Sinequa-csrf-token
  Srv-->>App: 200 + header sinequa-jwt-refresh
  Note over App: any response may refresh the token
```

Two consequences shape everything else:

* **The JWT lives in an HTTP-only cookie.** Your code cannot read it, and does not need to. This is why requests
  are sent with `credentials: "include"` and why a cross-origin deployment needs CORS configured *with*
  credentials.
* **What the library stores is the CSRF token**, sent back as the `Sinequa-csrf-token` header. That is what
  `getToken()` returns — not the JWT, despite what some older names suggest.

<Callout title="Why the cookie matters even in bearer mode">
  An `<iframe>` showing a document preview, an `<img>` thumbnail, a download link — none of them can carry an
  `Authorization` header. They authenticate with the cookie or not at all. That is why even token-based sign-in
  tries to obtain a session cookie; see [Bearer token](/atomic/auth/bearer).
</Callout>

## The sliding refresh [#the-sliding-refresh]

Any response may carry `sinequa-jwt-refresh`. When it does and the value differs from the current one, the library
stores it as the CSRF token, replaces the bearer too (`AuthMode.bearer` or the legacy `bearerToken`), and
emits `tokenRefreshed`. A repeated, identical value is ignored. An active user therefore never sees the session expire: each request pushes the expiry
forward.

The corollary is the failure you *will* see: a session that expires while the user was **idle**, surfacing as a
`401` on their next action. Recovering from that is [Handling a 401](/atomic/auth/handling-401).

## The two probes, and why they are different [#the-two-probes-and-why-they-are-different]

This distinction explains most of the mode-specific behaviour, and it is not obvious:

<TypeTable
  type="{
  &#x22;getCsrfToken()&#x22;: {
    type: &#x22;GET challenge?action=getCsrfToken&suppressErrors=true&#x22;,
    description:
      &#x22;Asks for a token if a session already exists. `suppressErrors` tells the server explicitly NOT to run its authentication challenge — so this can never establish a session. A 200 with no token means 'no session', not an error.&#x22;,
  },
  &#x22;tryAutoAuthentication()&#x22;: {
    type: &#x22;GET api/v1/principal (the configured probeEndpoint)&#x22;,
    description:
      &#x22;Hits a protected endpoint WITHOUT suppressing the challenge — which is what makes Windows integrated auth or a reverse proxy actually authenticate. This is the SSO handshake. Never throws: a failure is reported as false.&#x22;,
  },
}"
/>

Ambient SSO only authenticates on the second one. A sign-in that used the first and concluded "not
authenticated" is how a token-less SSO session used to become unrecoverable.

## What `login()` does [#what-login-does]

One function, three branches, in this order:

```mermaid
flowchart TB
  login(["login(credentials?)"]) --> c{"credentials passed?"}
  c -->|"yes"| form["post security.webtoken<br/>store the CSRF token"]
  c -->|"no"| b{"mode is bearer?"}
  b -->|"yes"| bearer["exchange the token for a cookie,<br/>then validate the token itself"]
  b -->|"no"| probe["hasSession(): stored token,<br/>else getCsrfToken()"]
  probe -->|"session found"| done["resolve the mode, emit authenticated"]
  probe -->|"none"| switch{"mode"}
  switch -->|"credentials"| falseR["return false —<br/>the form takes over"]
  switch -->|"oauth · saml"| redirect["redirect to the provider<br/><i>the page is left</i>"]
  switch -->|"sso"| ambient["tryAutoAuthentication()"]
  switch -->|"unknown"| ambient2["tryAutoAuthentication(),<br/>then fall back to credentials"]
```

Note what `login()` returns in each case, because it is not uniform:

| Situation                          | Result                                          |
| ---------------------------------- | ----------------------------------------------- |
| Session already present            | `true`                                          |
| Credentials accepted               | `true`                                          |
| Credentials refused                | **throws** `UnauthorizedError`                  |
| `credentials` mode, no arguments   | `false` — render the form                       |
| `oauth`/`saml`, no session         | navigates away; `false` if it did not           |
| `sso`, handshake failed            | `false`, and the mode is left alone             |
| `bearer`, token missing or refused | **throws** — there is no fallback screen for it |

## Where the session is kept [#where-the-session-is-kept]

| What                      | Where                                                | Why it matters                                                     |
| ------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------ |
| The JWT                   | An HTTP-only cookie                                  | Invisible to your code; carries `<iframe>` and `<img>` requests    |
| The CSRF token            | `sessionStorage`, under the client's `storagePrefix` | Cleared by closing the tab                                         |
| "Authenticated, no token" | `sessionStorage`                                     | Token-less ambient SSO has no token to check, so a flag stands in  |
| "Last sign-in was a form" | `localStorage`                                       | Shared across tabs of an origin; used to resolve an ambiguous mode |

All keys are prefixed by the client's `storagePrefix`, which is what lets two clients on one page keep separate
sessions. See [Multiple backends](/atomic/integration/multiple-backends).

<Callout type="warn" title="Storage is injectable, and that is not just for tests">
  `auth.storage` accepts your own implementation, and the library falls back to an in-memory store when
  `window` is absent. That is what makes it work in Node, in a worker, and in SSR — and what makes tests
  deterministic without mocking modules.
</Callout>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="getToken() returns the CSRF token, not the JWT">
    The name predates the design. `getJWToken` — now deprecated in favour of `requestWebTokenSession` — was named
    for the JWT it *requests*, while what it returns is the accompanying CSRF token. The JWT itself is in a cookie
    your code cannot read.
  </Accordion>

  <Accordion title="isAuthenticated() is synchronous and purely local">
    It reads the stored token and the token-less flag. It makes no request, so it answers "do I hold something that
    looks like a session", not "is my session still valid on the server".

    For the latter, use `hasSession()`, which asks the server when nothing is stored — and never redirects. See
    [Session lifecycle](/atomic/auth/session).
  </Accordion>

  <Accordion title="A 200 with no token is a normal answer">
    `getCsrfToken()` passes `suppressErrors=true`, so with no session the server answers `200` and no token rather
    than an error. The library reads that as "no session". A network failure, by contrast, is a real failure — and
    `hasSession()` absorbs even that as "no session" so a connectivity blip cannot report a live session.
  </Accordion>

  <Accordion title="Session storage means a new tab starts unauthenticated">
    The CSRF token is kept in `sessionStorage`, which is per-tab. A duplicated tab has the cookie but not the
    token — so `isAuthenticated()` is `false` there while the session is very much alive.

    `hasSession()` handles it: it finds no stored token, asks the server, gets one, and stores it.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Session lifecycle" href="/atomic/auth/session">
    isAuthenticated, hasSession, logout, and the events.
  </Card>

  <Card title="Handling a 401" href="/atomic/auth/handling-401">
    The recovery hook, and the requests that must never use it.
  </Card>

  <Card title="Auto-detection" href="/atomic/auth/auto-detect">
    How an unresolved mode becomes a real one.
  </Card>
</Cards>
