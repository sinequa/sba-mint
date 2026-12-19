import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Theme`,description:`Register one or more color themes at bootstrap, then switch a scope between them (and between light/dark) at runtime through ThemeStore.`,icon:`Palette`},i=`

A theme is a named set of CSS custom properties — one value per color role (\`primary\`, \`background\`,
\`destructive\`, …), in a light and a dark variant. \`ThemeStore\` holds every registered theme and, for each
**scope** you define, which one is currently active and in which mode.

<Callout title="Concept — scope">
  A scope is just a string key you choose (\`"application"\`, \`"main"\`, the id of a panel) — \`ThemeStore\` keeps one
  independent theme/dark-mode pair per scope, so nesting or coexisting themes is a matter of using different scope
  names, not a feature you configure.
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="theme-bootstrap" title="Register a theme and apply it to the whole page">
  <Lang value="angular">
    \`\`\`ts title="main.ts"
    import { bootstrapApplication } from "@angular/platform-browser";
    import { withThemeBodyHook, withThemes, type Theme } from "@sinequa/atomic-angular";
    import { AppComponent } from "./app.component";
    import { appConfig } from "./app.config";

    // A theme repeats every color role of the built-in "Default" theme (see the
    // exported \`Theme\` type) — only \`primary\` is shown here for brevity.
    const THEMES = [{ name: "Ruby", colors: { primary: "0 84% 45%" } }] as unknown as Theme[];

    bootstrapApplication(AppComponent, appConfig)
      .then((app) => withThemes(app, THEMES))
      .then((app) => withThemeBodyHook(app, { scope: "application", theme: "Ruby" }))
      .catch((err) => console.error(err));
    \`\`\`
  </Lang>
</CodeSample>

Exporting \`THEMES\` from its own file is worth doing as soon as a theme carries more than a couple of colors —
a full color set is a large literal, and keeping it out of \`app.config.ts\` keeps the bootstrap file readable.

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 593.2479999999998 797.9999999999999&#x22; width=&#x22;593.2479999999998&#x22; height=&#x22;797.9999999999999&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;Themes&#x22; data-to=&#x22;Registry&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;withThemes(app, THEMES)&#x22; points=&#x22;302.9224999999999,44.900000000000006 302.9224999999999,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Registry&#x22; data-to=&#x22;Store&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;read by&#x22; points=&#x22;302.9224999999999,198.10000000000002 302.9224999999999,314.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Store&#x22; data-to=&#x22;Vars&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;processCssVars()&#x22; points=&#x22;302.9224999999999,351.3 302.9224999999999,467.6000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Vars&#x22; data-to=&#x22;BodyHook&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;scopes()[scope]&#x22; points=&#x22;275.1828333333332,504.50000000000006 275.1828333333332,516.5 151.61049999999994,516.5 151.61049999999994,596.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Vars&#x22; data-to=&#x22;Provider&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;scopes()[scope]&#x22; points=&#x22;330.66216666666656,504.50000000000006 330.66216666666656,516.5 454.23449999999985,516.5 454.23449999999985,596.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;BodyHook&#x22; data-to=&#x22;Body&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;applyThemeToNativeElement&#x22; points=&#x22;151.61049999999994,633.6999999999999 151.61049999999994,749.9999999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Provider&#x22; data-to=&#x22;Host&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;applyThemeToNativeElement&#x22; points=&#x22;454.23449999999985,633.6999999999999 454.23449999999985,749.9999999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Themes&#x22; data-to=&#x22;Registry&#x22; data-label=&#x22;withThemes(app, THEMES)&#x22;>
  <rect x=&#x22;229.92249999999987&#x22; y=&#x22;87.9&#x22; width=&#x22;145.954&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;302.8994999999999&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>withThemes(app, THEMES)</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Registry&#x22; data-to=&#x22;Store&#x22; data-label=&#x22;read by&#x22;>
  <rect x=&#x22;275.9224999999999&#x22; y=&#x22;241.1&#x22; width=&#x22;53.884&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;302.8644999999999&#x22; y=&#x22;256.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>read by</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Store&#x22; data-to=&#x22;Vars&#x22; data-label=&#x22;processCssVars()&#x22;>
  <rect x=&#x22;249.4224999999999&#x22; y=&#x22;394.30000000000007&#x22; width=&#x22;106.75000000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;302.7974999999999&#x22; y=&#x22;409.45000000000005&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>processCssVars()</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Vars&#x22; data-to=&#x22;BodyHook&#x22; data-label=&#x22;scopes()[scope]&#x22;>
  <rect x=&#x22;104.11049999999994&#x22; y=&#x22;523.5&#x22; width=&#x22;94.87&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;151.54549999999995&#x22; y=&#x22;538.65&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>scopes()[scope]</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Vars&#x22; data-to=&#x22;Provider&#x22; data-label=&#x22;scopes()[scope]&#x22;>
  <rect x=&#x22;406.73449999999985&#x22; y=&#x22;523.5&#x22; width=&#x22;94.87&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;454.16949999999986&#x22; y=&#x22;538.65&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>scopes()[scope]</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;BodyHook&#x22; data-to=&#x22;Body&#x22; data-label=&#x22;applyThemeToNativeElement&#x22;>
  <rect x=&#x22;73.61049999999993&#x22; y=&#x22;676.6999999999999&#x22; width=&#x22;155.458&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;151.33949999999993&#x22; y=&#x22;691.8499999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>applyThemeToNativeElement</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Provider&#x22; data-to=&#x22;Host&#x22; data-label=&#x22;applyThemeToNativeElement&#x22;>
  <rect x=&#x22;376.23449999999985&#x22; y=&#x22;676.6999999999999&#x22; width=&#x22;155.458&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;453.96349999999984&#x22; y=&#x22;691.8499999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>applyThemeToNativeElement</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Themes&#x22; data-label=&#x22;THEMES array&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;236.00549999999987&#x22; y=&#x22;8&#x22; width=&#x22;133.834&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;302.9224999999999&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>THEMES array</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Registry&#x22; data-label=&#x22;module-level THEMES (utils/theme-registry)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;155.23649999999998&#x22; y=&#x22;161.2&#x22; width=&#x22;295.37199999999984&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;302.9224999999999&#x22; y=&#x22;179.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>module-level THEMES (utils/theme-registry)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Store&#x22; data-label=&#x22;ThemeStore.setCurrentTheme()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;188.58149999999992&#x22; y=&#x22;314.40000000000003&#x22; width=&#x22;228.68199999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;302.9224999999999&#x22; y=&#x22;332.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>ThemeStore.setCurrentTheme()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Vars&#x22; data-label=&#x22;CssVars { light, dark }&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;219.70349999999985&#x22; y=&#x22;467.6000000000001&#x22; width=&#x22;166.43800000000005&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;302.9224999999999&#x22; y=&#x22;486.05000000000007&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>CssVars { light, dark }</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;BodyHook&#x22; data-label=&#x22;withThemeBodyHook — scope 'application'&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;596.8&#x22; width=&#x22;287.2209999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;151.61049999999994&#x22; y=&#x22;615.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>withThemeBodyHook — scope &#39;application&#39;</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Provider&#x22; data-label=&#x22;ThemeProviderDirective — any scope&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;323.2209999999999&#x22; y=&#x22;596.8&#x22; width=&#x22;262.02699999999993&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;454.23449999999985&#x22; y=&#x22;615.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>ThemeProviderDirective — any scope</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Body&#x22; data-label=&#x22;document.body&#x22; data-shape=&#x22;subroutine&#x22;>
  <rect x=&#x22;86.17549999999994&#x22; y=&#x22;749.9999999999999&#x22; width=&#x22;130.87&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;94.17549999999994&#x22; y1=&#x22;749.9999999999999&#x22; x2=&#x22;94.17549999999994&#x22; y2=&#x22;786.8999999999999&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;209.04549999999995&#x22; y1=&#x22;749.9999999999999&#x22; x2=&#x22;209.04549999999995&#x22; y2=&#x22;786.8999999999999&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;151.61049999999994&#x22; y=&#x22;768.4499999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>document.body</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Host&#x22; data-label=&#x22;directive's host element&#x22; data-shape=&#x22;subroutine&#x22;>
  <rect x=&#x22;365.08749999999986&#x22; y=&#x22;749.9999999999999&#x22; width=&#x22;178.29399999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;373.08749999999986&#x22; y1=&#x22;749.9999999999999&#x22; x2=&#x22;373.08749999999986&#x22; y2=&#x22;786.8999999999999&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;535.3814999999998&#x22; y1=&#x22;749.9999999999999&#x22; x2=&#x22;535.3814999999998&#x22; y2=&#x22;786.8999999999999&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;454.23449999999985&#x22; y=&#x22;768.4499999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>directive&#39;s host element</text>
</g>
</svg>"
  chart="flowchart TD
    Themes[&#x22;THEMES array&#x22;] -- &#x22;withThemes(app, THEMES)&#x22; --> Registry[&#x22;module-level THEMES (utils/theme-registry)&#x22;]
    Registry -- &#x22;read by&#x22; --> Store[&#x22;ThemeStore.setCurrentTheme()&#x22;]
    Store -- &#x22;processCssVars()&#x22; --> Vars[&#x22;CssVars { light, dark }&#x22;]
    Vars -- &#x22;scopes()[scope]&#x22; --> BodyHook[&#x22;withThemeBodyHook — scope 'application'&#x22;]
    Vars -- &#x22;scopes()[scope]&#x22; --> Provider[&#x22;ThemeProviderDirective — any scope&#x22;]
    BodyHook -- &#x22;applyThemeToNativeElement&#x22; --> Body[[&#x22;document.body&#x22;]]
    Provider -- &#x22;applyThemeToNativeElement&#x22; --> Host[[&#x22;directive's host element&#x22;]]"
/>

\`withThemes()\` pushes your themes into a module-level array read by \`ThemeStore\` — it does nothing else, and
order relative to \`withThemeBodyHook()\` matters: the hook reads that array through \`setCurrentTheme()\`, so it
must run after \`withThemes()\` in the bootstrap chain. \`withThemeBodyHook()\` is the one integration that targets
\`document.body\` directly, through the fixed scope name \`"application"\` (or whatever \`scope\` you pass it) —
every other scope is applied through \`[themeProvider]\` on a specific element instead (see
[ThemeProvider](/atomic-angular/theming-and-shell/theme-provider)).

## Options [#options]

<TypeTable
  type="{
  &#x22;loadDefaultTheme(scope, darkMode?)&#x22;: {
    type: &#x22;(scope: string, darkMode?: boolean) => void&#x22;,
    description: 'Shortcut for setCurrentTheme(scope, &#x22;Default&#x22;, darkMode).',
  },
  &#x22;setCurrentTheme(scope, themeName, darkMode?)&#x22;: {
    type: &#x22;(scope: string, themeName: string, darkMode?: boolean) => void&#x22;,
    description: &#x22;Switches the scope's active theme. Omitted darkMode keeps the scope's current mode, or false for a new scope.&#x22;,
  },
  &#x22;setDarkMode(scope, darkMode)&#x22;: {
    type: &#x22;(scope: string, darkMode: boolean) => void&#x22;,
    description: &#x22;Toggles light/dark for a scope without changing which theme is active.&#x22;,
  },
  &#x22;scopes()&#x22;: {
    type: &#x22;Signal<Record<string, { cssVars, darkMode, themeName }>>&#x22;,
    description: &#x22;The full per-scope state, read by every consumer (ThemeProvider, ThemeSelector, ThemeToggle).&#x22;,
  },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="setCurrentTheme() throws &#x22;Theme &#x22;X&#x22; not found&#x22;">
    The theme name passed does not match any entry's \`name\` in the array \`withThemes()\` registered — including the
    built-in \`"Default"\` theme name used by \`loadDefaultTheme()\`, which only exists if your own \`THEMES\` array
    actually defines one named exactly \`"Default"\`.
  </Accordion>

  <Accordion title="A scope's theme never applies to the page">
    \`withThemeBodyHook()\` only ever targets \`document.body\`, for the one scope you passed it (\`"application"\` by
    default). Every other scope needs its own \`[themeProvider]="scopeName"\` on the element that should carry it —
    registering a scope in \`ThemeStore\` does not apply it anywhere on its own.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="ThemeProvider" href="/atomic-angular/theming-and-shell/theme-provider">
    Apply a scope's theme to one element (and everything under it), nestable.
  </Card>

  <Card title="ThemeSelector" href="/atomic-angular/theming-and-shell/theme-selector">
    A menu of registered themes, bound to a scope.
  </Card>

  <Card title="ThemeToggle" href="/atomic-angular/theming-and-shell/theme-toggle">
    A light/dark switch for a scope.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"A theme is a named set of CSS custom properties — one value per color role (`primary`, `background`,\n`destructive`, …), in a light and a dark variant. `ThemeStore` holds every registered theme and, for each\n**scope** you define, which one is currently active and in which mode."},{heading:void 0,content:'A scope is just a string key you choose (`"application"`, `"main"`, the id of a panel) — `ThemeStore` keeps one\nindependent theme/dark-mode pair per scope, so nesting or coexisting themes is a matter of using different scope\nnames, not a feature you configure.'},{heading:`minimal-example`,content:"Exporting `THEMES` from its own file is worth doing as soon as a theme carries more than a couple of colors —\na full color set is a large literal, and keeping it out of `app.config.ts` keeps the bootstrap file readable."},{heading:`how-it-works`,content:'`withThemes()` pushes your themes into a module-level array read by `ThemeStore` — it does nothing else, and\norder relative to `withThemeBodyHook()` matters: the hook reads that array through `setCurrentTheme()`, so it\nmust run after `withThemes()` in the bootstrap chain. `withThemeBodyHook()` is the one integration that targets\n`document.body` directly, through the fixed scope name `"application"` (or whatever `scope` you pass it) —\nevery other scope is applied through `[themeProvider]` on a specific element instead (see\nThemeProvider).'},{heading:`options`,content:`<TypeTable
  type="{
  &#x22;loadDefaultTheme(scope, darkMode?)&#x22;: {
    type: &#x22;(scope: string, darkMode?: boolean) => void&#x22;,
    description: 'Shortcut for setCurrentTheme(scope, &#x22;Default&#x22;, darkMode).',
  },
  &#x22;setCurrentTheme(scope, themeName, darkMode?)&#x22;: {
    type: &#x22;(scope: string, themeName: string, darkMode?: boolean) => void&#x22;,
    description: &#x22;Switches the scope's active theme. Omitted darkMode keeps the scope's current mode, or false for a new scope.&#x22;,
  },
  &#x22;setDarkMode(scope, darkMode)&#x22;: {
    type: &#x22;(scope: string, darkMode: boolean) => void&#x22;,
    description: &#x22;Toggles light/dark for a scope without changing which theme is active.&#x22;,
  },
  &#x22;scopes()&#x22;: {
    type: &#x22;Signal<Record<string, { cssVars, darkMode, themeName }>>&#x22;,
    description: &#x22;The full per-scope state, read by every consumer (ThemeProvider, ThemeSelector, ThemeToggle).&#x22;,
  },
}"
/>`},{heading:`pitfalls`,content:'The theme name passed does not match any entry\'s `name` in the array `withThemes()` registered — including the\nbuilt-in `"Default"` theme name used by `loadDefaultTheme()`, which only exists if your own `THEMES` array\nactually defines one named exactly `"Default"`.'},{heading:`pitfalls`,content:'`withThemeBodyHook()` only ever targets `document.body`, for the one scope you passed it (`"application"` by\ndefault). Every other scope needs its own `[themeProvider]="scopeName"` on the element that should carry it —\nregistering a scope in `ThemeStore` does not apply it anywhere on its own.'},{heading:`whats-next`,content:`Apply a scope's theme to one element (and everything under it), nestable.`},{heading:`whats-next`,content:`A menu of registered themes, bound to a scope.`},{heading:`whats-next`,content:`A light/dark switch for a scope.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,TypeTable:f}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`A theme is a named set of CSS custom properties — one value per color role (`,(0,n.jsx)(t.code,{children:`primary`}),`, `,(0,n.jsx)(t.code,{children:`background`}),`,
`,(0,n.jsx)(t.code,{children:`destructive`}),`, …), in a light and a dark variant. `,(0,n.jsx)(t.code,{children:`ThemeStore`}),` holds every registered theme and, for each
`,(0,n.jsx)(t.strong,{children:`scope`}),` you define, which one is currently active and in which mode.`]}),`
`,(0,n.jsx)(a,{title:`Concept — scope`,children:(0,n.jsxs)(t.p,{children:[`A scope is just a string key you choose (`,(0,n.jsx)(t.code,{children:`"application"`}),`, `,(0,n.jsx)(t.code,{children:`"main"`}),`, the id of a panel) — `,(0,n.jsx)(t.code,{children:`ThemeStore`}),` keeps one
independent theme/dark-mode pair per scope, so nesting or coexisting themes is a matter of using different scope
names, not a feature you configure.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`theme-bootstrap`,title:`Register a theme and apply it to the whole page`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`main.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { bootstrapApplication } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/platform-browser"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { withThemeBodyHook, withThemes, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` Theme } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AppComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "./app.component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { appConfig } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "./app.config"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// A theme repeats every color role of the built-in "Default" theme (see the`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:"// exported `Theme` type) — only `primary` is shown here for brevity."})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` THEMES`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [{ name: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Ruby"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, colors: { primary: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"0 84% 45%"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` } }] `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`as`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` unknown`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` as`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` Theme`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[];`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`bootstrapApplication`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(AppComponent, appConfig)`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  .`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`then`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`((`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`app`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` withThemes`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(app, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`THEMES`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`))`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  .`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`then`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`((`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`app`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` withThemeBodyHook`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(app, { scope: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"application"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, theme: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Ruby"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }))`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  .`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`catch`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`((`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`err`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`error`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(err));`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[`Exporting `,(0,n.jsx)(t.code,{children:`THEMES`}),` from its own file is worth doing as soon as a theme carries more than a couple of colors —
a full color set is a large literal, and keeping it out of `,(0,n.jsx)(t.code,{children:`app.config.ts`}),` keeps the bootstrap file readable.`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 593.2479999999998 797.9999999999999" width="593.2479999999998" height="797.9999999999999" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="Themes" data-to="Registry" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="withThemes(app, THEMES)" points="302.9224999999999,44.900000000000006 302.9224999999999,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Registry" data-to="Store" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="read by" points="302.9224999999999,198.10000000000002 302.9224999999999,314.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Store" data-to="Vars" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="processCssVars()" points="302.9224999999999,351.3 302.9224999999999,467.6000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Vars" data-to="BodyHook" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="scopes()[scope]" points="275.1828333333332,504.50000000000006 275.1828333333332,516.5 151.61049999999994,516.5 151.61049999999994,596.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Vars" data-to="Provider" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="scopes()[scope]" points="330.66216666666656,504.50000000000006 330.66216666666656,516.5 454.23449999999985,516.5 454.23449999999985,596.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="BodyHook" data-to="Body" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="applyThemeToNativeElement" points="151.61049999999994,633.6999999999999 151.61049999999994,749.9999999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Provider" data-to="Host" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="applyThemeToNativeElement" points="454.23449999999985,633.6999999999999 454.23449999999985,749.9999999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Themes" data-to="Registry" data-label="withThemes(app, THEMES)">
  <rect x="229.92249999999987" y="87.9" width="145.954" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="302.8994999999999" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">withThemes(app, THEMES)</text>
</g>
<g class="edge-label" data-from="Registry" data-to="Store" data-label="read by">
  <rect x="275.9224999999999" y="241.1" width="53.884" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="302.8644999999999" y="256.25" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">read by</text>
</g>
<g class="edge-label" data-from="Store" data-to="Vars" data-label="processCssVars()">
  <rect x="249.4224999999999" y="394.30000000000007" width="106.75000000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="302.7974999999999" y="409.45000000000005" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">processCssVars()</text>
</g>
<g class="edge-label" data-from="Vars" data-to="BodyHook" data-label="scopes()[scope]">
  <rect x="104.11049999999994" y="523.5" width="94.87" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="151.54549999999995" y="538.65" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">scopes()[scope]</text>
</g>
<g class="edge-label" data-from="Vars" data-to="Provider" data-label="scopes()[scope]">
  <rect x="406.73449999999985" y="523.5" width="94.87" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="454.16949999999986" y="538.65" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">scopes()[scope]</text>
</g>
<g class="edge-label" data-from="BodyHook" data-to="Body" data-label="applyThemeToNativeElement">
  <rect x="73.61049999999993" y="676.6999999999999" width="155.458" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="151.33949999999993" y="691.8499999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">applyThemeToNativeElement</text>
</g>
<g class="edge-label" data-from="Provider" data-to="Host" data-label="applyThemeToNativeElement">
  <rect x="376.23449999999985" y="676.6999999999999" width="155.458" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="453.96349999999984" y="691.8499999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">applyThemeToNativeElement</text>
</g>
<g class="node" data-id="Themes" data-label="THEMES array" data-shape="rectangle">
  <rect x="236.00549999999987" y="8" width="133.834" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="302.9224999999999" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">THEMES array</text>
</g>
<g class="node" data-id="Registry" data-label="module-level THEMES (utils/theme-registry)" data-shape="rectangle">
  <rect x="155.23649999999998" y="161.2" width="295.37199999999984" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="302.9224999999999" y="179.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">module-level THEMES (utils/theme-registry)</text>
</g>
<g class="node" data-id="Store" data-label="ThemeStore.setCurrentTheme()" data-shape="rectangle">
  <rect x="188.58149999999992" y="314.40000000000003" width="228.68199999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="302.9224999999999" y="332.85" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">ThemeStore.setCurrentTheme()</text>
</g>
<g class="node" data-id="Vars" data-label="CssVars { light, dark }" data-shape="rectangle">
  <rect x="219.70349999999985" y="467.6000000000001" width="166.43800000000005" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="302.9224999999999" y="486.05000000000007" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">CssVars { light, dark }</text>
</g>
<g class="node" data-id="BodyHook" data-label="withThemeBodyHook — scope 'application'" data-shape="rectangle">
  <rect x="8" y="596.8" width="287.2209999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="151.61049999999994" y="615.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">withThemeBodyHook — scope &#39;application&#39;</text>
</g>
<g class="node" data-id="Provider" data-label="ThemeProviderDirective — any scope" data-shape="rectangle">
  <rect x="323.2209999999999" y="596.8" width="262.02699999999993" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="454.23449999999985" y="615.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">ThemeProviderDirective — any scope</text>
</g>
<g class="node" data-id="Body" data-label="document.body" data-shape="subroutine">
  <rect x="86.17549999999994" y="749.9999999999999" width="130.87" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="94.17549999999994" y1="749.9999999999999" x2="94.17549999999994" y2="786.8999999999999" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="209.04549999999995" y1="749.9999999999999" x2="209.04549999999995" y2="786.8999999999999" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="151.61049999999994" y="768.4499999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">document.body</text>
</g>
<g class="node" data-id="Host" data-label="directive's host element" data-shape="subroutine">
  <rect x="365.08749999999986" y="749.9999999999999" width="178.29399999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="373.08749999999986" y1="749.9999999999999" x2="373.08749999999986" y2="786.8999999999999" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="535.3814999999998" y1="749.9999999999999" x2="535.3814999999998" y2="786.8999999999999" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="454.23449999999985" y="768.4499999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">directive&#39;s host element</text>
</g>
</svg>`,chart:`flowchart TD
    Themes["THEMES array"] -- "withThemes(app, THEMES)" --> Registry["module-level THEMES (utils/theme-registry)"]
    Registry -- "read by" --> Store["ThemeStore.setCurrentTheme()"]
    Store -- "processCssVars()" --> Vars["CssVars { light, dark }"]
    Vars -- "scopes()[scope]" --> BodyHook["withThemeBodyHook — scope 'application'"]
    Vars -- "scopes()[scope]" --> Provider["ThemeProviderDirective — any scope"]
    BodyHook -- "applyThemeToNativeElement" --> Body[["document.body"]]
    Provider -- "applyThemeToNativeElement" --> Host[["directive's host element"]]`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`withThemes()`}),` pushes your themes into a module-level array read by `,(0,n.jsx)(t.code,{children:`ThemeStore`}),` — it does nothing else, and
order relative to `,(0,n.jsx)(t.code,{children:`withThemeBodyHook()`}),` matters: the hook reads that array through `,(0,n.jsx)(t.code,{children:`setCurrentTheme()`}),`, so it
must run after `,(0,n.jsx)(t.code,{children:`withThemes()`}),` in the bootstrap chain. `,(0,n.jsx)(t.code,{children:`withThemeBodyHook()`}),` is the one integration that targets
`,(0,n.jsx)(t.code,{children:`document.body`}),` directly, through the fixed scope name `,(0,n.jsx)(t.code,{children:`"application"`}),` (or whatever `,(0,n.jsx)(t.code,{children:`scope`}),` you pass it) —
every other scope is applied through `,(0,n.jsx)(t.code,{children:`[themeProvider]`}),` on a specific element instead (see
`,(0,n.jsx)(t.a,{href:`/atomic-angular/theming-and-shell/theme-provider`,children:`ThemeProvider`}),`).`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(f,{type:{"loadDefaultTheme(scope, darkMode?)":{type:`(scope: string, darkMode?: boolean) => void`,description:`Shortcut for setCurrentTheme(scope, "Default", darkMode).`},"setCurrentTheme(scope, themeName, darkMode?)":{type:`(scope: string, themeName: string, darkMode?: boolean) => void`,description:`Switches the scope's active theme. Omitted darkMode keeps the scope's current mode, or false for a new scope.`},"setDarkMode(scope, darkMode)":{type:`(scope: string, darkMode: boolean) => void`,description:`Toggles light/dark for a scope without changing which theme is active.`},"scopes()":{type:`Signal<Record<string, { cssVars, darkMode, themeName }>>`,description:`The full per-scope state, read by every consumer (ThemeProvider, ThemeSelector, ThemeToggle).`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`setCurrentTheme() throws "Theme "X" not found"`,children:(0,n.jsxs)(t.p,{children:[`The theme name passed does not match any entry's `,(0,n.jsx)(t.code,{children:`name`}),` in the array `,(0,n.jsx)(t.code,{children:`withThemes()`}),` registered — including the
built-in `,(0,n.jsx)(t.code,{children:`"Default"`}),` theme name used by `,(0,n.jsx)(t.code,{children:`loadDefaultTheme()`}),`, which only exists if your own `,(0,n.jsx)(t.code,{children:`THEMES`}),` array
actually defines one named exactly `,(0,n.jsx)(t.code,{children:`"Default"`}),`.`]})}),(0,n.jsx)(r,{title:`A scope's theme never applies to the page`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`withThemeBodyHook()`}),` only ever targets `,(0,n.jsx)(t.code,{children:`document.body`}),`, for the one scope you passed it (`,(0,n.jsx)(t.code,{children:`"application"`}),` by
default). Every other scope needs its own `,(0,n.jsx)(t.code,{children:`[themeProvider]="scopeName"`}),` on the element that should carry it —
registering a scope in `,(0,n.jsx)(t.code,{children:`ThemeStore`}),` does not apply it anywhere on its own.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`ThemeProvider`,href:`/atomic-angular/theming-and-shell/theme-provider`,children:(0,n.jsx)(t.p,{children:`Apply a scope's theme to one element (and everything under it), nestable.`})}),(0,n.jsx)(o,{title:`ThemeSelector`,href:`/atomic-angular/theming-and-shell/theme-selector`,children:(0,n.jsx)(t.p,{children:`A menu of registered themes, bound to a scope.`})}),(0,n.jsx)(o,{title:`ThemeToggle`,href:`/atomic-angular/theming-and-shell/theme-toggle`,children:(0,n.jsx)(t.p,{children:`A light/dark switch for a scope.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};