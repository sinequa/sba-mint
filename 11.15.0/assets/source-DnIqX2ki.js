import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`The agent page`,description:`A separate product at /chat — its own configuration JSON, its own theme gate, a resizable split instead of a sheet, and the connection toasts Mint wires by hand.`,icon:`Bot`},i=`

\`/chat\` is the **agentic generation** of conversational search, and the one new work belongs on. It is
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
\`document\` to raise toasts. The retry schedule is a library default — the injection point for overriding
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
\`var(--agt-gate, <galactik token>)\`, and a class on \`<html>\` opens the gate — because two Tailwind passes
collide in \`@layer utilities\` and a second bundle is therefore impossible. The full reasoning is on
[Theming](/mint/core/theming).

The library's own \`utilities.css\` **is** imported, and it supplies a handful of classes the token bridge
cannot: the glass backdrop, the menu shadows, the thinking-dot animation.

<Callout type="warn" title="A comment invites you to delete a block that is in use">
  The sidebar section of the theme bridge is attributed to the settings modal — a component Mint never
  mounts. But those same classes are used by the **saved-chats list**, which Mint does mount in its own
  sidebar. Deleting that block on the stated reasoning strips its colours.
</Callout>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The last message sits behind the composer for the first few frames">
    \`--chat-input-height\` is **not declared anywhere in Mint**. The library's demo declares it as a
    pre-measurement fallback, with a comment saying exactly why; Mint does not.

    The library reads it for the turn list's bottom padding and for the scroll-to-bottom button's position,
    then overwrites it from a resize observer. So until that observer fires — first paint of a chat, and after
    any remount — there is no padding, the last message is behind the pinned composer, and the content jumps
    once the measurement lands.
  </Accordion>

  <Accordion title="A token works here and renders transparent everywhere else">
    Four places in Mint read agent-gated tokens off this route. The most visible: below the breakpoint the
    mobile header is \`bg-background\` and **fixed**, so it renders transparent and page content scrolls
    visibly underneath it. Three search panels have the same problem.

    Use the application-layer token, \`var(--background)\`, not the agent's \`--color-*\` twin.
  </Accordion>

  <Accordion title="\`/chat/anything\` renders an empty chat rather than redirecting">
    The route declares \`:id\` before its catch-all redirect, and \`:id\` matches any single segment. The id page
    validates the id, fails, and passes nothing through — so you get a new chat instead of the redirect.
  </Accordion>

  <Accordion title="No impersonation banner on this page">
    The library's demo provides an impersonation component and mounts the matching directive. Mint provides
    neither, though both are exported.

    So while an administrator impersonates a user, \`/chat\` shows no banner and no toast on apply or revert —
    even though Mint surfaces the override state in the sidebar user menu.
  </Accordion>

  <Accordion title="The agent's own settings modal cannot be opened">
    Mint mounts it nowhere. Language, layout, theme, MCP servers and the logout entry it offers are all
    unreachable on this route.
  </Accordion>

  <Accordion title="Swapping in the library's resizable components does not work">
    Mint imports them from \`@sinequa/galactik\`, the demo from \`@sinequa/agent\`. The two share selectors, so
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
`,a={contents:[{heading:void 0,content:`\`/chat\` is the **agentic generation** of conversational search, and the one new work belongs on. It is
not the assistant page with a different name: different library, different configuration, different theme
contract, different translations. Start from the comparison table if you have not read it.`},{heading:void 0,content:`The page layout accepts seven pass-through inputs — a welcome component, an empty state, an error
component, toolbar actions, a providers hook, input filters. &#x2A;*Neither of the two hosts binds any of
them.** They are permanently undefined, so the global providers always win.`},{heading:void 0,content:`Worth knowing before wiring something into them: the plumbing exists, and nothing currently flows
through it.`},{heading:`the-layout`,content:`No in-page column. A resizable split, and a sheet below the breakpoint.`},{heading:`the-layout`,content:`<TypeTable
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
/>`},{heading:`the-connection-toasts`,content:`The library announces reconnection through **DOM custom events**, and Mint listens for three of them on
\`document\` to raise toasts. The retry schedule is a library default — the injection point for overriding
it is optional and never provided — so the message always reads "Attempt (n/5)".`},{heading:`the-connection-toasts`,content:`The three toast messages are **hardcoded English**, while the page title immediately above them goes
through Transloco. In a French or German interface those three stay English.`},{heading:`the-connection-toasts`,content:`And a newer version of the library ships a directive that does this job itself. Mounting it — as the
library's own demo does — **without deleting this block** produces two toasts per reconnect attempt. That
directive does not exist in the version Mint currently runs, so this is a trap for the next upgrade
rather than a present bug.`},{heading:`the-connection-toasts`,content:`There is also a sixteen-line bridge from the library's notification service to toasts, copied from the
demo, which **can never fire**: nothing in the library ever calls the method it listens to.`},{heading:`the-theme-gate`,content:"The agent's tokens exist only on this route. Every one is written as\n`var(--agt-gate, <galactik token>)`, and a class on `<html>` opens the gate — because two Tailwind passes\ncollide in `@layer utilities` and a second bundle is therefore impossible. The full reasoning is on\nTheming."},{heading:`the-theme-gate`,content:"The library's own `utilities.css` **is** imported, and it supplies a handful of classes the token bridge\ncannot: the glass backdrop, the menu shadows, the thinking-dot animation."},{heading:`the-theme-gate`,content:`The sidebar section of the theme bridge is attributed to the settings modal — a component Mint never
mounts. But those same classes are used by the **saved-chats list**, which Mint does mount in its own
sidebar. Deleting that block on the stated reasoning strips its colours.`},{heading:`pitfalls`,content:"`--chat-input-height` is **not declared anywhere in Mint**. The library's demo declares it as a\npre-measurement fallback, with a comment saying exactly why; Mint does not."},{heading:`pitfalls`,content:`The library reads it for the turn list's bottom padding and for the scroll-to-bottom button's position,
then overwrites it from a resize observer. So until that observer fires — first paint of a chat, and after
any remount — there is no padding, the last message is behind the pinned composer, and the content jumps
once the measurement lands.`},{heading:`pitfalls`,content:`Four places in Mint read agent-gated tokens off this route. The most visible: below the breakpoint the
mobile header is \`bg-background\` and **fixed**, so it renders transparent and page content scrolls
visibly underneath it. Three search panels have the same problem.`},{heading:`pitfalls`,content:"Use the application-layer token, `var(--background)`, not the agent's `--color-*` twin."},{heading:`pitfalls`,content:"The route declares `:id` before its catch-all redirect, and `:id` matches any single segment. The id page\nvalidates the id, fails, and passes nothing through — so you get a new chat instead of the redirect."},{heading:`pitfalls`,content:`The library's demo provides an impersonation component and mounts the matching directive. Mint provides
neither, though both are exported.`},{heading:`pitfalls`,content:"So while an administrator impersonates a user, `/chat` shows no banner and no toast on apply or revert —\neven though Mint surfaces the override state in the sidebar user menu."},{heading:`pitfalls`,content:`Mint mounts it nowhere. Language, layout, theme, MCP servers and the logout entry it offers are all
unreachable on this route.`},{heading:`pitfalls`,content:"Mint imports them from `@sinequa/galactik`, the demo from `@sinequa/agent`. The two share selectors, so\nimporting both into one component fails — and the mobile-stacking input the demo relies on exists only in\nthe agent's copy."},{heading:`whats-next`,content:`The other chat product, and the search context it reads.`},{heading:`whats-next`,content:`Why the gate exists, and what a single Tailwind pass forces.`},{heading:`whats-next`,content:`The image limits that apply here and nowhere else.`}],headings:[{id:`the-layout`,content:`The layout`},{id:`the-connection-toasts`,content:`The connection toasts`},{id:`the-theme-gate`,content:`The theme gate`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#the-layout`,title:(0,n.jsx)(n.Fragment,{children:`The layout`})},{depth:2,url:`#the-connection-toasts`,title:(0,n.jsx)(n.Fragment,{children:`The connection toasts`})},{depth:2,url:`#the-theme-gate`,title:(0,n.jsx)(n.Fragment,{children:`The theme gate`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,p:`p`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,TypeTable:c}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`/chat`}),` is the `,(0,n.jsx)(t.strong,{children:`agentic generation`}),` of conversational search, and the one new work belongs on. It is
not the assistant page with a different name: different library, different configuration, different theme
contract, different translations. Start from `,(0,n.jsx)(t.a,{href:`/mint/assistant`,children:`the comparison table`}),` if you have not read it.`]}),`
`,(0,n.jsxs)(a,{type:`warn`,title:`Mint's customisation surface here is declared and unused`,children:[(0,n.jsxs)(t.p,{children:[`The page layout accepts seven pass-through inputs — a welcome component, an empty state, an error
component, toolbar actions, a providers hook, input filters. `,(0,n.jsx)(t.strong,{children:`Neither of the two hosts binds any of
them.`}),` They are permanently undefined, so the global providers always win.`]}),(0,n.jsx)(t.p,{children:`Worth knowing before wiring something into them: the plumbing exists, and nothing currently flows
through it.`})]}),`
`,(0,n.jsx)(t.h2,{id:`the-layout`,children:`The layout`}),`
`,(0,n.jsx)(t.p,{children:`No in-page column. A resizable split, and a sheet below the breakpoint.`}),`
`,(0,n.jsx)(c,{type:{"Desktop, no document open":{type:`one panel at 100%`,description:`The preview panel and its drag handle are not created at all until a document opens.`},"Desktop, document open":{type:`60/40, draggable`,description:`Set once after render, and back to 100/0 on close.`},"Below the breakpoint":{type:`a full-size sheet`,description:`Because a resizable panel's percentage flex-basis put it underneath the shell's fixed header. The reasoning is written at the mount site.`},"Saved chats":{type:`the application sidebar`,description:`Not a column in the page. Mint used to render them as a floating panel inside the page; that was moved into the sidebar, which also closed the last intentional divergence from the library's own demo.`}}}),`
`,(0,n.jsx)(t.h2,{id:`the-connection-toasts`,children:`The connection toasts`}),`
`,(0,n.jsxs)(t.p,{children:[`The library announces reconnection through `,(0,n.jsx)(t.strong,{children:`DOM custom events`}),`, and Mint listens for three of them on
`,(0,n.jsx)(t.code,{children:`document`}),` to raise toasts. The retry schedule is a library default — the injection point for overriding
it is optional and never provided — so the message always reads "Attempt (n/5)".`]}),`
`,(0,n.jsxs)(a,{type:`warn`,title:`Two things about this block`,children:[(0,n.jsxs)(t.p,{children:[`The three toast messages are `,(0,n.jsx)(t.strong,{children:`hardcoded English`}),`, while the page title immediately above them goes
through Transloco. In a French or German interface those three stay English.`]}),(0,n.jsxs)(t.p,{children:[`And a newer version of the library ships a directive that does this job itself. Mounting it — as the
library's own demo does — `,(0,n.jsx)(t.strong,{children:`without deleting this block`}),` produces two toasts per reconnect attempt. That
directive does not exist in the version Mint currently runs, so this is a trap for the next upgrade
rather than a present bug.`]})]}),`
`,(0,n.jsxs)(t.p,{children:[`There is also a sixteen-line bridge from the library's notification service to toasts, copied from the
demo, which `,(0,n.jsx)(t.strong,{children:`can never fire`}),`: nothing in the library ever calls the method it listens to.`]}),`
`,(0,n.jsx)(t.h2,{id:`the-theme-gate`,children:`The theme gate`}),`
`,(0,n.jsxs)(t.p,{children:[`The agent's tokens exist only on this route. Every one is written as
`,(0,n.jsx)(t.code,{children:`var(--agt-gate, <galactik token>)`}),`, and a class on `,(0,n.jsx)(t.code,{children:`<html>`}),` opens the gate — because two Tailwind passes
collide in `,(0,n.jsx)(t.code,{children:`@layer utilities`}),` and a second bundle is therefore impossible. The full reasoning is on
`,(0,n.jsx)(t.a,{href:`/mint/core/theming`,children:`Theming`}),`.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The library's own `,(0,n.jsx)(t.code,{children:`utilities.css`}),` `,(0,n.jsx)(t.strong,{children:`is`}),` imported, and it supplies a handful of classes the token bridge
cannot: the glass backdrop, the menu shadows, the thinking-dot animation.`]}),`
`,(0,n.jsx)(a,{type:`warn`,title:`A comment invites you to delete a block that is in use`,children:(0,n.jsxs)(t.p,{children:[`The sidebar section of the theme bridge is attributed to the settings modal — a component Mint never
mounts. But those same classes are used by the `,(0,n.jsx)(t.strong,{children:`saved-chats list`}),`, which Mint does mount in its own
sidebar. Deleting that block on the stated reasoning strips its colours.`]})}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`The last message sits behind the composer for the first few frames`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`--chat-input-height`}),` is `,(0,n.jsx)(t.strong,{children:`not declared anywhere in Mint`}),`. The library's demo declares it as a
pre-measurement fallback, with a comment saying exactly why; Mint does not.`]}),(0,n.jsx)(t.p,{children:`The library reads it for the turn list's bottom padding and for the scroll-to-bottom button's position,
then overwrites it from a resize observer. So until that observer fires — first paint of a chat, and after
any remount — there is no padding, the last message is behind the pinned composer, and the content jumps
once the measurement lands.`})]}),(0,n.jsxs)(r,{title:`A token works here and renders transparent everywhere else`,children:[(0,n.jsxs)(t.p,{children:[`Four places in Mint read agent-gated tokens off this route. The most visible: below the breakpoint the
mobile header is `,(0,n.jsx)(t.code,{children:`bg-background`}),` and `,(0,n.jsx)(t.strong,{children:`fixed`}),`, so it renders transparent and page content scrolls
visibly underneath it. Three search panels have the same problem.`]}),(0,n.jsxs)(t.p,{children:[`Use the application-layer token, `,(0,n.jsx)(t.code,{children:`var(--background)`}),`, not the agent's `,(0,n.jsx)(t.code,{children:`--color-*`}),` twin.`]})]}),(0,n.jsx)(r,{title:"`/chat/anything` renders an empty chat rather than redirecting",children:(0,n.jsxs)(t.p,{children:[`The route declares `,(0,n.jsx)(t.code,{children:`:id`}),` before its catch-all redirect, and `,(0,n.jsx)(t.code,{children:`:id`}),` matches any single segment. The id page
validates the id, fails, and passes nothing through — so you get a new chat instead of the redirect.`]})}),(0,n.jsxs)(r,{title:`No impersonation banner on this page`,children:[(0,n.jsx)(t.p,{children:`The library's demo provides an impersonation component and mounts the matching directive. Mint provides
neither, though both are exported.`}),(0,n.jsxs)(t.p,{children:[`So while an administrator impersonates a user, `,(0,n.jsx)(t.code,{children:`/chat`}),` shows no banner and no toast on apply or revert —
even though Mint surfaces the override state in the sidebar user menu.`]})]}),(0,n.jsx)(r,{title:`The agent's own settings modal cannot be opened`,children:(0,n.jsx)(t.p,{children:`Mint mounts it nowhere. Language, layout, theme, MCP servers and the logout entry it offers are all
unreachable on this route.`})}),(0,n.jsx)(r,{title:`Swapping in the library's resizable components does not work`,children:(0,n.jsxs)(t.p,{children:[`Mint imports them from `,(0,n.jsx)(t.code,{children:`@sinequa/galactik`}),`, the demo from `,(0,n.jsx)(t.code,{children:`@sinequa/agent`}),`. The two share selectors, so
importing both into one component fails — and the mobile-stacking input the demo relies on exists only in
the agent's copy.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`The assistant page`,href:`/mint/assistant/assistant-page`,children:(0,n.jsx)(t.p,{children:`The other chat product, and the search context it reads.`})}),(0,n.jsx)(o,{title:`Theming`,href:`/mint/core/theming`,children:(0,n.jsx)(t.p,{children:`Why the gate exists, and what a single Tailwind pass forces.`})}),(0,n.jsx)(o,{title:`Attachments and upload`,href:`/mint/assistant/attachments-and-upload`,children:(0,n.jsx)(t.p,{children:`The image limits that apply here and nowhere else.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};