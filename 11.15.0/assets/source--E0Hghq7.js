import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Keyboard shortcuts`,description:`Register a global or page-scoped keyboard shortcut that works on every layout, with a self-documenting help dialog and no manual cleanup.`,icon:`Keyboard`},i=`

A keyboard shortcut usually means three things to get right at once: comparing the right kind of key across
keyboard layouts, not stealing a keystroke a text field or another component needs, and keeping a help list
that does not drift from what is actually registered. \`KeyboardShortcutsService\` is one \`keydown\` listener, one
registry, and a \`[keyShortcut]\` directive for the common case — built to replace an older engine that could
not be made correct on a non-US layout.

<Callout title="Concept — physical vs. character key">
  \`event.key\` is the **character** a key produces — layout-dependent, so \`"1"\` unshifted is \`&\` on an AZERTY
  keyboard. \`event.code\` is the **physical position** — layout-independent. Digits are compared by \`event.code\`
  here specifically because a written \`Alt+1\` should reach the same physical key everywhere; every other key is
  compared by \`event.key\`, since a printed letter is what a person actually reads off their keyboard.
</Callout>

## Minimal example [#minimal-example]

<CodeSample id="keyboard-shortcuts-basic" title="A shortcut on a button, registered by the directive">
  <Lang value="angular">
    <Tabs items="[&#x22;app.config.ts&#x22;, &#x22;sample.component.ts&#x22;]">
      <Tab value="app.config.ts">
        \`\`\`ts title="app.config.ts"
        import type { ApplicationConfig } from "@angular/core";
        import { provideKeyboardShortcuts } from "@sinequa/atomic-angular";

        export const appConfig: ApplicationConfig = {
          providers: [provideKeyboardShortcuts()],
        };
        \`\`\`
      </Tab>

      <Tab value="sample.component.ts">
        \`\`\`ts title="sample.component.ts"
        import { Component } from "@angular/core";
        import { ShortcutDirective } from "@sinequa/atomic-angular";

        @Component({
          selector: "sample-component",
          imports: [ShortcutDirective],
          template: \`
            <button keyShortcut="Alt+3" shortcutLabelKey="shortcuts.zones.filters" (click)="focusFilters()">
              Go to the filters
            </button>
          \`,
        })
        export class SampleComponent {
          protected focusFilters() {
            /* ... */
          }
        }
        \`\`\`
      </Tab>
    </Tabs>
  </Lang>
</CodeSample>

\`[keyShortcut]\` registers the combination, writes \`aria-keyshortcuts\` on the host so assistive technology
announces it, and activates the host when the combination fires — the same \`(click)\` serves the mouse, the
Tab-and-Enter path, and the shortcut, in one code path. The registration disappears with the element, which is
what gives a page-scoped shortcut with nothing to clean up by hand.

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 506.7412499999999 1153.1449999999998&#x22; width=&#x22;506.7412499999999&#x22; height=&#x22;1153.1449999999998&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;Key&#x22; data-to=&#x22;Guard&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;181.76499999999996,44.900000000000006 181.76499999999996,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Guard&#x22; data-to=&#x22;Ignore&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;123.8433333333333,382.50833333333327 123.8433333333333,629.6299999999999 73.46158333333328,629.6299999999999 73.46158333333328,1008.2449999999998 97.06291666666661,1008.2449999999998 97.06291666666661,1020.2449999999998&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Guard&#x22; data-to=&#x22;Canon&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;239.6866666666666,382.50833333333327 239.6866666666666,476.42999999999995 252.84374999999994,476.42999999999995 252.84374999999994,556.7299999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Canon&#x22; data-to=&#x22;Stack&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;252.84374999999994,593.6299999999999 252.84374999999994,641.6299999999999&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Stack&#x22; data-to=&#x22;Run&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;element inside an open modal, or global: true&#x22; points=&#x22;296.56291666666664,860.2258333333332 296.56291666666664,939.9449999999998 344.75674999999995,939.9449999999998 344.75674999999995,1020.2449999999998&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Stack&#x22; data-to=&#x22;Ignore&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;otherwise, a modal is open&#x22; points=&#x22;209.1245833333333,860.2258333333332 209.1245833333333,939.9449999999998 160.93074999999993,939.9449999999998 160.93074999999993,1008.2449999999998 126.36024999999995,1008.2449999999998 126.36024999999995,1020.2449999999998&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Run&#x22; data-to=&#x22;PreventDefault&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;344.75674999999995,1057.1449999999998 344.75675,1105.1449999999998&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Guard&#x22; data-to=&#x22;Ignore&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;55.46158333333328&#x22; y=&#x22;914.6449999999999&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;73.19658333333328&#x22; y=&#x22;929.7949999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Guard&#x22; data-to=&#x22;Canon&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;237.84374999999994&#x22; y=&#x22;483.42999999999995&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;252.60874999999993&#x22; y=&#x22;498.5799999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Stack&#x22; data-to=&#x22;Run&#x22; data-label=&#x22;element inside an open modal, or global: true&#x22;>
  <rect x=&#x22;234.25674999999995&#x22; y=&#x22;946.9449999999998&#x22; width=&#x22;220.20399999999998&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;344.35874999999993&#x22; y=&#x22;962.0949999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>element inside an open modal, or global: true</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Stack&#x22; data-to=&#x22;Ignore&#x22; data-label=&#x22;otherwise, a modal is open&#x22;>
  <rect x=&#x22;91.43074999999993&#x22; y=&#x22;946.9449999999998&#x22; width=&#x22;138.82600000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;160.84374999999994&#x22; y=&#x22;962.0949999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>otherwise, a modal is open</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Key&#x22; data-label=&#x22;document keydown, capture phase&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;59.64349999999996&#x22; y=&#x22;8&#x22; width=&#x22;244.243&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;181.76499999999996&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>document keydown, capture phase</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Guard&#x22; data-label=&#x22;Typing guard, IME, AltGr, dead key, auto-repeat?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;181.76499999999996,92.9 355.5299999999999,266.66499999999996 181.76499999999996,440.42999999999995 8,266.66499999999996&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;181.76499999999996&#x22; y=&#x22;266.66499999999996&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Typing guard, IME, AltGr, dead key, auto-repeat?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Ignore&#x22; data-label=&#x22;Ignored&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;67.76558333333328&#x22; y=&#x22;1020.2449999999998&#x22; width=&#x22;87.892&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;111.71158333333328&#x22; y=&#x22;1038.6949999999997&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Ignored</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Canon&#x22; data-label=&#x22;canonicalize(event)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;174.07074999999995&#x22; y=&#x22;556.7299999999999&#x22; width=&#x22;157.546&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;252.84374999999994&#x22; y=&#x22;575.18&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>canonicalize(event)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Stack&#x22; data-label=&#x22;Top of the matching combo's stack&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;252.84374999999994,641.6299999999999 384.0012499999999,772.7874999999999 252.84374999999994,903.9449999999999 121.68624999999997,772.7874999999999&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;252.84374999999994&#x22; y=&#x22;772.7874999999999&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Top of the matching combo&#39;s stack</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Run&#x22; data-label=&#x22;run(event)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;293.40074999999996&#x22; y=&#x22;1020.2449999999998&#x22; width=&#x22;102.71199999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;344.75674999999995&#x22; y=&#x22;1038.6949999999997&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>run(event)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;PreventDefault&#x22; data-label=&#x22;preventDefault / stopPropagation (default true)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;190.77225000000004&#x22; y=&#x22;1105.1449999999998&#x22; width=&#x22;307.9689999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;344.75675&#x22; y=&#x22;1123.5949999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>preventDefault / stopPropagation (default true)</text>
</g>
</svg>"
  chart="flowchart TD
    Key[&#x22;document keydown, capture phase&#x22;] --> Guard{&#x22;Typing guard, IME, AltGr, dead key, auto-repeat?&#x22;}
    Guard -->|yes| Ignore[&#x22;Ignored&#x22;]
    Guard -->|no| Canon[&#x22;canonicalize(event)&#x22;]
    Canon --> Stack{&#x22;Top of the matching combo's stack&#x22;}
    Stack -->|&#x22;element inside an open modal, or global: true&#x22;| Run[&#x22;run(event)&#x22;]
    Stack -->|&#x22;otherwise, a modal is open&#x22;| Ignore
    Run --> PreventDefault[&#x22;preventDefault / stopPropagation (default true)&#x22;]"
/>

Capture phase, deliberately: several components in this library stop propagation on \`keydown\` of their own
(\`ngCombobox\` on Enter and the arrows, a galactik \`ListItem\` on Delete, dialogs on Escape) — a bubble-phase
listener would be at their mercy. The service only ever consumes an event once a registration actually
matches, so it does not steal a key a component below it wants.

One stack per combination: the **last** registration wins, and the previous one comes back once it
unregisters — modeling what a panel opening over a page should do to the shortcuts underneath it.

## Recipes [#recipes]

### Registering without an element [#registering-without-an-element]

For a shortcut with no control behind it — a help dialog, a diagnostics panel.

<CodeSample id="keyboard-shortcuts-manual" title="A global help shortcut">
  <Lang value="angular">
    \`\`\`ts title="app-shell.component.ts"
    import { Component, DestroyRef, inject } from "@angular/core";
    import { KeyboardShortcutsDialog, KeyboardShortcutsService } from "@sinequa/atomic-angular";

    @Component({
      selector: "app-shell",
      template: \`\`,
    })
    export class AppShellComponent {
      private readonly keyboard = inject(KeyboardShortcutsService);

      constructor() {
        // destroyRef passed explicitly: a forgotten global shortcut is a mute bug,
        // so the lifetime it is tied to is made visible at the call site.
        this.keyboard.register(
          {
            combo: ["Alt+0", "Shift+?"],
            labelKey: "shortcuts.help",
            global: true,
            run: () => void KeyboardShortcutsDialog.call(),
          },
          { destroyRef: inject(DestroyRef) },
        );
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

\`KeyboardShortcutsDialog\` lists whatever is currently registered, grouped by \`categoryKey\` — it observes the
live registry rather than a hand-written list, which is what keeps the help dialog from drifting away from
what actually works. Opened from a page that registers nothing, it lists nothing, deliberately, rather than a
list half of which does not apply.

## Options [#options]

<TypeTable
  type="{
  combo: { type: &#x22;string | readonly string[]&#x22;, description: &#x22;One or more written combinations, e.g. \\&#x22;Alt+1\\&#x22; or [\\&#x22;Alt+0\\&#x22;, \\&#x22;Shift+?\\&#x22;].&#x22; },
  labelKey: { type: &#x22;string&#x22;, description: &#x22;Transloco key of the help-dialog label. Without it, the shortcut is not listed there.&#x22; },
  categoryKey: { type: &#x22;string&#x22;, description: &#x22;Transloco key of the help dialog's group heading.&#x22; },
  hidden: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Keeps a registered shortcut out of the help dialog.&#x22; },
  global: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Stays active while a modal is open. Reserve it for tools like the help dialog itself.&#x22; },
  preventDefault: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22; },
  stopPropagation: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22; },
  run: { type: &#x22;(event: KeyboardEvent) => void&#x22;, description: &#x22;The action.&#x22; },
}"
/>

\`[keyShortcut]\` mirrors this as inputs: \`keyShortcut\` (the combo, required), \`shortcutLabelKey\`,
\`shortcutCategoryKey\`, \`shortcutDisabled\` (unregisters while \`true\`), \`shortcutHidden\`, \`shortcutGlobal\`.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Alt+1 does nothing on some users' keyboards">
    Confirm the combination compares by physical position for a digit — \`Alt+1\` does, automatically, since digits
    are always promoted to \`event.code\`. If a *letter* shortcut seems dead specifically on macOS, that is the next
    entry.
  </Accordion>

  <Accordion title="An Alt+letter shortcut is unreachable on macOS, and it breaks typing accented characters">
    \`⌥\`+\`e\`/\`u\`/\`i\`/\`n\` (and others) are dead keys on macOS, used to type \`é\`, \`ü\`, \`ñ\`. Registering \`Alt+e\` steals
    that combination system-wide for every app using this service. Prefer \`Alt+\`*digit* instead, which is free in
    every browser and compared by physical key.
  </Accordion>

  <Accordion title="Ctrl+Alt+<key> never fires">
    That combination is AltGr on Windows, used to compose characters — the service drops those events entirely,
    so a shortcut bound to it is unreachable. Registering it also logs a warning in development mode.
  </Accordion>

  <Accordion title="A shortcut with no modifier does nothing while a text field has focus">
    Expected: a bare-key shortcut is ignored while focus is in a text field, \`contenteditable\`, a \`<select>\` or an
    ARIA text role — the keystroke belongs to the field. Add a modifier other than Shift if the shortcut needs to
    fire while typing.
  </Accordion>

  <Accordion title="A route kept alive keeps its shortcuts registered after navigating away">
    A route held by a \`RouteReuseStrategy\` is not destroyed on navigation, so a \`[keyShortcut]\` on it stays
    registered even though the page is no longer visible. Bind \`[shortcutDisabled]\` to whether the route is
    currently active.
  </Accordion>

  <Accordion title="Two components register the same combination and only one seems to work">
    By design — the registry is one stack per combination, last registration wins, and a duplicate logs a warning
    in development mode. If both are meant to be reachable, use different combinations; if one is meant to
    temporarily override the other (a panel opening over a page), this is the intended behavior — the covered one
    comes back once the covering one unregisters.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Feature flags" href="/atomic-angular/reference/feature-flags">
    Every key of the app's general configuration, and which ones actually gate behavior.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"A keyboard shortcut usually means three things to get right at once: comparing the right kind of key across\nkeyboard layouts, not stealing a keystroke a text field or another component needs, and keeping a help list\nthat does not drift from what is actually registered. `KeyboardShortcutsService` is one `keydown` listener, one\nregistry, and a `[keyShortcut]` directive for the common case — built to replace an older engine that could\nnot be made correct on a non-US layout."},{heading:void 0,content:'`event.key` is the **character** a key produces — layout-dependent, so `"1"` unshifted is `&` on an AZERTY\nkeyboard. `event.code` is the **physical position** — layout-independent. Digits are compared by `event.code`\nhere specifically because a written `Alt+1` should reach the same physical key everywhere; every other key is\ncompared by `event.key`, since a printed letter is what a person actually reads off their keyboard.'},{heading:`minimal-example`,content:"`[keyShortcut]` registers the combination, writes `aria-keyshortcuts` on the host so assistive technology\nannounces it, and activates the host when the combination fires — the same `(click)` serves the mouse, the\nTab-and-Enter path, and the shortcut, in one code path. The registration disappears with the element, which is\nwhat gives a page-scoped shortcut with nothing to clean up by hand."},{heading:`how-it-works`,content:"Capture phase, deliberately: several components in this library stop propagation on `keydown` of their own\n(`ngCombobox` on Enter and the arrows, a galactik `ListItem` on Delete, dialogs on Escape) — a bubble-phase\nlistener would be at their mercy. The service only ever consumes an event once a registration actually\nmatches, so it does not steal a key a component below it wants."},{heading:`how-it-works`,content:`One stack per combination: the **last** registration wins, and the previous one comes back once it
unregisters — modeling what a panel opening over a page should do to the shortcuts underneath it.`},{heading:`registering-without-an-element`,content:`For a shortcut with no control behind it — a help dialog, a diagnostics panel.`},{heading:`registering-without-an-element`,content:"`KeyboardShortcutsDialog` lists whatever is currently registered, grouped by `categoryKey` — it observes the\nlive registry rather than a hand-written list, which is what keeps the help dialog from drifting away from\nwhat actually works. Opened from a page that registers nothing, it lists nothing, deliberately, rather than a\nlist half of which does not apply."},{heading:`options`,content:`<TypeTable
  type="{
  combo: { type: &#x22;string | readonly string[]&#x22;, description: &#x22;One or more written combinations, e.g. \\&#x22;Alt+1\\&#x22; or [\\&#x22;Alt+0\\&#x22;, \\&#x22;Shift+?\\&#x22;].&#x22; },
  labelKey: { type: &#x22;string&#x22;, description: &#x22;Transloco key of the help-dialog label. Without it, the shortcut is not listed there.&#x22; },
  categoryKey: { type: &#x22;string&#x22;, description: &#x22;Transloco key of the help dialog's group heading.&#x22; },
  hidden: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Keeps a registered shortcut out of the help dialog.&#x22; },
  global: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Stays active while a modal is open. Reserve it for tools like the help dialog itself.&#x22; },
  preventDefault: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22; },
  stopPropagation: { type: &#x22;boolean&#x22;, default: &#x22;true&#x22; },
  run: { type: &#x22;(event: KeyboardEvent) => void&#x22;, description: &#x22;The action.&#x22; },
}"
/>`},{heading:`options`,content:"`[keyShortcut]` mirrors this as inputs: `keyShortcut` (the combo, required), `shortcutLabelKey`,\n`shortcutCategoryKey`, `shortcutDisabled` (unregisters while `true`), `shortcutHidden`, `shortcutGlobal`."},{heading:`pitfalls`,content:"Confirm the combination compares by physical position for a digit — `Alt+1` does, automatically, since digits\nare always promoted to `event.code`. If a *letter* shortcut seems dead specifically on macOS, that is the next\nentry."},{heading:`pitfalls`,content:"`⌥`+`e`/`u`/`i`/`n` (and others) are dead keys on macOS, used to type `é`, `ü`, `ñ`. Registering `Alt+e` steals\nthat combination system-wide for every app using this service. Prefer `Alt+`*digit* instead, which is free in\nevery browser and compared by physical key."},{heading:`pitfalls`,content:`That combination is AltGr on Windows, used to compose characters — the service drops those events entirely,
so a shortcut bound to it is unreachable. Registering it also logs a warning in development mode.`},{heading:`pitfalls`,content:"Expected: a bare-key shortcut is ignored while focus is in a text field, `contenteditable`, a `<select>` or an\nARIA text role — the keystroke belongs to the field. Add a modifier other than Shift if the shortcut needs to\nfire while typing."},{heading:`pitfalls`,content:"A route held by a `RouteReuseStrategy` is not destroyed on navigation, so a `[keyShortcut]` on it stays\nregistered even though the page is no longer visible. Bind `[shortcutDisabled]` to whether the route is\ncurrently active."},{heading:`pitfalls`,content:`By design — the registry is one stack per combination, last registration wins, and a duplicate logs a warning
in development mode. If both are meant to be reachable, use different combinations; if one is meant to
temporarily override the other (a panel opening over a page), this is the intended behavior — the covered one
comes back once the covering one unregisters.`},{heading:`whats-next`,content:`Every key of the app's general configuration, and which ones actually gate behavior.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`registering-without-an-element`,content:`Registering without an element`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#registering-without-an-element`,title:(0,n.jsx)(n.Fragment,{children:`Registering without an element`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,em:`em`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Callout:a,Card:o,Cards:s,CodeSample:c,Lang:u,Mermaid:d,Tab:f,Tabs:p,TypeTable:m}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Callout`,!0),o||l(`Card`,!0),s||l(`Cards`,!0),c||l(`CodeSample`,!0),u||l(`Lang`,!0),d||l(`Mermaid`,!0),f||l(`Tab`,!0),p||l(`Tabs`,!0),m||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`A keyboard shortcut usually means three things to get right at once: comparing the right kind of key across
keyboard layouts, not stealing a keystroke a text field or another component needs, and keeping a help list
that does not drift from what is actually registered. `,(0,n.jsx)(t.code,{children:`KeyboardShortcutsService`}),` is one `,(0,n.jsx)(t.code,{children:`keydown`}),` listener, one
registry, and a `,(0,n.jsx)(t.code,{children:`[keyShortcut]`}),` directive for the common case — built to replace an older engine that could
not be made correct on a non-US layout.`]}),`
`,(0,n.jsx)(a,{title:`Concept — physical vs. character key`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`event.key`}),` is the `,(0,n.jsx)(t.strong,{children:`character`}),` a key produces — layout-dependent, so `,(0,n.jsx)(t.code,{children:`"1"`}),` unshifted is `,(0,n.jsx)(t.code,{children:`&`}),` on an AZERTY
keyboard. `,(0,n.jsx)(t.code,{children:`event.code`}),` is the `,(0,n.jsx)(t.strong,{children:`physical position`}),` — layout-independent. Digits are compared by `,(0,n.jsx)(t.code,{children:`event.code`}),`
here specifically because a written `,(0,n.jsx)(t.code,{children:`Alt+1`}),` should reach the same physical key everywhere; every other key is
compared by `,(0,n.jsx)(t.code,{children:`event.key`}),`, since a printed letter is what a person actually reads off their keyboard.`]})}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(c,{id:`keyboard-shortcuts-basic`,title:`A shortcut on a button, registered by the directive`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsxs)(p,{items:[`app.config.ts`,`sample.component.ts`],children:[(0,n.jsx)(f,{value:`app.config.ts`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`app.config.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ApplicationConfig } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { provideKeyboardShortcuts } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` appConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` ApplicationConfig`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  providers: [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`provideKeyboardShortcuts`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()],`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`};`})})]})})})}),(0,n.jsx)(f,{value:`sample.component.ts`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ShortcutDirective } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [ShortcutDirective],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button keyShortcut="Alt+3" shortcutLabelKey="shortcuts.zones.filters" (click)="focusFilters()">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      Go to the filters`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </button>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` focusFilters`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    /* ... */`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})]})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`[keyShortcut]`}),` registers the combination, writes `,(0,n.jsx)(t.code,{children:`aria-keyshortcuts`}),` on the host so assistive technology
announces it, and activates the host when the combination fires — the same `,(0,n.jsx)(t.code,{children:`(click)`}),` serves the mouse, the
Tab-and-Enter path, and the shortcut, in one code path. The registration disappears with the element, which is
what gives a page-scoped shortcut with nothing to clean up by hand.`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(d,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 506.7412499999999 1153.1449999999998" width="506.7412499999999" height="1153.1449999999998" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="Key" data-to="Guard" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="181.76499999999996,44.900000000000006 181.76499999999996,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Guard" data-to="Ignore" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="123.8433333333333,382.50833333333327 123.8433333333333,629.6299999999999 73.46158333333328,629.6299999999999 73.46158333333328,1008.2449999999998 97.06291666666661,1008.2449999999998 97.06291666666661,1020.2449999999998" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Guard" data-to="Canon" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="239.6866666666666,382.50833333333327 239.6866666666666,476.42999999999995 252.84374999999994,476.42999999999995 252.84374999999994,556.7299999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Canon" data-to="Stack" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="252.84374999999994,593.6299999999999 252.84374999999994,641.6299999999999" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Stack" data-to="Run" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="element inside an open modal, or global: true" points="296.56291666666664,860.2258333333332 296.56291666666664,939.9449999999998 344.75674999999995,939.9449999999998 344.75674999999995,1020.2449999999998" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Stack" data-to="Ignore" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="otherwise, a modal is open" points="209.1245833333333,860.2258333333332 209.1245833333333,939.9449999999998 160.93074999999993,939.9449999999998 160.93074999999993,1008.2449999999998 126.36024999999995,1008.2449999999998 126.36024999999995,1020.2449999999998" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Run" data-to="PreventDefault" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="344.75674999999995,1057.1449999999998 344.75675,1105.1449999999998" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Guard" data-to="Ignore" data-label="yes">
  <rect x="55.46158333333328" y="914.6449999999999" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="73.19658333333328" y="929.7949999999998" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="Guard" data-to="Canon" data-label="no">
  <rect x="237.84374999999994" y="483.42999999999995" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="252.60874999999993" y="498.5799999999999" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="Stack" data-to="Run" data-label="element inside an open modal, or global: true">
  <rect x="234.25674999999995" y="946.9449999999998" width="220.20399999999998" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="344.35874999999993" y="962.0949999999998" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">element inside an open modal, or global: true</text>
</g>
<g class="edge-label" data-from="Stack" data-to="Ignore" data-label="otherwise, a modal is open">
  <rect x="91.43074999999993" y="946.9449999999998" width="138.82600000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="160.84374999999994" y="962.0949999999998" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">otherwise, a modal is open</text>
</g>
<g class="node" data-id="Key" data-label="document keydown, capture phase" data-shape="rectangle">
  <rect x="59.64349999999996" y="8" width="244.243" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="181.76499999999996" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">document keydown, capture phase</text>
</g>
<g class="node" data-id="Guard" data-label="Typing guard, IME, AltGr, dead key, auto-repeat?" data-shape="diamond">
  <polygon points="181.76499999999996,92.9 355.5299999999999,266.66499999999996 181.76499999999996,440.42999999999995 8,266.66499999999996" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="181.76499999999996" y="266.66499999999996" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Typing guard, IME, AltGr, dead key, auto-repeat?</text>
</g>
<g class="node" data-id="Ignore" data-label="Ignored" data-shape="rectangle">
  <rect x="67.76558333333328" y="1020.2449999999998" width="87.892" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="111.71158333333328" y="1038.6949999999997" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Ignored</text>
</g>
<g class="node" data-id="Canon" data-label="canonicalize(event)" data-shape="rectangle">
  <rect x="174.07074999999995" y="556.7299999999999" width="157.546" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="252.84374999999994" y="575.18" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">canonicalize(event)</text>
</g>
<g class="node" data-id="Stack" data-label="Top of the matching combo's stack" data-shape="diamond">
  <polygon points="252.84374999999994,641.6299999999999 384.0012499999999,772.7874999999999 252.84374999999994,903.9449999999999 121.68624999999997,772.7874999999999" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="252.84374999999994" y="772.7874999999999" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Top of the matching combo&#39;s stack</text>
</g>
<g class="node" data-id="Run" data-label="run(event)" data-shape="rectangle">
  <rect x="293.40074999999996" y="1020.2449999999998" width="102.71199999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="344.75674999999995" y="1038.6949999999997" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">run(event)</text>
</g>
<g class="node" data-id="PreventDefault" data-label="preventDefault / stopPropagation (default true)" data-shape="rectangle">
  <rect x="190.77225000000004" y="1105.1449999999998" width="307.9689999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="344.75675" y="1123.5949999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">preventDefault / stopPropagation (default true)</text>
</g>
</svg>`,chart:`flowchart TD
    Key["document keydown, capture phase"] --> Guard{"Typing guard, IME, AltGr, dead key, auto-repeat?"}
    Guard -->|yes| Ignore["Ignored"]
    Guard -->|no| Canon["canonicalize(event)"]
    Canon --> Stack{"Top of the matching combo's stack"}
    Stack -->|"element inside an open modal, or global: true"| Run["run(event)"]
    Stack -->|"otherwise, a modal is open"| Ignore
    Run --> PreventDefault["preventDefault / stopPropagation (default true)"]`}),`
`,(0,n.jsxs)(t.p,{children:[`Capture phase, deliberately: several components in this library stop propagation on `,(0,n.jsx)(t.code,{children:`keydown`}),` of their own
(`,(0,n.jsx)(t.code,{children:`ngCombobox`}),` on Enter and the arrows, a galactik `,(0,n.jsx)(t.code,{children:`ListItem`}),` on Delete, dialogs on Escape) — a bubble-phase
listener would be at their mercy. The service only ever consumes an event once a registration actually
matches, so it does not steal a key a component below it wants.`]}),`
`,(0,n.jsxs)(t.p,{children:[`One stack per combination: the `,(0,n.jsx)(t.strong,{children:`last`}),` registration wins, and the previous one comes back once it
unregisters — modeling what a panel opening over a page should do to the shortcuts underneath it.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`registering-without-an-element`,children:`Registering without an element`}),`
`,(0,n.jsx)(t.p,{children:`For a shortcut with no control behind it — a help dialog, a diagnostics panel.`}),`
`,(0,n.jsx)(c,{id:`keyboard-shortcuts-manual`,title:`A global help shortcut`,children:(0,n.jsx)(u,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`app-shell.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, DestroyRef, inject } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { KeyboardShortcutsDialog, KeyboardShortcutsService } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"app-shell"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"``"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` AppShellComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` keyboard`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(KeyboardShortcutsService);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  constructor`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // destroyRef passed explicitly: a forgotten global shortcut is a mute bug,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`    // so the lifetime it is tied to is made visible at the call site.`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.keyboard.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`register`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      {`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        combo: [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Alt+0"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Shift+?"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`],`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        labelKey: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"shortcuts.help"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        global: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`        run`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: () `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` void`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` KeyboardShortcutsDialog.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`call`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(),`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      },`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      { destroyRef: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(DestroyRef) },`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    );`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`KeyboardShortcutsDialog`}),` lists whatever is currently registered, grouped by `,(0,n.jsx)(t.code,{children:`categoryKey`}),` — it observes the
live registry rather than a hand-written list, which is what keeps the help dialog from drifting away from
what actually works. Opened from a page that registers nothing, it lists nothing, deliberately, rather than a
list half of which does not apply.`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(m,{type:{combo:{type:`string | readonly string[]`,description:`One or more written combinations, e.g. "Alt+1" or ["Alt+0", "Shift+?"].`},labelKey:{type:`string`,description:`Transloco key of the help-dialog label. Without it, the shortcut is not listed there.`},categoryKey:{type:`string`,description:`Transloco key of the help dialog's group heading.`},hidden:{type:`boolean`,default:`false`,description:`Keeps a registered shortcut out of the help dialog.`},global:{type:`boolean`,default:`false`,description:`Stays active while a modal is open. Reserve it for tools like the help dialog itself.`},preventDefault:{type:`boolean`,default:`true`},stopPropagation:{type:`boolean`,default:`true`},run:{type:`(event: KeyboardEvent) => void`,description:`The action.`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`[keyShortcut]`}),` mirrors this as inputs: `,(0,n.jsx)(t.code,{children:`keyShortcut`}),` (the combo, required), `,(0,n.jsx)(t.code,{children:`shortcutLabelKey`}),`,
`,(0,n.jsx)(t.code,{children:`shortcutCategoryKey`}),`, `,(0,n.jsx)(t.code,{children:`shortcutDisabled`}),` (unregisters while `,(0,n.jsx)(t.code,{children:`true`}),`), `,(0,n.jsx)(t.code,{children:`shortcutHidden`}),`, `,(0,n.jsx)(t.code,{children:`shortcutGlobal`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`Alt+1 does nothing on some users' keyboards`,children:(0,n.jsxs)(t.p,{children:[`Confirm the combination compares by physical position for a digit — `,(0,n.jsx)(t.code,{children:`Alt+1`}),` does, automatically, since digits
are always promoted to `,(0,n.jsx)(t.code,{children:`event.code`}),`. If a `,(0,n.jsx)(t.em,{children:`letter`}),` shortcut seems dead specifically on macOS, that is the next
entry.`]})}),(0,n.jsx)(r,{title:`An Alt+letter shortcut is unreachable on macOS, and it breaks typing accented characters`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`⌥`}),`+`,(0,n.jsx)(t.code,{children:`e`}),`/`,(0,n.jsx)(t.code,{children:`u`}),`/`,(0,n.jsx)(t.code,{children:`i`}),`/`,(0,n.jsx)(t.code,{children:`n`}),` (and others) are dead keys on macOS, used to type `,(0,n.jsx)(t.code,{children:`é`}),`, `,(0,n.jsx)(t.code,{children:`ü`}),`, `,(0,n.jsx)(t.code,{children:`ñ`}),`. Registering `,(0,n.jsx)(t.code,{children:`Alt+e`}),` steals
that combination system-wide for every app using this service. Prefer `,(0,n.jsx)(t.code,{children:`Alt+`}),(0,n.jsx)(t.em,{children:`digit`}),` instead, which is free in
every browser and compared by physical key.`]})}),(0,n.jsx)(r,{title:`Ctrl+Alt+<key> never fires`,children:(0,n.jsx)(t.p,{children:`That combination is AltGr on Windows, used to compose characters — the service drops those events entirely,
so a shortcut bound to it is unreachable. Registering it also logs a warning in development mode.`})}),(0,n.jsx)(r,{title:`A shortcut with no modifier does nothing while a text field has focus`,children:(0,n.jsxs)(t.p,{children:[`Expected: a bare-key shortcut is ignored while focus is in a text field, `,(0,n.jsx)(t.code,{children:`contenteditable`}),`, a `,(0,n.jsx)(t.code,{children:`<select>`}),` or an
ARIA text role — the keystroke belongs to the field. Add a modifier other than Shift if the shortcut needs to
fire while typing.`]})}),(0,n.jsx)(r,{title:`A route kept alive keeps its shortcuts registered after navigating away`,children:(0,n.jsxs)(t.p,{children:[`A route held by a `,(0,n.jsx)(t.code,{children:`RouteReuseStrategy`}),` is not destroyed on navigation, so a `,(0,n.jsx)(t.code,{children:`[keyShortcut]`}),` on it stays
registered even though the page is no longer visible. Bind `,(0,n.jsx)(t.code,{children:`[shortcutDisabled]`}),` to whether the route is
currently active.`]})}),(0,n.jsx)(r,{title:`Two components register the same combination and only one seems to work`,children:(0,n.jsx)(t.p,{children:`By design — the registry is one stack per combination, last registration wins, and a duplicate logs a warning
in development mode. If both are meant to be reachable, use different combinations; if one is meant to
temporarily override the other (a panel opening over a page), this is the intended behavior — the covered one
comes back once the covering one unregisters.`})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(s,{children:(0,n.jsx)(o,{title:`Feature flags`,href:`/atomic-angular/reference/feature-flags`,children:(0,n.jsx)(t.p,{children:`Every key of the app's general configuration, and which ones actually gate behavior.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};