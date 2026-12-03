import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Theming`,description:`How Mint supplies a theme to two libraries that do not ship one, why a single Tailwind pass is a constraint rather than a choice, and the gating mechanism that follows from it.`,icon:`Paintbrush`},i=`

The interesting problem here is not light and dark. It is that Mint consumes **two libraries with
two different theming contracts**, has to satisfy both at once, and can only run **one** Tailwind
pass to do it.

<Callout title="Mint does not use the library's theme engine">
  \`@sinequa/atomic-angular\` ships a complete one — \`THEMES\`, \`ThemeStore\`, \`ThemeProviderDirective\`,
  \`ThemeSelectorComponent\`, \`processCssVars\`, and four more exports. &#x2A;*Mint references none of them.**

  Theming here is CSS custom properties plus a \`.dark\` class on \`<html>\`. Nothing else. Stated up front
  because the library's API is the first thing anyone finds.
</Callout>

## Why one Tailwind pass [#why-one-tailwind-pass]

The obvious way to theme a library differently on one route is a second Tailwind bundle scoped to it.
That was tried, and it does not work: &#x2A;*two bundles collide in \`@layer utilities\`.**

The second bundle's \`.hidden\` outranked the first bundle's \`.md:block\`, and the sidebar disappeared. Layer
order is global; two passes cannot both own \`utilities\`.

So the constraint is: one pass, one set of utility classes, for everything.

## The gate [#the-gate]

Which forces the per-route difference down to **values** rather than rules. Every token in the agent
bridge is written as:

\`\`\`css title="src/styles/agent-theme.css"
--color-background: var(--agt-gate, var(--bg-neutral-white));
\`\`\`

\`:root\` sets \`--agt-gate\` to an **empty** value, so \`var()\` substitutes nothing, the declaration is
invalid, and it is dropped. On the chat route a class on \`<html>\` sets it to \`initial\` — guaranteed
invalid inside a \`var()\` — so the fallback applies.

The rules exist everywhere; only their values are gated.

<Callout type="warn" title="\`@theme static\` is load-bearing">
  The bridge declares its tokens in a \`@theme static\` block, not a plain one. The libraries read some
  variables as raw \`var(--color-focus)\` inside their own code, which Tailwind cannot detect — and would
  therefore tree-shake away.
</Callout>

## The two contracts [#the-two-contracts]

<TypeTable
  type="{
  &#x22;@sinequa/agent&#x22;: {
    type: &#x22;--color-* through the gate&#x22;,
    description:
      &#x22;Its own demo's theme.css is the reference shape. Mint reimplements it against galactik tokens, gated to the chat route, and imports the library's utilities.css for the handful of classes it defines itself.&#x22;
  },
  &#x22;sonner-a11y&#x22;: {
    type: &#x22;--sonner-* on the toaster host&#x22;,
    description:
      &#x22;The toasts render inside a shadow root, so no class from the page reaches them. Custom properties inherit through it; classes do not. Hence a token bridge and no dark block — every value already points at a semantic token.&#x22;
  }
}"
/>

The agent library also uses about twenty \`light-dark()\` functions, including on the host of its settings
modal. Mint declares \`color-scheme: light\` on \`:root\` and \`dark\` on \`.dark\` purely so those resolve to
the right branch — without it, every one falls back to light.

## Where \`.dark\` comes from [#where-dark-comes-from]

Four live writers: once after bootstrap, a reactive effect in the shell, a \`prefers-color-scheme\`
listener that only acts in system mode, and the user's own choice in the account menu. Persisted through
the user settings.

The effect rather than the one-shot is deliberate: a sign-out followed by a sign-in never reloads the
page, so a one-shot would leave the previous user's theme in place.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Dark mode flashes white during startup">
    Nothing sets \`.dark\` before first paint, and the body's background token resolves to the light value. The
    class arrives only after \`bootstrapApplication\` resolves — which waits on the whole authenticated
    startup.

    So a dark-theme user sees a white page for the length of that round trip, then a hard switch. Fixing it
    means an inline script in \`index.html\`, before Angular.
  </Accordion>

  <Accordion title="A class works on the chat route and renders transparent everywhere else">
    The gate. \`bg-background\`, \`text-foreground\` and \`text-muted-foreground\` resolve to nothing off that
    route, because their tokens live only in the gated bridge.

    Observable and currently live in four places, including the mobile header — which is \`fixed\` and
    therefore lets page content scroll visibly underneath it. Use the design-system semantic token,
    \`var(--bg-neutral-white)\`, not the agent's \`--color-*\` twin.
  </Accordion>

  <Accordion title="Two tokens in the application layer look like leftovers">
    \`--sage-975\` and \`--bg-success-lighter\` are referenced by the agent library and **absent from the design
    system**. They are declared in \`src/styles/app-defaults.css\` to fill that gap. Removing them leaves the
    agent's settings modal with a transparent background.
  </Accordion>

  <Accordion title="Text renders in the system font, never in the intended one">
    There is no \`@font-face\` for the **text family** on the live path. The body rule and the design system's
    \`--family-base\` both name Hanken Grotesk, and galactik reads that token — but the only place it is
    actually declared is the stylesheet of the static error pages, which the application never loads.

    The font files themselves **are** in the repository and **are** shipped by the build. What is missing is
    only the rule that loads them. (FontAwesome, by contrast, brings its own \`@font-face\` rules through the
    vendor layer, which is why icons work and text does not.)
  </Accordion>

  <Accordion title="A label disappears into its own background in dark mode">
    A pair of semantic tokens that each lighten independently — a "black text" token and a "white surface"
    token both moving toward light. For an inverted surface, pair a light-on-dark font token with a white
    background token instead of relying on the default pair.
  </Accordion>

  <Accordion title="A second layer-order declaration is a latent trap">
    The entry point declares six layers before any import; the design-system sheet redeclares four, without
    \`vendor\` or \`agent\`. The first declaration wins, so it is a no-op today.

    The day import order changes and that sheet comes first, \`vendor\` would be appended **after**
    \`utilities\`, FontAwesome would outrank the utilities again, and a \`sr-only @min-xl:not-sr-only\` label
    would stay invisible at every width — which is exactly the bug the entry point's comment describes as
    solved.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="CSS token layers" href="/mint/reference/css-tokens">
    The layered sheets, and which one you override.
  </Card>

  <Card title="Branding" href="/mint/customize/branding">
    What can be rebranded without a rebuild, and what cannot.
  </Card>

  <Card title="Errors" href="/mint/core/errors">
    The toasts whose colours depend on that token bridge.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`The interesting problem here is not light and dark. It is that Mint consumes **two libraries with
two different theming contracts**, has to satisfy both at once, and can only run **one** Tailwind
pass to do it.`},{heading:void 0,content:"`@sinequa/atomic-angular` ships a complete one — `THEMES`, `ThemeStore`, `ThemeProviderDirective`,\n`ThemeSelectorComponent`, `processCssVars`, and four more exports. &#x2A;*Mint references none of them.**"},{heading:void 0,content:"Theming here is CSS custom properties plus a `.dark` class on `<html>`. Nothing else. Stated up front\nbecause the library's API is the first thing anyone finds."},{heading:`why-one-tailwind-pass`,content:"The obvious way to theme a library differently on one route is a second Tailwind bundle scoped to it.\nThat was tried, and it does not work: &#x2A;*two bundles collide in `@layer utilities`.**"},{heading:`why-one-tailwind-pass`,content:"The second bundle's `.hidden` outranked the first bundle's `.md:block`, and the sidebar disappeared. Layer\norder is global; two passes cannot both own `utilities`."},{heading:`why-one-tailwind-pass`,content:`So the constraint is: one pass, one set of utility classes, for everything.`},{heading:`the-gate`,content:`Which forces the per-route difference down to **values** rather than rules. Every token in the agent
bridge is written as:`},{heading:`the-gate`,content:"`:root` sets `--agt-gate` to an **empty** value, so `var()` substitutes nothing, the declaration is\ninvalid, and it is dropped. On the chat route a class on `<html>` sets it to `initial` — guaranteed\ninvalid inside a `var()` — so the fallback applies."},{heading:`the-gate`,content:`The rules exist everywhere; only their values are gated.`},{heading:`the-gate`,content:"The bridge declares its tokens in a `@theme static` block, not a plain one. The libraries read some\nvariables as raw `var(--color-focus)` inside their own code, which Tailwind cannot detect — and would\ntherefore tree-shake away."},{heading:`the-two-contracts`,content:`<TypeTable
  type="{
  &#x22;@sinequa/agent&#x22;: {
    type: &#x22;--color-* through the gate&#x22;,
    description:
      &#x22;Its own demo's theme.css is the reference shape. Mint reimplements it against galactik tokens, gated to the chat route, and imports the library's utilities.css for the handful of classes it defines itself.&#x22;
  },
  &#x22;sonner-a11y&#x22;: {
    type: &#x22;--sonner-* on the toaster host&#x22;,
    description:
      &#x22;The toasts render inside a shadow root, so no class from the page reaches them. Custom properties inherit through it; classes do not. Hence a token bridge and no dark block — every value already points at a semantic token.&#x22;
  }
}"
/>`},{heading:`the-two-contracts`,content:"The agent library also uses about twenty `light-dark()` functions, including on the host of its settings\nmodal. Mint declares `color-scheme: light` on `:root` and `dark` on `.dark` purely so those resolve to\nthe right branch — without it, every one falls back to light."},{heading:`where-dark-comes-from`,content:`Four live writers: once after bootstrap, a reactive effect in the shell, a \`prefers-color-scheme\`
listener that only acts in system mode, and the user's own choice in the account menu. Persisted through
the user settings.`},{heading:`where-dark-comes-from`,content:`The effect rather than the one-shot is deliberate: a sign-out followed by a sign-in never reloads the
page, so a one-shot would leave the previous user's theme in place.`},{heading:`pitfalls`,content:"Nothing sets `.dark` before first paint, and the body's background token resolves to the light value. The\nclass arrives only after `bootstrapApplication` resolves — which waits on the whole authenticated\nstartup."},{heading:`pitfalls`,content:"So a dark-theme user sees a white page for the length of that round trip, then a hard switch. Fixing it\nmeans an inline script in `index.html`, before Angular."},{heading:`pitfalls`,content:"The gate. `bg-background`, `text-foreground` and `text-muted-foreground` resolve to nothing off that\nroute, because their tokens live only in the gated bridge."},{heading:`pitfalls`,content:"Observable and currently live in four places, including the mobile header — which is `fixed` and\ntherefore lets page content scroll visibly underneath it. Use the design-system semantic token,\n`var(--bg-neutral-white)`, not the agent's `--color-*` twin."},{heading:`pitfalls`,content:"`--sage-975` and `--bg-success-lighter` are referenced by the agent library and **absent from the design\nsystem**. They are declared in `src/styles/app-defaults.css` to fill that gap. Removing them leaves the\nagent's settings modal with a transparent background."},{heading:`pitfalls`,content:"There is no `@font-face` for the **text family** on the live path. The body rule and the design system's\n`--family-base` both name Hanken Grotesk, and galactik reads that token — but the only place it is\nactually declared is the stylesheet of the static error pages, which the application never loads."},{heading:`pitfalls`,content:`The font files themselves **are** in the repository and **are** shipped by the build. What is missing is
only the rule that loads them. (FontAwesome, by contrast, brings its own \`@font-face\` rules through the
vendor layer, which is why icons work and text does not.)`},{heading:`pitfalls`,content:`A pair of semantic tokens that each lighten independently — a "black text" token and a "white surface"
token both moving toward light. For an inverted surface, pair a light-on-dark font token with a white
background token instead of relying on the default pair.`},{heading:`pitfalls`,content:"The entry point declares six layers before any import; the design-system sheet redeclares four, without\n`vendor` or `agent`. The first declaration wins, so it is a no-op today."},{heading:`pitfalls`,content:"The day import order changes and that sheet comes first, `vendor` would be appended **after**\n`utilities`, FontAwesome would outrank the utilities again, and a `sr-only @min-xl:not-sr-only` label\nwould stay invisible at every width — which is exactly the bug the entry point's comment describes as\nsolved."},{heading:`whats-next`,content:`The layered sheets, and which one you override.`},{heading:`whats-next`,content:`What can be rebranded without a rebuild, and what cannot.`},{heading:`whats-next`,content:`The toasts whose colours depend on that token bridge.`}],headings:[{id:`why-one-tailwind-pass`,content:`Why one Tailwind pass`},{id:`the-gate`,content:`The gate`},{id:`the-two-contracts`,content:`The two contracts`},{id:`where-dark-comes-from`,content:"Where `.dark` comes from"},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#why-one-tailwind-pass`,title:(0,n.jsx)(n.Fragment,{children:`Why one Tailwind pass`})},{depth:2,url:`#the-gate`,title:(0,n.jsx)(n.Fragment,{children:`The gate`})},{depth:2,url:`#the-two-contracts`,title:(0,n.jsx)(n.Fragment,{children:`The two contracts`})},{depth:2,url:`#where-dark-comes-from`,title:(0,n.jsxs)(n.Fragment,{children:[`Where `,(0,n.jsx)(`code`,{children:`.dark`}),` comes from`]})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,TypeTable:c}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`The interesting problem here is not light and dark. It is that Mint consumes `,(0,n.jsx)(t.strong,{children:`two libraries with
two different theming contracts`}),`, has to satisfy both at once, and can only run `,(0,n.jsx)(t.strong,{children:`one`}),` Tailwind
pass to do it.`]}),`
`,(0,n.jsxs)(a,{title:`Mint does not use the library's theme engine`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular`}),` ships a complete one — `,(0,n.jsx)(t.code,{children:`THEMES`}),`, `,(0,n.jsx)(t.code,{children:`ThemeStore`}),`, `,(0,n.jsx)(t.code,{children:`ThemeProviderDirective`}),`,
`,(0,n.jsx)(t.code,{children:`ThemeSelectorComponent`}),`, `,(0,n.jsx)(t.code,{children:`processCssVars`}),`, and four more exports. `,(0,n.jsx)(t.strong,{children:`Mint references none of them.`})]}),(0,n.jsxs)(t.p,{children:[`Theming here is CSS custom properties plus a `,(0,n.jsx)(t.code,{children:`.dark`}),` class on `,(0,n.jsx)(t.code,{children:`<html>`}),`. Nothing else. Stated up front
because the library's API is the first thing anyone finds.`]})]}),`
`,(0,n.jsx)(t.h2,{id:`why-one-tailwind-pass`,children:`Why one Tailwind pass`}),`
`,(0,n.jsxs)(t.p,{children:[`The obvious way to theme a library differently on one route is a second Tailwind bundle scoped to it.
That was tried, and it does not work: `,(0,n.jsxs)(t.strong,{children:[`two bundles collide in `,(0,n.jsx)(t.code,{children:`@layer utilities`}),`.`]})]}),`
`,(0,n.jsxs)(t.p,{children:[`The second bundle's `,(0,n.jsx)(t.code,{children:`.hidden`}),` outranked the first bundle's `,(0,n.jsx)(t.code,{children:`.md:block`}),`, and the sidebar disappeared. Layer
order is global; two passes cannot both own `,(0,n.jsx)(t.code,{children:`utilities`}),`.`]}),`
`,(0,n.jsx)(t.p,{children:`So the constraint is: one pass, one set of utility classes, for everything.`}),`
`,(0,n.jsx)(t.h2,{id:`the-gate`,children:`The gate`}),`
`,(0,n.jsxs)(t.p,{children:[`Which forces the per-route difference down to `,(0,n.jsx)(t.strong,{children:`values`}),` rather than rules. Every token in the agent
bridge is written as:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/styles/agent-theme.css`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`--color-background: var(--agt-gate, var(--bg-neutral-white));`})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`:root`}),` sets `,(0,n.jsx)(t.code,{children:`--agt-gate`}),` to an `,(0,n.jsx)(t.strong,{children:`empty`}),` value, so `,(0,n.jsx)(t.code,{children:`var()`}),` substitutes nothing, the declaration is
invalid, and it is dropped. On the chat route a class on `,(0,n.jsx)(t.code,{children:`<html>`}),` sets it to `,(0,n.jsx)(t.code,{children:`initial`}),` — guaranteed
invalid inside a `,(0,n.jsx)(t.code,{children:`var()`}),` — so the fallback applies.`]}),`
`,(0,n.jsx)(t.p,{children:`The rules exist everywhere; only their values are gated.`}),`
`,(0,n.jsx)(a,{type:`warn`,title:"`@theme static` is load-bearing",children:(0,n.jsxs)(t.p,{children:[`The bridge declares its tokens in a `,(0,n.jsx)(t.code,{children:`@theme static`}),` block, not a plain one. The libraries read some
variables as raw `,(0,n.jsx)(t.code,{children:`var(--color-focus)`}),` inside their own code, which Tailwind cannot detect — and would
therefore tree-shake away.`]})}),`
`,(0,n.jsx)(t.h2,{id:`the-two-contracts`,children:`The two contracts`}),`
`,(0,n.jsx)(c,{type:{"@sinequa/agent":{type:`--color-* through the gate`,description:`Its own demo's theme.css is the reference shape. Mint reimplements it against galactik tokens, gated to the chat route, and imports the library's utilities.css for the handful of classes it defines itself.`},"sonner-a11y":{type:`--sonner-* on the toaster host`,description:`The toasts render inside a shadow root, so no class from the page reaches them. Custom properties inherit through it; classes do not. Hence a token bridge and no dark block — every value already points at a semantic token.`}}}),`
`,(0,n.jsxs)(t.p,{children:[`The agent library also uses about twenty `,(0,n.jsx)(t.code,{children:`light-dark()`}),` functions, including on the host of its settings
modal. Mint declares `,(0,n.jsx)(t.code,{children:`color-scheme: light`}),` on `,(0,n.jsx)(t.code,{children:`:root`}),` and `,(0,n.jsx)(t.code,{children:`dark`}),` on `,(0,n.jsx)(t.code,{children:`.dark`}),` purely so those resolve to
the right branch — without it, every one falls back to light.`]}),`
`,(0,n.jsxs)(t.h2,{id:`where-dark-comes-from`,children:[`Where `,(0,n.jsx)(t.code,{children:`.dark`}),` comes from`]}),`
`,(0,n.jsxs)(t.p,{children:[`Four live writers: once after bootstrap, a reactive effect in the shell, a `,(0,n.jsx)(t.code,{children:`prefers-color-scheme`}),`
listener that only acts in system mode, and the user's own choice in the account menu. Persisted through
the user settings.`]}),`
`,(0,n.jsx)(t.p,{children:`The effect rather than the one-shot is deliberate: a sign-out followed by a sign-in never reloads the
page, so a one-shot would leave the previous user's theme in place.`}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`Dark mode flashes white during startup`,children:[(0,n.jsxs)(t.p,{children:[`Nothing sets `,(0,n.jsx)(t.code,{children:`.dark`}),` before first paint, and the body's background token resolves to the light value. The
class arrives only after `,(0,n.jsx)(t.code,{children:`bootstrapApplication`}),` resolves — which waits on the whole authenticated
startup.`]}),(0,n.jsxs)(t.p,{children:[`So a dark-theme user sees a white page for the length of that round trip, then a hard switch. Fixing it
means an inline script in `,(0,n.jsx)(t.code,{children:`index.html`}),`, before Angular.`]})]}),(0,n.jsxs)(r,{title:`A class works on the chat route and renders transparent everywhere else`,children:[(0,n.jsxs)(t.p,{children:[`The gate. `,(0,n.jsx)(t.code,{children:`bg-background`}),`, `,(0,n.jsx)(t.code,{children:`text-foreground`}),` and `,(0,n.jsx)(t.code,{children:`text-muted-foreground`}),` resolve to nothing off that
route, because their tokens live only in the gated bridge.`]}),(0,n.jsxs)(t.p,{children:[`Observable and currently live in four places, including the mobile header — which is `,(0,n.jsx)(t.code,{children:`fixed`}),` and
therefore lets page content scroll visibly underneath it. Use the design-system semantic token,
`,(0,n.jsx)(t.code,{children:`var(--bg-neutral-white)`}),`, not the agent's `,(0,n.jsx)(t.code,{children:`--color-*`}),` twin.`]})]}),(0,n.jsx)(r,{title:`Two tokens in the application layer look like leftovers`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`--sage-975`}),` and `,(0,n.jsx)(t.code,{children:`--bg-success-lighter`}),` are referenced by the agent library and `,(0,n.jsx)(t.strong,{children:`absent from the design
system`}),`. They are declared in `,(0,n.jsx)(t.code,{children:`src/styles/app-defaults.css`}),` to fill that gap. Removing them leaves the
agent's settings modal with a transparent background.`]})}),(0,n.jsxs)(r,{title:`Text renders in the system font, never in the intended one`,children:[(0,n.jsxs)(t.p,{children:[`There is no `,(0,n.jsx)(t.code,{children:`@font-face`}),` for the `,(0,n.jsx)(t.strong,{children:`text family`}),` on the live path. The body rule and the design system's
`,(0,n.jsx)(t.code,{children:`--family-base`}),` both name Hanken Grotesk, and galactik reads that token — but the only place it is
actually declared is the stylesheet of the static error pages, which the application never loads.`]}),(0,n.jsxs)(t.p,{children:[`The font files themselves `,(0,n.jsx)(t.strong,{children:`are`}),` in the repository and `,(0,n.jsx)(t.strong,{children:`are`}),` shipped by the build. What is missing is
only the rule that loads them. (FontAwesome, by contrast, brings its own `,(0,n.jsx)(t.code,{children:`@font-face`}),` rules through the
vendor layer, which is why icons work and text does not.)`]})]}),(0,n.jsx)(r,{title:`A label disappears into its own background in dark mode`,children:(0,n.jsx)(t.p,{children:`A pair of semantic tokens that each lighten independently — a "black text" token and a "white surface"
token both moving toward light. For an inverted surface, pair a light-on-dark font token with a white
background token instead of relying on the default pair.`})}),(0,n.jsxs)(r,{title:`A second layer-order declaration is a latent trap`,children:[(0,n.jsxs)(t.p,{children:[`The entry point declares six layers before any import; the design-system sheet redeclares four, without
`,(0,n.jsx)(t.code,{children:`vendor`}),` or `,(0,n.jsx)(t.code,{children:`agent`}),`. The first declaration wins, so it is a no-op today.`]}),(0,n.jsxs)(t.p,{children:[`The day import order changes and that sheet comes first, `,(0,n.jsx)(t.code,{children:`vendor`}),` would be appended `,(0,n.jsx)(t.strong,{children:`after`}),`
`,(0,n.jsx)(t.code,{children:`utilities`}),`, FontAwesome would outrank the utilities again, and a `,(0,n.jsx)(t.code,{children:`sr-only @min-xl:not-sr-only`}),` label
would stay invisible at every width — which is exactly the bug the entry point's comment describes as
solved.`]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`CSS token layers`,href:`/mint/reference/css-tokens`,children:(0,n.jsx)(t.p,{children:`The layered sheets, and which one you override.`})}),(0,n.jsx)(o,{title:`Branding`,href:`/mint/customize/branding`,children:(0,n.jsx)(t.p,{children:`What can be rebranded without a rebuild, and what cannot.`})}),(0,n.jsx)(o,{title:`Errors`,href:`/mint/core/errors`,children:(0,n.jsx)(t.p,{children:`The toasts whose colours depend on that token bridge.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};