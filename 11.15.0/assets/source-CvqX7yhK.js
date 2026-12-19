import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Principal store`,description:`The signed-in user's data, loaded once and shared through a signal store — initials, admin status, and user-override state.`,icon:`UserRound`},i=`

\`PrincipalStore\` holds the authenticated user's data — name, email, administrator status, password expiry —
loaded once via \`initialize()\` and shared by every consumer through NgRx Signals.

## Minimal example [#minimal-example]

<CodeSample id="principal-store-basic" title="Reading the signed-in user's name and initials">
  <Lang value="angular">
    \`\`\`ts title="user-badge.component.ts"
    import { Component, inject } from "@angular/core";
    import { PrincipalStore } from "@sinequa/atomic-angular";

    @Component({
      selector: "user-badge",
      template: \`<span>{{ principal.fullName() }} ({{ principal.initials() }})</span>\`,
    })
    export class UserBadgeComponent {
      protected readonly principal = inject(PrincipalStore);
    }
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

\`initialize()\` fetches the principal through the shared client (so it goes through the same auth handling as
the rest of \`@sinequa/atomic\` — cookies included, and the SSO-aware auto-authentication flag) and patches the
store. Concurrent calls — a guard awaiting the fetch while another initialization is already in flight — share
the same promise rather than issuing two requests.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 525.965 672.1119999999999&#x22; width=&#x22;525.965&#x22; height=&#x22;672.1119999999999&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;Call&#x22; data-to=&#x22;Pending&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;196.589,44.900000000000006 196.589,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Pending&#x22; data-to=&#x22;Await&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;163.12033333333335,260.24333333333334 163.12033333333335,390.61199999999997 98.9995,390.61199999999997 98.99949999999998,482.912&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Pending&#x22; data-to=&#x22;State&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;230.05766666666665,260.24333333333334 230.05766666666665,329.712 294.1785,329.712 294.1785,410.012&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;State&#x22; data-to=&#x22;Fetch&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;294.1785,446.912 294.1785,482.912&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Fetch&#x22; data-to=&#x22;Loaded&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;ok&#x22; points=&#x22;264.70983333333334,519.8119999999999 264.70983333333334,543.8119999999999 166.949,543.8119999999999 166.949,624.1119999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Fetch&#x22; data-to=&#x22;Err&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;error&#x22; points=&#x22;323.64716666666664,519.8119999999999 323.64716666666664,543.8119999999999 421.408,543.8119999999999 421.408,624.1119999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Pending&#x22; data-to=&#x22;Await&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;80.9995&#x22; y=&#x22;397.61199999999997&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;98.7345&#x22; y=&#x22;412.76199999999994&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Pending&#x22; data-to=&#x22;State&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;279.1785&#x22; y=&#x22;336.712&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;293.9435&#x22; y=&#x22;351.86199999999997&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Fetch&#x22; data-to=&#x22;Loaded&#x22; data-label=&#x22;ok&#x22;>
  <rect x=&#x22;151.949&#x22; y=&#x22;550.8119999999999&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;166.714&#x22; y=&#x22;565.9619999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>ok</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Fetch&#x22; data-to=&#x22;Err&#x22; data-label=&#x22;error&#x22;>
  <rect x=&#x22;399.408&#x22; y=&#x22;550.8119999999999&#x22; width=&#x22;43.786&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;421.30100000000004&#x22; y=&#x22;565.9619999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>error</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Call&#x22; data-label=&#x22;initialize()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;148.197&#x22; y=&#x22;8&#x22; width=&#x22;96.78399999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;196.589&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>initialize()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Pending&#x22; data-label=&#x22;a fetch already in flight?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;196.589,92.89999999999999 296.995,193.30599999999998 196.589,293.712 96.183,193.30599999999998&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;196.589&#x22; y=&#x22;193.30599999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>a fetch already in flight?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Await&#x22; data-label=&#x22;return the same promise&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;482.912&#x22; width=&#x22;181.99899999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;98.99949999999998&#x22; y=&#x22;501.36199999999997&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>return the same promise</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;State&#x22; data-label=&#x22;patchState: loading&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;217.99899999999997&#x22; y=&#x22;410.012&#x22; width=&#x22;152.35900000000004&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;294.1785&#x22; y=&#x22;428.462&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>patchState: loading</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Fetch&#x22; data-label=&#x22;client.api.principal.get()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;205.7725&#x22; y=&#x22;482.912&#x22; width=&#x22;176.81199999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;294.1785&#x22; y=&#x22;501.36199999999997&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>client.api.principal.get()</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Loaded&#x22; data-label=&#x22;patchState: loaded, principal fields set&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;37.047000000000025&#x22; y=&#x22;624.1119999999999&#x22; width=&#x22;259.804&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;166.949&#x22; y=&#x22;642.5619999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>patchState: loaded, principal fields set</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Err&#x22; data-label=&#x22;patchState: error, rethrow&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;324.851&#x22; y=&#x22;624.1119999999999&#x22; width=&#x22;193.114&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;421.408&#x22; y=&#x22;642.5619999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>patchState: error, rethrow</text>
</g>
</svg>"
  chart="flowchart TD
    Call[&#x22;initialize()&#x22;] --> Pending{&#x22;a fetch already in flight?&#x22;}
    Pending -->|yes| Await[&#x22;return the same promise&#x22;]
    Pending -->|no| State[&#x22;patchState: loading&#x22;]
    State --> Fetch[&#x22;client.api.principal.get()&#x22;]
    Fetch -->|ok| Loaded[&#x22;patchState: loaded, principal fields set&#x22;]
    Fetch -->|error| Err[&#x22;patchState: error, rethrow&#x22;]"
/>

## Options [#options]

<TypeTable
  type="{
  allowUserOverride: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;isAdministrator() and not userOverrideActive() — whether impersonation can be started.&#x22; },
  isOverridingUser: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;Whether an admin impersonation is currently active.&#x22; },
  initials: { type: &#x22;Signal<string>&#x22;, description: &#x22;Uppercase initials derived from fullName — empty string with no name loaded.&#x22; },
  state: { type: '&#x22;initial&#x22; | &#x22;loading&#x22; | &#x22;loaded&#x22; | &#x22;error&#x22;', description: &#x22;Load state, read by AuthGuard to decide whether to (re)initialize.&#x22; },
  &#x22;initialize()&#x22;: { type: &#x22;() => Promise<void>&#x22;, description: &#x22;Fetches and patches the principal. De-duplicates concurrent calls.&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A component reads stale principal fields right after sign-in">
    Read \`state()\` before trusting the other fields, or await \`initialize()\` yourself — a freshly-mounted
    component may render before the store's own \`initialize()\` call (typically from \`AuthGuard\`) has resolved.
  </Accordion>

  <Accordion title="PrincipalService.getPrincipal() is still imported somewhere">
    \`PrincipalService\` is deprecated in favor of this store and will be removed in a future version — read
    \`inject(PrincipalStore)\` and the fields directly, or \`getState(PrincipalStore)\` for a plain snapshot, instead
    of subscribing to an \`Observable\`.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="AuthGuard" href="/atomic-angular/auth/auth-guard">
    The guard that loads this store before letting a protected route through.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`PrincipalStore` holds the authenticated user's data — name, email, administrator status, password expiry —\nloaded once via `initialize()` and shared by every consumer through NgRx Signals."},{heading:`how-it-works`,content:"`initialize()` fetches the principal through the shared client (so it goes through the same auth handling as\nthe rest of `@sinequa/atomic` — cookies included, and the SSO-aware auto-authentication flag) and patches the\nstore. Concurrent calls — a guard awaiting the fetch while another initialization is already in flight — share\nthe same promise rather than issuing two requests."},{heading:`options`,content:`<TypeTable
  type="{
  allowUserOverride: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;isAdministrator() and not userOverrideActive() — whether impersonation can be started.&#x22; },
  isOverridingUser: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;Whether an admin impersonation is currently active.&#x22; },
  initials: { type: &#x22;Signal<string>&#x22;, description: &#x22;Uppercase initials derived from fullName — empty string with no name loaded.&#x22; },
  state: { type: '&#x22;initial&#x22; | &#x22;loading&#x22; | &#x22;loaded&#x22; | &#x22;error&#x22;', description: &#x22;Load state, read by AuthGuard to decide whether to (re)initialize.&#x22; },
  &#x22;initialize()&#x22;: { type: &#x22;() => Promise<void>&#x22;, description: &#x22;Fetches and patches the principal. De-duplicates concurrent calls.&#x22; },
}"
/>`},{heading:`pitfalls`,content:"Read `state()` before trusting the other fields, or await `initialize()` yourself — a freshly-mounted\ncomponent may render before the store's own `initialize()` call (typically from `AuthGuard`) has resolved."},{heading:`pitfalls`,content:"`PrincipalService` is deprecated in favor of this store and will be removed in a future version — read\n`inject(PrincipalStore)` and the fields directly, or `getState(PrincipalStore)` for a plain snapshot, instead\nof subscribing to an `Observable`."},{heading:`whats-next`,content:`The guard that loads this store before letting a protected route through.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`PrincipalStore`}),` holds the authenticated user's data — name, email, administrator status, password expiry —
loaded once via `,(0,n.jsx)(t.code,{children:`initialize()`}),` and shared by every consumer through NgRx Signals.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`principal-store-basic`,title:`Reading the signed-in user's name and initials`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`user-badge.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, inject } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { PrincipalStore } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"user-badge"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`<span>{{ principal.fullName() }} ({{ principal.initials() }})</span>`"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` UserBadgeComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` principal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(PrincipalStore);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`initialize()`}),` fetches the principal through the shared client (so it goes through the same auth handling as
the rest of `,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),` — cookies included, and the SSO-aware auto-authentication flag) and patches the
store. Concurrent calls — a guard awaiting the fetch while another initialization is already in flight — share
the same promise rather than issuing two requests.`]}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 525.965 672.1119999999999" width="525.965" height="672.1119999999999" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="Call" data-to="Pending" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="196.589,44.900000000000006 196.589,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Pending" data-to="Await" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="163.12033333333335,260.24333333333334 163.12033333333335,390.61199999999997 98.9995,390.61199999999997 98.99949999999998,482.912" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Pending" data-to="State" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="230.05766666666665,260.24333333333334 230.05766666666665,329.712 294.1785,329.712 294.1785,410.012" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="State" data-to="Fetch" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="294.1785,446.912 294.1785,482.912" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Fetch" data-to="Loaded" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="ok" points="264.70983333333334,519.8119999999999 264.70983333333334,543.8119999999999 166.949,543.8119999999999 166.949,624.1119999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Fetch" data-to="Err" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="error" points="323.64716666666664,519.8119999999999 323.64716666666664,543.8119999999999 421.408,543.8119999999999 421.408,624.1119999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Pending" data-to="Await" data-label="yes">
  <rect x="80.9995" y="397.61199999999997" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="98.7345" y="412.76199999999994" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="Pending" data-to="State" data-label="no">
  <rect x="279.1785" y="336.712" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="293.9435" y="351.86199999999997" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="Fetch" data-to="Loaded" data-label="ok">
  <rect x="151.949" y="550.8119999999999" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="166.714" y="565.9619999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">ok</text>
</g>
<g class="edge-label" data-from="Fetch" data-to="Err" data-label="error">
  <rect x="399.408" y="550.8119999999999" width="43.786" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="421.30100000000004" y="565.9619999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">error</text>
</g>
<g class="node" data-id="Call" data-label="initialize()" data-shape="rectangle">
  <rect x="148.197" y="8" width="96.78399999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="196.589" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">initialize()</text>
</g>
<g class="node" data-id="Pending" data-label="a fetch already in flight?" data-shape="diamond">
  <polygon points="196.589,92.89999999999999 296.995,193.30599999999998 196.589,293.712 96.183,193.30599999999998" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="196.589" y="193.30599999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">a fetch already in flight?</text>
</g>
<g class="node" data-id="Await" data-label="return the same promise" data-shape="rectangle">
  <rect x="8" y="482.912" width="181.99899999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="98.99949999999998" y="501.36199999999997" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">return the same promise</text>
</g>
<g class="node" data-id="State" data-label="patchState: loading" data-shape="rectangle">
  <rect x="217.99899999999997" y="410.012" width="152.35900000000004" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="294.1785" y="428.462" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">patchState: loading</text>
</g>
<g class="node" data-id="Fetch" data-label="client.api.principal.get()" data-shape="rectangle">
  <rect x="205.7725" y="482.912" width="176.81199999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="294.1785" y="501.36199999999997" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">client.api.principal.get()</text>
</g>
<g class="node" data-id="Loaded" data-label="patchState: loaded, principal fields set" data-shape="rectangle">
  <rect x="37.047000000000025" y="624.1119999999999" width="259.804" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="166.949" y="642.5619999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">patchState: loaded, principal fields set</text>
</g>
<g class="node" data-id="Err" data-label="patchState: error, rethrow" data-shape="rectangle">
  <rect x="324.851" y="624.1119999999999" width="193.114" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="421.408" y="642.5619999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">patchState: error, rethrow</text>
</g>
</svg>`,chart:`flowchart TD
    Call["initialize()"] --> Pending{"a fetch already in flight?"}
    Pending -->|yes| Await["return the same promise"]
    Pending -->|no| State["patchState: loading"]
    State --> Fetch["client.api.principal.get()"]
    Fetch -->|ok| Loaded["patchState: loaded, principal fields set"]
    Fetch -->|error| Err["patchState: error, rethrow"]`}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{allowUserOverride:{type:`Signal<boolean>`,description:`isAdministrator() and not userOverrideActive() — whether impersonation can be started.`},isOverridingUser:{type:`Signal<boolean>`,description:`Whether an admin impersonation is currently active.`},initials:{type:`Signal<string>`,description:`Uppercase initials derived from fullName — empty string with no name loaded.`},state:{type:`"initial" | "loading" | "loaded" | "error"`,description:`Load state, read by AuthGuard to decide whether to (re)initialize.`},"initialize()":{type:`() => Promise<void>`,description:`Fetches and patches the principal. De-duplicates concurrent calls.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`A component reads stale principal fields right after sign-in`,children:(0,n.jsxs)(t.p,{children:[`Read `,(0,n.jsx)(t.code,{children:`state()`}),` before trusting the other fields, or await `,(0,n.jsx)(t.code,{children:`initialize()`}),` yourself — a freshly-mounted
component may render before the store's own `,(0,n.jsx)(t.code,{children:`initialize()`}),` call (typically from `,(0,n.jsx)(t.code,{children:`AuthGuard`}),`) has resolved.`]})}),(0,n.jsx)(r,{title:`PrincipalService.getPrincipal() is still imported somewhere`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`PrincipalService`}),` is deprecated in favor of this store and will be removed in a future version — read
`,(0,n.jsx)(t.code,{children:`inject(PrincipalStore)`}),` and the fields directly, or `,(0,n.jsx)(t.code,{children:`getState(PrincipalStore)`}),` for a plain snapshot, instead
of subscribing to an `,(0,n.jsx)(t.code,{children:`Observable`}),`.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(a,{title:`AuthGuard`,href:`/atomic-angular/auth/auth-guard`,children:(0,n.jsx)(t.p,{children:`The guard that loads this store before letting a protected route through.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};