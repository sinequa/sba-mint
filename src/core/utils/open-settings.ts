import { Injector } from "@angular/core";
import { Router } from "@angular/router";
import { Settings, type SettingsPanel } from "@sinequa/atomic-angular";
import { AppModeService } from "@core/app-mode.service";
import { AGENT_INSTANCE_ID_VALUE } from "@pages/agent/agent.constants";
import { SearchWidthSettingComponent } from "@pages/search/search-width-setting";

/** The agent feature lives under this route prefix (same test as the sidebar user menu). */
const AGENT_ROUTE_PREFIX = "/chat";

/**
 * Opens the settings dialog (ES-34772).
 *
 * - Search only: the native dialog, with the width of the search results added to its Appearance panel.
 * - Agent only (on the agent route): Account and Appearance (atomic-angular), then the Personalisation section of
 *   `@sinequa/agent` — the alerts and keyboard shortcuts panels are left out.
 * - Search and agent together: one common dialog, whatever the page — every native panel plus Personalisation. Only the
 *   Appearance panel follows the page: the chat width picker of the library on the agent route, the width of the search
 *   results elsewhere.
 *
 * `@sinequa/agent` is lazy-loaded with the `/chat` route and this runs from the initial bundle: it is
 * imported on demand here, never statically.
 */
export async function openSettings(injector: Injector): Promise<void> {
  const mode = injector.get(AppModeService);
  const isAgentPage = injector.get(Router).url.startsWith(AGENT_ROUTE_PREFIX);
  const coexist = mode.searchEnabled() && mode.chatEnabled();

  if (!isAgentPage && !coexist) {
    await Settings.call({ panel: "account", appearanceSections: [{ id: "search-width", component: SearchWidthSettingComponent }] }, { injector });
    return;
  }

  const [{ AGENT_INSTANCE_ID, PERSONALIZATION_SETTINGS_SECTION }, { AgentLayoutSectionComponent }] = await Promise.all([
    import("@sinequa/agent"),
    import("@pages/agent/agent-layout-section")
  ]);
  // The title is the full key of the library's section: the settings load its scope (`agt-settings`) themselves, and the title follows the language.
  const panels: SettingsPanel[] = [PERSONALIZATION_SETTINGS_SECTION].map(section => ({
    id: section.key,
    title: section.label,
    translate: true,
    icon: section.icon,
    component: section.panel
  }));

  // The sections read `AGENT_INSTANCE_ID` (to tag the events they dispatch). Its provider lives on the
  // lazy `/chat` route, out of reach of a dialog created from the shell's injector: name the instance here.
  const agentInjector = Injector.create({ providers: [{ provide: AGENT_INSTANCE_ID, useValue: AGENT_INSTANCE_ID_VALUE }], parent: injector });

  await Settings.call(
    {
      panel: "account",
      // Every native panel when both modes live together; agent only: no alerts nor shortcuts.
      nativePanels: coexist ? undefined : ["account", "appearance"],
      panels,
      appearanceSections: isAgentPage
        ? [{ id: "agent-layout", component: AgentLayoutSectionComponent }]
        : [{ id: "search-width", component: SearchWidthSettingComponent }]
    },
    { injector: agentInjector }
  );
}
