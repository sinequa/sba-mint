import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Welcome Message`,description:`The greeting of a landing page — "Hi, Jane." with the name in an animated gradient — for a search home page or an agent's empty chat. It speaks to the signed-in user by itself.`,icon:`Sparkles`},i=`

\`<welcome-message>\` is the greeting a landing page opens with: a line such as "Hi, Jane." where the name is drawn in
a moving gradient and the whole block rises into place when the page appears — the greeting and, when you project them, the icon and the subtitle. It is one component for every
landing page of an application — the search home page and the empty chat of an agent show the same greeting.

With no input at all it speaks to the signed-in user, so the minimal use is the bare tag.

<Callout title="Concept — the name it speaks to">
  The component looks for a name in this order: the full name of the **user profile**, then the **principal**'s
  full name, then the principal's name, then the user id without its \`domain|\` prefix (often an e-mail address).
  While the principal or the profile is still loading it renders **nothing** — not even the icon or the subtitle: a
  "Welcome." would flash before the name, and the entrance animation would play twice. A user who has no name at all gets the anonymous greeting
  ("Welcome.").
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="welcome-message-basic" title="Greet the signed-in user">
  <Lang value="angular">
    \`\`\`ts title="home.component.ts"
    import { Component } from "@angular/core";
    import { WelcomeMessageComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "home-component",
      imports: [WelcomeMessageComponent],
      template: \`<welcome-message />\`,
    })
    export class HomeComponent {}
    \`\`\`
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{
  name: { type: &#x22;string&#x22;, description: &#x22;Speak to this name instead of the signed-in user's. An empty string gives the anonymous greeting.&#x22; },
  nameFormat: { type: '&#x22;full&#x22; | &#x22;first&#x22;', default: '&#x22;full&#x22;', description: &#x22;How much of the name the greeting speaks to: all of it, or its first word.&#x22; },
  headingLevel: { type: '&#x22;h1&#x22; | &#x22;h2&#x22; | &#x22;h3&#x22; | &#x22;p&#x22;', default: '&#x22;p&#x22;', description: &#x22;The element that holds the greeting. The default leaves the page's <h1> to the host.&#x22; },
  animateBlock: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;The entrance animation runs on the whole block (icon, greeting, subtitle). Set false to animate the greeting alone.&#x22; },
  greeting: { type: &#x22;string&#x22;, description: &#x22;Replaces the text before the name (\\&#x22;Hi,\\&#x22;). Defaults to the translation of the welcome-message scope.&#x22; },
  anonymousGreeting: { type: &#x22;string&#x22;, description: &#x22;Replaces the greeting of a user with no name (\\&#x22;Welcome.\\&#x22;). Defaults to the translation of the welcome-message scope.&#x22; },
}"
/>

Two slots complete the greeting. \`[welcome-message-icon]\` puts a logo or an icon above it and
\`[welcome-message-subtitle]\` puts a line of text under it.

<CodeSample id="welcome-message-slots" title="An agent's empty chat: first name, page title, subtitle">
  <Lang value="angular">
    \`\`\`ts title="agent-welcome.component.ts"
    import { Component } from "@angular/core";
    import { WelcomeMessageComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "agent-welcome",
      imports: [WelcomeMessageComponent],
      template: \`
        <welcome-message nameFormat="first" headingLevel="h1">
          <p welcome-message-subtitle class="text-center">How can I help you today?</p>
        </welcome-message>
      \`,
    })
    export class AgentWelcomeComponent {}
    \`\`\`
  </Lang>
</CodeSample>

By default the whole block rises together — the icon, the greeting and the subtitle. Pass \`[animateBlock]="false"\`
to animate the greeting alone: the icon and the subtitle are then simply there when the page opens.

Every input is optional, so the component can also be handed to \`ngComponentOutlet\` as it is — which is how a
host such as the agent library renders a welcome component.

## Styling [#styling]

The gradient and the size follow three CSS variables. Each has a default in the component, so it looks right in an
application that defines none of them.

<TypeTable
  type="{
  &#x22;--welcome-message-from&#x22;: { type: &#x22;color&#x22;, default: &#x22;#1b97bf&#x22;, description: &#x22;Start of the gradient of the name.&#x22; },
  &#x22;--welcome-message-to&#x22;: { type: &#x22;color&#x22;, default: &#x22;#8a3bff&#x22;, description: &#x22;End of the gradient of the name.&#x22; },
  &#x22;--welcome-message-size&#x22;: { type: &#x22;length&#x22;, default: &#x22;2rem&#x22;, description: &#x22;Font size of the greeting.&#x22; },
}"
/>

Under \`prefers-reduced-motion\` neither the entrance nor the gradient moves, and in forced-colors mode the name
takes the system text colour (a transparent text clipped to a background is invisible there). When an accessibility
tool disables images, the gradient is not painted and the name falls back to \`--font-primary-hovered\`, the colour of the
rest of the greeting, instead of disappearing.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The page has two h1 headings">
    The greeting is a paragraph by default, precisely so that a page which already has its \`<h1>\` keeps a single one.
    Pass \`headingLevel="h1"\` only where the greeting **is** the page title — the empty chat of an agent, for
    instance — and never on a page whose title is already a heading elsewhere.
  </Accordion>

  <Accordion title="Nothing is shown">
    The component renders nothing while the principal or the user profile is loading. If it stays empty, check that
    the application finished signing in (see [Auth](/atomic-angular/auth)). Passing a \`name\` skips the wait.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Theming & app shell" href="/atomic-angular/theming-and-shell">
    The other building blocks of an application's outer shell.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`\`<welcome-message>\` is the greeting a landing page opens with: a line such as "Hi, Jane." where the name is drawn in
a moving gradient and the whole block rises into place when the page appears — the greeting and, when you project them, the icon and the subtitle. It is one component for every
landing page of an application — the search home page and the empty chat of an agent show the same greeting.`},{heading:void 0,content:`With no input at all it speaks to the signed-in user, so the minimal use is the bare tag.`},{heading:void 0,content:`The component looks for a name in this order: the full name of the **user profile**, then the **principal**'s
full name, then the principal's name, then the user id without its \`domain|\` prefix (often an e-mail address).
While the principal or the profile is still loading it renders **nothing** — not even the icon or the subtitle: a
"Welcome." would flash before the name, and the entrance animation would play twice. A user who has no name at all gets the anonymous greeting
("Welcome.").`},{heading:`options`,content:`<TypeTable
  type="{
  name: { type: &#x22;string&#x22;, description: &#x22;Speak to this name instead of the signed-in user's. An empty string gives the anonymous greeting.&#x22; },
  nameFormat: { type: '&#x22;full&#x22; | &#x22;first&#x22;', default: '&#x22;full&#x22;', description: &#x22;How much of the name the greeting speaks to: all of it, or its first word.&#x22; },
  headingLevel: { type: '&#x22;h1&#x22; | &#x22;h2&#x22; | &#x22;h3&#x22; | &#x22;p&#x22;', default: '&#x22;p&#x22;', description: &#x22;The element that holds the greeting. The default leaves the page's <h1> to the host.&#x22; },
  animateBlock: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;The entrance animation runs on the whole block (icon, greeting, subtitle). Set false to animate the greeting alone.&#x22; },
  greeting: { type: &#x22;string&#x22;, description: &#x22;Replaces the text before the name (\\&#x22;Hi,\\&#x22;). Defaults to the translation of the welcome-message scope.&#x22; },
  anonymousGreeting: { type: &#x22;string&#x22;, description: &#x22;Replaces the greeting of a user with no name (\\&#x22;Welcome.\\&#x22;). Defaults to the translation of the welcome-message scope.&#x22; },
}"
/>`},{heading:`options`,content:"Two slots complete the greeting. `[welcome-message-icon]` puts a logo or an icon above it and\n`[welcome-message-subtitle]` puts a line of text under it."},{heading:`options`,content:'By default the whole block rises together — the icon, the greeting and the subtitle. Pass `[animateBlock]="false"`\nto animate the greeting alone: the icon and the subtitle are then simply there when the page opens.'},{heading:`options`,content:"Every input is optional, so the component can also be handed to `ngComponentOutlet` as it is — which is how a\nhost such as the agent library renders a welcome component."},{heading:`styling`,content:`The gradient and the size follow three CSS variables. Each has a default in the component, so it looks right in an
application that defines none of them.`},{heading:`styling`,content:`<TypeTable
  type="{
  &#x22;--welcome-message-from&#x22;: { type: &#x22;color&#x22;, default: &#x22;#1b97bf&#x22;, description: &#x22;Start of the gradient of the name.&#x22; },
  &#x22;--welcome-message-to&#x22;: { type: &#x22;color&#x22;, default: &#x22;#8a3bff&#x22;, description: &#x22;End of the gradient of the name.&#x22; },
  &#x22;--welcome-message-size&#x22;: { type: &#x22;length&#x22;, default: &#x22;2rem&#x22;, description: &#x22;Font size of the greeting.&#x22; },
}"
/>`},{heading:`styling`,content:"Under `prefers-reduced-motion` neither the entrance nor the gradient moves, and in forced-colors mode the name\ntakes the system text colour (a transparent text clipped to a background is invisible there). When an accessibility\ntool disables images, the gradient is not painted and the name falls back to `--font-primary-hovered`, the colour of the\nrest of the greeting, instead of disappearing."},{heading:`pitfalls`,content:'The greeting is a paragraph by default, precisely so that a page which already has its `<h1>` keeps a single one.\nPass `headingLevel="h1"` only where the greeting **is** the page title — the empty chat of an agent, for\ninstance — and never on a page whose title is already a heading elsewhere.'},{heading:`pitfalls`,content:"The component renders nothing while the principal or the user profile is loading. If it stays empty, check that\nthe application finished signing in (see Auth). Passing a `name` skips the wait."},{heading:`whats-next`,content:`The other building blocks of an application's outer shell.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`options`,content:`Options`},{id:`styling`,content:`Styling`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#styling`,title:(0,n.jsx)(n.Fragment,{children:`Styling`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<welcome-message>`}),` is the greeting a landing page opens with: a line such as "Hi, Jane." where the name is drawn in
a moving gradient and the whole block rises into place when the page appears — the greeting and, when you project them, the icon and the subtitle. It is one component for every
landing page of an application — the search home page and the empty chat of an agent show the same greeting.`]}),`
`,(0,n.jsx)(t.p,{children:`With no input at all it speaks to the signed-in user, so the minimal use is the bare tag.`}),`
`,(0,n.jsx)(a,{title:`Concept — the name it speaks to`,children:(0,n.jsxs)(t.p,{children:[`The component looks for a name in this order: the full name of the `,(0,n.jsx)(t.strong,{children:`user profile`}),`, then the `,(0,n.jsx)(t.strong,{children:`principal`}),`'s
full name, then the principal's name, then the user id without its `,(0,n.jsx)(t.code,{children:`domain|`}),` prefix (often an e-mail address).
While the principal or the profile is still loading it renders `,(0,n.jsx)(t.strong,{children:`nothing`}),` — not even the icon or the subtitle: a
"Welcome." would flash before the name, and the entrance animation would play twice. A user who has no name at all gets the anonymous greeting
("Welcome.").`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`welcome-message-basic`,title:`Greet the signed-in user`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`home.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { WelcomeMessageComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"home-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [WelcomeMessageComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`<welcome-message />`"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` HomeComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{name:{type:`string`,description:`Speak to this name instead of the signed-in user's. An empty string gives the anonymous greeting.`},nameFormat:{type:`"full" | "first"`,default:`"full"`,description:`How much of the name the greeting speaks to: all of it, or its first word.`},headingLevel:{type:`"h1" | "h2" | "h3" | "p"`,default:`"p"`,description:`The element that holds the greeting. The default leaves the page's <h1> to the host.`},animateBlock:{type:`boolean`,default:`true`,description:`The entrance animation runs on the whole block (icon, greeting, subtitle). Set false to animate the greeting alone.`},greeting:{type:`string`,description:`Replaces the text before the name ("Hi,"). Defaults to the translation of the welcome-message scope.`},anonymousGreeting:{type:`string`,description:`Replaces the greeting of a user with no name ("Welcome."). Defaults to the translation of the welcome-message scope.`}}}),`
`,(0,n.jsxs)(t.p,{children:[`Two slots complete the greeting. `,(0,n.jsx)(t.code,{children:`[welcome-message-icon]`}),` puts a logo or an icon above it and
`,(0,n.jsx)(t.code,{children:`[welcome-message-subtitle]`}),` puts a line of text under it.`]}),`
`,(0,n.jsx)(c,{id:`welcome-message-slots`,title:`An agent's empty chat: first name, page title, subtitle`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`agent-welcome.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { WelcomeMessageComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"agent-welcome"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [WelcomeMessageComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <welcome-message nameFormat="first" headingLevel="h1">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <p welcome-message-subtitle class="text-center">How can I help you today?</p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </welcome-message>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` AgentWelcomeComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`By default the whole block rises together — the icon, the greeting and the subtitle. Pass `,(0,n.jsx)(t.code,{children:`[animateBlock]="false"`}),`
to animate the greeting alone: the icon and the subtitle are then simply there when the page opens.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Every input is optional, so the component can also be handed to `,(0,n.jsx)(t.code,{children:`ngComponentOutlet`}),` as it is — which is how a
host such as the agent library renders a welcome component.`]}),`
`,(0,n.jsx)(t.h2,{id:`styling`,children:`Styling`}),`
`,(0,n.jsx)(t.p,{children:`The gradient and the size follow three CSS variables. Each has a default in the component, so it looks right in an
application that defines none of them.`}),`
`,(0,n.jsx)(d,{type:{"--welcome-message-from":{type:`color`,default:`#1b97bf`,description:`Start of the gradient of the name.`},"--welcome-message-to":{type:`color`,default:`#8a3bff`,description:`End of the gradient of the name.`},"--welcome-message-size":{type:`length`,default:`2rem`,description:`Font size of the greeting.`}}}),`
`,(0,n.jsxs)(t.p,{children:[`Under `,(0,n.jsx)(t.code,{children:`prefers-reduced-motion`}),` neither the entrance nor the gradient moves, and in forced-colors mode the name
takes the system text colour (a transparent text clipped to a background is invisible there). When an accessibility
tool disables images, the gradient is not painted and the name falls back to `,(0,n.jsx)(t.code,{children:`--font-primary-hovered`}),`, the colour of the
rest of the greeting, instead of disappearing.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`The page has two h1 headings`,children:(0,n.jsxs)(t.p,{children:[`The greeting is a paragraph by default, precisely so that a page which already has its `,(0,n.jsx)(t.code,{children:`<h1>`}),` keeps a single one.
Pass `,(0,n.jsx)(t.code,{children:`headingLevel="h1"`}),` only where the greeting `,(0,n.jsx)(t.strong,{children:`is`}),` the page title — the empty chat of an agent, for
instance — and never on a page whose title is already a heading elsewhere.`]})}),(0,n.jsx)(r,{title:`Nothing is shown`,children:(0,n.jsxs)(t.p,{children:[`The component renders nothing while the principal or the user profile is loading. If it stays empty, check that
the application finished signing in (see `,(0,n.jsx)(t.a,{href:`/atomic-angular/auth`,children:`Auth`}),`). Passing a `,(0,n.jsx)(t.code,{children:`name`}),` skips the wait.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(s,{children:(0,n.jsx)(o,{title:`Theming & app shell`,href:`/atomic-angular/theming-and-shell`,children:(0,n.jsx)(t.p,{children:`The other building blocks of an application's outer shell.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};