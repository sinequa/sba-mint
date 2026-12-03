import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Notifications`,description:`How a toast reaches the screen, the local shim that lets the agent raise one without going through the channel, why theming has to go through custom properties, and the failures nobody hears about.`,icon:`Bell`},i=`

Raising a toast is one call. What makes this page worth reading is everything around it: the channel is a
DOM event rather than a service, there is a **second** path that bypasses it, and theming has to cross a
shadow root.

## Raising one [#raising-one]

\`\`\`ts title="anywhere"
import { notify } from "@sinequa/atomic";

notify.success("Bookmark added");
notify.error("Could not save", { description: "The server refused the change." });
\`\`\`

The event carries exactly three things — a \`type\`, a \`message\` and \`options\`. There is &#x2A;*no \`title\`**:
older documentation shows one, and it no longer exists in the type, so an object carrying it does not
compile.

## How it reaches the screen [#how-it-reaches-the-screen]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 598.4349999999998 310.70000000000005&#x22; width=&#x22;598.4349999999998&#x22; height=&#x22;310.70000000000005&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;195.32949999999994,44.900000000000006 195.32949999999994,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;195.32949999999994,129.8 195.32949999999994,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;195.32949999999994,214.70000000000002 195.32949999999994,238.70000000000005 347.9382499999999,238.70000000000005 347.9382499999999,262.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;E&#x22; data-to=&#x22;F&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;500.54699999999985,129.8 500.54699999999985,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;F&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;500.54699999999985,214.70000000000002 500.54699999999985,238.70000000000005 347.9382499999999,238.70000000000005 347.9382499999999,262.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;notify.success&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;131.37649999999994&#x22; y=&#x22;8&#x22; width=&#x22;127.90599999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;195.32949999999994&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>notify.success</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;dispatchEvent, a notification CustomEvent&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;53.94200000000001&#x22; y=&#x22;92.9&#x22; width=&#x22;282.77499999999986&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;195.32949999999994&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>dispatchEvent, a notification CustomEvent</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;one window listener, installed as an environment initialiser&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;177.8&#x22; width=&#x22;374.6589999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;195.32949999999994&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>one window listener, installed as an environment initialiser</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;toast, from sonner-a11y&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;262.8667499999999&#x22; y=&#x22;262.70000000000005&#x22; width=&#x22;170.14299999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;347.9382499999999&#x22; y=&#x22;281.15000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>toast, from sonner-a11y</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;the agent library&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;432.14799999999985&#x22; y=&#x22;92.9&#x22; width=&#x22;136.798&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;500.54699999999985&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>the agent library</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;F&#x22; data-label=&#x22;a local ngx-sonner shim&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;410.6589999999999&#x22; y=&#x22;177.8&#x22; width=&#x22;179.77599999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;500.54699999999985&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>a local ngx-sonner shim</text>
</g>
</svg>"
  chart="flowchart TD
  A[&#x22;notify.success&#x22;] --> B[&#x22;dispatchEvent, a notification CustomEvent&#x22;]
  B --> C[&#x22;one window listener, installed as an environment initialiser&#x22;]
  C --> D[&#x22;toast, from sonner-a11y&#x22;]
  E[&#x22;the agent library&#x22;] --> F[&#x22;a local ngx-sonner shim&#x22;]
  F --> D"
/>

There is no mapping from type to toast: the event's \`type\` indexes the toast library directly, which is
what makes the compiler check that the options line up.

The listener is installed **eagerly**, in the environment phase, on purpose — nothing must be able to fail
before the channel that reports failures exists.

<Callout type="warn" title="A second path bypasses the channel entirely">
  \`@sinequa/agent\` imports \`toast\` from \`ngx-sonner\`, which in this repository is a **local shim** that maps
  that API onto \`sonner-a11y\`. So the agent raises toasts — about twenty call sites — **without dispatching
  the event**.

  Same toaster, same configuration, invisible to anything listening for \`notify\`. Worth knowing before
  concluding a toast came from the application.

  The shim exists only for that import, and it deliberately does not declare \`sonner-a11y\` as its own
  dependency: it resolves it from the host, so there is one toaster rather than two.
</Callout>

## Theming: custom properties, not classes [#theming-custom-properties-not-classes]

The toasts render inside a **shadow root**. Classes from the page do not cross it; custom properties
inherit through it. So the whole visual contract is a set of \`--sonner-*\` variables set on the toaster
host, each pointing at a design-system token.

Two consequences that look like bugs:

* **\`richColors\` is mandatory.** Without it the library paints everything neutral and every severity token
  in that bridge is inert.
* **Light and dark cannot be a class.** The theme is re-applied by configuration, driven by an observer on
  the root element's class — because the shadow root cannot see \`.dark\`.

## Which failures the user hears about [#which-failures-the-user-hears-about]

**Four statuses, on both request channels: 400, 403, 500, 503.** Everything else is silent — 404, 429,
502, 504 and a network failure with no status at all.

Two mechanisms are registered, deliberately, one per channel. They are disjoint, so a failure produces one
toast rather than two. The full picture, including the endpoints that are deliberately silent, is on
[Request channels](/mint/core/request-channels).

<Callout type="warn" title="One documented contradiction, and which side is right">
  The library's own documentation says the client-side mechanism **replaces** the interceptor. Its
  neighbour says the two are complementary and disjoint.

  The neighbour is right — one listens to the client's events, the other intercepts \`HttpClient\`, and they
  never see the same request. Mint registers both, and the comment beside them says why. The "replaces"
  wording is a library documentation bug worth reporting.
</Callout>

## A different channel: alerts [#a-different-channel-alerts]

Not toasts at all. Alerts are **server-side** notifications with a frequency and a schedule, persisted in
the user settings. They were rendered by a popover of the sidebar's widgets group, which no longer exists, so
they have no screen at the moment. They share nothing with this page beyond the word.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A connection-lost toast flashes and disappears at the worst moment">
    The two libraries disagree on what "no timeout" means: one writes \`Infinity\`, the other \`0\`. A
    non-finite delay reaching a timer fires immediately.

    The shim normalises it, and the agent layout passes \`0\` explicitly. Worth knowing if you write a
    persistent toast: use \`0\`.
  </Accordion>

  <Accordion title="Every toast is grey whatever its severity">
    \`richColors\` missing from the configuration. The token bridge then has nothing to colour.
  </Accordion>

  <Accordion title="Toasts stay light while the application is dark">
    The shadow root does not see the \`.dark\` class. The theme has to be pushed through the library's own
    configuration — which is what the class observer is for.
  </Accordion>

  <Accordion title="A very early \`notify\` produces nothing">
    The listener is an environment initialiser, which is early on purpose — but anything running before the
    environment injector exists has no listener yet.
  </Accordion>

  <Accordion title="An action's callback does not refresh the view">
    It runs from a native DOM listener, outside change detection. Under zoneless rendering nothing schedules a
    re-render for it.
  </Accordion>

  <Accordion title="Two toasters and two live regions appear">
    Two copies of the toast library in the tree. The shim avoids this by resolving \`sonner-a11y\` from the
    host rather than declaring it — do not "fix" that by adding the dependency.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Errors" href="/mint/core/errors">
    What is swallowed on purpose, and the optimistic success toasts.
  </Card>

  <Card title="Request channels" href="/mint/core/request-channels">
    The two mechanisms, and why registering both is correct.
  </Card>

  <Card title="CSS token layers" href="/mint/reference/css-tokens">
    Where the \`--sonner-*\` bridge sits.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`Raising a toast is one call. What makes this page worth reading is everything around it: the channel is a
DOM event rather than a service, there is a **second** path that bypasses it, and theming has to cross a
shadow root.`},{heading:`raising-one`,content:"The event carries exactly three things — a `type`, a `message` and `options`. There is &#x2A;*no `title`**:\nolder documentation shows one, and it no longer exists in the type, so an object carrying it does not\ncompile."},{heading:`how-it-reaches-the-screen`,content:"There is no mapping from type to toast: the event's `type` indexes the toast library directly, which is\nwhat makes the compiler check that the options line up."},{heading:`how-it-reaches-the-screen`,content:`The listener is installed **eagerly**, in the environment phase, on purpose — nothing must be able to fail
before the channel that reports failures exists.`},{heading:`how-it-reaches-the-screen`,content:"`@sinequa/agent` imports `toast` from `ngx-sonner`, which in this repository is a **local shim** that maps\nthat API onto `sonner-a11y`. So the agent raises toasts — about twenty call sites — **without dispatching\nthe event**."},{heading:`how-it-reaches-the-screen`,content:"Same toaster, same configuration, invisible to anything listening for `notify`. Worth knowing before\nconcluding a toast came from the application."},{heading:`how-it-reaches-the-screen`,content:"The shim exists only for that import, and it deliberately does not declare `sonner-a11y` as its own\ndependency: it resolves it from the host, so there is one toaster rather than two."},{heading:`theming-custom-properties-not-classes`,content:`The toasts render inside a **shadow root**. Classes from the page do not cross it; custom properties
inherit through it. So the whole visual contract is a set of \`--sonner-*\` variables set on the toaster
host, each pointing at a design-system token.`},{heading:`theming-custom-properties-not-classes`,content:`Two consequences that look like bugs:`},{heading:`theming-custom-properties-not-classes`,content:"**`richColors` is mandatory.** Without it the library paints everything neutral and every severity token\nin that bridge is inert."},{heading:`theming-custom-properties-not-classes`,content:"**Light and dark cannot be a class.** The theme is re-applied by configuration, driven by an observer on\nthe root element's class — because the shadow root cannot see `.dark`."},{heading:`which-failures-the-user-hears-about`,content:`**Four statuses, on both request channels: 400, 403, 500, 503.** Everything else is silent — 404, 429,
502, 504 and a network failure with no status at all.`},{heading:`which-failures-the-user-hears-about`,content:`Two mechanisms are registered, deliberately, one per channel. They are disjoint, so a failure produces one
toast rather than two. The full picture, including the endpoints that are deliberately silent, is on
Request channels.`},{heading:`which-failures-the-user-hears-about`,content:`The library's own documentation says the client-side mechanism **replaces** the interceptor. Its
neighbour says the two are complementary and disjoint.`},{heading:`which-failures-the-user-hears-about`,content:`The neighbour is right — one listens to the client's events, the other intercepts \`HttpClient\`, and they
never see the same request. Mint registers both, and the comment beside them says why. The "replaces"
wording is a library documentation bug worth reporting.`},{heading:`a-different-channel-alerts`,content:`Not toasts at all. Alerts are **server-side** notifications with a frequency and a schedule, persisted in
the user settings. They were rendered by a popover of the sidebar's widgets group, which no longer exists, so
they have no screen at the moment. They share nothing with this page beyond the word.`},{heading:`pitfalls`,content:'The two libraries disagree on what "no timeout" means: one writes `Infinity`, the other `0`. A\nnon-finite delay reaching a timer fires immediately.'},{heading:`pitfalls`,content:"The shim normalises it, and the agent layout passes `0` explicitly. Worth knowing if you write a\npersistent toast: use `0`."},{heading:`pitfalls`,content:"`richColors` missing from the configuration. The token bridge then has nothing to colour."},{heading:`pitfalls`,content:"The shadow root does not see the `.dark` class. The theme has to be pushed through the library's own\nconfiguration — which is what the class observer is for."},{heading:`pitfalls`,content:`The listener is an environment initialiser, which is early on purpose — but anything running before the
environment injector exists has no listener yet.`},{heading:`pitfalls`,content:`It runs from a native DOM listener, outside change detection. Under zoneless rendering nothing schedules a
re-render for it.`},{heading:`pitfalls`,content:'Two copies of the toast library in the tree. The shim avoids this by resolving `sonner-a11y` from the\nhost rather than declaring it — do not "fix" that by adding the dependency.'},{heading:`whats-next`,content:`What is swallowed on purpose, and the optimistic success toasts.`},{heading:`whats-next`,content:`The two mechanisms, and why registering both is correct.`},{heading:`whats-next`,content:"Where the `--sonner-*` bridge sits."}],headings:[{id:`raising-one`,content:`Raising one`},{id:`how-it-reaches-the-screen`,content:`How it reaches the screen`},{id:`theming-custom-properties-not-classes`,content:`Theming: custom properties, not classes`},{id:`which-failures-the-user-hears-about`,content:`Which failures the user hears about`},{id:`a-different-channel-alerts`,content:`A different channel: alerts`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#raising-one`,title:(0,n.jsx)(n.Fragment,{children:`Raising one`})},{depth:2,url:`#how-it-reaches-the-screen`,title:(0,n.jsx)(n.Fragment,{children:`How it reaches the screen`})},{depth:2,url:`#theming-custom-properties-not-classes`,title:(0,n.jsx)(n.Fragment,{children:`Theming: custom properties, not classes`})},{depth:2,url:`#which-failures-the-user-hears-about`,title:(0,n.jsx)(n.Fragment,{children:`Which failures the user hears about`})},{depth:2,url:`#a-different-channel-alerts`,title:(0,n.jsx)(n.Fragment,{children:`A different channel: alerts`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,Mermaid:c}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`Mermaid`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`Raising a toast is one call. What makes this page worth reading is everything around it: the channel is a
DOM event rather than a service, there is a `,(0,n.jsx)(t.strong,{children:`second`}),` path that bypasses it, and theming has to cross a
shadow root.`]}),`
`,(0,n.jsx)(t.h2,{id:`raising-one`,children:`Raising one`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`anywhere`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { notify } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`notify.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`success`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Bookmark added"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`notify.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`error`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Could not save"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, { description: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"The server refused the change."`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` });`})]})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`The event carries exactly three things — a `,(0,n.jsx)(t.code,{children:`type`}),`, a `,(0,n.jsx)(t.code,{children:`message`}),` and `,(0,n.jsx)(t.code,{children:`options`}),`. There is `,(0,n.jsxs)(t.strong,{children:[`no `,(0,n.jsx)(t.code,{children:`title`})]}),`:
older documentation shows one, and it no longer exists in the type, so an object carrying it does not
compile.`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-reaches-the-screen`,children:`How it reaches the screen`}),`
`,(0,n.jsx)(c,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 598.4349999999998 310.70000000000005" width="598.4349999999998" height="310.70000000000005" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="195.32949999999994,44.900000000000006 195.32949999999994,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="195.32949999999994,129.8 195.32949999999994,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="195.32949999999994,214.70000000000002 195.32949999999994,238.70000000000005 347.9382499999999,238.70000000000005 347.9382499999999,262.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="E" data-to="F" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="500.54699999999985,129.8 500.54699999999985,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="F" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="500.54699999999985,214.70000000000002 500.54699999999985,238.70000000000005 347.9382499999999,238.70000000000005 347.9382499999999,262.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="node" data-id="A" data-label="notify.success" data-shape="rectangle">
  <rect x="131.37649999999994" y="8" width="127.90599999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="195.32949999999994" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">notify.success</text>
</g>
<g class="node" data-id="B" data-label="dispatchEvent, a notification CustomEvent" data-shape="rectangle">
  <rect x="53.94200000000001" y="92.9" width="282.77499999999986" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="195.32949999999994" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">dispatchEvent, a notification CustomEvent</text>
</g>
<g class="node" data-id="C" data-label="one window listener, installed as an environment initialiser" data-shape="rectangle">
  <rect x="8" y="177.8" width="374.6589999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="195.32949999999994" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">one window listener, installed as an environment initialiser</text>
</g>
<g class="node" data-id="D" data-label="toast, from sonner-a11y" data-shape="rectangle">
  <rect x="262.8667499999999" y="262.70000000000005" width="170.14299999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="347.9382499999999" y="281.15000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">toast, from sonner-a11y</text>
</g>
<g class="node" data-id="E" data-label="the agent library" data-shape="rectangle">
  <rect x="432.14799999999985" y="92.9" width="136.798" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="500.54699999999985" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">the agent library</text>
</g>
<g class="node" data-id="F" data-label="a local ngx-sonner shim" data-shape="rectangle">
  <rect x="410.6589999999999" y="177.8" width="179.77599999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="500.54699999999985" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">a local ngx-sonner shim</text>
</g>
</svg>`,chart:`flowchart TD
  A["notify.success"] --> B["dispatchEvent, a notification CustomEvent"]
  B --> C["one window listener, installed as an environment initialiser"]
  C --> D["toast, from sonner-a11y"]
  E["the agent library"] --> F["a local ngx-sonner shim"]
  F --> D`}),`
`,(0,n.jsxs)(t.p,{children:[`There is no mapping from type to toast: the event's `,(0,n.jsx)(t.code,{children:`type`}),` indexes the toast library directly, which is
what makes the compiler check that the options line up.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The listener is installed `,(0,n.jsx)(t.strong,{children:`eagerly`}),`, in the environment phase, on purpose — nothing must be able to fail
before the channel that reports failures exists.`]}),`
`,(0,n.jsxs)(a,{type:`warn`,title:`A second path bypasses the channel entirely`,children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`@sinequa/agent`}),` imports `,(0,n.jsx)(t.code,{children:`toast`}),` from `,(0,n.jsx)(t.code,{children:`ngx-sonner`}),`, which in this repository is a `,(0,n.jsx)(t.strong,{children:`local shim`}),` that maps
that API onto `,(0,n.jsx)(t.code,{children:`sonner-a11y`}),`. So the agent raises toasts — about twenty call sites — `,(0,n.jsx)(t.strong,{children:`without dispatching
the event`}),`.`]}),(0,n.jsxs)(t.p,{children:[`Same toaster, same configuration, invisible to anything listening for `,(0,n.jsx)(t.code,{children:`notify`}),`. Worth knowing before
concluding a toast came from the application.`]}),(0,n.jsxs)(t.p,{children:[`The shim exists only for that import, and it deliberately does not declare `,(0,n.jsx)(t.code,{children:`sonner-a11y`}),` as its own
dependency: it resolves it from the host, so there is one toaster rather than two.`]})]}),`
`,(0,n.jsx)(t.h2,{id:`theming-custom-properties-not-classes`,children:`Theming: custom properties, not classes`}),`
`,(0,n.jsxs)(t.p,{children:[`The toasts render inside a `,(0,n.jsx)(t.strong,{children:`shadow root`}),`. Classes from the page do not cross it; custom properties
inherit through it. So the whole visual contract is a set of `,(0,n.jsx)(t.code,{children:`--sonner-*`}),` variables set on the toaster
host, each pointing at a design-system token.`]}),`
`,(0,n.jsx)(t.p,{children:`Two consequences that look like bugs:`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsxs)(t.strong,{children:[(0,n.jsx)(t.code,{children:`richColors`}),` is mandatory.`]}),` Without it the library paints everything neutral and every severity token
in that bridge is inert.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Light and dark cannot be a class.`}),` The theme is re-applied by configuration, driven by an observer on
the root element's class — because the shadow root cannot see `,(0,n.jsx)(t.code,{children:`.dark`}),`.`]}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`which-failures-the-user-hears-about`,children:`Which failures the user hears about`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Four statuses, on both request channels: 400, 403, 500, 503.`}),` Everything else is silent — 404, 429,
502, 504 and a network failure with no status at all.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Two mechanisms are registered, deliberately, one per channel. They are disjoint, so a failure produces one
toast rather than two. The full picture, including the endpoints that are deliberately silent, is on
`,(0,n.jsx)(t.a,{href:`/mint/core/request-channels`,children:`Request channels`}),`.`]}),`
`,(0,n.jsxs)(a,{type:`warn`,title:`One documented contradiction, and which side is right`,children:[(0,n.jsxs)(t.p,{children:[`The library's own documentation says the client-side mechanism `,(0,n.jsx)(t.strong,{children:`replaces`}),` the interceptor. Its
neighbour says the two are complementary and disjoint.`]}),(0,n.jsxs)(t.p,{children:[`The neighbour is right — one listens to the client's events, the other intercepts `,(0,n.jsx)(t.code,{children:`HttpClient`}),`, and they
never see the same request. Mint registers both, and the comment beside them says why. The "replaces"
wording is a library documentation bug worth reporting.`]})]}),`
`,(0,n.jsx)(t.h2,{id:`a-different-channel-alerts`,children:`A different channel: alerts`}),`
`,(0,n.jsxs)(t.p,{children:[`Not toasts at all. Alerts are `,(0,n.jsx)(t.strong,{children:`server-side`}),` notifications with a frequency and a schedule, persisted in
the user settings. They were rendered by a popover of the sidebar's widgets group, which no longer exists, so
they have no screen at the moment. They share nothing with this page beyond the word.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`A connection-lost toast flashes and disappears at the worst moment`,children:[(0,n.jsxs)(t.p,{children:[`The two libraries disagree on what "no timeout" means: one writes `,(0,n.jsx)(t.code,{children:`Infinity`}),`, the other `,(0,n.jsx)(t.code,{children:`0`}),`. A
non-finite delay reaching a timer fires immediately.`]}),(0,n.jsxs)(t.p,{children:[`The shim normalises it, and the agent layout passes `,(0,n.jsx)(t.code,{children:`0`}),` explicitly. Worth knowing if you write a
persistent toast: use `,(0,n.jsx)(t.code,{children:`0`}),`.`]})]}),(0,n.jsx)(r,{title:`Every toast is grey whatever its severity`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`richColors`}),` missing from the configuration. The token bridge then has nothing to colour.`]})}),(0,n.jsx)(r,{title:`Toasts stay light while the application is dark`,children:(0,n.jsxs)(t.p,{children:[`The shadow root does not see the `,(0,n.jsx)(t.code,{children:`.dark`}),` class. The theme has to be pushed through the library's own
configuration — which is what the class observer is for.`]})}),(0,n.jsx)(r,{title:"A very early `notify` produces nothing",children:(0,n.jsx)(t.p,{children:`The listener is an environment initialiser, which is early on purpose — but anything running before the
environment injector exists has no listener yet.`})}),(0,n.jsx)(r,{title:`An action's callback does not refresh the view`,children:(0,n.jsx)(t.p,{children:`It runs from a native DOM listener, outside change detection. Under zoneless rendering nothing schedules a
re-render for it.`})}),(0,n.jsx)(r,{title:`Two toasters and two live regions appear`,children:(0,n.jsxs)(t.p,{children:[`Two copies of the toast library in the tree. The shim avoids this by resolving `,(0,n.jsx)(t.code,{children:`sonner-a11y`}),` from the
host rather than declaring it — do not "fix" that by adding the dependency.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Errors`,href:`/mint/core/errors`,children:(0,n.jsx)(t.p,{children:`What is swallowed on purpose, and the optimistic success toasts.`})}),(0,n.jsx)(o,{title:`Request channels`,href:`/mint/core/request-channels`,children:(0,n.jsx)(t.p,{children:`The two mechanisms, and why registering both is correct.`})}),(0,n.jsx)(o,{title:`CSS token layers`,href:`/mint/reference/css-tokens`,children:(0,n.jsxs)(t.p,{children:[`Where the `,(0,n.jsx)(t.code,{children:`--sonner-*`}),` bridge sits.`]})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};