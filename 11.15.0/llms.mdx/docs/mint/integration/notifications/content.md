# Notifications (/mint/integration/notifications)



Raising a toast is one call. What makes this page worth reading is everything around it: the channel is a
DOM event rather than a service, there is a **second** path that bypasses it, and theming has to cross a
shadow root.

## Raising one [#raising-one]

```ts title="anywhere"
import { notify } from "@sinequa/atomic";

notify.success("Bookmark added");
notify.error("Could not save", { description: "The server refused the change." });
```

The event carries exactly three things — a `type`, a `message` and `options`. There is &#x2A;*no `title`**:
older documentation shows one, and it no longer exists in the type, so an object carrying it does not
compile.

## How it reaches the screen [#how-it-reaches-the-screen]

```mermaid
flowchart TD
  A["notify.success"] --> B["dispatchEvent, a notification CustomEvent"]
  B --> C["one window listener, installed as an environment initialiser"]
  C --> D["toast, from sonner-a11y"]
  E["the agent library"] --> F["a local ngx-sonner shim"]
  F --> D
```

There is no mapping from type to toast: the event's `type` indexes the toast library directly, which is
what makes the compiler check that the options line up.

The listener is installed **eagerly**, in the environment phase, on purpose — nothing must be able to fail
before the channel that reports failures exists.

<Callout type="warn" title="A second path bypasses the channel entirely">
  `@sinequa/agent` imports `toast` from `ngx-sonner`, which in this repository is a **local shim** that maps
  that API onto `sonner-a11y`. So the agent raises toasts — about twenty call sites — **without dispatching
  the event**.

  Same toaster, same configuration, invisible to anything listening for `notify`. Worth knowing before
  concluding a toast came from the application.

  The shim exists only for that import, and it deliberately does not declare `sonner-a11y` as its own
  dependency: it resolves it from the host, so there is one toaster rather than two.
</Callout>

## Theming: custom properties, not classes [#theming-custom-properties-not-classes]

The toasts render inside a **shadow root**. Classes from the page do not cross it; custom properties
inherit through it. So the whole visual contract is a set of `--sonner-*` variables set on the toaster
host, each pointing at a design-system token.

Two consequences that look like bugs:

* **`richColors` is mandatory.** Without it the library paints everything neutral and every severity token
  in that bridge is inert.
* **Light and dark cannot be a class.** The theme is re-applied by configuration, driven by an observer on
  the root element's class — because the shadow root cannot see `.dark`.

## Which failures the user hears about [#which-failures-the-user-hears-about]

**Four statuses, on both request channels: 400, 403, 500, 503.** Everything else is silent — 404, 429,
502, 504 and a network failure with no status at all.

Two mechanisms are registered, deliberately, one per channel. They are disjoint, so a failure produces one
toast rather than two. The full picture, including the endpoints that are deliberately silent, is on
[Request channels](/mint/core/request-channels).

<Callout type="warn" title="One documented contradiction, and which side is right">
  The library's own documentation says the client-side mechanism **replaces** the interceptor. Its
  neighbour says the two are complementary and disjoint.

  The neighbour is right — one listens to the client's events, the other intercepts `HttpClient`, and they
  never see the same request. Mint registers both, and the comment beside them says why. The "replaces"
  wording is a library documentation bug worth reporting.
</Callout>

## A different channel: alerts [#a-different-channel-alerts]

Not toasts at all. Alerts are **server-side** notifications with a frequency and a schedule, persisted in
the user settings. They were rendered by a popover of the sidebar's widgets group, which no longer exists, so
they have no screen at the moment. They share nothing with this page beyond the word.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A connection-lost toast flashes and disappears at the worst moment">
    The two libraries disagree on what "no timeout" means: one writes `Infinity`, the other `0`. A
    non-finite delay reaching a timer fires immediately.

    The shim normalises it, and the agent layout passes `0` explicitly. Worth knowing if you write a
    persistent toast: use `0`.
  </Accordion>

  <Accordion title="Every toast is grey whatever its severity">
    `richColors` missing from the configuration. The token bridge then has nothing to colour.
  </Accordion>

  <Accordion title="Toasts stay light while the application is dark">
    The shadow root does not see the `.dark` class. The theme has to be pushed through the library's own
    configuration — which is what the class observer is for.
  </Accordion>

  <Accordion title="A very early `notify` produces nothing">
    The listener is an environment initialiser, which is early on purpose — but anything running before the
    environment injector exists has no listener yet.
  </Accordion>

  <Accordion title="An action's callback does not refresh the view">
    It runs from a native DOM listener, outside change detection. Under zoneless rendering nothing schedules a
    re-render for it.
  </Accordion>

  <Accordion title="Two toasters and two live regions appear">
    Two copies of the toast library in the tree. The shim avoids this by resolving `sonner-a11y` from the
    host rather than declaring it — do not "fix" that by adding the dependency.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Errors" href="/mint/core/errors">
    What is swallowed on purpose, and the optimistic success toasts.
  </Card>

  <Card title="Request channels" href="/mint/core/request-channels">
    The two mechanisms, and why registering both is correct.
  </Card>

  <Card title="CSS token layers" href="/mint/reference/css-tokens">
    Where the `--sonner-*` bridge sits.
  </Card>
</Cards>
