/**
 * The application's GLOBAL navigation shortcuts, one letter per entry of the sidebar.
 *
 * `Alt+<letter>` is the family where a combination means the same destination on every page — that is
 * what makes one worth memorising. The letter is the initial of the entry (New search, hiStory, workspaCes,
 * Workspaces, Agents, agent Builder), and it is shown beside the entry in the sidebar. Page zones deliberately do NOT claim this family:
 * they cycle with F6, so no letter is reserved per page and no meaning drifts from one route to the next (see
 * `core/composables/page-zones.ts`).
 *
 * The table lives on its own because its consumers are in several files: each entry is read both by the
 * `KeyboardShortcutsService` registration that performs the action, and by the `aria-keyshortcuts` and the
 * visible hint of the entry that announces it. Splitting those would let an attribute claim a combination
 * nothing executes, and would make a collision invisible in review.
 *
 * `Alt+0` is taken by the shortcut help dialog (see `app.ts`) and is not a destination.
 */
export const NAV_SHORTCUTS = {
  /** New search — the home page, always available. */
  newSearch: "Alt+N",
  /** History — opens the history panel beside the sidebar, always available. */
  history: "Alt+S",
  /** Collections (`/collections`) — stands in for the workspaces, which are not available yet. */
  collections: "Alt+C",
  /** Workspaces (`/workspaces`) — the document workspaces page, always available. */
  workspaces: "Alt+W",
  /** Agents (`/chat/new`) — registered only where the agent is configured. */
  agent: "Alt+A",
  /** Agent Builder (`/agents`) — registered only where the license makes the Agent store available. */
  agentBuilder: "Alt+B"
} as const;
