import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Sign In`,description:`Render the credentials form or drive the SSO/OAuth/SAML/bearer handshake automatically, with declarative Signal Forms validation and safe post-login navigation.`,icon:`LogIn`},i=`

Sign-in comes in two components over one implementation. \`SignInFormComponent\` (\`<sign-in-form>\`) is the\r
credentials form alone — a real \`<form>\` built on [Signal Forms](https://angular.dev/guide/forms/signals), with no\r
logo, no card and no handshake — and embeds anywhere (inline, in a dialog body). \`SignInComponent\` (\`<sign-in>\`) is the\r
entry point of the whole authentication sequence: in the external modes (\`sso\`, \`oauth\`, \`saml\`, \`bearer\`) it shows a\r
loader and starts the handshake itself; in \`credentials\` mode it renders the logo and a card around the form.

<Callout title="Route /login to AuthPageComponent, not SignInComponent">
  \`SignInComponent\` only ever renders the credentials form. Route \`/login\` (and \`/logout\`) to\r
  \`AuthPageComponent\` instead — it switches between sign-in, change-password, forgot-password and signed-out\r
  based on the route and the \`mode\` query param. See [Authentication flows](/atomic-angular/auth/authentication-flows).
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="sign-in-basic" title="The credentials form on its own route">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";\r
    import { SignInComponent } from "@sinequa/atomic-angular";\r
\r
    @Component({\r
      selector: "sample-component",\r
      imports: [SignInComponent],\r
      template: \`<sign-in (forgotPassword)="onForgotPassword()" />\`,\r
    })\r
    export class SampleComponent {\r
      onForgotPassword() {\r
        /* show your own reset screen */\r
      }\r
    }
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 643.3395833333333 1444.841&#x22; width=&#x22;643.3395833333333&#x22; height=&#x22;1444.841&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;Mount&#x22; data-to=&#x22;Auth&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;212.18791666666667,44.900000000000006 212.18791666666667,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Auth&#x22; data-to=&#x22;Return&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;178.84275,259.62583333333333 178.84275,674.241 22,674.241 22,1384.841 138.33441666666664,1384.841 138.33441666666664,1396.841&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Auth&#x22; data-to=&#x22;Mode&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;245.5330833333333,259.62583333333333 245.5330833333333,328.971 300.2559166666666,328.971 300.2559166666666,409.27099999999996&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Mode&#x22; data-to=&#x22;Handshake&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;262.09425,600.0793333333334 262.09425,674.241 183.7948333333333,674.241 183.7948333333333,754.5409999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Mode&#x22; data-to=&#x22;Form&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;338.4175833333333,600.0793333333334 338.4175833333333,791.4409999999999 414.1923333333333,791.4409999999999 414.1923333333333,871.7409999999999 416.717,871.7409999999999 416.717,883.7409999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Handshake&#x22; data-to=&#x22;Init&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;resolved true&#x22; points=&#x22;148.85433333333327,791.4409999999999 148.85433333333327,976.9409999999998 73.62041666666664,976.9409999999998 73.62041666666664,1215.0409999999997 185.50566666666663,1215.0409999999997 185.50566666666663,1239.0409999999997&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Handshake&#x22; data-to=&#x22;Form&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no provider&#x22; points=&#x22;218.7353333333333,791.4409999999999 218.7353333333333,803.4409999999999 350.12266666666665,803.4409999999999 350.12266666666665,883.7409999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Handshake&#x22; data-to=&#x22;ErrorPage&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;rejected&#x22; points=&#x22;183.7948333333333,791.4409999999999 183.79483333333332,978.7909999999998&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Form&#x22; data-to=&#x22;Submit&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;383.41983333333326,920.6409999999998 383.4198333333333,978.7909999999998&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Submit&#x22; data-to=&#x22;Touched&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;invalid&#x22; points=&#x22;357.9031666666666,1015.6909999999998 357.9031666666666,1061.8409999999997 262.6740833333333,1061.8409999999997 262.67408333333333,1142.1409999999996&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Submit&#x22; data-to=&#x22;Login&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;valid&#x22; points=&#x22;408.93649999999997,1015.6909999999998 408.93649999999997,1017.5409999999998 504.16558333333325,1017.5409999999998 504.16558333333325,1097.8409999999997&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Login&#x22; data-to=&#x22;Emit&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;401 password expired&#x22; points=&#x22;538.5742499999999,1134.7409999999998 538.5742499999999,1170.7409999999998 543.4305833333333,1170.7409999999998 543.4305833333333,1239.0409999999997&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Login&#x22; data-to=&#x22;Init&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;ok&#x22; points=&#x22;469.7569166666666,1134.7409999999998 469.7569166666666,1170.7409999999998 432.3636666666666,1170.7409999999998 432.3636666666666,1215.0409999999997 215.29699999999997,1215.0409999999997 215.29699999999997,1239.0409999999997&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Init&#x22; data-to=&#x22;Success&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;200.4013333333333,1275.9409999999998 200.4013333333333,1311.9409999999998&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Success&#x22; data-to=&#x22;Return&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;200.4013333333333,1348.841 200.4013333333333,1384.841 192.33175,1384.841 192.33175,1396.841&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Auth&#x22; data-to=&#x22;Return&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;4&#x22; y=&#x22;1145.4409999999998&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;21.735&#x22; y=&#x22;1160.591&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Auth&#x22; data-to=&#x22;Mode&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;285.2559166666666&#x22; y=&#x22;335.971&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;300.0209166666666&#x22; y=&#x22;351.121&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Mode&#x22; data-to=&#x22;Handshake&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;165.79483333333326&#x22; y=&#x22;681.241&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;183.52983333333327&#x22; y=&#x22;696.391&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Mode&#x22; data-to=&#x22;Form&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;399.1923333333333&#x22; y=&#x22;810.4409999999999&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;413.9573333333333&#x22; y=&#x22;825.5909999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Handshake&#x22; data-to=&#x22;Init&#x22; data-label=&#x22;resolved true&#x22;>
  <rect x=&#x22;32.62041666666665&#x22; y=&#x22;1177.7409999999998&#x22; width=&#x22;81.20800000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;73.22441666666666&#x22; y=&#x22;1192.8909999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>resolved true</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Handshake&#x22; data-to=&#x22;Form&#x22; data-label=&#x22;no provider&#x22;>
  <rect x=&#x22;313.62266666666665&#x22; y=&#x22;810.4409999999999&#x22; width=&#x22;72.89200000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;350.0686666666667&#x22; y=&#x22;825.5909999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no provider</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Handshake&#x22; data-to=&#x22;ErrorPage&#x22; data-label=&#x22;rejected&#x22;>
  <rect x=&#x22;155.2948333333333&#x22; y=&#x22;915.6409999999998&#x22; width=&#x22;56.854000000000006&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;183.72183333333328&#x22; y=&#x22;930.7909999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>rejected</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Submit&#x22; data-to=&#x22;Touched&#x22; data-label=&#x22;invalid&#x22;>
  <rect x=&#x22;238.17408333333327&#x22; y=&#x22;1068.8409999999997&#x22; width=&#x22;48.538000000000004&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;262.4430833333333&#x22; y=&#x22;1083.9909999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>invalid</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Submit&#x22; data-to=&#x22;Login&#x22; data-label=&#x22;valid&#x22;>
  <rect x=&#x22;483.66558333333325&#x22; y=&#x22;1024.5409999999997&#x22; width=&#x22;40.221999999999994&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;503.77658333333324&#x22; y=&#x22;1039.6909999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>valid</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Login&#x22; data-to=&#x22;Emit&#x22; data-label=&#x22;401 password expired&#x22;>
  <rect x=&#x22;483.4305833333333&#x22; y=&#x22;1177.7409999999998&#x22; width=&#x22;119.81800000000004&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;543.3395833333333&#x22; y=&#x22;1192.8909999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>401 password expired</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Login&#x22; data-to=&#x22;Init&#x22; data-label=&#x22;ok&#x22;>
  <rect x=&#x22;417.3636666666666&#x22; y=&#x22;1177.7409999999998&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;432.12866666666656&#x22; y=&#x22;1192.8909999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>ok</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Mount&#x22; data-label=&#x22;ngOnInit&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;167.50091666666665&#x22; y=&#x22;8&#x22; width=&#x22;89.37400000000001&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;212.18791666666667&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>ngOnInit</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Auth&#x22; data-label=&#x22;already authenticated?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;212.18791666666667,92.9 312.22341666666665,192.9355 212.18791666666667,292.971 112.15241666666668,192.9355&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;212.18791666666667&#x22; y=&#x22;192.9355&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>already authenticated?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Return&#x22; data-label=&#x22;navigate to returnUrl&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;84.33708333333331&#x22; y=&#x22;1396.841&#x22; width=&#x22;161.99200000000002&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;165.33308333333332&#x22; y=&#x22;1415.291&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>navigate to returnUrl</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Mode&#x22; data-label=&#x22;externalAuth and autoStart?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;300.2559166666666,409.27099999999996 414.74091666666664,523.756 300.2559166666666,638.241 185.77091666666664,523.756&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;300.2559166666666&#x22; y=&#x22;523.756&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>externalAuth and autoStart?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Handshake&#x22; data-label=&#x22;client.auth.login()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;113.91383333333329&#x22; y=&#x22;754.5409999999999&#x22; width=&#x22;139.762&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;183.7948333333333&#x22; y=&#x22;772.991&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>client.auth.login()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Form&#x22; data-label=&#x22;render the credentials form&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;283.5283333333333&#x22; y=&#x22;883.7409999999999&#x22; width=&#x22;199.783&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;383.4198333333333&#x22; y=&#x22;902.1909999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>render the credentials form</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Init&#x22; data-label=&#x22;initialize&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;155.71433333333331&#x22; y=&#x22;1239.0409999999997&#x22; width=&#x22;89.374&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;200.4013333333333&#x22; y=&#x22;1257.4909999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>initialize</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;ErrorPage&#x22; data-label=&#x22;navigate to /error&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;112.0613333333333&#x22; y=&#x22;978.7909999999998&#x22; width=&#x22;143.467&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;183.79483333333332&#x22; y=&#x22;997.2409999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>navigate to /error</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Submit&#x22; data-label=&#x22;submit(signInForm)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;306.8698333333333&#x22; y=&#x22;978.7909999999998&#x22; width=&#x22;153.10000000000002&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;383.4198333333333&#x22; y=&#x22;997.2409999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>submit(signInForm)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Touched&#x22; data-label=&#x22;mark touched, show messages&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;152.4085833333333&#x22; y=&#x22;1142.1409999999996&#x22; width=&#x22;220.53099999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;262.6740833333333&#x22; y=&#x22;1160.5909999999997&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>mark touched, show messages</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Login&#x22; data-label=&#x22;client.auth.login(credentials)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;400.9395833333333&#x22; y=&#x22;1097.8409999999997&#x22; width=&#x22;206.45199999999994&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;504.1655833333333&#x22; y=&#x22;1116.2909999999997&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>client.auth.login(credentials)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Emit&#x22; data-label=&#x22;emit changePassword&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;457.61808333333323&#x22; y=&#x22;1239.0409999999997&#x22; width=&#x22;171.62499999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;543.4305833333332&#x22; y=&#x22;1257.4909999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>emit changePassword</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Success&#x22; data-label=&#x22;emit success&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;141.2648333333333&#x22; y=&#x22;1311.9409999999998&#x22; width=&#x22;118.273&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;200.4013333333333&#x22; y=&#x22;1330.3909999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>emit success</text>
</g>
</svg>"
  chart="flowchart TD\r
    Mount[&#x22;ngOnInit&#x22;] --> Auth{&#x22;already authenticated?&#x22;}\r
    Auth -->|yes| Return[&#x22;navigate to returnUrl&#x22;]\r
    Auth -->|no| Mode{&#x22;externalAuth and autoStart?&#x22;}\r
    Mode -->|yes| Handshake[&#x22;client.auth.login()&#x22;]\r
    Mode -->|no| Form[&#x22;render the credentials form&#x22;]\r
    Handshake -->|resolved true| Init[&#x22;initialize&#x22;]\r
    Handshake -->|no provider| Form\r
    Handshake -->|rejected| ErrorPage[&#x22;navigate to /error&#x22;]\r
    Form --> Submit[&#x22;submit(signInForm)&#x22;]\r
    Submit -->|invalid| Touched[&#x22;mark touched, show messages&#x22;]\r
    Submit -->|valid| Login[&#x22;client.auth.login(credentials)&#x22;]\r
    Login -->|401 password expired| Emit[&#x22;emit changePassword&#x22;]\r
    Login -->|ok| Init\r
    Init --> Success[&#x22;emit success&#x22;]\r
    Success --> Return"
/>

\`initialize()\` runs with \`syncUrl: false\` — deliberately: this component navigates to the \`returnUrl\` itself,\r
and letting the query-params store sync to the URL first would navigate to the bare route, dropping the\r
\`returnUrl\`'s search parameters (and running the search twice, once on empty text).

The \`authenticated\` DOM event only drives navigation for the **external** handshake — a credentials login owns\r
its own sequence, and navigating from that event too would race the application initialization.

## Recipes [#recipes]

### Embedded in a dialog or a wizard step [#embedded-in-a-dialog-or-a-wizard-step]

Opt out of the behaviours that assume the component owns the whole page. \`autoStart\` matters most: without it,\r
mounting the form in an external auth mode would redirect the entire page to the identity provider.

<CodeSample id="sign-in-embedded" title="A sign-in step with no full-page side effects">
  <Lang value="angular">
    \`\`\`ts title="sign-in-step.component.ts"
    import { Component, signal } from "@angular/core";\r
    import { SignInComponent } from "@sinequa/atomic-angular";\r
\r
    @Component({\r
      selector: "sign-in-step",\r
      imports: [SignInComponent],\r
      template: \`\r
        <sign-in\r
          [fullscreen]="false"\r
          [autoStart]="false"\r
          [redirectAfterSuccess]="false"\r
          class="w-full max-w-sm"\r
          (success)="step.set('done')"\r
        />\r
      \`,\r
    })\r
    export class SignInStepComponent {\r
      readonly step = signal("credentials");\r
    }
    \`\`\`
  </Lang>
</CodeSample>

### In a dialog [#in-a-dialog]

<CodeSample id="sign-in-dialog" title="SignIn.call()">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { SignIn } from "@sinequa/atomic-angular";\r
\r
    const outcome = await SignIn.call(); // "dialog-confirm" once signed in, "dialog-cancel" when dismissed
    \`\`\`
  </Lang>
</CodeSample>

The dialog is a wizard: one dialog whose content switches in place. The credentials form is the first step;\r
"Forgot password" shows the reset form (then goes back to sign-in), and an expired password reported by the server shows\r
the change-password form, which signs the user in with the new password. The \`DialogFooter\` holds the buttons of the\r
current step. It resolves with \`"dialog-confirm"\` once signed in and \`"dialog-cancel"\` when dismissed. Only the\r
credentials form is shown: no external handshake starts from the dialog.

### Adding your own content [#adding-your-own-content]

\`<sign-in-form>\` projects your content into slots, so most customizations need no subclass:

| Slot                    | Content                                                                            |
| ----------------------- | ---------------------------------------------------------------------------------- |
| \`[sign-in-message]\`     | Above the fields (a welcome text, a notice).                                       |
| default                 | Between the "forgot password" link and the actions.                                |
| \`[sign-in-forgot-link]\` | Replaces the "forgot password" link. \`[showForgotPassword]="false"\` drops it.      |
| \`[sign-in-actions]\`     | Replaces the submit button. A projected \`<button type="submit">\` submits natively. |

The two replacing slots fall back to the built-in content when nothing is projected into them.

<CodeSample id="sign-in-slots" title="A message, extra content and no forgot-password link">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";\r
    import { SignInFormComponent } from "@sinequa/atomic-angular";\r
\r
    @Component({\r
      selector: "sample-component",\r
      imports: [SignInFormComponent],\r
      template: \`\r
        <sign-in-form [showForgotPassword]="false">\r
          <p sign-in-message>Sign in with your Acme account.</p>\r
          <p>By signing in you accept the <a href="/terms">terms</a>.</p>\r
        </sign-in-form>\r
      \`,\r
    })\r
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

To replace the whole sign-in view of the auth page, see\r
[Authentication flows](/atomic-angular/auth/authentication-flows#customizing-the-views).

### Extending the form [#extending-the-form]

Subclass \`SignInFormComponent\` to replace the template while keeping the whole login sequence. Bind your controls to\r
\`signInForm\` — the validation schema comes along with it, so \`[formRoot]\` alone drives submit interception,\r
\`preventDefault()\` and validity gating.

<CodeSample id="sign-in-extend" title="A custom template, the same authentication sequence">
  <Lang value="angular">
    \`\`\`ts title="custom-sign-in.component.ts"
    import { Component } from "@angular/core";\r
    import { FormField, FormRoot } from "@angular/forms/signals";\r
    import { SignInFormComponent } from "@sinequa/atomic-angular";\r
\r
    @Component({\r
      selector: "custom-sign-in",\r
      imports: [FormRoot, FormField],\r
      template: \`\r
        <form [formRoot]="signInForm" class="flex flex-col gap-4">\r
          <input [formField]="signInForm.username" autocomplete="username" placeholder="Username" />\r
          <input type="password" [formField]="signInForm.password" autocomplete="current-password" placeholder="Password" />\r
          <button type="submit" [disabled]="!canSubmit()">Sign In</button>\r
        </form>\r
      \`,\r
    })\r
    export class CustomSignInComponent extends SignInFormComponent {}
    \`\`\`
  </Lang>
</CodeSample>

## Options [#options]

\`SignInFormComponent\` (\`<sign-in-form>\`):

<TypeTable
  type="{\r
  credentials: { type: &#x22;model<Credentials>&#x22;, default: '{ username: &#x22;&#x22;, password: &#x22;&#x22; }', description: &#x22;Two-way bindable form model.&#x22; },\r
  redirectAfterSuccess: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Navigates to the returnUrl once authenticated. Set false to let the host decide.&#x22; },\r
  showActions: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Renders the submit button. Set false when the container owns it and drive the form through handleLoginWithCredentials() / canSubmit().&#x22; },\r
  showForgotPassword: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Renders the forgot-password link (built-in or projected). Set false to drop it.&#x22; },\r
}"
/>

\`SignInComponent\` (\`<sign-in>\`) takes \`redirectAfterSuccess\` too (forwarded to the form), plus:

<TypeTable
  type="{\r
  class: { type: &#x22;string&#x22;, description: &#x22;Extra classes merged into the host.&#x22; },\r
  fullscreen: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Full-height centred layout. Set false when embedding.&#x22; },\r
  autoStart: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Starts the SSO/OAuth/SAML/bearer handshake on init. Set false when embedding.&#x22; },\r
}"
/>

<TypeTable
  type="{\r
  success: { type: &#x22;void&#x22;, description: &#x22;Authenticated and the application is initialized — emitted before any navigation.&#x22; },\r
  forgotPassword: { type: &#x22;void&#x22;, description: &#x22;The user asked for a password reset.&#x22; },\r
  changePassword: { type: &#x22;string&#x22;, description: &#x22;Username — the server rejected the login with an expired password.&#x22; },\r
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Nesting <sign-in> inside another <form> throws or submits the wrong thing">
    The components render their own \`<form>\` — nested forms are invalid HTML, and browsers resolve them\r
    unpredictably. In a wizard, keep the navigation buttons outside the step, or let each step own its own\r
    submission instead of wrapping it.
  </Accordion>

  <Accordion title="An external-mode dialog immediately redirects the whole page to the identity provider">
    \`autoStart\` defaults to \`true\` — in \`sso\`/\`oauth\`/\`saml\`/\`bearer\` mode the component starts the handshake as\r
    soon as it mounts, which for a full-page redirect means navigating away from the dialog entirely. Set\r
    \`[autoStart]="false"\` whenever the component is embedded rather than owning the route.
  </Accordion>

  <Accordion title="Validation messages don't update after a language change">
    They will — messages are translated from the error \`kind\` (\`login.errors.required\`), not baked in at\r
    validation time, so a later language change is reflected automatically. If they appear frozen, check that the\r
    translation scope providing \`login.errors.*\` is actually loaded for the new language.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Authentication flows" href="/atomic-angular/auth/authentication-flows">
    How every piece — guard, interceptor, sign-in, logout — fits together end to end.
  </Card>

  <Card title="AuthGuard" href="/atomic-angular/auth/auth-guard">
    Protects routes, and redirects to change-password when the session's password has expired.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"Sign-in comes in two components over one implementation. `SignInFormComponent` (`<sign-in-form>`) is the\r\ncredentials form alone — a real `<form>` built on Signal Forms, with no\r\nlogo, no card and no handshake — and embeds anywhere (inline, in a dialog body). `SignInComponent` (`<sign-in>`) is the\r\nentry point of the whole authentication sequence: in the external modes (`sso`, `oauth`, `saml`, `bearer`) it shows a\r\nloader and starts the handshake itself; in `credentials` mode it renders the logo and a card around the form."},{heading:void 0,content:"`SignInComponent` only ever renders the credentials form. Route `/login` (and `/logout`) to\r\n`AuthPageComponent` instead — it switches between sign-in, change-password, forgot-password and signed-out\r\nbased on the route and the `mode` query param. See Authentication flows."},{heading:`how-it-works`,content:"`initialize()` runs with `syncUrl: false` — deliberately: this component navigates to the `returnUrl` itself,\r\nand letting the query-params store sync to the URL first would navigate to the bare route, dropping the\r\n`returnUrl`'s search parameters (and running the search twice, once on empty text)."},{heading:`how-it-works`,content:"The `authenticated` DOM event only drives navigation for the **external** handshake — a credentials login owns\r\nits own sequence, and navigating from that event too would race the application initialization."},{heading:`embedded-in-a-dialog-or-a-wizard-step`,content:"Opt out of the behaviours that assume the component owns the whole page. `autoStart` matters most: without it,\r\nmounting the form in an external auth mode would redirect the entire page to the identity provider."},{heading:`in-a-dialog`,content:'The dialog is a wizard: one dialog whose content switches in place. The credentials form is the first step;\r\n"Forgot password" shows the reset form (then goes back to sign-in), and an expired password reported by the server shows\r\nthe change-password form, which signs the user in with the new password. The `DialogFooter` holds the buttons of the\r\ncurrent step. It resolves with `"dialog-confirm"` once signed in and `"dialog-cancel"` when dismissed. Only the\r\ncredentials form is shown: no external handshake starts from the dialog.'},{heading:`adding-your-own-content`,content:"`<sign-in-form>` projects your content into slots, so most customizations need no subclass:"},{heading:`adding-your-own-content`,content:`Slot`},{heading:`adding-your-own-content`,content:`Content`},{heading:`adding-your-own-content`,content:"`[sign-in-message]`"},{heading:`adding-your-own-content`,content:`Above the fields (a welcome text, a notice).`},{heading:`adding-your-own-content`,content:`default`},{heading:`adding-your-own-content`,content:`Between the "forgot password" link and the actions.`},{heading:`adding-your-own-content`,content:"`[sign-in-forgot-link]`"},{heading:`adding-your-own-content`,content:'Replaces the "forgot password" link. `[showForgotPassword]="false"` drops it.'},{heading:`adding-your-own-content`,content:"`[sign-in-actions]`"},{heading:`adding-your-own-content`,content:'Replaces the submit button. A projected `<button type="submit">` submits natively.'},{heading:`adding-your-own-content`,content:`The two replacing slots fall back to the built-in content when nothing is projected into them.`},{heading:`adding-your-own-content`,content:`To replace the whole sign-in view of the auth page, see\r
Authentication flows.`},{heading:`extending-the-form`,content:"Subclass `SignInFormComponent` to replace the template while keeping the whole login sequence. Bind your controls to\r\n`signInForm` — the validation schema comes along with it, so `[formRoot]` alone drives submit interception,\r\n`preventDefault()` and validity gating."},{heading:`options`,content:"`SignInFormComponent` (`<sign-in-form>`):"},{heading:`options`,content:`<TypeTable
  type="{\r
  credentials: { type: &#x22;model<Credentials>&#x22;, default: '{ username: &#x22;&#x22;, password: &#x22;&#x22; }', description: &#x22;Two-way bindable form model.&#x22; },\r
  redirectAfterSuccess: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Navigates to the returnUrl once authenticated. Set false to let the host decide.&#x22; },\r
  showActions: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Renders the submit button. Set false when the container owns it and drive the form through handleLoginWithCredentials() / canSubmit().&#x22; },\r
  showForgotPassword: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Renders the forgot-password link (built-in or projected). Set false to drop it.&#x22; },\r
}"
/>`},{heading:`options`,content:"`SignInComponent` (`<sign-in>`) takes `redirectAfterSuccess` too (forwarded to the form), plus:"},{heading:`options`,content:`<TypeTable
  type="{\r
  class: { type: &#x22;string&#x22;, description: &#x22;Extra classes merged into the host.&#x22; },\r
  fullscreen: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Full-height centred layout. Set false when embedding.&#x22; },\r
  autoStart: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Starts the SSO/OAuth/SAML/bearer handshake on init. Set false when embedding.&#x22; },\r
}"
/>`},{heading:`options`,content:`<TypeTable
  type="{\r
  success: { type: &#x22;void&#x22;, description: &#x22;Authenticated and the application is initialized — emitted before any navigation.&#x22; },\r
  forgotPassword: { type: &#x22;void&#x22;, description: &#x22;The user asked for a password reset.&#x22; },\r
  changePassword: { type: &#x22;string&#x22;, description: &#x22;Username — the server rejected the login with an expired password.&#x22; },\r
}"
/>`},{heading:`pitfalls`,content:`The components render their own \`<form>\` — nested forms are invalid HTML, and browsers resolve them\r
unpredictably. In a wizard, keep the navigation buttons outside the step, or let each step own its own\r
submission instead of wrapping it.`},{heading:`pitfalls`,content:'`autoStart` defaults to `true` — in `sso`/`oauth`/`saml`/`bearer` mode the component starts the handshake as\r\nsoon as it mounts, which for a full-page redirect means navigating away from the dialog entirely. Set\r\n`[autoStart]="false"` whenever the component is embedded rather than owning the route.'},{heading:`pitfalls`,content:"They will — messages are translated from the error `kind` (`login.errors.required`), not baked in at\r\nvalidation time, so a later language change is reflected automatically. If they appear frozen, check that the\r\ntranslation scope providing `login.errors.*` is actually loaded for the new language."},{heading:`whats-next`,content:`How every piece — guard, interceptor, sign-in, logout — fits together end to end.`},{heading:`whats-next`,content:`Protects routes, and redirects to change-password when the session's password has expired.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`embedded-in-a-dialog-or-a-wizard-step`,content:`Embedded in a dialog or a wizard step`},{id:`in-a-dialog`,content:`In a dialog`},{id:`adding-your-own-content`,content:`Adding your own content`},{id:`extending-the-form`,content:`Extending the form`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#embedded-in-a-dialog-or-a-wizard-step`,title:(0,n.jsx)(n.Fragment,{children:`Embedded in a dialog or a wizard step`})},{depth:3,url:`#in-a-dialog`,title:(0,n.jsx)(n.Fragment,{children:`In a dialog`})},{depth:3,url:`#adding-your-own-content`,title:(0,n.jsx)(n.Fragment,{children:`Adding your own content`})},{depth:3,url:`#extending-the-form`,title:(0,n.jsx)(n.Fragment,{children:`Extending the form`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,TypeTable:f}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`Sign-in comes in two components over one implementation. `,(0,n.jsx)(t.code,{children:`SignInFormComponent`}),` (`,(0,n.jsx)(t.code,{children:`<sign-in-form>`}),`) is the\r
credentials form alone — a real `,(0,n.jsx)(t.code,{children:`<form>`}),` built on `,(0,n.jsx)(t.a,{href:`https://angular.dev/guide/forms/signals`,children:`Signal Forms`}),`, with no\r
logo, no card and no handshake — and embeds anywhere (inline, in a dialog body). `,(0,n.jsx)(t.code,{children:`SignInComponent`}),` (`,(0,n.jsx)(t.code,{children:`<sign-in>`}),`) is the\r
entry point of the whole authentication sequence: in the external modes (`,(0,n.jsx)(t.code,{children:`sso`}),`, `,(0,n.jsx)(t.code,{children:`oauth`}),`, `,(0,n.jsx)(t.code,{children:`saml`}),`, `,(0,n.jsx)(t.code,{children:`bearer`}),`) it shows a\r
loader and starts the handshake itself; in `,(0,n.jsx)(t.code,{children:`credentials`}),` mode it renders the logo and a card around the form.`]}),`
`,(0,n.jsx)(a,{title:`Route /login to AuthPageComponent, not SignInComponent`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`SignInComponent`}),` only ever renders the credentials form. Route `,(0,n.jsx)(t.code,{children:`/login`}),` (and `,(0,n.jsx)(t.code,{children:`/logout`}),`) to\r
`,(0,n.jsx)(t.code,{children:`AuthPageComponent`}),` instead — it switches between sign-in, change-password, forgot-password and signed-out\r
based on the route and the `,(0,n.jsx)(t.code,{children:`mode`}),` query param. See `,(0,n.jsx)(t.a,{href:`/atomic-angular/auth/authentication-flows`,children:`Authentication flows`}),`.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`sign-in-basic`,title:`The credentials form on its own route`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SignInComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [SignInComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<sign-in (forgotPassword)="onForgotPassword()" />`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  onForgotPassword`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    /* show your own reset screen */`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 643.3395833333333 1444.841" width="643.3395833333333" height="1444.841" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="Mount" data-to="Auth" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="212.18791666666667,44.900000000000006 212.18791666666667,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Auth" data-to="Return" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="178.84275,259.62583333333333 178.84275,674.241 22,674.241 22,1384.841 138.33441666666664,1384.841 138.33441666666664,1396.841" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Auth" data-to="Mode" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="245.5330833333333,259.62583333333333 245.5330833333333,328.971 300.2559166666666,328.971 300.2559166666666,409.27099999999996" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Mode" data-to="Handshake" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="262.09425,600.0793333333334 262.09425,674.241 183.7948333333333,674.241 183.7948333333333,754.5409999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Mode" data-to="Form" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="338.4175833333333,600.0793333333334 338.4175833333333,791.4409999999999 414.1923333333333,791.4409999999999 414.1923333333333,871.7409999999999 416.717,871.7409999999999 416.717,883.7409999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Handshake" data-to="Init" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="resolved true" points="148.85433333333327,791.4409999999999 148.85433333333327,976.9409999999998 73.62041666666664,976.9409999999998 73.62041666666664,1215.0409999999997 185.50566666666663,1215.0409999999997 185.50566666666663,1239.0409999999997" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Handshake" data-to="Form" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no provider" points="218.7353333333333,791.4409999999999 218.7353333333333,803.4409999999999 350.12266666666665,803.4409999999999 350.12266666666665,883.7409999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Handshake" data-to="ErrorPage" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="rejected" points="183.7948333333333,791.4409999999999 183.79483333333332,978.7909999999998" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Form" data-to="Submit" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="383.41983333333326,920.6409999999998 383.4198333333333,978.7909999999998" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Submit" data-to="Touched" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="invalid" points="357.9031666666666,1015.6909999999998 357.9031666666666,1061.8409999999997 262.6740833333333,1061.8409999999997 262.67408333333333,1142.1409999999996" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Submit" data-to="Login" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="valid" points="408.93649999999997,1015.6909999999998 408.93649999999997,1017.5409999999998 504.16558333333325,1017.5409999999998 504.16558333333325,1097.8409999999997" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Login" data-to="Emit" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="401 password expired" points="538.5742499999999,1134.7409999999998 538.5742499999999,1170.7409999999998 543.4305833333333,1170.7409999999998 543.4305833333333,1239.0409999999997" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Login" data-to="Init" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="ok" points="469.7569166666666,1134.7409999999998 469.7569166666666,1170.7409999999998 432.3636666666666,1170.7409999999998 432.3636666666666,1215.0409999999997 215.29699999999997,1215.0409999999997 215.29699999999997,1239.0409999999997" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Init" data-to="Success" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="200.4013333333333,1275.9409999999998 200.4013333333333,1311.9409999999998" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Success" data-to="Return" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="200.4013333333333,1348.841 200.4013333333333,1384.841 192.33175,1384.841 192.33175,1396.841" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Auth" data-to="Return" data-label="yes">
  <rect x="4" y="1145.4409999999998" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="21.735" y="1160.591" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="Auth" data-to="Mode" data-label="no">
  <rect x="285.2559166666666" y="335.971" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="300.0209166666666" y="351.121" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="Mode" data-to="Handshake" data-label="yes">
  <rect x="165.79483333333326" y="681.241" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="183.52983333333327" y="696.391" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="Mode" data-to="Form" data-label="no">
  <rect x="399.1923333333333" y="810.4409999999999" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="413.9573333333333" y="825.5909999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="Handshake" data-to="Init" data-label="resolved true">
  <rect x="32.62041666666665" y="1177.7409999999998" width="81.20800000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="73.22441666666666" y="1192.8909999999998" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">resolved true</text>
</g>
<g class="edge-label" data-from="Handshake" data-to="Form" data-label="no provider">
  <rect x="313.62266666666665" y="810.4409999999999" width="72.89200000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="350.0686666666667" y="825.5909999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no provider</text>
</g>
<g class="edge-label" data-from="Handshake" data-to="ErrorPage" data-label="rejected">
  <rect x="155.2948333333333" y="915.6409999999998" width="56.854000000000006" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="183.72183333333328" y="930.7909999999998" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">rejected</text>
</g>
<g class="edge-label" data-from="Submit" data-to="Touched" data-label="invalid">
  <rect x="238.17408333333327" y="1068.8409999999997" width="48.538000000000004" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="262.4430833333333" y="1083.9909999999998" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">invalid</text>
</g>
<g class="edge-label" data-from="Submit" data-to="Login" data-label="valid">
  <rect x="483.66558333333325" y="1024.5409999999997" width="40.221999999999994" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="503.77658333333324" y="1039.6909999999998" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">valid</text>
</g>
<g class="edge-label" data-from="Login" data-to="Emit" data-label="401 password expired">
  <rect x="483.4305833333333" y="1177.7409999999998" width="119.81800000000004" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="543.3395833333333" y="1192.8909999999998" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">401 password expired</text>
</g>
<g class="edge-label" data-from="Login" data-to="Init" data-label="ok">
  <rect x="417.3636666666666" y="1177.7409999999998" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="432.12866666666656" y="1192.8909999999998" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">ok</text>
</g>
<g class="node" data-id="Mount" data-label="ngOnInit" data-shape="rectangle">
  <rect x="167.50091666666665" y="8" width="89.37400000000001" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="212.18791666666667" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">ngOnInit</text>
</g>
<g class="node" data-id="Auth" data-label="already authenticated?" data-shape="diamond">
  <polygon points="212.18791666666667,92.9 312.22341666666665,192.9355 212.18791666666667,292.971 112.15241666666668,192.9355" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="212.18791666666667" y="192.9355" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">already authenticated?</text>
</g>
<g class="node" data-id="Return" data-label="navigate to returnUrl" data-shape="rectangle">
  <rect x="84.33708333333331" y="1396.841" width="161.99200000000002" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="165.33308333333332" y="1415.291" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">navigate to returnUrl</text>
</g>
<g class="node" data-id="Mode" data-label="externalAuth and autoStart?" data-shape="diamond">
  <polygon points="300.2559166666666,409.27099999999996 414.74091666666664,523.756 300.2559166666666,638.241 185.77091666666664,523.756" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="300.2559166666666" y="523.756" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">externalAuth and autoStart?</text>
</g>
<g class="node" data-id="Handshake" data-label="client.auth.login()" data-shape="rectangle">
  <rect x="113.91383333333329" y="754.5409999999999" width="139.762" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="183.7948333333333" y="772.991" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">client.auth.login()</text>
</g>
<g class="node" data-id="Form" data-label="render the credentials form" data-shape="rectangle">
  <rect x="283.5283333333333" y="883.7409999999999" width="199.783" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="383.4198333333333" y="902.1909999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">render the credentials form</text>
</g>
<g class="node" data-id="Init" data-label="initialize" data-shape="rectangle">
  <rect x="155.71433333333331" y="1239.0409999999997" width="89.374" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="200.4013333333333" y="1257.4909999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">initialize</text>
</g>
<g class="node" data-id="ErrorPage" data-label="navigate to /error" data-shape="rectangle">
  <rect x="112.0613333333333" y="978.7909999999998" width="143.467" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="183.79483333333332" y="997.2409999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">navigate to /error</text>
</g>
<g class="node" data-id="Submit" data-label="submit(signInForm)" data-shape="rectangle">
  <rect x="306.8698333333333" y="978.7909999999998" width="153.10000000000002" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="383.4198333333333" y="997.2409999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">submit(signInForm)</text>
</g>
<g class="node" data-id="Touched" data-label="mark touched, show messages" data-shape="rectangle">
  <rect x="152.4085833333333" y="1142.1409999999996" width="220.53099999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="262.6740833333333" y="1160.5909999999997" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">mark touched, show messages</text>
</g>
<g class="node" data-id="Login" data-label="client.auth.login(credentials)" data-shape="rectangle">
  <rect x="400.9395833333333" y="1097.8409999999997" width="206.45199999999994" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="504.1655833333333" y="1116.2909999999997" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">client.auth.login(credentials)</text>
</g>
<g class="node" data-id="Emit" data-label="emit changePassword" data-shape="rectangle">
  <rect x="457.61808333333323" y="1239.0409999999997" width="171.62499999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="543.4305833333332" y="1257.4909999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">emit changePassword</text>
</g>
<g class="node" data-id="Success" data-label="emit success" data-shape="rectangle">
  <rect x="141.2648333333333" y="1311.9409999999998" width="118.273" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="200.4013333333333" y="1330.3909999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">emit success</text>
</g>
</svg>`,chart:`flowchart TD\r
    Mount["ngOnInit"] --> Auth{"already authenticated?"}\r
    Auth -->|yes| Return["navigate to returnUrl"]\r
    Auth -->|no| Mode{"externalAuth and autoStart?"}\r
    Mode -->|yes| Handshake["client.auth.login()"]\r
    Mode -->|no| Form["render the credentials form"]\r
    Handshake -->|resolved true| Init["initialize"]\r
    Handshake -->|no provider| Form\r
    Handshake -->|rejected| ErrorPage["navigate to /error"]\r
    Form --> Submit["submit(signInForm)"]\r
    Submit -->|invalid| Touched["mark touched, show messages"]\r
    Submit -->|valid| Login["client.auth.login(credentials)"]\r
    Login -->|401 password expired| Emit["emit changePassword"]\r
    Login -->|ok| Init\r
    Init --> Success["emit success"]\r
    Success --> Return`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`initialize()`}),` runs with `,(0,n.jsx)(t.code,{children:`syncUrl: false`}),` — deliberately: this component navigates to the `,(0,n.jsx)(t.code,{children:`returnUrl`}),` itself,\r
and letting the query-params store sync to the URL first would navigate to the bare route, dropping the\r
`,(0,n.jsx)(t.code,{children:`returnUrl`}),`'s search parameters (and running the search twice, once on empty text).`]}),`
`,(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.code,{children:`authenticated`}),` DOM event only drives navigation for the `,(0,n.jsx)(t.strong,{children:`external`}),` handshake — a credentials login owns\r
its own sequence, and navigating from that event too would race the application initialization.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`embedded-in-a-dialog-or-a-wizard-step`,children:`Embedded in a dialog or a wizard step`}),`
`,(0,n.jsxs)(t.p,{children:[`Opt out of the behaviours that assume the component owns the whole page. `,(0,n.jsx)(t.code,{children:`autoStart`}),` matters most: without it,\r
mounting the form in an external auth mode would redirect the entire page to the identity provider.`]}),`
`,(0,n.jsx)(c,{id:`sign-in-embedded`,title:`A sign-in step with no full-page side effects`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sign-in-step.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SignInComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sign-in-step"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [SignInComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <sign-in`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [fullscreen]="false"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [autoStart]="false"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      [redirectAfterSuccess]="false"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      class="w-full max-w-sm"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      (success)="step.set('done')"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    />`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SignInStepComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` step`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"credentials"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`in-a-dialog`,children:`In a dialog`}),`
`,(0,n.jsx)(c,{id:`sign-in-dialog`,title:`SignIn.call()`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SignIn } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` outcome`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` SignIn.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`call`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(); `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// "dialog-confirm" once signed in, "dialog-cancel" when dismissed`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`The dialog is a wizard: one dialog whose content switches in place. The credentials form is the first step;\r
"Forgot password" shows the reset form (then goes back to sign-in), and an expired password reported by the server shows\r
the change-password form, which signs the user in with the new password. The `,(0,n.jsx)(t.code,{children:`DialogFooter`}),` holds the buttons of the\r
current step. It resolves with `,(0,n.jsx)(t.code,{children:`"dialog-confirm"`}),` once signed in and `,(0,n.jsx)(t.code,{children:`"dialog-cancel"`}),` when dismissed. Only the\r
credentials form is shown: no external handshake starts from the dialog.`]}),`
`,(0,n.jsx)(t.h3,{id:`adding-your-own-content`,children:`Adding your own content`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<sign-in-form>`}),` projects your content into slots, so most customizations need no subclass:`]}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Slot`}),(0,n.jsx)(t.th,{children:`Content`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`[sign-in-message]`})}),(0,n.jsx)(t.td,{children:`Above the fields (a welcome text, a notice).`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`default`}),(0,n.jsx)(t.td,{children:`Between the "forgot password" link and the actions.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`[sign-in-forgot-link]`})}),(0,n.jsxs)(t.td,{children:[`Replaces the "forgot password" link. `,(0,n.jsx)(t.code,{children:`[showForgotPassword]="false"`}),` drops it.`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`[sign-in-actions]`})}),(0,n.jsxs)(t.td,{children:[`Replaces the submit button. A projected `,(0,n.jsx)(t.code,{children:`<button type="submit">`}),` submits natively.`]})]})]})]}),`
`,(0,n.jsx)(t.p,{children:`The two replacing slots fall back to the built-in content when nothing is projected into them.`}),`
`,(0,n.jsx)(c,{id:`sign-in-slots`,title:`A message, extra content and no forgot-password link`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SignInFormComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [SignInFormComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <sign-in-form [showForgotPassword]="false">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <p sign-in-message>Sign in with your Acme account.</p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <p>By signing in you accept the <a href="/terms">terms</a>.</p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </sign-in-form>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`To replace the whole sign-in view of the auth page, see\r
`,(0,n.jsx)(t.a,{href:`/atomic-angular/auth/authentication-flows#customizing-the-views`,children:`Authentication flows`}),`.`]}),`
`,(0,n.jsx)(t.h3,{id:`extending-the-form`,children:`Extending the form`}),`
`,(0,n.jsxs)(t.p,{children:[`Subclass `,(0,n.jsx)(t.code,{children:`SignInFormComponent`}),` to replace the template while keeping the whole login sequence. Bind your controls to\r
`,(0,n.jsx)(t.code,{children:`signInForm`}),` — the validation schema comes along with it, so `,(0,n.jsx)(t.code,{children:`[formRoot]`}),` alone drives submit interception,\r
`,(0,n.jsx)(t.code,{children:`preventDefault()`}),` and validity gating.`]}),`
`,(0,n.jsx)(c,{id:`sign-in-extend`,title:`A custom template, the same authentication sequence`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`custom-sign-in.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { FormField, FormRoot } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/forms/signals"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SignInFormComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"custom-sign-in"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [FormRoot, FormField],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <form [formRoot]="signInForm" class="flex flex-col gap-4">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <input [formField]="signInForm.username" autocomplete="username" placeholder="Username" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <input type="password" [formField]="signInForm.password" autocomplete="current-password" placeholder="Password" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <button type="submit" [disabled]="!canSubmit()">Sign In</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </form>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` CustomSignInComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` extends`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SignInFormComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`SignInFormComponent`}),` (`,(0,n.jsx)(t.code,{children:`<sign-in-form>`}),`):`]}),`
`,(0,n.jsx)(f,{type:{credentials:{type:`model<Credentials>`,default:`{ username: "", password: "" }`,description:`Two-way bindable form model.`},redirectAfterSuccess:{type:`boolean`,default:`true`,description:`Navigates to the returnUrl once authenticated. Set false to let the host decide.`},showActions:{type:`boolean`,default:`true`,description:`Renders the submit button. Set false when the container owns it and drive the form through handleLoginWithCredentials() / canSubmit().`},showForgotPassword:{type:`boolean`,default:`true`,description:`Renders the forgot-password link (built-in or projected). Set false to drop it.`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`SignInComponent`}),` (`,(0,n.jsx)(t.code,{children:`<sign-in>`}),`) takes `,(0,n.jsx)(t.code,{children:`redirectAfterSuccess`}),` too (forwarded to the form), plus:`]}),`
`,(0,n.jsx)(f,{type:{class:{type:`string`,description:`Extra classes merged into the host.`},fullscreen:{type:`boolean`,default:`true`,description:`Full-height centred layout. Set false when embedding.`},autoStart:{type:`boolean`,default:`true`,description:`Starts the SSO/OAuth/SAML/bearer handshake on init. Set false when embedding.`}}}),`
`,(0,n.jsx)(f,{type:{success:{type:`void`,description:`Authenticated and the application is initialized — emitted before any navigation.`},forgotPassword:{type:`void`,description:`The user asked for a password reset.`},changePassword:{type:`string`,description:`Username — the server rejected the login with an expired password.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`Nesting <sign-in> inside another <form> throws or submits the wrong thing`,children:(0,n.jsxs)(t.p,{children:[`The components render their own `,(0,n.jsx)(t.code,{children:`<form>`}),` — nested forms are invalid HTML, and browsers resolve them\r
unpredictably. In a wizard, keep the navigation buttons outside the step, or let each step own its own\r
submission instead of wrapping it.`]})}),(0,n.jsx)(r,{title:`An external-mode dialog immediately redirects the whole page to the identity provider`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`autoStart`}),` defaults to `,(0,n.jsx)(t.code,{children:`true`}),` — in `,(0,n.jsx)(t.code,{children:`sso`}),`/`,(0,n.jsx)(t.code,{children:`oauth`}),`/`,(0,n.jsx)(t.code,{children:`saml`}),`/`,(0,n.jsx)(t.code,{children:`bearer`}),` mode the component starts the handshake as\r
soon as it mounts, which for a full-page redirect means navigating away from the dialog entirely. Set\r
`,(0,n.jsx)(t.code,{children:`[autoStart]="false"`}),` whenever the component is embedded rather than owning the route.`]})}),(0,n.jsx)(r,{title:`Validation messages don't update after a language change`,children:(0,n.jsxs)(t.p,{children:[`They will — messages are translated from the error `,(0,n.jsx)(t.code,{children:`kind`}),` (`,(0,n.jsx)(t.code,{children:`login.errors.required`}),`), not baked in at\r
validation time, so a later language change is reflected automatically. If they appear frozen, check that the\r
translation scope providing `,(0,n.jsx)(t.code,{children:`login.errors.*`}),` is actually loaded for the new language.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Authentication flows`,href:`/atomic-angular/auth/authentication-flows`,children:(0,n.jsx)(t.p,{children:`How every piece — guard, interceptor, sign-in, logout — fits together end to end.`})}),(0,n.jsx)(o,{title:`AuthGuard`,href:`/atomic-angular/auth/auth-guard`,children:(0,n.jsx)(t.p,{children:`Protects routes, and redirects to change-password when the session's password has expired.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};