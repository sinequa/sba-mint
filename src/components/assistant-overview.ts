import { Component, computed, effect, inject, signal, untracked } from "@angular/core";
import { AssistantComponent } from "@components/assistant/assistant";
import { getState } from "@ngrx/signals";
import { CCApp, debug } from "@sinequa/atomic";
import { AppStore, QueryParamsStore, UserSettingsStore } from "@sinequa/atomic-angular";
import { SparklesIcon, SpinnerIcon } from "@sinequa/ui";

@Component({
  selector: "app-search-overview",
  imports: [AssistantComponent, SpinnerIcon, SparklesIcon],
  template: `
    @if (allowAI()) {
      <div class="h-full [--height:350px]">
        <!-- former Card/CardHeader/CardContent (@sinequa/ui): galactik dropped the component, and
             its "ai" variant only pulled the removed --ai-from/--ai-via/--ai-to tokens. Plain markup
             plus accent tokens instead — the slots carried almost no classes of their own. -->
        <section
          class="mb-4 flex h-full flex-col gap-2.5 rounded-(--radius-lg) bg-linear-to-r from-(--bg-accent-base-alt)/40 to-(--bg-accent-hover)/40 p-4">
          <header class="flex items-center gap-1 text-base font-semibold text-(--font-accent-base)">
            <div class="flex size-8 items-center justify-center">
              @if (isStreaming()) {
                <SpinnerIcon class="animate-spin"></SpinnerIcon>
              } @else {
                <SparklesIcon></SparklesIcon>
              }
            </div>

            <h2>AI Overview</h2>
          </header>

          <!-- first-mount latch: once the user has asked for the assistant it stays instantiated,
               so toggling the switch off only hides it (see the host binding) and never tears the
               chat session down -->
          @if (showAssistant()) {
            <div class="h-full">
              <assistant [showAssistant]="showAssistant()" [instanceId]="instanceId()" (isStreaming)="isStreaming.set($event)" />
            </div>
          }
        </section>
      </div>
    }
  `,
  host: {
    // whole block hidden, header included — the visibility switch lives in app-search-actions.
    // A private class rather than Tailwind's `hidden`, so the transition below owns `display`.
    "[class.collapsed]": "assistantCollapsed()"
  },
  styles: [
    `
      /* Can't use animate.enter/leave here: the component is never destroyed (that's the point —
         the chat session must survive a toggle), so we transition it instead. "display" needs
         "allow-discrete" to defer "none" until the fade-out ends, and @starting-style to give the
         fade-in a state to start from — without it the element pops in, having no previous
         rendered state to interpolate away from. */
      :host {
        display: block;
        transition:
          opacity 250ms ease-out,
          transform 250ms ease-out,
          display 250ms allow-discrete;
      }

      :host(.collapsed) {
        display: none;
        opacity: 0;
        transform: translateY(-0.5rem);
      }

      @starting-style {
        :host(:not(.collapsed)) {
          opacity: 0;
          transform: translateY(-0.5rem);
        }
      }

      @media (prefers-reduced-motion: reduce) {
        :host {
          transition-duration: 1ms;
        }
      }
    `
  ]
})
export class SearchOverviewComponent {
  protected readonly appStore = inject(AppStore);
  protected readonly appFeatures = this.appStore.general()?.features;
  protected readonly userSettingsStore = inject(UserSettingsStore);
  protected readonly queryParamsStore = inject(QueryParamsStore);

  // collapsed until the user settings say otherwise — so nothing is fetched on a first visit
  protected readonly assistantCollapsed = signal<boolean>(true);
  protected readonly showAssistant = signal<boolean>(false);
  protected readonly isStreaming = signal<boolean>(false);

  readonly isBasket = computed(() => !!this.queryParamsStore.basket?.());

  /**
   * Assistant related properties
   */
  readonly instanceId = computed(() => {
    const { usePrefixName = false } = this.appFeatures?.assistant || {};
    if (usePrefixName) {
      const { name } = getState(this.appStore) as CCApp;
      return `${name}-search-results-assistant`;
    }
    return `search-results-assistant`;
  });
  readonly allowAI = computed(() => !this.isBasket() && this.appStore.isAssistantAllowed(this.instanceId()));

  constructor() {
    // Update the assistant collapsed state from the user settings
    effect(() => {
      debug("effect - 6. update assistant collapsed state from user settings");
      const { collapseAssistant } = getState(this.userSettingsStore);

      untracked(() => {
        if (collapseAssistant !== undefined) {
          this.assistantCollapsed.set(collapseAssistant);
          if (!this.showAssistant()) {
            this.showAssistant.set(!collapseAssistant);
          }
        }
      });
    });
  }
}
