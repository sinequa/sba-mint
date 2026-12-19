# Welcome Message (/atomic-angular/theming-and-shell/welcome-message)



`<welcome-message>` is the greeting a landing page opens with: a line such as "Hi, Jane." where the name is drawn in
a moving gradient and the whole block rises into place when the page appears — the greeting and, when you project them, the icon and the subtitle. It is one component for every
landing page of an application — the search home page and the empty chat of an agent show the same greeting.

With no input at all it speaks to the signed-in user, so the minimal use is the bare tag.

<Callout title="Concept — the name it speaks to">
  The component looks for a name in this order: the full name of the **user profile**, then the **principal**'s
  full name, then the principal's name, then the user id without its `domain|` prefix (often an e-mail address).
  While the principal or the profile is still loading it renders **nothing** — not even the icon or the subtitle: a
  "Welcome." would flash before the name, and the entrance animation would play twice. A user who has no name at all gets the anonymous greeting
  ("Welcome.").
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="welcome-message-basic" title="Greet the signed-in user">
  <Lang value="angular">
    ```ts title="home.component.ts"
    import { Component } from "@angular/core";
    import { WelcomeMessageComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "home-component",
      imports: [WelcomeMessageComponent],
      template: `<welcome-message />`,
    })
    export class HomeComponent {}
    ```
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{
  name: { type: &#x22;string&#x22;, description: &#x22;Speak to this name instead of the signed-in user's. An empty string gives the anonymous greeting.&#x22; },
  nameFormat: { type: '&#x22;full&#x22; | &#x22;first&#x22;', default: '&#x22;full&#x22;', description: &#x22;How much of the name the greeting speaks to: all of it, or its first word.&#x22; },
  headingLevel: { type: '&#x22;h1&#x22; | &#x22;h2&#x22; | &#x22;h3&#x22; | &#x22;p&#x22;', default: '&#x22;p&#x22;', description: &#x22;The element that holds the greeting. The default leaves the page's <h1> to the host.&#x22; },
  animateBlock: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;The entrance animation runs on the whole block (icon, greeting, subtitle). Set false to animate the greeting alone.&#x22; },
  greeting: { type: &#x22;string&#x22;, description: &#x22;Replaces the text before the name (\&#x22;Hi,\&#x22;). Defaults to the translation of the welcome-message scope.&#x22; },
  anonymousGreeting: { type: &#x22;string&#x22;, description: &#x22;Replaces the greeting of a user with no name (\&#x22;Welcome.\&#x22;). Defaults to the translation of the welcome-message scope.&#x22; },
}"
/>

Two slots complete the greeting. `[welcome-message-icon]` puts a logo or an icon above it and
`[welcome-message-subtitle]` puts a line of text under it.

<CodeSample id="welcome-message-slots" title="An agent's empty chat: first name, page title, subtitle">
  <Lang value="angular">
    ```ts title="agent-welcome.component.ts"
    import { Component } from "@angular/core";
    import { WelcomeMessageComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "agent-welcome",
      imports: [WelcomeMessageComponent],
      template: `
        <welcome-message nameFormat="first" headingLevel="h1">
          <p welcome-message-subtitle class="text-center">How can I help you today?</p>
        </welcome-message>
      `,
    })
    export class AgentWelcomeComponent {}
    ```
  </Lang>
</CodeSample>

By default the whole block rises together — the icon, the greeting and the subtitle. Pass `[animateBlock]="false"`
to animate the greeting alone: the icon and the subtitle are then simply there when the page opens.

Every input is optional, so the component can also be handed to `ngComponentOutlet` as it is — which is how a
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

Under `prefers-reduced-motion` neither the entrance nor the gradient moves, and in forced-colors mode the name
takes the system text colour (a transparent text clipped to a background is invisible there). When an accessibility
tool disables images, the gradient is not painted and the name falls back to `--font-primary-hovered`, the colour of the
rest of the greeting, instead of disappearing.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The page has two h1 headings">
    The greeting is a paragraph by default, precisely so that a page which already has its `<h1>` keeps a single one.
    Pass `headingLevel="h1"` only where the greeting **is** the page title — the empty chat of an agent, for
    instance — and never on a page whose title is already a heading elsewhere.
  </Accordion>

  <Accordion title="Nothing is shown">
    The component renders nothing while the principal or the user profile is loading. If it stays empty, check that
    the application finished signing in (see [Auth](/atomic-angular/auth)). Passing a `name` skips the wait.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Theming & app shell" href="/atomic-angular/theming-and-shell">
    The other building blocks of an application's outer shell.
  </Card>
</Cards>
