import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Link`,description:`Style a native anchor as a navigation link, internal or external, while keeping every native and router semantic intact.`,icon:`LinkHorizontal`},i=`

\`Link\` styles a native \`<a>\` as a navigation link while keeping every native and router semantic intact —
\`href\`, \`routerLink\`, \`target\`, \`aria-current\`, and so on. Hover, active and focus rely on native
pseudo-classes; the current-page and disabled looks react directly to the \`aria-current="page"\` and
\`aria-disabled\` attributes, however they got set.

## Minimal example [#minimal-example]

<CodeSample id="link-basic" title="A styled anchor">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { LinkComponent } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [LinkComponent],
      template: \`<a link href="/pricing">Pricing</a>\`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

\`Link\` never touches \`aria-current\` itself — its styling only reacts to the attribute being present, however
it got there. That is what lets Angular Router own it entirely:

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 493.0277499999999 502.50000000000006&#x22; width=&#x22;493.0277499999999&#x22; height=&#x22;502.50000000000006&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;Consumer&#x22; data-to=&#x22;LinkComponent&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;host attribute&#x22; points=&#x22;171.43224999999995,198.10000000000002 171.43224999999995,302.40000000000003 235.90983333333332,302.40000000000003 235.90983333333332,314.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;LinkComponent&#x22; data-to=&#x22;AutoIcon&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;openWindow=true&#x22; points=&#x22;235.90983333333332,351.3 235.90983333333332,363.30000000000007 137.16099999999997,363.30000000000007 137.16099999999997,443.6000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;LinkComponent&#x22; data-to=&#x22;Browser&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;attr.target / attr.rel&#x22; points=&#x22;261.7491666666666,351.3 261.7491666666666,363.30000000000007 360.49799999999993,363.30000000000007 360.49799999999993,443.6000000000001&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Router&#x22; data-to=&#x22;AriaCurrent&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;sets&#x22; points=&#x22;326.22675,44.900000000000006 326.22675,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;AriaCurrent&#x22; data-to=&#x22;LinkComponent&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;matched by CVA selector&#x22; points=&#x22;326.22675,198.10000000000002 326.22675,302.40000000000003 261.7491666666666,302.40000000000003 261.7491666666666,314.40000000000003&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Consumer&#x22; data-to=&#x22;LinkComponent&#x22; data-label=&#x22;host attribute&#x22;>
  <rect x=&#x22;132.43224999999995&#x22; y=&#x22;241.1&#x22; width=&#x22;77.644&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;171.25424999999996&#x22; y=&#x22;256.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>host attribute</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;LinkComponent&#x22; data-to=&#x22;AutoIcon&#x22; data-label=&#x22;openWindow=true&#x22;>
  <rect x=&#x22;85.66099999999999&#x22; y=&#x22;370.30000000000007&#x22; width=&#x22;102.59200000000001&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;136.957&#x22; y=&#x22;385.45000000000005&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>openWindow=true</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;LinkComponent&#x22; data-to=&#x22;Browser&#x22; data-label=&#x22;attr.target / attr.rel&#x22;>
  <rect x=&#x22;309.99799999999993&#x22; y=&#x22;370.30000000000007&#x22; width=&#x22;100.21600000000004&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;360.10599999999994&#x22; y=&#x22;385.45000000000005&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>attr.target / attr.rel</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Router&#x22; data-to=&#x22;AriaCurrent&#x22; data-label=&#x22;sets&#x22;>
  <rect x=&#x22;307.22675&#x22; y=&#x22;87.9&#x22; width=&#x22;37.846000000000004&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;326.14975&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>sets</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;AriaCurrent&#x22; data-to=&#x22;LinkComponent&#x22; data-label=&#x22;matched by CVA selector&#x22;>
  <rect x=&#x22;258.72675&#x22; y=&#x22;241.1&#x22; width=&#x22;134.668&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;326.06075&#x22; y=&#x22;256.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>matched by CVA selector</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Consumer&#x22; data-label=&#x22;Consumer&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;120.07624999999994&#x22; y=&#x22;161.2&#x22; width=&#x22;102.712&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;171.43224999999995&#x22; y=&#x22;179.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Consumer</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;LinkComponent&#x22; data-label=&#x22;&quot;a[link&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;210.07049999999998&#x22; y=&#x22;314.40000000000003&#x22; width=&#x22;77.518&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;248.8295&#x22; y=&#x22;332.85&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>&quot;a[link</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;AutoIcon&#x22; data-label=&#x22;external-link icon (auto, linkIconRight)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;443.6000000000001&#x22; width=&#x22;258.32199999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;137.16099999999997&#x22; y=&#x22;462.05000000000007&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>external-link icon (auto, linkIconRight)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Browser&#x22; data-label=&#x22;new tab/window&#x22; data-shape=&#x22;cylinder&#x22;>
  <rect x=&#x22;294.32199999999995&#x22; y=&#x22;450.6000000000001&#x22; width=&#x22;132.35199999999998&#x22; height=&#x22;36.900000000000006&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;none&#x22; />
  <line x1=&#x22;294.32199999999995&#x22; y1=&#x22;450.6000000000001&#x22; x2=&#x22;294.32199999999995&#x22; y2=&#x22;487.5000000000001&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <line x1=&#x22;426.6739999999999&#x22; y1=&#x22;450.6000000000001&#x22; x2=&#x22;426.6739999999999&#x22; y2=&#x22;487.5000000000001&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <ellipse cx=&#x22;360.49799999999993&#x22; cy=&#x22;487.5000000000001&#x22; rx=&#x22;66.17599999999999&#x22; ry=&#x22;7&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <ellipse cx=&#x22;360.49799999999993&#x22; cy=&#x22;450.6000000000001&#x22; rx=&#x22;66.17599999999999&#x22; ry=&#x22;7&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;360.49799999999993&#x22; y=&#x22;469.05000000000007&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>new tab/window</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Router&#x22; data-label=&#x22;Angular Router (routerLink + routerLinkActive)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;167.42575&#x22; y=&#x22;8&#x22; width=&#x22;317.6019999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;326.2267499999999&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Angular Router (routerLink + routerLinkActive)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;AriaCurrent&#x22; data-label=&#x22;aria-current=page&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;250.78824999999995&#x22; y=&#x22;161.2&#x22; width=&#x22;150.877&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;326.2267499999999&#x22; y=&#x22;179.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>aria-current=page</text>
</g>
</svg>"
  chart="flowchart TD
    Consumer -- host attribute --> LinkComponent[&#x22;a[link] / Link&#x22;]
    LinkComponent -- openWindow=true --> AutoIcon[&#x22;external-link icon (auto, linkIconRight)&#x22;]
    LinkComponent -- &#x22;attr.target / attr.rel&#x22; --> Browser[(&#x22;new tab/window&#x22;)]
    Router[&#x22;Angular Router (routerLink + routerLinkActive)&#x22;] -- sets --> AriaCurrent[&#x22;aria-current=page&#x22;]
    AriaCurrent -- matched by CVA selector --> LinkComponent"
/>

## Recipes [#recipes]

### Router integration [#router-integration]

Let \`routerLinkActive\` + \`[ariaCurrentWhenActive]="'page'"\` drive the current-page look — this is the
supported way, not comparing the current URL by hand.

<CodeSample id="link-router" title="A nav bar with an active-page indicator">
  <Lang value="angular">
    \`\`\`ts title="nav.component.ts"
    import { Component } from "@angular/core";
    import { RouterLink, RouterLinkActive } from "@angular/router";
    import { LinkComponent } from "@sinequa/galactik";

    @Component({
      selector: "app-nav",
      imports: [LinkComponent, RouterLink, RouterLinkActive],
      template: \`
        <nav class="flex flex-wrap items-center gap-4">
          <a link [routerLink]="['/home']" routerLinkActive [ariaCurrentWhenActive]="'page'">Home</a>
          <a link [routerLink]="['/docs']" routerLinkActive [ariaCurrentWhenActive]="'page'">Docs</a>
        </nav>
      \`,
    })
    export class NavComponent {}
    \`\`\`
  </Lang>
</CodeSample>

### External link [#external-link]

\`openWindow\` fully owns \`target\`/\`rel\` — the same way \`disabled\` owns \`aria-disabled\`/\`tabindex\` — and appends
the external-link icon automatically. Don't set \`target\`/\`rel\` manually on a link that binds it, and don't use
it if a custom \`rel\` is needed (use a manual \`link-icon-right\` in that case instead).

\`\`\`html
<a link [openWindow]="true" href="https://docs.sinequa.com">Read the docs</a>
\`\`\`

## Options [#options]

<TypeTable
  type="{
  size: { type: '&#x22;sm&#x22; | &#x22;md&#x22;', default: '&#x22;sm&#x22;', description: '12px / 14px (&#x22;small&#x22;/&#x22;medium&#x22; aliases also accepted).' },
  visited: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Adds the previously-visited bottom-border treatment.&#x22; },
  openWindow: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: 'Sets target=&#x22;_blank&#x22;, rel=&#x22;noopener noreferrer&#x22; and renders the trailing external-link icon.' },
  disabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: 'Sets aria-disabled=&#x22;true&#x22; and tabindex=&#x22;-1&#x22; — native anchors have no real disabled attribute.' },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A disabled link is still reachable by a direct URL, or via a search engine">
    \`disabled\` is a purely visual/semantic flag — native anchors have no real \`disabled\` attribute, so the link
    stays present in the DOM with its \`href\` intact unless you remove that separately. \`aria-disabled\` and
    \`tabindex="-1"\` only take it out of the tab order and suppress hover/active/click styling.
  </Accordion>

  <Accordion title="The current-page style never appears, even though the route matches">
    Check that something is actually setting \`aria-current="page"\` — \`Link\` never sets it itself. The supported
    path is \`routerLinkActive\` + \`[ariaCurrentWhenActive]="'page'"\`; setting it by hand elsewhere risks fighting
    the router for ownership of the same attribute.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Sidebar" href="/galactik/navigation/sidebar">
    Sidebar items follow the exact same aria-current contract as Link.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:'`Link` styles a native `<a>` as a navigation link while keeping every native and router semantic intact —\n`href`, `routerLink`, `target`, `aria-current`, and so on. Hover, active and focus rely on native\npseudo-classes; the current-page and disabled looks react directly to the `aria-current="page"` and\n`aria-disabled` attributes, however they got set.'},{heading:`how-it-works`,content:"`Link` never touches `aria-current` itself — its styling only reacts to the attribute being present, however\nit got there. That is what lets Angular Router own it entirely:"},{heading:`router-integration`,content:"Let `routerLinkActive` + `[ariaCurrentWhenActive]=\"'page'\"` drive the current-page look — this is the\nsupported way, not comparing the current URL by hand."},{heading:`external-link`,content:"`openWindow` fully owns `target`/`rel` — the same way `disabled` owns `aria-disabled`/`tabindex` — and appends\nthe external-link icon automatically. Don't set `target`/`rel` manually on a link that binds it, and don't use\nit if a custom `rel` is needed (use a manual `link-icon-right` in that case instead)."},{heading:`options`,content:`<TypeTable
  type="{
  size: { type: '&#x22;sm&#x22; | &#x22;md&#x22;', default: '&#x22;sm&#x22;', description: '12px / 14px (&#x22;small&#x22;/&#x22;medium&#x22; aliases also accepted).' },
  visited: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Adds the previously-visited bottom-border treatment.&#x22; },
  openWindow: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: 'Sets target=&#x22;_blank&#x22;, rel=&#x22;noopener noreferrer&#x22; and renders the trailing external-link icon.' },
  disabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: 'Sets aria-disabled=&#x22;true&#x22; and tabindex=&#x22;-1&#x22; — native anchors have no real disabled attribute.' },
}"
/>`},{heading:`pitfalls`,content:'`disabled` is a purely visual/semantic flag — native anchors have no real `disabled` attribute, so the link\nstays present in the DOM with its `href` intact unless you remove that separately. `aria-disabled` and\n`tabindex="-1"` only take it out of the tab order and suppress hover/active/click styling.'},{heading:`pitfalls`,content:'Check that something is actually setting `aria-current="page"` — `Link` never sets it itself. The supported\npath is `routerLinkActive` + `[ariaCurrentWhenActive]="\'page\'"`; setting it by hand elsewhere risks fighting\nthe router for ownership of the same attribute.'},{heading:`whats-next`,content:`Sidebar items follow the exact same aria-current contract as Link.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`router-integration`,content:`Router integration`},{id:`external-link`,content:`External link`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#router-integration`,title:(0,n.jsx)(n.Fragment,{children:`Router integration`})},{depth:3,url:`#external-link`,title:(0,n.jsx)(n.Fragment,{children:`External link`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Link`}),` styles a native `,(0,n.jsx)(t.code,{children:`<a>`}),` as a navigation link while keeping every native and router semantic intact —
`,(0,n.jsx)(t.code,{children:`href`}),`, `,(0,n.jsx)(t.code,{children:`routerLink`}),`, `,(0,n.jsx)(t.code,{children:`target`}),`, `,(0,n.jsx)(t.code,{children:`aria-current`}),`, and so on. Hover, active and focus rely on native
pseudo-classes; the current-page and disabled looks react directly to the `,(0,n.jsx)(t.code,{children:`aria-current="page"`}),` and
`,(0,n.jsx)(t.code,{children:`aria-disabled`}),` attributes, however they got set.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`link-basic`,title:`A styled anchor`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { LinkComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [LinkComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<a link href="/pricing">Pricing</a>`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Link`}),` never touches `,(0,n.jsx)(t.code,{children:`aria-current`}),` itself — its styling only reacts to the attribute being present, however
it got there. That is what lets Angular Router own it entirely:`]}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 493.0277499999999 502.50000000000006" width="493.0277499999999" height="502.50000000000006" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="Consumer" data-to="LinkComponent" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="host attribute" points="171.43224999999995,198.10000000000002 171.43224999999995,302.40000000000003 235.90983333333332,302.40000000000003 235.90983333333332,314.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="LinkComponent" data-to="AutoIcon" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="openWindow=true" points="235.90983333333332,351.3 235.90983333333332,363.30000000000007 137.16099999999997,363.30000000000007 137.16099999999997,443.6000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="LinkComponent" data-to="Browser" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="attr.target / attr.rel" points="261.7491666666666,351.3 261.7491666666666,363.30000000000007 360.49799999999993,363.30000000000007 360.49799999999993,443.6000000000001" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Router" data-to="AriaCurrent" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="sets" points="326.22675,44.900000000000006 326.22675,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="AriaCurrent" data-to="LinkComponent" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="matched by CVA selector" points="326.22675,198.10000000000002 326.22675,302.40000000000003 261.7491666666666,302.40000000000003 261.7491666666666,314.40000000000003" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Consumer" data-to="LinkComponent" data-label="host attribute">
  <rect x="132.43224999999995" y="241.1" width="77.644" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="171.25424999999996" y="256.25" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">host attribute</text>
</g>
<g class="edge-label" data-from="LinkComponent" data-to="AutoIcon" data-label="openWindow=true">
  <rect x="85.66099999999999" y="370.30000000000007" width="102.59200000000001" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="136.957" y="385.45000000000005" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">openWindow=true</text>
</g>
<g class="edge-label" data-from="LinkComponent" data-to="Browser" data-label="attr.target / attr.rel">
  <rect x="309.99799999999993" y="370.30000000000007" width="100.21600000000004" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="360.10599999999994" y="385.45000000000005" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">attr.target / attr.rel</text>
</g>
<g class="edge-label" data-from="Router" data-to="AriaCurrent" data-label="sets">
  <rect x="307.22675" y="87.9" width="37.846000000000004" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="326.14975" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">sets</text>
</g>
<g class="edge-label" data-from="AriaCurrent" data-to="LinkComponent" data-label="matched by CVA selector">
  <rect x="258.72675" y="241.1" width="134.668" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="326.06075" y="256.25" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">matched by CVA selector</text>
</g>
<g class="node" data-id="Consumer" data-label="Consumer" data-shape="rectangle">
  <rect x="120.07624999999994" y="161.2" width="102.712" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="171.43224999999995" y="179.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Consumer</text>
</g>
<g class="node" data-id="LinkComponent" data-label="&quot;a[link" data-shape="rectangle">
  <rect x="210.07049999999998" y="314.40000000000003" width="77.518" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="248.8295" y="332.85" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">&quot;a[link</text>
</g>
<g class="node" data-id="AutoIcon" data-label="external-link icon (auto, linkIconRight)" data-shape="rectangle">
  <rect x="8" y="443.6000000000001" width="258.32199999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="137.16099999999997" y="462.05000000000007" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">external-link icon (auto, linkIconRight)</text>
</g>
<g class="node" data-id="Browser" data-label="new tab/window" data-shape="cylinder">
  <rect x="294.32199999999995" y="450.6000000000001" width="132.35199999999998" height="36.900000000000006" fill="var(--_node-fill)" stroke="none" />
  <line x1="294.32199999999995" y1="450.6000000000001" x2="294.32199999999995" y2="487.5000000000001" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <line x1="426.6739999999999" y1="450.6000000000001" x2="426.6739999999999" y2="487.5000000000001" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <ellipse cx="360.49799999999993" cy="487.5000000000001" rx="66.17599999999999" ry="7" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <ellipse cx="360.49799999999993" cy="450.6000000000001" rx="66.17599999999999" ry="7" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="360.49799999999993" y="469.05000000000007" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">new tab/window</text>
</g>
<g class="node" data-id="Router" data-label="Angular Router (routerLink + routerLinkActive)" data-shape="rectangle">
  <rect x="167.42575" y="8" width="317.6019999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="326.2267499999999" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Angular Router (routerLink + routerLinkActive)</text>
</g>
<g class="node" data-id="AriaCurrent" data-label="aria-current=page" data-shape="rectangle">
  <rect x="250.78824999999995" y="161.2" width="150.877" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="326.2267499999999" y="179.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">aria-current=page</text>
</g>
</svg>`,chart:`flowchart TD
    Consumer -- host attribute --> LinkComponent["a[link] / Link"]
    LinkComponent -- openWindow=true --> AutoIcon["external-link icon (auto, linkIconRight)"]
    LinkComponent -- "attr.target / attr.rel" --> Browser[("new tab/window")]
    Router["Angular Router (routerLink + routerLinkActive)"] -- sets --> AriaCurrent["aria-current=page"]
    AriaCurrent -- matched by CVA selector --> LinkComponent`}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`router-integration`,children:`Router integration`}),`
`,(0,n.jsxs)(t.p,{children:[`Let `,(0,n.jsx)(t.code,{children:`routerLinkActive`}),` + `,(0,n.jsx)(t.code,{children:`[ariaCurrentWhenActive]="'page'"`}),` drive the current-page look — this is the
supported way, not comparing the current URL by hand.`]}),`
`,(0,n.jsx)(s,{id:`link-router`,title:`A nav bar with an active-page indicator`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`nav.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { RouterLink, RouterLinkActive } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/router"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { LinkComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"app-nav"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [LinkComponent, RouterLink, RouterLinkActive],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <nav class="flex flex-wrap items-center gap-4">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <a link [routerLink]="['/home']" routerLinkActive [ariaCurrentWhenActive]="'page'">Home</a>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <a link [routerLink]="['/docs']" routerLinkActive [ariaCurrentWhenActive]="'page'">Docs</a>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </nav>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` NavComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`external-link`,children:`External link`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`openWindow`}),` fully owns `,(0,n.jsx)(t.code,{children:`target`}),`/`,(0,n.jsx)(t.code,{children:`rel`}),` — the same way `,(0,n.jsx)(t.code,{children:`disabled`}),` owns `,(0,n.jsx)(t.code,{children:`aria-disabled`}),`/`,(0,n.jsx)(t.code,{children:`tabindex`}),` — and appends
the external-link icon automatically. Don't set `,(0,n.jsx)(t.code,{children:`target`}),`/`,(0,n.jsx)(t.code,{children:`rel`}),` manually on a link that binds it, and don't use
it if a custom `,(0,n.jsx)(t.code,{children:`rel`}),` is needed (use a manual `,(0,n.jsx)(t.code,{children:`link-icon-right`}),` in that case instead).`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`a`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` link`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` [openWindow]`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"true"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` href`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"https://docs.sinequa.com"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>Read the docs</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`a`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{size:{type:`"sm" | "md"`,default:`"sm"`,description:`12px / 14px ("small"/"medium" aliases also accepted).`},visited:{type:`boolean`,default:`false`,description:`Adds the previously-visited bottom-border treatment.`},openWindow:{type:`boolean`,default:`false`,description:`Sets target="_blank", rel="noopener noreferrer" and renders the trailing external-link icon.`},disabled:{type:`boolean`,default:`false`,description:`Sets aria-disabled="true" and tabindex="-1" — native anchors have no real disabled attribute.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`A disabled link is still reachable by a direct URL, or via a search engine`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`disabled`}),` is a purely visual/semantic flag — native anchors have no real `,(0,n.jsx)(t.code,{children:`disabled`}),` attribute, so the link
stays present in the DOM with its `,(0,n.jsx)(t.code,{children:`href`}),` intact unless you remove that separately. `,(0,n.jsx)(t.code,{children:`aria-disabled`}),` and
`,(0,n.jsx)(t.code,{children:`tabindex="-1"`}),` only take it out of the tab order and suppress hover/active/click styling.`]})}),(0,n.jsx)(r,{title:`The current-page style never appears, even though the route matches`,children:(0,n.jsxs)(t.p,{children:[`Check that something is actually setting `,(0,n.jsx)(t.code,{children:`aria-current="page"`}),` — `,(0,n.jsx)(t.code,{children:`Link`}),` never sets it itself. The supported
path is `,(0,n.jsx)(t.code,{children:`routerLinkActive`}),` + `,(0,n.jsx)(t.code,{children:`[ariaCurrentWhenActive]="'page'"`}),`; setting it by hand elsewhere risks fighting
the router for ownership of the same attribute.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(a,{title:`Sidebar`,href:`/galactik/navigation/sidebar`,children:(0,n.jsx)(t.p,{children:`Sidebar items follow the exact same aria-current contract as Link.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};