# Impersonation (/atomic/users/impersonation)



An administrator can run requests **as** another user, to see what that person sees. Support does it to
reproduce a report of missing results; an administrator does it to verify a rights change.

Two configuration keys, and the second is the switch:

```ts title="acting as someone else" partial
client.configure({
  userOverride: { username: "alice", domain: "corp" },
  userOverrideActive: true,
});
```

<Callout type="warn" title="This is an administrative capability">
  The server decides whether the signed-in user may impersonate. Setting these keys on an account without the
  right produces a distinctive failure — see the pitfalls. Gate the control on
  `principal.isAdministrator` or `isDelegatedAdmin` rather than offering it to everyone.
</Callout>

## What it changes on the wire [#what-it-changes-on-the-wire]

While active, every request carries two headers:

```http title="on each request"
sinequa-override-user: alice
sinequa-override-domain: corp
```

And the request body says `noUserOverride: false` — the flag is the negation of `userOverrideActive`, so the
body and the headers agree. They used to disagree: the body sent a hard-coded `true` while the headers asked for
an override on the same request.

Results then come back as Alice would see them: her rights, her documents, her counts.

## Turning it on and off [#turning-it-on-and-off]

<CodeSample id="impersonation-toggle" title="An impersonation banner, with a way out">
  <Lang value="js">
    ```ts title="src/impersonate.ts"
    import { createAtomicClient } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    await client.initializeConfig();
    await client.auth.login();

    const me = await client.api.principal.get();

    /** Only offer this where the server would allow it. */
    export const mayImpersonate = me.isAdministrator || me.isDelegatedAdmin;

    export function startImpersonating(username: string, domain: string) {
      if (!mayImpersonate) throw new Error("You may not impersonate.");

      client.configure({
        userOverride: { username, domain },
        userOverrideActive: true,
      });
    }

    /** Clearing the flag is enough; the headers stop being sent immediately. */
    export function stopImpersonating() {
      client.configure({ userOverrideActive: false, userOverride: undefined });
    }

    /** What the banner should read. `config` is a live view, so this is current. */
    export function impersonating() {
      return client.config.userOverrideActive === true
        ? (client.config.userOverride as { username: string } | undefined)?.username
        : undefined;
    }
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/impersonation.service.ts"
    import { Injectable, computed, inject, signal } from "@angular/core";
    import { SINEQUA } from "./sinequa";

    @Injectable({ providedIn: "root" })
    export class ImpersonationService {
      private readonly client = inject(SINEQUA);

      /** Bumped on every change, so the computed values re-read the live config. */
      private readonly version = signal(0);

      readonly asUser = computed(() => {
        this.version();
        if (this.client.config.userOverrideActive !== true) return undefined;
        return (this.client.config.userOverride as { username: string } | undefined)?.username;
      });

      start(username: string, domain: string) {
        this.client.configure({ userOverride: { username, domain }, userOverrideActive: true });
        this.version.update((v) => v + 1);
      }

      /** Clearing the flag is enough; the headers stop being sent immediately. */
      stop() {
        this.client.configure({ userOverrideActive: false, userOverride: undefined });
        this.version.update((v) => v + 1);
      }
    }
    ```
  </Lang>

  <Lang value="react">
    ```ts title="src/useImpersonation.ts"
    import { useCallback, useState } from "react";
    import { sinequa } from "./sinequa";

    export function useImpersonation() {
      // The client's config is a live view, not reactive: mirror it into state so the
      // banner re-renders.
      const [asUser, setAsUser] = useState<string>();

      const start = useCallback((username: string, domain: string) => {
        sinequa.configure({ userOverride: { username, domain }, userOverrideActive: true });
        setAsUser(username);
      }, []);

      /** Clearing the flag is enough; the headers stop being sent immediately. */
      const stop = useCallback(() => {
        sinequa.configure({ userOverrideActive: false, userOverride: undefined });
        setAsUser(undefined);
      }, []);

      return { asUser, start, stop };
    }
    ```
  </Lang>
</CodeSample>

Use [Finding principals](/atomic/users/security-principals) to pick who to impersonate rather than typing a username.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="An UnauthorizedError ending in &#x22;User override failed.&#x22;">
    The signature of a refused impersonation: the session is fine, the override is not. It is thrown on a dedicated
    path that emits **neither** `requestFailed` **nor** `unauthorized` — so an application that reports failures
    through those events shows nothing at all.

    Catch it at the call site while impersonation is active, and read the message.
  </Accordion>

  <Accordion title="logout() does not delete the cookie while impersonating">
    Deliberate: the session cookie belongs to the administrator, not to the impersonated identity. So `logout()`
    clears the local session but leaves the cookie in place.

    The consequence to design around: stopping impersonation is `userOverrideActive: false`, not signing out. Signing
    out to "get back to myself" leaves an odd half-state.
  </Accordion>

  <Accordion title="A failed sign-in used to disable impersonation permanently">
    `login()` switches the override off for the duration of the credentials exchange — the sign-in must be the
    administrator's own — and restores it in a `finally`. An earlier version did not restore it on failure, so a
    mistyped password left impersonation silently off.

    Fixed; worth knowing if you are on an older version and impersonation "stops working" after a failed sign-in.
  </Accordion>

  <Accordion title="Forgetting the banner">
    An administrator who forgets they are impersonating will report bugs about their own permissions, and may write
    data as somebody else. Make the state impossible to miss, and make stopping it one click.
  </Accordion>

  <Accordion title="Writing while impersonating">
    Reads are the point; writes are a trap. Labels, user settings and profile changes made under an override are
    attributed to the impersonated user, and there is no undo.

    Consider disabling write controls while `userOverrideActive` is true.
  </Accordion>

  <Accordion title="Setting userOverride without the flag">
    `userOverride` alone does nothing: the headers are only sent when `userOverrideActive` is `true`. Both keys, or
    neither.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Finding principals" href="/atomic/users/security-principals">
    Choosing who to impersonate from the directory.
  </Card>

  <Card title="The current user" href="/atomic/users/principal">
    The flags that decide whether to offer this at all.
  </Card>

  <Card title="Errors" href="/atomic/core/errors">
    Why this failure escapes the event-based reporter.
  </Card>
</Cards>
