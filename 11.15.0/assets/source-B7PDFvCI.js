import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`FocusBack`,description:`Send Shift+Tab, pressed at the start of a panel that took the focus by script, back to the element that opened it.`,icon:`CornerUpLeft`},i=`

\`FocusBackDirective\` (\`[focusBack]\`) fixes a keyboard detail of every "list of entries and a panel" layout: after an entry
is activated and the panel takes the focus, Shift+Tab goes back to **that** entry instead of the last one of the list.

## Minimal example [#minimal-example]

<CodeSample id="focus-back-basic" title="A fixed opener and its panel">
  <Lang value="angular">
    \`\`\`ts title="panel.component.ts"
    import { Component, viewChild, type ElementRef } from "@angular/core";
    import { FocusBackDirective } from "@sinequa/atomic-angular";

    @Component({
      selector: "app-panel",
      imports: [FocusBackDirective],
      template: \`
        <button #opener type="button" (click)="open()">Open the panel</button>
        <div #region role="region" aria-label="Panel" tabindex="-1" [focusBack]="opener">
          <input aria-label="Name" />
        </div>
      \`,
    })
    export class PanelComponent {
      private readonly region = viewChild.required<ElementRef<HTMLElement>>("region");

      protected open() {
        this.region().nativeElement.focus();
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

A panel that takes the focus by script has \`tabindex="-1"\`: it is **not** in the Tab order. Shift+Tab from it, or from its
first tabbable element, lands on the previous tabbable element of the document. When the panel follows a list of buttons,
that is the last button, whichever one was activated.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 472.8265 280&#x22; width=&#x22;472.8265&#x22; height=&#x22;280&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<line class=&#x22;lifeline&#x22; data-actor=&#x22;U&#x22; x1=&#x22;70&#x22; y1=&#x22;70&#x22; x2=&#x22;70&#x22; y2=&#x22;250&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;E&#x22; x1=&#x22;210&#x22; y1=&#x22;70&#x22; x2=&#x22;210&#x22; y2=&#x22;250&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<line class=&#x22;lifeline&#x22; data-actor=&#x22;P&#x22; x1=&#x22;374.352&#x22; y1=&#x22;70&#x22; x2=&#x22;374.352&#x22; y2=&#x22;250&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;0.75&#x22; stroke-dasharray=&#x22;6 4&#x22; />
<g class=&#x22;message&#x22; data-from=&#x22;U&#x22; data-to=&#x22;E&#x22; data-label=&#x22;Enter or Space&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;70&#x22; y1=&#x22;90&#x22; x2=&#x22;210&#x22; y2=&#x22;90&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;140&#x22; y=&#x22;80&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>Enter or Space</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;E&#x22; data-to=&#x22;P&#x22; data-label=&#x22;the code focuses the panel&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;210&#x22; y1=&#x22;130&#x22; x2=&#x22;374.352&#x22; y2=&#x22;130&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;292.176&#x22; y=&#x22;120&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>the code focuses the panel</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;U&#x22; data-to=&#x22;P&#x22; data-label=&#x22;Shift+Tab&#x22; data-line-style=&#x22;solid&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;70&#x22; y1=&#x22;170&#x22; x2=&#x22;374.352&#x22; y2=&#x22;170&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;222.176&#x22; y=&#x22;160&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>Shift+Tab</text>
</g>
<g class=&#x22;message&#x22; data-from=&#x22;P&#x22; data-to=&#x22;E&#x22; data-label=&#x22;focusBack sends the focus back to the entry&#x22; data-line-style=&#x22;dashed&#x22; data-arrow-head=&#x22;filled&#x22; data-self=&#x22;false&#x22;>
  <line x1=&#x22;374.352&#x22; y1=&#x22;210&#x22; x2=&#x22;210&#x22; y2=&#x22;210&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; stroke-dasharray=&#x22;6 4&#x22; marker-end=&#x22;url(#seq-arrow)&#x22; />
  <text x=&#x22;292.176&#x22; y=&#x22;200&#x22; font-size=&#x22;11&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-muted)&#x22; dy=&#x22;3.8499999999999996&#x22;>focusBack sends the focus back to the entry</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;U&#x22; data-label=&#x22;User&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;30&#x22; y=&#x22;30&#x22; width=&#x22;80&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;70&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>User</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;E&#x22; data-label=&#x22;Entry (button)&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;154.1225&#x22; y=&#x22;30&#x22; width=&#x22;111.755&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;210&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Entry (button)</text>
</g>
<g class=&#x22;actor&#x22; data-id=&#x22;P&#x22; data-label=&#x22;Panel (tabindex -1)&#x22; data-type=&#x22;participant&#x22;>
  <rect x=&#x22;305.87749999999994&#x22; y=&#x22;30&#x22; width=&#x22;136.949&#x22; height=&#x22;40&#x22; rx=&#x22;4&#x22; ry=&#x22;4&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;374.352&#x22; y=&#x22;50&#x22; font-size=&#x22;13&#x22; text-anchor=&#x22;middle&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Panel (tabindex -1)</text>
</g>
</svg>"
  chart="sequenceDiagram
  participant U as User
  participant E as Entry (button)
  participant P as Panel (tabindex -1)
  U->>E: Enter or Space
  E->>P: the code focuses the panel
  U->>P: Shift+Tab
  P-->>E: focusBack sends the focus back to the entry"
/>

The directive listens to \`keydown\` on its host. It acts only on a plain Shift+Tab (no Ctrl, Alt or Meta) whose target is the host
itself or its first tabbable element. That element is looked up when the key is pressed, and must be enabled, displayed (not
\`display: none\`, not \`visibility: hidden\`, not inside a closed \`<details>\`), not \`inert\`, not taken out of the order by a negative
\`tabindex\`, and not an unchecked radio of a group that has a checked one.

Any other Tab is left to the browser. So is Shift+Tab when there is nothing to go back to, and when the target **refuses the focus**
(disabled, hidden, detached): the focus is tried first, and the key is swallowed only if it landed on the target.

It does not move the focus into the panel: that stays the job of the code that opens it.

## Recipes [#recipes]

<CodeSample id="focus-back-current-entry" title="The target changes: pass a function">
  <Lang value="angular">
    \`\`\`ts title="settings-like.component.ts"
    import { Component, signal, viewChild, type ElementRef } from "@angular/core";
    import { FocusBackDirective } from "@sinequa/atomic-angular";

    @Component({
      selector: "app-settings-like",
      imports: [FocusBackDirective],
      template: \`
        <nav #nav aria-label="Sections">
          @for (entry of entries; track entry) {
            <button type="button" [attr.aria-current]="current() === entry ? 'true' : null" (click)="open(entry, $event)">
              {{ entry }}
            </button>
          }
        </nav>
        <div #region role="region" aria-label="Section" tabindex="-1" [focusBack]="currentEntry">
          <input aria-label="Value" />
        </div>
      \`,
    })
    export class SettingsLikeComponent {
      protected readonly entries = ["Account", "Appearance", "Alerts"];
      protected readonly current = signal("Account");
      private readonly nav = viewChild.required<ElementRef<HTMLElement>>("nav");
      private readonly region = viewChild.required<ElementRef<HTMLElement>>("region");

      protected readonly currentEntry = () => this.nav().nativeElement.querySelector<HTMLElement>('[aria-current="true"]');

      protected open(entry: string, event: MouseEvent) {
        this.current.set(entry);
        // Enter and Space fire a click with \`detail === 0\`: only they move the focus to the panel.
        if (event.detail === 0) queueMicrotask(() => this.region().nativeElement.focus());
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

The function is read when the key is pressed, so it always sees the current entry.

## Options [#options]

<TypeTable
  type="{
  focusBack: {
    type: &#x22;HTMLElement | null | undefined | (() => HTMLElement | null | undefined)&#x22;,
    description: &#x22;Where Shift+Tab goes back to: an element, or a function returning it, read when the key is pressed. Required. Nothing to go back to: the browser decides.&#x22;,
  },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Shift+Tab still lands on the last entry of the list">
    The directive is on an element that does not contain the focus. Put \`[focusBack]\` on the panel that receives it
    (\`tabindex="-1"\`), not on the navigation.
  </Accordion>

  <Accordion title="Shift+Tab from the second field does nothing special">
    That is intended: only the start of the panel goes back. Shift+Tab between two elements of the panel stays native.
  </Accordion>

  <Accordion title="Shift+Tab does nothing special although a target is given">
    The target refused the focus (disabled, hidden, detached, or not focusable), so the directive left the key to the browser.
    Check that the element is enabled and displayed when the key is pressed.
  </Accordion>

  <Accordion title="The focus goes back to the wrong entry">
    A fixed element (\`[focusBack]="opener"\`) never changes. When the entry depends on the state, pass a function that
    reads it.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Settings dialog" href="/atomic-angular/theming-and-shell/settings-dialog">
    The dialog that uses this directive between its navigation and its panels.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:'`FocusBackDirective` (`[focusBack]`) fixes a keyboard detail of every "list of entries and a panel" layout: after an entry\nis activated and the panel takes the focus, Shift+Tab goes back to **that** entry instead of the last one of the list.'},{heading:`how-it-works`,content:`A panel that takes the focus by script has \`tabindex="-1"\`: it is **not** in the Tab order. Shift+Tab from it, or from its
first tabbable element, lands on the previous tabbable element of the document. When the panel follows a list of buttons,
that is the last button, whichever one was activated.`},{heading:`how-it-works`,content:"The directive listens to `keydown` on its host. It acts only on a plain Shift+Tab (no Ctrl, Alt or Meta) whose target is the host\nitself or its first tabbable element. That element is looked up when the key is pressed, and must be enabled, displayed (not\n`display: none`, not `visibility: hidden`, not inside a closed `<details>`), not `inert`, not taken out of the order by a negative\n`tabindex`, and not an unchecked radio of a group that has a checked one."},{heading:`how-it-works`,content:`Any other Tab is left to the browser. So is Shift+Tab when there is nothing to go back to, and when the target **refuses the focus**
(disabled, hidden, detached): the focus is tried first, and the key is swallowed only if it landed on the target.`},{heading:`how-it-works`,content:`It does not move the focus into the panel: that stays the job of the code that opens it.`},{heading:`recipes`,content:`The function is read when the key is pressed, so it always sees the current entry.`},{heading:`options`,content:`<TypeTable
  type="{
  focusBack: {
    type: &#x22;HTMLElement | null | undefined | (() => HTMLElement | null | undefined)&#x22;,
    description: &#x22;Where Shift+Tab goes back to: an element, or a function returning it, read when the key is pressed. Required. Nothing to go back to: the browser decides.&#x22;,
  },
}"
/>`},{heading:`pitfalls`,content:'The directive is on an element that does not contain the focus. Put `[focusBack]` on the panel that receives it\n(`tabindex="-1"`), not on the navigation.'},{heading:`pitfalls`,content:`That is intended: only the start of the panel goes back. Shift+Tab between two elements of the panel stays native.`},{heading:`pitfalls`,content:`The target refused the focus (disabled, hidden, detached, or not focusable), so the directive left the key to the browser.
Check that the element is enabled and displayed when the key is pressed.`},{heading:`pitfalls`,content:'A fixed element (`[focusBack]="opener"`) never changes. When the entry depends on the state, pass a function that\nreads it.'},{heading:`whats-next`,content:`The dialog that uses this directive between its navigation and its panels.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`FocusBackDirective`}),` (`,(0,n.jsx)(t.code,{children:`[focusBack]`}),`) fixes a keyboard detail of every "list of entries and a panel" layout: after an entry
is activated and the panel takes the focus, Shift+Tab goes back to `,(0,n.jsx)(t.strong,{children:`that`}),` entry instead of the last one of the list.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`focus-back-basic`,title:`A fixed opener and its panel`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`panel.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, viewChild, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` ElementRef } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { FocusBackDirective } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"app-panel"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [FocusBackDirective],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button #opener type="button" (click)="open()">Open the panel</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div #region role="region" aria-label="Panel" tabindex="-1" [focusBack]="opener">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <input aria-label="Name" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` PanelComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` region`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` viewChild.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`required`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`ElementRef`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`HTMLElement`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"region"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` open`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`region`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`().nativeElement.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`focus`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[`A panel that takes the focus by script has `,(0,n.jsx)(t.code,{children:`tabindex="-1"`}),`: it is `,(0,n.jsx)(t.strong,{children:`not`}),` in the Tab order. Shift+Tab from it, or from its
first tabbable element, lands on the previous tabbable element of the document. When the panel follows a list of buttons,
that is the last button, whichever one was activated.`]}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 472.8265 280" width="472.8265" height="280" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<line class="lifeline" data-actor="U" x1="70" y1="70" x2="70" y2="250" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="E" x1="210" y1="70" x2="210" y2="250" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<line class="lifeline" data-actor="P" x1="374.352" y1="70" x2="374.352" y2="250" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />
<g class="message" data-from="U" data-to="E" data-label="Enter or Space" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="70" y1="90" x2="210" y2="90" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="140" y="80" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">Enter or Space</text>
</g>
<g class="message" data-from="E" data-to="P" data-label="the code focuses the panel" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="210" y1="130" x2="374.352" y2="130" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="292.176" y="120" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">the code focuses the panel</text>
</g>
<g class="message" data-from="U" data-to="P" data-label="Shift+Tab" data-line-style="solid" data-arrow-head="filled" data-self="false">
  <line x1="70" y1="170" x2="374.352" y2="170" stroke="var(--_line)" stroke-width="1" marker-end="url(#seq-arrow)" />
  <text x="222.176" y="160" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">Shift+Tab</text>
</g>
<g class="message" data-from="P" data-to="E" data-label="focusBack sends the focus back to the entry" data-line-style="dashed" data-arrow-head="filled" data-self="false">
  <line x1="374.352" y1="210" x2="210" y2="210" stroke="var(--_line)" stroke-width="1" stroke-dasharray="6 4" marker-end="url(#seq-arrow)" />
  <text x="292.176" y="200" font-size="11" text-anchor="middle" font-weight="400" fill="var(--_text-muted)" dy="3.8499999999999996">focusBack sends the focus back to the entry</text>
</g>
<g class="actor" data-id="U" data-label="User" data-type="participant">
  <rect x="30" y="30" width="80" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="70" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">User</text>
</g>
<g class="actor" data-id="E" data-label="Entry (button)" data-type="participant">
  <rect x="154.1225" y="30" width="111.755" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="210" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">Entry (button)</text>
</g>
<g class="actor" data-id="P" data-label="Panel (tabindex -1)" data-type="participant">
  <rect x="305.87749999999994" y="30" width="136.949" height="40" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="1" />
  <text x="374.352" y="50" font-size="13" text-anchor="middle" font-weight="500" fill="var(--_text)" dy="4.55">Panel (tabindex -1)</text>
</g>
</svg>`,chart:`sequenceDiagram
  participant U as User
  participant E as Entry (button)
  participant P as Panel (tabindex -1)
  U->>E: Enter or Space
  E->>P: the code focuses the panel
  U->>P: Shift+Tab
  P-->>E: focusBack sends the focus back to the entry`}),`
`,(0,n.jsxs)(t.p,{children:[`The directive listens to `,(0,n.jsx)(t.code,{children:`keydown`}),` on its host. It acts only on a plain Shift+Tab (no Ctrl, Alt or Meta) whose target is the host
itself or its first tabbable element. That element is looked up when the key is pressed, and must be enabled, displayed (not
`,(0,n.jsx)(t.code,{children:`display: none`}),`, not `,(0,n.jsx)(t.code,{children:`visibility: hidden`}),`, not inside a closed `,(0,n.jsx)(t.code,{children:`<details>`}),`), not `,(0,n.jsx)(t.code,{children:`inert`}),`, not taken out of the order by a negative
`,(0,n.jsx)(t.code,{children:`tabindex`}),`, and not an unchecked radio of a group that has a checked one.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Any other Tab is left to the browser. So is Shift+Tab when there is nothing to go back to, and when the target `,(0,n.jsx)(t.strong,{children:`refuses the focus`}),`
(disabled, hidden, detached): the focus is tried first, and the key is swallowed only if it landed on the target.`]}),`
`,(0,n.jsx)(t.p,{children:`It does not move the focus into the panel: that stays the job of the code that opens it.`}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(s,{id:`focus-back-current-entry`,title:`The target changes: pass a function`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`settings-like.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal, viewChild, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` ElementRef } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { FocusBackDirective } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"app-settings-like"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [FocusBackDirective],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <nav #nav aria-label="Sections">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      @for (entry of entries; track entry) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <button type="button" [attr.aria-current]="current() === entry ? 'true' : null" (click)="open(entry, $event)">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          {{ entry }}`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </nav>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div #region role="region" aria-label="Section" tabindex="-1" [focusBack]="currentEntry">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <input aria-label="Value" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SettingsLikeComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` entries`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Account"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Appearance"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Alerts"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`];`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` current`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Account"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` nav`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` viewChild.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`required`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`ElementRef`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`HTMLElement`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"nav"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` region`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` viewChild.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`required`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`ElementRef`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`HTMLElement`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"region"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` currentEntry`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`nav`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`().nativeElement.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`querySelector`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`HTMLElement`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'[aria-current="true"]'`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` open`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`entry`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` MouseEvent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.current.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`set`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(entry);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:"    // Enter and Space fire a click with `detail === 0`: only they move the focus to the panel."})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    if`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (event.detail `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`===`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` 0`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`queueMicrotask`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(() `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`region`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`().nativeElement.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`focus`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`());`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.p,{children:`The function is read when the key is pressed, so it always sees the current entry.`}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{focusBack:{type:`HTMLElement | null | undefined | (() => HTMLElement | null | undefined)`,description:`Where Shift+Tab goes back to: an element, or a function returning it, read when the key is pressed. Required. Nothing to go back to: the browser decides.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`Shift+Tab still lands on the last entry of the list`,children:(0,n.jsxs)(t.p,{children:[`The directive is on an element that does not contain the focus. Put `,(0,n.jsx)(t.code,{children:`[focusBack]`}),` on the panel that receives it
(`,(0,n.jsx)(t.code,{children:`tabindex="-1"`}),`), not on the navigation.`]})}),(0,n.jsx)(r,{title:`Shift+Tab from the second field does nothing special`,children:(0,n.jsx)(t.p,{children:`That is intended: only the start of the panel goes back. Shift+Tab between two elements of the panel stays native.`})}),(0,n.jsx)(r,{title:`Shift+Tab does nothing special although a target is given`,children:(0,n.jsx)(t.p,{children:`The target refused the focus (disabled, hidden, detached, or not focusable), so the directive left the key to the browser.
Check that the element is enabled and displayed when the key is pressed.`})}),(0,n.jsx)(r,{title:`The focus goes back to the wrong entry`,children:(0,n.jsxs)(t.p,{children:[`A fixed element (`,(0,n.jsx)(t.code,{children:`[focusBack]="opener"`}),`) never changes. When the entry depends on the state, pass a function that
reads it.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(a,{title:`Settings dialog`,href:`/atomic-angular/theming-and-shell/settings-dialog`,children:(0,n.jsx)(t.p,{children:`The dialog that uses this directive between its navigation and its panels.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};