---
title: Navbar Tabs
sidebar_class_name: update
---

The `NavbarTabs` component renders a tab bar generated from the Angular Router configuration: each child route of a given `path` becomes a tab. The active tab stays in sync with the current URL, and tabs that don't fit the available width automatically collapse into a "⋮" dropdown menu instead of being clipped.

## Features

- **Tabs from the router config** — no manual tab list: every non-wildcard child route of `path` becomes a tab, configured through that route's `data` (`display`, `wsQueryTab`, `icon`, `queryName`).
- **URL-driven selection** — the active tab is derived from the current URL (and falls back to the `QueryParamsStore` tab, then `"all"`), so navigation triggered elsewhere in the app (not just a click on a tab) is reflected correctly.
- **Automatic overflow** — tabs that don't fit collapse into a dropdown behind a "⋮" button. The button is rendered as the last item of the tab list itself, so it visually belongs to the same pill as the tabs instead of floating next to it.
- **Optional result-count badges** (`showCount`) — pulled from the current query result, matched by `queryName`/`wsQueryTab`. A tab whose count is exactly `0` is disabled, in the tab bar and in the overflow ("⋮") menu alike.
- **Two label modes** — `noTruncate` (default `true`) keeps labels at their natural width and lets non-fitting tabs overflow into the menu. Set it to `false` to truncate labels with an ellipsis instead: each tab then gets a fixed width (`basis-50`, i.e. `12.5rem`) and can shrink down to a minimum width (automatic, or an explicit `minTabWidth`).
- **Icon-only collapse** (truncate mode only) — below a width threshold, an icon tab hides its label instead of showing a clipped sliver, while keeping the tab's line height stable.
- **Query params handling** — preserves the current search text on tab change; either merges with the existing filters/sort/pagination or replaces them, depending on the app's `persistFiltersAcrossTabs` feature flag.
- Renders nothing when the router config has no matching child routes for `path`.

## Usage

```ts title="sample.component.ts"
import { Routes } from "@angular/router";
import { NavbarTabsComponent } from "@sinequa/atomic-angular";

export const routes: Routes = [
  {
    path: "search",
    children: [
      { path: "all", data: { display: "All", wsQueryTab: "all", icon: "far fa-globe" } },
      { path: "documents", data: { display: "Documents", wsQueryTab: "documents", icon: "far fa-file-alt", queryName: "documents-query" } },
      { path: "people", data: { display: "People", wsQueryTab: "people", icon: "far fa-user" } },
    ],
  },
];

@Component({
    selector: "sample-component",
    imports: [NavbarTabsComponent],
    template: `
    <navbar-tabs path="search" [showCount]="true" />
    `,
}) export class SampleComponent {
    // Tabs are generated from the "search" route's children above —
    // no tab list is passed to the component directly.
}
```

## API Reference

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `path` | `string` | `"search"` | Router path segment whose child routes become tabs. Each child's `data` (`display`, `wsQueryTab`, `icon`, `queryName`) configures the corresponding tab. |
| `showCount` | `boolean` | `true` | Shows a result-count badge on each tab, matched against the current query result by `queryName`/`wsQueryTab`. A tab whose count is exactly `0` is disabled. |
| `noTruncate` | `boolean` | `true` | When `true`, labels are never clipped — tabs that don't fit collapse into the "⋮" menu instead. Set to `false` to truncate overflowing labels with an ellipsis inside a fixed-width tab. |
| `minTabWidth` | `string \| undefined` | `undefined` | Explicit minimum width (CSS value, applied via the `--tab-min-width` custom property) for a tab in truncate mode (`[noTruncate]="false"`). Overrides the automatic minimum (icon + padding, or a few characters + ellipsis for text-only tabs). |
| `class` | `string \| undefined` | `undefined` | Extra classes applied to the host. |

_No outputs — tab activation navigates through the Angular `Router` directly; there is nothing to subscribe to._

## Schemas

### Component Interaction

```mermaid
flowchart TD
    RouterConfig["Router config — children of `path`"] -- read by --> InjectNav[injectRouteNavigation]
    InjectNav -- "tabs() / currentPath() / searchText()" --> NavbarTabsComponent
    NavbarTabsComponent -- renders --> TabList
    TabList -- "one Tab per entry, overflowItem" --> Overflow[OverflowManagerDirective]
    Overflow -- count --> VisibleCount["visibleTabCount signal"]
    VisibleCount -- "tabs().slice(visibleTabCount)" --> MoreTabs["moreTabs() computed"]
    TabList -- "last item, overflowStop" --> MoreButton["'⋮' more button"]
    MoreButton -- opens --> MoreMenu["Menu (moreTabsMenu)"]
    MoreMenu -- lists --> MoreTabs
    TabList -- "selectedTabChange" --> OnSelectTab[onSelectTab]
    MoreMenu -- "MenuItem click" --> NavigateToTab[navigateToTab]
    OnSelectTab -- "path changed?" --> NavigateToTab
    NavigateToTab --> RouterNav["Router.navigate()"]
    RouterNav -- NavigationEnd --> InjectNav
```

### Store Interaction

```mermaid
flowchart TD
    QueryParamsStore -- "text, tab" --> InjectNav[injectRouteNavigation]
    ApplicationService -- "routerConfig()" --> InjectNav
    QueryService -- "result().tabs — per-tab count" --> InjectNav
    InjectNav -- "tabs() with count" --> NavbarTabsComponent
    AppStore -- "general().features.persistFiltersAcrossTabs" --> Persist["persistFiltersAcrossTabs computed"]
    Persist -- "merge vs replace" --> QueryParamsHandling[getQueryParamsHandling]
    NavbarTabsComponent -- "router.navigate(routerLink, queryParams, queryParamsHandling)" --> Router
    Router -- "NavigationEnd → urlAfterRedirects" --> InjectNav
```

## Notes

- The "more" button (`overflowStop`) is the last child of `TabList`, not a sibling of `Tabs` — this puts it inside the same pill (background/border/rounded corners) that `TabList` renders for the tabs, instead of appearing detached next to them.
- `Tabs`/`TabList`/`Tab` (`@sinequa/galactik`) are attribute directives with no template of their own: they delegate ARIA roles, keyboard navigation and roving `tabindex` to `@angular/aria/tabs` via `hostDirectives`. The "more" button is never registered as a `Tab`, so it doesn't participate in arrow-key navigation between tabs.
- Selection is a two-way `model` (`selectedTab`) kept in sync with `currentPath()` **one-way** — an effect pushes `currentPath()` into `selectedTab`, never the reverse — so a click (which updates `selectedTab` before the URL changes) isn't immediately overwritten by that same effect.
- A tab shows no badge (not a `0` badge) unless its `queryName` matches the current result's `queryName`; it is disabled only when the matched count is exactly `0`.
- The icon-only collapse and the fixed tab width/minimum only apply in truncate mode (`[noTruncate]="false"`) — in the default mode, tabs stay content-sized with no minimum width.
