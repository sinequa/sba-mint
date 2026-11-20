import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LayoutSettingComponent } from "@sinequa/agent";

/**
 * The chat width picker of `@sinequa/agent`, as a section of the Appearance panel of the settings.
 *
 * Desktop only, as in the library's own Appearance section: under md the chat already takes the whole page.
 * Kept here, in the lazy agent area, so that the initial bundle does not pull `@sinequa/agent` in.
 */
@Component({
  selector: "app-agent-layout-section",
  imports: [LayoutSettingComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "hidden md:block" },
  template: `<layout-setting />`
})
export class AgentLayoutSectionComponent {}
