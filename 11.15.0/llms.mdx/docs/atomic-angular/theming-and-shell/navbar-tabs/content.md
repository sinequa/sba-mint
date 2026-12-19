# Navbar Tabs (/atomic-angular/theming-and-shell/navbar-tabs)



`<navbar-tabs>` renders one tab per child route of a given router `path` — there is no tab list to pass in,
only a `data` object per route. The active tab tracks the current URL, and whatever doesn't fit collapses into
a "⋮" menu instead of clipping.

## Minimal example [#minimal-example]

<CodeSample id="navbar-tabs-basic" title="Tabs generated from a router config">
  <Lang value="angular">
    ```ts title="app.routes.ts"
    import { Routes } from "@angular/router";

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
    ```

    ```ts title="sample.component.ts"
    import { Component } from "@angular/core";
    import { NavbarTabsComponent } from "@sinequa/atomic-angular";

    @Component({
      selector: "sample-component",
      imports: [NavbarTabsComponent],
      // Tabs come from the "search" route's children above — nothing else to pass.
      template: `<navbar-tabs path="search" [showCount]="true" />`,
    })
    export class SampleComponent {}
    ```
  </Lang>
</CodeSample>

Renders nothing when `path` has no matching child routes in the router config.

## How it works [#how-it-works]

```mermaid
flowchart TD
    RouterConfig["Router config children of path"] -- read by --> InjectNav[injectRouteNavigation]
    InjectNav -- "tabs / currentPath / searchText" --> NavbarTabsComponent
    NavbarTabsComponent -- renders --> TabList
    TabList -- "one Tab per entry, overflowItem" --> Overflow[OverflowManagerDirective]
    Overflow -- count --> VisibleCount["visibleTabCount signal"]
    VisibleCount --> MoreTabs["moreTabs computed"]
    TabList -- "last item, overflowStop" --> MoreButton["ellipsis more button"]
    MoreButton -- opens --> MoreMenu["Menu moreTabsMenu"]
    MoreMenu -- lists --> MoreTabs
    TabList -- selectedTabChange --> OnSelectTab[onSelectTab]
    MoreMenu -- MenuItem click --> NavigateToTab[navigateToTab]
    OnSelectTab -- "path changed?" --> NavigateToTab
    NavigateToTab --> RouterNav["Router navigate"]
    RouterNav -- NavigationEnd --> InjectNav
```

Selection is a two-way `model` (`selectedTab`) kept in sync with `currentPath()` **one-way only** — an effect
pushes `currentPath()` into `selectedTab`, never the reverse — so a click (which updates `selectedTab` before
the URL actually changes) is not immediately overwritten by that same effect.

### Where the counts and the persisted-filters behavior come from [#where-the-counts-and-the-persisted-filters-behavior-come-from]

```mermaid
flowchart TD
    QueryParamsStore -- "text, tab" --> InjectNav[injectRouteNavigation]
    ApplicationService -- routerConfig --> InjectNav
    QueryService -- "result tabs, per-tab count" --> InjectNav
    InjectNav -- "tabs with count" --> NavbarTabsComponent
    AppStore -- "general features persistFiltersAcrossTabs" --> Persist["persistFiltersAcrossTabs computed"]
    Persist -- "merge vs replace" --> QueryParamsHandling[getQueryParamsHandling]
    NavbarTabsComponent -- "router navigate" --> Router
    Router -- "NavigationEnd" --> InjectNav
```

A tab shows no badge at all (not a `0` badge) unless its `queryName` matches the current result's query name;
it is disabled only once the matched count is exactly `0` — in the visible bar and in the overflow menu alike.

## Narrow containers: `collapse` [#narrow-containers-collapse]

When the tabs do not fit, the ones that do not go to the dropdown. On a container narrower than 28rem the tabs that are
not selected first keep their **icon alone** (their label stays for screen readers, the count badge stays visible), so more
of them fit before the rest moves to the dropdown. That is `collapse="unselected"`, the default. `collapse="never"` keeps
every label.

```html
<!-- the width is measured on this container: the page has to declare one -->
<div class="@container">
  <navbar-tabs path="search" />                    <!-- the tabs that are not selected fold to their icon under 28rem -->
  <navbar-tabs path="search" collapse="never" />   <!-- every tab keeps its label -->
</div>
```

Folding is a container query: without a `@container` ancestor nothing folds. A tab folds only if it starts with an icon (the
`icon` of its route's `data`): a tab with no icon keeps its label, whatever the width.

### Migrating from `noTruncate` [#migrating-from-notruncate]

`noTruncate` and `minTabWidth` were removed: tabs are never cut with an ellipsis any more, a label reduced to a few letters
said little. What used to be a truncated tab is now an icon, or goes to the dropdown.

### Truncated tabs: `[noTruncate]="false"` [#truncated-tabs-notruncatefalse]

The tabs were cut with an ellipsis. Now the ones that are not selected keep their icon on a narrow container, and what does not
fit goes to the dropdown.

```html
<!-- Before -->
<navbar-tabs path="search" [noTruncate]="false" />

<!-- Now: put the tabs in a @container, the default collapse="unselected" does the rest -->
<div class="@container">
  <navbar-tabs path="search" />
</div>
```

### A minimum width: `minTabWidth` [#a-minimum-width-mintabwidth]

There is no minimum width to set any more: a tab is as wide as its content, and a tab that folds is as wide as its icon.

```html
<!-- Before -->
<navbar-tabs path="search" [noTruncate]="false" minTabWidth="120px" />

<!-- Now: drop minTabWidth -->
<div class="@container">
  <navbar-tabs path="search" />
</div>
```

### Full labels: `[noTruncate]="true"` or nothing [#full-labels-notruncatetrue-or-nothing]

This was the default and it stays the look on a wide container. To keep every label on a narrow one as well, which is what the
tabs did before, opt out of folding.

```html
<!-- Before: the default, or the explicit value -->
<navbar-tabs path="search" />
<navbar-tabs path="search" [noTruncate]="true" />

<!-- Now: drop noTruncate, and keep every label on a narrow container with collapse="never" -->
<div class="@container">
  <navbar-tabs path="search" collapse="never" />
</div>
```

## Options [#options]

<TypeTable
  type="{
  path: {
    type: &#x22;string&#x22;,
    default: '&#x22;search&#x22;',
    description: &#x22;Router path segment whose child routes become tabs. Each child's data (display, wsQueryTab, icon, queryName) configures the tab.&#x22;,
  },
  variant: {
    type: '&#x22;primary&#x22; | &#x22;secondary&#x22; | &#x22;inner&#x22;',
    default: '&#x22;primary&#x22;',
    description: &#x22;Look of the strip. primary: tabs in a bordered pill strip. secondary: flat row, selected tab underlined, on a white background. inner: the same underline on a transparent background, for a strip inside a page. The two underline variants also use the larger 44px tab.&#x22;,
  },
  showCount: {
    type: &#x22;boolean&#x22;,
    default: &#x22;true&#x22;,
    description: &#x22;Shows a result-count badge per tab, matched by queryName/wsQueryTab. A tab with a matched count of exactly 0 is disabled.&#x22;,
  },
  collapse: {
    type: '&#x22;unselected&#x22; | &#x22;never&#x22;',
    default: '&#x22;unselected&#x22;',
    description: &#x22;In a container narrower than 28rem (it needs a @container ancestor, else nothing folds), a tab with an icon that is not the selected one keeps the icon alone, its label stays for screen readers: more tabs fit before the rest goes to the menu. never keeps every label.&#x22;,
  },
  ariaLabel: {
    type: &#x22;string | undefined&#x22;,
    description: 'Accessible name of the tab list. Defaults to the translated &#x22;navbarTabs.tabs&#x22; — override when a page holds several tab lists.',
  },
}"
/>

No outputs — tab activation navigates through the Angular `Router` directly.

## Pitfalls [#pitfalls]

<Accordions>
  <Accordion title="The overflow ('⋮') button doesn't respond to arrow keys the way the tabs do">
    Expected: `Tabs`/`TabList`/`Tab` (`@sinequa/galactik`) delegate ARIA roles, keyboard navigation and roving
    `tabindex` to `@angular/aria/tabs` via `hostDirectives` — but the "more" button is deliberately never
    registered as a `Tab`, so it does not participate in arrow-key navigation between tabs. It is still reachable:
    it is the last child of `TabList` (inside the same pill, not floating beside it) and opens its menu on click,
    Enter or Space.
  </Accordion>

  <Accordion title="My tabs keep their labels on a narrow container, or a tab loses its label where I did not expect">
    Folding is a container query and needs a `@container` ancestor (the width of the window does not count): without one,
    nothing folds. It only touches a tab that starts with an icon, so a tab whose route has no `data.icon` always keeps its
    label. To keep every label on purpose, set `collapse="never"`.
  </Accordion>

  <Accordion title="A tab shows a '0' badge instead of no badge at all">
    That only happens when its `queryName`/`wsQueryTab` genuinely matches the current result and the matched count
    is `0` — which also disables it. If you expected no badge instead, check the tab's `data.queryName` against
    the query the result actually came from; a mismatch shows no badge (not a `0` one), so a `0` badge is never a
    false positive.
  </Accordion>

  <Accordion title="Filters/sort disappear after switching tabs">
    Depends on the app-wide `general.features.persistFiltersAcrossTabs` flag. When it is off (the default), tab
    navigation replaces the query params from scratch — filters, sort, selected id and page are explicitly cleared. The search
    text (`q`) and the collection (`b`) are kept, so switching tab from a collection page stays within that collection.
    Turn the flag on to merge instead, keeping every param across a tab change.
  </Accordion>
</Accordions>

## What's next [#whats-next]

<Cards>
  <Card title="Theme" href="/atomic-angular/theming-and-shell/theme">
    Register and apply a color theme, the other piece of the application shell.
  </Card>
</Cards>
