/**
 * Morphs one element from a state to another with the View Transitions API: the browser interpolates
 * the position and size of the element carrying a `view-transition-name` between the snapshots taken
 * before and after `update()`. It is what shows the preview growing from its panel (or sheet) into
 * the expanded view and shrinking back — the same element and the same iframe throughout.
 *
 * Purely decorative, so it degrades to a plain `update()` — no API (Firefox before 144), or
 * `prefers-reduced-motion`. `update()` must have rendered the new state by the time it returns: the
 * "after" snapshot is taken right then.
 */
const NAME = "preview-surface";

type TransitionDocument = Document & { startViewTransition?: (update: () => void) => { finished: Promise<void> } };

export async function morphSurface(element: HTMLElement | null, update: () => void): Promise<void> {
  const doc = document as TransitionDocument;
  const animate = !!element && !!doc.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!animate) {
    update();
    return;
  }

  element.style.setProperty("view-transition-name", NAME);
  try {
    await doc.startViewTransition!(update).finished;
  } catch {
    // A skipped transition (hidden tab, superseded by another) still ran `update()`.
  } finally {
    element.style.removeProperty("view-transition-name");
  }
}
