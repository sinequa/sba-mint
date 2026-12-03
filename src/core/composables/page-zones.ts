import { computed, DestroyRef, inject, Signal } from "@angular/core";
import { focusWhenReady, KeyboardShortcutsService } from "@sinequa/atomic-angular";

/**
 * A named region of a page the keyboard can jump to.
 */
export type PageZone = {
  /** Element id of the zone container. Must be unique in the page. */
  readonly id: string;
  /** Transloco key of the zone's name — used for the skip link and the container's accessible name. */
  readonly labelKey: string;
  /** Whether the zone is currently rendered. Gates the skip link AND the zone itself. */
  readonly available: () => boolean;
  /**
   * Selectors, relative to the container, for the element the focus should land on instead of the
   * container itself — in order of preference, first match wins.
   *
   * Give one where the zone has a single obvious destination: stopping on the container would cost the
   * user a Tab for nothing. Leave it out where the zone is a group of equivalent controls — there the
   * container is the honest target, announced with the zone's name, and Tab then picks a control.
   */
  readonly target?: readonly string[];
  /**
   * Combinations of its own, on top of the F6 cycle. Rare: reserve it for a zone whose destination is
   * not page-specific, like a search field.
   *
   * `Alt+<digit>` must NOT appear here — that family is the application's global navigation, where a
   * combination means the same thing on every page.
   */
  readonly combo?: string;
};

/** What a page gets back to drive its zones. */
export type PageZones = {
  /** Zones actually rendered, in DOM order. Drives the skip-link bar. */
  readonly available: Signal<readonly PageZone[]>;
  /** Moves the focus into a zone: onto its target when it has one, onto the container otherwise. */
  readonly focus: (id: string, event?: Event) => void;
};

/**
 * Wires the keyboard navigation of a page's zones.
 *
 * Zones are cycled with F6 / Shift+F6 — the convention for "next region" (Windows, the ARIA authoring
 * practices, Office on the web, VS Code). It is contextual by nature, which is the whole point: no
 * digit to reserve, and no meaning that drifts from one page to the next. `Alt+<digit>` is reserved
 * for the application's global navigation, where a combination has to mean the same thing everywhere.
 *
 * The shortcuts unregister with the calling component, so they only exist while its page is displayed.
 *
 * Each zone container is expected to carry `id`, `tabindex="-1"`, `data-page-zone` and an accessible
 * name. `data-page-zone` is what the focus-ring rule in `styles.css` hooks onto, and what the audit
 * harness reads to tell where a jump landed.
 *
 * @example
 * ```ts
 * protected readonly zones = injectPageZones([
 *   { id: "home-zone-query", labelKey: "homeZones.query", available: () => true, target: ["input"] },
 *   { id: "home-zone-widgets", labelKey: "homeZones.widgets", available: () => true }
 * ]);
 * ```
 */
export function injectPageZones(zones: readonly PageZone[]): PageZones {
  const shortcuts = inject(KeyboardShortcutsService);
  const destroyRef = inject(DestroyRef);

  const available = computed(() => zones.filter(zone => zone.available()));

  /**
   * `focusWhenReady` rather than a bare `focus()`: it retries every frame, which covers a target that
   * change detection has not revealed yet. No `scrollIntoView` — the browser's own minimal scroll is
   * enough, and a `scrollIntoView` walks up to the application inset, which is `overflow-clip`
   * precisely to guard against that (ES-31592).
   */
  const focus = (id: string, event?: Event): void => {
    event?.preventDefault();
    const targets = zones.find(zone => zone.id === id)?.target ?? [];

    focusWhenReady(
      () => {
        const container = document.getElementById(id);
        if (!container) return null;
        // Ordered on purpose: one querySelector with commas takes the first match in DOCUMENT order,
        // not in list order, which would defeat the point of expressing a preference.
        for (const selector of targets) {
          const target = container.querySelector<HTMLElement>(selector);
          if (target) return target;
        }
        // The container is always the fallback, and that matters: a results zone with no result has no
        // row to land on, so the shortcut keeps working instead of doing nothing at all.
        return container;
      },
      `#${id}`,
      { destroyRef }
    );
  };

  /**
   * Whether a zone is worth landing on: rendered, and with something in it.
   *
   * `available` is a declaration, and it cannot always know — a library component decides its own
   * emptiness. The filter bar is the case in point: it renders nothing of its own accord when there is
   * nothing to filter, which leaves a container with a full width and NO height. Landing there means a
   * focus ring on nothing and no control to Tab to, so the cycle skips it.
   *
   * Measured rather than declared, because by the time a jump happens the DOM is the only source that
   * knows. The declared condition still matters: it keeps an empty region out of the accessibility
   * tree in the first place. The two are complementary.
   */
  const isReachable = (zone: PageZone): boolean => {
    const container = document.getElementById(zone.id);
    if (!container) return false;
    const box = container.getBoundingClientRect();
    return box.width > 0 && box.height > 0;
  };

  /** Wraps, as a cycle should. From outside any zone, F6 enters by the first and Shift+F6 by the last. */
  const cycle = (direction: 1 | -1): void => {
    const list = available().filter(isReachable);
    if (list.length === 0) return;

    const currentId = (document.activeElement as HTMLElement | null)?.closest<HTMLElement>("[data-page-zone]")?.id;
    const current = list.findIndex(zone => zone.id === currentId);
    const next = current === -1 ? (direction === 1 ? 0 : list.length - 1) : (current + direction + list.length) % list.length;

    focus(list[next].id);
  };

  shortcuts.register({ combo: "F6", labelKey: "pageZones.nextZone", categoryKey: "pageZones.title", run: () => cycle(1) }, { destroyRef });
  shortcuts.register({ combo: "Shift+F6", labelKey: "pageZones.previousZone", categoryKey: "pageZones.title", run: () => cycle(-1) }, { destroyRef });

  return { available, focus };
}
