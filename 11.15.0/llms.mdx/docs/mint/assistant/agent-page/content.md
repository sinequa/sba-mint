# The agent page (/mint/assistant/agent-page)



`/chat` is the **agentic generation** of conversational search, and the one new work belongs on. It is
not the assistant page with a different name: different library, different configuration, different theme
contract, different translations. Start from [the comparison table](/mint/assistant) if you have not read it.

<Callout type="warn" title="Mint's customisation surface here is declared and unused">
  The page layout accepts seven pass-through inputs — a welcome component, an empty state, an error
  component, toolbar actions, a providers hook, input filters. &#x2A;*Neither of the two hosts binds any of
  them.** They are permanently undefined, so the global providers always win.

  Worth knowing before wiring something into them: the plumbing exists, and nothing currently flows
  through it.
</Callout>

## The layout [#the-layout]

No in-page column. A resizable split, and a sheet below the breakpoint.

<TypeTable
  type="{
  &#x22;Desktop, no document open&#x22;: {
    type: &#x22;one panel at 100%&#x22;,
    description: &#x22;The preview panel and its drag handle are not created at all until a document opens.&#x22;
  },
  &#x22;Desktop, document open&#x22;: {
    type: &#x22;60/40, draggable&#x22;,
    description: &#x22;Set once after render, and back to 100/0 on close.&#x22;
  },
  &#x22;Below the breakpoint&#x22;: {
    type: &#x22;a full-size sheet&#x22;,
    description:
      &#x22;Because a resizable panel's percentage flex-basis put it underneath the shell's fixed header. The reasoning is written at the mount site.&#x22;
  },
  &#x22;Saved chats&#x22;: {
    type: &#x22;the application sidebar&#x22;,
    description:
      &#x22;Not a column in the page. Mint used to render them as a floating panel inside the page; that was moved into the sidebar, which also closed the last intentional divergence from the library's own demo.&#x22;
  }
}"
/>

## The connection toasts [#the-connection-toasts]

The library announces reconnection through **DOM custom events**, and Mint listens for three of them on
`document` to raise toasts. The retry schedule is a library default — the injection point for overriding
it is optional and never provided — so the message always reads "Attempt (n/5)".

<Callout type="warn" title="Two things about this block">
  The three toast messages are **hardcoded English**, while the page title immediately above them goes
  through Transloco. In a French or German interface those three stay English.

  And a newer version of the library ships a directive that does this job itself. Mounting it — as the
  library's own demo does — **without deleting this block** produces two toasts per reconnect attempt. That
  directive does not exist in the version Mint currently runs, so this is a trap for the next upgrade
  rather than a present bug.
</Callout>

There is also a sixteen-line bridge from the library's notification service to toasts, copied from the
demo, which **can never fire**: nothing in the library ever calls the method it listens to.

## The theme gate [#the-theme-gate]

The agent's tokens exist only on this route. Every one is written as
`var(--agt-gate, <galactik token>)`, and a class on `<html>` opens the gate — because two Tailwind passes
collide in `@layer utilities` and a second bundle is therefore impossible. The full reasoning is on
[Theming](/mint/core/theming).

The library's own `utilities.css` **is** imported, and it supplies a handful of classes the token bridge
cannot: the glass backdrop, the menu shadows, the thinking-dot animation.

<Callout type="warn" title="A comment invites you to delete a block that is in use">
  The sidebar section of the theme bridge is attributed to the settings modal — a component Mint never
  mounts. But those same classes are used by the **saved-chats list**, which Mint does mount in its own
  sidebar. Deleting that block on the stated reasoning strips its colours.
</Callout>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The last message sits behind the composer for the first few frames">
    `--chat-input-height` is **not declared anywhere in Mint**. The library's demo declares it as a
    pre-measurement fallback, with a comment saying exactly why; Mint does not.

    The library reads it for the turn list's bottom padding and for the scroll-to-bottom button's position,
    then overwrites it from a resize observer. So until that observer fires — first paint of a chat, and after
    any remount — there is no padding, the last message is behind the pinned composer, and the content jumps
    once the measurement lands.
  </Accordion>

  <Accordion title="A token works here and renders transparent everywhere else">
    Four places in Mint read agent-gated tokens off this route. The most visible: below the breakpoint the
    mobile header is `bg-background` and **fixed**, so it renders transparent and page content scrolls
    visibly underneath it. Three search panels have the same problem.

    Use the application-layer token, `var(--background)`, not the agent's `--color-*` twin.
  </Accordion>

  <Accordion title="`/chat/anything` renders an empty chat rather than redirecting">
    The route declares `:id` before its catch-all redirect, and `:id` matches any single segment. The id page
    validates the id, fails, and passes nothing through — so you get a new chat instead of the redirect.
  </Accordion>

  <Accordion title="No impersonation banner on this page">
    The library's demo provides an impersonation component and mounts the matching directive. Mint provides
    neither, though both are exported.

    So while an administrator impersonates a user, `/chat` shows no banner and no toast on apply or revert —
    even though Mint surfaces the override state in the sidebar user menu.
  </Accordion>

  <Accordion title="The agent's own settings modal cannot be opened">
    Mint mounts it nowhere. Language, layout, theme, MCP servers and the logout entry it offers are all
    unreachable on this route.
  </Accordion>

  <Accordion title="Swapping in the library's resizable components does not work">
    Mint imports them from `@sinequa/galactik`, the demo from `@sinequa/agent`. The two share selectors, so
    importing both into one component fails — and the mobile-stacking input the demo relies on exists only in
    the agent's copy.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="The assistant page" href="/mint/assistant/assistant-page">
    The other chat product, and the search context it reads.
  </Card>

  <Card title="Theming" href="/mint/core/theming">
    Why the gate exists, and what a single Tailwind pass forces.
  </Card>

  <Card title="Attachments and upload" href="/mint/assistant/attachments-and-upload">
    The image limits that apply here and nowhere else.
  </Card>
</Cards>
