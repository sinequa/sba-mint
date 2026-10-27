import { Component, input, output } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";
import { ShortcutDirective } from "@sinequa/atomic-angular";
import type { PageZone } from "../core/composables/page-zones";

/**
 * Skip-link bar for the zones of a page (WCAG 2.4.1).
 *
 * These buttons ARE the direct keyboard access to a zone: reached by Tab, revealed on focus. The zones
 * themselves are cycled with F6 / Shift+F6, so a zone does not need a combination of its own — only one
 * whose destination is not page-specific does, like a search field, and it declares it through `combo`.
 *
 * Render it ONCE per page, above any responsive branches: the zone ids live inside the branches, but
 * only one branch is ever instantiated, so duplicating the bar would duplicate the ids.
 */
@Component({
  selector: "page-zone-skip-links",
  imports: [TranslocoPipe, ShortcutDirective],
  // A <button>, not an <a href="#id">: the application uses hash routing (withHashLocation()), so a
  // fragment would trigger a navigation — and a ctrl+click on an anchor would navigate even with
  // preventDefault.
  //
  // The <ul>/<li> keep no class: Tailwind's preflight zeroes their margins and list-style, and the
  // buttons are `position: absolute` until focused, so the list collapses to nothing on its own.
  // `display: contents` is NOT an option — Chrome then drops the list role, and with it the aria-label.
  //
  // Deliberately no <nav>: a page already holds navigation landmarks, and one more would drown the
  // list of regions rather than help.
  template: `
    <ul [attr.aria-label]="'pageZones.skipTo' | transloco">
      @for (zone of zones(); track zone.id) {
        <li>
          <button
            type="button"
            class="sr-only focus:not-sr-only focus:[clip:auto] focus:fixed focus:start-1/2 focus:top-0 focus:-translate-x-1/2 focus:z-50 focus:rounded-t-none focus:rounded-b-(--radius-sm) focus:bg-(--bg-neutral-white) focus:px-4 focus:py-2 focus:text-(--font-primary-base) focus:outline-2 focus:outline-(--stroke-focus) focus:outline-solid"
            [keyShortcut]="zone.combo ?? ''"
            [shortcutDisabled]="!zone.combo"
            [shortcutLabelKey]="zone.labelKey"
            shortcutCategoryKey="pageZones.title"
            (click)="jump.emit({ id: zone.id, event: $event })">
            {{ 'pageZones.skipToZone' | transloco: { zone: zone.labelKey | transloco } }}
          </button>
        </li>
      }
    </ul>
  `,
  host: {
    class: "contents"
  }
})
export class PageZoneSkipLinksComponent {
  /** The zones actually rendered — pass `injectPageZones(...).available()`. */
  readonly zones = input.required<readonly PageZone[]>();

  /** A zone was asked for. Wire it to `injectPageZones(...).focus`. */
  readonly jump = output<{ id: string; event: Event }>();
}
