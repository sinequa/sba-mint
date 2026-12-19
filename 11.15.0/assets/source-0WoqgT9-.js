import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Bullet`,description:`A colored dot showing a status, category or priority next to a label — the dot half of Badge, without the content.`,icon:`Circle`},i=`

\`Bullet\` is a colored dot: a status, a category or a priority, shown next to a label. It is a bare directive
with no template — you write it as its own empty element. Think of it as the dot half of
[\`Badge\`](/galactik/display/badge): the same twelve schemes, the same two fills, without the content — a bullet and a
badge of the same scheme share the same background tokens.

## Minimal example [#minimal-example]

<CodeSample id="bullet-basic" title="A legend row">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { BulletComponent } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [BulletComponent],
      template: \`
        <ul>
          <li class="flex items-center gap-2"><bullet scheme="success" size="sm" /> Indexed</li>
          <li class="flex items-center gap-2"><bullet scheme="warning" size="sm" /> Pending</li>
          <li class="flex items-center gap-2"><bullet scheme="error" size="sm" /> Failed</li>
        </ul>
      \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

A bullet has no text, so on its own it says nothing to assistive technology — when the label next to it
already names the status, that is correct: the dot is decoration, and stays out of the accessibility tree. Set
\`aria-label\` only when the dot is the *only* indication of the state, and it renders \`role="img"\` with that
accessible name.

\`pulse\` wraps the dot in an expanding, fading halo for a live "right now" status — a \`::before\` on the dot
itself, not a second element, so it stays a single boolean to toggle:

\`\`\`html
<bullet scheme="success" size="sm" pulse />
<bullet scheme="error" size="sm" [pulse]="hasAlert()" />
\`\`\`

## Options [#options]

<TypeTable
  type="{
  scheme: { type: '&#x22;sage&#x22; | &#x22;almond&#x22; | &#x22;pink&#x22; | &#x22;grey&#x22; | &#x22;success&#x22; | &#x22;warning&#x22; | &#x22;info&#x22; | &#x22;error&#x22; | &#x22;cyan&#x22; | &#x22;yellow&#x22; | &#x22;cherry&#x22; | &#x22;indigo&#x22;', default: '&#x22;sage&#x22;', description: &#x22;Color, in Badge's scheme names.&#x22; },
  fill: { type: '&#x22;primary&#x22; | &#x22;secondary&#x22;', default: '&#x22;primary&#x22;', description: &#x22;primary is the solid fill, secondary the light tonal one.&#x22; },
  size: { type: '&#x22;md&#x22; | &#x22;sm&#x22; | &#x22;xs&#x22;', default: '&#x22;md&#x22;', description: &#x22;Diameter: 18px / 12px / 8px.&#x22; },
  pulse: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Wraps the dot in an expanding, fading halo. No animation under prefers-reduced-motion.&#x22; },
  &#x22;aria-label&#x22;: { type: &#x22;string | undefined&#x22;, description: &#x22;Accessible name. Set it and the dot becomes role=\\&#x22;img\\&#x22;.&#x22; },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="A pulsing bullet still animates for a user who asked for reduced motion, or doesn't">
    Expected the second way, not the first: \`pulse\`'s halo animates nothing under \`prefers-reduced-motion\` — a
    blinking indicator is precisely what such a user asked to be spared (WCAG 2.3.3). If you instead reach for
    \`class="animate-pulse"\` for a softer, no-halo variation, pair it with \`motion-reduce:animate-none\` yourself;
    and do not stack the two — \`animate-pulse\` fades the whole element, halo included, cancelling \`pulse\` out.
  </Accordion>

  <Accordion title="A color-only status dot fails an accessibility audit">
    A color is never the only carrier of information (WCAG 1.4.1). Pair the bullet with a text label, or give it
    an \`aria-label\` when there genuinely is no label next to it. Do not put text inside a bullet either — its
    size is fixed and content would be clipped; write the label as a sibling instead.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Badge" href="/galactik/display/badge">
    The same twelve schemes and two fills, with projected content instead of a bare dot.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`Bullet` is a colored dot: a status, a category or a priority, shown next to a label. It is a bare directive\nwith no template — you write it as its own empty element. Think of it as the dot half of\n`Badge`: the same twelve schemes, the same two fills, without the content — a bullet and a\nbadge of the same scheme share the same background tokens."},{heading:`how-it-works`,content:'A bullet has no text, so on its own it says nothing to assistive technology — when the label next to it\nalready names the status, that is correct: the dot is decoration, and stays out of the accessibility tree. Set\n`aria-label` only when the dot is the *only* indication of the state, and it renders `role="img"` with that\naccessible name.'},{heading:`how-it-works`,content:'`pulse` wraps the dot in an expanding, fading halo for a live "right now" status — a `::before` on the dot\nitself, not a second element, so it stays a single boolean to toggle:'},{heading:`options`,content:`<TypeTable
  type="{
  scheme: { type: '&#x22;sage&#x22; | &#x22;almond&#x22; | &#x22;pink&#x22; | &#x22;grey&#x22; | &#x22;success&#x22; | &#x22;warning&#x22; | &#x22;info&#x22; | &#x22;error&#x22; | &#x22;cyan&#x22; | &#x22;yellow&#x22; | &#x22;cherry&#x22; | &#x22;indigo&#x22;', default: '&#x22;sage&#x22;', description: &#x22;Color, in Badge's scheme names.&#x22; },
  fill: { type: '&#x22;primary&#x22; | &#x22;secondary&#x22;', default: '&#x22;primary&#x22;', description: &#x22;primary is the solid fill, secondary the light tonal one.&#x22; },
  size: { type: '&#x22;md&#x22; | &#x22;sm&#x22; | &#x22;xs&#x22;', default: '&#x22;md&#x22;', description: &#x22;Diameter: 18px / 12px / 8px.&#x22; },
  pulse: { type: &#x22;boolean&#x22;, default: &#x22;false&#x22;, description: &#x22;Wraps the dot in an expanding, fading halo. No animation under prefers-reduced-motion.&#x22; },
  &#x22;aria-label&#x22;: { type: &#x22;string | undefined&#x22;, description: &#x22;Accessible name. Set it and the dot becomes role=\\&#x22;img\\&#x22;.&#x22; },
}"
/>`},{heading:`pitfalls`,content:'Expected the second way, not the first: `pulse`\'s halo animates nothing under `prefers-reduced-motion` — a\nblinking indicator is precisely what such a user asked to be spared (WCAG 2.3.3). If you instead reach for\n`class="animate-pulse"` for a softer, no-halo variation, pair it with `motion-reduce:animate-none` yourself;\nand do not stack the two — `animate-pulse` fades the whole element, halo included, cancelling `pulse` out.'},{heading:`pitfalls`,content:`A color is never the only carrier of information (WCAG 1.4.1). Pair the bullet with a text label, or give it
an \`aria-label\` when there genuinely is no label next to it. Do not put text inside a bullet either — its
size is fixed and content would be clipped; write the label as a sibling instead.`},{heading:`whats-next`,content:`The same twelve schemes and two fills, with projected content instead of a bare dot.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Bullet`}),` is a colored dot: a status, a category or a priority, shown next to a label. It is a bare directive
with no template — you write it as its own empty element. Think of it as the dot half of
`,(0,n.jsx)(t.a,{href:`/galactik/display/badge`,children:(0,n.jsx)(t.code,{children:`Badge`})}),`: the same twelve schemes, the same two fills, without the content — a bullet and a
badge of the same scheme share the same background tokens.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`bullet-basic`,title:`A legend row`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { BulletComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [BulletComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <ul>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <li class="flex items-center gap-2"><bullet scheme="success" size="sm" /> Indexed</li>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <li class="flex items-center gap-2"><bullet scheme="warning" size="sm" /> Pending</li>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <li class="flex items-center gap-2"><bullet scheme="error" size="sm" /> Failed</li>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </ul>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[`A bullet has no text, so on its own it says nothing to assistive technology — when the label next to it
already names the status, that is correct: the dot is decoration, and stays out of the accessibility tree. Set
`,(0,n.jsx)(t.code,{children:`aria-label`}),` only when the dot is the `,(0,n.jsx)(t.em,{children:`only`}),` indication of the state, and it renders `,(0,n.jsx)(t.code,{children:`role="img"`}),` with that
accessible name.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`pulse`}),` wraps the dot in an expanding, fading halo for a live "right now" status — a `,(0,n.jsx)(t.code,{children:`::before`}),` on the dot
itself, not a second element, so it stays a single boolean to toggle:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`},children:`bullet`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` scheme`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"success"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` size`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sm"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` pulse`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`},children:`bullet`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` scheme`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"error"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` size`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sm"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` [pulse]`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"hasAlert()"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]})]})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(u,{type:{scheme:{type:`"sage" | "almond" | "pink" | "grey" | "success" | "warning" | "info" | "error" | "cyan" | "yellow" | "cherry" | "indigo"`,default:`"sage"`,description:`Color, in Badge's scheme names.`},fill:{type:`"primary" | "secondary"`,default:`"primary"`,description:`primary is the solid fill, secondary the light tonal one.`},size:{type:`"md" | "sm" | "xs"`,default:`"md"`,description:`Diameter: 18px / 12px / 8px.`},pulse:{type:`boolean`,default:`false`,description:`Wraps the dot in an expanding, fading halo. No animation under prefers-reduced-motion.`},"aria-label":{type:`string | undefined`,description:`Accessible name. Set it and the dot becomes role="img".`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`A pulsing bullet still animates for a user who asked for reduced motion, or doesn't`,children:(0,n.jsxs)(t.p,{children:[`Expected the second way, not the first: `,(0,n.jsx)(t.code,{children:`pulse`}),`'s halo animates nothing under `,(0,n.jsx)(t.code,{children:`prefers-reduced-motion`}),` — a
blinking indicator is precisely what such a user asked to be spared (WCAG 2.3.3). If you instead reach for
`,(0,n.jsx)(t.code,{children:`class="animate-pulse"`}),` for a softer, no-halo variation, pair it with `,(0,n.jsx)(t.code,{children:`motion-reduce:animate-none`}),` yourself;
and do not stack the two — `,(0,n.jsx)(t.code,{children:`animate-pulse`}),` fades the whole element, halo included, cancelling `,(0,n.jsx)(t.code,{children:`pulse`}),` out.`]})}),(0,n.jsx)(r,{title:`A color-only status dot fails an accessibility audit`,children:(0,n.jsxs)(t.p,{children:[`A color is never the only carrier of information (WCAG 1.4.1). Pair the bullet with a text label, or give it
an `,(0,n.jsx)(t.code,{children:`aria-label`}),` when there genuinely is no label next to it. Do not put text inside a bullet either — its
size is fixed and content would be clipped; write the label as a sibling instead.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(a,{title:`Badge`,href:`/galactik/display/badge`,children:(0,n.jsx)(t.p,{children:`The same twelve schemes and two fills, with projected content instead of a bare dot.`})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};