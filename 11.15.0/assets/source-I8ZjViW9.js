import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Your first change`,description:`Replace Mint's logo, and learn the fallback layering that every other customisation in the application follows.`,icon:`Palette`},i=`

Replacing the logo is a small change on purpose. It is the shortest path through the layering
Mint uses everywhere else: the server proposes, the application falls back, and the templates
read a variable rather than a file.

## Minimal example [#minimal-example]

Three logo files live in \`src/assets/logo/\`. Point the fallbacks at your own and the interface
changes on the next reload — no server, no administration, no rebuild of anything but the styles.

\`\`\`css title="src/styles/brand.css"
:root {
  --logo-small-url: url("../assets/logo/my-mark.svg");
  --logo-large-url: url("../assets/logo/my-logo.svg");
  --logo-large-alt-url: url("../assets/logo/my-logo-on-dark.svg");
  --logo-alt-text: "Contoso";
}
\`\`\`

Three files rather than one, because they are used on two backgrounds: a mark for the collapsed sidebar, a
light-on-dark variant for the expanded sidebar, which is dark in both themes, and a full logo, \`--logo-large-url\`,
that no screen of Mint draws since the home page swapped it for a greeting — it stays for pages of your own.

<Callout title="Why src/styles/brand.css">
  It is the **last** \`@import\` in \`src/styles.css\` — shipped empty, on purpose, as the one file meant
  to be edited for a deployment's own branding. Whatever you declare here wins the cascade over
  Mint's own defaults without needing \`!important\`, and because Mint never writes to this file, a
  \`git pull\` from Mint never conflicts with your changes to it. Everything in this guide is written
  into that file, not into \`styles.css\` itself.
</Callout>

## How it works [#how-it-works]

The variable a template reads is never the one you set. Each is a fallback chain, and that is the
whole mechanism.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 949.6689999999996 310.70000000000005&#x22; width=&#x22;949.6689999999996&#x22; height=&#x22;310.70000000000005&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;262.3899999999999,44.900000000000006 262.3899999999999,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;743.2244999999997,129.8 743.2244999999997,153.8 502.8072499999997,153.8 502.8072499999997,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;262.3899999999999,129.8 262.3899999999999,153.8 502.8072499999997,153.8 502.8072499999997,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;D&#x22; data-to=&#x22;E&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;502.8072499999997,214.70000000000002 502.8072499999997,262.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;general JSON, in the administration&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;139.8979999999999&#x22; y=&#x22;8&#x22; width=&#x22;244.98399999999992&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;262.3899999999999&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>general JSON, in the administration</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;ApplicationService.setGeneralApp() writes --logo-light-* and --logo-dark-* on html&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;92.9&#x22; width=&#x22;508.77999999999975&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;262.3899999999999&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>ApplicationService.setGeneralApp() writes --logo-light-* and --logo-dark-* on html</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;src/styles/app-defaults.css — Mint's own --logo-*-url fallbacks&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;544.7799999999997&#x22; y=&#x22;92.9&#x22; width=&#x22;396.88899999999984&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;743.2244999999997&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>src/styles/app-defaults.css — Mint&#39;s own --logo-*-url fallbacks</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;--logo-small: var(--logo-light-small, var(--logo-small-url))&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;325.8517499999998&#x22; y=&#x22;177.8&#x22; width=&#x22;353.9109999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;502.8072499999997&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>--logo-small: var(--logo-light-small, var(--logo-small-url))</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Z&#x22; data-label=&#x22;src/styles/brand.css — your --logo-*-url, if you set one&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;412.88199999999983&#x22; y=&#x22;8&#x22; width=&#x22;352.4289999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;589.0964999999998&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>src/styles/brand.css — your --logo-*-url, if you set one</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;the template: bg-(image:--logo-small)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;381.05624999999975&#x22; y=&#x22;262.70000000000005&#x22; width=&#x22;243.50199999999992&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;502.8072499999997&#x22; y=&#x22;281.15000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>the template: bg-(image:--logo-small)</text>
</g>
</svg>"
  chart="flowchart TD
  A[&#x22;general JSON, in the administration&#x22;] --> B[&#x22;ApplicationService.setGeneralApp() writes --logo-light-* and --logo-dark-* on html&#x22;]
  C[&#x22;src/styles/app-defaults.css — Mint's own --logo-*-url fallbacks&#x22;] --> D[&#x22;--logo-small: var(--logo-light-small, var(--logo-small-url))&#x22;]
  Z[&#x22;src/styles/brand.css — your --logo-*-url, if you set one&#x22;] -.overrides.-> C
  B --> D
  D --> E[&#x22;the template: bg-(image:--logo-small)&#x22;]"
/>

\`ApplicationService.setGeneralApp()\`, reached from \`bootstrapApp()\` through
\`applicationService.initialize()\`, reads the app's \`general\` configuration and writes the CSS custom
properties onto the \`<html>\` element: \`--logo-light-small\`, \`--logo-light-large\`,
\`--logo-light-sidebar\`, their three \`--logo-dark-*\` counterparts, and \`--logo-alt-text\`. The
declarations in \`src/styles/app-defaults.css\` are the second half of each chain — Mint's built-in
value, used when the server said nothing — and \`src/styles/brand.css\`, imported after it, is where
a deployment supplies its own.

So the server wins when it speaks, your \`brand.css\` is what a fresh instance shows if you set one,
and Mint's own defaults are the last resort. All three are real answers — the first for a deployed
customer instance, the second for the application you are building, the third for a completely
untouched checkout.

<Callout title="Why not edit the token sheets">
  \`src/styles/galactik-tokens.css\` is a faithful mirror of the galactik design system, and
  \`galactik-tokens-dark.css\` its dark counterpart. Application values do not go there: an edit is
  lost the next time the mirror is refreshed, and the diff hides what you actually changed.
  Don't edit \`src/styles/app-defaults.css\` either — it is Mint's own file, not yours, and it changes
  with every release. Everything of yours belongs in \`src/styles/brand.css\`.
</Callout>

## Recipes [#recipes]

### Change the brand colour [#change-the-brand-colour]

\`--bg-primary-base\` is the one to reach for: galactik's default scheme uses it for every filled
surface — buttons, a checked switch, a checked checkbox — so a change shows up on every page.

**Two blocks, not one**, and this is the part that catches everyone:

\`\`\`css title="src/styles/brand.css"
:root {
  --bg-primary-base: var(--sage-600);
}

/* Required. Without it the change reverts in dark mode — see the pitfall below. */
:root.dark {
  --bg-primary-base: var(--sage-500);
}
\`\`\`

Two values because the dark theme is not a filter over the light one: it assigns each semantic
token its own primitive. \`--bg-primary-base\` is \`--sage-800\` in light and \`--sage-700\` in dark, and
a single override has to answer both questions.

<Callout type="warn" title="A single token only recolours that one state">
  \`--bg-primary-base\` alone leaves \`--bg-primary-hovered\`, \`-pressed\` and every \`--font-primary-*\` /
  \`--stroke-primary-*\` pointing at the original sage ramp: hover and pressed states stay teal. For a
  full rebrand, redeclare the whole \`--sage-*\` ramp (\`--sage-50\` through \`--sage-975\`) in
  \`brand.css\` instead of one semantic token — every state follows in both themes, with no
  \`:root.dark\` block needed, since the dark sheet only reassigns semantics and never the primitives.
  See [CSS token layers](/mint/reference/css-tokens).
</Callout>

<Callout type="warn" title="Not --bg-accent-base">
  The obvious-looking accent token is a poor demonstration: its only real consumers are the date
  picker's "today" cell and some accents on the \`/chat\` page — nothing open by default in a fresh
  checkout. Change it and nothing in view moves, which reads as a broken token rather than a
  badly-chosen demo.
</Callout>

### Change the browser tab's title [#change-the-browser-tabs-title]

Two halves, and both are local.

The **page** half comes from this repository: each route's \`data.display\` is a translation key, and
the pages resolve it through transloco. The **static fallback** is \`src/index.html\`, whose \`<title>\`
is what the tab shows before Angular has resolved anything.

\`general.name\` from the customisation JSON is only a **prefix**: when the app declares one the title
becomes \`<name> - <page>\`, and when it does not, the page title stands alone. So the server can brand
the tab, and nothing breaks when it says nothing.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="I set the logo and nothing changed in the sidebar">
    Three variables, and the sidebar uses two of them. The expanded sidebar uses \`--logo-sidebar\`, whose fallback
    is \`--logo-large-alt-url\` — the light-on-dark variant — because that sidebar is dark in both themes. The
    collapsed sidebar shows \`--logo-small\`.

    Setting \`--logo-large-url\` alone therefore changes **nothing** that Mint draws: the home page used to show it,
    and no longer draws a logo at all.
  </Accordion>

  <Accordion title="Nothing changes, and the file path is right">
    The value is a CSS \`url()\` resolved relative to the stylesheet that declares it. \`brand.css\` lives
    in \`src/styles/\`, so \`url("../assets/logo/x.svg")\` is what reaches \`src/assets/logo/x.svg\` — a bare
    \`./assets/...\`, copied from a rule that used to live in \`styles.css\` itself, resolves one directory
    too shallow. A leading slash instead points at the served root, which is a different place again and
    usually empty in development.

    The other half of this: an SVG that fails to load leaves the element blank rather than showing a
    broken-image marker, because these are \`content:\` and \`background-image:\` values, not \`<img
    src>\`. So a wrong path looks like a variable that had no effect.
  </Accordion>

  <Accordion title="A colour I set is right in light mode and reverts in dark">
    Not a primitive-versus-literal problem — a **specificity** one, and pointing at a primitive does
    not help.

    \`galactik-tokens-dark.css\` reassigns *semantic* tokens to other primitives and never touches the
    primitives themselves, and it does so under \`:root.dark\`. That selector is specificity (0,2,0),
    deliberately, so that it wins over the light values whatever the injection order — including over
    \`brand.css\`, even though it is imported later. A \`:root { … }\` override in \`brand.css\` is (0,1,0),
    so in dark mode the dark sheet still wins and your value disappears — whether you wrote
    \`var(--sage-600)\` or \`#0f766e\`.

    The fix is to write both blocks, \`:root\` and \`:root.dark\`, as the recipe above does. Preferring a
    primitive over a literal remains good practice for consistency with the palette, but it is not what
    makes an override survive the theme.
  </Accordion>

  <Accordion title="An inverted surface comes out light on light">
    A different trap, and a real one. \`--font-neutral-black\` and \`--font-neutral-white\` mean "the black
    text colour" and "the white text colour", and galactik lightens **both** in dark mode — so using
    them as a pair gives light text on a light ground.

    For a surface that has to invert, \`--font-primary-dark\` with \`--bg-neutral-white\` is the pair that
    actually does: roughly 11:1 in light and 10:1 in dark.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Filters and facets" href="/mint/search/filters-and-facets">
    The first customisation most integrations really need: which columns the user can narrow by.
  </Card>

  <Card title="Glossary" href="/mint/start/glossary">
    The terms this documentation uses that belong to Mint rather than to the platform.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`Replacing the logo is a small change on purpose. It is the shortest path through the layering
Mint uses everywhere else: the server proposes, the application falls back, and the templates
read a variable rather than a file.`},{heading:`minimal-example`,content:"Three logo files live in `src/assets/logo/`. Point the fallbacks at your own and the interface\nchanges on the next reload — no server, no administration, no rebuild of anything but the styles."},{heading:`minimal-example`,content:`Three files rather than one, because they are used on two backgrounds: a mark for the collapsed sidebar, a
light-on-dark variant for the expanded sidebar, which is dark in both themes, and a full logo, \`--logo-large-url\`,
that no screen of Mint draws since the home page swapped it for a greeting — it stays for pages of your own.`},{heading:`minimal-example`,content:"It is the **last** `@import` in `src/styles.css` — shipped empty, on purpose, as the one file meant\nto be edited for a deployment's own branding. Whatever you declare here wins the cascade over\nMint's own defaults without needing `!important`, and because Mint never writes to this file, a\n`git pull` from Mint never conflicts with your changes to it. Everything in this guide is written\ninto that file, not into `styles.css` itself."},{heading:`how-it-works`,content:`The variable a template reads is never the one you set. Each is a fallback chain, and that is the
whole mechanism.`},{heading:`how-it-works`,content:"`ApplicationService.setGeneralApp()`, reached from `bootstrapApp()` through\n`applicationService.initialize()`, reads the app's `general` configuration and writes the CSS custom\nproperties onto the `<html>` element: `--logo-light-small`, `--logo-light-large`,\n`--logo-light-sidebar`, their three `--logo-dark-*` counterparts, and `--logo-alt-text`. The\ndeclarations in `src/styles/app-defaults.css` are the second half of each chain — Mint's built-in\nvalue, used when the server said nothing — and `src/styles/brand.css`, imported after it, is where\na deployment supplies its own."},{heading:`how-it-works`,content:`So the server wins when it speaks, your \`brand.css\` is what a fresh instance shows if you set one,
and Mint's own defaults are the last resort. All three are real answers — the first for a deployed
customer instance, the second for the application you are building, the third for a completely
untouched checkout.`},{heading:`how-it-works`,content:"`src/styles/galactik-tokens.css` is a faithful mirror of the galactik design system, and\n`galactik-tokens-dark.css` its dark counterpart. Application values do not go there: an edit is\nlost the next time the mirror is refreshed, and the diff hides what you actually changed.\nDon't edit `src/styles/app-defaults.css` either — it is Mint's own file, not yours, and it changes\nwith every release. Everything of yours belongs in `src/styles/brand.css`."},{heading:`change-the-brand-colour`,content:"`--bg-primary-base` is the one to reach for: galactik's default scheme uses it for every filled\nsurface — buttons, a checked switch, a checked checkbox — so a change shows up on every page."},{heading:`change-the-brand-colour`,content:`**Two blocks, not one**, and this is the part that catches everyone:`},{heading:`change-the-brand-colour`,content:"Two values because the dark theme is not a filter over the light one: it assigns each semantic\ntoken its own primitive. `--bg-primary-base` is `--sage-800` in light and `--sage-700` in dark, and\na single override has to answer both questions."},{heading:`change-the-brand-colour`,content:"`--bg-primary-base` alone leaves `--bg-primary-hovered`, `-pressed` and every `--font-primary-*` /\n`--stroke-primary-*` pointing at the original sage ramp: hover and pressed states stay teal. For a\nfull rebrand, redeclare the whole `--sage-*` ramp (`--sage-50` through `--sage-975`) in\n`brand.css` instead of one semantic token — every state follows in both themes, with no\n`:root.dark` block needed, since the dark sheet only reassigns semantics and never the primitives.\nSee CSS token layers."},{heading:`change-the-brand-colour`,content:`The obvious-looking accent token is a poor demonstration: its only real consumers are the date
picker's "today" cell and some accents on the \`/chat\` page — nothing open by default in a fresh
checkout. Change it and nothing in view moves, which reads as a broken token rather than a
badly-chosen demo.`},{heading:`change-the-browser-tabs-title`,content:`Two halves, and both are local.`},{heading:`change-the-browser-tabs-title`,content:"The **page** half comes from this repository: each route's `data.display` is a translation key, and\nthe pages resolve it through transloco. The **static fallback** is `src/index.html`, whose `<title>`\nis what the tab shows before Angular has resolved anything."},{heading:`change-the-browser-tabs-title`,content:"`general.name` from the customisation JSON is only a **prefix**: when the app declares one the title\nbecomes `<name> - <page>`, and when it does not, the page title stands alone. So the server can brand\nthe tab, and nothing breaks when it says nothing."},{heading:`pitfalls`,content:"Three variables, and the sidebar uses two of them. The expanded sidebar uses `--logo-sidebar`, whose fallback\nis `--logo-large-alt-url` — the light-on-dark variant — because that sidebar is dark in both themes. The\ncollapsed sidebar shows `--logo-small`."},{heading:`pitfalls`,content:"Setting `--logo-large-url` alone therefore changes **nothing** that Mint draws: the home page used to show it,\nand no longer draws a logo at all."},{heading:`pitfalls`,content:'The value is a CSS `url()` resolved relative to the stylesheet that declares it. `brand.css` lives\nin `src/styles/`, so `url("../assets/logo/x.svg")` is what reaches `src/assets/logo/x.svg` — a bare\n`./assets/...`, copied from a rule that used to live in `styles.css` itself, resolves one directory\ntoo shallow. A leading slash instead points at the served root, which is a different place again and\nusually empty in development.'},{heading:`pitfalls`,content:"The other half of this: an SVG that fails to load leaves the element blank rather than showing a\nbroken-image marker, because these are `content:` and `background-image:` values, not `<img\nsrc>`. So a wrong path looks like a variable that had no effect."},{heading:`pitfalls`,content:`Not a primitive-versus-literal problem — a **specificity** one, and pointing at a primitive does
not help.`},{heading:`pitfalls`,content:"`galactik-tokens-dark.css` reassigns *semantic* tokens to other primitives and never touches the\nprimitives themselves, and it does so under `:root.dark`. That selector is specificity (0,2,0),\ndeliberately, so that it wins over the light values whatever the injection order — including over\n`brand.css`, even though it is imported later. A `:root { … }` override in `brand.css` is (0,1,0),\nso in dark mode the dark sheet still wins and your value disappears — whether you wrote\n`var(--sage-600)` or `#0f766e`."},{heading:`pitfalls`,content:"The fix is to write both blocks, `:root` and `:root.dark`, as the recipe above does. Preferring a\nprimitive over a literal remains good practice for consistency with the palette, but it is not what\nmakes an override survive the theme."},{heading:`pitfalls`,content:'A different trap, and a real one. `--font-neutral-black` and `--font-neutral-white` mean "the black\ntext colour" and "the white text colour", and galactik lightens **both** in dark mode — so using\nthem as a pair gives light text on a light ground.'},{heading:`pitfalls`,content:"For a surface that has to invert, `--font-primary-dark` with `--bg-neutral-white` is the pair that\nactually does: roughly 11:1 in light and 10:1 in dark."},{heading:`whats-next`,content:`The first customisation most integrations really need: which columns the user can narrow by.`},{heading:`whats-next`,content:`The terms this documentation uses that belong to Mint rather than to the platform.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`change-the-brand-colour`,content:`Change the brand colour`},{id:`change-the-browser-tabs-title`,content:`Change the browser tab's title`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#change-the-brand-colour`,title:(0,n.jsx)(n.Fragment,{children:`Change the brand colour`})},{depth:3,url:`#change-the-browser-tabs-title`,title:(0,n.jsx)(n.Fragment,{children:`Change the browser tab's title`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,Mermaid:c}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`Mermaid`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.p,{children:`Replacing the logo is a small change on purpose. It is the shortest path through the layering
Mint uses everywhere else: the server proposes, the application falls back, and the templates
read a variable rather than a file.`}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsxs)(t.p,{children:[`Three logo files live in `,(0,n.jsx)(t.code,{children:`src/assets/logo/`}),`. Point the fallbacks at your own and the interface
changes on the next reload — no server, no administration, no rebuild of anything but the styles.`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/styles/brand.css`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`:root`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  --logo-small-url`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`url`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"../assets/logo/my-mark.svg"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  --logo-large-url`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`url`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"../assets/logo/my-logo.svg"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  --logo-large-alt-url`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`url`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"../assets/logo/my-logo-on-dark.svg"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  --logo-alt-text`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Contoso"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`Three files rather than one, because they are used on two backgrounds: a mark for the collapsed sidebar, a
light-on-dark variant for the expanded sidebar, which is dark in both themes, and a full logo, `,(0,n.jsx)(t.code,{children:`--logo-large-url`}),`,
that no screen of Mint draws since the home page swapped it for a greeting — it stays for pages of your own.`]}),`
`,(0,n.jsx)(a,{title:`Why src/styles/brand.css`,children:(0,n.jsxs)(t.p,{children:[`It is the `,(0,n.jsx)(t.strong,{children:`last`}),` `,(0,n.jsx)(t.code,{children:`@import`}),` in `,(0,n.jsx)(t.code,{children:`src/styles.css`}),` — shipped empty, on purpose, as the one file meant
to be edited for a deployment's own branding. Whatever you declare here wins the cascade over
Mint's own defaults without needing `,(0,n.jsx)(t.code,{children:`!important`}),`, and because Mint never writes to this file, a
`,(0,n.jsx)(t.code,{children:`git pull`}),` from Mint never conflicts with your changes to it. Everything in this guide is written
into that file, not into `,(0,n.jsx)(t.code,{children:`styles.css`}),` itself.`]})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(t.p,{children:`The variable a template reads is never the one you set. Each is a fallback chain, and that is the
whole mechanism.`}),`
`,(0,n.jsx)(c,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 949.6689999999996 310.70000000000005" width="949.6689999999996" height="310.70000000000005" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="262.3899999999999,44.900000000000006 262.3899999999999,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="743.2244999999997,129.8 743.2244999999997,153.8 502.8072499999997,153.8 502.8072499999997,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="262.3899999999999,129.8 262.3899999999999,153.8 502.8072499999997,153.8 502.8072499999997,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="D" data-to="E" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="502.8072499999997,214.70000000000002 502.8072499999997,262.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="node" data-id="A" data-label="general JSON, in the administration" data-shape="rectangle">
  <rect x="139.8979999999999" y="8" width="244.98399999999992" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="262.3899999999999" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">general JSON, in the administration</text>
</g>
<g class="node" data-id="B" data-label="ApplicationService.setGeneralApp() writes --logo-light-* and --logo-dark-* on html" data-shape="rectangle">
  <rect x="8" y="92.9" width="508.77999999999975" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="262.3899999999999" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">ApplicationService.setGeneralApp() writes --logo-light-* and --logo-dark-* on html</text>
</g>
<g class="node" data-id="C" data-label="src/styles/app-defaults.css — Mint's own --logo-*-url fallbacks" data-shape="rectangle">
  <rect x="544.7799999999997" y="92.9" width="396.88899999999984" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="743.2244999999997" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">src/styles/app-defaults.css — Mint&#39;s own --logo-*-url fallbacks</text>
</g>
<g class="node" data-id="D" data-label="--logo-small: var(--logo-light-small, var(--logo-small-url))" data-shape="rectangle">
  <rect x="325.8517499999998" y="177.8" width="353.9109999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="502.8072499999997" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">--logo-small: var(--logo-light-small, var(--logo-small-url))</text>
</g>
<g class="node" data-id="Z" data-label="src/styles/brand.css — your --logo-*-url, if you set one" data-shape="rectangle">
  <rect x="412.88199999999983" y="8" width="352.4289999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="589.0964999999998" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">src/styles/brand.css — your --logo-*-url, if you set one</text>
</g>
<g class="node" data-id="E" data-label="the template: bg-(image:--logo-small)" data-shape="rectangle">
  <rect x="381.05624999999975" y="262.70000000000005" width="243.50199999999992" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="502.8072499999997" y="281.15000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">the template: bg-(image:--logo-small)</text>
</g>
</svg>`,chart:`flowchart TD
  A["general JSON, in the administration"] --> B["ApplicationService.setGeneralApp() writes --logo-light-* and --logo-dark-* on html"]
  C["src/styles/app-defaults.css — Mint's own --logo-*-url fallbacks"] --> D["--logo-small: var(--logo-light-small, var(--logo-small-url))"]
  Z["src/styles/brand.css — your --logo-*-url, if you set one"] -.overrides.-> C
  B --> D
  D --> E["the template: bg-(image:--logo-small)"]`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`ApplicationService.setGeneralApp()`}),`, reached from `,(0,n.jsx)(t.code,{children:`bootstrapApp()`}),` through
`,(0,n.jsx)(t.code,{children:`applicationService.initialize()`}),`, reads the app's `,(0,n.jsx)(t.code,{children:`general`}),` configuration and writes the CSS custom
properties onto the `,(0,n.jsx)(t.code,{children:`<html>`}),` element: `,(0,n.jsx)(t.code,{children:`--logo-light-small`}),`, `,(0,n.jsx)(t.code,{children:`--logo-light-large`}),`,
`,(0,n.jsx)(t.code,{children:`--logo-light-sidebar`}),`, their three `,(0,n.jsx)(t.code,{children:`--logo-dark-*`}),` counterparts, and `,(0,n.jsx)(t.code,{children:`--logo-alt-text`}),`. The
declarations in `,(0,n.jsx)(t.code,{children:`src/styles/app-defaults.css`}),` are the second half of each chain — Mint's built-in
value, used when the server said nothing — and `,(0,n.jsx)(t.code,{children:`src/styles/brand.css`}),`, imported after it, is where
a deployment supplies its own.`]}),`
`,(0,n.jsxs)(t.p,{children:[`So the server wins when it speaks, your `,(0,n.jsx)(t.code,{children:`brand.css`}),` is what a fresh instance shows if you set one,
and Mint's own defaults are the last resort. All three are real answers — the first for a deployed
customer instance, the second for the application you are building, the third for a completely
untouched checkout.`]}),`
`,(0,n.jsx)(a,{title:`Why not edit the token sheets`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`src/styles/galactik-tokens.css`}),` is a faithful mirror of the galactik design system, and
`,(0,n.jsx)(t.code,{children:`galactik-tokens-dark.css`}),` its dark counterpart. Application values do not go there: an edit is
lost the next time the mirror is refreshed, and the diff hides what you actually changed.
Don't edit `,(0,n.jsx)(t.code,{children:`src/styles/app-defaults.css`}),` either — it is Mint's own file, not yours, and it changes
with every release. Everything of yours belongs in `,(0,n.jsx)(t.code,{children:`src/styles/brand.css`}),`.`]})}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`change-the-brand-colour`,children:`Change the brand colour`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`--bg-primary-base`}),` is the one to reach for: galactik's default scheme uses it for every filled
surface — buttons, a checked switch, a checked checkbox — so a change shows up on every page.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Two blocks, not one`}),`, and this is the part that catches everyone:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`src/styles/brand.css`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`:root`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  --bg-primary-base`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`var`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`--sage-600`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`/* Required. Without it the change reverts in dark mode — see the pitfall below. */`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`:root.dark`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  --bg-primary-base`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`var`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`--sage-500`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`Two values because the dark theme is not a filter over the light one: it assigns each semantic
token its own primitive. `,(0,n.jsx)(t.code,{children:`--bg-primary-base`}),` is `,(0,n.jsx)(t.code,{children:`--sage-800`}),` in light and `,(0,n.jsx)(t.code,{children:`--sage-700`}),` in dark, and
a single override has to answer both questions.`]}),`
`,(0,n.jsx)(a,{type:`warn`,title:`A single token only recolours that one state`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`--bg-primary-base`}),` alone leaves `,(0,n.jsx)(t.code,{children:`--bg-primary-hovered`}),`, `,(0,n.jsx)(t.code,{children:`-pressed`}),` and every `,(0,n.jsx)(t.code,{children:`--font-primary-*`}),` /
`,(0,n.jsx)(t.code,{children:`--stroke-primary-*`}),` pointing at the original sage ramp: hover and pressed states stay teal. For a
full rebrand, redeclare the whole `,(0,n.jsx)(t.code,{children:`--sage-*`}),` ramp (`,(0,n.jsx)(t.code,{children:`--sage-50`}),` through `,(0,n.jsx)(t.code,{children:`--sage-975`}),`) in
`,(0,n.jsx)(t.code,{children:`brand.css`}),` instead of one semantic token — every state follows in both themes, with no
`,(0,n.jsx)(t.code,{children:`:root.dark`}),` block needed, since the dark sheet only reassigns semantics and never the primitives.
See `,(0,n.jsx)(t.a,{href:`/mint/reference/css-tokens`,children:`CSS token layers`}),`.`]})}),`
`,(0,n.jsx)(a,{type:`warn`,title:`Not --bg-accent-base`,children:(0,n.jsxs)(t.p,{children:[`The obvious-looking accent token is a poor demonstration: its only real consumers are the date
picker's "today" cell and some accents on the `,(0,n.jsx)(t.code,{children:`/chat`}),` page — nothing open by default in a fresh
checkout. Change it and nothing in view moves, which reads as a broken token rather than a
badly-chosen demo.`]})}),`
`,(0,n.jsx)(t.h3,{id:`change-the-browser-tabs-title`,children:`Change the browser tab's title`}),`
`,(0,n.jsx)(t.p,{children:`Two halves, and both are local.`}),`
`,(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.strong,{children:`page`}),` half comes from this repository: each route's `,(0,n.jsx)(t.code,{children:`data.display`}),` is a translation key, and
the pages resolve it through transloco. The `,(0,n.jsx)(t.strong,{children:`static fallback`}),` is `,(0,n.jsx)(t.code,{children:`src/index.html`}),`, whose `,(0,n.jsx)(t.code,{children:`<title>`}),`
is what the tab shows before Angular has resolved anything.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`general.name`}),` from the customisation JSON is only a `,(0,n.jsx)(t.strong,{children:`prefix`}),`: when the app declares one the title
becomes `,(0,n.jsx)(t.code,{children:`<name> - <page>`}),`, and when it does not, the page title stands alone. So the server can brand
the tab, and nothing breaks when it says nothing.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`I set the logo and nothing changed in the sidebar`,children:[(0,n.jsxs)(t.p,{children:[`Three variables, and the sidebar uses two of them. The expanded sidebar uses `,(0,n.jsx)(t.code,{children:`--logo-sidebar`}),`, whose fallback
is `,(0,n.jsx)(t.code,{children:`--logo-large-alt-url`}),` — the light-on-dark variant — because that sidebar is dark in both themes. The
collapsed sidebar shows `,(0,n.jsx)(t.code,{children:`--logo-small`}),`.`]}),(0,n.jsxs)(t.p,{children:[`Setting `,(0,n.jsx)(t.code,{children:`--logo-large-url`}),` alone therefore changes `,(0,n.jsx)(t.strong,{children:`nothing`}),` that Mint draws: the home page used to show it,
and no longer draws a logo at all.`]})]}),(0,n.jsxs)(r,{title:`Nothing changes, and the file path is right`,children:[(0,n.jsxs)(t.p,{children:[`The value is a CSS `,(0,n.jsx)(t.code,{children:`url()`}),` resolved relative to the stylesheet that declares it. `,(0,n.jsx)(t.code,{children:`brand.css`}),` lives
in `,(0,n.jsx)(t.code,{children:`src/styles/`}),`, so `,(0,n.jsx)(t.code,{children:`url("../assets/logo/x.svg")`}),` is what reaches `,(0,n.jsx)(t.code,{children:`src/assets/logo/x.svg`}),` — a bare
`,(0,n.jsx)(t.code,{children:`./assets/...`}),`, copied from a rule that used to live in `,(0,n.jsx)(t.code,{children:`styles.css`}),` itself, resolves one directory
too shallow. A leading slash instead points at the served root, which is a different place again and
usually empty in development.`]}),(0,n.jsxs)(t.p,{children:[`The other half of this: an SVG that fails to load leaves the element blank rather than showing a
broken-image marker, because these are `,(0,n.jsx)(t.code,{children:`content:`}),` and `,(0,n.jsx)(t.code,{children:`background-image:`}),` values, not `,(0,n.jsx)(t.code,{children:`<img src>`}),`. So a wrong path looks like a variable that had no effect.`]})]}),(0,n.jsxs)(r,{title:`A colour I set is right in light mode and reverts in dark`,children:[(0,n.jsxs)(t.p,{children:[`Not a primitive-versus-literal problem — a `,(0,n.jsx)(t.strong,{children:`specificity`}),` one, and pointing at a primitive does
not help.`]}),(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`galactik-tokens-dark.css`}),` reassigns `,(0,n.jsx)(t.em,{children:`semantic`}),` tokens to other primitives and never touches the
primitives themselves, and it does so under `,(0,n.jsx)(t.code,{children:`:root.dark`}),`. That selector is specificity (0,2,0),
deliberately, so that it wins over the light values whatever the injection order — including over
`,(0,n.jsx)(t.code,{children:`brand.css`}),`, even though it is imported later. A `,(0,n.jsx)(t.code,{children:`:root { … }`}),` override in `,(0,n.jsx)(t.code,{children:`brand.css`}),` is (0,1,0),
so in dark mode the dark sheet still wins and your value disappears — whether you wrote
`,(0,n.jsx)(t.code,{children:`var(--sage-600)`}),` or `,(0,n.jsx)(t.code,{children:`#0f766e`}),`.`]}),(0,n.jsxs)(t.p,{children:[`The fix is to write both blocks, `,(0,n.jsx)(t.code,{children:`:root`}),` and `,(0,n.jsx)(t.code,{children:`:root.dark`}),`, as the recipe above does. Preferring a
primitive over a literal remains good practice for consistency with the palette, but it is not what
makes an override survive the theme.`]})]}),(0,n.jsxs)(r,{title:`An inverted surface comes out light on light`,children:[(0,n.jsxs)(t.p,{children:[`A different trap, and a real one. `,(0,n.jsx)(t.code,{children:`--font-neutral-black`}),` and `,(0,n.jsx)(t.code,{children:`--font-neutral-white`}),` mean "the black
text colour" and "the white text colour", and galactik lightens `,(0,n.jsx)(t.strong,{children:`both`}),` in dark mode — so using
them as a pair gives light text on a light ground.`]}),(0,n.jsxs)(t.p,{children:[`For a surface that has to invert, `,(0,n.jsx)(t.code,{children:`--font-primary-dark`}),` with `,(0,n.jsx)(t.code,{children:`--bg-neutral-white`}),` is the pair that
actually does: roughly 11:1 in light and 10:1 in dark.`]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Filters and facets`,href:`/mint/search/filters-and-facets`,children:(0,n.jsx)(t.p,{children:`The first customisation most integrations really need: which columns the user can narrow by.`})}),(0,n.jsx)(o,{title:`Glossary`,href:`/mint/start/glossary`,children:(0,n.jsx)(t.p,{children:`The terms this documentation uses that belong to Mint rather than to the platform.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};