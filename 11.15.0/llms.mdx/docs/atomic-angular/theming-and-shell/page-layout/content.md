# PageLayout (/atomic-angular/theming-and-shell/page-layout)



`<page-layout>` is the frame every full page of an application shares: a header bar on top (the title, a breadcrumb, the
main action) and the content under it. The view injects both, through `<page-layout-header>` and
`<page-layout-content>`; the padding, the minimum height of the bar and the hairline between the two belong to the layout.
Pages that use it look alike, and a change of spacing later is a change in one place instead of one per view.

It is three directives with no template — they only carry classes — so nothing about what goes inside is imposed.

## Minimal example [#minimal-example]

<CodeSample id="page-layout-basic" title="A page with a title, an action and its content">
  <Lang value="angular">
    ```ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { PageLayoutComponent, PageLayoutContentComponent, PageLayoutHeaderComponent } from "@sinequa/atomic-angular";
    import { ButtonComponent } from "@sinequa/galactik";

    @Component({
      selector: "sample-component",
      imports: [PageLayoutComponent, PageLayoutHeaderComponent, PageLayoutContentComponent, ButtonComponent],
      host: { class: "block h-96" },
      template: `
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
      `,
    })
    export class SampleComponent {}
    ```
  </Lang>
</CodeSample>

`<page-layout>` fills its parent (`h-full`): give the parent a definite height, here the host of the component.

## How it works [#how-it-works]

* **The root is a container.** `<page-layout>` carries `@container`, and the horizontal padding of the header and of the
  content switches at the `@md` **container** breakpoint (28 rem). What counts is the width of the column the page is in —
  next to a sidebar, a history panel or a preview — not the width of the window.
* **The header never shrinks.** It is at least 56 px high (`min-h-14`), wraps when its content does not fit, and keeps its
  hairline (`border-b`) whatever the content below does.
* **The content does not scroll by itself.** It takes what the header leaves (`flex-1 min-h-0`) and the view decides which
  of its parts scrolls, so the header stays put and the scrollbar sits where the user expects it.
* **Each piece is a plain directive.** `class` is merged over the shared classes (`tailwind-merge`), so a view can tune one
  of them — a taller header, a scrolling content — without losing the rest.

## Recipes [#recipes]

### Scroll one part of the content [#scroll-one-part-of-the-content]

<CodeSample id="page-layout-scroll" title="The list scrolls, the header stays">
  <Lang value="angular">
    ```ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { PageLayoutComponent, PageLayoutContentComponent, PageLayoutHeaderComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [PageLayoutComponent, PageLayoutHeaderComponent, PageLayoutContentComponent],
      host: { class: "block h-96" },
      template: `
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
      `,
    })
    export class SampleComponent {
      protected readonly items = Array.from({ length: 40 }, (_, i) => `Workspace ${i + 1}`);
    }
    ```
  </Lang>
</CodeSample>

`min-h-0 flex-1` lets the list shrink inside the column; without it the content grows with the list and the whole page
scrolls.

### A component that owns its root [#a-component-that-owns-its-root]

A component that already has a root of its own — its own `@container`, its own scrolling, a host class it cannot give up —
cannot be wrapped in `<page-layout>`. Write the header and the content as **attributes** on its elements instead:

```html
<div class="@container flex h-full min-h-0 flex-col">
  <div pageLayoutHeader>…</div>
  <div pageLayoutContent>…</div>
</div>
```

The nearest `@container` ancestor drives the `@md` padding, so that root must be one. `[page-layout-header]` and
`[page-layout-content]` are accepted too.

### Tune one piece [#tune-one-piece]

```html
<page-layout-header class="py-(--spacing-xs)">…</page-layout-header>
<page-layout-content class="[@media(max-height:48rem)]:flex-none">…</page-layout-content>
```

A class of the same Tailwind group replaces the shared one (`min-h-20` replaces `min-h-14`); any other is added.

### A page with no header [#a-page-with-no-header]

Leave `<page-layout-header>` out: the content keeps its padding and takes the whole frame.

## Options [#options]

The three directives take the same single input.

<TypeTable
  type="{
  class: { type: &#x22;string&#x22;, description: &#x22;Classes merged over the shared ones of the directive (`tailwind-merge`: one of the same group replaces it).&#x22; },
}"
/>

| Directive                    | Selectors                                                                                                       |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `PageLayoutComponent`        | `page-layout`, `pagelayout`, `PageLayout` (`exportAs: "pageLayout"`)                                            |
| `PageLayoutHeaderComponent`  | `page-layout-header`, `pagelayoutheader`, `PageLayoutHeader`, `[page-layout-header]`, `[pageLayoutHeader]`      |
| `PageLayoutContentComponent` | `page-layout-content`, `pagelayoutcontent`, `PageLayoutContent`, `[page-layout-content]`, `[pageLayoutContent]` |

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The padding never changes with the width">
    The `@md` rules read the nearest `@container` ancestor. With `<page-layout>` that is the root itself; with the attribute
    form (`<div pageLayoutHeader>`) the element that wraps the header and the content must carry `@container`. Without one,
    the rules never match and the compact padding stays.
  </Accordion>

  <Accordion title="The page is as tall as its content, or not tall at all">
    `<page-layout>` is `h-full`: it needs a parent with a definite height. A parent with only a `min-height`, such as a flex
    column without `flex-1`, gives it nothing to resolve against.
  </Accordion>

  <Accordion title="The whole page scrolls instead of the list">
    The content does not scroll by itself. Put `overflow-y-auto` on the part that should, with `min-h-0 flex-1` so that it can
    shrink inside the column.
  </Accordion>

  <Accordion title="A class of mine has no effect">
    `class` is merged with `tailwind-merge`: a class of the same group as a shared one replaces it, but only if it is written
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
