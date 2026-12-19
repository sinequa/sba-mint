import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`User profile`,description:`Load and edit the signed-in user's profile, one property at a time, in the Account panel of the settings dialog — and how the administrator's custom JSON decides what the form shows.`,icon:`UserRound`},i=`

\`UserProfileFormComponent\` renders and edits the current user's profile; the \`Settings\` callable dialog
hosts it in its Account panel. The form edits one property at a time — each text row is read-only until it is clicked (or
reached with the keyboard), and saving sends a \`PATCH\` for that single property only, never the whole profile.

**What the form shows is not decided by the code but by the administrator**, in the application's custom JSON
(\`general.features.userProfile\`). Users change *values*; they never change the *structure*. This page covers both
sides: how the form works, and how to write that configuration — including what is read-only.

## Minimal example [#minimal-example]

<CodeSample id="user-profile-basic" title="Open the settings on the account panel">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, inject, Injector } from "@angular/core";
    import { Settings } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      template: \`<button type="button" (click)="openProfile()">Account</button>\`,
    })
    export class SampleComponent {
      private readonly injector = inject(Injector);

      protected async openProfile() {
        await Settings.call({ panel: "account" }, { injector: this.injector });
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

\`UserProfileFormComponent\` can also be embedded directly (\`<user-profile-form />\`, no inputs — it resolves the
profile itself from \`PrincipalStore\` and \`UserProfileService\`) when a host wants it inline rather than in a
dialog.

## How it works [#how-it-works]

<Mermaid
  svg="<svg xmlns=&#x22;http://www.w3.org/2000/svg&#x22; viewBox=&#x22;0 0 551.3640833333333 617.1&#x22; width=&#x22;551.3640833333333&#x22; height=&#x22;617.1&#x22; style=&#x22;--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))&#x22;>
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
<polyline class=&#x22;edge&#x22; data-from=&#x22;PrincipalStore&#x22; data-to=&#x22;Resource&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;userId&#x22; points=&#x22;387.1565833333333,44.900000000000006 387.1565833333333,161.2&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Resource&#x22; data-to=&#x22;User&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;335.0874166666666,198.10000000000002 335.0874166666666,234.10000000000002 340.8615,234.10000000000002 340.8615,246.10000000000002&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;User&#x22; data-to=&#x22;Model&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;340.8615,283 340.8615,307 225.8271666666666,307 225.8271666666666,331&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Model&#x22; data-to=&#x22;Tree&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;225.8271666666666,367.9 225.8271666666666,415.9&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Tree&#x22; data-to=&#x22;Patch&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;save (submission.action)&#x22; points=&#x22;225.8271666666666,452.79999999999995 225.8271666666666,557.1 261.1859999999999,557.1 261.1859999999999,569.1&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Patch&#x22; data-to=&#x22;Resource&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;327.5333333333333,569.1 327.5333333333333,557.1 433.4516666666666,557.1 433.4516666666666,557.1 439.22574999999995,557.1 439.22574999999995,198.10000000000002&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;AppStore&#x22; data-to=&#x22;Keys&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; data-label=&#x22;general().features.userProfile&#x22; points=&#x22;122.34099999999998,129.8 122.34099999999998,246.10000000000002&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<polyline class=&#x22;edge&#x22; data-from=&#x22;Keys&#x22; data-to=&#x22;Model&#x22; data-style=&#x22;solid&#x22; data-arrow-start=&#x22;false&#x22; data-arrow-end=&#x22;true&#x22; points=&#x22;122.34099999999998,283 122.34099999999998,307 225.8271666666666,307 225.8271666666666,331&#x22; fill=&#x22;none&#x22; stroke=&#x22;var(--_line)&#x22; stroke-width=&#x22;1&#x22; marker-end=&#x22;url(#arrowhead)&#x22; />
<g class=&#x22;edge-label&#x22; data-from=&#x22;PrincipalStore&#x22; data-to=&#x22;Resource&#x22; data-label=&#x22;userId&#x22;>
  <rect x=&#x22;362.6565833333333&#x22; y=&#x22;87.9&#x22; width=&#x22;48.538000000000004&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;386.9255833333333&#x22; y=&#x22;103.05000000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>userId</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;Tree&#x22; data-to=&#x22;Patch&#x22; data-label=&#x22;save (submission.action)&#x22;>
  <rect x=&#x22;158.8271666666666&#x22; y=&#x22;495.8&#x22; width=&#x22;133.48000000000002&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;225.56716666666662&#x22; y=&#x22;510.95&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>save (submission.action)</text>
</g>
<g class=&#x22;edge-label&#x22; data-from=&#x22;AppStore&#x22; data-to=&#x22;Keys&#x22; data-label=&#x22;general().features.userProfile&#x22;>
  <rect x=&#x22;43.34099999999998&#x22; y=&#x22;172.8&#x22; width=&#x22;157.834&#x22; height=&#x22;30.3&#x22; rx=&#x22;2&#x22; ry=&#x22;2&#x22; fill=&#x22;var(--bg)&#x22; stroke=&#x22;var(--_inner-stroke)&#x22; stroke-width=&#x22;1&#x22; />
  <text x=&#x22;122.25799999999998&#x22; y=&#x22;187.95000000000002&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;11&#x22; font-weight=&#x22;400&#x22; fill=&#x22;var(--_text-sec)&#x22; dy=&#x22;3.8499999999999996&#x22;>general().features.userProfile</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;PrincipalStore&#x22; data-label=&#x22;PrincipalStore&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;323.20358333333326&#x22; y=&#x22;8&#x22; width=&#x22;127.906&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;387.1565833333333&#x22; y=&#x22;26.450000000000003&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>PrincipalStore</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Resource&#x22; data-label=&#x22;UserProfileService.getUserProfile (resource)&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;230.9490833333333&#x22; y=&#x22;161.2&#x22; width=&#x22;312.4149999999999&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;387.1565833333333&#x22; y=&#x22;179.64999999999998&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>UserProfileService.getUserProfile (resource)</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;User&#x22; data-label=&#x22;user() linkedSignal&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;264.68199999999996&#x22; y=&#x22;246.10000000000002&#x22; width=&#x22;152.359&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;340.8615&#x22; y=&#x22;264.55&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>user() linkedSignal</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Model&#x22; data-label=&#x22;profileModel() linkedSignal&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;127.04716666666664&#x22; y=&#x22;331&#x22; width=&#x22;197.55999999999995&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;225.8271666666666&#x22; y=&#x22;349.45&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>profileModel() linkedSignal</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Tree&#x22; data-label=&#x22;Signal Forms field tree&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;140.0146666666666&#x22; y=&#x22;415.9&#x22; width=&#x22;171.625&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;225.8271666666666&#x22; y=&#x22;434.34999999999997&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>Signal Forms field tree</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Patch&#x22; data-label=&#x22;client.api.userProfile.patch&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;194.83866666666663&#x22; y=&#x22;569.1&#x22; width=&#x22;199.042&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;294.3596666666666&#x22; y=&#x22;587.5500000000001&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>client.api.userProfile.patch</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;AppStore&#x22; data-label=&#x22;AppStore&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;73.20799999999997&#x22; y=&#x22;92.89999999999999&#x22; width=&#x22;98.266&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;122.34099999999998&#x22; y=&#x22;111.35&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>AppStore</text>
</g>
<g class=&#x22;node&#x22; data-id=&#x22;Keys&#x22; data-label=&#x22;configured keys() / customData()&#x22; data-shape=&#x22;rectangle&#x22;>
  <rect x=&#x22;8&#x22; y=&#x22;246.10000000000002&#x22; width=&#x22;228.68199999999996&#x22; height=&#x22;36.900000000000006&#x22; rx=&#x22;0&#x22; ry=&#x22;0&#x22; fill=&#x22;var(--_node-fill)&#x22; stroke=&#x22;var(--_node-stroke)&#x22; stroke-width=&#x22;0.75&#x22; />
  <text x=&#x22;122.34099999999998&#x22; y=&#x22;264.55&#x22; text-anchor=&#x22;middle&#x22; font-size=&#x22;13&#x22; font-weight=&#x22;500&#x22; fill=&#x22;var(--_text)&#x22; dy=&#x22;4.55&#x22;>configured keys() / customData()</text>
</g>
</svg>"
  chart="flowchart TD
    PrincipalStore -- &#x22;userId&#x22; --> Resource[&#x22;UserProfileService.getUserProfile (resource)&#x22;]
    Resource --> User[&#x22;user() linkedSignal&#x22;]
    User --> Model[&#x22;profileModel() linkedSignal&#x22;]
    Model --> Tree[&#x22;Signal Forms field tree&#x22;]
    Tree -- &#x22;save (submission.action)&#x22; --> Patch[&#x22;client.api.userProfile.patch&#x22;]
    Patch --> Resource
    AppStore -- &#x22;general().features.userProfile&#x22; --> Keys[&#x22;configured keys() / customData()&#x22;]
    Keys --> Model"
/>

The form model is a \`linkedSignal\`: a successful save, a deletion or a profile reload re-seeds every field from
server state, which is what discards a cancelled draft with no manual DOM restore.

The layout is one card per bucket — **Information** for the configured standard fields, **Preferences** for the
free-form ones (the card is left out when there are none) — in one or two columns depending on the width of the
dialog. Each field is a plain text input with its actions inside the box, always visible: edit and delete at rest,
save and cancel while editing.

## Configuring the profile: the administrator's custom JSON [#configuring-the-profile-the-administrators-custom-json]

The configuration lives in the \`general\` custom JSON, under \`features.userProfile\`:

\`\`\`json title="Custom JSON — general"
{
  "features": {
    "userProfile": {
      "enabled": true,
      "data": ["fullName", "mail", "jobTitle", "location", "profilePhoto"],
      "customData": [
        "nickname",
        { "team": "Design" },
        { "newsletter": true },
        { "favoriteTags": ["design", "a11y"] },
        { "workingHours": { "start": "9:00", "end": "17:00" } },
        "agent/favorites"
      ],
      "privateCustomData": ["internalNote", { "pin": "0000" }, "agent/favorites"]
    }
  }
}
\`\`\`

<TypeTable
  type="{
  enabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Gates the profile in the Account panel.&#x22; },
  data: { type: &#x22;string[]&#x22;, description: &#x22;Which standard fields the Information card shows — the eight values listed below. Empty or missing: all of them.&#x22; },
  customData: { type: &#x22;(string | Record<string, unknown>)[]&#x22;, description: &#x22;The free-form properties of the Preferences card. Each entry is a property name, a \`/\`-separated path or an object giving defaults — see below.&#x22; },
  privateCustomData: { type: &#x22;(string | Record<string, unknown>)[]&#x22;, description: &#x22;The free-form properties only their owner can see, in the Private card. Same entries as \`customData\` — see below.&#x22; },
}"
/>

### Standard fields: \`data\` [#standard-fields-data]

\`data\` picks, among eight standard fields, the ones the form shows. These are the only values it accepts:

| Value          | Shown as       | Type in the profile | Note                                                                                                       |
| -------------- | -------------- | ------------------- | ---------------------------------------------------------------------------------------------------------- |
| \`fullName\`     | Full name      | \`string\`            |                                                                                                            |
| \`mail\`         | Mail           | \`string\`            |                                                                                                            |
| \`jobTitle\`     | Job title      | \`string\`            | For example Product Owner.                                                                                 |
| \`group\`        | Group          | \`string\`            | The company group, for example R\\&D.                                                                       |
| \`organisation\` | Organisation   | \`string\`            | For example Sinequa.                                                                                       |
| \`location\`     | Location       | \`string\`            |                                                                                                            |
| \`skills\`       | Skills         | \`string\`            | A free text, edited like any other field.                                                                  |
| \`profilePhoto\` | — (the avatar) | \`string\`            | Not a row: it turns on the avatar button, which opens the photo picker. The image is stored as a data URL. |

The profile's \`id\` is not in the list: it identifies the user, it is never shown or edited.

* **Empty or missing \`data\`**: all eight are shown.
* **Spelling**: values are matched exactly, case included — \`"FullName"\` matches nothing.
* **Unknown values are ignored**, without a warning. A list made only of unknown values therefore shows no
  standard field at all (it does not fall back to "all of them").
* **Order**: rows follow the order of the table above, whatever the order of your list.
* Labels come from \`userProfile.data.<value>\` in the \`user-profile\` translation scope.

### Free-form properties: \`customData\` [#free-form-properties-customdata]

An entry is one of two shapes, and the two can be mixed in the same list:

| Entry                  | Meaning                                                                                         |
| ---------------------- | ----------------------------------------------------------------------------------------------- |
| \`"nickname"\`           | A property with no default.                                                                     |
| \`{ "team": "Design" }\` | A property with a **default value**. An object with several keys declares one property per key. |

The **default** is what the form shows while the profile holds no value for the property. It is shown, never
stored on its own: it is only written to the server if the user saves it. A property named like one of the standard
fields that are shown (\`data\`, compared without regard to case) is ignored, and when a key is declared twice the first
declaration wins. An entry that is neither a string
nor an object is skipped with a console warning — the JSON is read at run time, so a typo cannot break the form.

### What each kind of value becomes [#what-each-kind-of-value-becomes]

The default decides the kind (or, with no default, what the profile already stores for that property):

| Value                | Rendering                                                                                                                                                                                                                                                                                                                                                                     | Users can…                                                                                                                                                                       |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| string, number       | A text input, edited in place: a click or the focus starts the edit, **Enter** saves, **Escape** or the cancel button discards the draft, and so does leaving the row.                                                                                                                                                                                                        | Edit and delete it. The value is saved as typed.                                                                                                                                 |
| boolean              | A **switch**, saved as soon as it is flipped, written as a real boolean (never the string \`"true"\`).                                                                                                                                                                                                                                                                          | Flip it, or delete it to get the default back.                                                                                                                                   |
| array                | **Read-only tags** (a galactik \`TagInput\`): a click on them, or the focus reaching them, opens the array as **indented JSON** in a text area, saved with **Ctrl+Enter** (**Cmd+Enter** on a Mac), since Enter adds a line, and cancelled with the cancel button or **Escape**. On a touch screen without a keyboard, which has no Ctrl+Enter, a save button is shown instead. | Edit it as JSON — its items can be values, objects or arrays, mixed — or delete it. The text is validated before the save is offered; the whole array is written in one request. |
| object               | **One row per leaf**, named after its path: \`{ "workingHours": { "start": "9:00" } }\` gives \`workingHours › start\`. Objects nest: \`hours › extra › lunch\`.                                                                                                                                                                                                                    | Edit and delete each leaf. It is written at its path, the other leaves untouched.                                                                                                |
| \`/\`-separated string | A nested property, like a leaf: \`"agent/favorites"\` is \`favorites\` under \`agent\`, at any depth.                                                                                                                                                                                                                                                                               | Edit and delete it, like a leaf.                                                                                                                                                 |

### Tabs [#tabs]

A profile with custom data would be one long form, so the form is split in **tabs**, one per block: *Information* (the
\`data\` fields), *Preferences* (\`customData\`) and *Private* (\`privateCustomData\`). A tab only exists when it has rows, and a
profile with a single block shows no tab at all. Each tab holds a card that says who can see its values (**Public** or
**Private**). Switching tab discards an edit in progress, and the content of a tab is rendered the first time it is
opened.

### Users edit values, not structures [#users-edit-values-not-structures]

The shape of an object or an array — which keys exist, how many items — belongs to the administrator's custom JSON.
So users edit the *leaves* — each one is written at its path with a path-based \`PATCH\` — and an array as a whole, as
JSON, since its items can be anything. For an object, what the profile stores for a leaf wins over the default, and an
object the profile already holds is shown leaf by leaf even when the configuration gives it no default.

The server does not create the nodes on the way: a \`PATCH\` on \`obj/deep/leaf\` answers \`404\` while \`obj\` or \`obj/deep\`
is not in the profile. The form therefore writes at the first missing node and carries the rest of the path as
nested objects — with an empty profile, \`obj/deep/leaf\` is written as \`obj\` = \`{ "deep": { "leaf": … } }\`.

**Not supported yet:**

* editing the items of an array one by one (an array is edited as JSON, as a whole);
* adding or removing a key of an object;
* a default that is \`null\` (it means "no default").

### Private values: \`privateCustomData\` [#private-values-privatecustomdata]

\`privateCustomData\` takes the same entries as \`customData\` (names, defaults, objects, \`/\`-separated paths, booleans,
arrays), and the form renders them the same way, in a card of their own, **Private**, after the others. What
changes is who can see them: only their owner. They are returned only for the signed-in user's own profile, and never
by the \`GET api/v2/user-profile/{id}\` of another user.

\`\`\`json title="Custom JSON — general"
{
  "features": {
    "userProfile": {
      "privateCustomData": ["internalNote", { "pin": "0000" }, "agent/favorites"]
    }
  }
}
\`\`\`

* A private property is read, saved and deleted through \`api/v2/user-profile/privateCustomData/{path}\` **only** — never
  through the public routes, nested paths included. A public property keeps using the public ones.
* A path declared in both \`customData\` and \`privateCustomData\` gives two rows, in two cards: they are two distinct
  values on the server.
* Every card says who can see its values — **Public** or **Private**, with an icon and a text (and a tooltip), so the
  information is not carried by the icon or a colour alone.
* No private value is ever logged, and none appears in a URL other than as the path of its property.
* Without \`privateCustomData\`, the form behaves as before: no Private card.

### Labels [#labels]

A standard field is labelled with \`userProfile.data.<key>\`. A free-form property is labelled with
\`userProfile.customData.<key>\` (\`userProfile.privateCustomData.<key>\` for a private one) when the application provides that translation in the \`user-profile\` scope, and with
the key itself otherwise — so nothing needs translating for the form to work. A leaf is named after its object:
the label of \`workingHours\` followed by \`› start\`.

\`\`\`json title="user-profile/fr.json"
{
  "customData": {
    "nickname": "Surnom",
    "team": "Équipe",
    "workingHours": "Horaires de travail"
  }
}
\`\`\`

### What a row tells the user [#what-a-row-tells-the-user]

Under each field, one message at a time:

| Message                            | When                                                                                                                                                                                  |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The error                          | The save failed (an expired session, a rejected value, …).                                                                                                                            |
| **Saved**                          | For a few seconds after a save. The field also takes galactik's \`success\` look.                                                                                                       |
| **Default value**                  | The profile holds no value; what is shown is the administrator's default.                                                                                                             |
| *Enter to save · Escape to cancel* | While a text row is edited (it is the field's description for assistive technology). For an array: *Edit the JSON array · Ctrl+Enter to save · Escape to cancel* (Enter adds a line). |

### Deleting a value [#deleting-a-value]

The delete button removes the stored value, and the row falls back to the administrator's default (or to an empty
field when there is none). It is **disabled while the profile holds no value** for the property: there is nothing
to delete, and the server answers \`404 Property path '…' not found\` for a path the profile does not hold. If that
404 happens anyway — a stale state, a deletion made elsewhere — it is taken as "already absent": the row is shown
as deleted and no error is displayed. Any other failure, such as a \`401\` on an expired session, is shown.

### Keyboard [#keyboard]

\`Enter\` saves the row being edited, and \`Escape\` cancels it. The form usually lives in a dialog, which closes on
\`Escape\`: while a row is being edited the key belongs to the field, so cancelling the edit does **not** close the
dialog. On a row that is not being edited, \`Escape\` closes the dialog as it would anywhere else.

### Where the focus lands [#where-the-focus-lands]

A dialog announces itself, then lets \`Tab\` walk in: with nothing more, a keyboard user opening the account panel
would press \`Tab\` through the close button and the panel navigation before reaching the profile they came to
edit. So when the dialog **opens** on the account panel, the focus goes straight to its first control — the photo,
else the password button, else the first field. It waits for the profile to load, and never takes the focus back
from a user who has already moved on.

It happens once. As soon as the user picks a panel in the dialog's navigation, the account panel stops claiming
the focus: after that it belongs to the navigation button they just pressed.

## Options [#options]

<TypeTable
  type="{
  focusOnOpen: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;SettingsAccountPanelComponent. Puts the focus on the first control of the profile once it is rendered. The settings dialog turns it on only for the panel it opens on, until the user navigates.&#x22; },
  changingPassword: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;Whether the inline ChangePassword form replaces the profile fields.&#x22; },
  allowChangePassword: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;Whether the deployment offers a password change: the feature flag, a credentials auth mode, and an editable partition, all three.&#x22; },
}"
/>

\`UserProfileFormComponent\` takes no input and has no output — everything else is protected, internal wiring.

<TypeTable
  type="{
  &#x22;getUserProfile(userId)&#x22;: {
    type: &#x22;(userId: Signal<string | undefined>): ResourceRef<UserProfile | undefined>&#x22;,
    description: &#x22;UserProfileService. A signal of undefined issues no request. The resource is shared by every caller and created with the service's own injector, so it outlives the dialog that first asked for it.&#x22;,
  },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="Ctrl+Enter on an array does nothing">
    The text must be the JSON of an **array**: an object, a string or a number is refused, with &#x2A;This is not a valid JSON
    array.* under the field, and no request is sent. Check the quotes and the trailing commas.
  </Accordion>

  <Accordion title="Saving a nested property answers 404">
    The server creates no node on the way. The form already writes at the first missing node, so a \`404\` on a nested path
    points at something else: an expired session, a backend that is older than the hierarchical \`customData\`
    (11.14.0), or \`@sinequa/atomic\` older than 2.15.0 for a private path.
  </Accordion>

  <Accordion title="A configured customData property does not show up">
    Check, in order: that \`features.userProfile.enabled\` is \`true\`; that the key does not have the name of a standard field
    that is shown (\`data\`) — those win and the custom one is ignored; that the entry is a string or a plain object (anything else
    is skipped, with a warning in the console); and that an object default is not empty — \`{}\` has no leaf, so it has
    no row.
  </Accordion>

  <Accordion title="The profile form is empty the second time the dialog is opened">
    Fixed in the version that creates the shared profile resource with the service's injector. Before it, the
    resource was created in the form — inside the dialog — and destroyed with it, while the service kept handing out
    that dead resource. If you call \`getUserProfile()\` yourself, create nothing around it: it already survives the
    component that asked for it.
  </Accordion>

  <Accordion title="Deleting a profile field crashes with NG01902">
    Store \`""\` for a deleted property, never \`undefined\` — Signal Forms excludes \`undefined\` properties from the
    field tree entirely, which orphans the control still bound to that key. The built-in delete action already
    does this; only relevant if you build a custom mutator against the same field tree.
  </Accordion>

  <Accordion title="The profile form is nested inside another form, and the browser complains">
    \`UserProfileFormComponent\` renders its own \`<form>\`, and so does the \`ChangePassword\` view it hosts inline.
    Never wrap it in a \`<form>\` of your own — nested \`<form>\` elements are invalid HTML, and the outer one's submit
    behavior becomes unpredictable.
  </Accordion>

  <Accordion title="The password-change entry point is missing even though allowChangePassword is on">
    \`allowChangePassword\` alone is not sufficient — the computed also requires a \`credentials\` auth mode and an
    editable partition. Check all three before assuming the flag is inert (unlike the four flags that genuinely
    are — see [Feature flags](/atomic-angular/reference/feature-flags)).
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Feature flags" href="/atomic-angular/reference/feature-flags">
    Where general.features.userProfile and allowChangePassword are configured.
  </Card>

  <Card title="Change Password" href="/atomic-angular/auth/change-password">
    The form the Account panel hosts inline when the deployment allows it.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`UserProfileFormComponent` renders and edits the current user's profile; the `Settings` callable dialog\nhosts it in its Account panel. The form edits one property at a time — each text row is read-only until it is clicked (or\nreached with the keyboard), and saving sends a `PATCH` for that single property only, never the whole profile."},{heading:void 0,content:`**What the form shows is not decided by the code but by the administrator**, in the application's custom JSON
(\`general.features.userProfile\`). Users change *values*; they never change the *structure*. This page covers both
sides: how the form works, and how to write that configuration — including what is read-only.`},{heading:`minimal-example`,content:"`UserProfileFormComponent` can also be embedded directly (`<user-profile-form />`, no inputs — it resolves the\nprofile itself from `PrincipalStore` and `UserProfileService`) when a host wants it inline rather than in a\ndialog."},{heading:`how-it-works`,content:"The form model is a `linkedSignal`: a successful save, a deletion or a profile reload re-seeds every field from\nserver state, which is what discards a cancelled draft with no manual DOM restore."},{heading:`how-it-works`,content:`The layout is one card per bucket — **Information** for the configured standard fields, **Preferences** for the
free-form ones (the card is left out when there are none) — in one or two columns depending on the width of the
dialog. Each field is a plain text input with its actions inside the box, always visible: edit and delete at rest,
save and cancel while editing.`},{heading:`configuring-the-profile-the-administrators-custom-json`,content:"The configuration lives in the `general` custom JSON, under `features.userProfile`:"},{heading:`configuring-the-profile-the-administrators-custom-json`,content:`<TypeTable
  type="{
  enabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Gates the profile in the Account panel.&#x22; },
  data: { type: &#x22;string[]&#x22;, description: &#x22;Which standard fields the Information card shows — the eight values listed below. Empty or missing: all of them.&#x22; },
  customData: { type: &#x22;(string | Record<string, unknown>)[]&#x22;, description: &#x22;The free-form properties of the Preferences card. Each entry is a property name, a \`/\`-separated path or an object giving defaults — see below.&#x22; },
  privateCustomData: { type: &#x22;(string | Record<string, unknown>)[]&#x22;, description: &#x22;The free-form properties only their owner can see, in the Private card. Same entries as \`customData\` — see below.&#x22; },
}"
/>`},{heading:`standard-fields-data`,content:"`data` picks, among eight standard fields, the ones the form shows. These are the only values it accepts:"},{heading:`standard-fields-data`,content:`Value`},{heading:`standard-fields-data`,content:`Shown as`},{heading:`standard-fields-data`,content:`Type in the profile`},{heading:`standard-fields-data`,content:`Note`},{heading:`standard-fields-data`,content:"`fullName`"},{heading:`standard-fields-data`,content:`Full name`},{heading:`standard-fields-data`,content:"`string`"},{heading:`standard-fields-data`,content:"`mail`"},{heading:`standard-fields-data`,content:`Mail`},{heading:`standard-fields-data`,content:"`string`"},{heading:`standard-fields-data`,content:"`jobTitle`"},{heading:`standard-fields-data`,content:`Job title`},{heading:`standard-fields-data`,content:"`string`"},{heading:`standard-fields-data`,content:`For example Product Owner.`},{heading:`standard-fields-data`,content:"`group`"},{heading:`standard-fields-data`,content:`Group`},{heading:`standard-fields-data`,content:"`string`"},{heading:`standard-fields-data`,content:`The company group, for example R\\&D.`},{heading:`standard-fields-data`,content:"`organisation`"},{heading:`standard-fields-data`,content:`Organisation`},{heading:`standard-fields-data`,content:"`string`"},{heading:`standard-fields-data`,content:`For example Sinequa.`},{heading:`standard-fields-data`,content:"`location`"},{heading:`standard-fields-data`,content:`Location`},{heading:`standard-fields-data`,content:"`string`"},{heading:`standard-fields-data`,content:"`skills`"},{heading:`standard-fields-data`,content:`Skills`},{heading:`standard-fields-data`,content:"`string`"},{heading:`standard-fields-data`,content:`A free text, edited like any other field.`},{heading:`standard-fields-data`,content:"`profilePhoto`"},{heading:`standard-fields-data`,content:`— (the avatar)`},{heading:`standard-fields-data`,content:"`string`"},{heading:`standard-fields-data`,content:`Not a row: it turns on the avatar button, which opens the photo picker. The image is stored as a data URL.`},{heading:`standard-fields-data`,content:"The profile's `id` is not in the list: it identifies the user, it is never shown or edited."},{heading:`standard-fields-data`,content:"**Empty or missing `data`**: all eight are shown."},{heading:`standard-fields-data`,content:'**Spelling**: values are matched exactly, case included — `"FullName"` matches nothing.'},{heading:`standard-fields-data`,content:`**Unknown values are ignored**, without a warning. A list made only of unknown values therefore shows no
standard field at all (it does not fall back to "all of them").`},{heading:`standard-fields-data`,content:`**Order**: rows follow the order of the table above, whatever the order of your list.`},{heading:`standard-fields-data`,content:"Labels come from `userProfile.data.<value>` in the `user-profile` translation scope."},{heading:`free-form-properties-customdata`,content:`An entry is one of two shapes, and the two can be mixed in the same list:`},{heading:`free-form-properties-customdata`,content:`Entry`},{heading:`free-form-properties-customdata`,content:`Meaning`},{heading:`free-form-properties-customdata`,content:'`"nickname"`'},{heading:`free-form-properties-customdata`,content:`A property with no default.`},{heading:`free-form-properties-customdata`,content:'`{ "team": "Design" }`'},{heading:`free-form-properties-customdata`,content:`A property with a **default value**. An object with several keys declares one property per key.`},{heading:`free-form-properties-customdata`,content:`The **default** is what the form shows while the profile holds no value for the property. It is shown, never
stored on its own: it is only written to the server if the user saves it. A property named like one of the standard
fields that are shown (\`data\`, compared without regard to case) is ignored, and when a key is declared twice the first
declaration wins. An entry that is neither a string
nor an object is skipped with a console warning — the JSON is read at run time, so a typo cannot break the form.`},{heading:`what-each-kind-of-value-becomes`,content:`The default decides the kind (or, with no default, what the profile already stores for that property):`},{heading:`what-each-kind-of-value-becomes`,content:`Value`},{heading:`what-each-kind-of-value-becomes`,content:`Rendering`},{heading:`what-each-kind-of-value-becomes`,content:`Users can…`},{heading:`what-each-kind-of-value-becomes`,content:`string, number`},{heading:`what-each-kind-of-value-becomes`,content:`A text input, edited in place: a click or the focus starts the edit, **Enter** saves, **Escape** or the cancel button discards the draft, and so does leaving the row.`},{heading:`what-each-kind-of-value-becomes`,content:`Edit and delete it. The value is saved as typed.`},{heading:`what-each-kind-of-value-becomes`,content:`boolean`},{heading:`what-each-kind-of-value-becomes`,content:'A **switch**, saved as soon as it is flipped, written as a real boolean (never the string `"true"`).'},{heading:`what-each-kind-of-value-becomes`,content:`Flip it, or delete it to get the default back.`},{heading:`what-each-kind-of-value-becomes`,content:`array`},{heading:`what-each-kind-of-value-becomes`,content:"**Read-only tags** (a galactik `TagInput`): a click on them, or the focus reaching them, opens the array as **indented JSON** in a text area, saved with **Ctrl+Enter** (**Cmd+Enter** on a Mac), since Enter adds a line, and cancelled with the cancel button or **Escape**. On a touch screen without a keyboard, which has no Ctrl+Enter, a save button is shown instead."},{heading:`what-each-kind-of-value-becomes`,content:`Edit it as JSON — its items can be values, objects or arrays, mixed — or delete it. The text is validated before the save is offered; the whole array is written in one request.`},{heading:`what-each-kind-of-value-becomes`,content:`object`},{heading:`what-each-kind-of-value-becomes`,content:'**One row per leaf**, named after its path: `{ "workingHours": { "start": "9:00" } }` gives `workingHours › start`. Objects nest: `hours › extra › lunch`.'},{heading:`what-each-kind-of-value-becomes`,content:`Edit and delete each leaf. It is written at its path, the other leaves untouched.`},{heading:`what-each-kind-of-value-becomes`,content:"`/`-separated string"},{heading:`what-each-kind-of-value-becomes`,content:'A nested property, like a leaf: `"agent/favorites"` is `favorites` under `agent`, at any depth.'},{heading:`what-each-kind-of-value-becomes`,content:`Edit and delete it, like a leaf.`},{heading:`tabs`,content:"A profile with custom data would be one long form, so the form is split in **tabs**, one per block: *Information* (the\n`data` fields), *Preferences* (`customData`) and *Private* (`privateCustomData`). A tab only exists when it has rows, and a\nprofile with a single block shows no tab at all. Each tab holds a card that says who can see its values (**Public** or\n**Private**). Switching tab discards an edit in progress, and the content of a tab is rendered the first time it is\nopened."},{heading:`users-edit-values-not-structures`,content:`The shape of an object or an array — which keys exist, how many items — belongs to the administrator's custom JSON.
So users edit the *leaves* — each one is written at its path with a path-based \`PATCH\` — and an array as a whole, as
JSON, since its items can be anything. For an object, what the profile stores for a leaf wins over the default, and an
object the profile already holds is shown leaf by leaf even when the configuration gives it no default.`},{heading:`users-edit-values-not-structures`,content:'The server does not create the nodes on the way: a `PATCH` on `obj/deep/leaf` answers `404` while `obj` or `obj/deep`\nis not in the profile. The form therefore writes at the first missing node and carries the rest of the path as\nnested objects — with an empty profile, `obj/deep/leaf` is written as `obj` = `{ "deep": { "leaf": … } }`.'},{heading:`users-edit-values-not-structures`,content:`**Not supported yet:**`},{heading:`users-edit-values-not-structures`,content:`editing the items of an array one by one (an array is edited as JSON, as a whole);`},{heading:`users-edit-values-not-structures`,content:`adding or removing a key of an object;`},{heading:`users-edit-values-not-structures`,content:'a default that is `null` (it means "no default").'},{heading:`private-values-privatecustomdata`,content:"`privateCustomData` takes the same entries as `customData` (names, defaults, objects, `/`-separated paths, booleans,\narrays), and the form renders them the same way, in a card of their own, **Private**, after the others. What\nchanges is who can see them: only their owner. They are returned only for the signed-in user's own profile, and never\nby the `GET api/v2/user-profile/{id}` of another user."},{heading:`private-values-privatecustomdata`,content:"A private property is read, saved and deleted through `api/v2/user-profile/privateCustomData/{path}` **only** — never\nthrough the public routes, nested paths included. A public property keeps using the public ones."},{heading:`private-values-privatecustomdata`,content:"A path declared in both `customData` and `privateCustomData` gives two rows, in two cards: they are two distinct\nvalues on the server."},{heading:`private-values-privatecustomdata`,content:`Every card says who can see its values — **Public** or **Private**, with an icon and a text (and a tooltip), so the
information is not carried by the icon or a colour alone.`},{heading:`private-values-privatecustomdata`,content:`No private value is ever logged, and none appears in a URL other than as the path of its property.`},{heading:`private-values-privatecustomdata`,content:"Without `privateCustomData`, the form behaves as before: no Private card."},{heading:`labels`,content:"A standard field is labelled with `userProfile.data.<key>`. A free-form property is labelled with\n`userProfile.customData.<key>` (`userProfile.privateCustomData.<key>` for a private one) when the application provides that translation in the `user-profile` scope, and with\nthe key itself otherwise — so nothing needs translating for the form to work. A leaf is named after its object:\nthe label of `workingHours` followed by `› start`."},{heading:`what-a-row-tells-the-user`,content:`Under each field, one message at a time:`},{heading:`what-a-row-tells-the-user`,content:`Message`},{heading:`what-a-row-tells-the-user`,content:`When`},{heading:`what-a-row-tells-the-user`,content:`The error`},{heading:`what-a-row-tells-the-user`,content:`The save failed (an expired session, a rejected value, …).`},{heading:`what-a-row-tells-the-user`,content:`**Saved**`},{heading:`what-a-row-tells-the-user`,content:"For a few seconds after a save. The field also takes galactik's `success` look."},{heading:`what-a-row-tells-the-user`,content:`**Default value**`},{heading:`what-a-row-tells-the-user`,content:`The profile holds no value; what is shown is the administrator's default.`},{heading:`what-a-row-tells-the-user`,content:`*Enter to save · Escape to cancel*`},{heading:`what-a-row-tells-the-user`,content:`While a text row is edited (it is the field's description for assistive technology). For an array: *Edit the JSON array · Ctrl+Enter to save · Escape to cancel* (Enter adds a line).`},{heading:`deleting-a-value`,content:`The delete button removes the stored value, and the row falls back to the administrator's default (or to an empty
field when there is none). It is **disabled while the profile holds no value** for the property: there is nothing
to delete, and the server answers \`404 Property path '…' not found\` for a path the profile does not hold. If that
404 happens anyway — a stale state, a deletion made elsewhere — it is taken as "already absent": the row is shown
as deleted and no error is displayed. Any other failure, such as a \`401\` on an expired session, is shown.`},{heading:`keyboard`,content:"`Enter` saves the row being edited, and `Escape` cancels it. The form usually lives in a dialog, which closes on\n`Escape`: while a row is being edited the key belongs to the field, so cancelling the edit does **not** close the\ndialog. On a row that is not being edited, `Escape` closes the dialog as it would anywhere else."},{heading:`where-the-focus-lands`,content:`A dialog announces itself, then lets \`Tab\` walk in: with nothing more, a keyboard user opening the account panel
would press \`Tab\` through the close button and the panel navigation before reaching the profile they came to
edit. So when the dialog **opens** on the account panel, the focus goes straight to its first control — the photo,
else the password button, else the first field. It waits for the profile to load, and never takes the focus back
from a user who has already moved on.`},{heading:`where-the-focus-lands`,content:`It happens once. As soon as the user picks a panel in the dialog's navigation, the account panel stops claiming
the focus: after that it belongs to the navigation button they just pressed.`},{heading:`options`,content:`<TypeTable
  type="{
  focusOnOpen: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;SettingsAccountPanelComponent. Puts the focus on the first control of the profile once it is rendered. The settings dialog turns it on only for the panel it opens on, until the user navigates.&#x22; },
  changingPassword: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;Whether the inline ChangePassword form replaces the profile fields.&#x22; },
  allowChangePassword: { type: &#x22;Signal<boolean>&#x22;, description: &#x22;Whether the deployment offers a password change: the feature flag, a credentials auth mode, and an editable partition, all three.&#x22; },
}"
/>`},{heading:`options`,content:"`UserProfileFormComponent` takes no input and has no output — everything else is protected, internal wiring."},{heading:`options`,content:`<TypeTable
  type="{
  &#x22;getUserProfile(userId)&#x22;: {
    type: &#x22;(userId: Signal<string | undefined>): ResourceRef<UserProfile | undefined>&#x22;,
    description: &#x22;UserProfileService. A signal of undefined issues no request. The resource is shared by every caller and created with the service's own injector, so it outlives the dialog that first asked for it.&#x22;,
  },
}"
/>`},{heading:`pitfalls`,content:`The text must be the JSON of an **array**: an object, a string or a number is refused, with &#x2A;This is not a valid JSON
array.* under the field, and no request is sent. Check the quotes and the trailing commas.`},{heading:`pitfalls`,content:"The server creates no node on the way. The form already writes at the first missing node, so a `404` on a nested path\npoints at something else: an expired session, a backend that is older than the hierarchical `customData`\n(11.14.0), or `@sinequa/atomic` older than 2.15.0 for a private path."},{heading:`pitfalls`,content:"Check, in order: that `features.userProfile.enabled` is `true`; that the key does not have the name of a standard field\nthat is shown (`data`) — those win and the custom one is ignored; that the entry is a string or a plain object (anything else\nis skipped, with a warning in the console); and that an object default is not empty — `{}` has no leaf, so it has\nno row."},{heading:`pitfalls`,content:`Fixed in the version that creates the shared profile resource with the service's injector. Before it, the
resource was created in the form — inside the dialog — and destroyed with it, while the service kept handing out
that dead resource. If you call \`getUserProfile()\` yourself, create nothing around it: it already survives the
component that asked for it.`},{heading:`pitfalls`,content:'Store `""` for a deleted property, never `undefined` — Signal Forms excludes `undefined` properties from the\nfield tree entirely, which orphans the control still bound to that key. The built-in delete action already\ndoes this; only relevant if you build a custom mutator against the same field tree.'},{heading:`pitfalls`,content:"`UserProfileFormComponent` renders its own `<form>`, and so does the `ChangePassword` view it hosts inline.\nNever wrap it in a `<form>` of your own — nested `<form>` elements are invalid HTML, and the outer one's submit\nbehavior becomes unpredictable."},{heading:`pitfalls`,content:"`allowChangePassword` alone is not sufficient — the computed also requires a `credentials` auth mode and an\neditable partition. Check all three before assuming the flag is inert (unlike the four flags that genuinely\nare — see Feature flags)."},{heading:`whats-next`,content:`Where general.features.userProfile and allowChangePassword are configured.`},{heading:`whats-next`,content:`The form the Account panel hosts inline when the deployment allows it.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`configuring-the-profile-the-administrators-custom-json`,content:`Configuring the profile: the administrator's custom JSON`},{id:`standard-fields-data`,content:"Standard fields: `data`"},{id:`free-form-properties-customdata`,content:"Free-form properties: `customData`"},{id:`what-each-kind-of-value-becomes`,content:`What each kind of value becomes`},{id:`tabs`,content:`Tabs`},{id:`users-edit-values-not-structures`,content:`Users edit values, not structures`},{id:`private-values-privatecustomdata`,content:"Private values: `privateCustomData`"},{id:`labels`,content:`Labels`},{id:`what-a-row-tells-the-user`,content:`What a row tells the user`},{id:`deleting-a-value`,content:`Deleting a value`},{id:`keyboard`,content:`Keyboard`},{id:`where-the-focus-lands`,content:`Where the focus lands`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#configuring-the-profile-the-administrators-custom-json`,title:(0,n.jsx)(n.Fragment,{children:`Configuring the profile: the administrator's custom JSON`})},{depth:3,url:`#standard-fields-data`,title:(0,n.jsxs)(n.Fragment,{children:[`Standard fields: `,(0,n.jsx)(`code`,{children:`data`})]})},{depth:3,url:`#free-form-properties-customdata`,title:(0,n.jsxs)(n.Fragment,{children:[`Free-form properties: `,(0,n.jsx)(`code`,{children:`customData`})]})},{depth:3,url:`#what-each-kind-of-value-becomes`,title:(0,n.jsx)(n.Fragment,{children:`What each kind of value becomes`})},{depth:3,url:`#tabs`,title:(0,n.jsx)(n.Fragment,{children:`Tabs`})},{depth:3,url:`#users-edit-values-not-structures`,title:(0,n.jsx)(n.Fragment,{children:`Users edit values, not structures`})},{depth:3,url:`#private-values-privatecustomdata`,title:(0,n.jsxs)(n.Fragment,{children:[`Private values: `,(0,n.jsx)(`code`,{children:`privateCustomData`})]})},{depth:3,url:`#labels`,title:(0,n.jsx)(n.Fragment,{children:`Labels`})},{depth:3,url:`#what-a-row-tells-the-user`,title:(0,n.jsx)(n.Fragment,{children:`What a row tells the user`})},{depth:3,url:`#deleting-a-value`,title:(0,n.jsx)(n.Fragment,{children:`Deleting a value`})},{depth:3,url:`#keyboard`,title:(0,n.jsx)(n.Fragment,{children:`Keyboard`})},{depth:3,url:`#where-the-focus-lands`,title:(0,n.jsx)(n.Fragment,{children:`Where the focus lands`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,Mermaid:u,TypeTable:d}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`Mermaid`,!0),d||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`UserProfileFormComponent`}),` renders and edits the current user's profile; the `,(0,n.jsx)(t.code,{children:`Settings`}),` callable dialog
hosts it in its Account panel. The form edits one property at a time — each text row is read-only until it is clicked (or
reached with the keyboard), and saving sends a `,(0,n.jsx)(t.code,{children:`PATCH`}),` for that single property only, never the whole profile.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`What the form shows is not decided by the code but by the administrator`}),`, in the application's custom JSON
(`,(0,n.jsx)(t.code,{children:`general.features.userProfile`}),`). Users change `,(0,n.jsx)(t.em,{children:`values`}),`; they never change the `,(0,n.jsx)(t.em,{children:`structure`}),`. This page covers both
sides: how the form works, and how to write that configuration — including what is read-only.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`user-profile-basic`,title:`Open the settings on the account panel`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, inject, Injector } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Settings } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<button type="button" (click)="openProfile()">Account</button>`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  private`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` injector`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` inject`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(Injector);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` async`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` openProfile`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`    await`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` Settings.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`call`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ panel: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"account"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }, { injector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.injector });`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`UserProfileFormComponent`}),` can also be embedded directly (`,(0,n.jsx)(t.code,{children:`<user-profile-form />`}),`, no inputs — it resolves the
profile itself from `,(0,n.jsx)(t.code,{children:`PrincipalStore`}),` and `,(0,n.jsx)(t.code,{children:`UserProfileService`}),`) when a host wants it inline rather than in a
dialog.`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsx)(u,{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 551.3640833333333 617.1" width="551.3640833333333" height="617.1" style="--bg:var(--color-fd-card);--fg:var(--color-fd-foreground);--line:var(--color-fd-muted-foreground);--accent:var(--color-fd-primary);--muted:var(--color-fd-muted-foreground);--surface:var(--color-fd-secondary);--border:color-mix(in oklab, var(--color-fd-muted-foreground) 70%, var(--color-fd-border))">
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
<polyline class="edge" data-from="PrincipalStore" data-to="Resource" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="userId" points="387.1565833333333,44.900000000000006 387.1565833333333,161.2" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Resource" data-to="User" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="335.0874166666666,198.10000000000002 335.0874166666666,234.10000000000002 340.8615,234.10000000000002 340.8615,246.10000000000002" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="User" data-to="Model" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="340.8615,283 340.8615,307 225.8271666666666,307 225.8271666666666,331" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Model" data-to="Tree" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="225.8271666666666,367.9 225.8271666666666,415.9" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Tree" data-to="Patch" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="save (submission.action)" points="225.8271666666666,452.79999999999995 225.8271666666666,557.1 261.1859999999999,557.1 261.1859999999999,569.1" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Patch" data-to="Resource" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="327.5333333333333,569.1 327.5333333333333,557.1 433.4516666666666,557.1 433.4516666666666,557.1 439.22574999999995,557.1 439.22574999999995,198.10000000000002" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="AppStore" data-to="Keys" data-style="solid" data-arrow-start="false" data-arrow-end="true" data-label="general().features.userProfile" points="122.34099999999998,129.8 122.34099999999998,246.10000000000002" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<polyline class="edge" data-from="Keys" data-to="Model" data-style="solid" data-arrow-start="false" data-arrow-end="true" points="122.34099999999998,283 122.34099999999998,307 225.8271666666666,307 225.8271666666666,331" fill="none" stroke="var(--_line)" stroke-width="1" marker-end="url(#arrowhead)" />
<g class="edge-label" data-from="PrincipalStore" data-to="Resource" data-label="userId">
  <rect x="362.6565833333333" y="87.9" width="48.538000000000004" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="386.9255833333333" y="103.05000000000001" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">userId</text>
</g>
<g class="edge-label" data-from="Tree" data-to="Patch" data-label="save (submission.action)">
  <rect x="158.8271666666666" y="495.8" width="133.48000000000002" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="225.56716666666662" y="510.95" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">save (submission.action)</text>
</g>
<g class="edge-label" data-from="AppStore" data-to="Keys" data-label="general().features.userProfile">
  <rect x="43.34099999999998" y="172.8" width="157.834" height="30.3" rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1" />
  <text x="122.25799999999998" y="187.95000000000002" text-anchor="middle" font-size="11" font-weight="400" fill="var(--_text-sec)" dy="3.8499999999999996">general().features.userProfile</text>
</g>
<g class="node" data-id="PrincipalStore" data-label="PrincipalStore" data-shape="rectangle">
  <rect x="323.20358333333326" y="8" width="127.906" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="387.1565833333333" y="26.450000000000003" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">PrincipalStore</text>
</g>
<g class="node" data-id="Resource" data-label="UserProfileService.getUserProfile (resource)" data-shape="rectangle">
  <rect x="230.9490833333333" y="161.2" width="312.4149999999999" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="387.1565833333333" y="179.64999999999998" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">UserProfileService.getUserProfile (resource)</text>
</g>
<g class="node" data-id="User" data-label="user() linkedSignal" data-shape="rectangle">
  <rect x="264.68199999999996" y="246.10000000000002" width="152.359" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="340.8615" y="264.55" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">user() linkedSignal</text>
</g>
<g class="node" data-id="Model" data-label="profileModel() linkedSignal" data-shape="rectangle">
  <rect x="127.04716666666664" y="331" width="197.55999999999995" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="225.8271666666666" y="349.45" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">profileModel() linkedSignal</text>
</g>
<g class="node" data-id="Tree" data-label="Signal Forms field tree" data-shape="rectangle">
  <rect x="140.0146666666666" y="415.9" width="171.625" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="225.8271666666666" y="434.34999999999997" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">Signal Forms field tree</text>
</g>
<g class="node" data-id="Patch" data-label="client.api.userProfile.patch" data-shape="rectangle">
  <rect x="194.83866666666663" y="569.1" width="199.042" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="294.3596666666666" y="587.5500000000001" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">client.api.userProfile.patch</text>
</g>
<g class="node" data-id="AppStore" data-label="AppStore" data-shape="rectangle">
  <rect x="73.20799999999997" y="92.89999999999999" width="98.266" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="122.34099999999998" y="111.35" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">AppStore</text>
</g>
<g class="node" data-id="Keys" data-label="configured keys() / customData()" data-shape="rectangle">
  <rect x="8" y="246.10000000000002" width="228.68199999999996" height="36.900000000000006" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="0.75" />
  <text x="122.34099999999998" y="264.55" text-anchor="middle" font-size="13" font-weight="500" fill="var(--_text)" dy="4.55">configured keys() / customData()</text>
</g>
</svg>`,chart:`flowchart TD
    PrincipalStore -- "userId" --> Resource["UserProfileService.getUserProfile (resource)"]
    Resource --> User["user() linkedSignal"]
    User --> Model["profileModel() linkedSignal"]
    Model --> Tree["Signal Forms field tree"]
    Tree -- "save (submission.action)" --> Patch["client.api.userProfile.patch"]
    Patch --> Resource
    AppStore -- "general().features.userProfile" --> Keys["configured keys() / customData()"]
    Keys --> Model`}),`
`,(0,n.jsxs)(t.p,{children:[`The form model is a `,(0,n.jsx)(t.code,{children:`linkedSignal`}),`: a successful save, a deletion or a profile reload re-seeds every field from
server state, which is what discards a cancelled draft with no manual DOM restore.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The layout is one card per bucket — `,(0,n.jsx)(t.strong,{children:`Information`}),` for the configured standard fields, `,(0,n.jsx)(t.strong,{children:`Preferences`}),` for the
free-form ones (the card is left out when there are none) — in one or two columns depending on the width of the
dialog. Each field is a plain text input with its actions inside the box, always visible: edit and delete at rest,
save and cancel while editing.`]}),`
`,(0,n.jsx)(t.h2,{id:`configuring-the-profile-the-administrators-custom-json`,children:`Configuring the profile: the administrator's custom JSON`}),`
`,(0,n.jsxs)(t.p,{children:[`The configuration lives in the `,(0,n.jsx)(t.code,{children:`general`}),` custom JSON, under `,(0,n.jsx)(t.code,{children:`features.userProfile`}),`:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`Custom JSON — general`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`  "features"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    "userProfile"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`      "enabled"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`      "data"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"fullName"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"mail"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"jobTitle"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"location"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"profilePhoto"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`],`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`      "customData"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: [`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        "nickname"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"team"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Design"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"newsletter"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`true`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"favoriteTags"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"design"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"a11y"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`] },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"workingHours"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"start"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"9:00"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"end"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"17:00"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` } },`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        "agent/favorites"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      ],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`      "privateCustomData"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"internalNote"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"pin"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"0000"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"agent/favorites"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})}),`
`,(0,n.jsx)(d,{type:{enabled:{type:`boolean`,default:`false`,description:`Gates the profile in the Account panel.`},data:{type:`string[]`,description:`Which standard fields the Information card shows — the eight values listed below. Empty or missing: all of them.`},customData:{type:`(string | Record<string, unknown>)[]`,description:"The free-form properties of the Preferences card. Each entry is a property name, a `/`-separated path or an object giving defaults — see below."},privateCustomData:{type:`(string | Record<string, unknown>)[]`,description:"The free-form properties only their owner can see, in the Private card. Same entries as `customData` — see below."}}}),`
`,(0,n.jsxs)(t.h3,{id:`standard-fields-data`,children:[`Standard fields: `,(0,n.jsx)(t.code,{children:`data`})]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`data`}),` picks, among eight standard fields, the ones the form shows. These are the only values it accepts:`]}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Value`}),(0,n.jsx)(t.th,{children:`Shown as`}),(0,n.jsx)(t.th,{children:`Type in the profile`}),(0,n.jsx)(t.th,{children:`Note`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`fullName`})}),(0,n.jsx)(t.td,{children:`Full name`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`string`})}),(0,n.jsx)(t.td,{})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`mail`})}),(0,n.jsx)(t.td,{children:`Mail`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`string`})}),(0,n.jsx)(t.td,{})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`jobTitle`})}),(0,n.jsx)(t.td,{children:`Job title`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`string`})}),(0,n.jsx)(t.td,{children:`For example Product Owner.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`group`})}),(0,n.jsx)(t.td,{children:`Group`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`string`})}),(0,n.jsx)(t.td,{children:`The company group, for example R&D.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`organisation`})}),(0,n.jsx)(t.td,{children:`Organisation`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`string`})}),(0,n.jsx)(t.td,{children:`For example Sinequa.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`location`})}),(0,n.jsx)(t.td,{children:`Location`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`string`})}),(0,n.jsx)(t.td,{})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`skills`})}),(0,n.jsx)(t.td,{children:`Skills`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`string`})}),(0,n.jsx)(t.td,{children:`A free text, edited like any other field.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`profilePhoto`})}),(0,n.jsx)(t.td,{children:`— (the avatar)`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`string`})}),(0,n.jsx)(t.td,{children:`Not a row: it turns on the avatar button, which opens the photo picker. The image is stored as a data URL.`})]})]})]}),`
`,(0,n.jsxs)(t.p,{children:[`The profile's `,(0,n.jsx)(t.code,{children:`id`}),` is not in the list: it identifies the user, it is never shown or edited.`]}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsxs)(t.strong,{children:[`Empty or missing `,(0,n.jsx)(t.code,{children:`data`})]}),`: all eight are shown.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Spelling`}),`: values are matched exactly, case included — `,(0,n.jsx)(t.code,{children:`"FullName"`}),` matches nothing.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Unknown values are ignored`}),`, without a warning. A list made only of unknown values therefore shows no
standard field at all (it does not fall back to "all of them").`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Order`}),`: rows follow the order of the table above, whatever the order of your list.`]}),`
`,(0,n.jsxs)(t.li,{children:[`Labels come from `,(0,n.jsx)(t.code,{children:`userProfile.data.<value>`}),` in the `,(0,n.jsx)(t.code,{children:`user-profile`}),` translation scope.`]}),`
`]}),`
`,(0,n.jsxs)(t.h3,{id:`free-form-properties-customdata`,children:[`Free-form properties: `,(0,n.jsx)(t.code,{children:`customData`})]}),`
`,(0,n.jsx)(t.p,{children:`An entry is one of two shapes, and the two can be mixed in the same list:`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Entry`}),(0,n.jsx)(t.th,{children:`Meaning`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`"nickname"`})}),(0,n.jsx)(t.td,{children:`A property with no default.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`{ "team": "Design" }`})}),(0,n.jsxs)(t.td,{children:[`A property with a `,(0,n.jsx)(t.strong,{children:`default value`}),`. An object with several keys declares one property per key.`]})]})]})]}),`
`,(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.strong,{children:`default`}),` is what the form shows while the profile holds no value for the property. It is shown, never
stored on its own: it is only written to the server if the user saves it. A property named like one of the standard
fields that are shown (`,(0,n.jsx)(t.code,{children:`data`}),`, compared without regard to case) is ignored, and when a key is declared twice the first
declaration wins. An entry that is neither a string
nor an object is skipped with a console warning — the JSON is read at run time, so a typo cannot break the form.`]}),`
`,(0,n.jsx)(t.h3,{id:`what-each-kind-of-value-becomes`,children:`What each kind of value becomes`}),`
`,(0,n.jsx)(t.p,{children:`The default decides the kind (or, with no default, what the profile already stores for that property):`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Value`}),(0,n.jsx)(t.th,{children:`Rendering`}),(0,n.jsx)(t.th,{children:`Users can…`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`string, number`}),(0,n.jsxs)(t.td,{children:[`A text input, edited in place: a click or the focus starts the edit, `,(0,n.jsx)(t.strong,{children:`Enter`}),` saves, `,(0,n.jsx)(t.strong,{children:`Escape`}),` or the cancel button discards the draft, and so does leaving the row.`]}),(0,n.jsx)(t.td,{children:`Edit and delete it. The value is saved as typed.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`boolean`}),(0,n.jsxs)(t.td,{children:[`A `,(0,n.jsx)(t.strong,{children:`switch`}),`, saved as soon as it is flipped, written as a real boolean (never the string `,(0,n.jsx)(t.code,{children:`"true"`}),`).`]}),(0,n.jsx)(t.td,{children:`Flip it, or delete it to get the default back.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`array`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.strong,{children:`Read-only tags`}),` (a galactik `,(0,n.jsx)(t.code,{children:`TagInput`}),`): a click on them, or the focus reaching them, opens the array as `,(0,n.jsx)(t.strong,{children:`indented JSON`}),` in a text area, saved with `,(0,n.jsx)(t.strong,{children:`Ctrl+Enter`}),` (`,(0,n.jsx)(t.strong,{children:`Cmd+Enter`}),` on a Mac), since Enter adds a line, and cancelled with the cancel button or `,(0,n.jsx)(t.strong,{children:`Escape`}),`. On a touch screen without a keyboard, which has no Ctrl+Enter, a save button is shown instead.`]}),(0,n.jsx)(t.td,{children:`Edit it as JSON — its items can be values, objects or arrays, mixed — or delete it. The text is validated before the save is offered; the whole array is written in one request.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`object`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.strong,{children:`One row per leaf`}),`, named after its path: `,(0,n.jsx)(t.code,{children:`{ "workingHours": { "start": "9:00" } }`}),` gives `,(0,n.jsx)(t.code,{children:`workingHours › start`}),`. Objects nest: `,(0,n.jsx)(t.code,{children:`hours › extra › lunch`}),`.`]}),(0,n.jsx)(t.td,{children:`Edit and delete each leaf. It is written at its path, the other leaves untouched.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`/`}),`-separated string`]}),(0,n.jsxs)(t.td,{children:[`A nested property, like a leaf: `,(0,n.jsx)(t.code,{children:`"agent/favorites"`}),` is `,(0,n.jsx)(t.code,{children:`favorites`}),` under `,(0,n.jsx)(t.code,{children:`agent`}),`, at any depth.`]}),(0,n.jsx)(t.td,{children:`Edit and delete it, like a leaf.`})]})]})]}),`
`,(0,n.jsx)(t.h3,{id:`tabs`,children:`Tabs`}),`
`,(0,n.jsxs)(t.p,{children:[`A profile with custom data would be one long form, so the form is split in `,(0,n.jsx)(t.strong,{children:`tabs`}),`, one per block: `,(0,n.jsx)(t.em,{children:`Information`}),` (the
`,(0,n.jsx)(t.code,{children:`data`}),` fields), `,(0,n.jsx)(t.em,{children:`Preferences`}),` (`,(0,n.jsx)(t.code,{children:`customData`}),`) and `,(0,n.jsx)(t.em,{children:`Private`}),` (`,(0,n.jsx)(t.code,{children:`privateCustomData`}),`). A tab only exists when it has rows, and a
profile with a single block shows no tab at all. Each tab holds a card that says who can see its values (`,(0,n.jsx)(t.strong,{children:`Public`}),` or
`,(0,n.jsx)(t.strong,{children:`Private`}),`). Switching tab discards an edit in progress, and the content of a tab is rendered the first time it is
opened.`]}),`
`,(0,n.jsx)(t.h3,{id:`users-edit-values-not-structures`,children:`Users edit values, not structures`}),`
`,(0,n.jsxs)(t.p,{children:[`The shape of an object or an array — which keys exist, how many items — belongs to the administrator's custom JSON.
So users edit the `,(0,n.jsx)(t.em,{children:`leaves`}),` — each one is written at its path with a path-based `,(0,n.jsx)(t.code,{children:`PATCH`}),` — and an array as a whole, as
JSON, since its items can be anything. For an object, what the profile stores for a leaf wins over the default, and an
object the profile already holds is shown leaf by leaf even when the configuration gives it no default.`]}),`
`,(0,n.jsxs)(t.p,{children:[`The server does not create the nodes on the way: a `,(0,n.jsx)(t.code,{children:`PATCH`}),` on `,(0,n.jsx)(t.code,{children:`obj/deep/leaf`}),` answers `,(0,n.jsx)(t.code,{children:`404`}),` while `,(0,n.jsx)(t.code,{children:`obj`}),` or `,(0,n.jsx)(t.code,{children:`obj/deep`}),`
is not in the profile. The form therefore writes at the first missing node and carries the rest of the path as
nested objects — with an empty profile, `,(0,n.jsx)(t.code,{children:`obj/deep/leaf`}),` is written as `,(0,n.jsx)(t.code,{children:`obj`}),` = `,(0,n.jsx)(t.code,{children:`{ "deep": { "leaf": … } }`}),`.`]}),`
`,(0,n.jsx)(t.p,{children:(0,n.jsx)(t.strong,{children:`Not supported yet:`})}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsx)(t.li,{children:`editing the items of an array one by one (an array is edited as JSON, as a whole);`}),`
`,(0,n.jsx)(t.li,{children:`adding or removing a key of an object;`}),`
`,(0,n.jsxs)(t.li,{children:[`a default that is `,(0,n.jsx)(t.code,{children:`null`}),` (it means "no default").`]}),`
`]}),`
`,(0,n.jsxs)(t.h3,{id:`private-values-privatecustomdata`,children:[`Private values: `,(0,n.jsx)(t.code,{children:`privateCustomData`})]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`privateCustomData`}),` takes the same entries as `,(0,n.jsx)(t.code,{children:`customData`}),` (names, defaults, objects, `,(0,n.jsx)(t.code,{children:`/`}),`-separated paths, booleans,
arrays), and the form renders them the same way, in a card of their own, `,(0,n.jsx)(t.strong,{children:`Private`}),`, after the others. What
changes is who can see them: only their owner. They are returned only for the signed-in user's own profile, and never
by the `,(0,n.jsx)(t.code,{children:`GET api/v2/user-profile/{id}`}),` of another user.`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`Custom JSON — general`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`  "features"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    "userProfile"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`      "privateCustomData"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: [`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"internalNote"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, { `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`"pin"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"0000"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"agent/favorites"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[`A private property is read, saved and deleted through `,(0,n.jsx)(t.code,{children:`api/v2/user-profile/privateCustomData/{path}`}),` `,(0,n.jsx)(t.strong,{children:`only`}),` — never
through the public routes, nested paths included. A public property keeps using the public ones.`]}),`
`,(0,n.jsxs)(t.li,{children:[`A path declared in both `,(0,n.jsx)(t.code,{children:`customData`}),` and `,(0,n.jsx)(t.code,{children:`privateCustomData`}),` gives two rows, in two cards: they are two distinct
values on the server.`]}),`
`,(0,n.jsxs)(t.li,{children:[`Every card says who can see its values — `,(0,n.jsx)(t.strong,{children:`Public`}),` or `,(0,n.jsx)(t.strong,{children:`Private`}),`, with an icon and a text (and a tooltip), so the
information is not carried by the icon or a colour alone.`]}),`
`,(0,n.jsx)(t.li,{children:`No private value is ever logged, and none appears in a URL other than as the path of its property.`}),`
`,(0,n.jsxs)(t.li,{children:[`Without `,(0,n.jsx)(t.code,{children:`privateCustomData`}),`, the form behaves as before: no Private card.`]}),`
`]}),`
`,(0,n.jsx)(t.h3,{id:`labels`,children:`Labels`}),`
`,(0,n.jsxs)(t.p,{children:[`A standard field is labelled with `,(0,n.jsx)(t.code,{children:`userProfile.data.<key>`}),`. A free-form property is labelled with
`,(0,n.jsx)(t.code,{children:`userProfile.customData.<key>`}),` (`,(0,n.jsx)(t.code,{children:`userProfile.privateCustomData.<key>`}),` for a private one) when the application provides that translation in the `,(0,n.jsx)(t.code,{children:`user-profile`}),` scope, and with
the key itself otherwise — so nothing needs translating for the form to work. A leaf is named after its object:
the label of `,(0,n.jsx)(t.code,{children:`workingHours`}),` followed by `,(0,n.jsx)(t.code,{children:`› start`}),`.`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`user-profile/fr.json`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`  "customData"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    "nickname"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Surnom"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    "team"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Équipe"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    "workingHours"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Horaires de travail"`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})}),`
`,(0,n.jsx)(t.h3,{id:`what-a-row-tells-the-user`,children:`What a row tells the user`}),`
`,(0,n.jsx)(t.p,{children:`Under each field, one message at a time:`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Message`}),(0,n.jsx)(t.th,{children:`When`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`The error`}),(0,n.jsx)(t.td,{children:`The save failed (an expired session, a rejected value, …).`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.strong,{children:`Saved`})}),(0,n.jsxs)(t.td,{children:[`For a few seconds after a save. The field also takes galactik's `,(0,n.jsx)(t.code,{children:`success`}),` look.`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.strong,{children:`Default value`})}),(0,n.jsx)(t.td,{children:`The profile holds no value; what is shown is the administrator's default.`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.em,{children:`Enter to save · Escape to cancel`})}),(0,n.jsxs)(t.td,{children:[`While a text row is edited (it is the field's description for assistive technology). For an array: `,(0,n.jsx)(t.em,{children:`Edit the JSON array · Ctrl+Enter to save · Escape to cancel`}),` (Enter adds a line).`]})]})]})]}),`
`,(0,n.jsx)(t.h3,{id:`deleting-a-value`,children:`Deleting a value`}),`
`,(0,n.jsxs)(t.p,{children:[`The delete button removes the stored value, and the row falls back to the administrator's default (or to an empty
field when there is none). It is `,(0,n.jsx)(t.strong,{children:`disabled while the profile holds no value`}),` for the property: there is nothing
to delete, and the server answers `,(0,n.jsx)(t.code,{children:`404 Property path '…' not found`}),` for a path the profile does not hold. If that
404 happens anyway — a stale state, a deletion made elsewhere — it is taken as "already absent": the row is shown
as deleted and no error is displayed. Any other failure, such as a `,(0,n.jsx)(t.code,{children:`401`}),` on an expired session, is shown.`]}),`
`,(0,n.jsx)(t.h3,{id:`keyboard`,children:`Keyboard`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Enter`}),` saves the row being edited, and `,(0,n.jsx)(t.code,{children:`Escape`}),` cancels it. The form usually lives in a dialog, which closes on
`,(0,n.jsx)(t.code,{children:`Escape`}),`: while a row is being edited the key belongs to the field, so cancelling the edit does `,(0,n.jsx)(t.strong,{children:`not`}),` close the
dialog. On a row that is not being edited, `,(0,n.jsx)(t.code,{children:`Escape`}),` closes the dialog as it would anywhere else.`]}),`
`,(0,n.jsx)(t.h3,{id:`where-the-focus-lands`,children:`Where the focus lands`}),`
`,(0,n.jsxs)(t.p,{children:[`A dialog announces itself, then lets `,(0,n.jsx)(t.code,{children:`Tab`}),` walk in: with nothing more, a keyboard user opening the account panel
would press `,(0,n.jsx)(t.code,{children:`Tab`}),` through the close button and the panel navigation before reaching the profile they came to
edit. So when the dialog `,(0,n.jsx)(t.strong,{children:`opens`}),` on the account panel, the focus goes straight to its first control — the photo,
else the password button, else the first field. It waits for the profile to load, and never takes the focus back
from a user who has already moved on.`]}),`
`,(0,n.jsx)(t.p,{children:`It happens once. As soon as the user picks a panel in the dialog's navigation, the account panel stops claiming
the focus: after that it belongs to the navigation button they just pressed.`}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(d,{type:{focusOnOpen:{type:`boolean`,default:`false`,description:`SettingsAccountPanelComponent. Puts the focus on the first control of the profile once it is rendered. The settings dialog turns it on only for the panel it opens on, until the user navigates.`},changingPassword:{type:`Signal<boolean>`,description:`Whether the inline ChangePassword form replaces the profile fields.`},allowChangePassword:{type:`Signal<boolean>`,description:`Whether the deployment offers a password change: the feature flag, a credentials auth mode, and an editable partition, all three.`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`UserProfileFormComponent`}),` takes no input and has no output — everything else is protected, internal wiring.`]}),`
`,(0,n.jsx)(d,{type:{"getUserProfile(userId)":{type:`(userId: Signal<string | undefined>): ResourceRef<UserProfile | undefined>`,description:`UserProfileService. A signal of undefined issues no request. The resource is shared by every caller and created with the service's own injector, so it outlives the dialog that first asked for it.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`Ctrl+Enter on an array does nothing`,children:(0,n.jsxs)(t.p,{children:[`The text must be the JSON of an `,(0,n.jsx)(t.strong,{children:`array`}),`: an object, a string or a number is refused, with `,(0,n.jsx)(t.em,{children:`This is not a valid JSON
array.`}),` under the field, and no request is sent. Check the quotes and the trailing commas.`]})}),(0,n.jsx)(r,{title:`Saving a nested property answers 404`,children:(0,n.jsxs)(t.p,{children:[`The server creates no node on the way. The form already writes at the first missing node, so a `,(0,n.jsx)(t.code,{children:`404`}),` on a nested path
points at something else: an expired session, a backend that is older than the hierarchical `,(0,n.jsx)(t.code,{children:`customData`}),`
(11.14.0), or `,(0,n.jsx)(t.code,{children:`@sinequa/atomic`}),` older than 2.15.0 for a private path.`]})}),(0,n.jsx)(r,{title:`A configured customData property does not show up`,children:(0,n.jsxs)(t.p,{children:[`Check, in order: that `,(0,n.jsx)(t.code,{children:`features.userProfile.enabled`}),` is `,(0,n.jsx)(t.code,{children:`true`}),`; that the key does not have the name of a standard field
that is shown (`,(0,n.jsx)(t.code,{children:`data`}),`) — those win and the custom one is ignored; that the entry is a string or a plain object (anything else
is skipped, with a warning in the console); and that an object default is not empty — `,(0,n.jsx)(t.code,{children:`{}`}),` has no leaf, so it has
no row.`]})}),(0,n.jsx)(r,{title:`The profile form is empty the second time the dialog is opened`,children:(0,n.jsxs)(t.p,{children:[`Fixed in the version that creates the shared profile resource with the service's injector. Before it, the
resource was created in the form — inside the dialog — and destroyed with it, while the service kept handing out
that dead resource. If you call `,(0,n.jsx)(t.code,{children:`getUserProfile()`}),` yourself, create nothing around it: it already survives the
component that asked for it.`]})}),(0,n.jsx)(r,{title:`Deleting a profile field crashes with NG01902`,children:(0,n.jsxs)(t.p,{children:[`Store `,(0,n.jsx)(t.code,{children:`""`}),` for a deleted property, never `,(0,n.jsx)(t.code,{children:`undefined`}),` — Signal Forms excludes `,(0,n.jsx)(t.code,{children:`undefined`}),` properties from the
field tree entirely, which orphans the control still bound to that key. The built-in delete action already
does this; only relevant if you build a custom mutator against the same field tree.`]})}),(0,n.jsx)(r,{title:`The profile form is nested inside another form, and the browser complains`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`UserProfileFormComponent`}),` renders its own `,(0,n.jsx)(t.code,{children:`<form>`}),`, and so does the `,(0,n.jsx)(t.code,{children:`ChangePassword`}),` view it hosts inline.
Never wrap it in a `,(0,n.jsx)(t.code,{children:`<form>`}),` of your own — nested `,(0,n.jsx)(t.code,{children:`<form>`}),` elements are invalid HTML, and the outer one's submit
behavior becomes unpredictable.`]})}),(0,n.jsx)(r,{title:`The password-change entry point is missing even though allowChangePassword is on`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`allowChangePassword`}),` alone is not sufficient — the computed also requires a `,(0,n.jsx)(t.code,{children:`credentials`}),` auth mode and an
editable partition. Check all three before assuming the flag is inert (unlike the four flags that genuinely
are — see `,(0,n.jsx)(t.a,{href:`/atomic-angular/reference/feature-flags`,children:`Feature flags`}),`).`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`Feature flags`,href:`/atomic-angular/reference/feature-flags`,children:(0,n.jsx)(t.p,{children:`Where general.features.userProfile and allowChangePassword are configured.`})}),(0,n.jsx)(a,{title:`Change Password`,href:`/atomic-angular/auth/change-password`,children:(0,n.jsx)(t.p,{children:`The form the Account panel hosts inline when the deployment allows it.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};