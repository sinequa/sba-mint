import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`Badge`,description:`A small pastille apposed on another element — a numeric counter or a status icon — glued on with your own positioning.`,icon:`BadgeCheck`},i=`

\`Badge\` is a small pastille apposed on another element — a numeric counter (notifications, result counts) or a
status icon (online, verified, featured). It is a bare directive with no template: it only contributes host
classes (and, optionally, ARIA attributes) to whichever tag you write it on.

## Minimal example [#minimal-example]

<CodeSample id="badge-basic" title="A numeric badge">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { BadgeComponent } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [BadgeComponent],
      template: \`<badge variant="number" scheme="error">3</badge>\`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

## How it works [#how-it-works]

\`variant="number"\` gives breathing-room padding and a minimum width equal to the row height, so it grows into
a pill past one or two digits. \`variant="icon"\` forces a square aspect ratio, meant for a single icon child.
Neither variant carries any positioning of its own — gluing a badge onto another element (a status dot on an
\`Avatar\`, an unread count on a tab) is your own \`relative\`/\`absolute\` wrapper:

<CodeSample id="badge-composition" title="Status dot glued to an Avatar">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { AvatarComponent, AvatarImageComponent, AvatarFallbackComponent, BadgeComponent, CircleCheckIcon } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [AvatarComponent, AvatarImageComponent, AvatarFallbackComponent, BadgeComponent, CircleCheckIcon],
      template: \`
        <div class="relative inline-block">
          <avatar size="large">
            <AvatarImage src="https://i.pravatar.cc/150?img=5" alt="Jane Doe" />
            <AvatarFallback>JD</AvatarFallback>
          </avatar>
          <badge
            variant="icon"
            scheme="success"
            aria-label="Online"
            class="absolute -bottom-0.5 -right-0.5 ring-2 ring-(--bg-neutral-white)"
          >
            <CircleCheckIcon />
          </badge>
        </div>
      \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

## Options [#options]

<TypeTable
  type="{
  variant: { type: '&#x22;icon&#x22; | &#x22;number&#x22;', default: '&#x22;number&#x22;', description: &#x22;icon forces a square aspect ratio for a single icon child; number adds horizontal padding and a min-width floor.&#x22; },
  fill: { type: '&#x22;primary&#x22; | &#x22;secondary&#x22;', default: '&#x22;primary&#x22;', description: &#x22;primary = solid fill, secondary = tonal fill.&#x22; },
  scheme: { type: '&#x22;sage&#x22; | &#x22;almond&#x22; | &#x22;pink&#x22; | &#x22;grey&#x22; | &#x22;success&#x22; | &#x22;warning&#x22; | &#x22;info&#x22; | &#x22;error&#x22; | &#x22;cyan&#x22; | &#x22;yellow&#x22; | &#x22;cherry&#x22; | &#x22;indigo&#x22;', default: '&#x22;sage&#x22;', description: &#x22;Semantic color palette.&#x22; },
  size: { type: '&#x22;md&#x22; | &#x22;sm&#x22; | &#x22;xs&#x22;', default: '&#x22;sm&#x22;', description: &#x22;Row-height-driven size.&#x22; },
  &#x22;aria-label&#x22;: { type: &#x22;string | undefined&#x22;, description: 'When set, the host also gets role=&#x22;img&#x22; — see Pitfalls.' },
}"
/>

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="An icon badge is invisible to a screen reader">
    By default \`Badge\` carries no ARIA role at all. Plain text content (a digit) is still read because it is real
    text, but an \`icon\` badge's SVG typically carries \`aria-hidden="true"\` of its own — which makes the whole
    badge invisible to assistive technology unless you opt in. Set \`aria-label\`: the host then gets \`role="img"\`
    and the given name, so the icon and its chrome are announced as one meaningful unit.
  </Accordion>

  <Accordion title="Galactik icon import resolves to the wrong component">
    The generated icon catalog (\`CircleCheckIcon\`, \`BellIcon\`, …) is exported from the main \`@sinequa/galactik\` barrel, like
    every other component. \`@sinequa/ui\` exports over a hundred icons under the **same class names** — in a file
    importing from both libraries, alias the import or take every icon from a single source to avoid silently
    picking the wrong one.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Avatar" href="/galactik/display/avatar">
    Compose a status Badge with a user avatar, as shown above.
  </Card>

  <Card title="Tag" href="/galactik/display/tag">
    A read-only inline chip for categorizing content, instead of a pastille glued to another element.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:`\`Badge\` is a small pastille apposed on another element — a numeric counter (notifications, result counts) or a
status icon (online, verified, featured). It is a bare directive with no template: it only contributes host
classes (and, optionally, ARIA attributes) to whichever tag you write it on.`},{heading:`how-it-works`,content:'`variant="number"` gives breathing-room padding and a minimum width equal to the row height, so it grows into\na pill past one or two digits. `variant="icon"` forces a square aspect ratio, meant for a single icon child.\nNeither variant carries any positioning of its own — gluing a badge onto another element (a status dot on an\n`Avatar`, an unread count on a tab) is your own `relative`/`absolute` wrapper:'},{heading:`options`,content:`<TypeTable
  type="{
  variant: { type: '&#x22;icon&#x22; | &#x22;number&#x22;', default: '&#x22;number&#x22;', description: &#x22;icon forces a square aspect ratio for a single icon child; number adds horizontal padding and a min-width floor.&#x22; },
  fill: { type: '&#x22;primary&#x22; | &#x22;secondary&#x22;', default: '&#x22;primary&#x22;', description: &#x22;primary = solid fill, secondary = tonal fill.&#x22; },
  scheme: { type: '&#x22;sage&#x22; | &#x22;almond&#x22; | &#x22;pink&#x22; | &#x22;grey&#x22; | &#x22;success&#x22; | &#x22;warning&#x22; | &#x22;info&#x22; | &#x22;error&#x22; | &#x22;cyan&#x22; | &#x22;yellow&#x22; | &#x22;cherry&#x22; | &#x22;indigo&#x22;', default: '&#x22;sage&#x22;', description: &#x22;Semantic color palette.&#x22; },
  size: { type: '&#x22;md&#x22; | &#x22;sm&#x22; | &#x22;xs&#x22;', default: '&#x22;sm&#x22;', description: &#x22;Row-height-driven size.&#x22; },
  &#x22;aria-label&#x22;: { type: &#x22;string | undefined&#x22;, description: 'When set, the host also gets role=&#x22;img&#x22; — see Pitfalls.' },
}"
/>`},{heading:`pitfalls`,content:'By default `Badge` carries no ARIA role at all. Plain text content (a digit) is still read because it is real\ntext, but an `icon` badge\'s SVG typically carries `aria-hidden="true"` of its own — which makes the whole\nbadge invisible to assistive technology unless you opt in. Set `aria-label`: the host then gets `role="img"`\nand the given name, so the icon and its chrome are announced as one meaningful unit.'},{heading:`pitfalls`,content:"The generated icon catalog (`CircleCheckIcon`, `BellIcon`, …) is exported from the main `@sinequa/galactik` barrel, like\nevery other component. `@sinequa/ui` exports over a hundred icons under the **same class names** — in a file\nimporting from both libraries, alias the import or take every icon from a single source to avoid silently\npicking the wrong one."},{heading:`whats-next`,content:`Compose a status Badge with a user avatar, as shown above.`},{heading:`whats-next`,content:`A read-only inline chip for categorizing content, instead of a pastille glued to another element.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`Badge`}),` is a small pastille apposed on another element — a numeric counter (notifications, result counts) or a
status icon (online, verified, featured). It is a bare directive with no template: it only contributes host
classes (and, optionally, ARIA attributes) to whichever tag you write it on.`]}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`badge-basic`,title:`A numeric badge`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { BadgeComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [BadgeComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:'`<badge variant="number" scheme="error">3</badge>`'}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`variant="number"`}),` gives breathing-room padding and a minimum width equal to the row height, so it grows into
a pill past one or two digits. `,(0,n.jsx)(t.code,{children:`variant="icon"`}),` forces a square aspect ratio, meant for a single icon child.
Neither variant carries any positioning of its own — gluing a badge onto another element (a status dot on an
`,(0,n.jsx)(t.code,{children:`Avatar`}),`, an unread count on a tab) is your own `,(0,n.jsx)(t.code,{children:`relative`}),`/`,(0,n.jsx)(t.code,{children:`absolute`}),` wrapper:`]}),`
`,(0,n.jsx)(s,{id:`badge-composition`,title:`Status dot glued to an Avatar`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { AvatarComponent, AvatarImageComponent, AvatarFallbackComponent, BadgeComponent, CircleCheckIcon } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [AvatarComponent, AvatarImageComponent, AvatarFallbackComponent, BadgeComponent, CircleCheckIcon],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <div class="relative inline-block">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <avatar size="large">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <AvatarImage src="https://i.pravatar.cc/150?img=5" alt="Jane Doe" />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <AvatarFallback>JD</AvatarFallback>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </avatar>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <badge`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        variant="icon"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        scheme="success"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        aria-label="Online"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        class="absolute -bottom-0.5 -right-0.5 ring-2 ring-(--bg-neutral-white)"`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      >`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <CircleCheckIcon />`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </badge>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </div>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(u,{type:{variant:{type:`"icon" | "number"`,default:`"number"`,description:`icon forces a square aspect ratio for a single icon child; number adds horizontal padding and a min-width floor.`},fill:{type:`"primary" | "secondary"`,default:`"primary"`,description:`primary = solid fill, secondary = tonal fill.`},scheme:{type:`"sage" | "almond" | "pink" | "grey" | "success" | "warning" | "info" | "error" | "cyan" | "yellow" | "cherry" | "indigo"`,default:`"sage"`,description:`Semantic color palette.`},size:{type:`"md" | "sm" | "xs"`,default:`"sm"`,description:`Row-height-driven size.`},"aria-label":{type:`string | undefined`,description:`When set, the host also gets role="img" — see Pitfalls.`}}}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`An icon badge is invisible to a screen reader`,children:(0,n.jsxs)(t.p,{children:[`By default `,(0,n.jsx)(t.code,{children:`Badge`}),` carries no ARIA role at all. Plain text content (a digit) is still read because it is real
text, but an `,(0,n.jsx)(t.code,{children:`icon`}),` badge's SVG typically carries `,(0,n.jsx)(t.code,{children:`aria-hidden="true"`}),` of its own — which makes the whole
badge invisible to assistive technology unless you opt in. Set `,(0,n.jsx)(t.code,{children:`aria-label`}),`: the host then gets `,(0,n.jsx)(t.code,{children:`role="img"`}),`
and the given name, so the icon and its chrome are announced as one meaningful unit.`]})}),(0,n.jsx)(r,{title:`Galactik icon import resolves to the wrong component`,children:(0,n.jsxs)(t.p,{children:[`The generated icon catalog (`,(0,n.jsx)(t.code,{children:`CircleCheckIcon`}),`, `,(0,n.jsx)(t.code,{children:`BellIcon`}),`, …) is exported from the main `,(0,n.jsx)(t.code,{children:`@sinequa/galactik`}),` barrel, like
every other component. `,(0,n.jsx)(t.code,{children:`@sinequa/ui`}),` exports over a hundred icons under the `,(0,n.jsx)(t.strong,{children:`same class names`}),` — in a file
importing from both libraries, alias the import or take every icon from a single source to avoid silently
picking the wrong one.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`Avatar`,href:`/galactik/display/avatar`,children:(0,n.jsx)(t.p,{children:`Compose a status Badge with a user avatar, as shown above.`})}),(0,n.jsx)(a,{title:`Tag`,href:`/galactik/display/tag`,children:(0,n.jsx)(t.p,{children:`A read-only inline chip for categorizing content, instead of a pastille glued to another element.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};