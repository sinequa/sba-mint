# User settings (/atomic/users/user-settings)



User settings are a free-form object the server keeps per user. The library knows about three keys and lets you
add whatever else your application needs.

```ts title="the four calls" partial
await client.api.userSettings.get();          // load
await client.api.userSettings.patch(changes); // merge, and get the new state back
await client.api.userSettings.save(settings); // replace wholesale
await client.api.userSettings.reset();        // empty them
```

## `patch` unless you mean to replace [#patch-unless-you-mean-to-replace]

This is the distinction that matters:

|                  | Sends            | Returns             | Use it for                                    |
| ---------------- | ---------------- | ------------------- | --------------------------------------------- |
| `patch(partial)` | Only your keys   | The merged settings | Almost always                                 |
| `save(settings)` | The whole object | `void`              | A settings screen that owns the entire object |

`save` **replaces**. A view that saves its own slice — a sidebar remembering its width — wipes every other
setting on the way. And it returns nothing, so you cannot tell what the state became.

## Typing your own settings [#typing-your-own-settings]

`UserSettings` is `{ language?, skipCount?, email? } & Record<string, any>`, so extra keys are accepted. Declare
your own shape and pass it as the generic:

<CodeSample id="settings-typed" title="A typed settings store">
  <Lang value="js">
    ```ts title="src/settings.ts"
    import { createAtomicClient } from "@sinequa/atomic";
    import type { UserSettings } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    await client.initializeConfig();
    await client.auth.login();

    /** Your application's settings, on top of the ones the library declares. */
    type MySettings = UserSettings & {
      resultsPerPage?: number;
      savedSearches?: { name: string; text: string }[];
      sidebarWidth?: number;
    };

    // Load once at start-up; they change rarely and every read is a round trip.
    let settings = await client.api.userSettings.get<MySettings>();

    /** Merge one change. Never `save` from a view that owns only part of the object. */
    export async function update(change: Partial<MySettings>) {
      settings = await client.api.userSettings.patch<MySettings>(change);
      return settings;
    }

    export async function addSavedSearch(name: string, text: string) {
      // Read-modify-write on an array: patch merges keys, it does not append to arrays.
      const saved = [...(settings.savedSearches ?? []), { name, text }];
      return update({ savedSearches: saved });
    }

    export function pageSize() {
      return settings.resultsPerPage ?? 10;
    }
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/settings.service.ts"
    import { Injectable, computed, inject, resource, signal } from "@angular/core";
    import type { UserSettings } from "@sinequa/atomic";
    import { SINEQUA } from "./sinequa";

    /** Your application's settings, on top of the ones the library declares. */
    export type MySettings = UserSettings & {
      resultsPerPage?: number;
      savedSearches?: { name: string; text: string }[];
      sidebarWidth?: number;
    };

    @Injectable({ providedIn: "root" })
    export class SettingsService {
      private readonly client = inject(SINEQUA);

      private readonly local = signal<MySettings | undefined>(undefined);

      /** Loaded once; the local signal holds the authoritative value after a patch. */
      private readonly loaded = resource({
        loader: async () => {
          const settings = await this.client.api.userSettings.get<MySettings>();
          this.local.set(settings);
          return settings;
        },
      });

      readonly settings = computed(() => this.local() ?? this.loaded.value());
      readonly pageSize = computed(() => this.settings()?.resultsPerPage ?? 10);

      /** Merge one change. `save` would replace the whole object — see the pitfalls. */
      async update(change: Partial<MySettings>) {
        const merged = await this.client.api.userSettings.patch<MySettings>(change);
        this.local.set(merged);
        return merged;
      }

      async addSavedSearch(name: string, text: string) {
        // patch merges keys; it does not append to an array.
        const saved = [...(this.settings()?.savedSearches ?? []), { name, text }];
        return this.update({ savedSearches: saved });
      }
    }
    ```
  </Lang>

  <Lang value="react">
    ```ts title="src/useSettings.ts"
    import type { UserSettings } from "@sinequa/atomic";
    import { useCallback, useEffect, useState } from "react";
    import { ready, sinequa } from "./sinequa";

    /** Your application's settings, on top of the ones the library declares. */
    export type MySettings = UserSettings & {
      resultsPerPage?: number;
      savedSearches?: { name: string; text: string }[];
      sidebarWidth?: number;
    };

    export function useSettings() {
      const [settings, setSettings] = useState<MySettings>();

      // Loaded once: they change rarely, and every read is a round trip.
      useEffect(() => {
        let active = true;
        ready
          .then(() => sinequa.api.userSettings.get<MySettings>())
          .then((next) => active && setSettings(next));
        return () => {
          active = false;
        };
      }, []);

      /** Merge one change. `save` would replace the whole object — see the pitfalls. */
      const update = useCallback(async (change: Partial<MySettings>) => {
        const merged = await sinequa.api.userSettings.patch<MySettings>(change);
        setSettings(merged);
        return merged;
      }, []);

      const addSavedSearch = useCallback(
        (name: string, text: string) =>
          // patch merges keys; it does not append to an array.
          update({ savedSearches: [...(settings?.savedSearches ?? []), { name, text }] }),
        [settings, update],
      );

      return { settings, update, addSavedSearch, pageSize: settings?.resultsPerPage ?? 10 };
    }
    ```
  </Lang>
</CodeSample>

`UserSettingsKeys` is a small convenience: it autocompletes the known keys without rejecting your own, using the
`StringWithAutocomplete` trick.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Using save from a view that owns part of the object">
    `save` replaces. A sidebar that saves `{ sidebarWidth: 320 }` deletes the user's saved searches, their page size
    and everything else — silently, and permanently.

    `patch` merges and returns the new state. Reserve `save` for a settings screen that loaded the whole object and
    is writing it back.
  </Accordion>

  <Accordion title="Expecting patch to append to an array">
    It merges at the **key** level. Patching `{ savedSearches: [one] }` replaces the whole array, it does not add to
    it.

    Read, modify, write — as the examples do.
  </Accordion>

  <Accordion title="Two views patching concurrently">
    Both read the state, both write their own version, and the second overwrites what the first added. `patch`
    narrows the window compared to `save`, but it does not eliminate it.

    Keep one place responsible for settings — a service, a store — rather than patching from several components.
  </Accordion>

  <Accordion title="Storing anything sensitive or large">
    These are sent on every save and loaded at start-up, and they are readable by the user. They are for
    preferences: a page size, a chosen tab, saved searches. Not for tokens, not for a cache, not for anything you
    would mind the user editing.
  </Accordion>

  <Accordion title="reset() is a save of an empty object">
    `reset()` is `save({})` with an audit event, so it clears everything — including keys other parts of your
    application rely on. Offer it as an explicit, confirmed action.
  </Accordion>

  <Accordion title="Reading settings before the session exists">
    They are per user, so the call needs a session. Called during start-up before `login()` resolves, it answers
    `401`. Sequence it after the sign-in, as the examples do by awaiting `ready`.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="User profile" href="/atomic/users/user-profile">
    The business profile, which is a different store with a different shape.
  </Card>

  <Card title="The current user" href="/atomic/users/principal">
    The identity these settings belong to.
  </Card>

  <Card title="Labels" href="/atomic/documents/labels">
    Private labels, the other per-user data a search interface keeps.
  </Card>
</Cards>
