import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`User profile`,description:`The business profile — job title, organisation, skills — which is a different store from user settings, with a per-property API.`,icon:`IdCard`},i=`

Not to be confused with [user settings](/atomic/users/user-settings). Settings are the user's *preferences*; the profile is
their *identity in the organisation* — the information an expert-finder or a people directory displays.

|         | Settings                   | Profile                                   |
| ------- | -------------------------- | ----------------------------------------- |
| API     | v1 \`usersettings\`          | v2 \`user-profile\`                         |
| Shape   | Free-form, extended by you | Declared: \`data\` + \`customData\`           |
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
      &#x22;Reads a profile. Any user's, not only your own. The body is \`{ data, customData, privateCustomData }\`: no \`created\` / \`modified\`.&#x22;,
  },
  &#x22;userProfile.getTimestamps(userId)&#x22;: {
    type: &#x22;Promise<UserProfileTimestamps>&#x22;,
    description:
      &#x22;The \`created\` / \`modified\` dates of a profile, read from the \`X-Created\` / \`X-Modified\` headers of \`HEAD\`. No response body carries them.&#x22;,
  },
  &#x22;userProfile.getCustomData(userId, path)&#x22;: {
    type: &#x22;Promise<unknown>&#x22;,
    description:
      &#x22;Reads one branch of \`customData\` (\`\\&#x22;preferences/obj\\&#x22;\` or \`[\\&#x22;preferences\\&#x22;, \\&#x22;obj\\&#x22;]\`) without loading the whole profile. Resolves to the stored value **alone** (an array element is the element itself; a stored \`null\` is \`null\`). A missing path is a 404.&#x22;,
  },
  &#x22;userProfile.getData(userId, propertyName)&#x22;: {
    type: &#x22;Promise<string | null>&#x22;,
    description:
      &#x22;Reads one property of \`data\`, alone. \`null\` when it is not set; a 404 for an unknown user or a name outside the \`data\` schema.&#x22;,
  },
  &#x22;userProfile.getPrivateCustomData(path)&#x22;: {
    type: &#x22;Promise<unknown>&#x22;,
    description:
      &#x22;Reads a branch of the **caller's own** private custom data. No user id: the server resolves the user from the authentication.&#x22;,
  },
  &#x22;userProfile.create(profile)&#x22;: {
    type: &#x22;Promise<UserProfile>&#x22;,
    description: &#x22;Creates one. \`data.id\` identifies the user it belongs to.&#x22;,
  },
  &#x22;userProfile.patch(profile, category, propertyName)&#x22;: {
    type: &#x22;Promise<unknown>&#x22;,
    description:
      &#x22;Updates one property. The URL is built from \`profile.data.id\`, the category and the property name — so the id must be present. Resolves to the value the server read back, **alone** (not a profile).&#x22;,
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

A \`UserProfile\` is \`{ data: UserProfileData, customData?, privateCustomData? }\`. \`data\` declares \`id\`, \`mail\`,
\`fullName\`, and the optional \`jobTitle\`, \`group\`, \`organisation\`, \`location\`, \`profilePhoto\` and \`skills\`.
\`customData\` is the free-form part, and it is hierarchical: \`patch\`, \`deleteProperty\` and \`getCustomData\` take a
nested path (\`"preferences/obj"\`, or \`["preferences", "obj"]\`) down to 64 levels, and only touch that branch — its
siblings are left alone. \`patch\` sends the value found at that path in the profile you pass. \`data\` stays flat.

## Reading and editing a profile [#reading-and-editing-a-profile]

<CodeSample id="profile-edit" title="Show a profile, edit one field">
  <Lang value="js">
    \`\`\`ts title="src/profile.ts"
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
     * Updates one property. The request URL is built from \`profile.data.id\`, so the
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
    \`\`\`
  </Lang>

  <Lang value="angular">
    \`\`\`ts title="src/app/profile.service.ts"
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
       * Updates one property. The URL is built from \`profile.data.id\`, so the object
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
    \`\`\`
  </Lang>

  <Lang value="react">
    \`\`\`ts title="src/useProfile.ts"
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
       * Updates one property. The URL is built from \`profile.data.id\`, so the object
       * passed must carry it — sending only the changed field fails.
       */
      const setProperty = useCallback(
        async <K extends keyof UserProfile["data"]>(key: K, value: UserProfile["data"][K]) => {
          if (!profile) return;

          // \`patch\` resolves to the written value alone, not to a profile: merge it back.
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
    \`\`\`
  </Lang>
</CodeSample>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Patching without data.id">
    The request URL is \`api/v2/user-profile/{data.id}/{category}/{property}\`. Passing only the field you changed —
    \`{ data: { jobTitle: "…" } }\` — builds a URL with \`undefined\` in it, and the request fails on a path that looks
    almost right.

    Spread the existing \`data\`, as all three examples do.
  </Accordion>

  <Accordion title="A slash in a customData key">
    In \`customData\`, a string path is split on \`/\`: \`"a/b"\` means key \`b\` inside \`a\`. For a key that really contains
    a slash, pass segments — \`["a/b"]\` — and it is sent as \`%2F\`. Before hierarchical \`customData\`, \`"a/b"\` was
    sent as a single encoded key.

    The server needs 11.14.0 or later for nested paths. Patching an array element (\`remoteWorkDays/1\`) was reported
    as failing during QA of ES-31828; check it against your server before relying on it.
  </Accordion>

  <Accordion title="Confusing the profile with user settings">
    Different API version, different store, different write semantics. Putting a page-size preference in the profile
    means it appears in a people directory; putting a job title in settings means nobody else can read it.

    Preferences → [settings](/atomic/users/user-settings). Identity in the organisation → profile.
  </Accordion>

  <Accordion title="Assuming a profile exists">
    \`get\` fails for a user who has none — profiles are created, not implied by having an account. Handle the failure
    and offer \`create\`, rather than rendering an empty form that will fail to patch.
  </Accordion>

  <Accordion title="Editing anyone's profile because the API allows it">
    The calls take a user id, so nothing in the signature stops you from writing to somebody else's profile. What
    stops you is the server's rights — and a failure there is a \`401\` or \`403\` your interface should not have
    invited.

    Gate editing controls on the signed-in user, or on an administrative flag from
    [the principal](/atomic/users/principal).
  </Accordion>

  <Accordion title="Looking for created and modified in a response">
    No response body carries them: not \`get\`, not \`create\`, not \`patch\`, not \`deleteProperty\`. The server maintains
    them and exposes them as the \`X-Created\` / \`X-Modified\` headers of \`HEAD\` — read them with
    \`userProfile.getTimestamps(userId)\`.
  </Accordion>

  <Accordion title="Reading a wrapper around the value">
    The value routes answer with the value alone. \`getCustomData\`, \`getData\`, \`getPrivateCustomData\` and \`patch\`
    resolve to \`["a", "b"]\` or \`"John Doe"\`, not to \`{ customData: { … } }\` or \`{ data: { id, fullName } }\`, and
    \`data\` no longer echoes the profile id. A \`data\` property that is not set resolves to \`null\`; a name outside the
    \`data\` schema is a **404** on \`get\`, \`patch\` and \`deleteProperty\` alike.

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
`,a={contents:[{heading:void 0,content:`Not to be confused with user settings. Settings are the user's *preferences*; the profile is
their *identity in the organisation* — the information an expert-finder or a people directory displays.`},{heading:void 0,content:`Settings`},{heading:void 0,content:`Profile`},{heading:void 0,content:`API`},{heading:void 0,content:"v1 `usersettings`"},{heading:void 0,content:"v2 `user-profile`"},{heading:void 0,content:`Shape`},{heading:void 0,content:`Free-form, extended by you`},{heading:void 0,content:"Declared: `data` + `customData`"},{heading:void 0,content:`Written`},{heading:void 0,content:`Whole object, or merged`},{heading:void 0,content:`**One property at a time**`},{heading:void 0,content:`Holds`},{heading:void 0,content:`Page size, saved searches`},{heading:void 0,content:`Job title, organisation, location, skills`},{heading:`the-per-property-api`,content:`The write calls are unusual: they address a single property, by category and name, rather than sending an
object.`},{heading:`the-per-property-api`,content:`<TypeTable
  type="{
  &#x22;userProfile.get(userId)&#x22;: {
    type: &#x22;Promise<UserProfile>&#x22;,
    description:
      &#x22;Reads a profile. Any user's, not only your own. The body is \`{ data, customData, privateCustomData }\`: no \`created\` / \`modified\`.&#x22;,
  },
  &#x22;userProfile.getTimestamps(userId)&#x22;: {
    type: &#x22;Promise<UserProfileTimestamps>&#x22;,
    description:
      &#x22;The \`created\` / \`modified\` dates of a profile, read from the \`X-Created\` / \`X-Modified\` headers of \`HEAD\`. No response body carries them.&#x22;,
  },
  &#x22;userProfile.getCustomData(userId, path)&#x22;: {
    type: &#x22;Promise<unknown>&#x22;,
    description:
      &#x22;Reads one branch of \`customData\` (\`\\&#x22;preferences/obj\\&#x22;\` or \`[\\&#x22;preferences\\&#x22;, \\&#x22;obj\\&#x22;]\`) without loading the whole profile. Resolves to the stored value **alone** (an array element is the element itself; a stored \`null\` is \`null\`). A missing path is a 404.&#x22;,
  },
  &#x22;userProfile.getData(userId, propertyName)&#x22;: {
    type: &#x22;Promise<string | null>&#x22;,
    description:
      &#x22;Reads one property of \`data\`, alone. \`null\` when it is not set; a 404 for an unknown user or a name outside the \`data\` schema.&#x22;,
  },
  &#x22;userProfile.getPrivateCustomData(path)&#x22;: {
    type: &#x22;Promise<unknown>&#x22;,
    description:
      &#x22;Reads a branch of the **caller's own** private custom data. No user id: the server resolves the user from the authentication.&#x22;,
  },
  &#x22;userProfile.create(profile)&#x22;: {
    type: &#x22;Promise<UserProfile>&#x22;,
    description: &#x22;Creates one. \`data.id\` identifies the user it belongs to.&#x22;,
  },
  &#x22;userProfile.patch(profile, category, propertyName)&#x22;: {
    type: &#x22;Promise<unknown>&#x22;,
    description:
      &#x22;Updates one property. The URL is built from \`profile.data.id\`, the category and the property name — so the id must be present. Resolves to the value the server read back, **alone** (not a profile).&#x22;,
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
/>`},{heading:`the-per-property-api`,content:'A `UserProfile` is `{ data: UserProfileData, customData?, privateCustomData? }`. `data` declares `id`, `mail`,\n`fullName`, and the optional `jobTitle`, `group`, `organisation`, `location`, `profilePhoto` and `skills`.\n`customData` is the free-form part, and it is hierarchical: `patch`, `deleteProperty` and `getCustomData` take a\nnested path (`"preferences/obj"`, or `["preferences", "obj"]`) down to 64 levels, and only touch that branch — its\nsiblings are left alone. `patch` sends the value found at that path in the profile you pass. `data` stays flat.'},{heading:`pitfalls`,content:'The request URL is `api/v2/user-profile/{data.id}/{category}/{property}`. Passing only the field you changed —\n`{ data: { jobTitle: "…" } }` — builds a URL with `undefined` in it, and the request fails on a path that looks\nalmost right.'},{heading:`pitfalls`,content:"Spread the existing `data`, as all three examples do."},{heading:`pitfalls`,content:'In `customData`, a string path is split on `/`: `"a/b"` means key `b` inside `a`. For a key that really contains\na slash, pass segments — `["a/b"]` — and it is sent as `%2F`. Before hierarchical `customData`, `"a/b"` was\nsent as a single encoded key.'},{heading:`pitfalls`,content:"The server needs 11.14.0 or later for nested paths. Patching an array element (`remoteWorkDays/1`) was reported\nas failing during QA of ES-31828; check it against your server before relying on it."},{heading:`pitfalls`,content:`Different API version, different store, different write semantics. Putting a page-size preference in the profile
means it appears in a people directory; putting a job title in settings means nobody else can read it.`},{heading:`pitfalls`,content:`Preferences → settings. Identity in the organisation → profile.`},{heading:`pitfalls`,content:"`get` fails for a user who has none — profiles are created, not implied by having an account. Handle the failure\nand offer `create`, rather than rendering an empty form that will fail to patch."},{heading:`pitfalls`,content:"The calls take a user id, so nothing in the signature stops you from writing to somebody else's profile. What\nstops you is the server's rights — and a failure there is a `401` or `403` your interface should not have\ninvited."},{heading:`pitfalls`,content:`Gate editing controls on the signed-in user, or on an administrative flag from
the principal.`},{heading:`pitfalls`,content:"No response body carries them: not `get`, not `create`, not `patch`, not `deleteProperty`. The server maintains\nthem and exposes them as the `X-Created` / `X-Modified` headers of `HEAD` — read them with\n`userProfile.getTimestamps(userId)`."},{heading:`pitfalls`,content:'The value routes answer with the value alone. `getCustomData`, `getData`, `getPrivateCustomData` and `patch`\nresolve to `["a", "b"]` or `"John Doe"`, not to `{ customData: { … } }` or `{ data: { id, fullName } }`, and\n`data` no longer echoes the profile id. A `data` property that is not set resolves to `null`; a name outside the\n`data` schema is a **404** on `get`, `patch` and `deleteProperty` alike.'},{heading:`pitfalls`,content:`Needs a server that ships ES-34373 (11.15.0 and later; 26.0.1).`},{heading:`whats-next`,content:`The other per-user store, and when to use which.`},{heading:`whats-next`,content:`Looking up the users whose profiles you display.`},{heading:`whats-next`,content:`The identity a profile is keyed on.`}],headings:[{id:`the-per-property-api`,content:`The per-property API`},{id:`reading-and-editing-a-profile`,content:`Reading and editing a profile`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#the-per-property-api`,title:(0,n.jsx)(n.Fragment,{children:`The per-property API`})},{depth:2,url:`#reading-and-editing-a-profile`,title:(0,n.jsx)(n.Fragment,{children:`Reading and editing a profile`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`Not to be confused with `,(0,n.jsx)(t.a,{href:`/atomic/users/user-settings`,children:`user settings`}),`. Settings are the user's `,(0,n.jsx)(t.em,{children:`preferences`}),`; the profile is
their `,(0,n.jsx)(t.em,{children:`identity in the organisation`}),` — the information an expert-finder or a people directory displays.`]}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{}),(0,n.jsx)(t.th,{children:`Settings`}),(0,n.jsx)(t.th,{children:`Profile`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`API`}),(0,n.jsxs)(t.td,{children:[`v1 `,(0,n.jsx)(t.code,{children:`usersettings`})]}),(0,n.jsxs)(t.td,{children:[`v2 `,(0,n.jsx)(t.code,{children:`user-profile`})]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Shape`}),(0,n.jsx)(t.td,{children:`Free-form, extended by you`}),(0,n.jsxs)(t.td,{children:[`Declared: `,(0,n.jsx)(t.code,{children:`data`}),` + `,(0,n.jsx)(t.code,{children:`customData`})]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Written`}),(0,n.jsx)(t.td,{children:`Whole object, or merged`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.strong,{children:`One property at a time`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`Holds`}),(0,n.jsx)(t.td,{children:`Page size, saved searches`}),(0,n.jsx)(t.td,{children:`Job title, organisation, location, skills`})]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`the-per-property-api`,children:`The per-property API`}),`
`,(0,n.jsx)(t.p,{children:`The write calls are unusual: they address a single property, by category and name, rather than sending an
object.`}),`
`,(0,n.jsx)(u,{type:{"userProfile.get(userId)":{type:`Promise<UserProfile>`,description:"Reads a profile. Any user's, not only your own. The body is `{ data, customData, privateCustomData }`: no `created` / `modified`."},"userProfile.getTimestamps(userId)":{type:`Promise<UserProfileTimestamps>`,description:"The `created` / `modified` dates of a profile, read from the `X-Created` / `X-Modified` headers of `HEAD`. No response body carries them."},"userProfile.getCustomData(userId, path)":{type:`Promise<unknown>`,description:'Reads one branch of `customData` (`"preferences/obj"` or `["preferences", "obj"]`) without loading the whole profile. Resolves to the stored value **alone** (an array element is the element itself; a stored `null` is `null`). A missing path is a 404.'},"userProfile.getData(userId, propertyName)":{type:`Promise<string | null>`,description:"Reads one property of `data`, alone. `null` when it is not set; a 404 for an unknown user or a name outside the `data` schema."},"userProfile.getPrivateCustomData(path)":{type:`Promise<unknown>`,description:`Reads a branch of the **caller's own** private custom data. No user id: the server resolves the user from the authentication.`},"userProfile.create(profile)":{type:`Promise<UserProfile>`,description:"Creates one. `data.id` identifies the user it belongs to."},"userProfile.patch(profile, category, propertyName)":{type:`Promise<unknown>`,description:"Updates one property. The URL is built from `profile.data.id`, the category and the property name — so the id must be present. Resolves to the value the server read back, **alone** (not a profile)."},"userProfile.patchPrivateCustomData(path, value)":{type:`Promise<unknown>`,description:`Writes a branch of the caller's own private custom data; resolves to the stored value.`},"userProfile.deleteProperty(profile, category, propertyName)":{type:`Promise<boolean>`,description:`Removes one property.`},"userProfile.deletePrivateCustomData(path)":{type:`Promise<boolean>`,description:`Removes a branch of the caller's own private custom data.`}}}),`
`,(0,n.jsxs)(t.p,{children:[`A `,(0,n.jsx)(t.code,{children:`UserProfile`}),` is `,(0,n.jsx)(t.code,{children:`{ data: UserProfileData, customData?, privateCustomData? }`}),`. `,(0,n.jsx)(t.code,{children:`data`}),` declares `,(0,n.jsx)(t.code,{children:`id`}),`, `,(0,n.jsx)(t.code,{children:`mail`}),`,
`,(0,n.jsx)(t.code,{children:`fullName`}),`, and the optional `,(0,n.jsx)(t.code,{children:`jobTitle`}),`, `,(0,n.jsx)(t.code,{children:`group`}),`, `,(0,n.jsx)(t.code,{children:`organisation`}),`, `,(0,n.jsx)(t.code,{children:`location`}),`, `,(0,n.jsx)(t.code,{children:`profilePhoto`}),` and `,(0,n.jsx)(t.code,{children:`skills`}),`.
`,(0,n.jsx)(t.code,{children:`customData`}),` is the free-form part, and it is hierarchical: `,(0,n.jsx)(t.code,{children:`patch`}),`, `,(0,n.jsx)(t.code,{children:`deleteProperty`}),` and `,(0,n.jsx)(t.code,{children:`getCustomData`}),` take a
nested path (`,(0,n.jsx)(t.code,{children:`"preferences/obj"`}),`, or `,(0,n.jsx)(t.code,{children:`["preferences", "obj"]`}),`) down to 64 levels, and only touch that branch — its
siblings are left alone. `,(0,n.jsx)(t.code,{children:`patch`}),` sends the value found at that path in the profile you pass. `,(0,n.jsx)(t.code,{children:`data`}),` stays flat.`]}),`
`,(0,n.jsx)(t.h2,{id:`reading-and-editing-a-profile`,children:`Reading and editing a profile`}),`
`,(0,n.jsxs)(s,{id:`profile-edit`,title:`Show a profile, edit one field`,children:[(0,n.jsx)(c,{value:`js`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/profile.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { createAtomicClient } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { UserProfile } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` client`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` createAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  app: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"<your-app>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  backendUrl: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"https://<your-sinequa-server>"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`initializeConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.auth.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`login`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// A profile belongs to a user id — usually the signed-in one to start with.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` principal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.api.principal.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`get`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` profile`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` UserProfile`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.api.userProfile.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`get`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(principal.id);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(profile.data.fullName, profile.data.jobTitle `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`??`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "(no job title)"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`/**`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:" * Updates one property. The request URL is built from `profile.data.id`, so the"})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` * object you pass must carry it — passing only the changed field fails.`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:` */`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` function`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` setJobTitle`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`profile`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` UserProfile`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`jobTitle`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.api.userProfile.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`patch`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    { data: { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`...`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`profile.data, jobTitle } },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    "data"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    "jobTitle"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  );`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` function`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` clearJobTitle`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`profile`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` UserProfile`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` client.api.userProfile.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`deleteProperty`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    { data: profile.data },`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    "data"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    "jobTitle"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  );`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})}),(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/app/profile.service.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Injectable, inject, resource, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { UserProfile } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SINEQUA } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "./sinequa"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Injectable`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ providedIn: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"root"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` })`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ProfileService`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` client`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`SINEQUA`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` userId`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`""`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` profile`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` resource`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    params`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` ({ id: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`userId`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() }),`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    loader`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: ({ `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`params`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      params.id `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`?`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.client.api.userProfile.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`get`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(params.id) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` Promise`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`resolve`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`),`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  });`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  /**`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:"   * Updates one property. The URL is built from `profile.data.id`, so the object"})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`   * passed must carry it — sending only the changed field fails.`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`   */`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` setProperty`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`K`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` extends`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` keyof`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` UserProfile`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"data"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]>(`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`    key`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` K`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`    value`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` UserProfile`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"data"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`][`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`K`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`],`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ) {`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` current`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.profile.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`value`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`!`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`current) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.client.api.userProfile.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`patch`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      { data: { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`...`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`current.data, [key]: value } },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      "data"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`      String`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(key),`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    );`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})}),(0,n.jsx)(c,{value:`react`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/useProfile.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { UserProfile } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { useCallback, useEffect, useState } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "react"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ready, sinequa } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "./sinequa"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` function`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` useProfile`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`userId`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` |`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` undefined`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`profile`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`setProfile`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`] `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` useState`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`UserProfile`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  useEffect`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`!`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`userId) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    let`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` active `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    ready`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      .`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`then`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` sinequa.api.userProfile.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`get`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(userId))`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      .`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`then`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`((`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`next`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` active `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`&&`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` setProfile`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(next));`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      active `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    };`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }, [userId]);`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  /**`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:"   * Updates one property. The URL is built from `profile.data.id`, so the object"})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`   * passed must carry it — sending only the changed field fails.`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`   */`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` setProperty`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` useCallback`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`K`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` extends`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` keyof`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` UserProfile`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"data"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`key`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` K`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`value`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` UserProfile`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"data"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`][`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`K`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`      if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`!`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`profile) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:"      // `patch` resolves to the written value alone, not to a profile: merge it back."})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`      const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` written`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` sinequa.api.userProfile.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`patch`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        { data: { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`...`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`profile.data, [key]: value } },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        "data"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`        String`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(key),`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      );`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`      setProfile`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`...`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`profile, data: { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`...`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`profile.data, [key]: written } });`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`      return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` written;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    },`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    [profile],`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  );`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { profile, setProperty };`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`Patching without data.id`,children:[(0,n.jsxs)(t.p,{children:[`The request URL is `,(0,n.jsx)(t.code,{children:`api/v2/user-profile/{data.id}/{category}/{property}`}),`. Passing only the field you changed —
`,(0,n.jsx)(t.code,{children:`{ data: { jobTitle: "…" } }`}),` — builds a URL with `,(0,n.jsx)(t.code,{children:`undefined`}),` in it, and the request fails on a path that looks
almost right.`]}),(0,n.jsxs)(t.p,{children:[`Spread the existing `,(0,n.jsx)(t.code,{children:`data`}),`, as all three examples do.`]})]}),(0,n.jsxs)(r,{title:`A slash in a customData key`,children:[(0,n.jsxs)(t.p,{children:[`In `,(0,n.jsx)(t.code,{children:`customData`}),`, a string path is split on `,(0,n.jsx)(t.code,{children:`/`}),`: `,(0,n.jsx)(t.code,{children:`"a/b"`}),` means key `,(0,n.jsx)(t.code,{children:`b`}),` inside `,(0,n.jsx)(t.code,{children:`a`}),`. For a key that really contains
a slash, pass segments — `,(0,n.jsx)(t.code,{children:`["a/b"]`}),` — and it is sent as `,(0,n.jsx)(t.code,{children:`%2F`}),`. Before hierarchical `,(0,n.jsx)(t.code,{children:`customData`}),`, `,(0,n.jsx)(t.code,{children:`"a/b"`}),` was
sent as a single encoded key.`]}),(0,n.jsxs)(t.p,{children:[`The server needs 11.14.0 or later for nested paths. Patching an array element (`,(0,n.jsx)(t.code,{children:`remoteWorkDays/1`}),`) was reported
as failing during QA of ES-31828; check it against your server before relying on it.`]})]}),(0,n.jsxs)(r,{title:`Confusing the profile with user settings`,children:[(0,n.jsx)(t.p,{children:`Different API version, different store, different write semantics. Putting a page-size preference in the profile
means it appears in a people directory; putting a job title in settings means nobody else can read it.`}),(0,n.jsxs)(t.p,{children:[`Preferences → `,(0,n.jsx)(t.a,{href:`/atomic/users/user-settings`,children:`settings`}),`. Identity in the organisation → profile.`]})]}),(0,n.jsx)(r,{title:`Assuming a profile exists`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`get`}),` fails for a user who has none — profiles are created, not implied by having an account. Handle the failure
and offer `,(0,n.jsx)(t.code,{children:`create`}),`, rather than rendering an empty form that will fail to patch.`]})}),(0,n.jsxs)(r,{title:`Editing anyone's profile because the API allows it`,children:[(0,n.jsxs)(t.p,{children:[`The calls take a user id, so nothing in the signature stops you from writing to somebody else's profile. What
stops you is the server's rights — and a failure there is a `,(0,n.jsx)(t.code,{children:`401`}),` or `,(0,n.jsx)(t.code,{children:`403`}),` your interface should not have
invited.`]}),(0,n.jsxs)(t.p,{children:[`Gate editing controls on the signed-in user, or on an administrative flag from
`,(0,n.jsx)(t.a,{href:`/atomic/users/principal`,children:`the principal`}),`.`]})]}),(0,n.jsx)(r,{title:`Looking for created and modified in a response`,children:(0,n.jsxs)(t.p,{children:[`No response body carries them: not `,(0,n.jsx)(t.code,{children:`get`}),`, not `,(0,n.jsx)(t.code,{children:`create`}),`, not `,(0,n.jsx)(t.code,{children:`patch`}),`, not `,(0,n.jsx)(t.code,{children:`deleteProperty`}),`. The server maintains
them and exposes them as the `,(0,n.jsx)(t.code,{children:`X-Created`}),` / `,(0,n.jsx)(t.code,{children:`X-Modified`}),` headers of `,(0,n.jsx)(t.code,{children:`HEAD`}),` — read them with
`,(0,n.jsx)(t.code,{children:`userProfile.getTimestamps(userId)`}),`.`]})}),(0,n.jsxs)(r,{title:`Reading a wrapper around the value`,children:[(0,n.jsxs)(t.p,{children:[`The value routes answer with the value alone. `,(0,n.jsx)(t.code,{children:`getCustomData`}),`, `,(0,n.jsx)(t.code,{children:`getData`}),`, `,(0,n.jsx)(t.code,{children:`getPrivateCustomData`}),` and `,(0,n.jsx)(t.code,{children:`patch`}),`
resolve to `,(0,n.jsx)(t.code,{children:`["a", "b"]`}),` or `,(0,n.jsx)(t.code,{children:`"John Doe"`}),`, not to `,(0,n.jsx)(t.code,{children:`{ customData: { … } }`}),` or `,(0,n.jsx)(t.code,{children:`{ data: { id, fullName } }`}),`, and
`,(0,n.jsx)(t.code,{children:`data`}),` no longer echoes the profile id. A `,(0,n.jsx)(t.code,{children:`data`}),` property that is not set resolves to `,(0,n.jsx)(t.code,{children:`null`}),`; a name outside the
`,(0,n.jsx)(t.code,{children:`data`}),` schema is a `,(0,n.jsx)(t.strong,{children:`404`}),` on `,(0,n.jsx)(t.code,{children:`get`}),`, `,(0,n.jsx)(t.code,{children:`patch`}),` and `,(0,n.jsx)(t.code,{children:`deleteProperty`}),` alike.`]}),(0,n.jsx)(t.p,{children:`Needs a server that ships ES-34373 (11.15.0 and later; 26.0.1).`})]})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`User settings`,href:`/atomic/users/user-settings`,children:(0,n.jsx)(t.p,{children:`The other per-user store, and when to use which.`})}),(0,n.jsx)(a,{title:`Finding principals`,href:`/atomic/users/security-principals`,children:(0,n.jsx)(t.p,{children:`Looking up the users whose profiles you display.`})}),(0,n.jsx)(a,{title:`The current user`,href:`/atomic/users/principal`,children:(0,n.jsx)(t.p,{children:`The identity a profile is keyed on.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};