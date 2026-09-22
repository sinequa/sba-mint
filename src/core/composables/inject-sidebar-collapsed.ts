import { effect, signal, WritableSignal } from "@angular/core";

const COOKIE_NAME = "sidebar_state";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 7; // 1 week — same as the previous @sinequa/ui SidebarService

function readCookie(name: string): string | undefined {
  return document.cookie
    .split("; ")
    .find(row => row.startsWith(`${name}=`))
    ?.split("=")[1];
}

/**
 * Persists the sidebar's collapsed state the same way the previous `@sinequa/ui` `SidebarService`
 * did internally — a `sidebar_state` cookie, 1 week — so an existing user's preference survives
 * the migration to the new, presentation-only galactik `Sidebar`, which persists nothing on its own
 * (galactik has no side effects of its own — persistence is always the consuming app's job).
 */
export function injectSidebarCollapsed(): WritableSignal<boolean> {
  const collapsed = signal(readCookie(COOKIE_NAME) === "true");

  effect(() => {
    document.cookie = `${COOKIE_NAME}=${collapsed()}; path=/; max-age=${COOKIE_MAX_AGE}`;
  });

  return collapsed;
}
