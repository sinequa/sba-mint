import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Feedback button`,description:`A menu button that lets the user like or dislike the current results, or send a typed message about content, interface, language or anything else, audited for the administrators.`,icon:`MessageSquarePlus`},i=`

\`<feedback>\` (\`SearchFeedbackComponent\`) is a compact menu trigger. Its entries send a thumbs-up or thumbs-down
for the results on screen, or open a dialog where the user types a free-form message. Everything goes through
the audit, nothing is stored client-side.

## Minimal example [#minimal-example]

<CodeSample id="feedback-basic" title="A dismissible feedback button above the results">
  <Lang value="angular">
    \`\`\`ts title="results.component.ts"
    import { Component, input } from "@angular/core";
    import { Result } from "@sinequa/atomic";
    import { SearchFeedbackComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "app-results",
      imports: [SearchFeedbackComponent],
      template: \`
        @if (showFeedback) {
          <feedback [pages]="pages()" (onClose)="showFeedback = false" />
        }
      \`,
    })
    export class ResultsComponent {
      pages = input.required<Result[]>();
      showFeedback = true;
    }
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 627.9090000000001 412&#x22; width=&#x22;627.9090000000001&#x22; height=&#x22;412&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
  <marker id=&#x22;seq-arrow&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;8&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto-start-reverse&#x22;>
    <polygon points=&#x22;0 0, 8 2.5, 0 5&#x22; fill=&#x22;var(--_arrow)&#x22; />
  </marker>
  <marker id=&#x22;seq-arrow-open&#x22; markerWidth=&#x22;8&#x22; markerHeight=&#x22;5&#x22; refX=&#x22;8&#x22; refY=&#x22;2.5&#x22; orient=&#x22;auto-start-reverse&#x22;>
    <polyline points=&#x22;0 0, 8 2.5, 0 5&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_arrow)&#x22; stroke-width=&#x22;1&#x22; />
  </marker>
</defs>
<g class=&#x22;block&#x22; data-type=&#x22;alt&#x22; data-label=&#x22;like or dislike&#x22;>
  <rect x=&#x22;30&#x22; y=&#x22;118&#x22; width=&#x22;567.9090000000001&#x22; height=&#x22;244&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <rect x=&#x22;30&#x22; y=&#x22;118&#x22; width=&#x22;106.75&#x22; height=&#x22;18&#x22; fill=&#x22;var(--_group-hdr)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;36&#x22; y=&#x22;127&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;600&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>alt [like or dislike]</text>
  <line x1=&#x22;30&#x22; y1=&#x22;234&#x22; x2=&#x22;597.9090000000001&#x22; y2=&#x22;234&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
  <text x=&#x22;38&#x22; y=&#x22;248&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;start&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>[content, ui, lang or other]</text>
</g>
<line class=&#x22;lifeline&#x22; data-actor=&#x22;U&#x22; x1=&#x22;80&#x22; y1=&#x22;70&#x22; x2=&#x22;80&#x22; y2=&#x22;382&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;F&#x22; x1=&#x22;220&#x22; y1=&#x22;70&#x22; x2=&#x22;220&#x22; y2=&#x22;382&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;D&#x22; x1=&#x22;370.6435&#x22; y1=&#x22;70&#x22; x2=&#x22;370.6435&#x22; y2=&#x22;382&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;A&#x22; x1=&#x22;532.402&#x22; y1=&#x22;70&#x22; x2=&#x22;532.402&#x22; y2=&#x22;382&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<g class=&#x22;message&#x22; data-from=&#x22;U&#x22; data-to=&#x22;F&#x22; data-label=&#x22;opens the menu&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;80&#x22; y1=&#x22;90&#x22; x2=&#x22;220&#x22; y2=&#x22;90&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;150&#x22; y=&#x22;80&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>opens the menu</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;F&#x22; data-to=&#x22;A&#x22; data-label=&#x22;Search_Like or Search_Disike, with the query state and the record ids of pages&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;220&#x22; y1=&#x22;158&#x22; x2=&#x22;532.402&#x22; y2=&#x22;158&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;376.201&#x22; y=&#x22;148&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>Search_Like or Search_Disike, with the query state and the record ids of pages</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;F&#x22; data-to=&#x22;U&#x22; data-label=&#x22;success toast&#x22; data-line-style=&#x22;dashed&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;220&#x22; y1=&#x22;198&#x22; x2=&#x22;80&#x22; y2=&#x22;198&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; stroke-dasharray=&#x22;6 4&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;150&#x22; y=&#x22;188&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>success toast</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;F&#x22; data-to=&#x22;D&#x22; data-label=&#x22;opens it with the matching type&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;220&#x22; y1=&#x22;262&#x22; x2=&#x22;370.6435&#x22; y2=&#x22;262&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;295.32175&#x22; y=&#x22;252&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>opens it with the matching type</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;U&#x22; data-to=&#x22;D&#x22; data-label=&#x22;types a message and submits&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;80&#x22; y1=&#x22;302&#x22; x2=&#x22;370.6435&#x22; y2=&#x22;302&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;225.32175&#x22; y=&#x22;292&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>types a message and submits</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;D&#x22; data-to=&#x22;A&#x22; data-label=&#x22;UserFeedback_UserFeedback&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;370.6435&#x22; y1=&#x22;342&#x22; x2=&#x22;532.402&#x22; y2=&#x22;342&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;451.52275000000003&#x22; y=&#x22;332&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>UserFeedback_UserFeedback</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;U&#x22; data-label=&#x22;User&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;40&#x22; y=&#x22;30&#x22; width=&#x22;80&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;80&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>User</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;F&#x22; data-label=&#x22;feedback&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;175.608&#x22; y=&#x22;30&#x22; width=&#x22;88.78399999999999&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;220&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>feedback</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;D&#x22; data-label=&#x22;Feedback dialog&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;304.39200000000005&#x22; y=&#x22;30&#x22; width=&#x22;132.503&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;370.6435&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Feedback dialog</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;A&#x22; data-label=&#x22;AuditService&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;476.89500000000004&#x22; y=&#x22;30&#x22; width=&#x22;111.01400000000001&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;532.402&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>AuditService</text>
</g>
</svg>"
  chart="sequenceDiagram
  participant U as User
  participant F as feedback
  participant D as Feedback dialog
  participant A as AuditService
  U->>F: opens the menu
  alt like or dislike
    F->>A: Search_Like or Search_Disike, with the query state and the record ids of pages
    F-->>U: success toast
  else content, ui, lang or other
    F->>D: opens it with the matching type
    U->>D: types a message and submits
    D->>A: UserFeedback_UserFeedback
  end"
/>

The record ids of every page in \`pages\` are included in the like/dislike audit payload, so the administrators
know which documents were on screen. Liking and disliking are mutually exclusive: once one is chosen, the
other entry is hidden.

Which entries appear comes from \`general.feedback\` in the application configuration — see
[Feature flags](/atomic-angular/reference/feature-flags). Every switch defaults to on, and when all six are off the
button is not rendered at all.

## Recipes [#recipes]

### Inline in a row of options [#inline-in-a-row-of-options]

By default the button carries a close cross: it is a suggestion the user can dismiss, and \`onClose\` tells you to
hide it. When the button belongs to the page, remove the cross with \`[dismissible]="false"\`, and use \`size="sm"\`
to match compact neighbours.

<CodeSample id="feedback-inline" title="Not dismissible, compact size">
  <Lang value="angular">
    \`\`\`ts title="result-options.component.ts"
    import { Component } from "@angular/core";
    import { SearchFeedbackComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "app-result-options",
      imports: [SearchFeedbackComponent],
      template: \`<feedback [pages]="[]" [dismissible]="false" size="sm" />\`,
    })
    export class ResultOptionsComponent {}
    \`\`\`
  </Lang>
</CodeSample>

### Choosing a variant [#choosing-a-variant]

\`variant\` and \`size\` are forwarded to the underlying galactik button, so they accept its values.

<CodeSample id="feedback-variant" title="Primary variant, large size">
  <Lang value="angular">
    \`\`\`ts title="banner.component.ts"
    import { Component } from "@angular/core";
    import { SearchFeedbackComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "app-banner",
      imports: [SearchFeedbackComponent],
      template: \`<feedback [pages]="[]" variant="primary" size="lg" />\`,
    })
    export class BannerComponent {}
    \`\`\`
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{
  pages: { type: &#x22;Result[]&#x22;, description: &#x22;Required. The result pages currently shown, their record ids go into the audit payload.&#x22; },
  variant: { type: 'ButtonVariants[&#x22;variant&#x22;]', default: '&#x22;secondary&#x22;', description: &#x22;Variant of the trigger button.&#x22; },
  size: { type: 'ButtonVariants[&#x22;size&#x22;]', default: '&#x22;md&#x22;', description: &#x22;Size of the trigger button. sm fits a row of result options.&#x22; },
  dismissible: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Shows the close cross on the button. Turn it off where the button belongs to the page.&#x22; },
  onClose: { type: &#x22;EventEmitter<void>&#x22;, description: &#x22;Output, emitted when the user clicks the close cross. Never emitted when dismissible is false.&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The button does not appear">
    Every key of \`general.feedback\` is off, so \`showButton\` is false and the component renders nothing. Check the
    configuration with the [feature flags editor](/atomic-angular/reference/feature-flags).
  </Accordion>

  <Accordion title="The like/dislike audit event is named Search_Disike">
    The typo is the actual event type sent to the server, kept as is so existing audit reports keep matching. Filter
    on \`Search_Disike\`, not \`Search_Dislike\`.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Feature flags" href="/atomic-angular/reference/feature-flags">
    The \`general.feedback\` switches that decide which entries the menu shows.
  </Card>

  <Card title="Alerts" href="/atomic-angular/notifications/alerts">
    The other user-facing notification of this section.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`<feedback>` (`SearchFeedbackComponent`) is a compact menu trigger. Its entries send a thumbs-up or thumbs-down\nfor the results on screen, or open a dialog where the user types a free-form message. Everything goes through\nthe audit, nothing is stored client-side."},{heading:`how-it-works`,content:`The record ids of every page in \`pages\` are included in the like/dislike audit payload, so the administrators
know which documents were on screen. Liking and disliking are mutually exclusive: once one is chosen, the
other entry is hidden.`},{heading:`how-it-works`,content:`Which entries appear comes from \`general.feedback\` in the application configuration — see
Feature flags. Every switch defaults to on, and when all six are off the
button is not rendered at all.`},{heading:`inline-in-a-row-of-options`,content:'By default the button carries a close cross: it is a suggestion the user can dismiss, and `onClose` tells you to\nhide it. When the button belongs to the page, remove the cross with `[dismissible]="false"`, and use `size="sm"`\nto match compact neighbours.'},{heading:`choosing-a-variant`,content:"`variant` and `size` are forwarded to the underlying galactik button, so they accept its values."},{heading:`options`,content:`<TypeTable
  type="{
  pages: { type: &#x22;Result[]&#x22;, description: &#x22;Required. The result pages currently shown, their record ids go into the audit payload.&#x22; },
  variant: { type: 'ButtonVariants[&#x22;variant&#x22;]', default: '&#x22;secondary&#x22;', description: &#x22;Variant of the trigger button.&#x22; },
  size: { type: 'ButtonVariants[&#x22;size&#x22;]', default: '&#x22;md&#x22;', description: &#x22;Size of the trigger button. sm fits a row of result options.&#x22; },
  dismissible: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;Shows the close cross on the button. Turn it off where the button belongs to the page.&#x22; },
  onClose: { type: &#x22;EventEmitter<void>&#x22;, description: &#x22;Output, emitted when the user clicks the close cross. Never emitted when dismissible is false.&#x22; },
}"
/>`},{heading:`pitfalls`,content:"Every key of `general.feedback` is off, so `showButton` is false and the component renders nothing. Check the\nconfiguration with the feature flags editor."},{heading:`pitfalls`,content:"The typo is the actual event type sent to the server, kept as is so existing audit reports keep matching. Filter\non `Search_Disike`, not `Search_Dislike`."},{heading:`whats-next`,content:"The `general.feedback` switches that decide which entries the menu shows."},{heading:`whats-next`,content:`The other user-facing notification of this section.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`inline-in-a-row-of-options`,content:`Inline in a row of options`},{id:`choosing-a-variant`,content:`Choosing a variant`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#inline-in-a-row-of-options`,title:(0,n.jsx)(n.Fragment,{children:`Inline in a row of options`})},{depth:3,url:`#choosing-a-variant`,title:(0,n.jsx)(n.Fragment,{children:`Choosing a variant`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<feedback>`}),` (`,(0,n.jsx)(t.code,{children:`SearchFeedbackComponent`}),`) is a compact menu trigger. Its entries send a thumbs-up or thumbs-down
for the results on screen, or open a dialog where the user types a free-form message. Everything goes through
the audit, nothing is stored client-side.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`feedback-basic`,title:`A dismissible feedback button above the results`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`results.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, input } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Result } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SearchFeedbackComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"app-results"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [SearchFeedbackComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    @if (showFeedback) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <feedback [pages]="pages()" (onClose)="showFeedback = false" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    }`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ResultsComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  pages`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` input.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`required`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Result`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[]>();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`  showFeedback`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 627.9090000000001 412" width="627.9090000000001" height="412" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
  <marker id="seq-arrow" markerWidth="8" markerHeight="5" refX="8" refY="2.5" orient="auto-start-reverse">
    <polygon points="0 0, 8 2.5, 0 5" fill="var(--_arrow)" />
  </marker>
  <marker id="seq-arrow-open" markerWidth="8" markerHeight="5" refX="8" refY="2.5" orient="auto-start-reverse">
    <polyline points="0 0, 8 2.5, 0 5" fill="none" stroke="var(--_arrow)" stroke-width="1" />
  </marker>
</defs>
<g class="block" data-type="alt" data-label="like or dislike">
  <rect x="30" y="118" width="567.9090000000001" height="244" rx="0" ry="0" fill="none" stroke="var(--_node-stroke)" stroke-width="1" />
  <rect x="30" y="118" width="106.75" height="18" fill="var(--_group-hdr)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="36" y="127" font-size="11" font-weight="600" fill="var(--_text-sec)" dy="3.8499999999999996">alt [like or dislike]</text>
  <line x1="30" y1="234" x2="597.9090000000001" y2="234" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
  <text x="38" y="248" font-size="11" text-anchor="start" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">[content, ui, lang or other]</text>
</g>
<line class="lifeline" data-actor="U" x1="80" y1="70" x2="80" y2="382" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="F" x1="220" y1="70" x2="220" y2="382" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="D" x1="370.6435" y1="70" x2="370.6435" y2="382" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="A" x1="532.402" y1="70" x2="532.402" y2="382" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<g class="message" data-from="U" data-to="F" data-label="opens the menu" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="80" y1="90" x2="220" y2="90" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="150" y="80" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">opens the menu</text>
</g>
<g class="message" data-from="F" data-to="A" data-label="Search_Like or Search_Disike, with the query state and the record ids of pages" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="220" y1="158" x2="532.402" y2="158" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="376.201" y="148" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">Search_Like or Search_Disike, with the query state and the record ids of pages</text>
</g>
<g class="message" data-from="F" data-to="U" data-label="success toast" data-line-style="dashed" data-arrow-head="filled" data-self="false">
  <line x1="220" y1="198" x2="80" y2="198" stroke="var(--_line)" stroke-width="1" stroke-dasharray="6 4" marker-end="url(#seq-arrow)" />
  <text x="150" y="188" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">success toast</text>
</g>
<g class="message" data-from="F" data-to="D" data-label="opens it with the matching type" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="220" y1="262" x2="370.6435" y2="262" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="295.32175" y="252" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">opens it with the matching type</text>
</g>
<g class="message" data-from="U" data-to="D" data-label="types a message and submits" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="80" y1="302" x2="370.6435" y2="302" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="225.32175" y="292" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">types a message and submits</text>
</g>
<g class="message" data-from="D" data-to="A" data-label="UserFeedback_UserFeedback" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="370.6435" y1="342" x2="532.402" y2="342" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="451.52275000000003" y="332" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">UserFeedback_UserFeedback</text>
</g>
<g class="actor" data-id="U" data-label="User" data-type="participant">
  <rect x="40" y="30" width="80" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="80" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">User</text>
</g>
<g class="actor" data-id="F" data-label="feedback" data-type="participant">
  <rect x="175.608" y="30" width="88.78399999999999" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="220" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">feedback</text>
</g>
<g class="actor" data-id="D" data-label="Feedback dialog" data-type="participant">
  <rect x="304.39200000000005" y="30" width="132.503" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="370.6435" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">Feedback dialog</text>
</g>
<g class="actor" data-id="A" data-label="AuditService" data-type="participant">
  <rect x="476.89500000000004" y="30" width="111.01400000000001" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="532.402" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">AuditService</text>
</g>
</svg>`,chart:`sequenceDiagram
  participant U as User
  participant F as feedback
  participant D as Feedback dialog
  participant A as AuditService
  U->>F: opens the menu
  alt like or dislike
    F->>A: Search_Like or Search_Disike, with the query state and the record ids of pages
    F-->>U: success toast
  else content, ui, lang or other
    F->>D: opens it with the matching type
    U->>D: types a message and submits
    D->>A: UserFeedback_UserFeedback
  end`}),`
`,(0,n.jsxs)(t.p,{children:[`The record ids of every page in `,(0,n.jsx)(t.code,{children:`pages`}),` are included in the like/dislike audit payload, so the administrators
know which documents were on screen. Liking and disliking are mutually exclusive: once one is chosen, the
other entry is hidden.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Which entries appear comes from `,(0,n.jsx)(t.code,{children:`general.feedback`}),` in the application configuration — see
`,(0,n.jsx)(t.a,{href:`/atomic-angular/reference/feature-flags`,children:`Feature flags`}),`. Every switch defaults to on, and when all six are off the
button is not rendered at all.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`inline-in-a-row-of-options`,children:`Inline in a row of options`}),`
`,(0,n.jsxs)(t.p,{children:[`By default the button carries a close cross: it is a suggestion the user can dismiss, and `,(0,n.jsx)(t.code,{children:`onClose`}),` tells you to
hide it. When the button belongs to the page, remove the cross with `,(0,n.jsx)(t.code,{children:`[dismissible]="false"`}),`, and use `,(0,n.jsx)(t.code,{children:`size="sm"`}),`
to match compact neighbours.`]}),`
`,(0,n.jsx)(s,{id:`feedback-inline`,title:`Not dismissible, compact size`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`result-options.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SearchFeedbackComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"app-result-options"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [SearchFeedbackComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<feedback [pages]="[]" [dismissible]="false" size="sm" />`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ResultOptionsComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`choosing-a-variant`,children:`Choosing a variant`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`variant`}),` and `,(0,n.jsx)(t.code,{children:`size`}),` are forwarded to the underlying galactik button, so they accept its values.`]}),`
`,(0,n.jsx)(s,{id:`feedback-variant`,title:`Primary variant, large size`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`banner.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SearchFeedbackComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"app-banner"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [SearchFeedbackComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<feedback [pages]="[]" variant="primary" size="lg" />`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` BannerComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{pages:{type:`Result[]`,description:`Required. The result pages currently shown, their record ids go into the audit payload.`},variant:{type:`ButtonVariants["variant"]`,default:`"secondary"`,description:`Variant of the trigger button.`},size:{type:`ButtonVariants["size"]`,default:`"md"`,description:`Size of the trigger button. sm fits a row of result options.`},dismissible:{type:`boolean`,default:`true`,description:`Shows the close cross on the button. Turn it off where the button belongs to the page.`},onClose:{type:`EventEmitter<void>`,description:`Output, emitted when the user clicks the close cross. Never emitted when dismissible is false.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`The button does not appear`,children:(0,n.jsxs)(t.p,{children:[`Every key of `,(0,n.jsx)(t.code,{children:`general.feedback`}),` is off, so `,(0,n.jsx)(t.code,{children:`showButton`}),` is false and the component renders nothing. Check the
configuration with the `,(0,n.jsx)(t.a,{href:`/atomic-angular/reference/feature-flags`,children:`feature flags editor`}),`.`]})}),(0,n.jsx)(r,{title:`The like/dislike audit event is named Search_Disike`,children:(0,n.jsxs)(t.p,{children:[`The typo is the actual event type sent to the server, kept as is so existing audit reports keep matching. Filter
on `,(0,n.jsx)(t.code,{children:`Search_Disike`}),`, not `,(0,n.jsx)(t.code,{children:`Search_Dislike`}),`.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`Feature flags`,href:`/atomic-angular/reference/feature-flags`,children:(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.code,{children:`general.feedback`}),` switches that decide which entries the menu shows.`]})}),(0,n.jsx)(a,{title:`Alerts`,href:`/atomic-angular/notifications/alerts`,children:(0,n.jsx)(t.p,{children:`The other user-facing notification of this section.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};