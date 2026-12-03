# Errors (/mint/core/errors)



There is &#x2A;*no Angular `ErrorHandler`** in Mint, and none in the library either. So any uncaught
exception — a template, an effect, a computed, a floating promise rejection — ends as a `console.error`
and nothing more. Under zoneless change detection, that is also the path for every failure in the
reactive graph.

Everything the user hears about is therefore deliberate, and this page is about which failures made the
cut.

## How a notification reaches the screen [#how-a-notification-reaches-the-screen]

Not through a service. Through a &#x2A;*DOM `CustomEvent`**.

```mermaid
flowchart TD
  A["notify.error and friends, 23 call sites in Mint"] --> B["dispatchEvent, a notification event"]
  B --> C["one window listener, installed eagerly"]
  C --> D["toast, from sonner-a11y"]
  E["the agent library"] --> F["a local ngx-sonner shim"]
  F --> D
```

The listener is installed as an **environment** initialiser, on purpose: nothing must be able to fail
before the channel that reports failures exists.

There is no type-to-toast mapping — the event's `type` indexes the toast library directly, which is what
makes the compiler check that the options line up.

<Callout type="warn" title="A second path bypasses `notify` entirely">
  `@sinequa/agent` imports `toast` from `ngx-sonner`, which in this repository is a **local shim** mapping
  that API onto `sonner-a11y`. So the agent raises toasts — about twenty call sites — **without going
  through the CustomEvent**.

  Same toaster, same configuration, but invisible to anything listening for `notify`. Worth knowing before
  concluding that a toast came from the application.
</Callout>

`richColors` is mandatory in that configuration: without it the library paints everything neutral and the
severity tokens in the toast bridge are inert.

## What the user hears about [#what-the-user-hears-about]

**Four statuses, on both request channels: 400, 403, 500, 503.**

Everything else is silent everywhere — **404, 429, 502, 504 and a network failure with no status produce
no toast at all**. Plus one special case: impersonation refused, which is a 401 with a specific error
code.

## What is swallowed on purpose [#what-is-swallowed-on-purpose]

| Endpoint                      | Scope                                                                                      |
| ----------------------------- | ------------------------------------------------------------------------------------------ |
| `api/v1/preview`              | every status                                                                               |
| `api/v2/user-profile`, on 400 | the expected "no profile yet" answer                                                       |
| `api/v1/audit.notify`         | **401 recovery only** — it is not silenced, and a 400/403/500/503 on it does raise a toast |

Add to those the resource that fetches the preview, which catches in order to release its spinner. The
comment beside it names the result itself: &#x2A;a preview that never arrives, with nothing in the UI to say
why.*

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A green success toast and a red error toast appear side by side">
    The highest-impact pattern in this repository, and it recurs in four places — bookmarks, saved searches
    and the saved-search popover.

    The persistence promise is neither awaited nor caught, and the success notification fires immediately
    after it is started. So:

    * on a 500, the user sees **both** the green "bookmark removed" and the red error;
    * on a 401 or a 404 — neither of which raises a toast at all — they see **only the success**, and the
      bookmark is back after a reload.
  </Accordion>

  <Accordion title="A success toast fires and nothing was written, with no error anywhere">
    Different cause, same shape. The user-settings write is a **no-op before the first successful load**: if
    loading failed, the patch logs a debug line and returns — and it *resolves*, so the caller believes it
    wrote, the local state updates, and the toast fires.

    Nothing in the interface signals it. The value is gone on the next load.
  </Accordion>

  <Accordion title="A deletion reappears on reload, then vanishes later on its own">
    The remove path mutates the state array **before** awaiting the write. If the write throws, the visible
    list is unchanged — but the entry has already been spliced out of the state.

    The next *successful* write, for something else entirely, persists that deletion. Applies to bookmarks,
    baskets, and both kinds of saved search.
  </Accordion>

  <Accordion title="The application fails to start and the error page says nothing">
    The diagnosis is written to `localStorage` under `errorMessage` — and nothing reads it. The only reader
    ever written lives in a static page that is no longer the redirect target, and the page that *is* the
    target ends with an empty `<script>` tag, the vestige of that reader.

    Read it in the developer tools. It is never displayed and never cleared.
  </Accordion>

  <Accordion title="A button does nothing at all, not even a console line">
    Such a `catch` exists — whose entire body is a commented-out log — and the one this page was written
    about was the assistant's "new chat" button, since removed from Mint. A failure there is completely
    inaudible.

    Worth checking for this shape before assuming a wiring problem.
  </Accordion>

  <Accordion title="The interface renders raw translation keys">
    The Transloco loader catches a failed fetch and returns an empty object, so the UI shows
    `pageTitle.search` and nothing warns.

    With an asymmetry: a **500** on that file does raise a toast, because the toast interceptor runs first. A
    **404** raises nothing, since 404 is not one of the four statuses.
  </Accordion>

  <Accordion title="A setting appears to apply, then reverts on reload">
    Language, theme and the debug flag all mutate locally **before** the server call, whose failure is only
    a `console.error`. So the change takes visible effect and is not persisted.
  </Accordion>

  <Accordion title="The error page shows no reason">
    Three places navigate to `/error` with a return URL or with nothing at all, while the error component
    reads only a `message` parameter — once, non-reactively. The result is the error screen with its details
    block empty.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Request channels" href="/mint/core/request-channels">
    The interceptor chain these toasts come out of, and the two 401 recoveries.
  </Card>

  <Card title="Bootstrap" href="/mint/core/bootstrap">
    The three exits on a startup failure.
  </Card>
</Cards>
