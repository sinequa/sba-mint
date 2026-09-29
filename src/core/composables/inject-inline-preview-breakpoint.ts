import { computed, DestroyRef, inject, signal } from "@angular/core";

/**
 * Screens wide enough for the /search preview to sit inline as a third column next to the results.
 * Below it (and above the 1024px mobile layout, see `injectTabletBreakpoint`), the results column
 * would be squeezed to 50% of a narrow row, so the preview opens in a right-hand sheet instead,
 * like on /home.
 */
const INLINE_PREVIEW_BREAKPOINT = 1800; // px

export function injectInlinePreviewBreakpoint() {
  const destroyRef = inject(DestroyRef);

  const currentInnerWidth = signal(window.innerWidth);
  const onResize = () => currentInnerWidth.set(window.innerWidth);
  window.addEventListener("resize", onResize);
  destroyRef.onDestroy(() => window.removeEventListener("resize", onResize));

  const isInlinePreview = computed(() => currentInnerWidth() >= INLINE_PREVIEW_BREAKPOINT);

  return { isInlinePreview };
}
