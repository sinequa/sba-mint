/**
 * The application's GLOBAL navigation shortcuts, numbered in the order of the sidebar.
 *
 * `Alt+<digit>` is the family where a combination means the same destination on every page — that is
 * what makes one worth memorising. Page zones deliberately do NOT claim it: they cycle with F6, so no
 * digit is reserved per page and no meaning drifts from one route to the next (see
 * `composables/page-zones.ts`).
 *
 * The table lives on its own because its three consumers are in three files: each entry is read both
 * by the `KeyboardShortcutsService` registration that performs the navigation, and by the
 * `aria-keyshortcuts` of the link that announces it. Splitting those two would let an attribute claim
 * a combination nothing executes, and would make a digit collision invisible in review.
 *
 * `Alt+0` is taken by the shortcut help dialog (see `app.component.ts`) and is not a destination.
 */
export const NAV_SHORTCUTS = {
  /** Home — always available. */
  home: "Alt+1",
  /** Search — always available. */
  search: "Alt+2",
  /** Standalone assistant (`/assistant`) — registered only where the assistant is configured. */
  assistant: "Alt+3",
  /** Agent (`/chat/new`) — registered only where the agent is configured. */
  agent: "Alt+4"
} as const;
