/**
 * Turns the theme of `@sinequa/agent` on and off (`src/styles/tokens/agent-theme.css`).
 *
 * The library's colours live in its compiled `cva()`s and templates, so the only way to bring them
 * back is to restore the Tailwind theme it expects. That theme has to be part of the app's single
 * Tailwind pass — two passes writing into the same `@layer utilities` lose Tailwind's ordering
 * guarantee, and a plain utility from the second sheet then beats a variant from the first (the
 * first attempt made Mint's `hidden md:block` sidebar disappear on /chat). So the *rules* are global
 * and it is the token *values* that are switched on here: the class below flips `--agt-gate`, which
 * every entry of the `@theme` reads as a `var()` fallback. Without it those declarations resolve to
 * nothing at all — exactly the state the rest of the application is already in.
 *
 * Set on <html> rather than on the page element on purpose: the library renders dialogs, sheets and
 * tooltips into portals outside its own subtree, which a host-scoped class would miss.
 */
const CLASS = "agent-theme";

export function enableAgentTheme(): void {
  document.documentElement.classList.add(CLASS);
}

export function disableAgentTheme(): void {
  document.documentElement.classList.remove(CLASS);
}
