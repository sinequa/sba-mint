# Components: navigation, lists, display, layout

Tabs, Sidebar, lists, display atoms, resizable panels, breakpoint service. Checked against the package sources.

## Contents

- Class to import and tag to write
- Tabs
- Sidebar
- Lists: List, Tree, RowGrid, RowFeed
- Display: Tag, TagRemove, Badge, Bullet, Kbd, Avatar
- Resizable panels
- Services and helpers
- Name collisions with @sinequa/ui

## Class to import and tag to write

Import the class in the `imports` array, write the tag or selector in the template.

| Class to import | Tag / selector in the template |
| --- | --- |
| `TabsComponent`, `TabListComponent`, `TabComponent`, `TabPanelComponent` | `<Tabs>`, `<TabList>`, `<Tab>`, `<TabPanel>` (PascalCase only) |
| `SidebarComponent` | `<Sidebar>` (PascalCase only; exportAs `sidebar`) |
| `SidebarHeaderDirective`, `SidebarContentDirective`, `SidebarFooterDirective` | `[sidebarHeader]`, `[sidebarContent]`, `[sidebarFooter]` |
| `SidebarGroupDirective`, `SidebarGroupLabelDirective` | `[sidebarGroup]`, `[sidebarGroupLabel]` |
| `SidebarItemDirective`, `SidebarItemLabelDirective` | `a[sidebarItem]` or `button[sidebarItem]`, `[sidebarItemLabel]` |
| `SidebarInsetDirective`, `SidebarTriggerDirective` | `[sidebarInset]`, `button[sidebarTrigger]` |
| `ListComponent` | `<List>` or `<list>` (exportAs `list`) |
| `ListItemComponent`, `ListItemTextComponent`, `ListItemActionComponent`, `ListItemChevronComponent`, `ListItemExpanderComponent` | `<ListItem>`, `<ListItemText>`, `<ListItemAction>`, `<ListItemChevron>`, `<ListItemExpander>` (kebab-case also works: `list-item`...) |
| `ListItemLeftDirective`, `ListItemIconDirective`, `ListItemAvatarDirective` | `<ListItemLeft>`, `<ListItemIcon>`, `<ListItemAvatar>` |
| `TreeComponent`, `TreeItemComponent`, `TreeItemExpanderComponent`, `TreeItemGroupComponent` | `<Tree>`, `<TreeItem>`, `<TreeItemExpander>`, `ng-template[TreeItemGroup]` |
| `RowGridComponent`, `RowFeedComponent` | `<row-grid>` / `<RowGrid>`, `<row-feed>` / `<RowFeed>` |
| `TagComponent`, `TagRemoveComponent` | `<tag>` / `<Tag>`, `<tag-remove>` / `<TagRemove>` |
| `BadgeComponent`, `BulletComponent` | `<badge>`, `<bullet>` (PascalCase also works) |
| `KbdComponent`, `KbdGroupComponent` | `<kbd>`, `<kbd-group>` / `<KbdGroup>` |
| `AvatarComponent`, `AvatarImageComponent`, `AvatarFallbackComponent` | `<avatar>`, `<AvatarImage>`, `<AvatarFallback>` |
| `ResizablePanelGroupComponent`, `ResizablePanelComponent`, `ResizableHandleComponent` | `<resizable-panel-group>`, `<resizable-panel>`, `<resizable-handle>` (PascalCase also works) |
| `SortableDirective`, `SortableItemDirective` | `[sortable]` on the list, `[sortableItem]` on each element (see "Sortable lists") |
| `BreakpointObserverService` | service: `inject(BreakpointObserverService)` |
| icons | `XxxIcon` classes, tags like `<check-icon />` (see `icons.md`) |


## Tabs

`Tabs` > `TabList` > `Tab`, then `TabPanel`s. Built on `@angular/aria/tabs`.

```html
<Tabs class="flex flex-col">
  <TabList selectedTab="overview">
    <Tab value="overview">Overview</Tab>
    <Tab value="activity">Activity</Tab>
  </TabList>
  <div class="p-(--spacing-md)">
    <TabPanel value="overview">...</TabPanel>
    <TabPanel value="activity">...</TabPanel>
  </div>
</Tabs>
```

- `Tabs` applies no layout classes: always add `class="flex flex-col"` (list above panels) or `flex flex-row` (vertical tabs, with `orientation="vertical"` on `TabList`).
- `TabList`: `variant` `primary` (default) | `secondary` | `inner`; `selectedTab` (model of the selected tab value: initial tab, then `[(selectedTab)]` two-way; output `selectedTabChange` emits the new value, on user changes only: a parent writing the signal, for example a Sidebar button, does not emit), `selectionMode` `follow` (default, focus activates) | `explicit` (Space/Enter activates; use when activation is expensive), `orientation`, `softDisabled`. Output `selectedTabChange`.
- `Tab`: `value`, `variant`, `size` (default `md`), `noTruncate`, `class`. `TabPanel`: `value`, `preserveContent` (boolean, default `false`; write `[preserveContent]="true"`: the bare attribute `<TabPanel preserveContent>` fails type-checking, TS2322 string to boolean; it keeps the panel mounted, only hidden, while inactive: use it for forms that must keep what the user typed; verified, an inactive panel without it is removed from the DOM), `tabindex` (the panel is itself a tab stop before its content: put `tabindex="-1"` when it holds a form or other focusable controls; verified: without it the Tab order is tab, then the panel, then the first field).
- Do not set ARIA attributes by hand on these elements: `@angular/aria/tabs` manages `role`, `aria-controls`, `aria-labelledby`, `aria-orientation` and the roving `tabindex`.

## Sidebar

Application navigation: collapsible to icons on desktop, a native-dialog drawer (Sheet) below 768px, same projected content in both. Selector `Sidebar` only (PascalCase), exportAs `sidebar`.

- `Sidebar` inputs: `collapsed` (model, `[(collapsed)]`), `side` `left` (default) | `right`, `variant` `sidebar` (default) | `floating` | `inset`, `aria-label`, `class`.
- Slots (attributes): `[sidebarHeader]`, `[sidebarContent]`, `[sidebarGroup]`, `[sidebarGroupLabel]`, `a|button[sidebarItem]` (input `disabled`), `[sidebarItemLabel]`, `[sidebarFooter]`, `[sidebarInset]` (on the main content wrapper), `button[sidebarTrigger]` (inputs `aria-label`, `sidebar`).
- Imports: `SidebarComponent`, `SidebarHeaderDirective`, `SidebarContentDirective`, `SidebarGroupDirective`, `SidebarGroupLabelDirective`, `SidebarItemDirective`, `SidebarItemLabelDirective`, `SidebarFooterDirective`, `SidebarInsetDirective`, `SidebarTriggerDirective`.
- Mobile (below 768px, `BreakpointObserverService.isMobile()`): `Sidebar` renders its whole content, `sidebarTrigger` included, inside a `Sheet` drawer (`size="full"`) that starts closed. A trigger placed inside `sidebarHeader` therefore cannot open it (it is not even in the DOM while the drawer is closed; verified in a real build on 2026-10-28); it can only close the open drawer. A **second trigger outside the `<Sidebar>` is required**: `<button sidebarTrigger [sidebar]="sidebar" class="md:hidden" aria-label="Open navigation">` with `<Sidebar #sidebar="sidebar">` (the trigger toggles; `aria-expanded` follows the drawer). The `aria-label` of `Sidebar` is the only accessible name of the drawer (no default: always set it), as a property binding: `<Sidebar [aria-label]="'Main navigation'">`. A static attribute is also left on the role-less host element and axe reports it as `region` (verified: gone with the binding, name still on the desktop `aside` and on the mobile dialog). `collapsed` only applies on desktop. Choosing an item does not close the drawer: without a router call `sidebar.isMobile() && sidebar.close()` in the item `(click)` (`SidebarComponent` exposes `open()`, `close()`, `toggle()`, `expanded()`, `isMobile()`; verified).
- Name both triggers with `[aria-label]="..."` or a static `aria-label`, never `[attr.aria-label]`: `aria-label` is an input of `sidebarTrigger` written by a host binding, so the attribute form leaves the button without a name (axe `button-name`, critical; verified on both triggers, before and after).
- `button[sidebarTrigger]` has no style of its own (a bare native button): import `ButtonComponent` and write `variant="tertiary" [iconOnly]="true"`. Then, in that same template, every `button[sidebarItem]` also matches the Button directive and gets the primary fill (light text on a dark chip, about 1.7:1 on the idle item): add `variant="none"` to each `button[sidebarItem]` (verified; `a[sidebarItem]` is not affected), or keep the Sidebar in a component that does not import `ButtonComponent`.
- Same need on desktop for `variant="floating"` and `"inset"`: when collapsed the panel slides off-screen and becomes `inert` (`aside[inert]`, trigger at a negative x; verified), so a trigger inside it cannot re-open it. Only `variant="sidebar"` collapses to an icon rail that keeps its own trigger usable.
- Icon-only labels: hide text with `group-data-[collapsed=true]:sr-only`.
- Width variables `--sidebar-width` and `--sidebar-width-icon` must be set on the `Sidebar` host itself (or an ancestor), not on a descendant.
- Leave `aria-current` to the router (`routerLinkActive`). A Menu, Popover or Dialog projected inside the sidebar opens correctly out into the page.

## Lists

- **List** (`List` / `list`, built on `@angular/aria/listbox`): `variant` `list-content` (default) | `list-navigation` | `list-menu`, `size` `small` (default) | `medium`; Listbox inputs `value` (model, always an array `V[]` even in single mode), `multi`, `selectionMode` `follow` (default) | `explicit` (use with `multi` when rows carry actions), `orientation`, `wrap`, `disabled`, `readonly`, `softDisabled`, `focusMode`, `typeaheadDelay`; output `valueChange`. Rows: `ListItem` (`value` is required on every item, `depth`, `disabled`, `variant`, `size`) with `ListItemText` (`subtext`), `ListItemLeft`, `ListItemIcon`, `ListItemAvatar`, `ListItemChevron`, `ListItemExpander` (`expanded`, `ariaLabel`), `ListItemAction`.
  - `ListItemAction` inputs: `ariaLabel` (plain name), `keys` (default `["Delete"]`), `shortcut`, `description` (sentence containing `shortcut`, linked by `aria-describedby`), `disabled`. It is not focusable (the row is the listbox option): the key triggers it. One action per row; for several focusable controls in a row use RowGrid. Call `event.stopPropagation()` in its click handler so the row selection does not toggle. Translate `description`.
  - Row heights are fixed estimates: keep custom templates at the row height.
- **Tree** (`Tree`, `TreeItem`, `TreeItemExpander`, `ng-template[TreeItemGroup]`): the parent is passed explicitly.

```html
<Tree #tree="tree">
  @for (c of categories(); track c.id) {
    <TreeItem #catItem="treeItem" [parent]="tree.ref" [value]="c.id"><TreeItemExpander />{{ c.label }}</TreeItem>
    <ng-template TreeItemGroup [ownedBy]="catItem.ref" #group="treeItemGroup">
      @for (leaf of c.items; track leaf.id) { <TreeItem [parent]="group.ref" [value]="leaf.id">{{ leaf.label }}</TreeItem> }
    </ng-template>
  }
</Tree>
```

- **RowGrid** (`row-grid`, a keyboard grid) and **RowFeed** (`row-feed`, `role="feed"` of articles): lists of rich rows/cards, one `<ng-template let-item let-index="index">` per row. Inputs: `items` (required), `ariaLabel` (plain name, `[ariaLabel]="'Results'"`), `ariaRowCount`, `trackBy`, `rowsBeforeEnd` (2), `gridClass`, `cellClass`; outputs `rowActivate` (Enter on a row), `endApproached` (focus reached the last rows: load more, since a scroll sentinel never fires for keyboard users); RowFeed also `busy`. Use RowFeed for cards (a grid without headers reads as a layout table), RowGrid when a row holds several focusable controls.
- There is no Table component: use a native `<table>` styled with tokens for tabular data.

## Display

- **Tag** (`tag`): static label, not clickable, not removable. `variant` `primary` (soft fill, default) | `secondary` (outline), `scheme` (12 values, default `sage`), `size` `xs|sm|md` (default `md`; aliases `xsmall|small|medium`). For removable tags use `Autocomplete` or `TagInput`; `TagRemoveComponent` (`tag-remove`: required `aria-label`, `disabled`, output `removed`) is the building block.
- **Badge** (`badge`): counter or status on another element. `variant` `number` (default) | `icon` (square, one icon child; add `aria-label`, it then gets `role="img"`), `fill` `primary` (solid, default) | `secondary` (tonal), `scheme`, `size` `xs|sm|md` (default `sm`), `aria-label`. Badge `variant` and Tag `variant` mean different things. A badge carries no positioning: place it yourself.
- **Bullet** (`bullet`): colour dot. `scheme`, `fill` `primary|secondary`, `size` `xs` (8px) | `sm` (12px) | `md` (18px, default), `pulse`, `aria-label`. Never colour alone: pair with a text label or an `aria-label`. Do not combine `pulse` with `animate-pulse`.
- **Kbd** (`kbd`) and **KbdGroup**: `size` `xs|sm|md` (default `sm`). Write the keys in real `<kbd>` elements; for a combination put the accessible name on the group and mark each key and separator `aria-hidden="true"`.
- **Avatar** (`avatar`): `size` `xsmall|small|medium|large` (default `large`; `large` is 44px and **the biggest there is**: no larger "profile" size exists, so a profile form shows a 44px avatar), `fill` `primary|secondary`, `scheme`. Do not stretch it with `h-*`/`w-*` classes: the initials keep their size. If the design needs a bigger one, say so in your report. Children `<AvatarImage src alt>` and `<AvatarFallback>JD</AvatarFallback>` (the parent switches to the fallback when the image fails; the fallback inherits size, fill, scheme).

## Resizable panels

```html
<resizable-panel-group direction="horizontal" autoSaveId="results" class="h-dvh">
  <resizable-panel [defaultSize]="30" [minSize]="20">...</resizable-panel>
  <resizable-handle [withHandle]="true" aria-label="Resize results list" />
  <resizable-panel [defaultSize]="70">...</resizable-panel>
</resizable-panel-group>
```

- Group: `direction` `horizontal` (default) | `vertical`, `autoSaveId` (persists the layout in `localStorage`), output `layout` (`number[]`, fires on every pointer move: do not run heavy work in it). Panel: `defaultSize` (50), `minSize` (0), `maxSize` (100), all percentages. Handle: `withHandle`, `aria-label` (default "Resize panels": give each handle its own when there are several; translate it).
- One handle between every two panels, in document order. The group needs a measurable size (a parent with a height), otherwise dragging does nothing.

## Services and helpers

- **BreakpointObserverService** (`inject(...)`): `isMobile()` signal, true below 768px (the exact negation of Tailwind `md`), measured in the constructor, false under SSR. Prefer a Tailwind `md:` variant for pure layout; use the service to choose a component, a placement or a size (for example a Sheet instead of a side panel).
- **isApplePlatform()**: true on macOS, iPadOS, iOS: use it to adapt a displayed shortcut hint, never to restrict a key.

## Name collisions with @sinequa/ui

The legacy `@sinequa/ui` exports components with the same names or selectors: `Button`, `Checkbox`, `Radio`, `Switch`, `Input`, `Tabs`, `ListItem`, `Popover`/`Dropdown`, `Dialog`, `Sheet`, `Resizable*`, `[tooltip]`. Never import both in one template or component; always check the import path is `@sinequa/galactik`.

## Sortable lists

`[sortable]="items"` on the list, `#s="sortable"`, `(reorder)="items.set($event)"`, and `@for (item of s.items(); track item) { <li [sortableItem]="item" tabindex="0"> }`. The directive owns the gesture (browser drag and drop, no `@angular/cdk`; Alt + ↑/↓ on a focused item), not the data: it emits the new order, the consumer keeps and saves the list.

- Render from `s.items()` (the order shown: it follows the pointer while an item is dragged), and `track` the item itself: the elements are moved, not recreated, so they slide and keep the focus. `track $index` makes them jump.
- The dragged element carries `data-dragging`: style the placeholder with `data-dragging:border-dashed data-dragging:*:invisible`. A tilted copy (3°, -3° going up) follows the pointer, in the top layer; it settles in its slot on drop. `prefers-reduced-motion` turns the animations off.
- `(reorder)` fires on a drop that changes the order and on a keyboard move, never for an abandoned drag. For a server save, adopt the order in the handler and put the previous one back on failure.
- Nothing is translated: `[sortableAnnounce]="(item, position, total) => string"` is the sentence read after a keyboard move, silent without it. `[sortableDisabled]` turns the whole list off, `[sortableItemDisabled]` one item (it is not moved by the user, the others are free and may pass it); a disabled item carries `data-disabled`.
- No way to reorder on a touch screen that starts no native drag.
