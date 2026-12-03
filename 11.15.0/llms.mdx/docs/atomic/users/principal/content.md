# The current user (/atomic/users/principal)



One call gives you the signed-in identity:

```ts title="one call" partial
const principal = await client.api.principal.get();
```

It is also the call the library uses as its authentication probe, which is why it is the cheapest way to confirm
a session is real — see [Prerequisites](/atomic/start/prerequisites).

<Callout title="Concept — a principal">
  A *principal* is an identity known to the security layer: a user or a group. The signed-in user is one, and so
  is every group they belong to. Documents carry access lists of principals, which is how the engine decides who
  sees what.
</Callout>

## What you get [#what-you-get]

<TypeTable
  type="{
  &#x22;id · id2 … id5&#x22;: {
    type: &#x22;string&#x22;,
    description:
      &#x22;The user's identities across security domains. A person federated from several directories has several; `id` is the primary one.&#x22;,
  },
  &#x22;name · fullName · longName&#x22;: {
    type: &#x22;string&#x22;,
    description: &#x22;Display names of increasing verbosity. `name` is what an interface usually shows.&#x22;,
  },
  &#x22;userId · email&#x22;: { type: &#x22;string&#x22;, description: &#x22;Account identifier and mail address.&#x22; },
  isAdministrator: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Full administrative rights. Gate administration screens on this, not on a name.&#x22;,
  },
  isDelegatedAdmin: {
    type: &#x22;boolean&#x22;,
    description: &#x22;Partial administrative rights, scoped by the server's configuration.&#x22;,
  },
  passwordExpirationDate: {
    type: &#x22;string | null&#x22;,
    description: &#x22;When the password expires, when the server tracks it. Use it to warn ahead of time.&#x22;,
  },
  &#x22;param1 … param10&#x22;: {
    type: &#x22;string&#x22;,
    description:
      &#x22;Ten free-form slots an administrator can map to anything — a department, a tenant, a licence level. Deployment-specific by definition.&#x22;,
  },
}"
/>

## Reading it once, at start-up [#reading-it-once-at-start-up]

<CodeSample id="principal-read" title="Load the user, warn on an expiring password">
  <Lang value="js">
    ```ts title="src/user.ts"
    import { createAtomicClient, expiresSoon, isExpired } from "@sinequa/atomic";
    import type { Principal } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    await client.initializeConfig();
    await client.auth.login();

    // Fetch once and keep it: the identity does not change during a session.
    const principal: Principal = await client.api.principal.get();

    console.log(`signed in as ${principal.name} (${principal.email})`);

    if (principal.isAdministrator) enableAdministration();

    // Both helpers are exported, and both tolerate an undefined date.
    if (isExpired(principal.passwordExpirationDate ?? undefined)) {
      console.warn("Your password has expired.");
    } else if (expiresSoon(principal.passwordExpirationDate ?? undefined, 7)) {
      console.warn("Your password expires within a week.");
    }

    function enableAdministration() {
      console.log("administration available");
    }
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/user.service.ts"
    import { Injectable, computed, inject, resource } from "@angular/core";
    import { expiresSoon, isExpired } from "@sinequa/atomic";
    import { SINEQUA } from "./sinequa";

    /**
     * The signed-in identity, fetched once. It does not change during a session, so
     * there is no reason to re-request it per view.
     */
    @Injectable({ providedIn: "root" })
    export class UserService {
      private readonly client = inject(SINEQUA);

      readonly principal = resource({ loader: () => this.client.api.principal.get() });

      readonly name = computed(() => this.principal.value()?.name ?? "");

      /** Gate administration on the flag, never on a name or an id. */
      readonly isAdmin = computed(() => this.principal.value()?.isAdministrator === true);

      readonly passwordWarning = computed(() => {
        const date = this.principal.value()?.passwordExpirationDate ?? undefined;
        if (isExpired(date)) return "Your password has expired.";
        if (expiresSoon(date, 7)) return "Your password expires within a week.";
        return undefined;
      });
    }
    ```
  </Lang>

  <Lang value="react">
    ```ts title="src/useUser.ts"
    import { expiresSoon, isExpired } from "@sinequa/atomic";
    import type { Principal } from "@sinequa/atomic";
    import { useEffect, useState } from "react";
    import { ready, sinequa } from "./sinequa";

    /**
     * The signed-in identity, fetched once. It does not change during a session, so
     * there is no reason to re-request it per component.
     */
    export function useUser() {
      const [principal, setPrincipal] = useState<Principal>();

      useEffect(() => {
        let active = true;
        ready
          .then(() => sinequa.api.principal.get())
          .then((next) => active && setPrincipal(next));
        return () => {
          active = false;
        };
      }, []);

      const date = principal?.passwordExpirationDate ?? undefined;

      return {
        principal,
        // Gate administration on the flag, never on a name or an id.
        isAdmin: principal?.isAdministrator === true,
        passwordWarning: isExpired(date)
          ? "Your password has expired."
          : expiresSoon(date, 7)
            ? "Your password expires within a week."
            : undefined,
      };
    }
    ```
  </Lang>
</CodeSample>

## Security is not your job [#security-is-not-your-job]

This is the part worth internalising: **access rights are enforced in the index**, per document, from the access
lists captured when the document was crawled. Two consequences:

* **Results are already filtered.** A document the user may not see never appears in `records`, and is not
  counted in `rowCount`. There is nothing to check, and nothing to hide client-side.
* **Two users legitimately get different counts** for the identical query. That is not a caching bug.

A record's `accesslists` field describes those rights when you need to display them — an "who can see this"
panel — but never to decide whether to render a result.

## Looking up other people [#looking-up-other-people]

`principal.get()` is the signed-in user. For anyone else there are two different calls, and picking the wrong
one is a common mistake:

| Call                                              | For                                                      |
| ------------------------------------------------- | -------------------------------------------------------- |
| `principal.userid(id)` / `principal.userids(ids)` | Resolving **known** identifiers to principals            |
| `principal.list({ search, isuser, isgroup })`     | Browsing the directory                                   |
| `principal.search({ offset, limit, search })`     | **Search-as-you-type**, with pagination and cancellation |

The last one is the one an owner-picker wants; see [Finding principals](/atomic/users/security-principals).

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Fetching the principal on every view">
    The identity does not change during a session. Fetching it per component turns a cheap call into steady
    background traffic, and each one is a round trip before the view can render.

    Fetch once at start-up and share it, as all three examples do.
  </Accordion>

  <Accordion title="Gating features on a name or an id">
    `isAdministrator` and `isDelegatedAdmin` exist for that. Comparing `principal.name` against a list of people
    breaks the first time somebody changes role, and it does not survive a second deployment.
  </Accordion>

  <Accordion title="Assuming param1…param10 mean something">
    They are free-form slots mapped by whoever configured the deployment. What `param3` holds on one server has no
    relation to what it holds on another, and it may be empty.

    Document what your deployment uses them for, and treat them as optional.
  </Accordion>

  <Accordion title="Using a probe request as a session check without noRecovery">
    `principal.get()` accepts request options, which is how a session probe run from inside your own recovery hook
    opts out of triggering that hook again:

    ```ts title="a probe that cannot re-enter" partial
    await client.api.principal.get({ noRecovery: true });
    ```

    Without it, a probe called from `recoverFromUnauthorized` re-enters the recovery it was called from. See
    [Handling a 401](/atomic/auth/handling-401).
  </Accordion>

  <Accordion title="Expecting a single identity">
    `id2` through `id5` exist because a person can be known under several security domains. Code that keys a cache
    or a preference on `id` alone can miss the same human arriving through another directory.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="User settings" href="/atomic/users/user-settings">
    What this user has configured, stored server-side.
  </Card>

  <Card title="Impersonation" href="/atomic/users/impersonation">
    Acting as somebody else, when you are an administrator.
  </Card>

  <Card title="Finding principals" href="/atomic/users/security-principals">
    Looking up users and groups to assign rights.
  </Card>
</Cards>
