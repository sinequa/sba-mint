import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Tag`,description:`A static, read-only chip for categorizing content — a document type, an applied filter shown for reference, a status label.`,icon:`Tag`},i=`

\`Tag\` categorizes content read-only — a document type, an applied filter shown for reference, a status label.
It is a bare directive with no template: it only contributes host classes to whichever tag you write it on,
projecting its content as-is.

## Minimal example [#minimal-example]

<CodeSample id="tag-basic" title="A single tag">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { TagComponent } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [TagComponent],
      template: \`<tag variant="primary" scheme="sage">Document</tag>\`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

\`variant\` (\`primary\` soft fill / \`secondary\` outline) is crossed with \`scheme\` (12 semantic palettes). Having
no template means a \`Tag\` composes with anything projected inside it — plain text, or an icon alongside a
label, sized automatically through the \`.tag-icon\` slot class:

<CodeSample id="tag-icon" title="Tag with an icon">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { TagComponent, CircleCheckIcon } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [TagComponent, CircleCheckIcon],
      template: \`
        <tag variant="primary" scheme="success" size="sm">
          <CircleCheckIcon class="tag-icon" />
          Verified
        </tag>
      \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

### Removable tags [#removable-tags]

A tag the user can take away carries a \`tag-remove\` after its label: a real \`<button>\` (Tab to reach it, Enter or Space
to activate it) named after the tag, with an \`removed\` event.

<CodeSample id="tag-removable" title="A list of removable tags">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component, signal } from "@angular/core";
    import { TagComponent, TagRemoveComponent } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [TagComponent, TagRemoveComponent],
      template: \`
        @for (tag of tags(); track tag) {
          <tag scheme="grey" size="xs">
            {{ tag }}
            <tag-remove [aria-label]="'Remove ' + tag" (removed)="remove(tag)" />
          </tag>
        }
      \`,
    })
    export class SampleComponent {
      protected readonly tags = signal(["design", "angular", "tokens"]);

      protected remove(tag: string) {
        this.tags.update(tags => tags.filter(t => t !== tag));
      }
    }
    \`\`\`
  </Lang>
</CodeSample>

\`TagInput\`, the principal picker's chips and \`Autocomplete\`'s chips all use it. It is an element with its own button, not an
attribute on yours: a component that imports \`ButtonComponent\` (which matches every \`button\` of its template) would
otherwise restyle it.

## Options [#options]

<TypeTable
  type="{
  variant: { type: '&#x22;primary&#x22; | &#x22;secondary&#x22;', default: '&#x22;primary&#x22;', description: &#x22;primary = soft/tinted fill; secondary = transparent background with a colored outline.&#x22; },
  scheme: { type: '&#x22;sage&#x22; | &#x22;almond&#x22; | &#x22;pink&#x22; | &#x22;grey&#x22; | &#x22;yellow&#x22; | &#x22;cherry&#x22; | &#x22;indigo&#x22; | &#x22;cyan&#x22; | &#x22;success&#x22; | &#x22;warning&#x22; | &#x22;info&#x22; | &#x22;error&#x22;', default: '&#x22;sage&#x22;', description: &#x22;Semantic color palette.&#x22; },
  size: { type: '&#x22;xs&#x22; | &#x22;sm&#x22; | &#x22;md&#x22;', default: '&#x22;md&#x22;', description: &#x22;Controls padding, radius, text size and the .tag-icon slot size. xsmall/small/medium are accepted aliases, kept for BEM parity — prefer the short forms.&#x22; },
}"
/>

\`<tag-remove>\`:

<TypeTable
  type="{
  &#x22;aria-label&#x22;: { type: &#x22;string&#x22;, description: &#x22;Required. What the button removes (\\&#x22;Remove design\\&#x22;): an icon alone names nothing. Nothing in the library translates, so pass it translated and bind it as [aria-label].&#x22; },
  disabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;The button stays in place and removes nothing.&#x22; },
  removed: { type: &#x22;void&#x22;, description: &#x22;Output. Fires on a click, Enter or Space. The click does not bubble, so a handler on the field around the tags is not triggered.&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A removable/dismissible tag list doesn't build on Tag alone">
    \`Tag\` has no click handler, no \`disabled\` state, and no built-in remove/close button — it is read-only by
    design. For a removable tag list backed by search/selection state, reach for \`Autocomplete\`, which renders its
    applied values as \`Tag\`s internally and exposes the removal outputs; don't try to bolt dismiss behavior onto a
    bare \`Tag\`.
  </Accordion>

  <Accordion title="Tag and Badge's variant values aren't interchangeable">
    \`Tag\` uses \`variant\` itself for solid/outline styling (\`primary\`/\`secondary\`) and has no separate \`fill\`
    input. \`Badge\` (see [Badge](/galactik/display/badge)) instead uses \`variant\` for its icon/number discriminator and a
    separate \`fill\` for solid/tonal styling. The two components' \`variant\` values name unrelated things.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Badge" href="/galactik/display/badge">
    A pastille apposed on another element — a counter or a status icon — rather than an inline chip.
  </Card>

  <Card title="List" href="/galactik/display/list">
    Render rows that might carry a Tag as a status column, alongside an icon and a label.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`\`Tag\` categorizes content read-only — a document type, an applied filter shown for reference, a status label.
It is a bare directive with no template: it only contributes host classes to whichever tag you write it on,
projecting its content as-is.`},{heading:`how-it-works`,content:"`variant` (`primary` soft fill / `secondary` outline) is crossed with `scheme` (12 semantic palettes). Having\nno template means a `Tag` composes with anything projected inside it — plain text, or an icon alongside a\nlabel, sized automatically through the `.tag-icon` slot class:"},{heading:`removable-tags`,content:"A tag the user can take away carries a `tag-remove` after its label: a real `<button>` (Tab to reach it, Enter or Space\nto activate it) named after the tag, with an `removed` event."},{heading:`removable-tags`,content:"`TagInput`, the principal picker's chips and `Autocomplete`'s chips all use it. It is an element with its own button, not an\nattribute on yours: a component that imports `ButtonComponent` (which matches every `button` of its template) would\notherwise restyle it."},{heading:`options`,content:`<TypeTable
  type="{
  variant: { type: '&#x22;primary&#x22; | &#x22;secondary&#x22;', default: '&#x22;primary&#x22;', description: &#x22;primary = soft/tinted fill; secondary = transparent background with a colored outline.&#x22; },
  scheme: { type: '&#x22;sage&#x22; | &#x22;almond&#x22; | &#x22;pink&#x22; | &#x22;grey&#x22; | &#x22;yellow&#x22; | &#x22;cherry&#x22; | &#x22;indigo&#x22; | &#x22;cyan&#x22; | &#x22;success&#x22; | &#x22;warning&#x22; | &#x22;info&#x22; | &#x22;error&#x22;', default: '&#x22;sage&#x22;', description: &#x22;Semantic color palette.&#x22; },
  size: { type: '&#x22;xs&#x22; | &#x22;sm&#x22; | &#x22;md&#x22;', default: '&#x22;md&#x22;', description: &#x22;Controls padding, radius, text size and the .tag-icon slot size. xsmall/small/medium are accepted aliases, kept for BEM parity — prefer the short forms.&#x22; },
}"
/>`},{heading:`options`,content:"`<tag-remove>`:"},{heading:`options`,content:`<TypeTable
  type="{
  &#x22;aria-label&#x22;: { type: &#x22;string&#x22;, description: &#x22;Required. What the button removes (\\&#x22;Remove design\\&#x22;): an icon alone names nothing. Nothing in the library translates, so pass it translated and bind it as [aria-label].&#x22; },
  disabled: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;The button stays in place and removes nothing.&#x22; },
  removed: { type: &#x22;void&#x22;, description: &#x22;Output. Fires on a click, Enter or Space. The click does not bubble, so a handler on the field around the tags is not triggered.&#x22; },
}"
/>`},{heading:`pitfalls`,content:"`Tag` has no click handler, no `disabled` state, and no built-in remove/close button — it is read-only by\ndesign. For a removable tag list backed by search/selection state, reach for `Autocomplete`, which renders its\napplied values as `Tag`s internally and exposes the removal outputs; don't try to bolt dismiss behavior onto a\nbare `Tag`."},{heading:`pitfalls`,content:"`Tag` uses `variant` itself for solid/outline styling (`primary`/`secondary`) and has no separate `fill`\ninput. `Badge` (see Badge) instead uses `variant` for its icon/number discriminator and a\nseparate `fill` for solid/tonal styling. The two components' `variant` values name unrelated things."},{heading:`whats-next`,content:`A pastille apposed on another element — a counter or a status icon — rather than an inline chip.`},{heading:`whats-next`,content:`Render rows that might carry a Tag as a status column, alongside an icon and a label.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`removable-tags`,content:`Removable tags`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:3,url:`#removable-tags`,title:(0,n.jsx)(n.Fragment,{children:`Removable tags`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Tag`}),` categorizes content read-only — a document type, an applied filter shown for reference, a status label.
It is a bare directive with no template: it only contributes host classes to whichever tag you write it on,
projecting its content as-is.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`tag-basic`,title:`A single tag`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { TagComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [TagComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<tag variant="primary" scheme="sage">Document</tag>`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`variant`}),` (`,(0,n.jsx)(t.code,{children:`primary`}),` soft fill / `,(0,n.jsx)(t.code,{children:`secondary`}),` outline) is crossed with `,(0,n.jsx)(t.code,{children:`scheme`}),` (12 semantic palettes). Having
no template means a `,(0,n.jsx)(t.code,{children:`Tag`}),` composes with anything projected inside it — plain text, or an icon alongside a
label, sized automatically through the `,(0,n.jsx)(t.code,{children:`.tag-icon`}),` slot class:`]}),`
`,(0,n.jsx)(s,{id:`tag-icon`,title:`Tag with an icon`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { TagComponent, CircleCheckIcon } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [TagComponent, CircleCheckIcon],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <tag variant="primary" scheme="success" size="sm">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <CircleCheckIcon class="tag-icon" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      Verified`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </tag>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h3,{id:`removable-tags`,children:`Removable tags`}),`
`,(0,n.jsxs)(t.p,{children:[`A tag the user can take away carries a `,(0,n.jsx)(t.code,{children:`tag-remove`}),` after its label: a real `,(0,n.jsx)(t.code,{children:`<button>`}),` (Tab to reach it, Enter or Space
to activate it) named after the tag, with an `,(0,n.jsx)(t.code,{children:`removed`}),` event.`]}),`
`,(0,n.jsx)(s,{id:`tag-removable`,title:`A list of removable tags`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component, signal } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { TagComponent, TagRemoveComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [TagComponent, TagRemoveComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    @for (tag of tags(); track tag) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <tag scheme="grey" size="xs">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        {{ tag }}`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <tag-remove [aria-label]="'Remove ' + tag" (removed)="remove(tag)" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </tag>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    }`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` tags`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` signal`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`([`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"design"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"tokens"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` remove`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`tag`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`    this`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.tags.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`update`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`tags`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` tags.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`filter`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`t`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` t `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`!==`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` tag));`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`TagInput`}),`, the principal picker's chips and `,(0,n.jsx)(t.code,{children:`Autocomplete`}),`'s chips all use it. It is an element with its own button, not an
attribute on yours: a component that imports `,(0,n.jsx)(t.code,{children:`ButtonComponent`}),` (which matches every `,(0,n.jsx)(t.code,{children:`button`}),` of its template) would
otherwise restyle it.`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(u,{type:{variant:{type:`"primary" | "secondary"`,default:`"primary"`,description:`primary = soft/tinted fill; secondary = transparent background with a colored outline.`},scheme:{type:`"sage" | "almond" | "pink" | "grey" | "yellow" | "cherry" | "indigo" | "cyan" | "success" | "warning" | "info" | "error"`,default:`"sage"`,description:`Semantic color palette.`},size:{type:`"xs" | "sm" | "md"`,default:`"md"`,description:`Controls padding, radius, text size and the .tag-icon slot size. xsmall/small/medium are accepted aliases, kept for BEM parity — prefer the short forms.`}}}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<tag-remove>`}),`:`]}),`
`,(0,n.jsx)(u,{type:{"aria-label":{type:`string`,description:`Required. What the button removes ("Remove design"): an icon alone names nothing. Nothing in the library translates, so pass it translated and bind it as [aria-label].`},disabled:{type:`boolean`,default:`false`,description:`The button stays in place and removes nothing.`},removed:{type:`void`,description:`Output. Fires on a click, Enter or Space. The click does not bubble, so a handler on the field around the tags is not triggered.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`A removable/dismissible tag list doesn't build on Tag alone`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Tag`}),` has no click handler, no `,(0,n.jsx)(t.code,{children:`disabled`}),` state, and no built-in remove/close button — it is read-only by
design. For a removable tag list backed by search/selection state, reach for `,(0,n.jsx)(t.code,{children:`Autocomplete`}),`, which renders its
applied values as `,(0,n.jsx)(t.code,{children:`Tag`}),`s internally and exposes the removal outputs; don't try to bolt dismiss behavior onto a
bare `,(0,n.jsx)(t.code,{children:`Tag`}),`.`]})}),(0,n.jsx)(r,{title:`Tag and Badge's variant values aren't interchangeable`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Tag`}),` uses `,(0,n.jsx)(t.code,{children:`variant`}),` itself for solid/outline styling (`,(0,n.jsx)(t.code,{children:`primary`}),`/`,(0,n.jsx)(t.code,{children:`secondary`}),`) and has no separate `,(0,n.jsx)(t.code,{children:`fill`}),`
input. `,(0,n.jsx)(t.code,{children:`Badge`}),` (see `,(0,n.jsx)(t.a,{href:`/galactik/display/badge`,children:`Badge`}),`) instead uses `,(0,n.jsx)(t.code,{children:`variant`}),` for its icon/number discriminator and a
separate `,(0,n.jsx)(t.code,{children:`fill`}),` for solid/tonal styling. The two components' `,(0,n.jsx)(t.code,{children:`variant`}),` values name unrelated things.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`Badge`,href:`/galactik/display/badge`,children:(0,n.jsx)(t.p,{children:`A pastille apposed on another element — a counter or a status icon — rather than an inline chip.`})}),(0,n.jsx)(a,{title:`List`,href:`/galactik/display/list`,children:(0,n.jsx)(t.p,{children:`Render rows that might carry a Tag as a status column, alongside an icon and a label.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};