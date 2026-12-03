import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`AuthGuard`,description:`A functional route guard that checks authentication, loads the principal, and redirects to change-password when a credentials session's password has expired.`,icon:`ShieldCheck`},i=`

\`AuthGuard()\` returns a \`CanActivateFn\` that protects a route: it checks the user is authenticated, ensures
\`PrincipalStore\` is loaded, and — in \`credentials\` mode — redirects to the change-password view when the
session's password has expired.

## Minimal example [#minimal-example]

<CodeSample id="auth-guard-basic" title="Guarding a protected route">
  <Lang value="angular">
    \`\`\`ts title="app.routes.ts"
    import { AuthGuard, AuthPageComponent, ErrorComponent } from "@sinequa/atomic-angular";
    import type { Routes } from "@angular/router";

    export const routes: Routes = [
      { path: "login", component: AuthPageComponent }, // credentials / changepassword / forgotpassword
      { path: "logout", component: AuthPageComponent },
      { path: "error", component: ErrorComponent },
      { path: "search", component: null as never, canActivate: [AuthGuard()] },
    ];
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 721.0686666666666 1868.1569999999997&#x22; width=&#x22;721.0686666666666&#x22; height=&#x22;1868.1569999999997&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;Login&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;245.99616666666662,44.900000000000006 245.99616666666662,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Login&#x22; data-to=&#x22;Allow&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;212.03349999999995,262.7133333333333 212.03349999999995,400.976 22,400.976 22,1787.2569999999996 181.40524999999997,1787.2569999999996 181.40524999999997,1811.2569999999996&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Login&#x22; data-to=&#x22;Auth&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;279.95883333333325,262.71333333333337 279.95883333333325,332.676 323.7439166666666,332.676 323.7439166666666,412.976&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Auth&#x22; data-to=&#x22;ToLogin&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;275.57874999999996,653.8018333333333 275.57874999999996,806.2669999999999 147.58849999999998,806.2669999999999 147.58849999999998,1702.3569999999995 121.50183333333331,1702.3569999999995 121.50183333333331,1714.3569999999995&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Auth&#x22; data-to=&#x22;Princ&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;371.9090833333333,653.8018333333333 371.9090833333333,737.967 396.1667499999999,737.967 396.1667499999999,818.2669999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Princ&#x22; data-to=&#x22;Init&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;353.4355833333333,1031.9228333333333 353.4355833333333,1110.654 320.979,1110.654 320.9789999999999,1190.9539999999997&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Init&#x22; data-to=&#x22;ToLogin&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;failed&#x22; points=&#x22;299.5378333333333,1227.8539999999998 299.5378333333333,1634.0569999999998 199.3490833333333,1634.0569999999998 199.3490833333333,1702.3569999999995 202.17516666666666,1702.3569999999995 202.17516666666666,1714.3569999999995&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Init&#x22; data-to=&#x22;Pwd&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;loaded&#x22; points=&#x22;342.4201666666666,1227.8539999999998 342.4201666666666,1239.8539999999998 461.80883333333327,1239.8539999999998 461.80883333333327,1308.154 439.7828333333333,1308.154 439.7828333333333,1384.6211666666666&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Princ&#x22; data-to=&#x22;Pwd&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;438.8979166666666,1031.9228333333333 438.8979166666666,1227.8539999999998 533.9259999999999,1227.8539999999998 533.9259999999999,1308.154 568.7171666666666,1308.154 568.7171666666666,1384.6211666666668&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Pwd&#x22; data-to=&#x22;ChangePwd&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;568.7171666666666,1642.489833333333 568.7171666666666,1811.2569999999996&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Pwd&#x22; data-to=&#x22;Allow&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;439.7828333333333,1642.4898333333333 439.7828333333333,1742.9569999999999 406.1425833333333,1742.9569999999999 406.1425833333333,1787.2569999999996 205.2685833333333,1787.2569999999996 205.2685833333333,1811.2569999999996&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Login&#x22; data-to=&#x22;Allow&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;4&#x22; y=&#x22;1641.0569999999998&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;21.735&#x22; y=&#x22;1656.2069999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Login&#x22; data-to=&#x22;Auth&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;308.7439166666666&#x22; y=&#x22;339.676&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;323.5089166666666&#x22; y=&#x22;354.82599999999996&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Auth&#x22; data-to=&#x22;ToLogin&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;132.5885&#x22; y=&#x22;1641.0569999999998&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;147.3535&#x22; y=&#x22;1656.2069999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Auth&#x22; data-to=&#x22;Princ&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;378.1667499999999&#x22; y=&#x22;744.967&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;395.90174999999994&#x22; y=&#x22;760.117&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Princ&#x22; data-to=&#x22;Init&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;305.979&#x22; y=&#x22;1117.654&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;320.74399999999997&#x22; y=&#x22;1132.804&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Init&#x22; data-to=&#x22;ToLogin&#x22; data-label=&#x22;failed&#x22;>
  <rect x=&#x22;177.8490833333333&#x22; y=&#x22;1641.0569999999998&#x22; width=&#x22;42.598&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;199.14808333333332&#x22; y=&#x22;1656.2069999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>failed</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Init&#x22; data-to=&#x22;Pwd&#x22; data-label=&#x22;loaded&#x22;>
  <rect x=&#x22;436.80883333333327&#x22; y=&#x22;1246.8539999999998&#x22; width=&#x22;49.726000000000006&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;461.67183333333327&#x22; y=&#x22;1262.004&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>loaded</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Princ&#x22; data-to=&#x22;Pwd&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;515.9259999999999&#x22; y=&#x22;1246.8539999999998&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;533.661&#x22; y=&#x22;1262.004&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Pwd&#x22; data-to=&#x22;ChangePwd&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;550.7171666666666&#x22; y=&#x22;1749.9569999999999&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;568.4521666666666&#x22; y=&#x22;1765.107&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Pwd&#x22; data-to=&#x22;Allow&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;391.1425833333333&#x22; y=&#x22;1749.9569999999999&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;405.90758333333326&#x22; y=&#x22;1765.107&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;canActivate&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;190.1941666666666&#x22; y=&#x22;8&#x22; width=&#x22;111.604&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;245.9961666666666&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>canActivate</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Login&#x22; data-label=&#x22;URL is /login or /logout?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;245.99616666666662,92.90000000000002 347.8841666666666,194.788 245.99616666666662,296.676 144.10816666666665,194.788&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;245.99616666666662&#x22; y=&#x22;194.788&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>URL is /login or /logout?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Allow&#x22; data-label=&#x22;allow&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;157.54191666666662&#x22; y=&#x22;1811.2569999999996&#x22; width=&#x22;71.59&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;193.33691666666664&#x22; y=&#x22;1829.7069999999997&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>allow</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Auth&#x22; data-label=&#x22;isAuthenticated() OR authMode is sso?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;323.7439166666666,412.976 468.2394166666666,557.4715 323.7439166666666,701.967 179.24841666666663,557.4715&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;323.7439166666666&#x22; y=&#x22;557.4715&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>isAuthenticated() OR authMode is sso?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;ToLogin&#x22; data-label=&#x22;navigate to loginPath, returnUrl set&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;40.82849999999999&#x22; y=&#x22;1714.3569999999995&#x22; width=&#x22;242.01999999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;161.83849999999998&#x22; y=&#x22;1732.8069999999996&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>navigate to loginPath, returnUrl set</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Princ&#x22; data-label=&#x22;PrincipalStore state === loaded?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;396.1667499999999,818.2669999999999 524.36025,946.4604999999999 396.1667499999999,1074.654 267.97324999999995,946.4604999999999&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;396.1667499999999&#x22; y=&#x22;946.4604999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>PrincipalStore state === loaded?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Init&#x22; data-label=&#x22;await initialize()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;256.65549999999996&#x22; y=&#x22;1190.9539999999997&#x22; width=&#x22;128.647&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;320.9789999999999&#x22; y=&#x22;1209.4039999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>await initialize()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Pwd&#x22; data-label=&#x22;credentials mode, password expired, partition editable?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;504.2499999999999,1320.154 697.6514999999998,1513.5555 504.2499999999999,1706.9569999999999 310.84849999999994,1513.5555&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;504.2499999999999&#x22; y=&#x22;1513.5555&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>credentials mode, password expired, partition editable?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;ChangePwd&#x22; data-label=&#x22;navigate to /login?mode=changepassword&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;424.36566666666664&#x22; y=&#x22;1811.2569999999996&#x22; width=&#x22;288.703&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;568.7171666666666&#x22; y=&#x22;1829.7069999999997&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>navigate to /login?mode=changepassword</text>
</g>
</svg>"
  chart="flowchart TD
    A[&#x22;canActivate&#x22;] --> Login{&#x22;URL is /login or /logout?&#x22;}
    Login -->|yes| Allow[&#x22;allow&#x22;]
    Login -->|no| Auth{&#x22;isAuthenticated() OR authMode is sso?&#x22;}
    Auth -->|no| ToLogin[&#x22;navigate to loginPath, returnUrl set&#x22;]
    Auth -->|yes| Princ{&#x22;PrincipalStore state === loaded?&#x22;}
    Princ -->|no| Init[&#x22;await initialize()&#x22;]
    Init -->|failed| ToLogin
    Init -->|loaded| Pwd{&#x22;credentials mode, password expired, partition editable?&#x22;}
    Princ -->|yes| Pwd
    Pwd -->|yes| ChangePwd[&#x22;navigate to /login?mode=changepassword&#x22;]
    Pwd -->|no| Allow"
/>

Two details worth knowing:

* The guard lets \`/login\` and \`/logout\` through unconditionally — guarding the login form against "not
  logged in" would redirect it to itself, and guarding \`/logout\` would send a user who just signed out back
  to the form they just left.

* \`initialize()\` runs whenever the store's state is not \`"loaded"\` — not only when it is \`"initial"\`. That
  covers an initialization already in flight elsewhere (\`"loading"\`, awaited rather than assumed absent —
  \`initialize()\` itself de-duplicates concurrent calls into the same fetch) and a previous failed attempt
  (\`"error"\`, retried instead of permanently redirecting to login).

* **SSO mode** (\`authMode.kind === "sso"\`): the browser/proxy carries the auth, so an unauthenticated state is
  let through — the session is established out of band.

* **Not authenticated** (non-SSO): redirect to \`loginPath\` with the original URL as \`returnUrl\`.

* **Credentials mode, expired password**: when the partition is editable and the password is expired, the
  guard redirects to \`/login?mode=changepassword&alert=passwordExpired&username=…\`.

## Options [#options]

<TypeTable
  type="{
  &#x22;client.config.loginPath&#x22;: { type: &#x22;string&#x22;, default: '&#x22;/login&#x22;', description: &#x22;Where to redirect when authentication is needed.&#x22; },
  &#x22;client.config.authMode&#x22;: {
    type: &#x22;AuthMode&#x22;,
    description: &#x22;The source of truth for the authentication method — branch on authMode.kind, not the legacy useCredentials/useSSO booleans.&#x22;,
  },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Navigating to a protected route redirects back to itself in a loop">
    Confirm your routes actually declare \`loginPath\` (default \`/login\`) **and** \`/error\` — and that \`/login\`
    routes to \`AuthPageComponent\`, not \`SignInComponent\` directly, so the guard's own redirect target renders
    correctly. See [Authentication flows](/atomic-angular/auth/authentication-flows).
  </Accordion>

  <Accordion title="A user with an expired password reaches the app instead of the change-password screen">
    This only applies in \`credentials\` mode, and only when \`editablePartition\` is set on the principal — an
    account on a partition that does not manage passwords locally (SSO, an external identity provider) has
    nothing to expire from this guard's point of view.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Authentication flows" href="/atomic-angular/auth/authentication-flows">
    Where this guard fits among the interceptor, sign-in and logout.
  </Card>

  <Card title="Principal store" href="/atomic-angular/auth/principal-store">
    The store this guard loads before letting a protected route through.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`AuthGuard()` returns a `CanActivateFn` that protects a route: it checks the user is authenticated, ensures\n`PrincipalStore` is loaded, and — in `credentials` mode — redirects to the change-password view when the\nsession's password has expired."},{heading:`how-it-works`,content:`Two details worth knowing:`},{heading:`how-it-works`,content:'The guard lets `/login` and `/logout` through unconditionally — guarding the login form against "not\nlogged in" would redirect it to itself, and guarding `/logout` would send a user who just signed out back\nto the form they just left.'},{heading:`how-it-works`,content:'`initialize()` runs whenever the store\'s state is not `"loaded"` — not only when it is `"initial"`. That\ncovers an initialization already in flight elsewhere (`"loading"`, awaited rather than assumed absent —\n`initialize()` itself de-duplicates concurrent calls into the same fetch) and a previous failed attempt\n(`"error"`, retried instead of permanently redirecting to login).'},{heading:`how-it-works`,content:'**SSO mode** (`authMode.kind === "sso"`): the browser/proxy carries the auth, so an unauthenticated state is\nlet through — the session is established out of band.'},{heading:`how-it-works`,content:"**Not authenticated** (non-SSO): redirect to `loginPath` with the original URL as `returnUrl`."},{heading:`how-it-works`,content:"**Credentials mode, expired password**: when the partition is editable and the password is expired, the\nguard redirects to `/login?mode=changepassword&alert=passwordExpired&username=…`."},{heading:`options`,content:`<TypeTable
  type="{
  &#x22;client.config.loginPath&#x22;: { type: &#x22;string&#x22;, default: '&#x22;/login&#x22;', description: &#x22;Where to redirect when authentication is needed.&#x22; },
  &#x22;client.config.authMode&#x22;: {
    type: &#x22;AuthMode&#x22;,
    description: &#x22;The source of truth for the authentication method — branch on authMode.kind, not the legacy useCredentials/useSSO booleans.&#x22;,
  },
}"
/>`},{heading:`pitfalls`,content:"Confirm your routes actually declare `loginPath` (default `/login`) **and** `/error` — and that `/login`\nroutes to `AuthPageComponent`, not `SignInComponent` directly, so the guard's own redirect target renders\ncorrectly. See Authentication flows."},{heading:`pitfalls`,content:"This only applies in `credentials` mode, and only when `editablePartition` is set on the principal — an\naccount on a partition that does not manage passwords locally (SSO, an external identity provider) has\nnothing to expire from this guard's point of view."},{heading:`whats-next`,content:`Where this guard fits among the interceptor, sign-in and logout.`},{heading:`whats-next`,content:`The store this guard loads before letting a protected route through.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`AuthGuard()`}),` returns a `,(0,n.jsx)(t.code,{children:`CanActivateFn`}),` that protects a route: it checks the user is authenticated, ensures
`,(0,n.jsx)(t.code,{children:`PrincipalStore`}),` is loaded, and — in `,(0,n.jsx)(t.code,{children:`credentials`}),` mode — redirects to the change-password view when the
session's password has expired.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`auth-guard-basic`,title:`Guarding a protected route`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`app.routes.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AuthGuard, AuthPageComponent, ErrorComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Routes } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/router"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` routes`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Routes`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { path: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"login"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, component: AuthPageComponent }, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// credentials / changepassword / forgotpassword`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { path: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"logout"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, component: AuthPageComponent },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { path: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"error"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, component: ErrorComponent },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { path: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"search"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, component: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`null`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` as`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` never`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, canActivate: [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`AuthGuard`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()] },`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`];`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 721.0686666666666 1868.1569999999997" width="721.0686666666666" height="1868.1569999999997" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="A" data-to="Login" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="245.99616666666662,44.900000000000006 245.99616666666662,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Login" data-to="Allow" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="212.03349999999995,262.7133333333333 212.03349999999995,400.976 22,400.976 22,1787.2569999999996 181.40524999999997,1787.2569999999996 181.40524999999997,1811.2569999999996" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Login" data-to="Auth" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="279.95883333333325,262.71333333333337 279.95883333333325,332.676 323.7439166666666,332.676 323.7439166666666,412.976" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Auth" data-to="ToLogin" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="275.57874999999996,653.8018333333333 275.57874999999996,806.2669999999999 147.58849999999998,806.2669999999999 147.58849999999998,1702.3569999999995 121.50183333333331,1702.3569999999995 121.50183333333331,1714.3569999999995" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Auth" data-to="Princ" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="371.9090833333333,653.8018333333333 371.9090833333333,737.967 396.1667499999999,737.967 396.1667499999999,818.2669999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Princ" data-to="Init" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="353.4355833333333,1031.9228333333333 353.4355833333333,1110.654 320.979,1110.654 320.9789999999999,1190.9539999999997" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Init" data-to="ToLogin" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="failed" points="299.5378333333333,1227.8539999999998 299.5378333333333,1634.0569999999998 199.3490833333333,1634.0569999999998 199.3490833333333,1702.3569999999995 202.17516666666666,1702.3569999999995 202.17516666666666,1714.3569999999995" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Init" data-to="Pwd" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="loaded" points="342.4201666666666,1227.8539999999998 342.4201666666666,1239.8539999999998 461.80883333333327,1239.8539999999998 461.80883333333327,1308.154 439.7828333333333,1308.154 439.7828333333333,1384.6211666666666" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Princ" data-to="Pwd" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="438.8979166666666,1031.9228333333333 438.8979166666666,1227.8539999999998 533.9259999999999,1227.8539999999998 533.9259999999999,1308.154 568.7171666666666,1308.154 568.7171666666666,1384.6211666666668" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Pwd" data-to="ChangePwd" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="568.7171666666666,1642.489833333333 568.7171666666666,1811.2569999999996" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Pwd" data-to="Allow" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="439.7828333333333,1642.4898333333333 439.7828333333333,1742.9569999999999 406.1425833333333,1742.9569999999999 406.1425833333333,1787.2569999999996 205.2685833333333,1787.2569999999996 205.2685833333333,1811.2569999999996" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Login" data-to="Allow" data-label="yes">
  <rect x="4" y="1641.0569999999998" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="21.735" y="1656.2069999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="Login" data-to="Auth" data-label="no">
  <rect x="308.7439166666666" y="339.676" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="323.5089166666666" y="354.82599999999996" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="Auth" data-to="ToLogin" data-label="no">
  <rect x="132.5885" y="1641.0569999999998" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="147.3535" y="1656.2069999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="Auth" data-to="Princ" data-label="yes">
  <rect x="378.1667499999999" y="744.967" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="395.90174999999994" y="760.117" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="Princ" data-to="Init" data-label="no">
  <rect x="305.979" y="1117.654" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="320.74399999999997" y="1132.804" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="Init" data-to="ToLogin" data-label="failed">
  <rect x="177.8490833333333" y="1641.0569999999998" width="42.598" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="199.14808333333332" y="1656.2069999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">failed</text>
</g>
<g class="edge-label" data-from="Init" data-to="Pwd" data-label="loaded">
  <rect x="436.80883333333327" y="1246.8539999999998" width="49.726000000000006" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="461.67183333333327" y="1262.004" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">loaded</text>
</g>
<g class="edge-label" data-from="Princ" data-to="Pwd" data-label="yes">
  <rect x="515.9259999999999" y="1246.8539999999998" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="533.661" y="1262.004" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="Pwd" data-to="ChangePwd" data-label="yes">
  <rect x="550.7171666666666" y="1749.9569999999999" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="568.4521666666666" y="1765.107" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="Pwd" data-to="Allow" data-label="no">
  <rect x="391.1425833333333" y="1749.9569999999999" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="405.90758333333326" y="1765.107" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="node" data-id="A" data-label="canActivate" data-shape="rectangle">
  <rect x="190.1941666666666" y="8" width="111.604" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="245.9961666666666" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">canActivate</text>
</g>
<g class="node" data-id="Login" data-label="URL is /login or /logout?" data-shape="diamond">
  <polygon points="245.99616666666662,92.90000000000002 347.8841666666666,194.788 245.99616666666662,296.676 144.10816666666665,194.788" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="245.99616666666662" y="194.788" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">URL is /login or /logout?</text>
</g>
<g class="node" data-id="Allow" data-label="allow" data-shape="rectangle">
  <rect x="157.54191666666662" y="1811.2569999999996" width="71.59" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="193.33691666666664" y="1829.7069999999997" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">allow</text>
</g>
<g class="node" data-id="Auth" data-label="isAuthenticated() OR authMode is sso?" data-shape="diamond">
  <polygon points="323.7439166666666,412.976 468.2394166666666,557.4715 323.7439166666666,701.967 179.24841666666663,557.4715" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="323.7439166666666" y="557.4715" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">isAuthenticated() OR authMode is sso?</text>
</g>
<g class="node" data-id="ToLogin" data-label="navigate to loginPath, returnUrl set" data-shape="rectangle">
  <rect x="40.82849999999999" y="1714.3569999999995" width="242.01999999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="161.83849999999998" y="1732.8069999999996" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">navigate to loginPath, returnUrl set</text>
</g>
<g class="node" data-id="Princ" data-label="PrincipalStore state === loaded?" data-shape="diamond">
  <polygon points="396.1667499999999,818.2669999999999 524.36025,946.4604999999999 396.1667499999999,1074.654 267.97324999999995,946.4604999999999" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="396.1667499999999" y="946.4604999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">PrincipalStore state === loaded?</text>
</g>
<g class="node" data-id="Init" data-label="await initialize()" data-shape="rectangle">
  <rect x="256.65549999999996" y="1190.9539999999997" width="128.647" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="320.9789999999999" y="1209.4039999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">await initialize()</text>
</g>
<g class="node" data-id="Pwd" data-label="credentials mode, password expired, partition editable?" data-shape="diamond">
  <polygon points="504.2499999999999,1320.154 697.6514999999998,1513.5555 504.2499999999999,1706.9569999999999 310.84849999999994,1513.5555" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="504.2499999999999" y="1513.5555" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">credentials mode, password expired, partition editable?</text>
</g>
<g class="node" data-id="ChangePwd" data-label="navigate to /login?mode=changepassword" data-shape="rectangle">
  <rect x="424.36566666666664" y="1811.2569999999996" width="288.703" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="568.7171666666666" y="1829.7069999999997" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">navigate to /login?mode=changepassword</text>
</g>
</svg>`,chart:`flowchart TD
    A["canActivate"] --> Login{"URL is /login or /logout?"}
    Login -->|yes| Allow["allow"]
    Login -->|no| Auth{"isAuthenticated() OR authMode is sso?"}
    Auth -->|no| ToLogin["navigate to loginPath, returnUrl set"]
    Auth -->|yes| Princ{"PrincipalStore state === loaded?"}
    Princ -->|no| Init["await initialize()"]
    Init -->|failed| ToLogin
    Init -->|loaded| Pwd{"credentials mode, password expired, partition editable?"}
    Princ -->|yes| Pwd
    Pwd -->|yes| ChangePwd["navigate to /login?mode=changepassword"]
    Pwd -->|no| Allow`}),`
`,(0,n.jsx)(t.p,{children:`Two details worth knowing:`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[`The guard lets `,(0,n.jsx)(t.code,{children:`/login`}),` and `,(0,n.jsx)(t.code,{children:`/logout`}),` through unconditionally — guarding the login form against "not
logged in" would redirect it to itself, and guarding `,(0,n.jsx)(t.code,{children:`/logout`}),` would send a user who just signed out back
to the form they just left.`]}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`initialize()`}),` runs whenever the store's state is not `,(0,n.jsx)(t.code,{children:`"loaded"`}),` — not only when it is `,(0,n.jsx)(t.code,{children:`"initial"`}),`. That
covers an initialization already in flight elsewhere (`,(0,n.jsx)(t.code,{children:`"loading"`}),`, awaited rather than assumed absent —
`,(0,n.jsx)(t.code,{children:`initialize()`}),` itself de-duplicates concurrent calls into the same fetch) and a previous failed attempt
(`,(0,n.jsx)(t.code,{children:`"error"`}),`, retried instead of permanently redirecting to login).`]}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`SSO mode`}),` (`,(0,n.jsx)(t.code,{children:`authMode.kind === "sso"`}),`): the browser/proxy carries the auth, so an unauthenticated state is
let through — the session is established out of band.`]}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Not authenticated`}),` (non-SSO): redirect to `,(0,n.jsx)(t.code,{children:`loginPath`}),` with the original URL as `,(0,n.jsx)(t.code,{children:`returnUrl`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:[`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Credentials mode, expired password`}),`: when the partition is editable and the password is expired, the
guard redirects to `,(0,n.jsx)(t.code,{children:`/login?mode=changepassword&alert=passwordExpired&username=…`}),`.`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{"client.config.loginPath":{type:`string`,default:`"/login"`,description:`Where to redirect when authentication is needed.`},"client.config.authMode":{type:`AuthMode`,description:`The source of truth for the authentication method — branch on authMode.kind, not the legacy useCredentials/useSSO booleans.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`Navigating to a protected route redirects back to itself in a loop`,children:(0,n.jsxs)(t.p,{children:[`Confirm your routes actually declare `,(0,n.jsx)(t.code,{children:`loginPath`}),` (default `,(0,n.jsx)(t.code,{children:`/login`}),`) `,(0,n.jsx)(t.strong,{children:`and`}),` `,(0,n.jsx)(t.code,{children:`/error`}),` — and that `,(0,n.jsx)(t.code,{children:`/login`}),`
routes to `,(0,n.jsx)(t.code,{children:`AuthPageComponent`}),`, not `,(0,n.jsx)(t.code,{children:`SignInComponent`}),` directly, so the guard's own redirect target renders
correctly. See `,(0,n.jsx)(t.a,{href:`/atomic-angular/auth/authentication-flows`,children:`Authentication flows`}),`.`]})}),(0,n.jsx)(r,{title:`A user with an expired password reaches the app instead of the change-password screen`,children:(0,n.jsxs)(t.p,{children:[`This only applies in `,(0,n.jsx)(t.code,{children:`credentials`}),` mode, and only when `,(0,n.jsx)(t.code,{children:`editablePartition`}),` is set on the principal — an
account on a partition that does not manage passwords locally (SSO, an external identity provider) has
nothing to expire from this guard's point of view.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`Authentication flows`,href:`/atomic-angular/auth/authentication-flows`,children:(0,n.jsx)(t.p,{children:`Where this guard fits among the interceptor, sign-in and logout.`})}),(0,n.jsx)(a,{title:`Principal store`,href:`/atomic-angular/auth/principal-store`,children:(0,n.jsx)(t.p,{children:`The store this guard loads before letting a protected route through.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};