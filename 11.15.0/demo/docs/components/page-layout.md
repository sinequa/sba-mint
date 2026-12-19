# Page Layout

The frame of a page: a header bar and a content area, with the padding and the border between them decided in one place. The view injects the header and the content, so collections, workspaces, the agent builder and any page to come look alike — and a change of spacing later is a change here, not in every view.

```typescript
import { PageLayoutComponent, PageLayoutHeaderComponent, PageLayoutContentComponent } from "@sinequa/atomic-angular";
```

Three directives work together: `<page-layout>` is the column, `<page-layout-header>` the bar on top and `<page-layout-content>` what is left. They carry classes only — no template — so what goes inside stays the view's.

## Header and content

The layout fills its parent (`h-full`), so give the parent a height. The header holds the title and the main action of the page; the content holds the page.

<demo-page-layout-basic></demo-page-layout-basic>

```html
<div class="h-72">
  <page-layout>
    <page-layout-header>
      <span>Collections</span>
      <button>New collection</button>
    </page-layout-header>
    <page-layout-content>
      <h3>Collections</h3>
      <p>…</p>
    </page-layout-content>
  </page-layout>
</div>
```

## Padding follows the container

The root is a container (`@container`), and the horizontal padding switches at the `@md` **container** breakpoint (28&nbsp;rem). What counts is the width of the column the page is in — next to a sidebar, a history panel or a preview — not the width of the window.

<demo-page-layout-container></demo-page-layout-container>

```html
<div class="w-72"><page-layout>…</page-layout></div>
<div><page-layout>…</page-layout></div>
```

## Scrolling stays with the view

The content does not scroll by itself: the view decides which of its parts does, so the header stays put and the scrollbar sits where the user expects it. Put `overflow-y-auto` on that part (`min-h-0 flex-1` lets it shrink inside the column).

<demo-page-layout-scroll></demo-page-layout-scroll>

```html
<page-layout>
  <page-layout-header>…</page-layout-header>
  <page-layout-content>
    <ul class="min-h-0 flex-1 overflow-y-auto">…</ul>
  </page-layout-content>
</page-layout>
```

## Without a header

A view with no bar of its own keeps only the content and its padding.

<demo-page-layout-no-header></demo-page-layout-no-header>

```html
<page-layout>
  <page-layout-content>…</page-layout-content>
</page-layout>
```

## On the root of a component

A component that already owns its root — its own `@container`, its own scrolling — cannot be wrapped in `<page-layout>`. Write the header and the content as attributes on its elements instead. The nearest `@container` ancestor drives the `@md` padding, so the root must be one.

<demo-page-layout-attribute></demo-page-layout-attribute>

```html
<div class="@container flex h-full min-h-0 flex-col">
  <div pageLayoutHeader>…</div>
  <div pageLayoutContent>…</div>
</div>
```

## API Reference

### PageLayoutComponent

Selector: `page-layout, pagelayout, PageLayout`. `exportAs="pageLayout"`.

| Input   | Type     | Default | Description                         |
| ------- | -------- | ------- | ----------------------------------- |
| `class` | `string` | —       | Extra classes merged into the host. |

### PageLayoutHeaderComponent

Selector: `page-layout-header, pagelayoutheader, PageLayoutHeader, [page-layout-header], [pageLayoutHeader]`.

| Input   | Type     | Default | Description                         |
| ------- | -------- | ------- | ----------------------------------- |
| `class` | `string` | —       | Extra classes merged into the host. |

### PageLayoutContentComponent

Selector: `page-layout-content, pagelayoutcontent, PageLayoutContent, [page-layout-content], [pageLayoutContent]`.

| Input   | Type     | Default | Description                         |
| ------- | -------- | ------- | ----------------------------------- |
| `class` | `string` | —       | Extra classes merged into the host. |
