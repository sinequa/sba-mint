# Navbar Tabs

A ready-made navigation component powered by the `injectRouteNavigation` composable. It reads the Angular router configuration and stays in sync automatically — clicking a tab updates the active route and the component reacts to it.

## Imports

```ts
import { NavbarTabsComponent, injectRouteNavigation } from "@sinequa/atomic-angular";
```

## Live demo

The fully-wired example — navbar + `<router-outlet />` driven by the Angular router — lives on its own page so it can host nested child routes without conflicting with the docs page. Open [**/demo-search**](/demo-search) to interact with it: clicking a tab updates the URL and the component reacts to the active route.

```html
<div class="flex flex-col">
  <navbar-tabs path="demo-search" />
  <router-outlet />
</div>
```

## How it works — shared composable

The component calls `injectRouteNavigation(path, showCount)` during its field initialization. Each call creates independent signal instances that read from the Angular router config and the `QueryParamsStore`, so the same composable can drive any other navigation container.

```typescript
// navbar-tabs.component.ts
export class NavbarTabsComponent {
  readonly path      = input("search");
  readonly showCount = input(true, { transform: booleanAttribute });

  readonly nav = injectRouteNavigation(this.path, this.showCount);
  // nav.tabs()        → NavRouteTab[]  — all tabs from router config
  // nav.currentPath() → string         — active child route segment
  // nav.searchText()  → string         — current query text
}

```

## Route configuration

Both components read their items from the Angular router. Each child route under the base `path` declares its display data in a `data` object.

```typescript
// app.routes.ts
{
  path: "search",
  loadComponent: () => import("./search-shell.component"),
  children: [
    {
      path: "all",
      component: SearchAllComponent,
      data: { display: "All", wsQueryTab: "all", icon: "far fa-globe" }
    },
    {
      path: "documents",
      component: SearchDocumentsComponent,
      data: { display: "Documents", wsQueryTab: "documents", icon: "far fa-file-alt", queryName: "documents-query" }
    },
    {
      path: "people",
      component: SearchPeopleComponent,
      data: { display: "People", wsQueryTab: "people", icon: "far fa-user" }
    },
    { path: "", redirectTo: "all", pathMatch: "full" },
    { path: "**", redirectTo: "all" }
  ]
}
```

## `navbar-tabs` inputs

Use `path` to point the component to the right route tree. Disable `showCount` if tab search is not configured in the administration panel.

```html
<!-- Basic usage — reads routes under path="search" (default) -->
<navbar-tabs />

<!-- Custom base path -->
<navbar-tabs path="my-search" />

<!-- Hide tab counts (when tabSearch is not enabled in the admin panel) -->
<navbar-tabs [showCount]="false" />

<!-- Custom host CSS class -->
<navbar-tabs class="bg-sage-50 px-2" />
```

## Overflow behavior

When the available width is insufficient to display all tabs, the overflowing ones collapse into an ellipsis (`⋮`) dropdown menu. Drag the slider to change the container width and watch the overflow directive collapse the tabs that no longer fit.

<demo-navbar-tabs-overflow></demo-navbar-tabs-overflow>

```html
<!-- Constrain the container width to trigger overflow collapse -->
<div [style.width.px]="width()">
  <navbar-tabs path="search" class="bg-sage-50 px-2" />
</div>
```

## Narrow container — `collapse`

When the tabs do not fit, the ones that do not go to the dropdown. On a container narrower than 28rem, the tabs that are not selected first keep their icon alone (their label stays for screen readers), so more of them fit: that is `collapse="unselected"`, the default. It needs a `@container` ancestor; without one nothing folds. `collapse="never"` keeps every label. Drag the slider to compare both at the same width.

<demo-navbar-tabs-collapse></demo-navbar-tabs-collapse>

```html
<div class="@container">
  <!-- Default: the tabs that are not selected keep their icon under 28rem -->
  <navbar-tabs />

  <!-- Every tab keeps its label, the ones that do not fit move to the dropdown -->
  <navbar-tabs collapse="never" />
</div>
```

## Migrating from `noTruncate="false"`

`noTruncate` and `minTabWidth` are gone: tabs are never truncated with an ellipsis any more, a label cut to a few letters said little. What used to be a truncated tab is now an icon, or goes to the dropdown.

### Truncated tabs: `[noTruncate]="false"`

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

### A minimum width: `minTabWidth`

There is no minimum width to set any more: a tab is as wide as its content, and a tab that folds is as wide as its icon.

```html
<!-- Before -->
<navbar-tabs path="search" [noTruncate]="false" minTabWidth="120px" />

<!-- Now: drop minTabWidth -->
<div class="@container">
  <navbar-tabs path="search" />
</div>
```

### Full labels: `[noTruncate]="true"` or nothing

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

A tab folds only if it starts with an icon (`data: { icon }` of its route): a tab with no icon keeps its label, whatever the width.

## Custom navigation component

Import `injectRouteNavigation` directly to build any navigation UI without duplicating logic. The function accepts two signals and returns three computed signals.

```typescript
import { Component, input, booleanAttribute } from "@angular/core";
import { RouterLink } from "@angular/router";
import { injectRouteNavigation } from "@sinequa/atomic-angular";

@Component({
  selector: "my-nav",
  standalone: true,
  imports: [RouterLink],
  template: `
    <nav>
      @for (tab of nav.tabs(); track tab.path) {
        <a
          [routerLink]="[tab.routerLink]"
          [queryParams]="{ q: nav.searchText(), t: tab.wsQueryTab }"
          [class.active]="nav.currentPath() === tab.path">
          {{ tab.display }}
        </a>
      }
    </nav>
  `
})
export class MyNavComponent {
  readonly path      = input("search");
  readonly showCount = input(false, { transform: booleanAttribute });

  readonly nav = injectRouteNavigation(this.path, this.showCount);
}
```

## API reference

### navbar-tabs

| Input       | Type                      | Default        | Description                                                                                                                                                                                      |
| ----------- | ------------------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `path`      | `string`                  | `"search"`     | Base route segment whose children are surfaced as tabs.                                                                                                                                          |
| `showCount` | `boolean`                 | `true`         | Display result counts next to each tab. Disable when tab search is not configured.                                                                                                               |
| `collapse`  | `'unselected' \| 'never'` | `'unselected'` | In a container narrower than 28rem (needs a `@container` ancestor), a tab with an icon that is not selected keeps the icon alone; its label stays for screen readers. `never` keeps every label. |
| `variant`   | `"primary" \| "secondary" \| "inner"` | `"primary"` | Look of the strip: `primary` = bordered pill strip, `secondary` = flat row with the selected tab underlined, `inner` = same underline on a transparent background (strip inside a page). |
| `ariaLabel` | `string` | — | Accessible name of the tab list. Defaults to the translated `navbarTabs.tabs`. |
| `class`     | `string` | — | Extra classes on the host. |

### injectRouteNavigation(path, showCount)

Returns a small read-only object with three signals:

| Signal          | Type            | Description                                                |
| --------------- | --------------- | ---------------------------------------------------------- |
| `tabs()`        | `NavRouteTab[]` | All child routes under `path`, mapped to display metadata. |
| `currentPath()` | `string`        | Active child route segment.                                |
| `searchText()`  | `string`        | Current query text from the `QueryParamsStore`.            |
