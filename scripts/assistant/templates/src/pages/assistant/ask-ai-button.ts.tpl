import { booleanAttribute, Component, computed, inject, input } from "@angular/core";
import { Router } from "@angular/router";
import { TranslocoPipe } from "@jsverse/transloco";
import { getState } from "@ngrx/signals";
import { CCApp } from "@sinequa/atomic";
import { AppStore, QueryParamsStore } from "@sinequa/atomic-angular";
import { ButtonComponent, SparklesIcon } from "@sinequa/galactik";
import { cn } from "cn";

/**
 * "Ask AI": the call to action of the search field that opens the assistant on the text of the field.
 *
 * It goes into the bar of `<search-box>`, after the send button, by marking it `slot="trailing"` and handing it the text of
 * the field (`searchInputText` of the box):
 *
 * ```html
 * <search-box #box>
 *   <ask-ai-button slot="trailing" [text]="box.searchInputText()" />
 * </search-box>
 * ```
 *
 * On the `hero` field of the home page, add `hero`: the button then takes the size and the round shape of the send button of
 * that bar (36px, fully rounded) instead of the compact one of the header of a results page.
 *
 * Nothing is drawn when the assistant is not available for the application. The button is only `aria-disabled` while the
 * field is empty, never `disabled`: the bar greys out whole on any disabled descendant, and the field itself would stop
 * working.
 */
@Component({
  selector: "ask-ai-button",
  imports: [ButtonComponent, SparklesIcon, TranslocoPipe],
  template: `
    @if (allowed()) {
      @let label = "askAI" | transloco;
      <!-- galactik has no AI variant: accent is its highlight variant -->
      <button
        type="button"
        variant="accent"
        [size]="hero() ? 'md' : 'sm'"
        [class]="cn('hidden transition-opacity sm:inline-flex', hero() && 'rounded-full', disabled() && 'pointer-events-none opacity-50')"
        [attr.title]="label"
        [attr.aria-label]="label"
        [attr.aria-disabled]="disabled()"
        [tabindex]="disabled() ? -1 : 0"
        (click)="ask($event)">
        <sparkles-icon class="me-1" aria-hidden="true" />
        {{ label }}
      </button>
    }
  `,
  host: { class: "contents" }
})
export class AskAiButtonComponent {
  protected readonly cn = cn;

  /** The text of the field. */
  readonly text = input("");
  /** The button sits in the `hero` field of a home page: it matches the send button of that bar. */
  readonly hero = input(false, { transform: booleanAttribute });

  private readonly router = inject(Router);
  private readonly appStore = inject(AppStore);
  private readonly queryParamsStore = inject(QueryParamsStore);

  private readonly instanceId = computed(() => {
    const { usePrefixName = false } = this.appStore.general()?.features?.assistant || {};
    if (usePrefixName) {
      const { name } = getState(this.appStore) as CCApp;
      return `${name}-standalone-assistant`;
    }
    return "standalone-assistant";
  });

  protected readonly allowed = computed(() => this.appStore.isAssistantAllowed(this.instanceId()));
  protected readonly disabled = computed(() => this.text() === "");

  protected ask(event: Event): void {
    // the button sits in the form of the field: do not validate a search
    event.preventDefault();
    event.stopImmediatePropagation();
    // the button is only `aria-disabled` (see the template), so guard here too
    if (this.text() === "") return;
    const { filters } = getState(this.queryParamsStore);
    void this.router.navigate(["/assistant"], { queryParams: { q: this.text(), f: filters?.length ? JSON.stringify(filters) : undefined } });
  }
}
