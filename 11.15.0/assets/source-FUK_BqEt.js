import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Forgot Password`,description:`A one-field form that requests a password-reset email — no router, no navigation, safe to drop into a dialog or a wizard step as-is.`,icon:`MailQuestionMark`},i=`

The forgot-password form asks for a username and requests a password-reset email for that account. It comes in\r
two components over one implementation: \`ForgotPasswordFormComponent\` (\`<forgot-password-form>\`) is the form alone —\r
no logo, no card — and embeds anywhere; \`ForgotPasswordComponent\` (\`<forgot-password>\`) adds the logo and a card, and\r
is the screen behind the "forgot password" link of [Sign In](/atomic-angular/auth/sign-in), reached through\r
[\`AuthPageComponent\`](/atomic-angular/auth/authentication-flows) on \`/login?mode=forgotpassword\`.

## Minimal example [#minimal-example]

<CodeSample id="forgot-password-basic" title="A cancel/success pair, no navigation">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";\r
    import { ForgotPasswordFormComponent } from "@sinequa/atomic-angular";\r
\r
    @Component({\r
      selector: "sample-component",\r
      imports: [ForgotPasswordFormComponent],\r
      template: \`<forgot-password-form (cancel)="back()" (success)="onSent()" />\`,\r
    })\r
    export class SampleComponent {\r
      back() {\r
        /* … */\r
      }\r
      onSent() {\r
        /* … */\r
      }\r
    }
    \`\`\`
  </Lang>
</CodeSample>

## In a dialog [#in-a-dialog]

<CodeSample id="forgot-password-dialog" title="ForgotPassword.call()">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { ForgotPassword } from "@sinequa/atomic-angular";\r
\r
    const outcome = await ForgotPassword.call(); // "dialog-confirm" once the email was requested
    \`\`\`
  </Lang>
</CodeSample>

The form sits in the dialog body; Cancel and Send are the \`DialogFooter\`'s.

## How it works [#how-it-works]

This component touches no store and injects no \`Router\` — everything it reports goes through \`success\`/\r
\`cancel\`, which is what makes it safe to embed anywhere. The reset email is only sent if the account exists\r
and has an email address; the server does not disclose which, and the confirmation message is deliberately\r
identical either way.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 711.3675000000001 632.839&#x22; width=&#x22;711.3675000000001&#x22; height=&#x22;632.839&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;Submit&#x22; data-to=&#x22;Valid&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;309.03575,44.900000000000006 309.03575,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Valid&#x22; data-to=&#x22;Touched&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;282.11258333333336,227.51583333333335 282.11258333333336,334.73900000000003 151.6105,334.73900000000003 151.6105,415.0390000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Valid&#x22; data-to=&#x22;Send&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;335.95891666666665,227.51583333333335 335.95891666666665,266.43899999999996 466.461,266.43899999999996 466.461,346.73900000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Send&#x22; data-to=&#x22;Notify&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;ok&#x22; points=&#x22;418.71433333333334,383.639 418.71433333333334,419.639 321.4475,419.639 321.4475,499.9390000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Notify&#x22; data-to=&#x22;Emit&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;321.4475,536.839 321.4475,584.839&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Send&#x22; data-to=&#x22;Error&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;error&#x22; points=&#x22;514.2076666666667,383.639 514.2076666666667,419.639 611.4745,419.639 611.4744999999999,499.9390000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Valid&#x22; data-to=&#x22;Touched&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;136.6105&#x22; y=&#x22;341.73900000000003&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;151.3755&#x22; y=&#x22;356.889&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Valid&#x22; data-to=&#x22;Send&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;448.461&#x22; y=&#x22;273.43899999999996&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;466.196&#x22; y=&#x22;288.58899999999994&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Send&#x22; data-to=&#x22;Notify&#x22; data-label=&#x22;ok&#x22;>
  <rect x=&#x22;306.4475&#x22; y=&#x22;426.639&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;321.2125&#x22; y=&#x22;441.789&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>ok</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Send&#x22; data-to=&#x22;Error&#x22; data-label=&#x22;error&#x22;>
  <rect x=&#x22;589.4745&#x22; y=&#x22;426.639&#x22; width=&#x22;43.786&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;611.3675000000001&#x22; y=&#x22;441.789&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>error</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Submit&#x22; data-label=&#x22;submit(resetForm)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;234.70875&#x22; y=&#x22;8&#x22; width=&#x22;148.654&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;309.03575&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>submit(resetForm)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Valid&#x22; data-label=&#x22;username filled?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;309.03575,92.9 389.80525,173.6695 309.03575,254.439 228.26625,173.6695&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;309.03575&#x22; y=&#x22;173.6695&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>username filled?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Touched&#x22; data-label=&#x22;mark touched, show the required message&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;415.0390000000001&#x22; width=&#x22;287.221&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;151.6105&#x22; y=&#x22;433.4890000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>mark touched, show the required message</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Send&#x22; data-label=&#x22;api.password.sendResetEmail(username)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;323.221&#x22; y=&#x22;346.73900000000003&#x22; width=&#x22;286.47999999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;466.461&#x22; y=&#x22;365.189&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>api.password.sendResetEmail(username)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Notify&#x22; data-label=&#x22;notify.success + audit Send_Reset_Password_Link&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;148.93800000000002&#x22; y=&#x22;499.9390000000001&#x22; width=&#x22;345.01899999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;321.4475&#x22; y=&#x22;518.3890000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>notify.success + audit Send_Reset_Password_Link</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Emit&#x22; data-label=&#x22;emit success&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;262.31100000000004&#x22; y=&#x22;584.839&#x22; width=&#x22;118.273&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;321.44750000000005&#x22; y=&#x22;603.2890000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>emit success</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Error&#x22; data-label=&#x22;errorMsg + notify.error&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;521.9569999999999&#x22; y=&#x22;499.9390000000001&#x22; width=&#x22;179.035&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;611.4744999999999&#x22; y=&#x22;518.3890000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>errorMsg + notify.error</text>
</g>
</svg>"
  chart="flowchart TD\r
    Submit[&#x22;submit(resetForm)&#x22;] --> Valid{&#x22;username filled?&#x22;}\r
    Valid -->|no| Touched[&#x22;mark touched, show the required message&#x22;]\r
    Valid -->|yes| Send[&#x22;api.password.sendResetEmail(username)&#x22;]\r
    Send -->|ok| Notify[&#x22;notify.success + audit Send_Reset_Password_Link&#x22;]\r
    Notify --> Emit[&#x22;emit success&#x22;]\r
    Send -->|error| Error[&#x22;errorMsg + notify.error&#x22;]"
/>

## Recipes [#recipes]

### Carrying the username from a previous wizard step [#carrying-the-username-from-a-previous-wizard-step]

The model is two-way bindable, which is what lets a wizard carry the username from a previous step.

<CodeSample id="forgot-password-prefill" title="Pre-filling the username">
  <Lang value="angular">
    \`\`\`ts title="reset-step.component.ts"
    import { Component, signal } from "@angular/core";\r
    import { ForgotPasswordFormComponent } from "@sinequa/atomic-angular";\r
\r
    @Component({\r
      selector: "reset-step",\r
      imports: [ForgotPasswordFormComponent],\r
      template: \`<forgot-password-form [(resetRequest)]="resetRequest" (success)="step.set('sent')" />\`,\r
    })\r
    export class ResetStepComponent {\r
      readonly resetRequest = signal({ username: "john" });\r
      readonly step = signal("form");\r
    }
    \`\`\`
  </Lang>
</CodeSample>

### Adding your own content [#adding-your-own-content]

\`<forgot-password-form>\` projects your content into slots:

| Slot                        | Content                                                                                |
| --------------------------- | -------------------------------------------------------------------------------------- |
| \`[forgot-password-message]\` | Replaces the title and the description.                                                |
| default                     | Between the username field and the actions.                                            |
| \`[forgot-password-actions]\` | Replaces the Cancel / Send row. A projected \`<button type="submit">\` submits natively. |

The two named slots fall back to the built-in content when nothing is projected into them.

<CodeSample id="forgot-password-slots" title="Own message, extra content and actions">
  <Lang value="angular">
    \`\`\`html title="reset-step.component.html"
    <forgot-password-form>\r
      <div forgot-password-message>\r
        <h2>Lost your password?</h2>\r
        <p>Enter your username, we will email you a link.</p>\r
      </div>\r
      <p>No email after 5 minutes? <a href="/help">Contact support</a>.</p>\r
      <button forgot-password-actions type="submit">Email me the link</button>\r
    </forgot-password-form>
    \`\`\`
  </Lang>
</CodeSample>

To replace the whole forgot-password view of the auth page, see\r
[Authentication flows](/atomic-angular/auth/authentication-flows#customizing-the-views).

## Options [#options]

\`ForgotPasswordFormComponent\` (\`<forgot-password-form>\`):

<TypeTable
  type="{\r
  resetRequest: { type: &#x22;model<PasswordResetRequest>&#x22;, default: '{ username: &#x22;&#x22; }', description: &#x22;Form model. Note the lowercase n, aligned with Credentials.username.&#x22; },\r
  showActions: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Renders the Cancel / Send row. Set false when the container owns the buttons (a dialog footer) and drive the form through submit() / canSubmit().&#x22; },\r
}"
/>

\`ForgotPasswordComponent\` (\`<forgot-password>\`) has no inputs: it always draws its card.

<TypeTable
  type="{\r
  success: { type: &#x22;void&#x22;, description: &#x22;The reset email was requested successfully.&#x22; },\r
  cancel: { type: &#x22;void&#x22;, description: &#x22;The user dismissed the form.&#x22; },\r
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The submit button stays disabled after a failed request">
    It should not — \`pending\` is cleared in a \`finally\`, including on the error path. If it stays disabled, check\r
    that no other guard on the submit button (a custom \`[disabled]\` override) is combining with the component's\r
    own state.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Signed Out" href="/atomic-angular/auth/signed-out">
    The confirmation screen shown after a logout — the third authentication view.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:'The forgot-password form asks for a username and requests a password-reset email for that account. It comes in\r\ntwo components over one implementation: `ForgotPasswordFormComponent` (`<forgot-password-form>`) is the form alone —\r\nno logo, no card — and embeds anywhere; `ForgotPasswordComponent` (`<forgot-password>`) adds the logo and a card, and\r\nis the screen behind the "forgot password" link of Sign In, reached through\r\n`AuthPageComponent` on `/login?mode=forgotpassword`.'},{heading:`in-a-dialog`,content:"The form sits in the dialog body; Cancel and Send are the `DialogFooter`'s."},{heading:`how-it-works`,content:"This component touches no store and injects no `Router` — everything it reports goes through `success`/\r\n`cancel`, which is what makes it safe to embed anywhere. The reset email is only sent if the account exists\r\nand has an email address; the server does not disclose which, and the confirmation message is deliberately\r\nidentical either way."},{heading:`carrying-the-username-from-a-previous-wizard-step`,content:`The model is two-way bindable, which is what lets a wizard carry the username from a previous step.`},{heading:`adding-your-own-content`,content:"`<forgot-password-form>` projects your content into slots:"},{heading:`adding-your-own-content`,content:`Slot`},{heading:`adding-your-own-content`,content:`Content`},{heading:`adding-your-own-content`,content:"`[forgot-password-message]`"},{heading:`adding-your-own-content`,content:`Replaces the title and the description.`},{heading:`adding-your-own-content`,content:`default`},{heading:`adding-your-own-content`,content:`Between the username field and the actions.`},{heading:`adding-your-own-content`,content:"`[forgot-password-actions]`"},{heading:`adding-your-own-content`,content:'Replaces the Cancel / Send row. A projected `<button type="submit">` submits natively.'},{heading:`adding-your-own-content`,content:`The two named slots fall back to the built-in content when nothing is projected into them.`},{heading:`adding-your-own-content`,content:`To replace the whole forgot-password view of the auth page, see\r
Authentication flows.`},{heading:`options`,content:"`ForgotPasswordFormComponent` (`<forgot-password-form>`):"},{heading:`options`,content:`<TypeTable
  type="{\r
  resetRequest: { type: &#x22;model<PasswordResetRequest>&#x22;, default: '{ username: &#x22;&#x22; }', description: &#x22;Form model. Note the lowercase n, aligned with Credentials.username.&#x22; },\r
  showActions: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Renders the Cancel / Send row. Set false when the container owns the buttons (a dialog footer) and drive the form through submit() / canSubmit().&#x22; },\r
}"
/>`},{heading:`options`,content:"`ForgotPasswordComponent` (`<forgot-password>`) has no inputs: it always draws its card."},{heading:`options`,content:`<TypeTable
  type="{\r
  success: { type: &#x22;void&#x22;, description: &#x22;The reset email was requested successfully.&#x22; },\r
  cancel: { type: &#x22;void&#x22;, description: &#x22;The user dismissed the form.&#x22; },\r
}"
/>`},{heading:`pitfalls`,content:"It should not — `pending` is cleared in a `finally`, including on the error path. If it stays disabled, check\r\nthat no other guard on the submit button (a custom `[disabled]` override) is combining with the component's\r\nown state."},{heading:`whats-next`,content:`The confirmation screen shown after a logout — the third authentication view.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`in-a-dialog`,content:`In a dialog`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`carrying-the-username-from-a-previous-wizard-step`,content:`Carrying the username from a previous wizard step`},{id:`adding-your-own-content`,content:`Adding your own content`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#in-a-dialog`,title:(0,n.jsx)(n.Fragment,{children:`In a dialog`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#carrying-the-username-from-a-previous-wizard-step`,title:(0,n.jsx)(n.Fragment,{children:`Carrying the username from a previous wizard step`})},{depth:3,url:`#adding-your-own-content`,title:(0,n.jsx)(n.Fragment,{children:`Adding your own content`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`The forgot-password form asks for a username and requests a password-reset email for that account. It comes in\r
two components over one implementation: `,(0,n.jsx)(t.code,{children:`ForgotPasswordFormComponent`}),` (`,(0,n.jsx)(t.code,{children:`<forgot-password-form>`}),`) is the form alone —\r
no logo, no card — and embeds anywhere; `,(0,n.jsx)(t.code,{children:`ForgotPasswordComponent`}),` (`,(0,n.jsx)(t.code,{children:`<forgot-password>`}),`) adds the logo and a card, and\r
is the screen behind the "forgot password" link of `,(0,n.jsx)(t.a,{href:`/atomic-angular/auth/sign-in`,children:`Sign In`}),`, reached through\r
`,(0,n.jsx)(t.a,{href:`/atomic-angular/auth/authentication-flows`,children:(0,n.jsx)(t.code,{children:`AuthPageComponent`})}),` on `,(0,n.jsx)(t.code,{children:`/login?mode=forgotpassword`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`forgot-password-basic`,title:`A cancel/success pair, no navigation`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ForgotPasswordFormComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [ForgotPasswordFormComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<forgot-password-form (cancel)="back()" (success)="onSent()" />`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  back`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    /* … */`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  onSent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    /* … */`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`in-a-dialog`,children:`In a dialog`}),`
`,(0,n.jsx)(s,{id:`forgot-password-dialog`,title:`ForgotPassword.call()`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ForgotPassword } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` outcome`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` ForgotPassword.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`call`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(); `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// "dialog-confirm" once the email was requested`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`The form sits in the dialog body; Cancel and Send are the `,(0,n.jsx)(t.code,{children:`DialogFooter`}),`'s.`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[`This component touches no store and injects no `,(0,n.jsx)(t.code,{children:`Router`}),` — everything it reports goes through `,(0,n.jsx)(t.code,{children:`success`}),`/\r
`,(0,n.jsx)(t.code,{children:`cancel`}),`, which is what makes it safe to embed anywhere. The reset email is only sent if the account exists\r
and has an email address; the server does not disclose which, and the confirmation message is deliberately\r
identical either way.`]}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 711.3675000000001 632.839" width="711.3675000000001" height="632.839" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="Submit" data-to="Valid" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="309.03575,44.900000000000006 309.03575,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Valid" data-to="Touched" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="282.11258333333336,227.51583333333335 282.11258333333336,334.73900000000003 151.6105,334.73900000000003 151.6105,415.0390000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Valid" data-to="Send" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="335.95891666666665,227.51583333333335 335.95891666666665,266.43899999999996 466.461,266.43899999999996 466.461,346.73900000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Send" data-to="Notify" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="ok" points="418.71433333333334,383.639 418.71433333333334,419.639 321.4475,419.639 321.4475,499.9390000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Notify" data-to="Emit" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="321.4475,536.839 321.4475,584.839" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Send" data-to="Error" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="error" points="514.2076666666667,383.639 514.2076666666667,419.639 611.4745,419.639 611.4744999999999,499.9390000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Valid" data-to="Touched" data-label="no">
  <rect x="136.6105" y="341.73900000000003" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="151.3755" y="356.889" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="Valid" data-to="Send" data-label="yes">
  <rect x="448.461" y="273.43899999999996" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="466.196" y="288.58899999999994" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="Send" data-to="Notify" data-label="ok">
  <rect x="306.4475" y="426.639" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="321.2125" y="441.789" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">ok</text>
</g>
<g class="edge-label" data-from="Send" data-to="Error" data-label="error">
  <rect x="589.4745" y="426.639" width="43.786" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="611.3675000000001" y="441.789" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">error</text>
</g>
<g class="node" data-id="Submit" data-label="submit(resetForm)" data-shape="rectangle">
  <rect x="234.70875" y="8" width="148.654" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="309.03575" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">submit(resetForm)</text>
</g>
<g class="node" data-id="Valid" data-label="username filled?" data-shape="diamond">
  <polygon points="309.03575,92.9 389.80525,173.6695 309.03575,254.439 228.26625,173.6695" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="309.03575" y="173.6695" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">username filled?</text>
</g>
<g class="node" data-id="Touched" data-label="mark touched, show the required message" data-shape="rectangle">
  <rect x="8" y="415.0390000000001" width="287.221" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="151.6105" y="433.4890000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">mark touched, show the required message</text>
</g>
<g class="node" data-id="Send" data-label="api.password.sendResetEmail(username)" data-shape="rectangle">
  <rect x="323.221" y="346.73900000000003" width="286.47999999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="466.461" y="365.189" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">api.password.sendResetEmail(username)</text>
</g>
<g class="node" data-id="Notify" data-label="notify.success + audit Send_Reset_Password_Link" data-shape="rectangle">
  <rect x="148.93800000000002" y="499.9390000000001" width="345.01899999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="321.4475" y="518.3890000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">notify.success + audit Send_Reset_Password_Link</text>
</g>
<g class="node" data-id="Emit" data-label="emit success" data-shape="rectangle">
  <rect x="262.31100000000004" y="584.839" width="118.273" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="321.44750000000005" y="603.2890000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">emit success</text>
</g>
<g class="node" data-id="Error" data-label="errorMsg + notify.error" data-shape="rectangle">
  <rect x="521.9569999999999" y="499.9390000000001" width="179.035" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="611.4744999999999" y="518.3890000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">errorMsg + notify.error</text>
</g>
</svg>`,chart:`flowchart TD\r
    Submit["submit(resetForm)"] --> Valid{"username filled?"}\r
    Valid -->|no| Touched["mark touched, show the required message"]\r
    Valid -->|yes| Send["api.password.sendResetEmail(username)"]\r
    Send -->|ok| Notify["notify.success + audit Send_Reset_Password_Link"]\r
    Notify --> Emit["emit success"]\r
    Send -->|error| Error["errorMsg + notify.error"]`}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`carrying-the-username-from-a-previous-wizard-step`,children:`Carrying the username from a previous wizard step`}),`
`,(0,n.jsx)(t.p,{children:`The model is two-way bindable, which is what lets a wizard carry the username from a previous step.`}),`
`,(0,n.jsx)(s,{id:`forgot-password-prefill`,title:`Pre-filling the username`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`reset-step.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ForgotPasswordFormComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"reset-step"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [ForgotPasswordFormComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`\`<forgot-password-form [(resetRequest)]="resetRequest" (success)="step.set('sent')" />\``}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ResetStepComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` resetRequest`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ username: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"john"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` step`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"form"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`adding-your-own-content`,children:`Adding your own content`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<forgot-password-form>`}),` projects your content into slots:`]}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Slot`}),(0,n.jsx)(t.th,{children:`Content`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`[forgot-password-message]`})}),(0,n.jsx)(t.td,{children:`Replaces the title and the description.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`default`}),(0,n.jsx)(t.td,{children:`Between the username field and the actions.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`[forgot-password-actions]`})}),(0,n.jsxs)(t.td,{children:[`Replaces the Cancel / Send row. A projected `,(0,n.jsx)(t.code,{children:`<button type="submit">`}),` submits natively.`]})]})]})]}),`
`,(0,n.jsx)(t.p,{children:`The two named slots fall back to the built-in content when nothing is projected into them.`}),`
`,(0,n.jsx)(s,{id:`forgot-password-slots`,title:`Own message, extra content and actions`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`reset-step.component.html`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`forgot-password-form`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`div`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` forgot-password-message`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`h2`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>Lost your password?</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`h2`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`p`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>Enter your username, we will email you a link.</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`p`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  </`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`div`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`p`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>No email after 5 minutes? <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`a`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` href`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"/help"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>Contact support</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`a`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>.</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`p`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` forgot-password-actions`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"submit"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>Email me the link</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`forgot-password-form`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`To replace the whole forgot-password view of the auth page, see\r
`,(0,n.jsx)(t.a,{href:`/atomic-angular/auth/authentication-flows#customizing-the-views`,children:`Authentication flows`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`ForgotPasswordFormComponent`}),` (`,(0,n.jsx)(t.code,{children:`<forgot-password-form>`}),`):`]}),`
`,(0,n.jsx)(d,{type:{resetRequest:{type:`model<PasswordResetRequest>`,default:`{ username: "" }`,description:`Form model. Note the lowercase n, aligned with Credentials.username.`},showActions:{type:`boolean`,default:`true`,description:`Renders the Cancel / Send row. Set false when the container owns the buttons (a dialog footer) and drive the form through submit() / canSubmit().`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`ForgotPasswordComponent`}),` (`,(0,n.jsx)(t.code,{children:`<forgot-password>`}),`) has no inputs: it always draws its card.`]}),`
`,(0,n.jsx)(d,{type:{success:{type:`void`,description:`The reset email was requested successfully.`},cancel:{type:`void`,description:`The user dismissed the form.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(r,{title:`The submit button stays disabled after a failed request`,children:(0,n.jsxs)(t.p,{children:[`It should not — `,(0,n.jsx)(t.code,{children:`pending`}),` is cleared in a `,(0,n.jsx)(t.code,{children:`finally`}),`, including on the error path. If it stays disabled, check\r
that no other guard on the submit button (a custom `,(0,n.jsx)(t.code,{children:`[disabled]`}),` override) is combining with the component's\r
own state.`]})})}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(a,{title:`Signed Out`,href:`/atomic-angular/auth/signed-out`,children:(0,n.jsx)(t.p,{children:`The confirmation screen shown after a logout — the third authentication view.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};