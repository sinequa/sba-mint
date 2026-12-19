# Notifications (/atomic/integration/notifications)



The library sometimes needs to tell the user something — a session that failed, an operation that did not go
through. It has no components and no toast library, so it does the only thing a headless package can: it
**dispatches a DOM event** and lets the host decide what that looks like.

```ts title="what notify does" partial
import { notify } from "@sinequa/atomic";

notify.error("Could not save your settings.");
// → dispatches a CustomEvent("notification") on window, with the details
```

<Callout title="Concept — the notification contract">
  `notify.*` never renders anything. It dispatches `CustomEvent("notification")` whose `detail` is a
  `NotificationEvent`. Your application listens once, and routes it to whatever toast component it uses. Nothing
  happens if nobody listens — which is a design decision, not a bug.
</Callout>

## Listening once [#listening-once]

<CodeSample id="notifications-listen" title="Route the library's messages to your own UI">
  <Lang value="js">
    ```ts title="src/notifications.ts"
    import type { NotificationEvent } from "@sinequa/atomic";

    /**
     * One listener for the whole application. The library dispatches on `window`, so
     * this is the only place that has to know both the contract and your toast API.
     */
    export function listenForNotifications(show: (event: NotificationEvent) => void) {
      const handler = (event: Event) => {
        // A CustomEvent carrying a NotificationEvent as its detail.
        const { detail } = event as CustomEvent<NotificationEvent>;
        if (detail) show(detail);
      };

      window.addEventListener("notification", handler);
      return () => window.removeEventListener("notification", handler);
    }

    // Wire it to whatever renders messages in your application.
    const stop = listenForNotifications(({ type, message, options }) => {
      console.log(`[${type}] ${message}`, options?.description ?? "");

      // `options.action` is a label and a callback — render it as a button.
      if (options?.action) console.log(`action available: ${options.action.label}`);
    });

    // On teardown:
    stop();
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/notifications.ts"
    import { DestroyRef, inject, provideEnvironmentInitializer } from "@angular/core";
    import type { NotificationEvent } from "@sinequa/atomic";

    /**
     * Registers one listener for the whole application, torn down with the injector so
     * a hot reload does not stack duplicates.
     */
    export function provideNotifications(show: (event: NotificationEvent) => void) {
      return provideEnvironmentInitializer(() => {
        const destroyRef = inject(DestroyRef);

        const handler = (event: Event) => {
          const { detail } = event as CustomEvent<NotificationEvent>;
          if (detail) show(detail);
        };

        // The library dispatches on `window`.
        window.addEventListener("notification", handler);
        destroyRef.onDestroy(() => window.removeEventListener("notification", handler));
      });
    }
    ```
  </Lang>

  <Lang value="react">
    ```ts title="src/useNotifications.ts"
    import type { NotificationEvent } from "@sinequa/atomic";
    import { useEffect } from "react";

    /**
     * Mount once, high in the tree. The library dispatches on `window`, so this is the
     * only place that has to know both the contract and your toast API.
     */
    export function useNotifications(show: (event: NotificationEvent) => void) {
      useEffect(() => {
        const handler = (event: Event) => {
          const { detail } = event as CustomEvent<NotificationEvent>;
          if (detail) show(detail);
        };

        window.addEventListener("notification", handler);
        return () => window.removeEventListener("notification", handler);
      }, [show]);
    }
    ```
  </Lang>
</CodeSample>

## The payload [#the-payload]

<TypeTable
  type="{
  type: {
    type: '&#x22;success&#x22; | &#x22;info&#x22; | &#x22;warning&#x22; | &#x22;error&#x22;',
    description: &#x22;Severity. Map it to your own variants.&#x22;,
  },
  message: { type: &#x22;string&#x22;, description: &#x22;The line to show.&#x22; },
  &#x22;options.description&#x22;: { type: &#x22;string&#x22;, description: &#x22;A secondary line, when there is more to say.&#x22; },
  &#x22;options.duration&#x22;: { type: &#x22;number&#x22;, description: &#x22;How long to keep it on screen, in milliseconds.&#x22; },
  &#x22;options.closeButton&#x22;: { type: &#x22;boolean&#x22;, description: &#x22;Whether to offer an explicit dismiss.&#x22; },
  &#x22;options.action&#x22;: {
    type: &#x22;{ label: string; onClick: () => void }&#x22;,
    description: &#x22;One actionable button — 'Retry', 'Sign in again'. Render the label, call the handler.&#x22;,
  },
  &#x22;options.important&#x22;: {
    type: &#x22;boolean&#x22;,
    description:
      &#x22;Announce assertively and keep it on screen regardless of stack overflow. Intended for a screen reader to interrupt with.&#x22;,
  },
}"
/>

## Notifications versus errors [#notifications-versus-errors]

Two channels, and they are not alternatives:

|                                         | Use it for                               |
| --------------------------------------- | ---------------------------------------- |
| `notify.*` and the DOM event            | A message meant for a **user**           |
| `requestFailed` / `unauthorized` events | Reacting in **code** to a failed request |

A failed request does not automatically produce a notification: deciding whether the user should be told is your
application's judgement, not the library's. The usual wiring is a `requestFailed` handler that calls your own
notification layer — see [Errors](/atomic/core/errors).

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Nothing appears, and nothing is broken">
    `notify.*` dispatches an event. With no listener, the event is dispatched and discarded — silently, by design.

    If you expected a toast, the listener is what is missing.
  </Accordion>

  <Accordion title="Listening on document instead of window">
    The event is dispatched on the **global** object, not on `document`. That differs from the `authenticated`
    CustomEvent, which is dispatched on `document` and bubbles to `window` — so a handler that works for one does not
    necessarily work for the other.

    For notifications: `window.addEventListener("notification", …)`.
  </Accordion>

  <Accordion title="Calling notify from library-agnostic code">
    `notify` needs a DOM to dispatch on. In Node, in a worker or under SSR there is none, so it is not a general
    purpose logging channel — use the [logger](/atomic/integration/logging) for anything that must work headless.
  </Accordion>

  <Accordion title="Registering the listener in a component that remounts">
    Each mount adds a listener, and the same message then appears several times. Register it once, high in the tree,
    and remove it on teardown — as all three examples do.
  </Accordion>

  <Accordion title="Treating `important` as a styling hint">
    It marks the notification for assertive announcement and keeps it on screen regardless of stack limits. It is an
    accessibility affordance, forwarded as-is to the toast implementation the host uses. Reserve it for what
    genuinely must interrupt.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Errors" href="/atomic/core/errors">
    The typed channel for reacting in code.
  </Card>

  <Card title="Logging" href="/atomic/integration/logging">
    Diagnostics, as opposed to user-facing messages.
  </Card>

  <Card title="Session lifecycle" href="/atomic/auth/session">
    The events worth surfacing to a user.
  </Card>
</Cards>
