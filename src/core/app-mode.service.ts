import { computed, inject, Service } from "@angular/core";
import { CanMatchFn, Router } from "@angular/router";
import { AppStore, LicenseCapabilitiesService } from "@sinequa/atomic-angular";
import { AGENT_INSTANCE_ID_VALUE } from "@pages/agent/agent.constants";

export type AppMode = "agent" | "search";

/** Instance of the "agent_builder" custom json whose `defaultAgent` must be valid for the Agent Builder to show (ES-33910). */
const AGENT_BUILDER_TESTER_INSTANCE = "agentBuilderTesterInstance";
/** `defaultAgent` value of the "agent_builder" json as shipped, before an administrator picks a real agent. */
const AGENT_BUILDER_PLACEHOLDER_AGENT = "AGENTID";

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
 *   `allowAgent`, `allowWorkspaces` and `allowAgentBuilder` show (`true`) or hide (`false`) their resource.
 *   Search and chat can therefore be shown together (`allowSearch` + `allowAgent`). The Agent Builder follows the
 *   license (and a valid `defaultAgent` in the "agent_builder" json) when its flag is absent.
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

  /** `general.features` of the custom json (admin); `allowSearch`, `allowAgent`, `allowWorkspaces` and `allowAgentBuilder` are typed by atomic-angular. */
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
  /** Automatically: the license allows the Agent store AND the "agent_builder" json has a usable `defaultAgent` for the tester instance. */
  readonly agentBuilderEnabled = computed(() =>
    this.resolve(this.flags().allowAgentBuilder, this.license.agentStoreAvailable() && this.hasValidDefaultAgent())
  );

  private hasValidDefaultAgent(): boolean {
    const agent = this.appStore.agentBuilder()?.[AGENT_BUILDER_TESTER_INSTANCE]?.defaultAgent;
    const trimmed = typeof agent === "string" ? agent.trim() : "";
    return trimmed !== "" && trimmed !== AGENT_BUILDER_PLACEHOLDER_AGENT;
  }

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
