import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Bootstrap the application`,description:`Sign the user in and initialize the application's stores — and, optionally, its dynamic routes — before the first view renders.`,icon:`Rocket`},i=`

\`bootstrapApp()\` is the one call most applications register as an \`provideAppInitializer\`: it resolves the
authentication mode, signs the user in, and initializes the application's stores in the right order, so no
component has to guard against a half-initialized application.

## Minimal example [#minimal-example]

<CodeSample id="bootstrap-app-basic" title="Registered as an application initializer">
  <Lang value="angular">
    \`\`\`ts title="app.config.ts"
    import { ApplicationConfig, provideAppInitializer } from "@angular/core";
    import { bootstrapApp, provideAtomicClient } from "@sinequa/atomic-angular";

    export const appConfig: ApplicationConfig = {
      providers: [
        provideAtomicClient({ app: "my-app" }),
        provideAppInitializer(() => bootstrapApp({ createRoutes: true })),
      ],
    };
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 570.3702499999999 658.3&#x22; width=&#x22;570.3702499999999&#x22; height=&#x22;658.3&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;Init&#x22; data-to=&#x22;Config&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;195.7,44.900000000000006 195.7,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Config&#x22; data-to=&#x22;ErrorPage&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;failed&#x22; points=&#x22;133.13333333333333,129.8 133.13333333333333,234.10000000000002 48.44533333333334,234.10000000000002 48.44533333333334,577.4 135.5688333333333,577.4 135.5688333333333,601.4&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Config&#x22; data-to=&#x22;Recovery&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;ok&#x22; points=&#x22;258.26666666666665,129.8 258.26666666666665,165.8 298.19924999999995,165.8 298.19924999999995,246.10000000000002&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Recovery&#x22; data-to=&#x22;SignIn&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;298.19924999999995,283 298.19924999999995,331&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;SignIn&#x22; data-to=&#x22;Done1&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;not authenticated&#x22; points=&#x22;284.0445833333333,367.9 284.0445833333333,424.20000000000005 180.23224999999996,424.20000000000005 180.23224999999996,504.5&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;SignIn&#x22; data-to=&#x22;AppInit&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;authenticated&#x22; points=&#x22;312.35391666666663,367.9 312.35391666666663,379.9000000000001 416.16624999999993,379.9000000000001 416.16624999999993,460.20000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;AppInit&#x22; data-to=&#x22;ErrorPage&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;failed&#x22; points=&#x22;367.43158333333326,497.1 367.43158333333326,533.1 348.50158333333326,533.1 348.50158333333326,577.4 183.39116666666663,577.4 183.39116666666663,601.4&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;AppInit&#x22; data-to=&#x22;Done2&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;ok&#x22; points=&#x22;464.90091666666655,497.1 464.9009166666666,601.4&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Config&#x22; data-to=&#x22;ErrorPage&#x22; data-label=&#x22;failed&#x22;>
  <rect x=&#x22;26.945333333333338&#x22; y=&#x22;540.1&#x22; width=&#x22;42.598&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;48.24433333333334&#x22; y=&#x22;555.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>failed</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Config&#x22; data-to=&#x22;Recovery&#x22; data-label=&#x22;ok&#x22;>
  <rect x=&#x22;283.19924999999995&#x22; y=&#x22;172.8&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;297.96424999999994&#x22; y=&#x22;187.95000000000002&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>ok</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;SignIn&#x22; data-to=&#x22;Done1&#x22; data-label=&#x22;not authenticated&#x22;>
  <rect x=&#x22;131.73224999999996&#x22; y=&#x22;431.20000000000005&#x22; width=&#x22;96.65200000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;180.05825&#x22; y=&#x22;446.35&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>not authenticated</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;SignIn&#x22; data-to=&#x22;AppInit&#x22; data-label=&#x22;authenticated&#x22;>
  <rect x=&#x22;375.66624999999993&#x22; y=&#x22;386.9000000000001&#x22; width=&#x22;80.61400000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;415.97324999999995&#x22; y=&#x22;402.05000000000007&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>authenticated</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;AppInit&#x22; data-to=&#x22;ErrorPage&#x22; data-label=&#x22;failed&#x22;>
  <rect x=&#x22;327.00158333333326&#x22; y=&#x22;540.1&#x22; width=&#x22;42.598&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;348.30058333333324&#x22; y=&#x22;555.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>failed</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;AppInit&#x22; data-to=&#x22;Done2&#x22; data-label=&#x22;ok&#x22;>
  <rect x=&#x22;449.9009166666666&#x22; y=&#x22;540.1&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;464.6659166666666&#x22; y=&#x22;555.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>ok</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Init&#x22; data-label=&#x22;provideAppInitializer&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;113.22199999999998&#x22; y=&#x22;8&#x22; width=&#x22;164.95600000000002&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;195.7&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>provideAppInitializer</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Config&#x22; data-label=&#x22;client.initializeConfig() — resolves backendUrl + authMode&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;92.9&#x22; width=&#x22;375.4&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;195.7&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>client.initializeConfig() — resolves backendUrl + authMode</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;ErrorPage&#x22; data-label=&#x22;navigate to /error&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;87.74649999999995&#x22; y=&#x22;601.4&#x22; width=&#x22;143.467&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;159.47999999999996&#x22; y=&#x22;619.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>navigate to /error</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Recovery&#x22; data-label=&#x22;wire client.config.auth.recoverFromUnauthorized to signIn()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;104.20075000000003&#x22; y=&#x22;246.10000000000002&#x22; width=&#x22;387.99699999999984&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;298.19924999999995&#x22; y=&#x22;264.55&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>wire client.config.auth.recoverFromUnauthorized to signIn()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;SignIn&#x22; data-label=&#x22;signIn()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;255.73524999999995&#x22; y=&#x22;331&#x22; width=&#x22;84.928&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;298.19924999999995&#x22; y=&#x22;349.45&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>signIn()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Done1&#x22; data-label=&#x22;resolve(false)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;118.50224999999996&#x22; y=&#x22;504.5&#x22; width=&#x22;123.46000000000001&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;180.23224999999996&#x22; y=&#x22;522.95&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>resolve(false)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;AppInit&#x22; data-label=&#x22;ApplicationService.initialize(createRoutes)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;269.96225&#x22; y=&#x22;460.20000000000005&#x22; width=&#x22;292.4079999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;416.16624999999993&#x22; y=&#x22;478.65000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>ApplicationService.initialize(createRoutes)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Done2&#x22; data-label=&#x22;resolve(true)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;405.3939166666666&#x22; y=&#x22;601.4&#x22; width=&#x22;119.01400000000001&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;464.9009166666666&#x22; y=&#x22;619.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>resolve(true)</text>
</g>
</svg>"
  chart="flowchart TD
    Init[&#x22;provideAppInitializer&#x22;] --> Config[&#x22;client.initializeConfig() — resolves backendUrl + authMode&#x22;]
    Config -- &#x22;failed&#x22; --> ErrorPage[&#x22;navigate to /error&#x22;]
    Config -- &#x22;ok&#x22; --> Recovery[&#x22;wire client.config.auth.recoverFromUnauthorized to signIn()&#x22;]
    Recovery --> SignIn[&#x22;signIn()&#x22;]
    SignIn -- &#x22;not authenticated&#x22; --> Done1[&#x22;resolve(false)&#x22;]
    SignIn -- &#x22;authenticated&#x22; --> AppInit[&#x22;ApplicationService.initialize(createRoutes)&#x22;]
    AppInit -- &#x22;failed&#x22; --> ErrorPage
    AppInit -- &#x22;ok&#x22; --> Done2[&#x22;resolve(true)&#x22;]"
/>

Resolving \`backendUrl\` and the authentication mode **before** signing in is what removes a long-standing
bootstrap race: every store or service that derives its API URL from the client's configuration is only
constructed *after* that resolution, so none of them can capture an unresolved backend URL. \`bootstrapApp\` also
wires the client's \`recoverFromUnauthorized\` hook to \`signIn()\`, so a \`401\` on any of the client's own requests
re-authenticates and replays the request once — the same recovery the HTTP interceptors provide for requests
the client never sees (see [Cross-cutting interceptors](/atomic-angular/integration/interceptors)).

Once signed in, \`ApplicationService\` reads what every view needs — the app configuration, the principal and
the user settings — **in parallel**: none depends on another's answer, only on the session, so they take one
round trip rather than three. It then applies them to \`AppStore\`, \`PrincipalStore\` and \`UserSettingsStore\` in
that order, resetting \`QueryParamsStore\` between the principal and the settings. A failed read is handled
exactly as before: the configuration and the principal stop the start-up, the settings fall back to their
defaults.

\`bootstrapApp\` keeps the client's \`uiLanguage\` on the interface language rather than a value fixed at
start-up: it follows \`TranslocoService.langChanges$\` for as long as the application runs, which is also what
the request body interceptor and the \`syslang\`/\`translocoDate\` pipes read on their own side (see
[Cross-cutting pipes](/atomic-angular/integration/pipes)).

## Recipes [#recipes]

### Read the start-up data in one request [#read-the-start-up-data-in-one-request]

Without it, a signed-in start-up costs three requests sent together — \`GET api/v1/app\`,
\`GET api/v1/principal\`, \`GET api/v1/user-settings\`. Behind a backend-for-frontend (BFF) that makes those calls
itself, server-side, and answers them all at once — mint-dev-server's BFF answers \`GET /bff/bootstrap\` —
\`provideStartupAggregation()\` replaces all three with a single request. Nothing else changes in the
application: the stores are filled exactly as before.

Add it only when the application is actually served behind such an endpoint. Against a Sinequa server reached
directly, it brings nothing and costs a round trip on every start-up: the request answers \`404\`, a warning is
logged, and only then do the parallel reads start. Those parallel reads are the default — they need no
provider.

<CodeSample id="bootstrap-app-aggregation" title="One request for configuration, principal and settings">
  <Lang value="angular">
    \`\`\`ts title="app.config.ts"
    import { ApplicationConfig, provideAppInitializer } from "@angular/core";
    import { bootstrapApp, provideAtomicClient, provideStartupAggregation } from "@sinequa/atomic-angular";

    export const appConfig: ApplicationConfig = {
      providers: [
        provideAtomicClient({ app: "my-app" }),
        // Defaults to "bff/bootstrap" on the backend.
        provideStartupAggregation(),
        provideAppInitializer(() => bootstrapApp({ createRoutes: true })),
      ],
    };
    \`\`\`
  </Lang>
</CodeSample>

The endpoint answers with a \`StartupData\`: \`app\`, \`principal\` and \`userSettings\`, each one a \`StartupPart\` — \`{ "ok": true, "value": … }\` when the BFF read it, \`{ "ok": false, "status": … }\`
when it could not. Any other key — mint-dev-server's BFF also sends \`userProfile\` — is ignored: the profile is
read when the account settings panel opens, as without the provider. Here the settings call failed on the
server:

\`\`\`json title="GET bff/bootstrap → 200"
{
  "app": { "ok": true, "value": { "name": "my-app", "queries": { "…": "…" } } },
  "principal": { "ok": true, "value": { "userId": "jdoe", "name": "Jane Doe", "…": "…" } },
  "userSettings": { "ok": false, "status": 503 }
}
\`\`\`

With that answer, \`AppStore\` and \`PrincipalStore\` take their value without a request, and \`GET
api/v1/user-settings\` is sent from the browser: every part the BFF could not read — or that its answer lacks —
is fetched the usual way, all of them in parallel, and a failure of that read is handled as before. Only the
browser's own reads can fail the start-up: the \`status\` or \`error\` a part reports is never treated as a
failure.

If the request itself fails, or answers no data at all (an empty \`204\`), the start-up does not stop: a warning
is logged and it falls back to the three parallel reads — one round trip later. A failed request is also a
failed request of the client: with [\`provideAtomicNotifications()\`](/atomic-angular/integration/atomic-notifications), a \`400\`, \`403\`, \`500\`
or \`503\` shows an error toast, so a BFF that is down is visible to the user.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 590.5759999999999 423.02500000000003&#x22; width=&#x22;590.5759999999999&#x22; height=&#x22;423.02500000000003&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;Source&#x22; data-to=&#x22;Parallel&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;failed, or no data&#x22; points=&#x22;173.1820833333333,44.900000000000006 173.1820833333333,141.52499999999998 104.55699999999997,141.52499999999998 104.55699999999999,221.825&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Source&#x22; data-to=&#x22;Parts&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;answered&#x22; points=&#x22;221.25141666666664,44.900000000000006 221.25141666666664,80.9 289.87649999999996,80.9 289.87649999999996,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Parts&#x22; data-to=&#x22;Hydrate&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;ok&#x22; points=&#x22;269.6223333333333,262.47083333333336 269.6223333333333,294.725 155.978,294.725 155.978,375.02500000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Parts&#x22; data-to=&#x22;Fetch&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;not read, or missing&#x22; points=&#x22;310.1306666666666,262.47083333333336 310.1306666666666,294.725 423.775,294.725 423.775,375.02500000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Source&#x22; data-to=&#x22;Parallel&#x22; data-label=&#x22;failed, or no data&#x22;>
  <rect x=&#x22;57.556999999999974&#x22; y=&#x22;148.52499999999998&#x22; width=&#x22;93.08800000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;104.10099999999998&#x22; y=&#x22;163.67499999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>failed, or no data</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Source&#x22; data-to=&#x22;Parts&#x22; data-label=&#x22;answered&#x22;>
  <rect x=&#x22;256.87649999999996&#x22; y=&#x22;87.9&#x22; width=&#x22;65.17&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;289.46149999999994&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>answered</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Parts&#x22; data-to=&#x22;Hydrate&#x22; data-label=&#x22;ok&#x22;>
  <rect x=&#x22;140.978&#x22; y=&#x22;301.725&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;155.743&#x22; y=&#x22;316.875&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>ok</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Parts&#x22; data-to=&#x22;Fetch&#x22; data-label=&#x22;not read, or missing&#x22;>
  <rect x=&#x22;369.275&#x22; y=&#x22;301.725&#x22; width=&#x22;108.53200000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;423.541&#x22; y=&#x22;316.875&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>not read, or missing</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Source&#x22; data-label=&#x22;GET bff/bootstrap&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;125.11274999999998&#x22; y=&#x22;8&#x22; width=&#x22;144.208&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;197.21675&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>GET bff/bootstrap</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Parallel&#x22; data-label=&#x22;the three reads, in parallel&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;221.825&#x22; width=&#x22;193.11399999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;104.55699999999999&#x22; y=&#x22;240.27499999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>the three reads, in parallel</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Parts&#x22; data-label=&#x22;each part&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;289.87649999999996,161.2 350.63899999999995,221.96249999999998 289.87649999999996,282.72499999999997 229.11399999999998,221.96249999999998&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;289.87649999999996&#x22; y=&#x22;221.96249999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>each part</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Hydrate&#x22; data-label=&#x22;store.hydrate(value)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;74.982&#x22; y=&#x22;375.02500000000003&#x22; width=&#x22;161.99200000000002&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;155.978&#x22; y=&#x22;393.475&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>store.hydrate(value)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Fetch&#x22; data-label=&#x22;read from the browser, in parallel with the others&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;264.97400000000005&#x22; y=&#x22;375.02500000000003&#x22; width=&#x22;317.60199999999986&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;423.775&#x22; y=&#x22;393.475&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>read from the browser, in parallel with the others</text>
</g>
</svg>"
  chart="flowchart TD
    Source[&#x22;GET bff/bootstrap&#x22;] -- &#x22;failed, or no data&#x22; --> Parallel[&#x22;the three reads, in parallel&#x22;]
    Source -- &#x22;answered&#x22; --> Parts{&#x22;each part&#x22;}
    Parts -- &#x22;ok&#x22; --> Hydrate[&#x22;store.hydrate(value)&#x22;]
    Parts -- &#x22;not read, or missing&#x22; --> Fetch[&#x22;read from the browser, in parallel with the others&#x22;]"
/>

### Use another endpoint path, or opt in per environment [#use-another-endpoint-path-or-opt-in-per-environment]

The argument is the endpoint's path on the backend, resolved like every request of the client — relative to
its \`backendUrl\`. Since the provider is an ordinary \`EnvironmentProviders\`, an application that runs both with
and without a BFF can add it conditionally.

<CodeSample id="bootstrap-app-aggregation-path" title="A custom path, only where a BFF is deployed">
  <Lang value="angular">
    \`\`\`ts title="app.config.ts"
    import { ApplicationConfig, provideAppInitializer } from "@angular/core";
    import { bootstrapApp, provideAtomicClient, provideStartupAggregation } from "@sinequa/atomic-angular";

    import { environment } from "./environment";

    export const appConfig: ApplicationConfig = {
      providers: [
        provideAtomicClient({ app: "my-app" }),
        // GET <backendUrl>/gateway/startup — and nothing at all where there is no BFF.
        ...(environment.hasBff ? [provideStartupAggregation("gateway/startup")] : []),
        provideAppInitializer(() => bootstrapApp({ createRoutes: true })),
      ],
    };
    \`\`\`

    \`\`\`ts title="environment.ts"
    export const environment = { hasBff: true };
    \`\`\`
  </Lang>
</CodeSample>

A failing endpoint never breaks the start-up, but it delays it: the condition is what spares the backends
without BFF a failed request and an extra round trip on every start-up.

### Read the start-up data from somewhere else [#read-the-start-up-data-from-somewhere-else]

\`provideStartupAggregation()\` is a shortcut for one \`STARTUP_DATA_SOURCE\` — a function returning a
\`Promise<StartupData>\` that \`ApplicationService\` calls on every initialization: at start-up, and again after
the sign-in form or a password change. Provide the token yourself to read the data some other way: here, from
a JSON block the server inlined into \`index.html\`, which costs no request at all. The same rules apply: a part
marked \`{ ok: false }\`, or missing, is read the usual way, and a source that throws makes the start-up fall back
to the parallel reads.

The inlined data describes the session the page was rendered for, so the source reads it once and removes it:
after a sign-out and a sign-in — possibly as someone else — it throws, and the three parts are read again.

<CodeSample id="bootstrap-app-startup-source" title="Start-up data inlined in the page by the server">
  <Lang value="angular">
    \`\`\`ts title="app.config.ts"
    import { ApplicationConfig, provideAppInitializer } from "@angular/core";
    import { bootstrapApp, provideAtomicClient, STARTUP_DATA_SOURCE, StartupData } from "@sinequa/atomic-angular";

    // index.html, rendered by the server:
    // <script id="startup-data" type="application/json">{ "app": { "ok": true, "value": … }, … }<\/script>
    async function readInlinedStartupData(): Promise<StartupData> {
      const script = document.getElementById("startup-data");
      const json = script?.textContent;
      // Only valid for the first initialization: a later one may be another user's.
      script?.remove();
      // Throwing falls back to the three parallel reads.
      if (!json) throw new Error("No inlined start-up data");
      return JSON.parse(json) as StartupData;
    }

    export const appConfig: ApplicationConfig = {
      providers: [
        provideAtomicClient({ app: "my-app" }),
        { provide: STARTUP_DATA_SOURCE, useValue: readInlinedStartupData },
        provideAppInitializer(() => bootstrapApp({ createRoutes: true })),
      ],
    };
    \`\`\`
  </Lang>
</CodeSample>

A source does not have to provide every part. One that only knows the application configuration — cached from
a previous visit, say — answers the others with \`{ ok: false }\` (or leaves them out), and they are read the
usual way, in parallel:

<CodeSample id="bootstrap-app-startup-source-partial" title="A source that only provides the configuration">
  <Lang value="angular">
    \`\`\`ts title="app.config.ts"
    import { ApplicationConfig, provideAppInitializer } from "@angular/core";
    import type { CCApp } from "@sinequa/atomic";
    import { bootstrapApp, provideAtomicClient, STARTUP_DATA_SOURCE, StartupData } from "@sinequa/atomic-angular";

    async function cachedAppOnly(): Promise<StartupData> {
      const cached = sessionStorage.getItem("my-app:config");
      return {
        app: cached ? { ok: true, value: JSON.parse(cached) as CCApp } : { ok: false },
        // Not read here: both are read the usual way, together.
        principal: { ok: false },
        userSettings: { ok: false },
      };
    }

    export const appConfig: ApplicationConfig = {
      providers: [
        provideAtomicClient({ app: "my-app" }),
        { provide: STARTUP_DATA_SOURCE, useValue: cachedAppOnly },
        provideAppInitializer(() => bootstrapApp({ createRoutes: true })),
      ],
    };
    \`\`\`
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{
  createRoutes: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;Whether ApplicationService builds dynamic routes for the query's tabs after initialization.&#x22;,
  },
}"
/>

\`provideStartupAggregation(endpoint?)\` takes the endpoint's path on the backend, \`"bff/bootstrap"\` by default.
To read the start-up data some other way, provide \`STARTUP_DATA_SOURCE\` with a function returning a
\`Promise<StartupData>\`.

The promise \`bootstrapApp\` returns never rejects — it resolves \`true\` once fully initialized, \`false\` when the
user is not authenticated or an error occurred (already logged and, for a fatal error, already routed to
\`/error\`).

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A service reads globalConfig.backendUrl as undefined during bootstrap">
    Something was injected **before** \`bootstrapApp\` resolved the configuration — most often
    \`inject(ApplicationService)\` called eagerly in a factory, rather than left for \`bootstrapApp\` to inject
    internally. \`client.initializeConfig()\` must run, and set \`backendUrl\`, before any service or store that reads
    it is constructed. The deprecated \`withBootstrapApp(applicationService, options)\` signature existed for exactly
    the pattern that broke this — migrate to \`bootstrapApp(options)\` alone and let it inject \`ApplicationService\`
    itself.
  </Accordion>

  <Accordion title="A recovery hook seems to hang forever right after logout">
    An audit event fired in the moments after a logout can land on the deleted session cookie, answer 401, and
    re-trigger \`signIn()\` — signing the user back in to a login form they deliberately left. \`bootstrapApp\` refuses
    recovery for \`api/v1/audit.notify\` specifically, and for any request while a sign-in is already in flight (a
    recovery that waited on its own in-flight sign-in would never settle). Both guards are already built in; if you
    see this with a different endpoint, mark that request \`noRecovery: true\` rather than trying to special-case it
    here.
  </Accordion>

  <Accordion title="bff/bootstrap and the three usual requests all appear in the network tab">
    The aggregating request failed or answered no data — look for the warning \`Start-up aggregation failed,
    reading each part instead\` (or \`answered no data\`) in the console — and the start-up fell back to the parallel
    reads. Most often the backend does not serve the endpoint (\`404\`) or the path given to
    \`provideStartupAggregation()\` does not match it. The application works either way, only the saved round trip
    is lost — remove the provider, or add it only where a BFF is deployed.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Provide a client" href="/atomic-angular/integration/atomic-client">
    The client bootstrapApp resolves the configuration and session on.
  </Card>

  <Card title="Cross-cutting interceptors" href="/atomic-angular/integration/interceptors">
    The same recovery, for requests the client never sees.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`bootstrapApp()` is the one call most applications register as an `provideAppInitializer`: it resolves the\nauthentication mode, signs the user in, and initializes the application's stores in the right order, so no\ncomponent has to guard against a half-initialized application."},{heading:`how-it-works`,content:"Resolving `backendUrl` and the authentication mode **before** signing in is what removes a long-standing\nbootstrap race: every store or service that derives its API URL from the client's configuration is only\nconstructed *after* that resolution, so none of them can capture an unresolved backend URL. `bootstrapApp` also\nwires the client's `recoverFromUnauthorized` hook to `signIn()`, so a `401` on any of the client's own requests\nre-authenticates and replays the request once — the same recovery the HTTP interceptors provide for requests\nthe client never sees (see Cross-cutting interceptors)."},{heading:`how-it-works`,content:"Once signed in, `ApplicationService` reads what every view needs — the app configuration, the principal and\nthe user settings — **in parallel**: none depends on another's answer, only on the session, so they take one\nround trip rather than three. It then applies them to `AppStore`, `PrincipalStore` and `UserSettingsStore` in\nthat order, resetting `QueryParamsStore` between the principal and the settings. A failed read is handled\nexactly as before: the configuration and the principal stop the start-up, the settings fall back to their\ndefaults."},{heading:`how-it-works`,content:"`bootstrapApp` keeps the client's `uiLanguage` on the interface language rather than a value fixed at\nstart-up: it follows `TranslocoService.langChanges$` for as long as the application runs, which is also what\nthe request body interceptor and the `syslang`/`translocoDate` pipes read on their own side (see\nCross-cutting pipes)."},{heading:`read-the-start-up-data-in-one-request`,content:"Without it, a signed-in start-up costs three requests sent together — `GET api/v1/app`,\n`GET api/v1/principal`, `GET api/v1/user-settings`. Behind a backend-for-frontend (BFF) that makes those calls\nitself, server-side, and answers them all at once — mint-dev-server's BFF answers `GET /bff/bootstrap` —\n`provideStartupAggregation()` replaces all three with a single request. Nothing else changes in the\napplication: the stores are filled exactly as before."},{heading:`read-the-start-up-data-in-one-request`,content:`Add it only when the application is actually served behind such an endpoint. Against a Sinequa server reached
directly, it brings nothing and costs a round trip on every start-up: the request answers \`404\`, a warning is
logged, and only then do the parallel reads start. Those parallel reads are the default — they need no
provider.`},{heading:`read-the-start-up-data-in-one-request`,content:'The endpoint answers with a `StartupData`: `app`, `principal` and `userSettings`, each one a `StartupPart` — `{ "ok": true, "value": … }` when the BFF read it, `{ "ok": false, "status": … }`\nwhen it could not. Any other key — mint-dev-server\'s BFF also sends `userProfile` — is ignored: the profile is\nread when the account settings panel opens, as without the provider. Here the settings call failed on the\nserver:'},{heading:`read-the-start-up-data-in-one-request`,content:"With that answer, `AppStore` and `PrincipalStore` take their value without a request, and `GET\napi/v1/user-settings` is sent from the browser: every part the BFF could not read — or that its answer lacks —\nis fetched the usual way, all of them in parallel, and a failure of that read is handled as before. Only the\nbrowser's own reads can fail the start-up: the `status` or `error` a part reports is never treated as a\nfailure."},{heading:`read-the-start-up-data-in-one-request`,content:"If the request itself fails, or answers no data at all (an empty `204`), the start-up does not stop: a warning\nis logged and it falls back to the three parallel reads — one round trip later. A failed request is also a\nfailed request of the client: with `provideAtomicNotifications()`, a `400`, `403`, `500`\nor `503` shows an error toast, so a BFF that is down is visible to the user."},{heading:`use-another-endpoint-path-or-opt-in-per-environment`,content:"The argument is the endpoint's path on the backend, resolved like every request of the client — relative to\nits `backendUrl`. Since the provider is an ordinary `EnvironmentProviders`, an application that runs both with\nand without a BFF can add it conditionally."},{heading:`use-another-endpoint-path-or-opt-in-per-environment`,content:`A failing endpoint never breaks the start-up, but it delays it: the condition is what spares the backends
without BFF a failed request and an extra round trip on every start-up.`},{heading:`read-the-start-up-data-from-somewhere-else`,content:"`provideStartupAggregation()` is a shortcut for one `STARTUP_DATA_SOURCE` — a function returning a\n`Promise<StartupData>` that `ApplicationService` calls on every initialization: at start-up, and again after\nthe sign-in form or a password change. Provide the token yourself to read the data some other way: here, from\na JSON block the server inlined into `index.html`, which costs no request at all. The same rules apply: a part\nmarked `{ ok: false }`, or missing, is read the usual way, and a source that throws makes the start-up fall back\nto the parallel reads."},{heading:`read-the-start-up-data-from-somewhere-else`,content:`The inlined data describes the session the page was rendered for, so the source reads it once and removes it:
after a sign-out and a sign-in — possibly as someone else — it throws, and the three parts are read again.`},{heading:`read-the-start-up-data-from-somewhere-else`,content:`A source does not have to provide every part. One that only knows the application configuration — cached from
a previous visit, say — answers the others with \`{ ok: false }\` (or leaves them out), and they are read the
usual way, in parallel:`},{heading:`options`,content:`<TypeTable
  type="{
  createRoutes: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;Whether ApplicationService builds dynamic routes for the query's tabs after initialization.&#x22;,
  },
}"
/>`},{heading:`options`,content:'`provideStartupAggregation(endpoint?)` takes the endpoint\'s path on the backend, `"bff/bootstrap"` by default.\nTo read the start-up data some other way, provide `STARTUP_DATA_SOURCE` with a function returning a\n`Promise<StartupData>`.'},{heading:`options`,content:"The promise `bootstrapApp` returns never rejects — it resolves `true` once fully initialized, `false` when the\nuser is not authenticated or an error occurred (already logged and, for a fatal error, already routed to\n`/error`)."},{heading:`pitfalls`,content:"Something was injected **before** `bootstrapApp` resolved the configuration — most often\n`inject(ApplicationService)` called eagerly in a factory, rather than left for `bootstrapApp` to inject\ninternally. `client.initializeConfig()` must run, and set `backendUrl`, before any service or store that reads\nit is constructed. The deprecated `withBootstrapApp(applicationService, options)` signature existed for exactly\nthe pattern that broke this — migrate to `bootstrapApp(options)` alone and let it inject `ApplicationService`\nitself."},{heading:`pitfalls`,content:"An audit event fired in the moments after a logout can land on the deleted session cookie, answer 401, and\nre-trigger `signIn()` — signing the user back in to a login form they deliberately left. `bootstrapApp` refuses\nrecovery for `api/v1/audit.notify` specifically, and for any request while a sign-in is already in flight (a\nrecovery that waited on its own in-flight sign-in would never settle). Both guards are already built in; if you\nsee this with a different endpoint, mark that request `noRecovery: true` rather than trying to special-case it\nhere."},{heading:`pitfalls`,content:"The aggregating request failed or answered no data — look for the warning `Start-up aggregation failed,\nreading each part instead` (or `answered no data`) in the console — and the start-up fell back to the parallel\nreads. Most often the backend does not serve the endpoint (`404`) or the path given to\n`provideStartupAggregation()` does not match it. The application works either way, only the saved round trip\nis lost — remove the provider, or add it only where a BFF is deployed."},{heading:`whats-next`,content:`The client bootstrapApp resolves the configuration and session on.`},{heading:`whats-next`,content:`The same recovery, for requests the client never sees.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`read-the-start-up-data-in-one-request`,content:`Read the start-up data in one request`},{id:`use-another-endpoint-path-or-opt-in-per-environment`,content:`Use another endpoint path, or opt in per environment`},{id:`read-the-start-up-data-from-somewhere-else`,content:`Read the start-up data from somewhere else`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#read-the-start-up-data-in-one-request`,title:(0,n.jsx)(n.Fragment,{children:`Read the start-up data in one request`})},{depth:3,url:`#use-another-endpoint-path-or-opt-in-per-environment`,title:(0,n.jsx)(n.Fragment,{children:`Use another endpoint path, or opt in per environment`})},{depth:3,url:`#read-the-start-up-data-from-somewhere-else`,title:(0,n.jsx)(n.Fragment,{children:`Read the start-up data from somewhere else`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`bootstrapApp()`}),` is the one call most applications register as an `,(0,n.jsx)(t.code,{children:`provideAppInitializer`}),`: it resolves the
authentication mode, signs the user in, and initializes the application's stores in the right order, so no
component has to guard against a half-initialized application.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`bootstrap-app-basic`,title:`Registered as an application initializer`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`app.config.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ApplicationConfig, provideAppInitializer } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { bootstrapApp, provideAtomicClient } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` appConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ApplicationConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  providers: [`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    provideAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ app: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"my-app"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }),`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    provideAppInitializer`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` bootstrapApp`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ createRoutes: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` })),`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ],`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`};`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 570.3702499999999 658.3" width="570.3702499999999" height="658.3" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="Init" data-to="Config" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="195.7,44.900000000000006 195.7,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Config" data-to="ErrorPage" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="failed" points="133.13333333333333,129.8 133.13333333333333,234.10000000000002 48.44533333333334,234.10000000000002 48.44533333333334,577.4 135.5688333333333,577.4 135.5688333333333,601.4" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Config" data-to="Recovery" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="ok" points="258.26666666666665,129.8 258.26666666666665,165.8 298.19924999999995,165.8 298.19924999999995,246.10000000000002" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Recovery" data-to="SignIn" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="298.19924999999995,283 298.19924999999995,331" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="SignIn" data-to="Done1" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="not authenticated" points="284.0445833333333,367.9 284.0445833333333,424.20000000000005 180.23224999999996,424.20000000000005 180.23224999999996,504.5" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="SignIn" data-to="AppInit" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="authenticated" points="312.35391666666663,367.9 312.35391666666663,379.9000000000001 416.16624999999993,379.9000000000001 416.16624999999993,460.20000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="AppInit" data-to="ErrorPage" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="failed" points="367.43158333333326,497.1 367.43158333333326,533.1 348.50158333333326,533.1 348.50158333333326,577.4 183.39116666666663,577.4 183.39116666666663,601.4" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="AppInit" data-to="Done2" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="ok" points="464.90091666666655,497.1 464.9009166666666,601.4" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Config" data-to="ErrorPage" data-label="failed">
  <rect x="26.945333333333338" y="540.1" width="42.598" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="48.24433333333334" y="555.25" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">failed</text>
</g>
<g class="edge-label" data-from="Config" data-to="Recovery" data-label="ok">
  <rect x="283.19924999999995" y="172.8" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="297.96424999999994" y="187.95000000000002" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">ok</text>
</g>
<g class="edge-label" data-from="SignIn" data-to="Done1" data-label="not authenticated">
  <rect x="131.73224999999996" y="431.20000000000005" width="96.65200000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="180.05825" y="446.35" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">not authenticated</text>
</g>
<g class="edge-label" data-from="SignIn" data-to="AppInit" data-label="authenticated">
  <rect x="375.66624999999993" y="386.9000000000001" width="80.61400000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="415.97324999999995" y="402.05000000000007" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">authenticated</text>
</g>
<g class="edge-label" data-from="AppInit" data-to="ErrorPage" data-label="failed">
  <rect x="327.00158333333326" y="540.1" width="42.598" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="348.30058333333324" y="555.25" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">failed</text>
</g>
<g class="edge-label" data-from="AppInit" data-to="Done2" data-label="ok">
  <rect x="449.9009166666666" y="540.1" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="464.6659166666666" y="555.25" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">ok</text>
</g>
<g class="node" data-id="Init" data-label="provideAppInitializer" data-shape="rectangle">
  <rect x="113.22199999999998" y="8" width="164.95600000000002" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="195.7" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">provideAppInitializer</text>
</g>
<g class="node" data-id="Config" data-label="client.initializeConfig() — resolves backendUrl + authMode" data-shape="rectangle">
  <rect x="8" y="92.9" width="375.4" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="195.7" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">client.initializeConfig() — resolves backendUrl + authMode</text>
</g>
<g class="node" data-id="ErrorPage" data-label="navigate to /error" data-shape="rectangle">
  <rect x="87.74649999999995" y="601.4" width="143.467" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="159.47999999999996" y="619.85" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">navigate to /error</text>
</g>
<g class="node" data-id="Recovery" data-label="wire client.config.auth.recoverFromUnauthorized to signIn()" data-shape="rectangle">
  <rect x="104.20075000000003" y="246.10000000000002" width="387.99699999999984" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="298.19924999999995" y="264.55" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">wire client.config.auth.recoverFromUnauthorized to signIn()</text>
</g>
<g class="node" data-id="SignIn" data-label="signIn()" data-shape="rectangle">
  <rect x="255.73524999999995" y="331" width="84.928" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="298.19924999999995" y="349.45" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">signIn()</text>
</g>
<g class="node" data-id="Done1" data-label="resolve(false)" data-shape="rectangle">
  <rect x="118.50224999999996" y="504.5" width="123.46000000000001" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="180.23224999999996" y="522.95" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">resolve(false)</text>
</g>
<g class="node" data-id="AppInit" data-label="ApplicationService.initialize(createRoutes)" data-shape="rectangle">
  <rect x="269.96225" y="460.20000000000005" width="292.4079999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="416.16624999999993" y="478.65000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">ApplicationService.initialize(createRoutes)</text>
</g>
<g class="node" data-id="Done2" data-label="resolve(true)" data-shape="rectangle">
  <rect x="405.3939166666666" y="601.4" width="119.01400000000001" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="464.9009166666666" y="619.85" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">resolve(true)</text>
</g>
</svg>`,chart:`flowchart TD
    Init["provideAppInitializer"] --> Config["client.initializeConfig() — resolves backendUrl + authMode"]
    Config -- "failed" --> ErrorPage["navigate to /error"]
    Config -- "ok" --> Recovery["wire client.config.auth.recoverFromUnauthorized to signIn()"]
    Recovery --> SignIn["signIn()"]
    SignIn -- "not authenticated" --> Done1["resolve(false)"]
    SignIn -- "authenticated" --> AppInit["ApplicationService.initialize(createRoutes)"]
    AppInit -- "failed" --> ErrorPage
    AppInit -- "ok" --> Done2["resolve(true)"]`}),`
`,(0,n.jsxs)(t.p,{children:[`Resolving `,(0,n.jsx)(t.code,{children:`backendUrl`}),` and the authentication mode `,(0,n.jsx)(t.strong,{children:`before`}),` signing in is what removes a long-standing
bootstrap race: every store or service that derives its API URL from the client's configuration is only
constructed `,(0,n.jsx)(t.em,{children:`after`}),` that resolution, so none of them can capture an unresolved backend URL. `,(0,n.jsx)(t.code,{children:`bootstrapApp`}),` also
wires the client's `,(0,n.jsx)(t.code,{children:`recoverFromUnauthorized`}),` hook to `,(0,n.jsx)(t.code,{children:`signIn()`}),`, so a `,(0,n.jsx)(t.code,{children:`401`}),` on any of the client's own requests
re-authenticates and replays the request once — the same recovery the HTTP interceptors provide for requests
the client never sees (see `,(0,n.jsx)(t.a,{href:`/atomic-angular/integration/interceptors`,children:`Cross-cutting interceptors`}),`).`]}),`
`,(0,n.jsxs)(t.p,{children:[`Once signed in, `,(0,n.jsx)(t.code,{children:`ApplicationService`}),` reads what every view needs — the app configuration, the principal and
the user settings — `,(0,n.jsx)(t.strong,{children:`in parallel`}),`: none depends on another's answer, only on the session, so they take one
round trip rather than three. It then applies them to `,(0,n.jsx)(t.code,{children:`AppStore`}),`, `,(0,n.jsx)(t.code,{children:`PrincipalStore`}),` and `,(0,n.jsx)(t.code,{children:`UserSettingsStore`}),` in
that order, resetting `,(0,n.jsx)(t.code,{children:`QueryParamsStore`}),` between the principal and the settings. A failed read is handled
exactly as before: the configuration and the principal stop the start-up, the settings fall back to their
defaults.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`bootstrapApp`}),` keeps the client's `,(0,n.jsx)(t.code,{children:`uiLanguage`}),` on the interface language rather than a value fixed at
start-up: it follows `,(0,n.jsx)(t.code,{children:`TranslocoService.langChanges$`}),` for as long as the application runs, which is also what
the request body interceptor and the `,(0,n.jsx)(t.code,{children:`syslang`}),`/`,(0,n.jsx)(t.code,{children:`translocoDate`}),` pipes read on their own side (see
`,(0,n.jsx)(t.a,{href:`/atomic-angular/integration/pipes`,children:`Cross-cutting pipes`}),`).`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`read-the-start-up-data-in-one-request`,children:`Read the start-up data in one request`}),`
`,(0,n.jsxs)(t.p,{children:[`Without it, a signed-in start-up costs three requests sent together — `,(0,n.jsx)(t.code,{children:`GET api/v1/app`}),`,
`,(0,n.jsx)(t.code,{children:`GET api/v1/principal`}),`, `,(0,n.jsx)(t.code,{children:`GET api/v1/user-settings`}),`. Behind a backend-for-frontend (BFF) that makes those calls
itself, server-side, and answers them all at once — mint-dev-server's BFF answers `,(0,n.jsx)(t.code,{children:`GET /bff/bootstrap`}),` —
`,(0,n.jsx)(t.code,{children:`provideStartupAggregation()`}),` replaces all three with a single request. Nothing else changes in the
application: the stores are filled exactly as before.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Add it only when the application is actually served behind such an endpoint. Against a Sinequa server reached
directly, it brings nothing and costs a round trip on every start-up: the request answers `,(0,n.jsx)(t.code,{children:`404`}),`, a warning is
logged, and only then do the parallel reads start. Those parallel reads are the default — they need no
provider.`]}),`
`,(0,n.jsx)(s,{id:`bootstrap-app-aggregation`,title:`One request for configuration, principal and settings`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`app.config.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ApplicationConfig, provideAppInitializer } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { bootstrapApp, provideAtomicClient, provideStartupAggregation } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` appConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ApplicationConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  providers: [`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    provideAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ app: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"my-app"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }),`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // Defaults to "bff/bootstrap" on the backend.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    provideStartupAggregation`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(),`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    provideAppInitializer`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` bootstrapApp`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ createRoutes: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` })),`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ],`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`};`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`The endpoint answers with a `,(0,n.jsx)(t.code,{children:`StartupData`}),`: `,(0,n.jsx)(t.code,{children:`app`}),`, `,(0,n.jsx)(t.code,{children:`principal`}),` and `,(0,n.jsx)(t.code,{children:`userSettings`}),`, each one a `,(0,n.jsx)(t.code,{children:`StartupPart`}),` — `,(0,n.jsx)(t.code,{children:`{ "ok": true, "value": … }`}),` when the BFF read it, `,(0,n.jsx)(t.code,{children:`{ "ok": false, "status": … }`}),`
when it could not. Any other key — mint-dev-server's BFF also sends `,(0,n.jsx)(t.code,{children:`userProfile`}),` — is ignored: the profile is
read when the account settings panel opens, as without the provider. Here the settings call failed on the
server:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`GET bff/bootstrap → 200`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`  "app"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"ok"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"value"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"name"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"my-app"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"queries"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"…"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"…"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` } } },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`  "principal"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"ok"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"value"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"userId"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"jdoe"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"name"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Jane Doe"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"…"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"…"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` } },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`  "userSettings"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"ok"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"status"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`503`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`With that answer, `,(0,n.jsx)(t.code,{children:`AppStore`}),` and `,(0,n.jsx)(t.code,{children:`PrincipalStore`}),` take their value without a request, and `,(0,n.jsx)(t.code,{children:`GET api/v1/user-settings`}),` is sent from the browser: every part the BFF could not read — or that its answer lacks —
is fetched the usual way, all of them in parallel, and a failure of that read is handled as before. Only the
browser's own reads can fail the start-up: the `,(0,n.jsx)(t.code,{children:`status`}),` or `,(0,n.jsx)(t.code,{children:`error`}),` a part reports is never treated as a
failure.`]}),`
`,(0,n.jsxs)(t.p,{children:[`If the request itself fails, or answers no data at all (an empty `,(0,n.jsx)(t.code,{children:`204`}),`), the start-up does not stop: a warning
is logged and it falls back to the three parallel reads — one round trip later. A failed request is also a
failed request of the client: with `,(0,n.jsx)(t.a,{href:`/atomic-angular/integration/atomic-notifications`,children:(0,n.jsx)(t.code,{children:`provideAtomicNotifications()`})}),`, a `,(0,n.jsx)(t.code,{children:`400`}),`, `,(0,n.jsx)(t.code,{children:`403`}),`, `,(0,n.jsx)(t.code,{children:`500`}),`
or `,(0,n.jsx)(t.code,{children:`503`}),` shows an error toast, so a BFF that is down is visible to the user.`]}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 590.5759999999999 423.02500000000003" width="590.5759999999999" height="423.02500000000003" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="Source" data-to="Parallel" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="failed, or no data" points="173.1820833333333,44.900000000000006 173.1820833333333,141.52499999999998 104.55699999999997,141.52499999999998 104.55699999999999,221.825" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Source" data-to="Parts" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="answered" points="221.25141666666664,44.900000000000006 221.25141666666664,80.9 289.87649999999996,80.9 289.87649999999996,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Parts" data-to="Hydrate" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="ok" points="269.6223333333333,262.47083333333336 269.6223333333333,294.725 155.978,294.725 155.978,375.02500000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Parts" data-to="Fetch" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="not read, or missing" points="310.1306666666666,262.47083333333336 310.1306666666666,294.725 423.775,294.725 423.775,375.02500000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Source" data-to="Parallel" data-label="failed, or no data">
  <rect x="57.556999999999974" y="148.52499999999998" width="93.08800000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="104.10099999999998" y="163.67499999999998" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">failed, or no data</text>
</g>
<g class="edge-label" data-from="Source" data-to="Parts" data-label="answered">
  <rect x="256.87649999999996" y="87.9" width="65.17" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="289.46149999999994" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">answered</text>
</g>
<g class="edge-label" data-from="Parts" data-to="Hydrate" data-label="ok">
  <rect x="140.978" y="301.725" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="155.743" y="316.875" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">ok</text>
</g>
<g class="edge-label" data-from="Parts" data-to="Fetch" data-label="not read, or missing">
  <rect x="369.275" y="301.725" width="108.53200000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="423.541" y="316.875" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">not read, or missing</text>
</g>
<g class="node" data-id="Source" data-label="GET bff/bootstrap" data-shape="rectangle">
  <rect x="125.11274999999998" y="8" width="144.208" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="197.21675" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">GET bff/bootstrap</text>
</g>
<g class="node" data-id="Parallel" data-label="the three reads, in parallel" data-shape="rectangle">
  <rect x="8" y="221.825" width="193.11399999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="104.55699999999999" y="240.27499999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">the three reads, in parallel</text>
</g>
<g class="node" data-id="Parts" data-label="each part" data-shape="diamond">
  <polygon points="289.87649999999996,161.2 350.63899999999995,221.96249999999998 289.87649999999996,282.72499999999997 229.11399999999998,221.96249999999998" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="289.87649999999996" y="221.96249999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">each part</text>
</g>
<g class="node" data-id="Hydrate" data-label="store.hydrate(value)" data-shape="rectangle">
  <rect x="74.982" y="375.02500000000003" width="161.99200000000002" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="155.978" y="393.475" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">store.hydrate(value)</text>
</g>
<g class="node" data-id="Fetch" data-label="read from the browser, in parallel with the others" data-shape="rectangle">
  <rect x="264.97400000000005" y="375.02500000000003" width="317.60199999999986" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="423.775" y="393.475" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">read from the browser, in parallel with the others</text>
</g>
</svg>`,chart:`flowchart TD
    Source["GET bff/bootstrap"] -- "failed, or no data" --> Parallel["the three reads, in parallel"]
    Source -- "answered" --> Parts{"each part"}
    Parts -- "ok" --> Hydrate["store.hydrate(value)"]
    Parts -- "not read, or missing" --> Fetch["read from the browser, in parallel with the others"]`}),`
`,(0,n.jsx)(t.h3,{id:`use-another-endpoint-path-or-opt-in-per-environment`,children:`Use another endpoint path, or opt in per environment`}),`
`,(0,n.jsxs)(t.p,{children:[`The argument is the endpoint's path on the backend, resolved like every request of the client — relative to
its `,(0,n.jsx)(t.code,{children:`backendUrl`}),`. Since the provider is an ordinary `,(0,n.jsx)(t.code,{children:`EnvironmentProviders`}),`, an application that runs both with
and without a BFF can add it conditionally.`]}),`
`,(0,n.jsx)(s,{id:`bootstrap-app-aggregation-path`,title:`A custom path, only where a BFF is deployed`,children:(0,n.jsxs)(c,{value:`angular`,children:[(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`app.config.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ApplicationConfig, provideAppInitializer } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { bootstrapApp, provideAtomicClient, provideStartupAggregation } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { environment } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "./environment"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` appConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ApplicationConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  providers: [`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    provideAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ app: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"my-app"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }),`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // GET <backendUrl>/gateway/startup — and nothing at all where there is no BFF.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    ...`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(environment.hasBff `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`?`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`provideStartupAggregation`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"gateway/startup"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`)] `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` []),`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    provideAppInitializer`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` bootstrapApp`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ createRoutes: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` })),`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ],`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`};`})})]})})}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`environment.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` environment`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { hasBff: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` };`})]})})})})]})}),`
`,(0,n.jsx)(t.p,{children:`A failing endpoint never breaks the start-up, but it delays it: the condition is what spares the backends
without BFF a failed request and an extra round trip on every start-up.`}),`
`,(0,n.jsx)(t.h3,{id:`read-the-start-up-data-from-somewhere-else`,children:`Read the start-up data from somewhere else`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`provideStartupAggregation()`}),` is a shortcut for one `,(0,n.jsx)(t.code,{children:`STARTUP_DATA_SOURCE`}),` — a function returning a
`,(0,n.jsx)(t.code,{children:`Promise<StartupData>`}),` that `,(0,n.jsx)(t.code,{children:`ApplicationService`}),` calls on every initialization: at start-up, and again after
the sign-in form or a password change. Provide the token yourself to read the data some other way: here, from
a JSON block the server inlined into `,(0,n.jsx)(t.code,{children:`index.html`}),`, which costs no request at all. The same rules apply: a part
marked `,(0,n.jsx)(t.code,{children:`{ ok: false }`}),`, or missing, is read the usual way, and a source that throws makes the start-up fall back
to the parallel reads.`]}),`
`,(0,n.jsx)(t.p,{children:`The inlined data describes the session the page was rendered for, so the source reads it once and removes it:
after a sign-out and a sign-in — possibly as someone else — it throws, and the three parts are read again.`}),`
`,(0,n.jsx)(s,{id:`bootstrap-app-startup-source`,title:`Start-up data inlined in the page by the server`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`app.config.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ApplicationConfig, provideAppInitializer } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { bootstrapApp, provideAtomicClient, STARTUP_DATA_SOURCE, StartupData } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// index.html, rendered by the server:`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// <script id="startup-data" type="application/json">{ "app": { "ok": true, "value": … }, … }<\/script>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` function`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` readInlinedStartupData`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Promise`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`StartupData`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`> {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` script`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` document.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`getElementById`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"startup-data"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` json`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` script?.textContent;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // Only valid for the first initialization: a later one may be another user's.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  script?.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`remove`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // Throwing falls back to the three parallel reads.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`!`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`json) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`throw`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` new`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Error`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"No inlined start-up data"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` JSON`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`parse`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(json) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`as`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` StartupData`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` appConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ApplicationConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  providers: [`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    provideAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ app: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"my-app"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }),`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    { provide: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`STARTUP_DATA_SOURCE`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, useValue: readInlinedStartupData },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    provideAppInitializer`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` bootstrapApp`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ createRoutes: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` })),`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ],`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`};`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`A source does not have to provide every part. One that only knows the application configuration — cached from
a previous visit, say — answers the others with `,(0,n.jsx)(t.code,{children:`{ ok: false }`}),` (or leaves them out), and they are read the
usual way, in parallel:`]}),`
`,(0,n.jsx)(s,{id:`bootstrap-app-startup-source-partial`,title:`A source that only provides the configuration`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`app.config.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ApplicationConfig, provideAppInitializer } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { CCApp } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { bootstrapApp, provideAtomicClient, STARTUP_DATA_SOURCE, StartupData } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` function`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` cachedAppOnly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Promise`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`StartupData`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`> {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` cached`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` sessionStorage.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`getItem`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"my-app:config"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    app: cached `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`?`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ok: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, value: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`JSON`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`parse`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(cached) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`as`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` CCApp`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ok: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // Not read here: both are read the usual way, together.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    principal: { ok: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    userSettings: { ok: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  };`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` appConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ApplicationConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  providers: [`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    provideAtomicClient`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ app: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"my-app"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }),`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    { provide: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`STARTUP_DATA_SOURCE`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, useValue: cachedAppOnly },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    provideAppInitializer`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` bootstrapApp`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ createRoutes: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` })),`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ],`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`};`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{createRoutes:{type:`boolean`,default:`true`,description:`Whether ApplicationService builds dynamic routes for the query's tabs after initialization.`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`provideStartupAggregation(endpoint?)`}),` takes the endpoint's path on the backend, `,(0,n.jsx)(t.code,{children:`"bff/bootstrap"`}),` by default.
To read the start-up data some other way, provide `,(0,n.jsx)(t.code,{children:`STARTUP_DATA_SOURCE`}),` with a function returning a
`,(0,n.jsx)(t.code,{children:`Promise<StartupData>`}),`.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The promise `,(0,n.jsx)(t.code,{children:`bootstrapApp`}),` returns never rejects — it resolves `,(0,n.jsx)(t.code,{children:`true`}),` once fully initialized, `,(0,n.jsx)(t.code,{children:`false`}),` when the
user is not authenticated or an error occurred (already logged and, for a fatal error, already routed to
`,(0,n.jsx)(t.code,{children:`/error`}),`).`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`A service reads globalConfig.backendUrl as undefined during bootstrap`,children:(0,n.jsxs)(t.p,{children:[`Something was injected `,(0,n.jsx)(t.strong,{children:`before`}),` `,(0,n.jsx)(t.code,{children:`bootstrapApp`}),` resolved the configuration — most often
`,(0,n.jsx)(t.code,{children:`inject(ApplicationService)`}),` called eagerly in a factory, rather than left for `,(0,n.jsx)(t.code,{children:`bootstrapApp`}),` to inject
internally. `,(0,n.jsx)(t.code,{children:`client.initializeConfig()`}),` must run, and set `,(0,n.jsx)(t.code,{children:`backendUrl`}),`, before any service or store that reads
it is constructed. The deprecated `,(0,n.jsx)(t.code,{children:`withBootstrapApp(applicationService, options)`}),` signature existed for exactly
the pattern that broke this — migrate to `,(0,n.jsx)(t.code,{children:`bootstrapApp(options)`}),` alone and let it inject `,(0,n.jsx)(t.code,{children:`ApplicationService`}),`
itself.`]})}),(0,n.jsx)(r,{title:`A recovery hook seems to hang forever right after logout`,children:(0,n.jsxs)(t.p,{children:[`An audit event fired in the moments after a logout can land on the deleted session cookie, answer 401, and
re-trigger `,(0,n.jsx)(t.code,{children:`signIn()`}),` — signing the user back in to a login form they deliberately left. `,(0,n.jsx)(t.code,{children:`bootstrapApp`}),` refuses
recovery for `,(0,n.jsx)(t.code,{children:`api/v1/audit.notify`}),` specifically, and for any request while a sign-in is already in flight (a
recovery that waited on its own in-flight sign-in would never settle). Both guards are already built in; if you
see this with a different endpoint, mark that request `,(0,n.jsx)(t.code,{children:`noRecovery: true`}),` rather than trying to special-case it
here.`]})}),(0,n.jsx)(r,{title:`bff/bootstrap and the three usual requests all appear in the network tab`,children:(0,n.jsxs)(t.p,{children:[`The aggregating request failed or answered no data — look for the warning `,(0,n.jsx)(t.code,{children:`Start-up aggregation failed, reading each part instead`}),` (or `,(0,n.jsx)(t.code,{children:`answered no data`}),`) in the console — and the start-up fell back to the parallel
reads. Most often the backend does not serve the endpoint (`,(0,n.jsx)(t.code,{children:`404`}),`) or the path given to
`,(0,n.jsx)(t.code,{children:`provideStartupAggregation()`}),` does not match it. The application works either way, only the saved round trip
is lost — remove the provider, or add it only where a BFF is deployed.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`Provide a client`,href:`/atomic-angular/integration/atomic-client`,children:(0,n.jsx)(t.p,{children:`The client bootstrapApp resolves the configuration and session on.`})}),(0,n.jsx)(a,{title:`Cross-cutting interceptors`,href:`/atomic-angular/integration/interceptors`,children:(0,n.jsx)(t.p,{children:`The same recovery, for requests the client never sees.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};