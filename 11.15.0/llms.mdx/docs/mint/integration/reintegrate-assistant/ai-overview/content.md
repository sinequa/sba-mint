# Manual step 7 - AI Overview on the search page (/mint/integration/reintegrate-assistant/ai-overview)



*Part of the [manual procedure](/mint/integration/reintegrate-assistant/manual-procedure). Green lines are to be added, red ones replaced; see [how to read the code blocks](/mint/integration/reintegrate-assistant/manual-procedure#how-to-read-the-code-blocks).*

## Step 7: AI Overview on the search page [#step-7-ai-overview-on-the-search-page]

Eleven changes in `src/pages/search/`, in the order the data flows: `search-all.ts` computes whether the
overview is allowed and hands it to the page layout through `search-layout-state.ts`; `search-page-layout.ts`
renders `<app-search-overview>` and passes the flag on to `search-actions.ts` (the switch) and, through
`search-all.html`, to every result card.

| #     | File                                      | What it does                                                                                                           |
| ----- | ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| 1–5   | `search-all.ts`                           | Computes `allowAI` (is the overview allowed for this search?), reaches the overview component, registers its page zone |
| 6, 7  | `search-all.ts`, `search-layout-state.ts` | Hands `allowAI` to the page layout                                                                                     |
| 8     | `search-all.html`                         | Passes `allowAI` to every result card (for the result menu)                                                            |
| 9, 10 | `search-page-layout.ts`                   | Renders `<app-search-overview>` and passes `allowAI` to the actions bar                                                |
| 11    | `search-actions.ts`                       | The "AI Overview" switch                                                                                               |

Do items 1 to 7 and 9 to 11 before building: they depend on one another (`allowAI` is created in item 3, typed
in item 7, and used in items 6, 9 and 10). Item 8 is the exception, below.

<Callout type="warn" title="Item 8 belongs to the result menu">
  Item 8 passes `allowAI` to every result card, which fails at runtime (the list does not render) until the
  cards declare that input — [step 9](/mint/integration/reintegrate-assistant/ask-ai-and-result-menu#step-9-add-to-the-ai-overview-in-the-result-menu). Do item 8 **together with that
  step**, and skip it if you do not restore the result menu. The build does not catch the mistake.
</Callout>

<Callout type="info" title="The overview reloads through the chat component">
  The block is always instantiated (item 10), so a new search does not recreate it: the chat reloads because
  its `query` input changes. That input comes from `_query` in `src/pages/assistant/assistant.ts`, restored
  from the kit, which must stay a `computed` (`[query]="_query()"`) — in a zoneless app a field rewritten from
  an `effect()` is never seen by the library. Keep that if you customise the file.
</Callout>

<Callout type="info" title="What is not restored here">
  The removal also deleted some dead code from `search-all.ts` — `assistantCollapsed`, `showAssistant`,
  `hideAssistant`, `isStreaming`, `conditionalMessageHandler`, `handleConditionalDisplayMessage` and the `MessageHandler`
  import. Nothing read them, so the manual procedure leaves them out. `assistant:enable` does restore them,
  byte for byte.
</Callout>

**1. `search-all.ts` — import.** Add `CCApp` back to the `@sinequa/atomic` import (it prefixes the
instance id with the application name). The line is long; only `CCApp` is new:

```ts
import { Aggregation, Article, bisect, debug, isNotInputEvent, Query, QueryParams, Result as R, SpellingCorrectionMode } from "@sinequa/atomic"; // [!code --]
import { Aggregation, Article, bisect, CCApp, debug, isNotInputEvent, Query, QueryParams, Result as R, SpellingCorrectionMode } from "@sinequa/atomic"; // [!code ++]
```

**2. `search-all.ts` — the features.** In the field block at the top of the class, right after `appStore`:

```ts
  protected readonly appStore = inject(AppStore);
  // [!code ++:1]
  protected readonly appFeatures = this.appStore.general()?.features;
  protected readonly aggregationsStore = inject(AggregationsStore);
```

**3. `search-all.ts` — the three signals.** After `hasRowCount`, before `hasPreview`:

```ts
  readonly hasRowCount = computed(() => {
    // …
  });

  // [!code ++:14]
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
  // allowAI: not a basket search, the assistant is allowed for this instance id, and the search has text
  readonly allowAI = computed(() => !this.b() && this.appStore.isAssistantAllowed(this.instanceId()) && (this.currentKeys()?.text?.length || 0) > 0);
  readonly enabledUserInput = computed(() => this.appStore.assistants()[this.instanceId()]?.modeSettings?.enabledUserInput === true);

  readonly hasPreview = computed(() => this.selectionStore.id?.() !== undefined);
```

`allowAI` gates the block and the switch. `enabledUserInput` additionally gates the card menu entry:
attaching a document only makes sense when the assistant accepts user input.

**4. `search-all.ts` — the bridge to the overview.** After `hasCategoriesZone`, before the `zones` field.
The overview lives inside the page layout component, and a `viewChild` by type does not cross a
component boundary, so the layout exposes it (item 9) and `SearchAllComponent` reads it through the layout.
`SearchPageLayoutComponent` is already imported there, since the page's template uses it:

```ts
  protected readonly hasCategoriesZone = computed(() => this.canSearch() && this.isTabSearchActive());

  // [!code ++:2]
  private readonly layout = viewChild(SearchPageLayoutComponent);
  private readonly overview = computed(() => this.layout()?.overview());

  // … the JSDoc of the zones …
  protected readonly zones = injectPageZones([
```

**5. `search-all.ts` — the page zone.** In the `injectPageZones([...])` array, between
`search-zone-options` and `search-zone-results` — **above** the comment that belongs to the results zone. This
makes the overview reachable with F6 and from the skip links. The JSDoc above the array describes the zones of the page without counting them, so it needs no edit.

```ts
    { id: "search-zone-options", labelKey: "searchZones.options", available: () => this.hasRowCount() },
    // [!code ++:1]
    { id: "search-zone-overview", labelKey: "searchZones.overview", available: () => this.overview()?.visible() ?? false },
    // `canSearch()`, not `true`: the zone takes in the skeleton, the error and the "no results"
    // message, so it exists for any search that ran — but a search that never ran renders none of
    // them, and a skip link to an absent region is a dead end.
    { id: "search-zone-results", labelKey: "searchZones.results", available: () => this.canSearch(), target: RESULT_ROW_SELECTORS }
```

**6. `search-all.ts` — the layout state.** In the `Object.assign(this.layoutState, {...})` call of the
constructor:

```ts
    Object.assign(this.layoutState, {
      // …
      selectedAll: this.selectedAll,
      // [!code ++:1]
      allowAI: this.allowAI,
      toggleFilters: () => this.toggleFilters(),
      selectAll: () => this.selectAll()
    } satisfies Partial<SearchLayoutState>);
```

**7. `search-layout-state.ts`** — declare it, after `selectedAll`:

```ts
  selectedAll!: Signal<"all" | "some" | "none">;
  // [!code ++:1]
  allowAI!: Signal<boolean>;
  toggleFilters!: () => void;
```

**8. `search-all.html` — the card inputs** (do it with the result-menu step, see the warning above). In the `row-feed` of the results list,
put `allowAI` back in the `ngComponentOutlet` inputs. This is what shows "Add to the AI Overview" in each result's menu (see the
result menu step):

```jsx
        <row-feed class="mt-4 block" … (rowActivate)="openArticle($event)" (endApproached)="nextPage()">
          <ng-template let-article>
            <ng-container *ngComponentOutlet="cardType; inputs: { article, strategy: selectMode() ? 'emit' : 'replace', selectMode: selectMode() }" /> // [!code --]
            <ng-container *ngComponentOutlet="cardType; inputs: { article, strategy: selectMode() ? 'emit' : 'replace', selectMode: selectMode(), allowAI: allowAI() && enabledUserInput() }" /> // [!code ++]
          </ng-template>
        </row-feed>
```

Only the `inputs` object changes; the line is long, and only `allowAI: allowAI() && enabledUserInput()` is new.

**9. `search-page-layout.ts` — the component.** Import the overview component, add it to `imports`, and
expose it. `viewChild` is already imported from `@angular/core` there:

```ts
import { PreviewComponent } from "@shared/preview/preview";
// [!code ++:1]
import { SearchOverviewComponent } from "@pages/assistant";
// …

@Component({
  selector: "app-search-page-layout",
  imports: [NgTemplateOutlet, PreviewComponent, SearchActionsComponent, FiltersPanelComponent, AppliedFiltersComponent, ButtonComponent, TranslocoPipe], // [!code --]
  imports: [NgTemplateOutlet, SearchOverviewComponent, PreviewComponent, SearchActionsComponent, FiltersPanelComponent, AppliedFiltersComponent, ButtonComponent, TranslocoPipe], // [!code ++]
  template: `…`
})
export class SearchPageLayoutComponent {
  // …
  resultsListTemplate = input.required<TemplateRef<unknown>>();

  // [!code ++:1]
  readonly overview = viewChild(SearchOverviewComponent);
  // …
}
```

**10. `search-page-layout.ts` — the template.** It is the inline `template:` of the same component. Two
changes. First, pass `allowAI` to `app-search-actions`:

```html
<app-search-actions
  class="z-1 flex flex-col"
  [result]="state.result()"
  [selectedAll]="state.selectedAll()"
  [allowAI]="state.allowAI()" <!-- [!code ++] -->
  [pages]="state.pages()"
  … />
```

Then render the overview **inside the scroll container of the results, above the results list**. It is
always instantiated, never behind an `@if`: the component hides itself when `allowAI` is off, so toggling
the switch does not tear the chat session down. No `block` class either — its `:host` owns `display`,
which the collapse transition animates. The template is a template literal, so do not put a backtick in
a comment you add there.

```html
<div class="relative -mx-1 mt-4 min-h-0 flex-1 scrollbar-thin overflow-y-auto px-1 pb-3">
  <!-- [!code ++:1] -->
  <app-search-overview class="mt-2 w-full" />
  <ng-container *ngTemplateOutlet="resultsListTemplate()" />
</div>
```

**11. `search-actions.ts`** — the "AI Overview" switch, in four places.

*a. Imports:* three import lines change (in the second one, `SponsoredResultsComponent` only gains a trailing comma), one is new, and
`SwitchComponent` joins the decorator's `imports`.

```ts
import { Component, computed, inject, input, output } from "@angular/core"; // [!code --]
import { booleanAttribute, Component, computed, inject, input, output } from "@angular/core"; // [!code ++]
import { TranslocoPipe } from "@jsverse/transloco";
// [!code ++:1]
import { getState } from "@ngrx/signals";
import { Result } from "@sinequa/atomic";
import {
  DidYouMeanComponent,
  // …
  SortingChoice,
  SponsoredResultsComponent // [!code --]
  SponsoredResultsComponent, // [!code ++]
  UserSettingsStore // [!code ++]
} from "@sinequa/atomic-angular";
import { ButtonComponent, CheckboxComponent } from "@sinequa/galactik"; // [!code --]
import { ButtonComponent, CheckboxComponent, SwitchComponent } from "@sinequa/galactik"; // [!code ++]

@Component({
  selector: "app-search-actions",
  imports: [
    TranslocoPipe,
    LocalizedNumberPipe,
    ButtonComponent,
    // [!code ++:1]
    SwitchComponent,
    DidYouMeanComponent,
    // …
  ],
  // …
})
```

*b. The template.* It is the inline `template:` of the `@Component` decorator, further down in the same
file. The switch goes in the `search-zone-options` `<section>`, in the row on the right (the one that holds the
feedback button, the sort selector and the "Select" button): &#x2A;*right after `<sort-selector …>`**.

```html
@if (hasRowCount()) {
  <section id="search-zone-options" data-page-zone="options" role="group" … class="flex items-center gap-1">
    <p …>{{ … }}</p>
    <div class="ms-auto flex min-w-0 items-center gap-1">
      <feedback … />
      <sort-selector class="flex min-w-0 [&_button]:h-6 [&_button]:text-(length:--size-sm)" [result]="result()!" position="bottom-start" (onSort)="onSort($event)" />

      <!-- [!code ++:6] -->
      @if (allowAI()) {
        <label class="ms-2 flex min-w-0 cursor-pointer items-center gap-2 text-sm">
          <switch size="xsmall" [checked]="showOverview()" (checkedChange)="onToggleOverview($event)" />
          <span class="truncate">{{ "aiOverview" | transloco }}</span>
        </label>
      }

      <button class="min-w-0" variant="tertiary" size="sm" (click)="toggleSelectMode.emit()"> … </button>
    </div>
  </section>
}
```

*c. The store*, with the other `inject()` fields:

```ts
  protected readonly selectionStore = inject(SelectionStore);
  // [!code ++:1]
  protected readonly userSettingsStore = inject(UserSettingsStore);
```

*d. The input and the two members*, around `selectedAll` and `hasRowCount`:

```ts
  selectedAll = input.required<"all" | "some" | "none">();

  // [!code ++:2]
  /** Gates the AI Overview switch — pointless when the assistant is not allowed. */
  allowAI = input(false, { transform: booleanAttribute });

  result = input.required<Result | undefined>();
  // …
  hasRowCount = computed(() => (this.result()?.rowCount || 0) > 0);

  // [!code ++:3]
  // Tested against `false`, not negated: the setting is `undefined` until the user has ever toggled it,
  // and the overview starts collapsed in that case.
  protected readonly showOverview = computed(() => getState(this.userSettingsStore).collapseAssistant === false);

  // [!code ++:4]
  /** Persists the AI Overview visibility; app-search-overview picks the change up from the store. */
  protected async onToggleOverview(checked: boolean): Promise<void> {
    await this.userSettingsStore.updateAssistantCollapsed(!checked);
  }
```

The switch and `app-search-overview` share one persisted setting, `collapseAssistant`, in the user
settings store: that is why nothing connects them directly.

Previous: [Step 6: route and sidebar](/mint/integration/reintegrate-assistant/route-and-sidebar)
Next: [Steps 8 and 9: Ask AI and result menu](/mint/integration/reintegrate-assistant/ask-ai-and-result-menu)
