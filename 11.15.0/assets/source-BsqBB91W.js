import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./jsx-runtime-LKYXHABd.js";var n=e(t()),r={title:`PageLayout`,description:`The frame of a page — a header bar and a content area the view injects, with the padding and the border between them decided in one place.`,icon:`PanelTop`},i=`

\`<page-layout>\` is the frame every full page of an application shares: a header bar on top (the title, a breadcrumb, the
main action) and the content under it. The view injects both, through \`<page-layout-header>\` and
\`<page-layout-content>\`; the padding, the minimum height of the bar and the hairline between the two belong to the layout.
Pages that use it look alike, and a change of spacing later is a change in one place instead of one per view.

It is three directives with no template — they only carry classes — so nothing about what goes inside is imposed.

## Minimal example [#minimal-example]

<CodeSample id="page-layout-basic" title="A page with a title, an action and its content">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { PageLayoutComponent, PageLayoutContentComponent, PageLayoutHeaderComponent } from "@sinequa/atomic-angular";
    import { ButtonComponent } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [PageLayoutComponent, PageLayoutHeaderComponent, PageLayoutContentComponent, ButtonComponent],
      host: { class: "block h-96" },
      template: \`
        <page-layout>
          <page-layout-header>
            <span class="font-(weight:--weight-semibold)">Collections</span>
            <button>New collection</button>
          </page-layout-header>
          <page-layout-content>
            <h1>Collections</h1>
            <p>The content of the page.</p>
          </page-layout-content>
        </page-layout>
      \`,
    })
    export class SampleComponent {}
    \`\`\`
  </Lang>
</CodeSample>

\`<page-layout>\` fills its parent (\`h-full\`): give the parent a definite height, here the host of the component.

## How it works [#how-it-works]

* **The root is a container.** \`<page-layout>\` carries \`@container\`, and the horizontal padding of the header and of the
  content switches at the \`@md\` **container** breakpoint (28 rem). What counts is the width of the column the page is in —
  next to a sidebar, a history panel or a preview — not the width of the window.
* **The header never shrinks.** It is at least 56 px high (\`min-h-14\`), wraps when its content does not fit, and keeps its
  hairline (\`border-b\`) whatever the content below does.
* **The content does not scroll by itself.** It takes what the header leaves (\`flex-1 min-h-0\`) and the view decides which
  of its parts scrolls, so the header stays put and the scrollbar sits where the user expects it.
* **Each piece is a plain directive.** \`class\` is merged over the shared classes (\`tailwind-merge\`), so a view can tune one
  of them — a taller header, a scrolling content — without losing the rest.

## Recipes [#recipes]

### Scroll one part of the content [#scroll-one-part-of-the-content]

<CodeSample id="page-layout-scroll" title="The list scrolls, the header stays">
  <Lang value="angular">
    \`\`\`ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { PageLayoutComponent, PageLayoutContentComponent, PageLayoutHeaderComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [PageLayoutComponent, PageLayoutHeaderComponent, PageLayoutContentComponent],
      host: { class: "block h-96" },
      template: \`
        <page-layout>
          <page-layout-header>Workspaces</page-layout-header>
          <page-layout-content>
            <ul class="min-h-0 flex-1 overflow-y-auto">
              @for (item of items; track item) {
                <li>{{ item }}</li>
              }
            </ul>
          </page-layout-content>
        </page-layout>
      \`,
    })
    export class SampleComponent {
      protected readonly items = Array.from({ length: 40 }, (_, i) => \`Workspace \${i + 1}\`);
    }
    \`\`\`
  </Lang>
</CodeSample>

\`min-h-0 flex-1\` lets the list shrink inside the column; without it the content grows with the list and the whole page
scrolls.

### A component that owns its root [#a-component-that-owns-its-root]

A component that already has a root of its own — its own \`@container\`, its own scrolling, a host class it cannot give up —
cannot be wrapped in \`<page-layout>\`. Write the header and the content as **attributes** on its elements instead:

\`\`\`html
<div class="@container flex h-full min-h-0 flex-col">
  <div pageLayoutHeader>…</div>
  <div pageLayoutContent>…</div>
</div>
\`\`\`

The nearest \`@container\` ancestor drives the \`@md\` padding, so that root must be one. \`[page-layout-header]\` and
\`[page-layout-content]\` are accepted too.

### Tune one piece [#tune-one-piece]

\`\`\`html
<page-layout-header class="py-(--spacing-xs)">…</page-layout-header>
<page-layout-content class="[@media(max-height:48rem)]:flex-none">…</page-layout-content>
\`\`\`

A class of the same Tailwind group replaces the shared one (\`min-h-20\` replaces \`min-h-14\`); any other is added.

### A page with no header [#a-page-with-no-header]

Leave \`<page-layout-header>\` out: the content keeps its padding and takes the whole frame.

## Options [#options]

The three directives take the same single input.

<TypeTable
  type="{
  class: { type: &#x22;string&#x22;, description: &#x22;Classes merged over the shared ones of the directive (\`tailwind-merge\`: one of the same group replaces it).&#x22; },
}"
/>

| Directive                    | Selectors                                                                                                       |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------- |
| \`PageLayoutComponent\`        | \`page-layout\`, \`pagelayout\`, \`PageLayout\` (\`exportAs: "pageLayout"\`)                                            |
| \`PageLayoutHeaderComponent\`  | \`page-layout-header\`, \`pagelayoutheader\`, \`PageLayoutHeader\`, \`[page-layout-header]\`, \`[pageLayoutHeader]\`      |
| \`PageLayoutContentComponent\` | \`page-layout-content\`, \`pagelayoutcontent\`, \`PageLayoutContent\`, \`[page-layout-content]\`, \`[pageLayoutContent]\` |

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The padding never changes with the width">
    The \`@md\` rules read the nearest \`@container\` ancestor. With \`<page-layout>\` that is the root itself; with the attribute
    form (\`<div pageLayoutHeader>\`) the element that wraps the header and the content must carry \`@container\`. Without one,
    the rules never match and the compact padding stays.
  </Accordion>

  <Accordion title="The page is as tall as its content, or not tall at all">
    \`<page-layout>\` is \`h-full\`: it needs a parent with a definite height. A parent with only a \`min-height\`, such as a flex
    column without \`flex-1\`, gives it nothing to resolve against.
  </Accordion>

  <Accordion title="The whole page scrolls instead of the list">
    The content does not scroll by itself. Put \`overflow-y-auto\` on the part that should, with \`min-h-0 flex-1\` so that it can
    shrink inside the column.
  </Accordion>

  <Accordion title="A class of mine has no effect">
    \`class\` is merged with \`tailwind-merge\`: a class of the same group as a shared one replaces it, but only if it is written
    literally. A class assembled at run time is not seen by Tailwind and emits no CSS.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Navbar Tabs" href="/atomic-angular/theming-and-shell/navbar-tabs">
    The tab bar that usually sits in the header of a page.
  </Card>

  <Card title="Collections manager" href="/atomic-angular/collections-and-labels/collections-manager">
    One of the views built on this frame.
  </Card>

  <Card title="Workspaces" href="/atomic-angular/workspaces">
    The workspace list and detail share the same frame.
  </Card>
</Cards>
`,a={contents:[{heading:void 0,content:"`<page-layout>` is the frame every full page of an application shares: a header bar on top (the title, a breadcrumb, the\nmain action) and the content under it. The view injects both, through `<page-layout-header>` and\n`<page-layout-content>`; the padding, the minimum height of the bar and the hairline between the two belong to the layout.\nPages that use it look alike, and a change of spacing later is a change in one place instead of one per view."},{heading:void 0,content:`It is three directives with no template — they only carry classes — so nothing about what goes inside is imposed.`},{heading:`minimal-example`,content:"`<page-layout>` fills its parent (`h-full`): give the parent a definite height, here the host of the component."},{heading:`how-it-works`,content:"**The root is a container.** `<page-layout>` carries `@container`, and the horizontal padding of the header and of the\ncontent switches at the `@md` **container** breakpoint (28 rem). What counts is the width of the column the page is in —\nnext to a sidebar, a history panel or a preview — not the width of the window."},{heading:`how-it-works`,content:"**The header never shrinks.** It is at least 56 px high (`min-h-14`), wraps when its content does not fit, and keeps its\nhairline (`border-b`) whatever the content below does."},{heading:`how-it-works`,content:"**The content does not scroll by itself.** It takes what the header leaves (`flex-1 min-h-0`) and the view decides which\nof its parts scrolls, so the header stays put and the scrollbar sits where the user expects it."},{heading:`how-it-works`,content:"**Each piece is a plain directive.** `class` is merged over the shared classes (`tailwind-merge`), so a view can tune one\nof them — a taller header, a scrolling content — without losing the rest."},{heading:`scroll-one-part-of-the-content`,content:"`min-h-0 flex-1` lets the list shrink inside the column; without it the content grows with the list and the whole page\nscrolls."},{heading:`a-component-that-owns-its-root`,content:"A component that already has a root of its own — its own `@container`, its own scrolling, a host class it cannot give up —\ncannot be wrapped in `<page-layout>`. Write the header and the content as **attributes** on its elements instead:"},{heading:`a-component-that-owns-its-root`,content:"The nearest `@container` ancestor drives the `@md` padding, so that root must be one. `[page-layout-header]` and\n`[page-layout-content]` are accepted too."},{heading:`tune-one-piece`,content:"A class of the same Tailwind group replaces the shared one (`min-h-20` replaces `min-h-14`); any other is added."},{heading:`a-page-with-no-header`,content:"Leave `<page-layout-header>` out: the content keeps its padding and takes the whole frame."},{heading:`options`,content:`The three directives take the same single input.`},{heading:`options`,content:`<TypeTable
  type="{
  class: { type: &#x22;string&#x22;, description: &#x22;Classes merged over the shared ones of the directive (\`tailwind-merge\`: one of the same group replaces it).&#x22; },
}"
/>`},{heading:`options`,content:`Directive`},{heading:`options`,content:`Selectors`},{heading:`options`,content:"`PageLayoutComponent`"},{heading:`options`,content:'`page-layout`, `pagelayout`, `PageLayout` (`exportAs: "pageLayout"`)'},{heading:`options`,content:"`PageLayoutHeaderComponent`"},{heading:`options`,content:"`page-layout-header`, `pagelayoutheader`, `PageLayoutHeader`, `[page-layout-header]`, `[pageLayoutHeader]`"},{heading:`options`,content:"`PageLayoutContentComponent`"},{heading:`options`,content:"`page-layout-content`, `pagelayoutcontent`, `PageLayoutContent`, `[page-layout-content]`, `[pageLayoutContent]`"},{heading:`pitfalls`,content:"The `@md` rules read the nearest `@container` ancestor. With `<page-layout>` that is the root itself; with the attribute\nform (`<div pageLayoutHeader>`) the element that wraps the header and the content must carry `@container`. Without one,\nthe rules never match and the compact padding stays."},{heading:`pitfalls`,content:"`<page-layout>` is `h-full`: it needs a parent with a definite height. A parent with only a `min-height`, such as a flex\ncolumn without `flex-1`, gives it nothing to resolve against."},{heading:`pitfalls`,content:"The content does not scroll by itself. Put `overflow-y-auto` on the part that should, with `min-h-0 flex-1` so that it can\nshrink inside the column."},{heading:`pitfalls`,content:"`class` is merged with `tailwind-merge`: a class of the same group as a shared one replaces it, but only if it is written\nliterally. A class assembled at run time is not seen by Tailwind and emits no CSS."},{heading:`whats-next`,content:`The tab bar that usually sits in the header of a page.`},{heading:`whats-next`,content:`One of the views built on this frame.`},{heading:`whats-next`,content:`The workspace list and detail share the same frame.`}],headings:[{id:`minimal-example`,content:`Minimal example`},{id:`how-it-works`,content:`How it works`},{id:`recipes`,content:`Recipes`},{id:`scroll-one-part-of-the-content`,content:`Scroll one part of the content`},{id:`a-component-that-owns-its-root`,content:`A component that owns its root`},{id:`tune-one-piece`,content:`Tune one piece`},{id:`a-page-with-no-header`,content:`A page with no header`},{id:`options`,content:`Options`},{id:`pitfalls`,content:`Pitfalls`},{id:`whats-next`,content:`What's next`}]},o=[{depth:2,url:`#minimal-example`,title:(0,n.jsx)(n.Fragment,{children:`Minimal example`})},{depth:2,url:`#how-it-works`,title:(0,n.jsx)(n.Fragment,{children:`How it works`})},{depth:2,url:`#recipes`,title:(0,n.jsx)(n.Fragment,{children:`Recipes`})},{depth:3,url:`#scroll-one-part-of-the-content`,title:(0,n.jsx)(n.Fragment,{children:`Scroll one part of the content`})},{depth:3,url:`#a-component-that-owns-its-root`,title:(0,n.jsx)(n.Fragment,{children:`A component that owns its root`})},{depth:3,url:`#tune-one-piece`,title:(0,n.jsx)(n.Fragment,{children:`Tune one piece`})},{depth:3,url:`#a-page-with-no-header`,title:(0,n.jsx)(n.Fragment,{children:`A page with no header`})},{depth:2,url:`#options`,title:(0,n.jsx)(n.Fragment,{children:`Options`})},{depth:2,url:`#pitfalls`,title:(0,n.jsx)(n.Fragment,{children:`Pitfalls`})},{depth:2,url:`#whats-next`,title:(0,n.jsx)(n.Fragment,{children:`What's next`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Accordion:r,Accordions:i,Card:a,Cards:o,CodeSample:s,Lang:c,TypeTable:u}=t;return r||l(`Accordion`,!0),i||l(`Accordions`,!0),a||l(`Card`,!0),o||l(`Cards`,!0),s||l(`CodeSample`,!0),c||l(`Lang`,!0),u||l(`TypeTable`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<page-layout>`}),` is the frame every full page of an application shares: a header bar on top (the title, a breadcrumb, the
main action) and the content under it. The view injects both, through `,(0,n.jsx)(t.code,{children:`<page-layout-header>`}),` and
`,(0,n.jsx)(t.code,{children:`<page-layout-content>`}),`; the padding, the minimum height of the bar and the hairline between the two belong to the layout.
Pages that use it look alike, and a change of spacing later is a change in one place instead of one per view.`]}),`
`,(0,n.jsx)(t.p,{children:`It is three directives with no template — they only carry classes — so nothing about what goes inside is imposed.`}),`
`,(0,n.jsx)(t.h2,{id:`minimal-example`,children:`Minimal example`}),`
`,(0,n.jsx)(s,{id:`page-layout-basic`,title:`A page with a title, an action and its content`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { PageLayoutComponent, PageLayoutContentComponent, PageLayoutHeaderComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { ButtonComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/galactik"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [PageLayoutComponent, PageLayoutHeaderComponent, PageLayoutContentComponent, ButtonComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  host: { class: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"block h-96"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <page-layout>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <page-layout-header>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <span class="font-(weight:--weight-semibold)">Collections</span>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <button>New collection</button>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </page-layout-header>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <page-layout-content>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <h1>Collections</h1>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <p>The content of the page.</p>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </page-layout-content>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </page-layout>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {}`})]})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<page-layout>`}),` fills its parent (`,(0,n.jsx)(t.code,{children:`h-full`}),`): give the parent a definite height, here the host of the component.`]}),`
`,(0,n.jsx)(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`The root is a container.`}),` `,(0,n.jsx)(t.code,{children:`<page-layout>`}),` carries `,(0,n.jsx)(t.code,{children:`@container`}),`, and the horizontal padding of the header and of the
content switches at the `,(0,n.jsx)(t.code,{children:`@md`}),` `,(0,n.jsx)(t.strong,{children:`container`}),` breakpoint (28 rem). What counts is the width of the column the page is in —
next to a sidebar, a history panel or a preview — not the width of the window.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`The header never shrinks.`}),` It is at least 56 px high (`,(0,n.jsx)(t.code,{children:`min-h-14`}),`), wraps when its content does not fit, and keeps its
hairline (`,(0,n.jsx)(t.code,{children:`border-b`}),`) whatever the content below does.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`The content does not scroll by itself.`}),` It takes what the header leaves (`,(0,n.jsx)(t.code,{children:`flex-1 min-h-0`}),`) and the view decides which
of its parts scrolls, so the header stays put and the scrollbar sits where the user expects it.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Each piece is a plain directive.`}),` `,(0,n.jsx)(t.code,{children:`class`}),` is merged over the shared classes (`,(0,n.jsx)(t.code,{children:`tailwind-merge`}),`), so a view can tune one
of them — a taller header, a scrolling content — without losing the rest.`]}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`recipes`,children:`Recipes`}),`
`,(0,n.jsx)(t.h3,{id:`scroll-one-part-of-the-content`,children:`Scroll one part of the content`}),`
`,(0,n.jsx)(s,{id:`page-layout-scroll`,title:`The list scrolls, the header stays`,children:(0,n.jsx)(c,{value:`angular`,children:(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,title:`sample.component.ts`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { Component } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@angular/core"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { PageLayoutComponent, PageLayoutContentComponent, PageLayoutHeaderComponent } `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` "@sinequa/atomic-angular"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`@`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`Component`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  selector: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"sample-component"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  imports: [PageLayoutComponent, PageLayoutHeaderComponent, PageLayoutContentComponent],`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  host: { class: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"block h-96"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  template: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`"})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    <page-layout>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <page-layout-header>Workspaces</page-layout-header>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      <page-layout-content>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        <ul class="min-h-0 flex-1 overflow-y-auto">`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          @for (item of items; track item) {`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`            <li>{{ item }}</li>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`          }`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`        </ul>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`      </page-layout-content>`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`    </page-layout>`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"  `"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})`})}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`export`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` SampleComponent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  protected`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` readonly`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:` items`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` Array.`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`from`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({ length: `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`40`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` }, (`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`_`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`i`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:" `Workspace ${"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`i`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` +`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` 1`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"}`"}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`min-h-0 flex-1`}),` lets the list shrink inside the column; without it the content grows with the list and the whole page
scrolls.`]}),`
`,(0,n.jsx)(t.h3,{id:`a-component-that-owns-its-root`,children:`A component that owns its root`}),`
`,(0,n.jsxs)(t.p,{children:[`A component that already has a root of its own — its own `,(0,n.jsx)(t.code,{children:`@container`}),`, its own scrolling, a host class it cannot give up —
cannot be wrapped in `,(0,n.jsx)(t.code,{children:`<page-layout>`}),`. Write the header and the content as `,(0,n.jsx)(t.strong,{children:`attributes`}),` on its elements instead:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`div`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"@container flex h-full min-h-0 flex-col"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`div`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` pageLayoutHeader`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>…</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`div`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`div`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` pageLayoutContent`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>…</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`div`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`div`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`The nearest `,(0,n.jsx)(t.code,{children:`@container`}),` ancestor drives the `,(0,n.jsx)(t.code,{children:`@md`}),` padding, so that root must be one. `,(0,n.jsx)(t.code,{children:`[page-layout-header]`}),` and
`,(0,n.jsx)(t.code,{children:`[page-layout-content]`}),` are accepted too.`]}),`
`,(0,n.jsx)(t.h3,{id:`tune-one-piece`,children:`Tune one piece`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`page-layout-header`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"py-(--spacing-xs)"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>…</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`page-layout-header`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`page-layout-content`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` class`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"[@media(max-height:48rem)]:flex-none"`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>…</`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`page-layout-content`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`A class of the same Tailwind group replaces the shared one (`,(0,n.jsx)(t.code,{children:`min-h-20`}),` replaces `,(0,n.jsx)(t.code,{children:`min-h-14`}),`); any other is added.`]}),`
`,(0,n.jsx)(t.h3,{id:`a-page-with-no-header`,children:`A page with no header`}),`
`,(0,n.jsxs)(t.p,{children:[`Leave `,(0,n.jsx)(t.code,{children:`<page-layout-header>`}),` out: the content keeps its padding and takes the whole frame.`]}),`
`,(0,n.jsx)(t.h2,{id:`options`,children:`Options`}),`
`,(0,n.jsx)(t.p,{children:`The three directives take the same single input.`}),`
`,(0,n.jsx)(u,{type:{class:{type:`string`,description:"Classes merged over the shared ones of the directive (`tailwind-merge`: one of the same group replaces it)."}}}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Directive`}),(0,n.jsx)(t.th,{children:`Selectors`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`PageLayoutComponent`})}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`page-layout`}),`, `,(0,n.jsx)(t.code,{children:`pagelayout`}),`, `,(0,n.jsx)(t.code,{children:`PageLayout`}),` (`,(0,n.jsx)(t.code,{children:`exportAs: "pageLayout"`}),`)`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`PageLayoutHeaderComponent`})}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`page-layout-header`}),`, `,(0,n.jsx)(t.code,{children:`pagelayoutheader`}),`, `,(0,n.jsx)(t.code,{children:`PageLayoutHeader`}),`, `,(0,n.jsx)(t.code,{children:`[page-layout-header]`}),`, `,(0,n.jsx)(t.code,{children:`[pageLayoutHeader]`})]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`PageLayoutContentComponent`})}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`page-layout-content`}),`, `,(0,n.jsx)(t.code,{children:`pagelayoutcontent`}),`, `,(0,n.jsx)(t.code,{children:`PageLayoutContent`}),`, `,(0,n.jsx)(t.code,{children:`[page-layout-content]`}),`, `,(0,n.jsx)(t.code,{children:`[pageLayoutContent]`})]})]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`pitfalls`,children:`Pitfalls`}),`
`,(0,n.jsxs)(i,{children:[(0,n.jsx)(r,{title:`The padding never changes with the width`,children:(0,n.jsxs)(t.p,{children:[`The `,(0,n.jsx)(t.code,{children:`@md`}),` rules read the nearest `,(0,n.jsx)(t.code,{children:`@container`}),` ancestor. With `,(0,n.jsx)(t.code,{children:`<page-layout>`}),` that is the root itself; with the attribute
form (`,(0,n.jsx)(t.code,{children:`<div pageLayoutHeader>`}),`) the element that wraps the header and the content must carry `,(0,n.jsx)(t.code,{children:`@container`}),`. Without one,
the rules never match and the compact padding stays.`]})}),(0,n.jsx)(r,{title:`The page is as tall as its content, or not tall at all`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`<page-layout>`}),` is `,(0,n.jsx)(t.code,{children:`h-full`}),`: it needs a parent with a definite height. A parent with only a `,(0,n.jsx)(t.code,{children:`min-height`}),`, such as a flex
column without `,(0,n.jsx)(t.code,{children:`flex-1`}),`, gives it nothing to resolve against.`]})}),(0,n.jsx)(r,{title:`The whole page scrolls instead of the list`,children:(0,n.jsxs)(t.p,{children:[`The content does not scroll by itself. Put `,(0,n.jsx)(t.code,{children:`overflow-y-auto`}),` on the part that should, with `,(0,n.jsx)(t.code,{children:`min-h-0 flex-1`}),` so that it can
shrink inside the column.`]})}),(0,n.jsx)(r,{title:`A class of mine has no effect`,children:(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`class`}),` is merged with `,(0,n.jsx)(t.code,{children:`tailwind-merge`}),`: a class of the same group as a shared one replaces it, but only if it is written
literally. A class assembled at run time is not seen by Tailwind and emits no CSS.`]})})]}),`
`,(0,n.jsx)(t.h2,{id:`whats-next`,children:`What's next`}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(a,{title:`Navbar Tabs`,href:`/atomic-angular/theming-and-shell/navbar-tabs`,children:(0,n.jsx)(t.p,{children:`The tab bar that usually sits in the header of a page.`})}),(0,n.jsx)(a,{title:`Collections manager`,href:`/atomic-angular/collections-and-labels/collections-manager`,children:(0,n.jsx)(t.p,{children:`One of the views built on this frame.`})}),(0,n.jsx)(a,{title:`Workspaces`,href:`/atomic-angular/workspaces`,children:(0,n.jsx)(t.p,{children:`The workspace list and detail share the same frame.`})})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as _markdown,c as default,r as frontmatter,a as structuredData,o as toc};