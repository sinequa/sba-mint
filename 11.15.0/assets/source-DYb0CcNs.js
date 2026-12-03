import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Settings dialog`,description:`Open the user settings (account, appearance, alerts, keyboard shortcuts) and add your own panels — from the application or from another library — to its navigation.`,icon:`Settings`},i=`

\`Settings\` is a callable dialog: a navigation on the left, the panel the user picked on the right. It ships with four
panels — account, appearance, alerts and keyboard shortcuts — and accepts extra ones at call time, so a feature that
lives outside \`@sinequa/atomic-angular\` can put its own configuration screen where users already look for settings.

## Minimal example [#minimal-example]

<CodeSample id="settings-dialog-basic" title="Open the settings on a given panel">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, inject, Injector } from "@angular/core";
    import { Settings } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      template: \`<button type="button" (click)="open()">Appearance</button>\`,
    })
    export class SampleComponent {
      private readonly injector = inject(Injector);

      protected open() {
        return Settings.call({ panel: "appearance" }, { injector: this.injector });
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

\`Settings.call\` needs \`provideCallable()\` in the application providers. \`panel\` is optional and defaults to
\`account\`.

## How it works [#how-it-works]

The shell builds one list of entries — the four native panels, then the ones you pass in \`panels\` — and renders the
current one with \`NgComponentOutlet\`. Native panels are described exactly like yours, so there is a single path for
listing and rendering.

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 563.9412500000001 893.507&#x22; width=&#x22;563.9412500000001&#x22; height=&#x22;893.507&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;Call&#x22; data-to=&#x22;Merge&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;236.04725,44.900000000000006 236.04725000000002,92.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Merge&#x22; data-to=&#x22;Dup&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;236.04725000000002,129.8 236.04725000000002,177.8&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Dup&#x22; data-to=&#x22;Warn&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;208.25958333333335,316.73833333333334 208.25958333333335,680.307 116.0425,680.307 116.0425,760.607&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Dup&#x22; data-to=&#x22;List&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;263.8349166666667,316.73833333333334 263.8349166666667,356.526 356.052,356.526 356.052,436.826&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;List&#x22; data-to=&#x22;Pick&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;356.052,473.726 356.052,521.726&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Pick&#x22; data-to=&#x22;Show&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;yes&#x22; points=&#x22;321.47183333333334,694.6268333333334 321.47183333333334,765.207 254.94275,765.207 254.94275,845.507&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Pick&#x22; data-to=&#x22;Account&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;no&#x22; points=&#x22;390.63216666666665,694.6268333333334 390.63216666666665,765.207 457.16125,765.207 457.16125,845.507&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;Dup&#x22; data-to=&#x22;Warn&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;98.0425&#x22; y=&#x22;687.307&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;115.7775&#x22; y=&#x22;702.457&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Dup&#x22; data-to=&#x22;List&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;341.052&#x22; y=&#x22;363.526&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;355.817&#x22; y=&#x22;378.676&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Pick&#x22; data-to=&#x22;Show&#x22; data-label=&#x22;yes&#x22;>
  <rect x=&#x22;236.94275&#x22; y=&#x22;772.207&#x22; width=&#x22;35.47&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;254.67775&#x22; y=&#x22;787.357&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>yes</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Pick&#x22; data-to=&#x22;Account&#x22; data-label=&#x22;no&#x22;>
  <rect x=&#x22;442.16125&#x22; y=&#x22;772.207&#x22; width=&#x22;29.53&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;456.92625&#x22; y=&#x22;787.357&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>no</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Call&#x22; data-label=&#x22;Settings.call({ panel, panels })&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;130.96875&#x22; y=&#x22;8&#x22; width=&#x22;210.15699999999998&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;236.04725&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Settings.call({ panel, panels })</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Merge&#x22; data-label=&#x22;native panels + panels&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;150.23475000000002&#x22; y=&#x22;92.9&#x22; width=&#x22;171.62499999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;236.04725000000002&#x22; y=&#x22;111.35000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>native panels + panels</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Dup&#x22; data-label=&#x22;id already taken?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;236.04725000000002,177.8 319.41025,261.163 236.04725000000002,344.526 152.68425000000002,261.163&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;236.04725000000002&#x22; y=&#x22;261.163&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>id already taken?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Warn&#x22; data-label=&#x22;entry ignored, warning logged&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;760.607&#x22; width=&#x22;216.085&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;116.0425&#x22; y=&#x22;779.057&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>entry ignored, warning logged</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;List&#x22; data-label=&#x22;entry added to the navigation&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;252.085&#x22; y=&#x22;436.826&#x22; width=&#x22;207.93399999999997&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;356.052&#x22; y=&#x22;455.276&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>entry added to the navigation</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Pick&#x22; data-label=&#x22;panel matches an entry?&#x22; data-shape=&#x22;diamond&#x22;>
  <polygon points=&#x22;356.052,521.726 459.7925,625.4665 356.052,729.207 252.31150000000002,625.4665&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;356.052&#x22; y=&#x22;625.4665&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>panel matches an entry?</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Show&#x22; data-label=&#x22;that panel is shown&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;179.50425&#x22; y=&#x22;845.507&#x22; width=&#x22;150.877&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;254.94275000000002&#x22; y=&#x22;863.957&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>that panel is shown</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Account&#x22; data-label=&#x22;the account panel is shown&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;358.38125&#x22; y=&#x22;845.507&#x22; width=&#x22;197.56&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;457.16125&#x22; y=&#x22;863.957&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>the account panel is shown</text>
</g>
</svg>"
  chart="flowchart TD
    Call[&#x22;Settings.call({ panel, panels })&#x22;] --> Merge[&#x22;native panels + panels&#x22;]
    Merge --> Dup{&#x22;id already taken?&#x22;}
    Dup -- yes --> Warn[&#x22;entry ignored, warning logged&#x22;]
    Dup -- no --> List[&#x22;entry added to the navigation&#x22;]
    List --> Pick{&#x22;panel matches an entry?&#x22;}
    Pick -- yes --> Show[&#x22;that panel is shown&#x22;]
    Pick -- no --> Account[&#x22;the account panel is shown&#x22;]"
/>

Opening the settings while they are already open does not stack a second dialog: the open one switches to the
requested \`panel\` and takes the new \`panels\`.

## Recipes [#recipes]

### Add a panel from your application or from another library [#add-a-panel-from-your-application-or-from-another-library]

A panel is a plain standalone component. It can inject \`SETTINGS_DIALOG_CONTEXT\` to close the settings — the shell
cannot bind outputs on a component it renders dynamically.

<CodeSample id="settings-dialog-extra-panel" title="An extra Integrations panel">
  <Lang value="angular">
    \`\`\`ts title="integrations-panel.component.ts"
    import { Component, inject } from "@angular/core";
    import { SETTINGS_DIALOG_CONTEXT } from "@sinequa/atomic-angular";

    @Component({
      selector: "integrations-panel",
      template: \`
        <h2>Integrations</h2>
        <button type="button" (click)="close()">Save and close</button>
      \`,
    })
    export class IntegrationsPanelComponent {
      private readonly settings = inject(SETTINGS_DIALOG_CONTEXT);

      protected close() {
        this.settings.close();
      }
    }
    \`\`\`

    \`\`\`ts title="sample.component.ts"
    import { Component, inject, Injector } from "@angular/core";
    import { Settings, type SettingsPanel } from "@sinequa/atomic-angular";
    import { IntegrationsPanelComponent } from "./integrations-panel.component";

    const integrations: SettingsPanel = {
      id: "integrations",
      title: "Integrations",
      component: IntegrationsPanelComponent,
    };

    @Component({
      selector: "sample-component",
      template: \`<button type="button" (click)="open()">Integrations</button>\`,
    })
    export class SampleComponent {
      private readonly injector = inject(Injector);

      protected open() {
        return Settings.call({ panel: "integrations", panels: [integrations] }, { injector: this.injector });
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

When the settings are already open, a second call that carries \`panels\` replaces the extra entries; a call without
\`panels\` leaves them as they are. The same goes for \`nativePanels\`.

### Keep only some native panels, or replace one of them [#keep-only-some-native-panels-or-replace-one-of-them]

\`nativePanels\` lists the native panels to offer, in that order. The id of a native panel left out is free again, so a
library that brings its own Appearance panel can take the \`appearance\` id:

\`\`\`ts title="partial.ts" partial
Settings.call({
  panel: "account",
  nativePanels: ["account"], // no appearance, alerts or keyboard shortcuts
  panels: [{ id: "personalization", title: "Personalisation", component: PersonalizationPanel }, { id: "appearance", title: "Appearance", component: AppearancePanel }]
});
\`\`\`

An empty list offers them all: the dialog never opens on nothing.

### Add a section to the Appearance panel [#add-a-section-to-the-appearance-panel]

Keep the native Appearance panel — the theme and the language stay — and add a block under them with
\`appearanceSections\`. It is what to use rather than replacing the whole panel, which would leave two copies of the
theme and language pickers to maintain.

\`\`\`ts title="partial.ts" partial
Settings.call({
  panel: "appearance",
  appearanceSections: [{ id: "layout", component: LayoutSection }],
});
\`\`\`

Each section is rendered after a separator. It brings its own markup, touch targets and display condition (a
desktop-only section hides itself under \`md\`). Like \`panels\`, a second call on the dialog already open replaces the
sections only when it carries some.

### Translate the title, pass inputs, add an icon [#translate-the-title-pass-inputs-add-an-icon]

\`title\` is displayed as-is. Set \`translate: true\` to run it through Transloco instead — the native panels do, with
keys such as \`settings.account.nav\`. \`icon\` takes an icon component (galactik's, or your own) rendered before the
title, and \`inputs\` are set on \`component\` when it is created.

## Options [#options]

<TypeTable
  type="{
  panel: { type: &#x22;SettingsPanelId&#x22;, default: '&#x22;account&#x22;', description: &#x22;The panel shown first: one of 'account', 'appearance', 'alerts', 'shortcuts', or the id of an entry of panels.&#x22; },
  panels: { type: &#x22;SettingsPanel[]&#x22;, description: &#x22;Panels added after the native ones.&#x22; },
  appearanceSections: { type: &#x22;SettingsAppearanceSection[]&#x22;, description: &#x22;Blocks added under the theme and the language of the native Appearance panel. Without effect when that panel is not offered.&#x22; },
  nativePanels: { type: &#x22;SettingsNativePanelId[]&#x22;, default: &#x22;all four&#x22;, description: &#x22;The native panels to offer, in this order. Ids left out are free for your own panels. An empty list offers them all.&#x22; },
}"
/>

\`SettingsPanel\`:

<TypeTable
  type="{
  id: { type: &#x22;string&#x22;, description: &#x22;Unique. An id already used, by a native panel or an earlier entry, is ignored with a logged warning.&#x22; },
  title: { type: &#x22;string&#x22;, description: &#x22;The label in the navigation.&#x22; },
  translate: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Pass title through Transloco.&#x22; },
  icon: { type: &#x22;Type<unknown>&#x22;, description: &#x22;An icon component shown before the title, hidden from assistive technology.&#x22; },
  component: { type: &#x22;Type<unknown>&#x22;, description: &#x22;The panel, rendered in the right-hand area.&#x22; },
  inputs: { type: &#x22;Record<string, unknown>&#x22;, description: &#x22;Inputs set on component.&#x22; },
}"
/>

\`SettingsAppearanceSection\`:

<TypeTable
  type="{
  id: { type: &#x22;string&#x22;, description: &#x22;Unique within the panel.&#x22; },
  component: { type: &#x22;Type<unknown>&#x22;, description: &#x22;The block, rendered after a separator.&#x22; },
  inputs: { type: &#x22;Record<string, unknown>&#x22;, description: &#x22;Inputs set on component.&#x22; },
}"
/>

\`SETTINGS_DIALOG_CONTEXT\` provides \`{ close(): void }\` to any component rendered by the dialog. It is only provided
there: inject it with \`{ optional: true }\` in a component that can also live elsewhere.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="My panel does not appear and the console says it was ignored">
    Its \`id\` is already taken — by one of \`account\`, \`appearance\`, \`alerts\`, \`shortcuts\`, or by an earlier entry of
    \`panels\`. A native panel cannot be replaced by mistake. Pick another \`id\`.
  </Accordion>

  <Accordion title="My Appearance section does not show">
    \`appearanceSections\` only reaches the native Appearance panel. If \`nativePanels\` leaves \`appearance\` out, or you
    replaced it with a panel of your own under that id, there is nothing to add the section to.
  </Accordion>

  <Accordion title="The settings open on Account when I asked for my panel">
    \`panel\` names an id that is not in the list, so the shell falls back to the account panel. Check that the same call
    passes the entry in \`panels\`: \`panel\` alone does not register anything.
  </Accordion>

  <Accordion title="My panel cannot close the settings">
    The shell renders it dynamically, so \`(closeRequested)\`-style outputs are never bound. Inject
    \`SETTINGS_DIALOG_CONTEXT\` and call \`close()\`.
  </Accordion>

  <Accordion title="The Keyboard shortcuts entry is missing on a tablet">
    It is left out while the page is driven with a finger and \`provideInputModality()\` is set — a list of shortcuts means
    nothing without a keyboard. It stays when the settings are opened on that very panel. Your own panels are always
    listed.
  </Accordion>

  <Accordion title="My panel is hard to use on a touch screen">
    The shell only styles its navigation. A panel owns its content: give controls a 44px target with \`pointer-coarse:\`
    and show nothing that depends on hover alone.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="User profile" href="/atomic-angular/reference/user-profile">
    The Account panel: what it shows and how the administrator configures it.
  </Card>

  <Card title="Theme" href="/atomic-angular/theming-and-shell/theme">
    The themes the Appearance panel lets users pick from.
  </Card>

  <Card title="Alerts" href="/atomic-angular/notifications/alerts">
    The list and form hosted by the Alerts panel.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`Settings` is a callable dialog: a navigation on the left, the panel the user picked on the right. It ships with four\npanels — account, appearance, alerts and keyboard shortcuts — and accepts extra ones at call time, so a feature that\nlives outside `@sinequa/atomic-angular` can put its own configuration screen where users already look for settings."},{heading:`minimal-example`,content:"`Settings.call` needs `provideCallable()` in the application providers. `panel` is optional and defaults to\n`account`."},{heading:`how-it-works`,content:"The shell builds one list of entries — the four native panels, then the ones you pass in `panels` — and renders the\ncurrent one with `NgComponentOutlet`. Native panels are described exactly like yours, so there is a single path for\nlisting and rendering."},{heading:`how-it-works`,content:"Opening the settings while they are already open does not stack a second dialog: the open one switches to the\nrequested `panel` and takes the new `panels`."},{heading:`add-a-panel-from-your-application-or-from-another-library`,content:"A panel is a plain standalone component. It can inject `SETTINGS_DIALOG_CONTEXT` to close the settings — the shell\ncannot bind outputs on a component it renders dynamically."},{heading:`add-a-panel-from-your-application-or-from-another-library`,content:"When the settings are already open, a second call that carries `panels` replaces the extra entries; a call without\n`panels` leaves them as they are. The same goes for `nativePanels`."},{heading:`keep-only-some-native-panels-or-replace-one-of-them`,content:"`nativePanels` lists the native panels to offer, in that order. The id of a native panel left out is free again, so a\nlibrary that brings its own Appearance panel can take the `appearance` id:"},{heading:`keep-only-some-native-panels-or-replace-one-of-them`,content:`An empty list offers them all: the dialog never opens on nothing.`},{heading:`add-a-section-to-the-appearance-panel`,content:`Keep the native Appearance panel — the theme and the language stay — and add a block under them with
\`appearanceSections\`. It is what to use rather than replacing the whole panel, which would leave two copies of the
theme and language pickers to maintain.`},{heading:`add-a-section-to-the-appearance-panel`,content:"Each section is rendered after a separator. It brings its own markup, touch targets and display condition (a\ndesktop-only section hides itself under `md`). Like `panels`, a second call on the dialog already open replaces the\nsections only when it carries some."},{heading:`translate-the-title-pass-inputs-add-an-icon`,content:"`title` is displayed as-is. Set `translate: true` to run it through Transloco instead — the native panels do, with\nkeys such as `settings.account.nav`. `icon` takes an icon component (galactik's, or your own) rendered before the\ntitle, and `inputs` are set on `component` when it is created."},{heading:`options`,content:`<TypeTable
  type="{
  panel: { type: &#x22;SettingsPanelId&#x22;, default: '&#x22;account&#x22;', description: &#x22;The panel shown first: one of 'account', 'appearance', 'alerts', 'shortcuts', or the id of an entry of panels.&#x22; },
  panels: { type: &#x22;SettingsPanel[]&#x22;, description: &#x22;Panels added after the native ones.&#x22; },
  appearanceSections: { type: &#x22;SettingsAppearanceSection[]&#x22;, description: &#x22;Blocks added under the theme and the language of the native Appearance panel. Without effect when that panel is not offered.&#x22; },
  nativePanels: { type: &#x22;SettingsNativePanelId[]&#x22;, default: &#x22;all four&#x22;, description: &#x22;The native panels to offer, in this order. Ids left out are free for your own panels. An empty list offers them all.&#x22; },
}"
/>`},{heading:`options`,content:"`SettingsPanel`:"},{heading:`options`,content:`<TypeTable
  type="{
  id: { type: &#x22;string&#x22;, description: &#x22;Unique. An id already used, by a native panel or an earlier entry, is ignored with a logged warning.&#x22; },
  title: { type: &#x22;string&#x22;, description: &#x22;The label in the navigation.&#x22; },
  translate: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Pass title through Transloco.&#x22; },
  icon: { type: &#x22;Type<unknown>&#x22;, description: &#x22;An icon component shown before the title, hidden from assistive technology.&#x22; },
  component: { type: &#x22;Type<unknown>&#x22;, description: &#x22;The panel, rendered in the right-hand area.&#x22; },
  inputs: { type: &#x22;Record<string, unknown>&#x22;, description: &#x22;Inputs set on component.&#x22; },
}"
/>`},{heading:`options`,content:"`SettingsAppearanceSection`:"},{heading:`options`,content:`<TypeTable
  type="{
  id: { type: &#x22;string&#x22;, description: &#x22;Unique within the panel.&#x22; },
  component: { type: &#x22;Type<unknown>&#x22;, description: &#x22;The block, rendered after a separator.&#x22; },
  inputs: { type: &#x22;Record<string, unknown>&#x22;, description: &#x22;Inputs set on component.&#x22; },
}"
/>`},{heading:`options`,content:"`SETTINGS_DIALOG_CONTEXT` provides `{ close(): void }` to any component rendered by the dialog. It is only provided\nthere: inject it with `{ optional: true }` in a component that can also live elsewhere."},{heading:`pitfalls`,content:"Its `id` is already taken — by one of `account`, `appearance`, `alerts`, `shortcuts`, or by an earlier entry of\n`panels`. A native panel cannot be replaced by mistake. Pick another `id`."},{heading:`pitfalls`,content:"`appearanceSections` only reaches the native Appearance panel. If `nativePanels` leaves `appearance` out, or you\nreplaced it with a panel of your own under that id, there is nothing to add the section to."},{heading:`pitfalls`,content:"`panel` names an id that is not in the list, so the shell falls back to the account panel. Check that the same call\npasses the entry in `panels`: `panel` alone does not register anything."},{heading:`pitfalls`,content:"The shell renders it dynamically, so `(closeRequested)`-style outputs are never bound. Inject\n`SETTINGS_DIALOG_CONTEXT` and call `close()`."},{heading:`pitfalls`,content:`It is left out while the page is driven with a finger and \`provideInputModality()\` is set — a list of shortcuts means
nothing without a keyboard. It stays when the settings are opened on that very panel. Your own panels are always
listed.`},{heading:`pitfalls`,content:"The shell only styles its navigation. A panel owns its content: give controls a 44px target with `pointer-coarse:`\nand show nothing that depends on hover alone."},{heading:`whats-next`,content:`The Account panel: what it shows and how the administrator configures it.`},{heading:`whats-next`,content:`The themes the Appearance panel lets users pick from.`},{heading:`whats-next`,content:`The list and form hosted by the Alerts panel.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`add-a-panel-from-your-application-or-from-another-library`,content:`Add a panel from your application or from another library`},{id:`keep-only-some-native-panels-or-replace-one-of-them`,content:`Keep only some native panels, or replace one of them`},{id:`add-a-section-to-the-appearance-panel`,content:`Add a section to the Appearance panel`},{id:`translate-the-title-pass-inputs-add-an-icon`,content:`Translate the title, pass inputs, add an icon`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#add-a-panel-from-your-application-or-from-another-library`,title:(0,n.jsx)(n.Fragment,{children:`Add a panel from your application or from another library`})},{depth:3,url:`#keep-only-some-native-panels-or-replace-one-of-them`,title:(0,n.jsx)(n.Fragment,{children:`Keep only some native panels, or replace one of them`})},{depth:3,url:`#add-a-section-to-the-appearance-panel`,title:(0,n.jsx)(n.Fragment,{children:`Add a section to the Appearance panel`})},{depth:3,url:`#translate-the-title-pass-inputs-add-an-icon`,title:(0,n.jsx)(n.Fragment,{children:`Translate the title, pass inputs, add an icon`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Settings`}),` is a callable dialog: a navigation on the left, the panel the user picked on the right. It ships with four
panels — account, appearance, alerts and keyboard shortcuts — and accepts extra ones at call time, so a feature that
lives outside `,(0,n.jsx)(t.code,{children:`@sinequa/atomic-angular`}),` can put its own configuration screen where users already look for settings.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`settings-dialog-basic`,title:`Open the settings on a given panel`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, inject, Injector } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Settings } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<button type="button" (click)="open()">Appearance</button>`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` injector`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(Injector);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` open`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` Settings.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`call`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ panel: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"appearance"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }, { injector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.injector });`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Settings.call`}),` needs `,(0,n.jsx)(t.code,{children:`provideCallable()`}),` in the application providers. `,(0,n.jsx)(t.code,{children:`panel`}),` is optional and defaults to
`,(0,n.jsx)(t.code,{children:`account`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[`The shell builds one list of entries — the four native panels, then the ones you pass in `,(0,n.jsx)(t.code,{children:`panels`}),` — and renders the
current one with `,(0,n.jsx)(t.code,{children:`NgComponentOutlet`}),`. Native panels are described exactly like yours, so there is a single path for
listing and rendering.`]}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 563.9412500000001 893.507" width="563.9412500000001" height="893.507" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="Call" data-to="Merge" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="236.04725,44.900000000000006 236.04725000000002,92.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Merge" data-to="Dup" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="236.04725000000002,129.8 236.04725000000002,177.8" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Dup" data-to="Warn" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="208.25958333333335,316.73833333333334 208.25958333333335,680.307 116.0425,680.307 116.0425,760.607" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Dup" data-to="List" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="263.8349166666667,316.73833333333334 263.8349166666667,356.526 356.052,356.526 356.052,436.826" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="List" data-to="Pick" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="356.052,473.726 356.052,521.726" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Pick" data-to="Show" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="yes" points="321.47183333333334,694.6268333333334 321.47183333333334,765.207 254.94275,765.207 254.94275,845.507" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Pick" data-to="Account" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="no" points="390.63216666666665,694.6268333333334 390.63216666666665,765.207 457.16125,765.207 457.16125,845.507" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="Dup" data-to="Warn" data-label="yes">
  <rect x="98.0425" y="687.307" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="115.7775" y="702.457" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="Dup" data-to="List" data-label="no">
  <rect x="341.052" y="363.526" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="355.817" y="378.676" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="edge-label" data-from="Pick" data-to="Show" data-label="yes">
  <rect x="236.94275" y="772.207" width="35.47" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="254.67775" y="787.357" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">yes</text>
</g>
<g class="edge-label" data-from="Pick" data-to="Account" data-label="no">
  <rect x="442.16125" y="772.207" width="29.53" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="456.92625" y="787.357" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">no</text>
</g>
<g class="node" data-id="Call" data-label="Settings.call({ panel, panels })" data-shape="rectangle">
  <rect x="130.96875" y="8" width="210.15699999999998" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="236.04725" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Settings.call({ panel, panels })</text>
</g>
<g class="node" data-id="Merge" data-label="native panels + panels" data-shape="rectangle">
  <rect x="150.23475000000002" y="92.9" width="171.62499999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="236.04725000000002" y="111.35000000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">native panels + panels</text>
</g>
<g class="node" data-id="Dup" data-label="id already taken?" data-shape="diamond">
  <polygon points="236.04725000000002,177.8 319.41025,261.163 236.04725000000002,344.526 152.68425000000002,261.163" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="236.04725000000002" y="261.163" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">id already taken?</text>
</g>
<g class="node" data-id="Warn" data-label="entry ignored, warning logged" data-shape="rectangle">
  <rect x="8" y="760.607" width="216.085" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="116.0425" y="779.057" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">entry ignored, warning logged</text>
</g>
<g class="node" data-id="List" data-label="entry added to the navigation" data-shape="rectangle">
  <rect x="252.085" y="436.826" width="207.93399999999997" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="356.052" y="455.276" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">entry added to the navigation</text>
</g>
<g class="node" data-id="Pick" data-label="panel matches an entry?" data-shape="diamond">
  <polygon points="356.052,521.726 459.7925,625.4665 356.052,729.207 252.31150000000002,625.4665" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="356.052" y="625.4665" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">panel matches an entry?</text>
</g>
<g class="node" data-id="Show" data-label="that panel is shown" data-shape="rectangle">
  <rect x="179.50425" y="845.507" width="150.877" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="254.94275000000002" y="863.957" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">that panel is shown</text>
</g>
<g class="node" data-id="Account" data-label="the account panel is shown" data-shape="rectangle">
  <rect x="358.38125" y="845.507" width="197.56" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="457.16125" y="863.957" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">the account panel is shown</text>
</g>
</svg>`,chart:`flowchart TD
    Call["Settings.call({ panel, panels })"] --> Merge["native panels + panels"]
    Merge --> Dup{"id already taken?"}
    Dup -- yes --> Warn["entry ignored, warning logged"]
    Dup -- no --> List["entry added to the navigation"]
    List --> Pick{"panel matches an entry?"}
    Pick -- yes --> Show["that panel is shown"]
    Pick -- no --> Account["the account panel is shown"]`}),`
`,(0,n.jsxs)(t.p,{children:[`Opening the settings while they are already open does not stack a second dialog: the open one switches to the
requested `,(0,n.jsx)(t.code,{children:`panel`}),` and takes the new `,(0,n.jsx)(t.code,{children:`panels`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`add-a-panel-from-your-application-or-from-another-library`,children:`Add a panel from your application or from another library`}),`
`,(0,n.jsxs)(t.p,{children:[`A panel is a plain standalone component. It can inject `,(0,n.jsx)(t.code,{children:`SETTINGS_DIALOG_CONTEXT`}),` to close the settings — the shell
cannot bind outputs on a component it renders dynamically.`]}),`
`,(0,n.jsx)(s,{id:`settings-dialog-extra-panel`,title:`An extra Integrations panel`,children:(0,n.jsxs)(c,{value:`angular`,children:[(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`integrations-panel.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, inject } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { SETTINGS_DIALOG_CONTEXT } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"integrations-panel"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <h2>Integrations</h2>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <button type="button" (click)="close()">Save and close</button>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` IntegrationsPanelComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` settings`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`SETTINGS_DIALOG_CONTEXT`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` close`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.settings.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`close`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, inject, Injector } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Settings, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`type`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` SettingsPanel } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { IntegrationsPanelComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "./integrations-panel.component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` integrations`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SettingsPanel`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  id: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"integrations"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  title: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Integrations"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  component: IntegrationsPanelComponent,`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`};`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<button type="button" (click)="open()">Integrations</button>`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` injector`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(Injector);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` open`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    return`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` Settings.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`call`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ panel: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"integrations"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, panels: [integrations] }, { injector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.injector });`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})]})}),`
`,(0,n.jsxs)(t.p,{children:[`When the settings are already open, a second call that carries `,(0,n.jsx)(t.code,{children:`panels`}),` replaces the extra entries; a call without
`,(0,n.jsx)(t.code,{children:`panels`}),` leaves them as they are. The same goes for `,(0,n.jsx)(t.code,{children:`nativePanels`}),`.`]}),`
`,(0,n.jsx)(t.h3,{id:`keep-only-some-native-panels-or-replace-one-of-them`,children:`Keep only some native panels, or replace one of them`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`nativePanels`}),` lists the native panels to offer, in that order. The id of a native panel left out is free again, so a
library that brings its own Appearance panel can take the `,(0,n.jsx)(t.code,{children:`appearance`}),` id:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`partial.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`Settings.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`call`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  panel: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"account"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  nativePanels: [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"account"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`], `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// no appearance, alerts or keyboard shortcuts`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  panels: [{ id: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"personalization"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, title: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Personalisation"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, component: PersonalizationPanel }, { id: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"appearance"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, title: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Appearance"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, component: AppearancePanel }]`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})})]})})}),`
`,(0,n.jsx)(t.p,{children:`An empty list offers them all: the dialog never opens on nothing.`}),`
`,(0,n.jsx)(t.h3,{id:`add-a-section-to-the-appearance-panel`,children:`Add a section to the Appearance panel`}),`
`,(0,n.jsxs)(t.p,{children:[`Keep the native Appearance panel — the theme and the language stay — and add a block under them with
`,(0,n.jsx)(t.code,{children:`appearanceSections`}),`. It is what to use rather than replacing the whole panel, which would leave two copies of the
theme and language pickers to maintain.`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`partial.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`Settings.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`call`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  panel: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"appearance"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  appearanceSections: [{ id: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"layout"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, component: LayoutSection }],`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`Each section is rendered after a separator. It brings its own markup, touch targets and display condition (a
desktop-only section hides itself under `,(0,n.jsx)(t.code,{children:`md`}),`). Like `,(0,n.jsx)(t.code,{children:`panels`}),`, a second call on the dialog already open replaces the
sections only when it carries some.`]}),`
`,(0,n.jsx)(t.h3,{id:`translate-the-title-pass-inputs-add-an-icon`,children:`Translate the title, pass inputs, add an icon`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`title`}),` is displayed as-is. Set `,(0,n.jsx)(t.code,{children:`translate: true`}),` to run it through Transloco instead — the native panels do, with
keys such as `,(0,n.jsx)(t.code,{children:`settings.account.nav`}),`. `,(0,n.jsx)(t.code,{children:`icon`}),` takes an icon component (galactik's, or your own) rendered before the
title, and `,(0,n.jsx)(t.code,{children:`inputs`}),` are set on `,(0,n.jsx)(t.code,{children:`component`}),` when it is created.`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{panel:{type:`SettingsPanelId`,default:`"account"`,description:`The panel shown first: one of 'account', 'appearance', 'alerts', 'shortcuts', or the id of an entry of panels.`},panels:{type:`SettingsPanel[]`,description:`Panels added after the native ones.`},appearanceSections:{type:`SettingsAppearanceSection[]`,description:`Blocks added under the theme and the language of the native Appearance panel. Without effect when that panel is not offered.`},nativePanels:{type:`SettingsNativePanelId[]`,default:`all four`,description:`The native panels to offer, in this order. Ids left out are free for your own panels. An empty list offers them all.`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`SettingsPanel`}),`:`]}),`
`,(0,n.jsx)(d,{type:{id:{type:`string`,description:`Unique. An id already used, by a native panel or an earlier entry, is ignored with a logged warning.`},title:{type:`string`,description:`The label in the navigation.`},translate:{type:`boolean`,default:`false`,description:`Pass title through Transloco.`},icon:{type:`Type<unknown>`,description:`An icon component shown before the title, hidden from assistive technology.`},component:{type:`Type<unknown>`,description:`The panel, rendered in the right-hand area.`},inputs:{type:`Record<string, unknown>`,description:`Inputs set on component.`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`SettingsAppearanceSection`}),`:`]}),`
`,(0,n.jsx)(d,{type:{id:{type:`string`,description:`Unique within the panel.`},component:{type:`Type<unknown>`,description:`The block, rendered after a separator.`},inputs:{type:`Record<string, unknown>`,description:`Inputs set on component.`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`SETTINGS_DIALOG_CONTEXT`}),` provides `,(0,n.jsx)(t.code,{children:`{ close(): void }`}),` to any component rendered by the dialog. It is only provided
there: inject it with `,(0,n.jsx)(t.code,{children:`{ optional: true }`}),` in a component that can also live elsewhere.`]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`My panel does not appear and the console says it was ignored`,children:(0,n.jsxs)(t.p,{children:[`Its `,(0,n.jsx)(t.code,{children:`id`}),` is already taken — by one of `,(0,n.jsx)(t.code,{children:`account`}),`, `,(0,n.jsx)(t.code,{children:`appearance`}),`, `,(0,n.jsx)(t.code,{children:`alerts`}),`, `,(0,n.jsx)(t.code,{children:`shortcuts`}),`, or by an earlier entry of
`,(0,n.jsx)(t.code,{children:`panels`}),`. A native panel cannot be replaced by mistake. Pick another `,(0,n.jsx)(t.code,{children:`id`}),`.`]})}),(0,n.jsx)(r,{title:`My Appearance section does not show`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`appearanceSections`}),` only reaches the native Appearance panel. If `,(0,n.jsx)(t.code,{children:`nativePanels`}),` leaves `,(0,n.jsx)(t.code,{children:`appearance`}),` out, or you
replaced it with a panel of your own under that id, there is nothing to add the section to.`]})}),(0,n.jsx)(r,{title:`The settings open on Account when I asked for my panel`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`panel`}),` names an id that is not in the list, so the shell falls back to the account panel. Check that the same call
passes the entry in `,(0,n.jsx)(t.code,{children:`panels`}),`: `,(0,n.jsx)(t.code,{children:`panel`}),` alone does not register anything.`]})}),(0,n.jsx)(r,{title:`My panel cannot close the settings`,children:(0,n.jsxs)(t.p,{children:[`The shell renders it dynamically, so `,(0,n.jsx)(t.code,{children:`(closeRequested)`}),`-style outputs are never bound. Inject
`,(0,n.jsx)(t.code,{children:`SETTINGS_DIALOG_CONTEXT`}),` and call `,(0,n.jsx)(t.code,{children:`close()`}),`.`]})}),(0,n.jsx)(r,{title:`The Keyboard shortcuts entry is missing on a tablet`,children:(0,n.jsxs)(t.p,{children:[`It is left out while the page is driven with a finger and `,(0,n.jsx)(t.code,{children:`provideInputModality()`}),` is set — a list of shortcuts means
nothing without a keyboard. It stays when the settings are opened on that very panel. Your own panels are always
listed.`]})}),(0,n.jsx)(r,{title:`My panel is hard to use on a touch screen`,children:(0,n.jsxs)(t.p,{children:[`The shell only styles its navigation. A panel owns its content: give controls a 44px target with `,(0,n.jsx)(t.code,{children:`pointer-coarse:`}),`
and show nothing that depends on hover alone.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`User profile`,href:`/atomic-angular/reference/user-profile`,children:(0,n.jsx)(t.p,{children:`The Account panel: what it shows and how the administrator configures it.`})}),(0,n.jsx)(a,{title:`Theme`,href:`/atomic-angular/theming-and-shell/theme`,children:(0,n.jsx)(t.p,{children:`The themes the Appearance panel lets users pick from.`})}),(0,n.jsx)(a,{title:`Alerts`,href:`/atomic-angular/notifications/alerts`,children:(0,n.jsx)(t.p,{children:`The list and form hosted by the Alerts panel.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};