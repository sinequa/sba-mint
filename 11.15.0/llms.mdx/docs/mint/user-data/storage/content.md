# Where user data lives (/mint/user-data/storage)



Bookmarks, collections, saved searches and recent searches all live in the same place and travel the
same way. That is convenient, and it means one class of bug affects all four — which is the real reason
this page exists.

The favorites of the History panel (`favoriteSearches`) and the quick filters (`quickFilters`) are stored the
same way, under their own keys. Both **roll back** the visible list when the write fails, which the four
older kinds do not — the pitfalls below are about those.

## One endpoint [#one-endpoint]

```mermaid
flowchart TD
  A["the interface"] --> B["a store method"]
  B --> C["injectUserSettingsPatch"]
  C --> D["POST api/v1/usersettings, action patch"]
  E["startup"] --> F["GET api/v1/usersettings, action load"]
  F --> G["layered over the defaults"]
```

<TypeTable
  type="{
  &#x22;Where&#x22;: {
    type: &#x22;the Sinequa user settings&#x22;,
    description: &#x22;api/v1/usersettings — load on startup, patch on every change. Nothing is stored in the browser: no localStorage, no sessionStorage, anywhere in this domain.&#x22;
  },
  &#x22;Scope&#x22;: {
    type: &#x22;per user AND per application&#x22;,
    description:
      &#x22;The application name is a query parameter on the read and is injected into the body of every write. Two SBAs on the same server therefore have entirely separate bookmarks.&#x22;
  },
  &#x22;What survives&#x22;: {
    type: &#x22;a reload, another browser, another machine&#x22;,
    description: &#x22;It is server-side. What does not survive is a change of user — see below.&#x22;
  },
  &#x22;One write path&#x22;: {
    type: &#x22;patch, never save&#x22;,
    description:
      &#x22;All six features go through the same helper, which only ever patches. A full save exists in the client API and nothing in the store calls it.&#x22;
  }
}"
/>

**A change of user resets rather than inherits.** Initialisation layers the fetched settings **over the
defaults**, so a key the new user does not have goes back to empty instead of keeping the previous
user's value. That is deliberate: initialisation re-runs on every impersonation, and it is what makes
impersonation safe.

## Purging everything [#purging-everything]

The user menu offers a reset, which calls the API's own reset — a full save of an empty object. There is
no partial purge and no expiry: nothing ages out on its own.

## Pitfalls [#pitfalls]

All three are variations of the same shape, and they are the reason this page comes first.

<Accordions>
  <Accordion title="A success toast appears and nothing was written">
    The write is a **no-op before the first successful load**. If loading the settings failed — a 401, a
    network error — the patch logs a debug line and returns. It *resolves*, so the caller believes it wrote,
    the local state updates, and the success notification fires.

    Nothing in the interface says otherwise. The value is simply gone on the next load.
  </Accordion>

  <Accordion title="A green success and a red error appear side by side">
    Four places start the persistence promise without awaiting or catching it, then notify success
    immediately — bookmarks, saved searches, and the saved-search popover twice.

    So on a 500 the user sees **both**. And on a 401 or a 404 — neither of which produces a toast at all,
    see [Errors](/mint/core/errors) — they see **only the success**, and the change is undone on reload.
  </Accordion>

  <Accordion title="A deletion reappears on reload, then vanishes on its own later">
    The remove paths splice the entry out of the state array **before** awaiting the write. If the write
    throws, the visible list is unchanged — but the state no longer holds the entry.

    The next *successful* write, for something else entirely, then persists that deletion. Applies to
    bookmarks, collections and both kinds of saved search.
  </Accordion>

  <Accordion title="A failed write raises no toast at all">
    The notification rule is four statuses — 400, 403, 500, 503 — on both request channels. A 401 outside
    impersonation, and any network failure without a status, produce nothing.

    Which of those the user-settings endpoint actually returns when it refuses has not been established
    here, so it is worth checking before relying on the user being told.
  </Accordion>
</Accordions>

<Callout type="warn" title="Not verified here">
  Whether the server's `patch` merges at the top level of keys — the client assumes it does, sending
  `{ bookmarks: [...] }` and expecting recent searches to be untouched. Nothing in this repository proves
  it. Confirm against the web service's documentation before relying on it.
</Callout>

## What's next [#whats-next]

<Cards>
  <Card title="Bookmarks and collections" href="/mint/user-data/bookmarks-and-collections">
    The two features most exposed to the pitfalls above.
  </Card>

  <Card title="Saved and recent searches" href="/mint/user-data/saved-and-recent-searches">
    Automatic versus deliberate, and what each one stores.
  </Card>

  <Card title="Errors" href="/mint/core/errors">
    Why only four statuses reach the user.
  </Card>
</Cards>
