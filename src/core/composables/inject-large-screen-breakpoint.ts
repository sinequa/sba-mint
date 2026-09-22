import { computed, DestroyRef, inject, signal } from "@angular/core";

/**
 * Screens wide enough for the /search left filters drawer to stay open as a permanent column
 * instead of a floating overlay. Not the same threshold as `injectTabletBreakpoint` (1024px, used
 * for the assistant page's own inline/floating split): validated against the real /search layout,
 * lower thresholds felt cramped at common laptop widths. `BreakpointObserverService.isMobile()`
 * only covers <768px, so there is no galactik service to OR this against — a plain resize signal.
 */
const LARGE_SCREEN_BREAKPOINT = 1920; // px — Full HD width

export function injectLargeScreenBreakpoint() {
  const destroyRef = inject(DestroyRef);

  const currentInnerWidth = signal(window.innerWidth);
  const onResize = () => currentInnerWidth.set(window.innerWidth);
  window.addEventListener("resize", onResize);
  destroyRef.onDestroy(() => window.removeEventListener("resize", onResize));

  const isLargeScreen = computed(() => currentInnerWidth() >= LARGE_SCREEN_BREAKPOINT);

  return { isLargeScreen };
}
