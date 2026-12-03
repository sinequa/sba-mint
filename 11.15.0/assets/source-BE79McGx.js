import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Errors`,description:`Where an error surfaces, where it is swallowed on purpose, the four HTTP statuses anyone actually hears about, and the optimistic success toasts that fire before the write succeeds.`,icon:`TriangleAlert`},i=`

There is &#x2A;*no Angular \`ErrorHandler\`** in Mint, and none in the library either. So any uncaught
exception — a template, an effect, a computed, a floating promise rejection — ends as a \`console.error\`
and nothing more. Under zoneless change detection, that is also the path for every failure in the
reactive graph.

Everything the user hears about is therefore deliberate, and this page is about which failures made the
cut.

## How a notification reaches the screen [#how-a-notification-reaches-the-screen]

Not through a service. Through a &#x2A;*DOM \`CustomEvent\`**.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 497.6589999999999 310.70000000000005&#x22; width=&#x22;497.6589999999999&#x22; height=&#x22;310.70000000000005&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;A&#x22; data-to=&#x22;B&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;152.72199999999998,44.900000000000006 152.72199999999998,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;B&#x22; data-to=&#x22;C&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;152.72199999999998,129.8 152.72199999999998,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;C&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;152.72199999999998,214.70000000000002 152.72199999999998,238.70000000000005 276.24649999999997,238.70000000000005 276.24649999999997,262.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;E&#x22; data-to=&#x22;F&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;399.7709999999999,129.8 399.7709999999999,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;F&#x22; data-to=&#x22;D&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;399.7709999999999,214.70000000000002 399.7709999999999,238.70000000000005 276.24649999999997,238.70000000000005 276.24649999999997,262.70000000000005&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;node&#x22; data-id=&#x22;A&#x22; data-label=&#x22;notify.error and friends, 23 call sites in Mint&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;8&#x22; width=&#x22;289.44399999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;152.72199999999998&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>notify.error and friends, 23 call sites in Mint</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;B&#x22; data-label=&#x22;dispatchEvent, a notification event&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;33.56450000000001&#x22; y=&#x22;92.9&#x22; width=&#x22;238.31499999999994&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;152.72199999999998&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>dispatchEvent, a notification event</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;C&#x22; data-label=&#x22;one window listener, installed eagerly&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;23.56100000000002&#x22; y=&#x22;177.8&#x22; width=&#x22;258.32199999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;152.72199999999998&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>one window listener, installed eagerly</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;D&#x22; data-label=&#x22;toast, from sonner-a11y&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;191.17499999999995&#x22; y=&#x22;262.70000000000005&#x22; width=&#x22;170.14299999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;276.24649999999997&#x22; y=&#x22;281.15000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>toast, from sonner-a11y</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;E&#x22; data-label=&#x22;the agent library&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;331.3719999999999&#x22; y=&#x22;92.9&#x22; width=&#x22;136.798&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;399.7709999999999&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>the agent library</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;F&#x22; data-label=&#x22;a local ngx-sonner shim&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;309.8829999999999&#x22; y=&#x22;177.8&#x22; width=&#x22;179.77599999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;399.7709999999999&#x22; y=&#x22;196.25&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>a local ngx-sonner shim</text>
</g>
</svg>"
  chart="flowchart TD
  A[&#x22;notify.error and friends, 23 call sites in Mint&#x22;] --> B[&#x22;dispatchEvent, a notification event&#x22;]
  B --> C[&#x22;one window listener, installed eagerly&#x22;]
  C --> D[&#x22;toast, from sonner-a11y&#x22;]
  E[&#x22;the agent library&#x22;] --> F[&#x22;a local ngx-sonner shim&#x22;]
  F --> D"
/>

The listener is installed as an **environment** initialiser, on purpose: nothing must be able to fail
before the channel that reports failures exists.

There is no type-to-toast mapping — the event's \`type\` indexes the toast library directly, which is what
makes the compiler check that the options line up.

<Callout type="warn" title="A second path bypasses \`notify\` entirely">
  \`@sinequa/agent\` imports \`toast\` from \`ngx-sonner\`, which in this repository is a **local shim** mapping
  that API onto \`sonner-a11y\`. So the agent raises toasts — about twenty call sites — **without going
  through the CustomEvent**.

  Same toaster, same configuration, but invisible to anything listening for \`notify\`. Worth knowing before
  concluding that a toast came from the application.
</Callout>

\`richColors\` is mandatory in that configuration: without it the library paints everything neutral and the
severity tokens in the toast bridge are inert.

## What the user hears about [#what-the-user-hears-about]

**Four statuses, on both request channels: 400, 403, 500, 503.**

Everything else is silent everywhere — **404, 429, 502, 504 and a network failure with no status produce
no toast at all**. Plus one special case: impersonation refused, which is a 401 with a specific error
code.

## What is swallowed on purpose [#what-is-swallowed-on-purpose]

| Endpoint                      | Scope                                                                                      |
| ----------------------------- | ------------------------------------------------------------------------------------------ |
| \`api/v1/preview\`              | every status                                                                               |
| \`api/v2/user-profile\`, on 400 | the expected "no profile yet" answer                                                       |
| \`api/v1/audit.notify\`         | **401 recovery only** — it is not silenced, and a 400/403/500/503 on it does raise a toast |

Add to those the resource that fetches the preview, which catches in order to release its spinner. The
comment beside it names the result itself: &#x2A;a preview that never arrives, with nothing in the UI to say
why.*

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A green success toast and a red error toast appear side by side">
    The highest-impact pattern in this repository, and it recurs in four places — bookmarks, saved searches
    and the saved-search popover.

    The persistence promise is neither awaited nor caught, and the success notification fires immediately
    after it is started. So:

    * on a 500, the user sees **both** the green "bookmark removed" and the red error;
    * on a 401 or a 404 — neither of which raises a toast at all — they see **only the success**, and the
      bookmark is back after a reload.
  </Accordion>

  <Accordion title="A success toast fires and nothing was written, with no error anywhere">
    Different cause, same shape. The user-settings write is a **no-op before the first successful load**: if
    loading failed, the patch logs a debug line and returns — and it *resolves*, so the caller believes it
    wrote, the local state updates, and the toast fires.

    Nothing in the interface signals it. The value is gone on the next load.
  </Accordion>

  <Accordion title="A deletion reappears on reload, then vanishes later on its own">
    The remove path mutates the state array **before** awaiting the write. If the write throws, the visible
    list is unchanged — but the entry has already been spliced out of the state.

    The next *successful* write, for something else entirely, persists that deletion. Applies to bookmarks,
    baskets, and both kinds of saved search.
  </Accordion>

  <Accordion title="The application fails to start and the error page says nothing">
    The diagnosis is written to \`localStorage\` under \`errorMessage\` — and nothing reads it. The only reader
    ever written lives in a static page that is no longer the redirect target, and the page that *is* the
    target ends with an empty \`<script>\` tag, the vestige of that reader.

    Read it in the developer tools. It is never displayed and never cleared.
  </Accordion>

  <Accordion title="A button does nothing at all, not even a console line">
    Such a \`catch\` exists — whose entire body is a commented-out log — and the one this page was written
    about was the assistant's "new chat" button, since removed from Mint. A failure there is completely
    inaudible.

    Worth checking for this shape before assuming a wiring problem.
  </Accordion>

  <Accordion title="The interface renders raw translation keys">
    The Transloco loader catches a failed fetch and returns an empty object, so the UI shows
    \`pageTitle.search\` and nothing warns.

    With an asymmetry: a **500** on that file does raise a toast, because the toast interceptor runs first. A
    **404** raises nothing, since 404 is not one of the four statuses.
  </Accordion>

  <Accordion title="A setting appears to apply, then reverts on reload">
    Language, theme and the debug flag all mutate locally **before** the server call, whose failure is only
    a \`console.error\`. So the change takes visible effect and is not persisted.
  </Accordion>

  <Accordion title="The error page shows no reason">
    Three places navigate to \`/error\` with a return URL or with nothing at all, while the error component
    reads only a \`message\` parameter — once, non-reactively. The result is the error screen with its details
    block empty.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Request channels" href="/mint/core/request-channels">
    The interceptor chain these toasts come out of, and the two 401 recoveries.
  </Card>

  <Card title="Bootstrap" href="/mint/core/bootstrap">
    The three exits on a startup failure.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"There is &#x2A;*no Angular `ErrorHandler`** in Mint, and none in the library either. So any uncaught\nexception — a template, an effect, a computed, a floating promise rejection — ends as a `console.error`\nand nothing more. Under zoneless change detection, that is also the path for every failure in the\nreactive graph."},{heading:void 0,content:`Everything the user hears about is therefore deliberate, and this page is about which failures made the
cut.`},{heading:`how-a-notification-reaches-the-screen`,content:"Not through a service. Through a &#x2A;*DOM `CustomEvent`**."},{heading:`how-a-notification-reaches-the-screen`,content:`The listener is installed as an **environment** initialiser, on purpose: nothing must be able to fail
before the channel that reports failures exists.`},{heading:`how-a-notification-reaches-the-screen`,content:"There is no type-to-toast mapping — the event's `type` indexes the toast library directly, which is what\nmakes the compiler check that the options line up."},{heading:`how-a-notification-reaches-the-screen`,content:"`@sinequa/agent` imports `toast` from `ngx-sonner`, which in this repository is a **local shim** mapping\nthat API onto `sonner-a11y`. So the agent raises toasts — about twenty call sites — **without going\nthrough the CustomEvent**."},{heading:`how-a-notification-reaches-the-screen`,content:"Same toaster, same configuration, but invisible to anything listening for `notify`. Worth knowing before\nconcluding that a toast came from the application."},{heading:`how-a-notification-reaches-the-screen`,content:"`richColors` is mandatory in that configuration: without it the library paints everything neutral and the\nseverity tokens in the toast bridge are inert."},{heading:`what-the-user-hears-about`,content:`**Four statuses, on both request channels: 400, 403, 500, 503.**`},{heading:`what-the-user-hears-about`,content:`Everything else is silent everywhere — **404, 429, 502, 504 and a network failure with no status produce
no toast at all**. Plus one special case: impersonation refused, which is a 401 with a specific error
code.`},{heading:`what-is-swallowed-on-purpose`,content:`Endpoint`},{heading:`what-is-swallowed-on-purpose`,content:`Scope`},{heading:`what-is-swallowed-on-purpose`,content:"`api/v1/preview`"},{heading:`what-is-swallowed-on-purpose`,content:`every status`},{heading:`what-is-swallowed-on-purpose`,content:"`api/v2/user-profile`, on 400"},{heading:`what-is-swallowed-on-purpose`,content:`the expected "no profile yet" answer`},{heading:`what-is-swallowed-on-purpose`,content:"`api/v1/audit.notify`"},{heading:`what-is-swallowed-on-purpose`,content:`**401 recovery only** — it is not silenced, and a 400/403/500/503 on it does raise a toast`},{heading:`what-is-swallowed-on-purpose`,content:`Add to those the resource that fetches the preview, which catches in order to release its spinner. The
comment beside it names the result itself: &#x2A;a preview that never arrives, with nothing in the UI to say
why.*`},{heading:`pitfalls`,content:`The highest-impact pattern in this repository, and it recurs in four places — bookmarks, saved searches
and the saved-search popover.`},{heading:`pitfalls`,content:`The persistence promise is neither awaited nor caught, and the success notification fires immediately
after it is started. So:`},{heading:`pitfalls`,content:`on a 500, the user sees **both** the green "bookmark removed" and the red error;`},{heading:`pitfalls`,content:`on a 401 or a 404 — neither of which raises a toast at all — they see **only the success**, and the
bookmark is back after a reload.`},{heading:`pitfalls`,content:`Different cause, same shape. The user-settings write is a **no-op before the first successful load**: if
loading failed, the patch logs a debug line and returns — and it *resolves*, so the caller believes it
wrote, the local state updates, and the toast fires.`},{heading:`pitfalls`,content:`Nothing in the interface signals it. The value is gone on the next load.`},{heading:`pitfalls`,content:`The remove path mutates the state array **before** awaiting the write. If the write throws, the visible
list is unchanged — but the entry has already been spliced out of the state.`},{heading:`pitfalls`,content:`The next *successful* write, for something else entirely, persists that deletion. Applies to bookmarks,
baskets, and both kinds of saved search.`},{heading:`pitfalls`,content:"The diagnosis is written to `localStorage` under `errorMessage` — and nothing reads it. The only reader\never written lives in a static page that is no longer the redirect target, and the page that *is* the\ntarget ends with an empty `<script>` tag, the vestige of that reader."},{heading:`pitfalls`,content:`Read it in the developer tools. It is never displayed and never cleared.`},{heading:`pitfalls`,content:`Such a \`catch\` exists — whose entire body is a commented-out log — and the one this page was written
about was the assistant's "new chat" button, since removed from Mint. A failure there is completely
inaudible.`},{heading:`pitfalls`,content:`Worth checking for this shape before assuming a wiring problem.`},{heading:`pitfalls`,content:"The Transloco loader catches a failed fetch and returns an empty object, so the UI shows\n`pageTitle.search` and nothing warns."},{heading:`pitfalls`,content:`With an asymmetry: a **500** on that file does raise a toast, because the toast interceptor runs first. A
**404** raises nothing, since 404 is not one of the four statuses.`},{heading:`pitfalls`,content:"Language, theme and the debug flag all mutate locally **before** the server call, whose failure is only\na `console.error`. So the change takes visible effect and is not persisted."},{heading:`pitfalls`,content:"Three places navigate to `/error` with a return URL or with nothing at all, while the error component\nreads only a `message` parameter — once, non-reactively. The result is the error screen with its details\nblock empty."},{heading:`whats-next`,content:`The interceptor chain these toasts come out of, and the two 401 recoveries.`},{heading:`whats-next`,content:`The three exits on a startup failure.`}],headings:[{id:`how-a-notification-reaches-the-screen`,content:`How a notification reaches the screen`},{id:`what-the-user-hears-about`,content:`What the user hears about`},{id:`what-is-swallowed-on-purpose`,content:`What is swallowed on purpose`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#how-a-notification-reaches-the-screen`,title:(0,n.jsx)(n.Fragment,{children:`How a notification reaches the screen`})},{depth:2,url:`#what-the-user-hears-about`,title:(0,n.jsx)(n.Fragment,{children:`What the user hears about`})},{depth:2,url:`#what-is-swallowed-on-purpose`,title:(0,n.jsx)(n.Fragment,{children:`What is swallowed on purpose`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,em:`em`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,Mermaid:c}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`Mermaid`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`There is `,(0,n.jsxs)(t.strong,{children:[`no Angular `,(0,n.jsx)(t.code,{children:`ErrorHandler`})]}),` in Mint, and none in the library either. So any uncaught
exception — a template, an effect, a computed, a floating promise rejection — ends as a `,(0,n.jsx)(t.code,{children:`console.error`}),`
and nothing more. Under zoneless change detection, that is also the path for every failure in the
reactive graph.`]}),`
`,(0,n.jsx)(t.p,{children:`Everything the user hears about is therefore deliberate, and this page is about which failures made the
cut.`}),`
`,(0,n.jsx)(t.h2,{id:`how-a-notification-reaches-the-screen`,children:`How a notification reaches the screen`}),`
`,(0,n.jsxs)(t.p,{children:[`Not through a service. Through a `,(0,n.jsxs)(t.strong,{children:[`DOM `,(0,n.jsx)(t.code,{children:`CustomEvent`})]}),`.`]}),`
`,(0,n.jsx)(c,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 497.6589999999999 310.70000000000005" width="497.6589999999999" height="310.70000000000005" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="A" data-to="B" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="152.72199999999998,44.900000000000006 152.72199999999998,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="B" data-to="C" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="152.72199999999998,129.8 152.72199999999998,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="C" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="152.72199999999998,214.70000000000002 152.72199999999998,238.70000000000005 276.24649999999997,238.70000000000005 276.24649999999997,262.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="E" data-to="F" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="399.7709999999999,129.8 399.7709999999999,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="F" data-to="D" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="399.7709999999999,214.70000000000002 399.7709999999999,238.70000000000005 276.24649999999997,238.70000000000005 276.24649999999997,262.70000000000005" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="node" data-id="A" data-label="notify.error and friends, 23 call sites in Mint" data-shape="rectangle">
  <rect x="8" y="8" width="289.44399999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="152.72199999999998" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">notify.error and friends, 23 call sites in Mint</text>
</g>
<g class="node" data-id="B" data-label="dispatchEvent, a notification event" data-shape="rectangle">
  <rect x="33.56450000000001" y="92.9" width="238.31499999999994" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="152.72199999999998" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">dispatchEvent, a notification event</text>
</g>
<g class="node" data-id="C" data-label="one window listener, installed eagerly" data-shape="rectangle">
  <rect x="23.56100000000002" y="177.8" width="258.32199999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="152.72199999999998" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">one window listener, installed eagerly</text>
</g>
<g class="node" data-id="D" data-label="toast, from sonner-a11y" data-shape="rectangle">
  <rect x="191.17499999999995" y="262.70000000000005" width="170.14299999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="276.24649999999997" y="281.15000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">toast, from sonner-a11y</text>
</g>
<g class="node" data-id="E" data-label="the agent library" data-shape="rectangle">
  <rect x="331.3719999999999" y="92.9" width="136.798" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="399.7709999999999" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">the agent library</text>
</g>
<g class="node" data-id="F" data-label="a local ngx-sonner shim" data-shape="rectangle">
  <rect x="309.8829999999999" y="177.8" width="179.77599999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="399.7709999999999" y="196.25" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">a local ngx-sonner shim</text>
</g>
</svg>`,chart:`flowchart TD
  A["notify.error and friends, 23 call sites in Mint"] --> B["dispatchEvent, a notification event"]
  B --> C["one window listener, installed eagerly"]
  C --> D["toast, from sonner-a11y"]
  E["the agent library"] --> F["a local ngx-sonner shim"]
  F --> D`}),`
`,(0,n.jsxs)(t.p,{children:[`The listener is installed as an `,(0,n.jsx)(t.strong,{children:`environment`}),` initialiser, on purpose: nothing must be able to fail
before the channel that reports failures exists.`]}),`
`,(0,n.jsxs)(t.p,{children:[`There is no type-to-toast mapping — the event's `,(0,n.jsx)(t.code,{children:`type`}),` indexes the toast library directly, which is what
makes the compiler check that the options line up.`]}),`
`,(0,n.jsxs)(a,{type:`warn`,title:"A second path bypasses `notify` entirely",children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`@sinequa/agent`}),` imports `,(0,n.jsx)(t.code,{children:`toast`}),` from `,(0,n.jsx)(t.code,{children:`ngx-sonner`}),`, which in this repository is a `,(0,n.jsx)(t.strong,{children:`local shim`}),` mapping
that API onto `,(0,n.jsx)(t.code,{children:`sonner-a11y`}),`. So the agent raises toasts — about twenty call sites — `,(0,n.jsx)(t.strong,{children:`without going
through the CustomEvent`}),`.`]}),(0,n.jsxs)(t.p,{children:[`Same toaster, same configuration, but invisible to anything listening for `,(0,n.jsx)(t.code,{children:`notify`}),`. Worth knowing before
concluding that a toast came from the application.`]})]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`richColors`}),` is mandatory in that configuration: without it the library paints everything neutral and the
severity tokens in the toast bridge are inert.`]}),`
`,(0,n.jsx)(t.h2,{id:`what-the-user-hears-about`,children:`What the user hears about`}),`
`,(0,n.jsx)(t.p,{children:(0,n.jsx)(t.strong,{children:`Four statuses, on both request channels: 400, 403, 500, 503.`})}),`
`,(0,n.jsxs)(t.p,{children:[`Everything else is silent everywhere — `,(0,n.jsx)(t.strong,{children:`404, 429, 502, 504 and a network failure with no status produce
no toast at all`}),`. Plus one special case: impersonation refused, which is a 401 with a specific error
code.`]}),`
`,(0,n.jsx)(t.h2,{id:`what-is-swallowed-on-purpose`,children:`What is swallowed on purpose`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Endpoint`}),(0,n.jsx)(t.th,{children:`Scope`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`api/v1/preview`})}),(0,n.jsx)(t.td,{children:`every status`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`api/v2/user-profile`}),`, on 400`]}),(0,n.jsx)(t.td,{children:`the expected "no profile yet" answer`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`api/v1/audit.notify`})}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.strong,{children:`401 recovery only`}),` — it is not silenced, and a 400/403/500/503 on it does raise a toast`]})]})]})]}),`
`,(0,n.jsxs)(t.p,{children:[`Add to those the resource that fetches the preview, which catches in order to release its spinner. The
comment beside it names the result itself: `,(0,n.jsx)(t.em,{children:`a preview that never arrives, with nothing in the UI to say
why.`})]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsxs)(r,{title:`A green success toast and a red error toast appear side by side`,children:[(0,n.jsx)(t.p,{children:`The highest-impact pattern in this repository, and it recurs in four places — bookmarks, saved searches
and the saved-search popover.`}),(0,n.jsx)(t.p,{children:`The persistence promise is neither awaited nor caught, and the success notification fires immediately
after it is started. So:`}),(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[`on a 500, the user sees `,(0,n.jsx)(t.strong,{children:`both`}),` the green "bookmark removed" and the red error;`]}),`
`,(0,n.jsxs)(t.li,{children:[`on a 401 or a 404 — neither of which raises a toast at all — they see `,(0,n.jsx)(t.strong,{children:`only the success`}),`, and the
bookmark is back after a reload.`]}),`
`]})]}),(0,n.jsxs)(r,{title:`A success toast fires and nothing was written, with no error anywhere`,children:[(0,n.jsxs)(t.p,{children:[`Different cause, same shape. The user-settings write is a `,(0,n.jsx)(t.strong,{children:`no-op before the first successful load`}),`: if
loading failed, the patch logs a debug line and returns — and it `,(0,n.jsx)(t.em,{children:`resolves`}),`, so the caller believes it
wrote, the local state updates, and the toast fires.`]}),(0,n.jsx)(t.p,{children:`Nothing in the interface signals it. The value is gone on the next load.`})]}),(0,n.jsxs)(r,{title:`A deletion reappears on reload, then vanishes later on its own`,children:[(0,n.jsxs)(t.p,{children:[`The remove path mutates the state array `,(0,n.jsx)(t.strong,{children:`before`}),` awaiting the write. If the write throws, the visible
list is unchanged — but the entry has already been spliced out of the state.`]}),(0,n.jsxs)(t.p,{children:[`The next `,(0,n.jsx)(t.em,{children:`successful`}),` write, for something else entirely, persists that deletion. Applies to bookmarks,
baskets, and both kinds of saved search.`]})]}),(0,n.jsxs)(r,{title:`The application fails to start and the error page says nothing`,children:[(0,n.jsxs)(t.p,{children:[`The diagnosis is written to `,(0,n.jsx)(t.code,{children:`localStorage`}),` under `,(0,n.jsx)(t.code,{children:`errorMessage`}),` — and nothing reads it. The only reader
ever written lives in a static page that is no longer the redirect target, and the page that `,(0,n.jsx)(t.em,{children:`is`}),` the
target ends with an empty `,(0,n.jsx)(t.code,{children:`<script>`}),` tag, the vestige of that reader.`]}),(0,n.jsx)(t.p,{children:`Read it in the developer tools. It is never displayed and never cleared.`})]}),(0,n.jsxs)(r,{title:`A button does nothing at all, not even a console line`,children:[(0,n.jsxs)(t.p,{children:[`Such a `,(0,n.jsx)(t.code,{children:`catch`}),` exists — whose entire body is a commented-out log — and the one this page was written
about was the assistant's "new chat" button, since removed from Mint. A failure there is completely
inaudible.`]}),(0,n.jsx)(t.p,{children:`Worth checking for this shape before assuming a wiring problem.`})]}),(0,n.jsxs)(r,{title:`The interface renders raw translation keys`,children:[(0,n.jsxs)(t.p,{children:[`The Transloco loader catches a failed fetch and returns an empty object, so the UI shows
`,(0,n.jsx)(t.code,{children:`pageTitle.search`}),` and nothing warns.`]}),(0,n.jsxs)(t.p,{children:[`With an asymmetry: a `,(0,n.jsx)(t.strong,{children:`500`}),` on that file does raise a toast, because the toast interceptor runs first. A
`,(0,n.jsx)(t.strong,{children:`404`}),` raises nothing, since 404 is not one of the four statuses.`]})]}),(0,n.jsx)(r,{title:`A setting appears to apply, then reverts on reload`,children:(0,n.jsxs)(t.p,{children:[`Language, theme and the debug flag all mutate locally `,(0,n.jsx)(t.strong,{children:`before`}),` the server call, whose failure is only
a `,(0,n.jsx)(t.code,{children:`console.error`}),`. So the change takes visible effect and is not persisted.`]})}),(0,n.jsx)(r,{title:`The error page shows no reason`,children:(0,n.jsxs)(t.p,{children:[`Three places navigate to `,(0,n.jsx)(t.code,{children:`/error`}),` with a return URL or with nothing at all, while the error component
reads only a `,(0,n.jsx)(t.code,{children:`message`}),` parameter — once, non-reactively. The result is the error screen with its details
block empty.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(o,{title:`Request channels`,href:`/mint/core/request-channels`,children:(0,n.jsx)(t.p,{children:`The interceptor chain these toasts come out of, and the two 401 recoveries.`})}),(0,n.jsx)(o,{title:`Bootstrap`,href:`/mint/core/bootstrap`,children:(0,n.jsx)(t.p,{children:`The three exits on a startup failure.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};