import { Component, computed, effect, inject, signal, untracked } from "@angular/core";
import { AssistantComponent } from "@components/assistant/assistant";
import { TranslocoPipe } from "@jsverse/transloco";
import { getState } from "@ngrx/signals";
import { CCApp, debug } from "@sinequa/atomic";
import { AppStore, QueryParamsStore, UserSettingsStore } from "@sinequa/atomic-angular";
import { SparklesIcon, SpinnerIcon } from "@sinequa/ui";

@Component({
  selector: "app-search-overview",
  imports: [AssistantComponent, SpinnerIcon, SparklesIcon, TranslocoPipe],
  template: `
    @if (allowAI()) {
      <div class="h-full [--height:350px]">
        <!-- former Card/CardHeader/CardContent (@sinequa/ui): galactik dropped the component, and
             its "ai" variant only pulled the removed --ai-from/--ai-via/--ai-to tokens. Plain markup
             plus accent tokens instead — the slots carried almost no classes of their own. -->
        <!-- This section IS the page zone of the AI overview (F6 cycle — see core/composables/page-zones.ts).
             The container lives here rather than around <app-search-overview> in search-all.html:
             that template writes the component twice, once per responsive branch, so a wrapper would
             mean two elements to keep in step for one id. Same arrangement as the "options" zone,
             whose container sits inside app-search-actions.
             Named by its own heading through aria-labelledby, not by an aria-label of its own: the
             region name and the title on screen must be the same words, and a screen reader would
             otherwise say them twice in a row (the "categories" zone documents the same choice). -->
        <section
          id="search-zone-overview"
          data-page-zone="overview"
          tabindex="-1"
          aria-labelledby="search-zone-overview-title"
          class="mb-4 flex h-full flex-col gap-2.5 rounded-(--radius-lg) bg-linear-to-r from-(--bg-accent-base-alt)/40 to-(--bg-accent-hover)/40 p-4">
          <header class="flex items-center gap-1 text-base font-semibold text-(--font-accent-base)">
            <div class="flex size-8 items-center justify-center">
              @if (isStreaming()) {
                <SpinnerIcon class="animate-spin"></SpinnerIcon>
              } @else {
                <SparklesIcon></SparklesIcon>
              }
            </div>

            <!-- Translated, and with the very key the zone declares as its labelKey: the heading, the
                 region name and the skip link then say the same thing in every language. It was
                 hardcoded English, which a French or German interface showed as-is. -->
            <h2 id="search-zone-overview-title">{{ "searchZones.overview" | transloco }}</h2>
          </header>

          <!-- first-mount latch: once the user has asked for the assistant it stays instantiated,
               so toggling the switch off only hides it (see the host binding) and never tears the
               chat session down -->
          @if (showAssistant()) {
            <div class="h-full">
              <!-- focusAfterResponse off, unlike the assistant page: this block is a summary the
                   user reads on the way to the result list, not the page's subject. Pulling the focus
                   into the chat field when the answer finishes streaming would move it out from
                   wherever they had gone in the meantime, seconds after their last keystroke. -->
              <assistant
                [showAssistant]="showAssistant()"
                [instanceId]="instanceId()"
                [focusAfterResponse]="false"
                (isStreaming)="isStreaming.set($event)" />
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
   * Whether there is a question to answer at all.
   *
   * An empty query text has nothing to summarise, so the block would announce an "AI overview" of
   * nothing — and when the query web service refuses empty searches, no search has even run: the page
   * deliberately shows nothing in that case (see `canSearch` in search-all.ts). The search page
   * applies the same requirement to its own `allowAI`, for the assistant offered on the result cards.
   */
  readonly hasQueryText = computed(() => (this.queryParamsStore.text?.()?.trim()?.length ?? 0) > 0);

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
  readonly allowAI = computed(() => !this.isBasket() && this.hasQueryText() && this.appStore.isAssistantAllowed(this.instanceId()));

  /**
   * Whether the block is on screen — what gates its page zone and its skip link.
   *
   * Asked of the component rather than re-derived by the page: the page has an `allowAI` of its own,
   * for the assistant offered on the result cards, and it knows nothing of the collapsed state that
   * decides whether this block is on screen — reusing it would announce a region the user cannot see.
   * One condition, one owner.
   */
  readonly visible = computed(() => this.allowAI() && !this.assistantCollapsed());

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
