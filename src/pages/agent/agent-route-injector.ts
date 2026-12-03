import { EnvironmentInjector, Injectable, signal } from "@angular/core";

/**
 * Hands the injector of the `/chat` route (the one carrying `provideAgent()`) to the shell.
 *
 * The agent library is lazy-loaded with that route, but the sidebar lives outside of it and still
 * hosts a few agent components (new chat, chat search, saved-chats history). They are created with
 * this injector, so they share the very same `SavedChatsService` & co. as the chat page instead of a
 * second copy. Set by `AgentLayoutComponent`, cleared when it is destroyed; no import of the library.
 */
@Injectable({ providedIn: "root" })
export class AgentRouteInjector {
  readonly injector = signal<EnvironmentInjector | null>(null);
}
