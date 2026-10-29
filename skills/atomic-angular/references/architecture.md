# Architecture

```
@sinequa/atomic-angular  (business)  --consumes-->  @sinequa/galactik  (pure presentation)
         |
         +--> @sinequa/atomic (framework-agnostic client, talks to the Sinequa server)
```

## Rules

- `@sinequa/galactik`: presentation only, no business logic, never imports `@sinequa/atomic-angular`.
- `@sinequa/atomic-angular`: the only business layer. It composes galactik components; new code uses a galactik equivalent when one exists.
- `@sinequa/ui` (old atomic-ui) is retired. Published versions stay installable (1.x line, Angular 20); apps migrate to galactik. Never import it in a 2.x app.
- Entry points of atomic-angular: `@sinequa/atomic-angular` (main), `/charts` (Chart.js, optional peer), `/charts/heatmap` (matrix chart, optional peer), `/document-workspaces`, `/workspace-elements` (custom elements, optional `@angular/elements`). A symbol that none of them exports does not exist for a consumer: import only from these entry points and from `@sinequa/galactik`.
- The `elements` entry point of 1.x is not published in 2.x: use `/workspace-elements`.

## Where do I code this?

| Task | Layer |
| --- | --- |
| Button, input, dialog, menu, tabs, tooltip, token-styled component | galactik |
| Anything that reads a query, principal, user settings, app config, audit | atomic-angular |
| Raw HTTP to Sinequa | go through `@sinequa/atomic` via `injectAtomicClient()` (`atomic` skill), never `fetch`/`HttpClient` |

## Version lines

2.x (`latest`): Angular 22, `@sinequa/galactik`. 1.x (`lts`): Angular 20, `@sinequa/ui`, maintenance only. Do not mix a 1.x app with the 2.x peer set.

## Inject-function pattern

Logic shared by several visual containers is extracted into an "inject function": an ordinary function that calls `inject()`, takes `Signal` arguments, returns signals/computed, and is called in an injection context (field initializer).

```ts
export class MyComponent {
  readonly myInput = input("default");
  readonly stuff = injectSomething(this.myInput); // pass the signal itself, not its value
}
```

Exported ones: `injectRouteNavigation` (navbar tabs, usable for a sidebar or breadcrumb), `injectAdvancedFilters`, `injectAtomicClient`, `injectUserSettingsPatch`, workspaces composables (`injectSelection`, `injectTextSearch`, `injectWorkspaceFilter`, `injectWorkspaceMention`...), and `injectFloatingPanel` (galactik).
