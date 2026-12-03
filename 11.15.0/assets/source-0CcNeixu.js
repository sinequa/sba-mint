import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Signed Out`,description:`The post-logout confirmation shown on /logout — breaks the re-authentication loop that rendering the sign-in form there would cause in external auth modes.`,icon:`LogOut`},i=`

\`SignedOut\` is the post-logout confirmation shown on the \`/logout\` route by
[\`AuthPageComponent\`](/atomic-angular/auth/authentication-flows). It states that the session has ended and offers a single
explicit action to sign in again.

<Callout title="Why this view exists">
  In the external authentication modes (\`sso\`, \`oauth\`, \`saml\`, \`bearer\`), [Sign In](/atomic-angular/auth/sign-in) starts the
  handshake as soon as it mounts. Rendering the sign-in form on \`/logout\` would therefore re-authenticate the
  user immediately — a spinner that loops straight back in, defeating the logout. This view breaks that loop.
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="signed-out-basic" title="Routed automatically by AuthPageComponent">
  <Lang value="angular">
    \`\`\`ts title="app.routes.ts"
    import { AuthPageComponent } from "@sinequa/atomic-angular";
    import type { Routes } from "@angular/router";

    export const routes: Routes = [{ path: "logout", component: AuthPageComponent }];
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 407.28149999999994 743.834&#x22; width=&#x22;407.28149999999994&#x22; height=&#x22;743.834&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
<style>
  
  text { font-family: inherit; }
  svg {
    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */
    --_text:          var(--fg);
    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) 60%, var(--bg)));
    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) 40%, var(--bg)));
    --_text-faint:    color-mix(in srgb, var(--fg) 25%, var(--bg));
    --_line:          var(--line, color-mix(in srgb, var(--fg) 50%, var(--bg)));
    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg)));
    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) 3%, var(--bg)));
    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) 20%, var(--bg)));
    --_group-fill:    var(--bg);
    --_group-hdr:     color-mix(in srgb, var(--fg) 5%, var(--bg));
    --_inner-stroke:  color-mix(in srgb, var(--fg) 12%, var(--bg));
    --_key-badge:     color-mix(in srgb, var(--fg) 10%, var(--bg));
  }
</style>
<defs>
  <marker id=&#x22;arrowhead&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;7&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto&#x22;>
    <polygon points=&#x22;0 0, 8 2.5, 0 5&#x22; fill=&#x22;var(--_arrow)&#x22; stroke=&#x22;var(--_arrow)&#x22; stroke-width=&#x22;0.75&#x22; stroke-linejoin=&#x22;round&#x22; />
  </marker>
  <marker id=&#x22;arrowhead-start&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;1&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto-start-reverse&#x22;>
    <polygon points=&#x22;8 0, 0 2.5, 8 5&#x22; fill=&#x22;var(--_arrow)&#x22; stroke=&#x22;var(--_arrow)&#x22; stroke-width=&#x22;0.75&#x22; stroke-linejoin=&#x22;round&#x22; />
  </marker>
</defs>
<polyline class=&#x22;edge&#x22; data-from=&#x22;Logout&#x22; data-to=&#x22;AuthPage&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;215.48449999999997,44.900000000000006 215.48449999999997,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;AuthPage&#x22; data-to=&#x22;View&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;215.48449999999997,129.8 215.48449999999997,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;View&#x22; data-to=&#x22;SignedOut&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;176.8288333333333,371.0783333333333 176.8288333333333,445.734 123.45249999999999,445.734 123.45249999999999,526.034&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;View&#x22; data-to=&#x22;SignIn&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;254.14016666666663,371.0783333333333 254.14016666666663,530.634 307.51649999999995,530.634 307.51649999999995,610.934&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;SignedOut&#x22; data-to=&#x22;Action&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;123.45249999999999,562.934 123.45249999999999,610.934&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Action&#x22; data-to=&#x22;Navigate&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;123.45249999999999,647.834 123.45249999999999,695.834&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;View&#x22; data-to=&#x22;SignedOut&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;105.45249999999999&#x22; y=&#x22;452.734&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;123.18749999999999&#x22; y=&#x22;467.88399999999996&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;View&#x22; data-to=&#x22;SignIn&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;292.51649999999995&#x22; y=&#x22;537.634&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;307.28149999999994&#x22; y=&#x22;552.784&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Logout&#x22; data-label=&#x22;/logout route&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;158.20049999999998&#x22; y=&#x22;8&#x22; width=&#x22;114.568&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;215.48449999999997&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>/logout route</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;AuthPage&#x22; data-label=&#x22;AuthPageComponent&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;133.00649999999996&#x22; y=&#x22;92.9&#x22; width=&#x22;164.956&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;215.48449999999997&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>AuthPageComponent</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;View&#x22; data-label=&#x22;routeConfig.path === logout?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;215.48449999999997,177.8 331.45149999999995,293.767 215.48449999999997,409.734 99.51749999999998,293.767&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;215.48449999999997&#x22; y=&#x22;293.767&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>routeConfig.path === logout?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;SignedOut&#x22; data-label=&#x22;SignedOutComponent&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;39.49250000000001&#x22; y=&#x22;526.034&#x22; width=&#x22;167.91999999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;123.45249999999999&#x22; y=&#x22;544.484&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>SignedOutComponent</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;SignIn&#x22; data-label=&#x22;SignInComponent&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;235.41249999999997&#x22; y=&#x22;610.934&#x22; width=&#x22;144.208&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;307.51649999999995&#x22; y=&#x22;629.384&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>SignInComponent</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Action&#x22; data-label=&#x22;signInAgain()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;63.94549999999998&#x22; y=&#x22;610.934&#x22; width=&#x22;119.01400000000001&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;123.45249999999999&#x22; y=&#x22;629.384&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>signInAgain()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Navigate&#x22; data-label=&#x22;navigate to loginPath, returnUrl: /&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;695.834&#x22; width=&#x22;230.90499999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;123.45249999999999&#x22; y=&#x22;714.284&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>navigate to loginPath, returnUrl: /</text>
</g>
</svg>"
  chart="flowchart TD
    Logout[&#x22;/logout route&#x22;] --> AuthPage[&#x22;AuthPageComponent&#x22;]
    AuthPage --> View{&#x22;routeConfig.path === logout?&#x22;}
    View -->|yes| SignedOut[&#x22;SignedOutComponent&#x22;]
    View -->|no| SignIn[&#x22;SignInComponent&#x22;]
    SignedOut --> Action[&#x22;signInAgain()&#x22;]
    Action --> Navigate[&#x22;navigate to loginPath, returnUrl: /&#x22;]"
/>

The \`returnUrl\` is not decorative: in the external modes, the sign-in screen only navigates away once the
handshake completes **if** a \`returnUrl\` is present — without one it sits on the loader forever.

## Inline, with your own content [#inline-with-your-own-content]

\`SignedOutComponent\` is the auth-page block: the logo and a card around \`SignedOutContentComponent\`
(\`<signed-out-content>\`), which holds the message and the action and nothing else. Use the latter anywhere the
logo has no place — a page, a dialog body — and project your own content into it.

<CodeSample id="signed-out-content" title="Inline, with custom content">
  <Lang value="angular">
    \`\`\`ts title="goodbye.component.ts"
    import { Component } from "@angular/core";
    import { SignedOutContentComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "app-goodbye",
      imports: [SignedOutContentComponent],
      template: \`
        <signed-out-content>
          <p>Closed a shared computer? Read our security tips.</p>
        </signed-out-content>

        <signed-out-content>
          <h2 signed-out-message>See you soon!</h2>
          <a signed-out-actions href="https://example.com">Back to the website</a>
        </signed-out-content>
      \`
    })
    export class GoodbyeComponent {}
    \`\`\`
  </Lang>
</CodeSample>

| Slot                   | Content                                                                                          |
| ---------------------- | ------------------------------------------------------------------------------------------------ |
| default                | Extra content, between the message and the action. \`<signed-out>\` forwards its own content here. |
| \`[signed-out-message]\` | Replaces the title and the description.                                                          |
| \`[signed-out-actions]\` | Replaces the "sign in" button.                                                                   |

The two named slots fall back to the built-in content when nothing is projected.

## Options [#options]

### SignedOutContentComponent [#signedoutcontentcomponent]

<TypeTable
  type="{
  showTitle: { description: &#x22;Renders the built-in title. Ignored when \`[signed-out-message]\` is projected.&#x22;, type: &#x22;boolean&#x22;, default: &#x22;true&#x22; },
  showActions: { description: &#x22;Renders the action row. Set \`false\` when the container owns the actions and calls \`signInAgain()\`.&#x22;, type: &#x22;boolean&#x22;, default: &#x22;true&#x22; },
}"
/>

\`signIn\` is emitted when the user clicks "sign in", before the navigation. Call \`event.preventDefault()\` in the
handler to take over (a custom login, your own endpoint…). \`signInAgain(): void\` emits it, then — unless
prevented — navigates to \`loginPath\` (default \`/login\`) with \`returnUrl: "/"\`.

<CodeSample id="signed-out-sign-in" title="Take over the sign-in click">
  <Lang value="angular">
    \`\`\`ts title="goodbye.component.ts"
    import { Component } from "@angular/core";
    import { SignedOutContentComponent, SignedOutSignInEvent } from "@sinequa/atomic-angular";

    @Component({
      selector: "app-goodbye",
      imports: [SignedOutContentComponent],
      template: \`<signed-out-content (signIn)="onSignIn($event)" />\`
    })
    export class GoodbyeComponent {
      onSignIn(event: SignedOutSignInEvent) {
        event.preventDefault(); // skips the default navigation to loginPath
        // your own sign-in behaviour
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

### SignedOutComponent [#signedoutcomponent]

Same \`signIn\` output, re-emitted from \`SignedOutContentComponent\`. Its projected content goes to the default slot of
\`SignedOutContentComponent\`.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Clicking &#x22;Sign in&#x22; leaves the user on a permanent loader in SSO/OAuth/SAML mode">
    Check that navigation actually attached a \`returnUrl\` — \`signInAgain()\` always sets one, so this usually means
    a custom router configuration stripped or overrode the query params on the way to \`/login\`.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Authentication flows" href="/atomic-angular/auth/authentication-flows">
    Why /logout renders this view instead of the sign-in form, end to end.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`SignedOut` is the post-logout confirmation shown on the `/logout` route by\n`AuthPageComponent`. It states that the session has ended and offers a single\nexplicit action to sign in again."},{heading:void 0,content:"In the external authentication modes (`sso`, `oauth`, `saml`, `bearer`), Sign In starts the\nhandshake as soon as it mounts. Rendering the sign-in form on `/logout` would therefore re-authenticate the\nuser immediately — a spinner that loops straight back in, defeating the logout. This view breaks that loop."},{heading:`how-it-works`,content:"The `returnUrl` is not decorative: in the external modes, the sign-in screen only navigates away once the\nhandshake completes **if** a `returnUrl` is present — without one it sits on the loader forever."},{heading:`inline-with-your-own-content`,content:"`SignedOutComponent` is the auth-page block: the logo and a card around `SignedOutContentComponent`\n(`<signed-out-content>`), which holds the message and the action and nothing else. Use the latter anywhere the\nlogo has no place — a page, a dialog body — and project your own content into it."},{heading:`inline-with-your-own-content`,content:`Slot`},{heading:`inline-with-your-own-content`,content:`Content`},{heading:`inline-with-your-own-content`,content:`default`},{heading:`inline-with-your-own-content`,content:"Extra content, between the message and the action. `<signed-out>` forwards its own content here."},{heading:`inline-with-your-own-content`,content:"`[signed-out-message]`"},{heading:`inline-with-your-own-content`,content:`Replaces the title and the description.`},{heading:`inline-with-your-own-content`,content:"`[signed-out-actions]`"},{heading:`inline-with-your-own-content`,content:`Replaces the "sign in" button.`},{heading:`inline-with-your-own-content`,content:`The two named slots fall back to the built-in content when nothing is projected.`},{heading:`signedoutcontentcomponent`,content:'<TypeTable\n  type="{\n  showTitle: { description: &#x22;Renders the built-in title. Ignored when `[signed-out-message]` is projected.&#x22;, type: &#x22;boolean&#x22;, default: &#x22;true&#x22; },\n  showActions: { description: &#x22;Renders the action row. Set `false` when the container owns the actions and calls `signInAgain()`.&#x22;, type: &#x22;boolean&#x22;, default: &#x22;true&#x22; },\n}"\n/>'},{heading:`signedoutcontentcomponent`,content:'`signIn` is emitted when the user clicks "sign in", before the navigation. Call `event.preventDefault()` in the\nhandler to take over (a custom login, your own endpoint…). `signInAgain(): void` emits it, then — unless\nprevented — navigates to `loginPath` (default `/login`) with `returnUrl: "/"`.'},{heading:`signedoutcomponent`,content:"Same `signIn` output, re-emitted from `SignedOutContentComponent`. Its projected content goes to the default slot of\n`SignedOutContentComponent`."},{heading:`pitfalls`,content:"Check that navigation actually attached a `returnUrl` — `signInAgain()` always sets one, so this usually means\na custom router configuration stripped or overrode the query params on the way to `/login`."},{heading:`whats-next`,content:`Why /logout renders this view instead of the sign-in form, end to end.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`inline-with-your-own-content`,content:`Inline, with your own content`},{id:`options`,content:`Options`},{id:`signedoutcontentcomponent`,content:`SignedOutContentComponent`},{id:`signedoutcomponent`,content:`SignedOutComponent`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#inline-with-your-own-content`,title:(0,n.jsx)(n.Fragment,{children:`Inline, with your own content`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:3,url:`#signedoutcontentcomponent`,title:(0,n.jsx)(n.Fragment,{children:`SignedOutContentComponent`})},{depth:3,url:`#signedoutcomponent`,title:(0,n.jsx)(n.Fragment,{children:`SignedOutComponent`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,TypeTable:f}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`SignedOut`}),` is the post-logout confirmation shown on the `,(0,n.jsx)(t.code,{children:`/logout`}),` route by
`,(0,n.jsx)(t.a,{href:`/atomic-angular/auth/authentication-flows`,children:(0,n.jsx)(t.code,{children:`AuthPageComponent`})}),`. It states that the session has ended and offers a single
explicit action to sign in again.`]}),`
`,(0,n.jsx)(a,{title:`Why this view exists`,children:(0,n.jsxs)(t.p,{children:[`In the external authentication modes (`,(0,n.jsx)(t.code,{children:`sso`}),`, `,(0,n.jsx)(t.code,{children:`oauth`}),`, `,(0,n.jsx)(t.code,{children:`saml`}),`, `,(0,n.jsx)(t.code,{children:`bearer`}),`), `,(0,n.jsx)(t.a,{href:`/atomic-angular/auth/sign-in`,children:`Sign In`}),` starts the
handshake as soon as it mounts. Rendering the sign-in form on `,(0,n.jsx)(t.code,{children:`/logout`}),` would therefore re-authenticate the
user immediately — a spinner that loops straight back in, defeating the logout. This view breaks that loop.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`signed-out-basic`,title:`Routed automatically by AuthPageComponent`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`app.routes.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AuthPageComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Routes } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/router"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` routes`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Routes`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [{ path: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"logout"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, component: AuthPageComponent }];`})]})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 407.28149999999994 743.834" width="407.28149999999994" height="743.834" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
<style>
  
  text { font-family: inherit; }
  svg {
    /* Derived from --bg and --fg (overridable via --line, --accent, etc.) */
    --_text:          var(--fg);
    --_text-sec:      var(--muted, color-mix(in srgb, var(--fg) 60%, var(--bg)));
    --_text-muted:    var(--muted, color-mix(in srgb, var(--fg) 40%, var(--bg)));
    --_text-faint:    color-mix(in srgb, var(--fg) 25%, var(--bg));
    --_line:          var(--line, color-mix(in srgb, var(--fg) 50%, var(--bg)));
    --_arrow:         var(--accent, color-mix(in srgb, var(--fg) 85%, var(--bg)));
    --_node-fill:     var(--surface, color-mix(in srgb, var(--fg) 3%, var(--bg)));
    --_node-stroke:   var(--border, color-mix(in srgb, var(--fg) 20%, var(--bg)));
    --_group-fill:    var(--bg);
    --_group-hdr:     color-mix(in srgb, var(--fg) 5%, var(--bg));
    --_inner-stroke:  color-mix(in srgb, var(--fg) 12%, var(--bg));
    --_key-badge:     color-mix(in srgb, var(--fg) 10%, var(--bg));
  }
</style>
<defs>
  <marker id="arrowhead" markerWidth="8" markerHeight="5" refX="7" refY="2.5" orient="auto">
    <polygon points="0 0, 8 2.5, 0 5" fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="0.75" stroke-linejoin="round" />
  </marker>
  <marker id="arrowhead-start" markerWidth="8" markerHeight="5" refX="1" refY="2.5" orient="auto-start-reverse">
    <polygon points="8 0, 0 2.5, 8 5" fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="0.75" stroke-linejoin="round" />
  </marker>
</defs>
<polyline class="edge" data-from="Logout" data-to="AuthPage" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="215.48449999999997,44.900000000000006 215.48449999999997,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="AuthPage" data-to="View" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="215.48449999999997,129.8 215.48449999999997,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="View" data-to="SignedOut" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="176.8288333333333,371.0783333333333 176.8288333333333,445.734 123.45249999999999,445.734 123.45249999999999,526.034" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="View" data-to="SignIn" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="254.14016666666663,371.0783333333333 254.14016666666663,530.634 307.51649999999995,530.634 307.51649999999995,610.934" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="SignedOut" data-to="Action" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="123.45249999999999,562.934 123.45249999999999,610.934" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Action" data-to="Navigate" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="123.45249999999999,647.834 123.45249999999999,695.834" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="View" data-to="SignedOut" data-label="yes">
  <rect x="105.45249999999999" y="452.734" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="123.18749999999999" y="467.88399999999996" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="View" data-to="SignIn" data-label="no">
  <rect x="292.51649999999995" y="537.634" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="307.28149999999994" y="552.784" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="node" data-id="Logout" data-label="/logout route" data-shape="rectangle">
  <rect x="158.20049999999998" y="8" width="114.568" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="215.48449999999997" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">/logout route</text>
</g>
<g class="node" data-id="AuthPage" data-label="AuthPageComponent" data-shape="rectangle">
  <rect x="133.00649999999996" y="92.9" width="164.956" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="215.48449999999997" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">AuthPageComponent</text>
</g>
<g class="node" data-id="View" data-label="routeConfig.path === logout?" data-shape="diamond">
  <polygon points="215.48449999999997,177.8 331.45149999999995,293.767 215.48449999999997,409.734 99.51749999999998,293.767" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="215.48449999999997" y="293.767" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">routeConfig.path === logout?</text>
</g>
<g class="node" data-id="SignedOut" data-label="SignedOutComponent" data-shape="rectangle">
  <rect x="39.49250000000001" y="526.034" width="167.91999999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="123.45249999999999" y="544.484" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">SignedOutComponent</text>
</g>
<g class="node" data-id="SignIn" data-label="SignInComponent" data-shape="rectangle">
  <rect x="235.41249999999997" y="610.934" width="144.208" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="307.51649999999995" y="629.384" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">SignInComponent</text>
</g>
<g class="node" data-id="Action" data-label="signInAgain()" data-shape="rectangle">
  <rect x="63.94549999999998" y="610.934" width="119.01400000000001" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="123.45249999999999" y="629.384" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">signInAgain()</text>
</g>
<g class="node" data-id="Navigate" data-label="navigate to loginPath, returnUrl: /" data-shape="rectangle">
  <rect x="8" y="695.834" width="230.90499999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="123.45249999999999" y="714.284" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">navigate to loginPath, returnUrl: /</text>
</g>
</svg>`,chart:`flowchart TD
    Logout["/logout route"] --> AuthPage["AuthPageComponent"]
    AuthPage --> View{"routeConfig.path === logout?"}
    View -->|yes| SignedOut["SignedOutComponent"]
    View -->|no| SignIn["SignInComponent"]
    SignedOut --> Action["signInAgain()"]
    Action --> Navigate["navigate to loginPath, returnUrl: /"]`}),`
`,(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.code,{children:`returnUrl`}),` is not decorative: in the external modes, the sign-in screen only navigates away once the
handshake completes `,(0,n.jsx)(t.strong,{children:`if`}),` a `,(0,n.jsx)(t.code,{children:`returnUrl`}),` is present — without one it sits on the loader forever.`]}),`
`,(0,n.jsx)(t.h2,{id:`inline-with-your-own-content`,children:`Inline, with your own content`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`SignedOutComponent`}),` is the auth-page block: the logo and a card around `,(0,n.jsx)(t.code,{children:`SignedOutContentComponent`}),`
(`,(0,n.jsx)(t.code,{children:`<signed-out-content>`}),`), which holds the message and the action and nothing else. Use the latter anywhere the
logo has no place — a page, a dialog body — and project your own content into it.`]}),`
`,(0,n.jsx)(c,{id:`signed-out-content`,title:`Inline, with custom content`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`goodbye.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SignedOutContentComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"app-goodbye"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [SignedOutContentComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <signed-out-content>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <p>Closed a shared computer? Read our security tips.</p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </signed-out-content>`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <signed-out-content>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <h2 signed-out-message>See you soon!</h2>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <a signed-out-actions href="https://example.com">Back to the website</a>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </signed-out-content>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` GoodbyeComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Slot`}),(0,n.jsx)(t.th,{children:`Content`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`default`}),(0,n.jsxs)(t.td,{children:[`Extra content, between the message and the action. `,(0,n.jsx)(t.code,{children:`<signed-out>`}),` forwards its own content here.`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`[signed-out-message]`})}),(0,n.jsx)(t.td,{children:`Replaces the title and the description.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`[signed-out-actions]`})}),(0,n.jsx)(t.td,{children:`Replaces the "sign in" button.`})]})]})]}),`
`,(0,n.jsx)(t.p,{children:`The two named slots fall back to the built-in content when nothing is projected.`}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(t.h3,{id:`signedoutcontentcomponent`,children:`SignedOutContentComponent`}),`
`,(0,n.jsx)(f,{type:{showTitle:{description:"Renders the built-in title. Ignored when `[signed-out-message]` is projected.",type:`boolean`,default:`true`},showActions:{description:"Renders the action row. Set `false` when the container owns the actions and calls `signInAgain()`.",type:`boolean`,default:`true`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`signIn`}),` is emitted when the user clicks "sign in", before the navigation. Call `,(0,n.jsx)(t.code,{children:`event.preventDefault()`}),` in the
handler to take over (a custom login, your own endpoint…). `,(0,n.jsx)(t.code,{children:`signInAgain(): void`}),` emits it, then — unless
prevented — navigates to `,(0,n.jsx)(t.code,{children:`loginPath`}),` (default `,(0,n.jsx)(t.code,{children:`/login`}),`) with `,(0,n.jsx)(t.code,{children:`returnUrl: "/"`}),`.`]}),`
`,(0,n.jsx)(c,{id:`signed-out-sign-in`,title:`Take over the sign-in click`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`goodbye.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SignedOutContentComponent, SignedOutSignInEvent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"app-goodbye"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [SignedOutContentComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<signed-out-content (signIn)="onSignIn($event)" />`'})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` GoodbyeComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  onSignIn`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SignedOutSignInEvent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    event.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`preventDefault`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(); `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// skips the default navigation to loginPath`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // your own sign-in behaviour`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`signedoutcomponent`,children:`SignedOutComponent`}),`
`,(0,n.jsxs)(t.p,{children:[`Same `,(0,n.jsx)(t.code,{children:`signIn`}),` output, re-emitted from `,(0,n.jsx)(t.code,{children:`SignedOutContentComponent`}),`. Its projected content goes to the default slot of
`,(0,n.jsx)(t.code,{children:`SignedOutContentComponent`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(r,{title:`Clicking "Sign in" leaves the user on a permanent loader in SSO/OAuth/SAML mode`,children:(0,n.jsxs)(t.p,{children:[`Check that navigation actually attached a `,(0,n.jsx)(t.code,{children:`returnUrl`}),` — `,(0,n.jsx)(t.code,{children:`signInAgain()`}),` always sets one, so this usually means
a custom router configuration stripped or overrode the query params on the way to `,(0,n.jsx)(t.code,{children:`/login`}),`.`]})})}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(s,{children:(0,n.jsx)(o,{title:`Authentication flows`,href:`/atomic-angular/auth/authentication-flows`,children:(0,n.jsx)(t.p,{children:`Why /logout renders this view instead of the sign-in form, end to end.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};