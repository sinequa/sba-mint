import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Change Password`,description:`A current/new/confirm password form that signs the user back in on success, so the session is never left stale — used both as the /login?mode=changepassword route and embedded in a profile panel.`,icon:`KeyRound`},i=`

The change-password form signs the user back in with the new password on success — the session is never\r
left stale. It comes in two components over one implementation: \`ChangePasswordFormComponent\`\r
(\`<change-password-form>\`) is the form alone — no logo, no card — and embeds anywhere (the user-profile panel,\r
the settings, a dialog body); \`ChangePasswordComponent\` (\`<change-password>\`) adds the logo and a card, and is the\r
standalone view (the \`/login?mode=changepassword\` route, through [\`AuthPageComponent\`](/atomic-angular/auth/authentication-flows)).\r
\`ChangePassword.call()\` opens the form in a standard dialog.

## Minimal example [#minimal-example]

<CodeSample id="change-password-basic" title="Standalone">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, signal } from "@angular/core";\r
    import { ChangePasswordComponent } from "@sinequa/atomic-angular";\r
\r
    @Component({\r
      selector: "sample-component",\r
      imports: [ChangePasswordComponent],\r
      template: \`<change-password [username]="username()" (cancel)="back()" />\`,\r
    })\r
    export class SampleComponent {\r
      readonly username = signal("john");\r
      back() {\r
        /* … */\r
      }\r
    }
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 937.0914999999999 1349.1269999999997&#x22; width=&#x22;937.0914999999999&#x22; height=&#x22;1349.1269999999997&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;Submit&#x22; data-to=&#x22;Valid&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;249.94099999999997,44.900000000000006 249.941,92.90000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Valid&#x22; data-to=&#x22;Touched&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;233.02133333333333,177.49833333333336 233.02133333333333,676.3269999999998 118.2655,676.3269999999998 118.26549999999997,750.5299999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Valid&#x22; data-to=&#x22;Change&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;266.86066666666665,177.49833333333333 266.86066666666665,206.418 381.6165,206.418 381.6165,286.718&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Change&#x22; data-to=&#x22;Failed&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;failed&#x22; points=&#x22;339.9213333333333,323.618 339.9213333333333,829.5269999999998 245.23774999999998,829.5269999999998 245.23774999999998,909.8269999999998&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Change&#x22; data-to=&#x22;User&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;ok&#x22; points=&#x22;423.3116666666666,323.618 423.3116666666666,359.618 517.9952499999999,359.618 517.9952499999999,439.918&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;User&#x22; data-to=&#x22;LoginPage&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;486.62608333333327,596.7638333333333 486.62608333333327,982.7269999999996 403.17749999999995,982.7269999999996 403.17749999999995,1063.0269999999996&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;User&#x22; data-to=&#x22;Clear&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;549.3644166666666,596.7638333333334 549.3644166666666,664.133 632.8130000000001,664.133 632.8129999999999,750.5299999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Clear&#x22; data-to=&#x22;Relogin&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;632.8129999999999,787.4299999999997 632.8129999999999,829.3329999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Relogin&#x22; data-to=&#x22;Retry&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;failed&#x22; points=&#x22;590.3768333333333,866.233 590.3768333333333,1135.9269999999997 512.7362499999999,1135.9269999999997 512.7362499999999,1216.2269999999996&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Relogin&#x22; data-to=&#x22;Redirect&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;ok&#x22; points=&#x22;675.2491666666665,866.233 675.2491666666665,902.233 752.88975,902.233 752.8897499999998,982.5329999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Redirect&#x22; data-to=&#x22;Init&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;719.1740833333332,1151.1113333333333 719.1740833333332,1220.8269999999998 668.453,1220.8269999999998 668.453,1301.1269999999997&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Redirect&#x22; data-to=&#x22;Emit&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;786.6054166666665,1151.111333333333 786.6054166666665,1220.8269999999998 837.3264999999999,1220.8269999999998 837.3264999999999,1301.1269999999997&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Valid&#x22; data-to=&#x22;Touched&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;103.2655&#x22; y=&#x22;683.3269999999998&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;118.0305&#x22; y=&#x22;698.4769999999997&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Valid&#x22; data-to=&#x22;Change&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;363.6165&#x22; y=&#x22;213.418&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;381.3515&#x22; y=&#x22;228.568&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Change&#x22; data-to=&#x22;Failed&#x22; data-label=&#x22;failed&#x22;>
  <rect x=&#x22;223.73774999999998&#x22; y=&#x22;836.5269999999998&#x22; width=&#x22;42.598&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;245.03674999999998&#x22; y=&#x22;851.6769999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>failed</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Change&#x22; data-to=&#x22;User&#x22; data-label=&#x22;ok&#x22;>
  <rect x=&#x22;502.99524999999994&#x22; y=&#x22;366.618&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;517.7602499999999&#x22; y=&#x22;381.768&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>ok</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;User&#x22; data-to=&#x22;LoginPage&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;388.17749999999995&#x22; y=&#x22;989.7269999999996&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;402.94249999999994&#x22; y=&#x22;1004.8769999999996&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;User&#x22; data-to=&#x22;Clear&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;614.8130000000001&#x22; y=&#x22;671.133&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;632.5480000000001&#x22; y=&#x22;686.283&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Relogin&#x22; data-to=&#x22;Retry&#x22; data-label=&#x22;failed&#x22;>
  <rect x=&#x22;491.2362499999999&#x22; y=&#x22;1142.9269999999997&#x22; width=&#x22;42.598&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;512.5352499999999&#x22; y=&#x22;1158.0769999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>failed</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Relogin&#x22; data-to=&#x22;Redirect&#x22; data-label=&#x22;ok&#x22;>
  <rect x=&#x22;737.88975&#x22; y=&#x22;909.233&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;752.65475&#x22; y=&#x22;924.3829999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>ok</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Redirect&#x22; data-to=&#x22;Init&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;650.453&#x22; y=&#x22;1227.8269999999998&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;668.188&#x22; y=&#x22;1242.9769999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Redirect&#x22; data-to=&#x22;Emit&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;822.3264999999999&#x22; y=&#x22;1227.8269999999998&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;837.0914999999999&#x22; y=&#x22;1242.9769999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Submit&#x22; data-label=&#x22;submit(passwordForm)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;161.535&#x22; y=&#x22;8&#x22; width=&#x22;176.81199999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;249.94099999999997&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>submit(passwordForm)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Valid&#x22; data-label=&#x22;valid?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;249.94099999999997,92.89999999999999 300.7,143.659 249.94099999999997,194.418 199.18199999999996,143.659&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;249.94099999999997&#x22; y=&#x22;143.659&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>valid?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Touched&#x22; data-label=&#x22;mark touched, show messages&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;750.5299999999999&#x22; width=&#x22;220.53099999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;118.26549999999999&#x22; y=&#x22;768.9799999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>mark touched, show messages</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Change&#x22; data-label=&#x22;api.password.change(new, current)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;256.53099999999995&#x22; y=&#x22;286.718&#x22; width=&#x22;250.17099999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;381.6164999999999&#x22; y=&#x22;305.168&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>api.password.change(new, current)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Failed&#x22; data-label=&#x22;errorMsg + audit Change_Password_Failed&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;94.58775&#x22; y=&#x22;909.8269999999998&#x22; width=&#x22;301.29999999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;245.23774999999998&#x22; y=&#x22;928.2769999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>errorMsg + audit Change_Password_Failed</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;User&#x22; data-label=&#x22;username resolved?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;517.9952499999999,439.918 612.1027499999999,534.0255 517.9952499999999,628.1329999999999 423.88775,534.0255&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;517.9952499999999&#x22; y=&#x22;534.0255&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>username resolved?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;LoginPage&#x22; data-label=&#x22;notify + navigate to /login&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;312.178&#x22; y=&#x22;1063.0269999999996&#x22; width=&#x22;181.99899999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;403.1775&#x22; y=&#x22;1081.4769999999996&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>notify + navigate to /login</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Clear&#x22; data-label=&#x22;auth.logout(), drop the old token&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;522.1769999999999&#x22; y=&#x22;750.5299999999999&#x22; width=&#x22;221.272&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;632.8129999999999&#x22; y=&#x22;768.9799999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>auth.logout(), drop the old token</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Relogin&#x22; data-label=&#x22;auth.login(username, newPassword)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;505.50449999999995&#x22; y=&#x22;829.3329999999999&#x22; width=&#x22;254.61699999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;632.8129999999999&#x22; y=&#x22;847.7829999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>auth.login(username, newPassword)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Retry&#x22; data-label=&#x22;navigate to /login?username=...&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;401.72974999999997&#x22; y=&#x22;1216.2269999999996&#x22; width=&#x22;222.01299999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;512.7362499999999&#x22; y=&#x22;1234.6769999999997&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>navigate to /login?username=...</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Redirect&#x22; data-label=&#x22;redirectAfterSuccess?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;752.8897499999998,982.5329999999999 854.0367499999998,1083.6799999999998 752.8897499999998,1184.8269999999998 651.7427499999999,1083.6799999999998&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;752.8897499999998&#x22; y=&#x22;1083.6799999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>redirectAfterSuccess?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Init&#x22; data-label=&#x22;initialize, navigate to /&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;586.7159999999999&#x22; y=&#x22;1301.1269999999997&#x22; width=&#x22;163.474&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;668.4529999999999&#x22; y=&#x22;1319.5769999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>initialize, navigate to /</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Emit&#x22; data-label=&#x22;emit success&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;778.19&#x22; y=&#x22;1301.1269999999997&#x22; width=&#x22;118.273&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;837.3265&#x22; y=&#x22;1319.5769999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>emit success</text>
</g>
</svg>"
  chart="flowchart TD\r
    Submit[&#x22;submit(passwordForm)&#x22;] --> Valid{&#x22;valid?&#x22;}\r
    Valid -->|no| Touched[&#x22;mark touched, show messages&#x22;]\r
    Valid -->|yes| Change[&#x22;api.password.change(new, current)&#x22;]\r
    Change -->|failed| Failed[&#x22;errorMsg + audit Change_Password_Failed&#x22;]\r
    Change -->|ok| User{&#x22;username resolved?&#x22;}\r
    User -->|no| LoginPage[&#x22;notify + navigate to /login&#x22;]\r
    User -->|yes| Clear[&#x22;auth.logout(), drop the old token&#x22;]\r
    Clear --> Relogin[&#x22;auth.login(username, newPassword)&#x22;]\r
    Relogin -->|failed| Retry[&#x22;navigate to /login?username=...&#x22;]\r
    Relogin -->|ok| Redirect{&#x22;redirectAfterSuccess?&#x22;}\r
    Redirect -->|yes| Init[&#x22;initialize, navigate to /&#x22;]\r
    Redirect -->|no| Emit[&#x22;emit success&#x22;]"
/>

The old token is cleared **after** the change succeeds, never before — a failed change leaves the session\r
intact.

The server words its rejections in English whatever the UI language, so the alert does not show them raw.\r
The password-policy rejection is translated (\`login.passwordPolicyMismatch\`), and so is the server's default\r
policy description (\`login.passwordPolicyDefault\`); a policy description written by an administrator is\r
shown as is. Any other server message is shown after the translated \`login.passwordChangeFailed\`.\r
\`errorMsg()\` still holds the server's raw message.

## Recipes [#recipes]

### Embedded in a panel [#embedded-in-a-panel]

<CodeSample id="change-password-embedded" title="No navigation on success or cancel">
  <Lang value="angular">
    \`\`\`html title="profile-panel.component.html"
    <change-password-form\r
      [username]="username()"\r
      [redirectAfterSuccess]="false"\r
      [redirectAfterCancel]="false"\r
      (cancel)="changingPassword.set(false)"\r
      (success)="changingPassword.set(false)"\r
    />
    \`\`\`
  </Lang>
</CodeSample>

### In a dialog [#in-a-dialog]

<CodeSample id="change-password-dialog" title="ChangePassword.call()">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { ChangePassword } from "@sinequa/atomic-angular";\r
\r
    // \`username\` is optional: it defaults to the signed-in user.\r
    const outcome = await ChangePassword.call({ username: "john" });
    \`\`\`
  </Lang>
</CodeSample>

The form sits in the dialog body; Cancel and Confirm are the \`DialogFooter\`'s. To build your own dialog, render\r
\`<change-password-form #form [showActions]="false" />\` and bind Confirm to \`form.canSubmit()\` / \`form.changePassword()\`.

### Adding your own content [#adding-your-own-content]

\`<change-password-form>\` projects your content into slots:

| Slot                        | Content                                                                                   |
| --------------------------- | ----------------------------------------------------------------------------------------- |
| \`[change-password-message]\` | Above the alerts and the fields (a policy reminder, a notice).                            |
| default                     | Between the fields and the actions (password rules, a help link).                         |
| \`[change-password-actions]\` | Replaces the Cancel / Confirm row. A projected \`<button type="submit">\` submits natively. |

\`[change-password-actions]\` falls back to the built-in row when nothing is projected into it.

<CodeSample id="change-password-slots" title="A message, the rules and own actions">
  <Lang value="angular">
    \`\`\`html title="profile-panel.component.html"
    <change-password-form [username]="username()">\r
      <p change-password-message>Your password must be changed every 90 days.</p>\r
      <ul>\r
        <li>At least 12 characters</li>\r
        <li>One digit and one symbol</li>\r
      </ul>\r
      <button change-password-actions type="submit">Change my password</button>\r
    </change-password-form>
    \`\`\`
  </Lang>
</CodeSample>

To replace the whole change-password view of the auth page, see\r
[Authentication flows](/atomic-angular/auth/authentication-flows#customizing-the-views).

## Options [#options]

\`ChangePasswordFormComponent\` (\`<change-password-form>\`):

<TypeTable
  type="{\r
  passwords: { type: &#x22;WritableSignal<PasswordChange>&#x22;, default: &#x22;all empty&#x22;, description: &#x22;Form model: { currentPassword, newPassword, confirmPassword }.&#x22; },\r
  username: { type: &#x22;string | null&#x22;, default: &#x22;null&#x22;, description: &#x22;Account to sign back in with. Falls back to the authenticated principal's name.&#x22; },\r
  alert: { type: &#x22;string | undefined&#x22;, description: 'Translation key shown as a banner — e.g. &#x22;login.passwordExpired&#x22;.' },\r
  redirectAfterSuccess: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Initializes the app and navigates to / after the change.&#x22; },\r
  redirectAfterCancel: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Calls location.back() on cancel.&#x22; },\r
  showActions: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Renders the Cancel / Confirm row. Set false when the container owns the buttons (a dialog footer).&#x22; },\r
}"
/>

\`ChangePasswordComponent\` (\`<change-password>\`) takes the same inputs except \`showActions\`. It always draws its card.

<TypeTable
  type="{\r
  success: { type: &#x22;void&#x22;, description: &#x22;Password changed and the user is signed back in.&#x22; },\r
  cancel: { type: &#x22;void&#x22;, description: &#x22;The user dismissed the form.&#x22; },\r
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The server rejects the change with a confusing error">
    The client API's argument order is \`change(newPassword, currentPassword)\` — swapping them is the classic\r
    mistake, and the server's rejection message does not make the actual cause obvious.
  </Accordion>

  <Accordion title="No mismatch message shows while typing, even though the two fields clearly differ">
    Expected while either password field is still empty: \`required\` already covers that case, and showing both\r
    messages at once helps nobody. The mismatch message appears once both fields have content.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Forgot Password" href="/atomic-angular/auth/forgot-password">
    The screen behind Sign In's "forgot password" link.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"The change-password form signs the user back in with the new password on success — the session is never\r\nleft stale. It comes in two components over one implementation: `ChangePasswordFormComponent`\r\n(`<change-password-form>`) is the form alone — no logo, no card — and embeds anywhere (the user-profile panel,\r\nthe settings, a dialog body); `ChangePasswordComponent` (`<change-password>`) adds the logo and a card, and is the\r\nstandalone view (the `/login?mode=changepassword` route, through `AuthPageComponent`).\r\n`ChangePassword.call()` opens the form in a standard dialog."},{heading:`how-it-works`,content:`The old token is cleared **after** the change succeeds, never before — a failed change leaves the session\r
intact.`},{heading:`how-it-works`,content:"The server words its rejections in English whatever the UI language, so the alert does not show them raw.\r\nThe password-policy rejection is translated (`login.passwordPolicyMismatch`), and so is the server's default\r\npolicy description (`login.passwordPolicyDefault`); a policy description written by an administrator is\r\nshown as is. Any other server message is shown after the translated `login.passwordChangeFailed`.\r\n`errorMsg()` still holds the server's raw message."},{heading:`in-a-dialog`,content:'The form sits in the dialog body; Cancel and Confirm are the `DialogFooter`\'s. To build your own dialog, render\r\n`<change-password-form #form [showActions]="false" />` and bind Confirm to `form.canSubmit()` / `form.changePassword()`.'},{heading:`adding-your-own-content`,content:"`<change-password-form>` projects your content into slots:"},{heading:`adding-your-own-content`,content:`Slot`},{heading:`adding-your-own-content`,content:`Content`},{heading:`adding-your-own-content`,content:"`[change-password-message]`"},{heading:`adding-your-own-content`,content:`Above the alerts and the fields (a policy reminder, a notice).`},{heading:`adding-your-own-content`,content:`default`},{heading:`adding-your-own-content`,content:`Between the fields and the actions (password rules, a help link).`},{heading:`adding-your-own-content`,content:"`[change-password-actions]`"},{heading:`adding-your-own-content`,content:'Replaces the Cancel / Confirm row. A projected `<button type="submit">` submits natively.'},{heading:`adding-your-own-content`,content:"`[change-password-actions]` falls back to the built-in row when nothing is projected into it."},{heading:`adding-your-own-content`,content:`To replace the whole change-password view of the auth page, see\r
Authentication flows.`},{heading:`options`,content:"`ChangePasswordFormComponent` (`<change-password-form>`):"},{heading:`options`,content:`<TypeTable
  type="{\r
  passwords: { type: &#x22;WritableSignal<PasswordChange>&#x22;, default: &#x22;all empty&#x22;, description: &#x22;Form model: { currentPassword, newPassword, confirmPassword }.&#x22; },\r
  username: { type: &#x22;string | null&#x22;, default: &#x22;null&#x22;, description: &#x22;Account to sign back in with. Falls back to the authenticated principal's name.&#x22; },\r
  alert: { type: &#x22;string | undefined&#x22;, description: 'Translation key shown as a banner — e.g. &#x22;login.passwordExpired&#x22;.' },\r
  redirectAfterSuccess: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Initializes the app and navigates to / after the change.&#x22; },\r
  redirectAfterCancel: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Calls location.back() on cancel.&#x22; },\r
  showActions: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Renders the Cancel / Confirm row. Set false when the container owns the buttons (a dialog footer).&#x22; },\r
}"
/>`},{heading:`options`,content:"`ChangePasswordComponent` (`<change-password>`) takes the same inputs except `showActions`. It always draws its card."},{heading:`options`,content:`<TypeTable
  type="{\r
  success: { type: &#x22;void&#x22;, description: &#x22;Password changed and the user is signed back in.&#x22; },\r
  cancel: { type: &#x22;void&#x22;, description: &#x22;The user dismissed the form.&#x22; },\r
}"
/>`},{heading:`pitfalls`,content:"The client API's argument order is `change(newPassword, currentPassword)` — swapping them is the classic\r\nmistake, and the server's rejection message does not make the actual cause obvious."},{heading:`pitfalls`,content:"Expected while either password field is still empty: `required` already covers that case, and showing both\r\nmessages at once helps nobody. The mismatch message appears once both fields have content."},{heading:`whats-next`,content:`The screen behind Sign In's "forgot password" link.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`embedded-in-a-panel`,content:`Embedded in a panel`},{id:`in-a-dialog`,content:`In a dialog`},{id:`adding-your-own-content`,content:`Adding your own content`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#embedded-in-a-panel`,title:(0,n.jsx)(n.Fragment,{children:`Embedded in a panel`})},{depth:3,url:`#in-a-dialog`,title:(0,n.jsx)(n.Fragment,{children:`In a dialog`})},{depth:3,url:`#adding-your-own-content`,title:(0,n.jsx)(n.Fragment,{children:`Adding your own content`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`The change-password form signs the user back in with the new password on success — the session is never\r
left stale. It comes in two components over one implementation: `,(0,n.jsx)(t.code,{children:`ChangePasswordFormComponent`}),`\r
(`,(0,n.jsx)(t.code,{children:`<change-password-form>`}),`) is the form alone — no logo, no card — and embeds anywhere (the user-profile panel,\r
the settings, a dialog body); `,(0,n.jsx)(t.code,{children:`ChangePasswordComponent`}),` (`,(0,n.jsx)(t.code,{children:`<change-password>`}),`) adds the logo and a card, and is the\r
standalone view (the `,(0,n.jsx)(t.code,{children:`/login?mode=changepassword`}),` route, through `,(0,n.jsx)(t.a,{href:`/atomic-angular/auth/authentication-flows`,children:(0,n.jsx)(t.code,{children:`AuthPageComponent`})}),`).\r
`,(0,n.jsx)(t.code,{children:`ChangePassword.call()`}),` opens the form in a standard dialog.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`change-password-basic`,title:`Standalone`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ChangePasswordComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [ChangePasswordComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<change-password [username]="username()" (cancel)="back()" />`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` username`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"john"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  back`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    /* … */`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 937.0914999999999 1349.1269999999997" width="937.0914999999999" height="1349.1269999999997" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="Submit" data-to="Valid" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="249.94099999999997,44.900000000000006 249.941,92.90000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Valid" data-to="Touched" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="233.02133333333333,177.49833333333336 233.02133333333333,676.3269999999998 118.2655,676.3269999999998 118.26549999999997,750.5299999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Valid" data-to="Change" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="266.86066666666665,177.49833333333333 266.86066666666665,206.418 381.6165,206.418 381.6165,286.718" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Change" data-to="Failed" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="failed" points="339.9213333333333,323.618 339.9213333333333,829.5269999999998 245.23774999999998,829.5269999999998 245.23774999999998,909.8269999999998" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Change" data-to="User" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="ok" points="423.3116666666666,323.618 423.3116666666666,359.618 517.9952499999999,359.618 517.9952499999999,439.918" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="User" data-to="LoginPage" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="486.62608333333327,596.7638333333333 486.62608333333327,982.7269999999996 403.17749999999995,982.7269999999996 403.17749999999995,1063.0269999999996" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="User" data-to="Clear" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="549.3644166666666,596.7638333333334 549.3644166666666,664.133 632.8130000000001,664.133 632.8129999999999,750.5299999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Clear" data-to="Relogin" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="632.8129999999999,787.4299999999997 632.8129999999999,829.3329999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Relogin" data-to="Retry" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="failed" points="590.3768333333333,866.233 590.3768333333333,1135.9269999999997 512.7362499999999,1135.9269999999997 512.7362499999999,1216.2269999999996" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Relogin" data-to="Redirect" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="ok" points="675.2491666666665,866.233 675.2491666666665,902.233 752.88975,902.233 752.8897499999998,982.5329999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Redirect" data-to="Init" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="719.1740833333332,1151.1113333333333 719.1740833333332,1220.8269999999998 668.453,1220.8269999999998 668.453,1301.1269999999997" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Redirect" data-to="Emit" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="786.6054166666665,1151.111333333333 786.6054166666665,1220.8269999999998 837.3264999999999,1220.8269999999998 837.3264999999999,1301.1269999999997" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Valid" data-to="Touched" data-label="no">
  <rect x="103.2655" y="683.3269999999998" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="118.0305" y="698.4769999999997" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="Valid" data-to="Change" data-label="yes">
  <rect x="363.6165" y="213.418" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="381.3515" y="228.568" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="Change" data-to="Failed" data-label="failed">
  <rect x="223.73774999999998" y="836.5269999999998" width="42.598" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="245.03674999999998" y="851.6769999999998" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">failed</text>
</g>
<g class="edge-label" data-from="Change" data-to="User" data-label="ok">
  <rect x="502.99524999999994" y="366.618" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="517.7602499999999" y="381.768" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">ok</text>
</g>
<g class="edge-label" data-from="User" data-to="LoginPage" data-label="no">
  <rect x="388.17749999999995" y="989.7269999999996" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="402.94249999999994" y="1004.8769999999996" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="User" data-to="Clear" data-label="yes">
  <rect x="614.8130000000001" y="671.133" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="632.5480000000001" y="686.283" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="Relogin" data-to="Retry" data-label="failed">
  <rect x="491.2362499999999" y="1142.9269999999997" width="42.598" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="512.5352499999999" y="1158.0769999999998" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">failed</text>
</g>
<g class="edge-label" data-from="Relogin" data-to="Redirect" data-label="ok">
  <rect x="737.88975" y="909.233" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="752.65475" y="924.3829999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">ok</text>
</g>
<g class="edge-label" data-from="Redirect" data-to="Init" data-label="yes">
  <rect x="650.453" y="1227.8269999999998" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="668.188" y="1242.9769999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="Redirect" data-to="Emit" data-label="no">
  <rect x="822.3264999999999" y="1227.8269999999998" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="837.0914999999999" y="1242.9769999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="node" data-id="Submit" data-label="submit(passwordForm)" data-shape="rectangle">
  <rect x="161.535" y="8" width="176.81199999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="249.94099999999997" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">submit(passwordForm)</text>
</g>
<g class="node" data-id="Valid" data-label="valid?" data-shape="diamond">
  <polygon points="249.94099999999997,92.89999999999999 300.7,143.659 249.94099999999997,194.418 199.18199999999996,143.659" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="249.94099999999997" y="143.659" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">valid?</text>
</g>
<g class="node" data-id="Touched" data-label="mark touched, show messages" data-shape="rectangle">
  <rect x="8" y="750.5299999999999" width="220.53099999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="118.26549999999999" y="768.9799999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">mark touched, show messages</text>
</g>
<g class="node" data-id="Change" data-label="api.password.change(new, current)" data-shape="rectangle">
  <rect x="256.53099999999995" y="286.718" width="250.17099999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="381.6164999999999" y="305.168" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">api.password.change(new, current)</text>
</g>
<g class="node" data-id="Failed" data-label="errorMsg + audit Change_Password_Failed" data-shape="rectangle">
  <rect x="94.58775" y="909.8269999999998" width="301.29999999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="245.23774999999998" y="928.2769999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">errorMsg + audit Change_Password_Failed</text>
</g>
<g class="node" data-id="User" data-label="username resolved?" data-shape="diamond">
  <polygon points="517.9952499999999,439.918 612.1027499999999,534.0255 517.9952499999999,628.1329999999999 423.88775,534.0255" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="517.9952499999999" y="534.0255" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">username resolved?</text>
</g>
<g class="node" data-id="LoginPage" data-label="notify + navigate to /login" data-shape="rectangle">
  <rect x="312.178" y="1063.0269999999996" width="181.99899999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="403.1775" y="1081.4769999999996" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">notify + navigate to /login</text>
</g>
<g class="node" data-id="Clear" data-label="auth.logout(), drop the old token" data-shape="rectangle">
  <rect x="522.1769999999999" y="750.5299999999999" width="221.272" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="632.8129999999999" y="768.9799999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">auth.logout(), drop the old token</text>
</g>
<g class="node" data-id="Relogin" data-label="auth.login(username, newPassword)" data-shape="rectangle">
  <rect x="505.50449999999995" y="829.3329999999999" width="254.61699999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="632.8129999999999" y="847.7829999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">auth.login(username, newPassword)</text>
</g>
<g class="node" data-id="Retry" data-label="navigate to /login?username=..." data-shape="rectangle">
  <rect x="401.72974999999997" y="1216.2269999999996" width="222.01299999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="512.7362499999999" y="1234.6769999999997" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">navigate to /login?username=...</text>
</g>
<g class="node" data-id="Redirect" data-label="redirectAfterSuccess?" data-shape="diamond">
  <polygon points="752.8897499999998,982.5329999999999 854.0367499999998,1083.6799999999998 752.8897499999998,1184.8269999999998 651.7427499999999,1083.6799999999998" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="752.8897499999998" y="1083.6799999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">redirectAfterSuccess?</text>
</g>
<g class="node" data-id="Init" data-label="initialize, navigate to /" data-shape="rectangle">
  <rect x="586.7159999999999" y="1301.1269999999997" width="163.474" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="668.4529999999999" y="1319.5769999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">initialize, navigate to /</text>
</g>
<g class="node" data-id="Emit" data-label="emit success" data-shape="rectangle">
  <rect x="778.19" y="1301.1269999999997" width="118.273" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="837.3265" y="1319.5769999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">emit success</text>
</g>
</svg>`,chart:`flowchart TD\r
    Submit["submit(passwordForm)"] --> Valid{"valid?"}\r
    Valid -->|no| Touched["mark touched, show messages"]\r
    Valid -->|yes| Change["api.password.change(new, current)"]\r
    Change -->|failed| Failed["errorMsg + audit Change_Password_Failed"]\r
    Change -->|ok| User{"username resolved?"}\r
    User -->|no| LoginPage["notify + navigate to /login"]\r
    User -->|yes| Clear["auth.logout(), drop the old token"]\r
    Clear --> Relogin["auth.login(username, newPassword)"]\r
    Relogin -->|failed| Retry["navigate to /login?username=..."]\r
    Relogin -->|ok| Redirect{"redirectAfterSuccess?"}\r
    Redirect -->|yes| Init["initialize, navigate to /"]\r
    Redirect -->|no| Emit["emit success"]`}),`
`,(0,n.jsxs)(t.p,{children:[`The old token is cleared `,(0,n.jsx)(t.strong,{children:`after`}),` the change succeeds, never before — a failed change leaves the session\r
intact.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The server words its rejections in English whatever the UI language, so the alert does not show them raw.\r
The password-policy rejection is translated (`,(0,n.jsx)(t.code,{children:`login.passwordPolicyMismatch`}),`), and so is the server's default\r
policy description (`,(0,n.jsx)(t.code,{children:`login.passwordPolicyDefault`}),`); a policy description written by an administrator is\r
shown as is. Any other server message is shown after the translated `,(0,n.jsx)(t.code,{children:`login.passwordChangeFailed`}),`.\r
`,(0,n.jsx)(t.code,{children:`errorMsg()`}),` still holds the server's raw message.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`embedded-in-a-panel`,children:`Embedded in a panel`}),`
`,(0,n.jsx)(s,{id:`change-password-embedded`,title:`No navigation on success or cancel`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`profile-panel.component.html`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`change-password-form`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  [username]`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"username()"`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  [redirectAfterSuccess]`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"false"`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  [redirectAfterCancel]`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"false"`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  (cancel)`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"changingPassword.set(false)"`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  (success)`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"changingPassword.set(false)"`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`/>`})})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`in-a-dialog`,children:`In a dialog`}),`
`,(0,n.jsx)(s,{id:`change-password-dialog`,title:`ChangePassword.call()`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ChangePassword } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:"// `username` is optional: it defaults to the signed-in user."})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` outcome`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` ChangePassword.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`call`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ username: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"john"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`The form sits in the dialog body; Cancel and Confirm are the `,(0,n.jsx)(t.code,{children:`DialogFooter`}),`'s. To build your own dialog, render\r
`,(0,n.jsx)(t.code,{children:`<change-password-form #form [showActions]="false" />`}),` and bind Confirm to `,(0,n.jsx)(t.code,{children:`form.canSubmit()`}),` / `,(0,n.jsx)(t.code,{children:`form.changePassword()`}),`.`]}),`
`,(0,n.jsx)(t.h3,{id:`adding-your-own-content`,children:`Adding your own content`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<change-password-form>`}),` projects your content into slots:`]}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Slot`}),(0,n.jsx)(t.th,{children:`Content`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`[change-password-message]`})}),(0,n.jsx)(t.td,{children:`Above the alerts and the fields (a policy reminder, a notice).`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`default`}),(0,n.jsx)(t.td,{children:`Between the fields and the actions (password rules, a help link).`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`[change-password-actions]`})}),(0,n.jsxs)(t.td,{children:[`Replaces the Cancel / Confirm row. A projected `,(0,n.jsx)(t.code,{children:`<button type="submit">`}),` submits natively.`]})]})]})]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`[change-password-actions]`}),` falls back to the built-in row when nothing is projected into it.`]}),`
`,(0,n.jsx)(s,{id:`change-password-slots`,title:`A message, the rules and own actions`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`profile-panel.component.html`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`change-password-form`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` [username]`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"username()"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`p`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` change-password-message`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>Your password must be changed every 90 days.</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`p`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`ul`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`li`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>At least 12 characters</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`li`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`li`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>One digit and one symbol</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`li`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  </`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`ul`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` change-password-actions`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"submit"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>Change my password</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`change-password-form`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`To replace the whole change-password view of the auth page, see\r
`,(0,n.jsx)(t.a,{href:`/atomic-angular/auth/authentication-flows#customizing-the-views`,children:`Authentication flows`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`ChangePasswordFormComponent`}),` (`,(0,n.jsx)(t.code,{children:`<change-password-form>`}),`):`]}),`
`,(0,n.jsx)(d,{type:{passwords:{type:`WritableSignal<PasswordChange>`,default:`all empty`,description:`Form model: { currentPassword, newPassword, confirmPassword }.`},username:{type:`string | null`,default:`null`,description:`Account to sign back in with. Falls back to the authenticated principal's name.`},alert:{type:`string | undefined`,description:`Translation key shown as a banner — e.g. "login.passwordExpired".`},redirectAfterSuccess:{type:`boolean`,default:`true`,description:`Initializes the app and navigates to / after the change.`},redirectAfterCancel:{type:`boolean`,default:`true`,description:`Calls location.back() on cancel.`},showActions:{type:`boolean`,default:`true`,description:`Renders the Cancel / Confirm row. Set false when the container owns the buttons (a dialog footer).`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`ChangePasswordComponent`}),` (`,(0,n.jsx)(t.code,{children:`<change-password>`}),`) takes the same inputs except `,(0,n.jsx)(t.code,{children:`showActions`}),`. It always draws its card.`]}),`
`,(0,n.jsx)(d,{type:{success:{type:`void`,description:`Password changed and the user is signed back in.`},cancel:{type:`void`,description:`The user dismissed the form.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`The server rejects the change with a confusing error`,children:(0,n.jsxs)(t.p,{children:[`The client API's argument order is `,(0,n.jsx)(t.code,{children:`change(newPassword, currentPassword)`}),` — swapping them is the classic\r
mistake, and the server's rejection message does not make the actual cause obvious.`]})}),(0,n.jsx)(r,{title:`No mismatch message shows while typing, even though the two fields clearly differ`,children:(0,n.jsxs)(t.p,{children:[`Expected while either password field is still empty: `,(0,n.jsx)(t.code,{children:`required`}),` already covers that case, and showing both\r
messages at once helps nobody. The mismatch message appears once both fields have content.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(a,{title:`Forgot Password`,href:`/atomic-angular/auth/forgot-password`,children:(0,n.jsx)(t.p,{children:`The screen behind Sign In's "forgot password" link.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};