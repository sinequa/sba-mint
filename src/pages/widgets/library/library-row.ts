import { Component } from "@angular/core";

/**
 * One row of a library list. The page projects the main content, plus its buttons into `[actions]`.
 *
 * The title link of a row stretches over the whole row (a galactik `a[link]` carrying `after:absolute after:inset-0`), so the row is one
 * click target while the buttons, raised above it by `[actions]`, stay separate controls: no button
 * nested in a link.
 */
@Component({
  selector: "library-row",
  template: `
    <ng-content select="[handle]" />
    <div class="min-w-0 grow basis-64"><ng-content /></div>
    <div actions-slot class="relative z-1 ms-auto flex shrink-0 items-center"><ng-content select="[actions]" /></div>
  `,
  host: {
    class:
      "group relative flex min-w-0 max-w-full flex-wrap items-center gap-x-(--spacing-md) gap-y-(--spacing-3xs) rounded-(--radius-sm) px-(--spacing-xs) py-(--spacing-3xs) hover:bg-(--bg-primary-lightest) has-focus-visible:bg-(--bg-primary-lightest)"
  }
})
export class LibraryRowComponent {}
