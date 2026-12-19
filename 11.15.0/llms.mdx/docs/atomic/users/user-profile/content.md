# User profile (/atomic/users/user-profile)



Not to be confused with [user settings](/atomic/users/user-settings). Settings are the user's *preferences*; the profile is
their *identity in the organisation* — the information an expert-finder or a people directory displays.

|         | Settings                   | Profile                                   |
| ------- | -------------------------- | ----------------------------------------- |
| API     | v1 `usersettings`          | v2 `user-profile`                         |
| Shape   | Free-form, extended by you | Declared: `data` + `customData`           |
| Written | Whole object, or merged    | **One property at a time**                |
| Holds   | Page size, saved searches  | Job title, organisation, location, skills |

## The per-property API [#the-per-property-api]

The write calls are unusual: they address a single property, by category and name, rather than sending an
object.

<TypeTable
  type="{
  &#x22;userProfile.get(userId)&#x22;: {
    type: &#x22;Promise<UserProfile>&#x22;,
    description:
      &#x22;Reads a profile. Any user's, not only your own. The body is `{ data, customData, privateCustomData }`: no `created` / `modified`.&#x22;,
  },
  &#x22;userProfile.getTimestamps(userId)&#x22;: {
    type: &#x22;Promise<UserProfileTimestamps>&#x22;,
    description:
      &#x22;The `created` / `modified` dates of a profile, read from the `X-Created` / `X-Modified` headers of `HEAD`. No response body carries them.&#x22;,
  },
  &#x22;userProfile.getCustomData(userId, path)&#x22;: {
    type: &#x22;Promise<unknown>&#x22;,
    description:
      &#x22;Reads one branch of `customData` (`\&#x22;preferences/obj\&#x22;` or `[\&#x22;preferences\&#x22;, \&#x22;obj\&#x22;]`) without loading the whole profile. Resolves to the stored value **alone** (an array element is the element itself; a stored `null` is `null`). A missing path is a 404.&#x22;,
  },
  &#x22;userProfile.getData(userId, propertyName)&#x22;: {
    type: &#x22;Promise<string | null>&#x22;,
    description:
      &#x22;Reads one property of `data`, alone. `null` when it is not set; a 404 for an unknown user or a name outside the `data` schema.&#x22;,
  },
  &#x22;userProfile.getPrivateCustomData(path)&#x22;: {
    type: &#x22;Promise<unknown>&#x22;,
    description:
      &#x22;Reads a branch of the **caller's own** private custom data. No user id: the server resolves the user from the authentication.&#x22;,
  },
  &#x22;userProfile.create(profile)&#x22;: {
    type: &#x22;Promise<UserProfile>&#x22;,
    description: &#x22;Creates one. `data.id` identifies the user it belongs to.&#x22;,
  },
  &#x22;userProfile.patch(profile, category, propertyName)&#x22;: {
    type: &#x22;Promise<unknown>&#x22;,
    description:
      &#x22;Updates one property. The URL is built from `profile.data.id`, the category and the property name — so the id must be present. Resolves to the value the server read back, **alone** (not a profile).&#x22;,
  },
  &#x22;userProfile.patchPrivateCustomData(path, value)&#x22;: {
    type: &#x22;Promise<unknown>&#x22;,
    description:
      &#x22;Writes a branch of the caller's own private custom data; resolves to the stored value.&#x22;,
  },
  &#x22;userProfile.deleteProperty(profile, category, propertyName)&#x22;: {
    type: &#x22;Promise<boolean>&#x22;,
    description: &#x22;Removes one property.&#x22;,
  },
  &#x22;userProfile.deletePrivateCustomData(path)&#x22;: {
    type: &#x22;Promise<boolean>&#x22;,
    description: &#x22;Removes a branch of the caller's own private custom data.&#x22;,
  },
}"
/>

A `UserProfile` is `{ data: UserProfileData, customData?, privateCustomData? }`. `data` declares `id`, `mail`,
`fullName`, and the optional `jobTitle`, `group`, `organisation`, `location`, `profilePhoto` and `skills`.
`customData` is the free-form part, and it is hierarchical: `patch`, `deleteProperty` and `getCustomData` take a
nested path (`"preferences/obj"`, or `["preferences", "obj"]`) down to 64 levels, and only touch that branch — its
siblings are left alone. `patch` sends the value found at that path in the profile you pass. `data` stays flat.

## Reading and editing a profile [#reading-and-editing-a-profile]

<CodeSample id="profile-edit" title="Show a profile, edit one field">
  <Lang value="js">
    ```ts title="src/profile.ts"
    import { createAtomicClient } from "@sinequa/atomic";
    import type { UserProfile } from "@sinequa/atomic";

    const client = createAtomicClient({
      app: "<your-app>",
      backendUrl: "https://<your-sinequa-server>",
    });

    await client.initializeConfig();
    await client.auth.login();

    // A profile belongs to a user id — usually the signed-in one to start with.
    const principal = await client.api.principal.get();
    const profile: UserProfile = await client.api.userProfile.get(principal.id);

    console.log(profile.data.fullName, profile.data.jobTitle ?? "(no job title)");

    /**
     * Updates one property. The request URL is built from `profile.data.id`, so the
     * object you pass must carry it — passing only the changed field fails.
     */
    export async function setJobTitle(profile: UserProfile, jobTitle: string) {
      return client.api.userProfile.patch(
        { data: { ...profile.data, jobTitle } },
        "data",
        "jobTitle",
      );
    }

    export async function clearJobTitle(profile: UserProfile) {
      return client.api.userProfile.deleteProperty(
        { data: profile.data },
        "data",
        "jobTitle",
      );
    }
    ```
  </Lang>

  <Lang value="angular">
    ```ts title="src/app/profile.service.ts"
    import { Injectable, inject, resource, signal } from "@angular/core";
    import type { UserProfile } from "@sinequa/atomic";
    import { SINEQUA } from "./sinequa";

    @Injectable({ providedIn: "root" })
    export class ProfileService {
      private readonly client = inject(SINEQUA);

      readonly userId = signal("");

      readonly profile = resource({
        params: () => ({ id: this.userId() }),
        loader: ({ params }) =>
          params.id ? this.client.api.userProfile.get(params.id) : Promise.resolve(undefined),
      });

      /**
       * Updates one property. The URL is built from `profile.data.id`, so the object
       * passed must carry it — sending only the changed field fails.
       */
      async setProperty<K extends keyof UserProfile["data"]>(
        key: K,
        value: UserProfile["data"][K],
      ) {
        const current = this.profile.value();
        if (!current) return;

        return this.client.api.userProfile.patch(
          { data: { ...current.data, [key]: value } },
          "data",
          String(key),
        );
      }
    }
    ```
  </Lang>

  <Lang value="react">
    ```ts title="src/useProfile.ts"
    import type { UserProfile } from "@sinequa/atomic";
    import { useCallback, useEffect, useState } from "react";
    import { ready, sinequa } from "./sinequa";

    export function useProfile(userId: string | undefined) {
      const [profile, setProfile] = useState<UserProfile>();

      useEffect(() => {
        if (!userId) return;
        let active = true;

        ready
          .then(() => sinequa.api.userProfile.get(userId))
          .then((next) => active && setProfile(next));

        return () => {
          active = false;
        };
      }, [userId]);

      /**
       * Updates one property. The URL is built from `profile.data.id`, so the object
       * passed must carry it — sending only the changed field fails.
       */
      const setProperty = useCallback(
        async <K extends keyof UserProfile["data"]>(key: K, value: UserProfile["data"][K]) => {
          if (!profile) return;

          // `patch` resolves to the written value alone, not to a profile: merge it back.
          const written = await sinequa.api.userProfile.patch(
            { data: { ...profile.data, [key]: value } },
            "data",
            String(key),
          );

          setProfile({ ...profile, data: { ...profile.data, [key]: written } });
          return written;
        },
        [profile],
      );

      return { profile, setProperty };
    }
    ```
  </Lang>
</CodeSample>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Patching without data.id">
    The request URL is `api/v2/user-profile/{data.id}/{category}/{property}`. Passing only the field you changed —
    `{ data: { jobTitle: "…" } }` — builds a URL with `undefined` in it, and the request fails on a path that looks
    almost right.

    Spread the existing `data`, as all three examples do.
  </Accordion>

  <Accordion title="A slash in a customData key">
    In `customData`, a string path is split on `/`: `"a/b"` means key `b` inside `a`. For a key that really contains
    a slash, pass segments — `["a/b"]` — and it is sent as `%2F`. Before hierarchical `customData`, `"a/b"` was
    sent as a single encoded key.

    The server needs 11.14.0 or later for nested paths. Patching an array element (`remoteWorkDays/1`) was reported
    as failing during QA of ES-31828; check it against your server before relying on it.
  </Accordion>

  <Accordion title="Confusing the profile with user settings">
    Different API version, different store, different write semantics. Putting a page-size preference in the profile
    means it appears in a people directory; putting a job title in settings means nobody else can read it.

    Preferences → [settings](/atomic/users/user-settings). Identity in the organisation → profile.
  </Accordion>

  <Accordion title="Assuming a profile exists">
    `get` fails for a user who has none — profiles are created, not implied by having an account. Handle the failure
    and offer `create`, rather than rendering an empty form that will fail to patch.
  </Accordion>

  <Accordion title="Editing anyone's profile because the API allows it">
    The calls take a user id, so nothing in the signature stops you from writing to somebody else's profile. What
    stops you is the server's rights — and a failure there is a `401` or `403` your interface should not have
    invited.

    Gate editing controls on the signed-in user, or on an administrative flag from
    [the principal](/atomic/users/principal).
  </Accordion>

  <Accordion title="Looking for created and modified in a response">
    No response body carries them: not `get`, not `create`, not `patch`, not `deleteProperty`. The server maintains
    them and exposes them as the `X-Created` / `X-Modified` headers of `HEAD` — read them with
    `userProfile.getTimestamps(userId)`.
  </Accordion>

  <Accordion title="Reading a wrapper around the value">
    The value routes answer with the value alone. `getCustomData`, `getData`, `getPrivateCustomData` and `patch`
    resolve to `["a", "b"]` or `"John Doe"`, not to `{ customData: { … } }` or `{ data: { id, fullName } }`, and
    `data` no longer echoes the profile id. A `data` property that is not set resolves to `null`; a name outside the
    `data` schema is a **404** on `get`, `patch` and `deleteProperty` alike.

    Needs a server that ships ES-34373 (11.15.0 and later; 26.0.1).
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="User settings" href="/atomic/users/user-settings">
    The other per-user store, and when to use which.
  </Card>

  <Card title="Finding principals" href="/atomic/users/security-principals">
    Looking up the users whose profiles you display.
  </Card>

  <Card title="The current user" href="/atomic/users/principal">
    The identity a profile is keyed on.
  </Card>
</Cards>
