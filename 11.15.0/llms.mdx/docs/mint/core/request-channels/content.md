# Request channels (/mint/core/request-channels)



Every HTTP request in Mint leaves by one of two channels, and they share almost nothing. Knowing which
one a call uses answers most questions about it: whether an interceptor applies, whether a failure
raises a toast, whether an audit record is enriched, and — under SPFx — how it authenticates.

## The two channels [#the-two-channels]

<TypeTable
  type="{
  &#x22;The atomic client&#x22;: {
    type: &#x22;fetch, or an adapter&#x22;,
    description:
      &#x22;Used by @sinequa/atomic and every service in @sinequa/atomic-angular. It sets CSRF, the bearer token and the impersonation headers itself. Under SPFx it swaps its transport for an adapter — see the pitfalls.&#x22;
  },
  &#x22;Angular HttpClient&#x22;: {
    type: &#x22;five interceptors&#x22;,
    description:
      &#x22;Used by @sinequa/agent and Mint's Transloco loaders. Everything it does is in the interceptor chain below.&#x22;
  }
}"
/>

The disjunction is verifiable rather than intended: &#x2A;*not one service in `@sinequa/atomic-angular`
injects `HttpClient`**. They all inject the client instead. And Mint's own comment beside the providers
gives the consequence — *one toast, not two* — which is why both error mechanisms can be registered at
once without doubling up.

## The interceptor chain [#the-interceptor-chain]

Five, in this order. **Mint writes none of them** in the standard build.

```mermaid
flowchart TD
  A["bodyInterceptorFn"] --> B["authInterceptorFn"]
  B --> C["auditInterceptorFn"]
  C --> D["errorInterceptorFn"]
  D --> E["toastInterceptorFn"]
  E --> F["the backend"]
```

| Interceptor | What it does                                                                                                                                          |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `body`      | adds the UI language to the request body; skips `GET` and `HEAD`                                                                                      |
| `auth`      | sets the CSRF token when there is one, the bearer, the impersonation headers, `withCredentials` — and **recaptures the CSRF token from the response** |
| `audit`     | acts only on `api/v1` requests carrying an audit record                                                                                               |
| `error`     | the 401 retry, guarded so it can only fire once per request                                                                                           |
| `toast`     | the last one, so its `next` is the backend                                                                                                            |

The SPFx build inserts a sixth — an AAD authentication interceptor, **after** `auth`. That one is Mint's
own, and it does no error handling.

## Recovering from a 401 [#recovering-from-a-401]

Two mechanisms, one per channel, both designed to avoid the same deadlock.

The client side installs a hook at bootstrap that **refuses** to recover when a sign-in is already in
flight, or when the failing endpoint is the audit notification. The `HttpClient` side uses a context
token so a request is retried exactly once.

<Callout title="Why the audit endpoint is excluded from recovery">
  A 401 on an audit call right after a sign-out would have re-authenticated the user into the login form
  they had just left. The library marks that endpoint as non-recoverable for exactly that reason.
</Callout>

## Which failures the user hears about [#which-failures-the-user-hears-about]

**Four statuses, on both channels: 400, 403, 500, 503.**

Everything else is silent everywhere — &#x2A;*404, 429, 502, 504 and a network failure with no status at all
produce no toast on either channel.** That is worth knowing before concluding that an error is being
swallowed by your own code.

## Endpoints that are deliberately silent [#endpoints-that-are-deliberately-silent]

<TypeTable
  type="{
  &#x22;api/v1/preview&#x22;: {
    type: &#x22;silent on every status&#x22;,
    description:
      &#x22;Silenced in both mechanisms. The test sits inside the four-status branch, so \&#x22;every status\&#x22; follows from everything else already being silent rather than from a rule of its own.&#x22;
  },
  &#x22;api/v2/user-profile, on 400 only&#x22;: {
    type: &#x22;silent&#x22;,
    description: &#x22;That status is the expected \&#x22;no profile yet\&#x22; answer.&#x22;
  },
  &#x22;api/v1/audit.notify&#x22;: {
    type: &#x22;excluded from RECOVERY, not from notification&#x22;,
    description:
      &#x22;Both interceptors exclude it — and it never reaches them, being posted through the atomic client. That channel's silence list names only the two endpoints above, so a 400, 403, 500 or 503 on an audit call DOES raise a toast. What the exclusion really buys is the 401 behaviour below.&#x22;
  }
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A latent double-request bug in the toast interceptor">
    Worth knowing before you route anything new through this channel. The interceptor's "stay silent" branch
    does `return next(request)` **from inside the catch** — which re-subscribes the request rather than just
    skipping the toast. Being last in the chain, its `next` is the backend, so that is a second real request.

    **Not reachable today.** The endpoint it names, `api/v2/user-profile`, is fetched through the atomic
    client, so it never passes through this interceptor at all. The mechanism that actually silences it is the
    other one, whose equivalent branch does a plain return.
  </Accordion>

  <Accordion title="An empty error body throws a `TypeError` from inside the interceptor">
    The same interceptor destructures the error payload without a guard, and an error response with no body
    has a `null` payload. The caller receives a `TypeError` instead of the HTTP error, and no toast appears.
  </Accordion>

  <Accordion title="Overriding `window.fetch` to observe traffic sees nothing under SPFx">
    A legitimate technique on the standard build: the client's default transport resolves the global `fetch`
    late, so it can be replaced before bootstrap.

    Under SPFx it is useless. Once the AAD client is initialised, the client swaps to an adapter and its
    requests never touch `fetch` again. Any tutorial built on that override needs this caveat.
  </Accordion>

  <Accordion title="The same failure is worded two different ways">
    For an identical 500, the `HttpClient` path titles the toast with the status text while the client path
    titles it `Error 500`. Same fault, two labels, depending only on which channel made the call.
  </Accordion>

  <Accordion title="A missing translation file is completely silent">
    The Transloco loader catches and returns an empty object. So the interface renders raw keys —
    `pageTitle.search` — with nothing to signal it.

    With one asymmetry worth knowing: a **500** on that file does raise a toast, because the toast
    interceptor runs first. A **404** raises nothing, since 404 is not in the four statuses above.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Errors" href="/mint/core/errors">
    What happens to a failure once it leaves this chain — and everything that never enters it.
  </Card>

  <Card title="Configuration and state" href="/mint/core/configuration">
    Where the backend URL and the credentials these channels use come from.
  </Card>
</Cards>
