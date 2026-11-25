import { computed, inject, Service } from "@angular/core";
import { CanMatchFn, Router } from "@angular/router";
import { AppStore, LicenseCapabilitiesService } from "@sinequa/atomic-angular";
import { AGENT_INSTANCE_ID_VALUE } from "@pages/agent/agent.constants";

export type AppMode = "agent" | "search";

/**
 * Which part of Mint is available (ES-33873).
 *
 * By default the two modes are exclusive: the search (search, new search, history, collections) is available if and only
 * if the chat is not.
 *
 * - "agent" mode: an agent is configured in the "agents" custom json AND the license allows it
 *   (`features.isAvailable.agentStore`). Chat + workspaces; no search, history nor collections.
 * - "search" mode (anything else): search, history and collections; no chat nor workspaces.
 * - `general.features` overrides the automatic rule, whatever the license and the other custom jsons say: `allowSearch`,
 *   `allowAgent` and `allowWorkspaces` show (`true`) or hide (`false`) their resource.
 *   Search and chat can therefore be shown together (`allowSearch` + `allowAgent`). The Agent Builder is not
 *   overridable: it follows what the library returns (`LicenseCapabilitiesService.agentBuilderAvailable()`: the license
 *   allows it AND `allowAgentBuilder` is `true`; absent or `false` hides it).
 * - `allowAgent` + `allowSearch` + `agentHome` (`true`): both are shown but "/" opens the chat; the search home page then
 *   lives at "/home" (`searchHomeUrl`). `agentHome` is ignored while the chat is not available.
 * - Whatever the flags say, the search is shown when the chat is not: the application always has a home page.
 *
 * Everything reads signals loaded at startup (`bootstrapApp` + `LicenseCapabilitiesService.load()`).
 */
@Service()
export class AppModeService {
  private readonly appStore = inject(AppStore);
  private readonly license = inject(LicenseCapabilitiesService);

  /** `general.features` of the custom json (admin); `allowSearch`, `allowAgent` and `allowWorkspaces` are typed by atomic-angular. */
  private readonly flags = computed(() => this.appStore.general()?.features ?? {});

  readonly mode = computed<AppMode>(() => (this.appStore.isAgentAllowed(AGENT_INSTANCE_ID_VALUE) && this.license.agentStoreAvailable() ? "agent" : "search"));

  /** A flag set explicitly wins over the automatic rule (`true` shows, `false` hides); absent, the rule applies. */
  private resolve(flag: boolean | undefined, automatic: boolean): boolean {
    return typeof flag === "boolean" ? flag : automatic;
  }

  readonly chatEnabled = computed(() => this.resolve(this.flags().allowAgent, this.mode() === "agent"));
  readonly workspacesEnabled = computed(() => this.resolve(this.flags().allowWorkspaces, this.mode() === "agent"));
  /** Search, new search, history and collections. */
  readonly searchEnabled = computed(() => this.resolve(this.flags().allowSearch, !this.chatEnabled()) || !this.chatEnabled());
  /** The library's rule, no override: the license allows the Agent store AND `general.features.allowAgentBuilder` is `true`. */
  readonly agentBuilderEnabled = this.license.agentBuilderAvailable;

  /** "/" leads to the chat: the search is not available, or both are and `agentHome` picks the chat. */
  readonly homeOnChat = computed(() => this.chatEnabled() && (!this.searchEnabled() || this.flags()["agentHome"] === true));
  /** Where the search home page (the search field and its widgets) lives: "/", or "/home" once "/" is taken by the chat. */
  readonly searchHomeUrl = computed(() => (this.homeOnChat() ? "/home" : "/"));
}

const guard =
  (enabled: (mode: AppModeService) => boolean, redirectTo?: string): CanMatchFn =>
  () => {
    const mode = inject(AppModeService);
    if (enabled(mode)) return true;
    return redirectTo ? inject(Router).parseUrl(redirectTo) : false;
  };

export const SearchModeGuard = () => guard(m => m.searchEnabled());
export const ChatModeGuard = () => guard(m => m.chatEnabled());
export const WorkspacesModeGuard = () => guard(m => m.workspacesEnabled());
export const AgentBuilderGuard = () => guard(m => m.agentBuilderEnabled());
/** The home page: where "/" belongs to the chat (no search, or `agentHome`), it leads there. */
export const HomeModeGuard = () => guard(m => !m.homeOnChat(), "/chat");
/** "/home": the search home page, only while "/" is taken by the chat (`agentHome`); otherwise "/" is the home page. */
export const SearchHomeAliasGuard = () => guard(m => m.homeOnChat() && m.searchEnabled(), "/");
