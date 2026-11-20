import { Injector } from "@angular/core";
import { Router } from "@angular/router";
import { TranslocoService } from "@jsverse/transloco";
import { Settings, type SettingsPanel } from "@sinequa/atomic-angular";
import { firstValueFrom } from "rxjs";
import { AGENT_INSTANCE_ID_VALUE } from "@pages/agent/agent.constants";
import { SearchWidthSettingComponent } from "@pages/search/search-width-setting";

/** The agent feature lives under this route prefix (same test as the sidebar user menu). */
const AGENT_ROUTE_PREFIX = "/chat";

/** Scope of the library's settings sections: their nav labels are keys of the `agtSettings.*` alias. */
const AGENT_SETTINGS_SCOPE = "agt-settings";

/**
 * Opens the settings dialog.
 *
 * Everywhere but the agent route it is the native dialog, with the width of the search results added to its
 * Appearance panel.
 *
 * On the agent route it offers Account and Appearance (atomic-angular), then the Personalisation section of
 * `@sinequa/agent` — the alerts and keyboard shortcuts panels are left out. The Appearance panel is the native one,
 * with its theme and language: the chat width picker of the library is added under them.
 *
 * `@sinequa/agent` is lazy-loaded with the `/chat` route and this runs from the initial bundle: it is
 * imported on demand here, never statically.
 */
export async function openSettings(injector: Injector): Promise<void> {
  if (!injector.get(Router).url.startsWith(AGENT_ROUTE_PREFIX)) {
    await Settings.call({ panel: "account", appearanceSections: [{ id: "search-width", component: SearchWidthSettingComponent }] }, { injector });
    return;
  }

  const [{ AGENT_INSTANCE_ID, PERSONALIZATION_SETTINGS_SECTION }, { AgentLayoutSectionComponent }] = await Promise.all([
    import("@sinequa/agent"),
    import("@pages/agent/agent-layout-section")
  ]);
  const transloco = injector.get(TranslocoService);
  const sections = [PERSONALIZATION_SETTINGS_SECTION];

  // The nav is rendered before any section is created, and a section is what loads its own scope:
  // translate the labels here, which loads the scope first, rather than show raw keys.
  const titles = await Promise.all(sections.map(section => firstValueFrom(transloco.selectTranslate(section.label, {}, AGENT_SETTINGS_SCOPE))));

  const panels: SettingsPanel[] = sections.map((section, index) => ({ id: section.key, title: titles[index], icon: section.icon, component: section.panel }));

  // The sections read `AGENT_INSTANCE_ID` (to tag the events they dispatch). Its provider lives on the
  // lazy `/chat` route, out of reach of a dialog created from the shell's injector: name the instance here.
  const agentInjector = Injector.create({ providers: [{ provide: AGENT_INSTANCE_ID, useValue: AGENT_INSTANCE_ID_VALUE }], parent: injector });

  await Settings.call(
    {
      panel: "account",
      nativePanels: ["account", "appearance"],
      panels,
      appearanceSections: [{ id: "agent-layout", component: AgentLayoutSectionComponent }]
    },
    { injector: agentInjector }
  );
}
