import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Overflow Actions`,description:`The row of secondary actions of a document — bookmark, copy the link, expand — as aligned icon buttons, with a "…" menu for the ones that do not fit.`,icon:`Ellipsis`},i=`

\`<overflow-actions>\` is the row of secondary actions next to the title of a document, in a preview header or a result
card: the bookmark toggle, a button that copies the link of the document and a button that expands the view. They are
aligned 24px icon buttons; once there are more than \`maxInline\` of them, the extra ones go into a "…" menu that closes
the row.

\`\`\`html
<overflow-actions [article]="article()" [canExpand]="canExpand()" [expanded]="expanded()" (expandToggle)="toggle()" />
\`\`\`

The component only reports what was asked: \`expandToggle\` says the expand button was pressed, and the host does the
expanding (it is the host that knows what a bigger view is). The labels, the tooltips and the "Link copied" toast are
translated by the component, in its own \`overflow-actions\` scope (English, French and German).

## Minimal example [#minimal-example]

<CodeSample id="overflow-actions-basic" title="The default row in the header of a preview">
  <Lang value="angular">
    \`\`\`ts title="my-preview-header.component.ts"
    import { Component, input, signal } from "@angular/core";
    import { OverflowActionsComponent } from "@sinequa/atomic-angular";
    import type { Article } from "@sinequa/atomic";

    @Component({
      selector: "my-preview-header",
      imports: [OverflowActionsComponent],
      template: \`
        <h2>{{ article().title }}</h2>
        <overflow-actions [article]="article()" [expanded]="expanded()" (expandToggle)="expanded.set(!expanded())" />
      \`,
    })
    export class MyPreviewHeaderComponent {
      readonly article = input.required<Article>();
      readonly expanded = signal(false);
    }
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

The built-in buttons come first, in this order, then the \`actions\` of the host:

1. **Bookmark** (\`<bookmark-button>\`), when there is an \`article\`. It is a stateful button of its own, so it always stays
   in the row, and it counts in \`maxInline\`.
2. **Copy link**, when the article has an \`http:\` or \`https:\` \`url1\`. It copies the link, shows a check for two seconds
   and announces "Link copied to clipboard".
3. **Expand**, unless \`canExpand\` is \`false\`. It turns into **Back to the page** while \`expanded\` is \`true\`; the
   two states have their own icons (\`ExpandIcon\` and \`CollapseIcon\` of \`@sinequa/galactik\`).
4. The \`actions\` of the host.

The first \`maxInline\` places of the row (3 by default) are filled in that order and the rest goes into the "…" menu:
with the three built-in buttons, the menu only appears once the host adds an action. Content projected into the
component is never counted: it follows the buttons in the row, as it is.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 1028.221 205.697&#x22; width=&#x22;1028.221&#x22; height=&#x22;205.697&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;192.22199999999998,102.8485 240.22199999999998,102.8485&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;385.171,102.8485 433.171,102.8485&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;591.2518333333333,71.23233333333334 658.8679999999999,71.23233333333334 658.8679999999999,70.3985 743.3679999999999,70.3985&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;E&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;591.2518333333333,134.4646666666667 658.8679999999999,134.4646666666667 658.8679999999999,135.2985 743.3679999999999,135.2985&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;C&#x22; data-to=&#x22;D&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;666.8679999999999&#x22; y=&#x22;54.398500000000006&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;681.6329999999999&#x22; y=&#x22;69.5485&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;C&#x22; data-to=&#x22;E&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;666.8679999999999&#x22; y=&#x22;119.29849999999999&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;684.603&#x22; y=&#x22;134.4485&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;Built-in buttons that apply&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;84.3985&#x22; width=&#x22;184.22199999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;100.11099999999999&#x22; y=&#x22;102.8485&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Built-in buttons that apply</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;actions of the host&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;240.22199999999998&#x22; y=&#x22;84.3985&#x22; width=&#x22;144.949&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;312.6965&#x22; y=&#x22;102.8485&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>actions of the host</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;More than maxInline?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;528.0195,8 622.8679999999999,102.8485 528.0195,197.697 433.171,102.8485&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;528.0195&#x22; y=&#x22;102.8485&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>More than maxInline?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;All in the row&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;743.3679999999999&#x22; y=&#x22;51.948499999999996&#x22; width=&#x22;113.827&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;800.2814999999999&#x22; y=&#x22;70.3985&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>All in the row</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;First ones in the row, the rest in the menu&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;743.3679999999999&#x22; y=&#x22;116.8485&#x22; width=&#x22;273.883&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;880.3095&#x22; y=&#x22;135.2985&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>First ones in the row, the rest in the menu</text>
</g>
</svg>"
  chart="flowchart LR
  A[Built-in buttons that apply] --> B[actions of the host]
  B --> C{More than maxInline?}
  C -->|no| D[All in the row]
  C -->|yes| E[First ones in the row, the rest in the menu]"
/>

## Recipes [#recipes]

### Switch a built-in button off [#switch-a-built-in-button-off]

Per component with \`config\`, or once for the application with the \`OVERFLOW_ACTIONS_CONFIG\` token. A partial value is
merged over the defaults (all three on), and the \`config\` input is merged over the token.

<CodeSample id="overflow-actions-config" title="No copy-link button anywhere in the application">
  <Lang value="angular">
    \`\`\`ts title="app.config.ts"
    import type { ApplicationConfig } from "@angular/core";
    import { OVERFLOW_ACTIONS_CONFIG } from "@sinequa/atomic-angular";

    export const appConfig: ApplicationConfig = {
      providers: [{ provide: OVERFLOW_ACTIONS_CONFIG, useValue: { copyLink: false } }],
    };
    \`\`\`
  </Lang>
</CodeSample>

### Add actions that may overflow [#add-actions-that-may-overflow]

Give \`actions\` a list of \`OverflowAction\` (an \`id\`, an already translated \`label\` and an icon component). They follow the
built-in buttons and move into the menu once the row is full. \`selected\` emits the \`id\` of the one that was chosen, from
its button or from the menu.

<CodeSample id="overflow-actions-actions" title="Download and share, which overflow into the menu">
  <Lang value="angular">
    \`\`\`ts title="my-actions.component.ts"
    import { Component, input } from "@angular/core";
    import { OverflowActionsComponent, type OverflowAction } from "@sinequa/atomic-angular";
    import type { Article } from "@sinequa/atomic";
    import { DownloadIcon, SendIcon } from "@sinequa/galactik";

    @Component({
      selector: "my-actions",
      imports: [OverflowActionsComponent],
      template: \`<overflow-actions [article]="article()" [actions]="actions" (selected)="run($event)" />\`,
    })
    export class MyActionsComponent {
      readonly article = input.required<Article>();

      protected readonly actions: OverflowAction[] = [
        { id: "download", label: "Download", icon: DownloadIcon },
        { id: "share", label: "Share", icon: SendIcon },
      ];

      protected run(id: string): void {
        console.log("chosen:", id);
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

### Add a button that never goes into the menu [#add-a-button-that-never-goes-into-the-menu]

Project it. It sits in the row after the built-in buttons, as it is: give it an accessible name and the look of the
others (\`variant="tertiary" scheme="neutral" size="sm" [iconOnly]="true"\`).

\`\`\`html
<overflow-actions [article]="article()">
  <button type="button" variant="tertiary" scheme="neutral" size="sm" [iconOnly]="true" aria-label="Print" (click)="print()">
    <printer-icon />
  </button>
</overflow-actions>
\`\`\`

## Options [#options]

<TypeTable
  type="{
  article: { type: &#x22;Article | undefined&#x22;, description: &#x22;The document the actions are about. Without one there is no bookmark and no link to copy.&#x22; },
  bookmarkTarget: { type: '&#x22;bookmarks&#x22; | &#x22;collections&#x22;', default: '&#x22;bookmarks&#x22;', description: &#x22;Where the bookmark button files the document: the user's bookmarks, or the collections (a click opens the add-to-collection panel). Same as the target input of the bookmark button.&#x22; },
  config: { type: &#x22;Partial<OverflowActionsConfig>&#x22;, default: &#x22;{}&#x22;, description: &#x22;Which built-in buttons to bring (\`bookmark\`, \`copyLink\`, \`expand\`), merged over OVERFLOW_ACTIONS_CONFIG and the defaults (all on).&#x22; },
  canExpand: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;false where there is no bigger container to grow into (a full-screen sheet): the expand button goes.&#x22; },
  expanded: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;The view is expanded: the expand button turns into its counterpart.&#x22; },
  actions: { type: &#x22;readonly OverflowAction[]&#x22;, default: &#x22;[]&#x22;, description: &#x22;Actions of the host that follow the built-in ones, and overflow into the menu with them.&#x22; },
  maxInline: { type: &#x22;number&#x22;, default: &#x22;3&#x22;, description: &#x22;How many actions stay in the row, the bookmark included. The others go into the menu.&#x22; },
}"
/>

Outputs: \`expandToggle\` (\`OutputEmitterRef<void>\`), fired when the expand or back button is pressed, and \`selected\`
(\`OutputEmitterRef<string>\`), fired with the \`id\` of the host action that was chosen.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The expand button does nothing">
    The component does not expand anything: it emits \`expandToggle\` and the host flips its own state (and passes it back in
    \`expanded\`, which only changes the label and the icon). Without a listener on \`expandToggle\` the button is inert.
  </Accordion>

  <Accordion title="The copy-link button is missing">
    It needs an \`article\` whose \`url1\` is an \`http:\` or \`https:\` link: a missing, relative or \`javascript:\` url leaves the
    button out on purpose, because it is not something to share.
  </Accordion>

  <Accordion title="My projected buttons do not go into the menu">
    Projected content is never counted in \`maxInline\`: it stays in the row after the built-in buttons. Use \`actions\` for
    what may overflow.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Preview Header" href="/atomic-angular/preview/preview-header">
    The title row these actions usually go into, through its actions slot.
  </Card>

  <Card title="Preview Content" href="/atomic-angular/preview/preview-content">
    The preview surface the expanded view is made for.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:'`<overflow-actions>` is the row of secondary actions next to the title of a document, in a preview header or a result\ncard: the bookmark toggle, a button that copies the link of the document and a button that expands the view. They are\naligned 24px icon buttons; once there are more than `maxInline` of them, the extra ones go into a "…" menu that closes\nthe row.'},{heading:void 0,content:'The component only reports what was asked: `expandToggle` says the expand button was pressed, and the host does the\nexpanding (it is the host that knows what a bigger view is). The labels, the tooltips and the "Link copied" toast are\ntranslated by the component, in its own `overflow-actions` scope (English, French and German).'},{heading:`how-it-works`,content:"The built-in buttons come first, in this order, then the `actions` of the host:"},{heading:`how-it-works`,content:"**Bookmark** (`<bookmark-button>`), when there is an `article`. It is a stateful button of its own, so it always stays\nin the row, and it counts in `maxInline`."},{heading:`how-it-works`,content:'**Copy link**, when the article has an `http:` or `https:` `url1`. It copies the link, shows a check for two seconds\nand announces "Link copied to clipboard".'},{heading:`how-it-works`,content:"**Expand**, unless `canExpand` is `false`. It turns into **Back to the page** while `expanded` is `true`; the\ntwo states have their own icons (`ExpandIcon` and `CollapseIcon` of `@sinequa/galactik`)."},{heading:`how-it-works`,content:"The `actions` of the host."},{heading:`how-it-works`,content:`The first \`maxInline\` places of the row (3 by default) are filled in that order and the rest goes into the "…" menu:
with the three built-in buttons, the menu only appears once the host adds an action. Content projected into the
component is never counted: it follows the buttons in the row, as it is.`},{heading:`switch-a-built-in-button-off`,content:"Per component with `config`, or once for the application with the `OVERFLOW_ACTIONS_CONFIG` token. A partial value is\nmerged over the defaults (all three on), and the `config` input is merged over the token."},{heading:`add-actions-that-may-overflow`,content:"Give `actions` a list of `OverflowAction` (an `id`, an already translated `label` and an icon component). They follow the\nbuilt-in buttons and move into the menu once the row is full. `selected` emits the `id` of the one that was chosen, from\nits button or from the menu."},{heading:`add-a-button-that-never-goes-into-the-menu`,content:'Project it. It sits in the row after the built-in buttons, as it is: give it an accessible name and the look of the\nothers (`variant="tertiary" scheme="neutral" size="sm" [iconOnly]="true"`).'},{heading:`options`,content:`<TypeTable
  type="{
  article: { type: &#x22;Article | undefined&#x22;, description: &#x22;The document the actions are about. Without one there is no bookmark and no link to copy.&#x22; },
  bookmarkTarget: { type: '&#x22;bookmarks&#x22; | &#x22;collections&#x22;', default: '&#x22;bookmarks&#x22;', description: &#x22;Where the bookmark button files the document: the user's bookmarks, or the collections (a click opens the add-to-collection panel). Same as the target input of the bookmark button.&#x22; },
  config: { type: &#x22;Partial<OverflowActionsConfig>&#x22;, default: &#x22;{}&#x22;, description: &#x22;Which built-in buttons to bring (\`bookmark\`, \`copyLink\`, \`expand\`), merged over OVERFLOW_ACTIONS_CONFIG and the defaults (all on).&#x22; },
  canExpand: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22;, description: &#x22;false where there is no bigger container to grow into (a full-screen sheet): the expand button goes.&#x22; },
  expanded: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;The view is expanded: the expand button turns into its counterpart.&#x22; },
  actions: { type: &#x22;readonly OverflowAction[]&#x22;, default: &#x22;[]&#x22;, description: &#x22;Actions of the host that follow the built-in ones, and overflow into the menu with them.&#x22; },
  maxInline: { type: &#x22;number&#x22;, default: &#x22;3&#x22;, description: &#x22;How many actions stay in the row, the bookmark included. The others go into the menu.&#x22; },
}"
/>`},{heading:`options`,content:"Outputs: `expandToggle` (`OutputEmitterRef<void>`), fired when the expand or back button is pressed, and `selected`\n(`OutputEmitterRef<string>`), fired with the `id` of the host action that was chosen."},{heading:`pitfalls`,content:"The component does not expand anything: it emits `expandToggle` and the host flips its own state (and passes it back in\n`expanded`, which only changes the label and the icon). Without a listener on `expandToggle` the button is inert."},{heading:`pitfalls`,content:"It needs an `article` whose `url1` is an `http:` or `https:` link: a missing, relative or `javascript:` url leaves the\nbutton out on purpose, because it is not something to share."},{heading:`pitfalls`,content:"Projected content is never counted in `maxInline`: it stays in the row after the built-in buttons. Use `actions` for\nwhat may overflow."},{heading:`whats-next`,content:`The title row these actions usually go into, through its actions slot.`},{heading:`whats-next`,content:`The preview surface the expanded view is made for.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`switch-a-built-in-button-off`,content:`Switch a built-in button off`},{id:`add-actions-that-may-overflow`,content:`Add actions that may overflow`},{id:`add-a-button-that-never-goes-into-the-menu`,content:`Add a button that never goes into the menu`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#switch-a-built-in-button-off`,title:(0,n.jsx)(n.Fragment,{children:`Switch a built-in button off`})},{depth:3,url:`#add-actions-that-may-overflow`,title:(0,n.jsx)(n.Fragment,{children:`Add actions that may overflow`})},{depth:3,url:`#add-a-button-that-never-goes-into-the-menu`,title:(0,n.jsx)(n.Fragment,{children:`Add a button that never goes into the menu`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<overflow-actions>`}),` is the row of secondary actions next to the title of a document, in a preview header or a result
card: the bookmark toggle, a button that copies the link of the document and a button that expands the view. They are
aligned 24px icon buttons; once there are more than `,(0,n.jsx)(t.code,{children:`maxInline`}),` of them, the extra ones go into a "…" menu that closes
the row.`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`overflow-actions`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` [article]`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"article()"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` [canExpand]`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"canExpand()"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` [expanded]`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"expanded()"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` (expandToggle)`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"toggle()"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]})})})}),`
`,(0,n.jsxs)(t.p,{children:[`The component only reports what was asked: `,(0,n.jsx)(t.code,{children:`expandToggle`}),` says the expand button was pressed, and the host does the
expanding (it is the host that knows what a bigger view is). The labels, the tooltips and the "Link copied" toast are
translated by the component, in its own `,(0,n.jsx)(t.code,{children:`overflow-actions`}),` scope (English, French and German).`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`overflow-actions-basic`,title:`The default row in the header of a preview`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`my-preview-header.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, input, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { OverflowActionsComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Article } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"my-preview-header"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [OverflowActionsComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <h2>{{ article().title }}</h2>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <overflow-actions [article]="article()" [expanded]="expanded()" (expandToggle)="expanded.set(!expanded())" />`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` MyPreviewHeaderComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` input.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`required`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>();`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` expanded`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[`The built-in buttons come first, in this order, then the `,(0,n.jsx)(t.code,{children:`actions`}),` of the host:`]}),`
`,(0,n.jsxs)(t.ol,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Bookmark`}),` (`,(0,n.jsx)(t.code,{children:`<bookmark-button>`}),`), when there is an `,(0,n.jsx)(t.code,{children:`article`}),`. It is a stateful button of its own, so it always stays
in the row, and it counts in `,(0,n.jsx)(t.code,{children:`maxInline`}),`.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Copy link`}),`, when the article has an `,(0,n.jsx)(t.code,{children:`http:`}),` or `,(0,n.jsx)(t.code,{children:`https:`}),` `,(0,n.jsx)(t.code,{children:`url1`}),`. It copies the link, shows a check for two seconds
and announces "Link copied to clipboard".`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Expand`}),`, unless `,(0,n.jsx)(t.code,{children:`canExpand`}),` is `,(0,n.jsx)(t.code,{children:`false`}),`. It turns into `,(0,n.jsx)(t.strong,{children:`Back to the page`}),` while `,(0,n.jsx)(t.code,{children:`expanded`}),` is `,(0,n.jsx)(t.code,{children:`true`}),`; the
two states have their own icons (`,(0,n.jsx)(t.code,{children:`ExpandIcon`}),` and `,(0,n.jsx)(t.code,{children:`CollapseIcon`}),` of `,(0,n.jsx)(t.code,{children:`@sinequa/galactik`}),`).`]}),`
`,(0,n.jsxs)(t.li,{children:[`The `,(0,n.jsx)(t.code,{children:`actions`}),` of the host.`]}),`
`]}),`
`,(0,n.jsxs)(t.p,{children:[`The first `,(0,n.jsx)(t.code,{children:`maxInline`}),` places of the row (3 by default) are filled in that order and the rest goes into the "…" menu:
with the three built-in buttons, the menu only appears once the host adds an action. Content projected into the
component is never counted: it follows the buttons in the row, as it is.`]}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1028.221 205.697" width="1028.221" height="205.697" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="192.22199999999998,102.8485 240.22199999999998,102.8485" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="385.171,102.8485 433.171,102.8485" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="591.2518333333333,71.23233333333334 658.8679999999999,71.23233333333334 658.8679999999999,70.3985 743.3679999999999,70.3985" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="E" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="591.2518333333333,134.4646666666667 658.8679999999999,134.4646666666667 658.8679999999999,135.2985 743.3679999999999,135.2985" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="C" data-to="D" data-label="no">
  <rect x="666.8679999999999" y="54.398500000000006" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="681.6329999999999" y="69.5485" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="C" data-to="E" data-label="yes">
  <rect x="666.8679999999999" y="119.29849999999999" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="684.603" y="134.4485" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="node" data-id="A" data-label="Built-in buttons that apply" data-shape="rectangle">
  <rect x="8" y="84.3985" width="184.22199999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="100.11099999999999" y="102.8485" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Built-in buttons that apply</text>
</g>
<g class="node" data-id="B" data-label="actions of the host" data-shape="rectangle">
  <rect x="240.22199999999998" y="84.3985" width="144.949" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="312.6965" y="102.8485" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">actions of the host</text>
</g>
<g class="node" data-id="C" data-label="More than maxInline?" data-shape="diamond">
  <polygon points="528.0195,8 622.8679999999999,102.8485 528.0195,197.697 433.171,102.8485" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="528.0195" y="102.8485" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">More than maxInline?</text>
</g>
<g class="node" data-id="D" data-label="All in the row" data-shape="rectangle">
  <rect x="743.3679999999999" y="51.948499999999996" width="113.827" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="800.2814999999999" y="70.3985" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">All in the row</text>
</g>
<g class="node" data-id="E" data-label="First ones in the row, the rest in the menu" data-shape="rectangle">
  <rect x="743.3679999999999" y="116.8485" width="273.883" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="880.3095" y="135.2985" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">First ones in the row, the rest in the menu</text>
</g>
</svg>`,chart:`flowchart LR
  A[Built-in buttons that apply] --> B[actions of the host]
  B --> C{More than maxInline?}
  C -->|no| D[All in the row]
  C -->|yes| E[First ones in the row, the rest in the menu]`}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`switch-a-built-in-button-off`,children:`Switch a built-in button off`}),`
`,(0,n.jsxs)(t.p,{children:[`Per component with `,(0,n.jsx)(t.code,{children:`config`}),`, or once for the application with the `,(0,n.jsx)(t.code,{children:`OVERFLOW_ACTIONS_CONFIG`}),` token. A partial value is
merged over the defaults (all three on), and the `,(0,n.jsx)(t.code,{children:`config`}),` input is merged over the token.`]}),`
`,(0,n.jsx)(s,{id:`overflow-actions-config`,title:`No copy-link button anywhere in the application`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`app.config.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ApplicationConfig } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { OVERFLOW_ACTIONS_CONFIG } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` appConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ApplicationConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  providers: [{ provide: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`OVERFLOW_ACTIONS_CONFIG`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, useValue: { copyLink: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`false`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` } }],`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`};`})})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`add-actions-that-may-overflow`,children:`Add actions that may overflow`}),`
`,(0,n.jsxs)(t.p,{children:[`Give `,(0,n.jsx)(t.code,{children:`actions`}),` a list of `,(0,n.jsx)(t.code,{children:`OverflowAction`}),` (an `,(0,n.jsx)(t.code,{children:`id`}),`, an already translated `,(0,n.jsx)(t.code,{children:`label`}),` and an icon component). They follow the
built-in buttons and move into the menu once the row is full. `,(0,n.jsx)(t.code,{children:`selected`}),` emits the `,(0,n.jsx)(t.code,{children:`id`}),` of the one that was chosen, from
its button or from the menu.`]}),`
`,(0,n.jsx)(s,{id:`overflow-actions-actions`,title:`Download and share, which overflow into the menu`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`my-actions.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, input } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { OverflowActionsComponent, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` OverflowAction } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Article } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { DownloadIcon, SendIcon } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"my-actions"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [OverflowActionsComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<overflow-actions [article]="article()" [actions]="actions" (selected)="run($event)" />`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` MyActionsComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` input.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`required`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Article`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` actions`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` OverflowAction`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[] `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    { id: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"download"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, label: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Download"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, icon: DownloadIcon },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    { id: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"share"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, label: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Share"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, icon: SendIcon },`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ];`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` run`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`id`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`)`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` void`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    console.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"chosen:"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, id);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`add-a-button-that-never-goes-into-the-menu`,children:`Add a button that never goes into the menu`}),`
`,(0,n.jsxs)(t.p,{children:[`Project it. It sits in the row after the built-in buttons, as it is: give it an accessible name and the look of the
others (`,(0,n.jsx)(t.code,{children:`variant="tertiary" scheme="neutral" size="sm" [iconOnly]="true"`}),`).`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`overflow-actions`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` [article]`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"article()"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"button"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` variant`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"tertiary"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` scheme`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"neutral"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` size`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sm"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` [iconOnly]`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"true"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` aria-label`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Print"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` (click)`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"print()"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`printer-icon`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  </`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`overflow-actions`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{article:{type:`Article | undefined`,description:`The document the actions are about. Without one there is no bookmark and no link to copy.`},bookmarkTarget:{type:`"bookmarks" | "collections"`,default:`"bookmarks"`,description:`Where the bookmark button files the document: the user's bookmarks, or the collections (a click opens the add-to-collection panel). Same as the target input of the bookmark button.`},config:{type:`Partial<OverflowActionsConfig>`,default:`{}`,description:"Which built-in buttons to bring (`bookmark`, `copyLink`, `expand`), merged over OVERFLOW_ACTIONS_CONFIG and the defaults (all on)."},canExpand:{type:`boolean`,default:`true`,description:`false where there is no bigger container to grow into (a full-screen sheet): the expand button goes.`},expanded:{type:`boolean`,default:`false`,description:`The view is expanded: the expand button turns into its counterpart.`},actions:{type:`readonly OverflowAction[]`,default:`[]`,description:`Actions of the host that follow the built-in ones, and overflow into the menu with them.`},maxInline:{type:`number`,default:`3`,description:`How many actions stay in the row, the bookmark included. The others go into the menu.`}}}),`
`,(0,n.jsxs)(t.p,{children:[`Outputs: `,(0,n.jsx)(t.code,{children:`expandToggle`}),` (`,(0,n.jsx)(t.code,{children:`OutputEmitterRef<void>`}),`), fired when the expand or back button is pressed, and `,(0,n.jsx)(t.code,{children:`selected`}),`
(`,(0,n.jsx)(t.code,{children:`OutputEmitterRef<string>`}),`), fired with the `,(0,n.jsx)(t.code,{children:`id`}),` of the host action that was chosen.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`The expand button does nothing`,children:(0,n.jsxs)(t.p,{children:[`The component does not expand anything: it emits `,(0,n.jsx)(t.code,{children:`expandToggle`}),` and the host flips its own state (and passes it back in
`,(0,n.jsx)(t.code,{children:`expanded`}),`, which only changes the label and the icon). Without a listener on `,(0,n.jsx)(t.code,{children:`expandToggle`}),` the button is inert.`]})}),(0,n.jsx)(r,{title:`The copy-link button is missing`,children:(0,n.jsxs)(t.p,{children:[`It needs an `,(0,n.jsx)(t.code,{children:`article`}),` whose `,(0,n.jsx)(t.code,{children:`url1`}),` is an `,(0,n.jsx)(t.code,{children:`http:`}),` or `,(0,n.jsx)(t.code,{children:`https:`}),` link: a missing, relative or `,(0,n.jsx)(t.code,{children:`javascript:`}),` url leaves the
button out on purpose, because it is not something to share.`]})}),(0,n.jsx)(r,{title:`My projected buttons do not go into the menu`,children:(0,n.jsxs)(t.p,{children:[`Projected content is never counted in `,(0,n.jsx)(t.code,{children:`maxInline`}),`: it stays in the row after the built-in buttons. Use `,(0,n.jsx)(t.code,{children:`actions`}),` for
what may overflow.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`Preview Header`,href:`/atomic-angular/preview/preview-header`,children:(0,n.jsx)(t.p,{children:`The title row these actions usually go into, through its actions slot.`})}),(0,n.jsx)(a,{title:`Preview Content`,href:`/atomic-angular/preview/preview-content`,children:(0,n.jsx)(t.p,{children:`The preview surface the expanded view is made for.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};