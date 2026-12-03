# Manual steps 8 and 9 - Ask AI and the result menu (/mint/integration/reintegrate-assistant/ask-ai-and-result-menu)



*Part of the [manual procedure](/mint/integration/reintegrate-assistant/manual-procedure). Green lines are to be added, red ones replaced; see [how to read the code blocks](/mint/integration/reintegrate-assistant/manual-procedure#how-to-read-the-code-blocks).*

## Step 8: "Ask AI" in the search bar [#step-8-ask-ai-in-the-search-bar]

The search field of the home page and of `/search` is the library's `<search-box>`. It projects what an application marks
`slot="trailing"` into its bar, after the send button, which is where the "Ask AI" button goes. The button is a small
component of the application's own, and the two places that hold a `<search-box>` — the home page and the header of
`/search` — each hand it the text of the field.

**1. The button.** A new file, `src/pages/assistant/ask-ai-button.ts` (the kit keeps it as
`scripts/assistant/templates/src/pages/assistant/ask-ai-button.ts.tpl`):

````ts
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
````

It draws nothing when the assistant is not available for the application, and it is only `aria-disabled` while the field is
empty — never `disabled`, which would grey out the whole bar. A click opens `/assistant?q=<text>&f=<filters as JSON>`.

**2. Its export,** in `src/pages/assistant/index.ts`:

```ts
export { SearchOverviewComponent } from "./assistant-overview";
export { AskAiButtonComponent } from "./ask-ai-button"; // [!code ++]
```

**3. The three search boxes.** In each component, import the button and add it to the `imports` array:

```ts
import { AskAiButtonComponent } from "@pages/assistant"; // [!code ++]

@Component({
  imports: [
    // …
    SearchBoxComponent,
    AskAiButtonComponent, // [!code ++]
    // …
  ]
})
```

then replace the `<search-box>` of the template, naming it so the button can read its text:

| Component            | Template                                                         | Search box                                  |
| -------------------- | ---------------------------------------------------------------- | ------------------------------------------- |
| `HomeComponent`      | `src/pages/home/home.ts` (inline)                                | `<search-box size="hero" popup="inline" …>` |
| `SearchAllComponent` | `src/pages/search/search-all.html` (the `headerSearch` template) | `<search-box class="w-full" [size]="…">`    |

```html
<search-box class="w-full" [size]="breakpointService.isMobile() ? 'medium' : 'hero'" /> <!-- [!code --] -->
<search-box #box class="w-full" [size]="breakpointService.isMobile() ? 'medium' : 'hero'"> <!-- [!code ++:3] -->
  <ask-ai-button slot="trailing" [text]="box.searchInputText()" />
</search-box>
```

On the home page the box keeps its `size="hero" popup="inline"` and its `(expandedChange)` handler, and the button gets the
`hero` attribute (`<ask-ai-button slot="trailing" hero [text]="box.searchInputText()" />`): it then has the height and the
round shape of the send button of that bar. Mind the `import` of
`AskAiButtonComponent` in `search-all.ts` and `home.ts`: it comes from `@pages/assistant`.

## Step 9: "Add to the AI Overview" in the result menu [#step-9-add-to-the-ai-overview-in-the-result-menu]

Four files in `src/shared/cards/`. The flag travels `search-all.html` → `record-card` / `slide-card` →
`card-menu`; the first hop is the "card inputs" change of the AI Overview step.

**1. `card-menu.ts` — imports.** `SelectionStore` comes back in the `@sinequa/atomic-angular` import, and
`PaperclipIcon` in the `@sinequa/galactik` import and in the component's `imports` array:

```ts
import { AddToCollection, AppStore, EditLabels } from "@sinequa/atomic-angular"; // [!code --]
import { AddToCollection, AppStore, EditLabels, SelectionStore } from "@sinequa/atomic-angular"; // [!code ++]
import {
  ButtonComponent,
  // …
  MenuTriggerDirective,
  // [!code ++:1]
  PaperclipIcon,
  TagIcon
} from "@sinequa/galactik";

@Component({
  selector: "card-menu, CardMenu, cardmenu",
  imports: [
    // …
    TagIcon,
    InboxIcon,
    // [!code ++:1]
    PaperclipIcon,
    MenuTriggerDirective
  ],
  // …
})
```

**2. `card-menu.ts` — the menu entry.** In the template, &#x2A;*after the `addToCollection` item and before
`</MenuContent>`**:

```html
      <MenuContent>
        @if (appStore.allowLabels()) {
          <MenuItem value="editLabels" class="whitespace-nowrap"> … </MenuItem>
        }
        <MenuItem value="addToCollection" class="whitespace-nowrap">
          <InboxIcon />
          <span>{{ "article.addToCollection" | transloco }}</span>
        </MenuItem>
        <!-- [!code ++:6] -->
        @if (allowAI()) {
          <MenuItem value="attachToAssistant" class="whitespace-nowrap">
            <PaperclipIcon />
            <span>{{ "article.addToAIOverview" | transloco }}</span>
          </MenuItem>
        }
      </MenuContent>
```

**3. `card-menu.ts` — the class.** Four additions in `CardMenuComponent`:

```ts
export class CardMenuComponent {
  private readonly injector = inject(Injector);
  // [!code ++:1]
  selectionStore = inject(SelectionStore);
  appStore = inject(AppStore);
  queryClient = inject(QueryClient);

  article = model<Article>();

  // [!code ++:2]
  // by default add to assistant is disabled
  readonly allowAI = input(false);

  // …

  handleClick(type: string) {
    switch (type) {
      case "editLabels":
        this.editLabels();
        break;
      case "addToCollection":
        this.addToCollection();
        break;
      // [!code ++:3]
      case "attachToAssistant":
        this.attachToAssistant();
        break;
    }
  }

  // …editLabels() and addToCollection() unchanged…

  // [!code ++:3]
  attachToAssistant(): void {
    const id = this.article()?.id;
    if (!id) return;

    // [!code ++:2]
    const assistantIdsToAttach = this.selectionStore.assistantIdsToAttach();
    const ids = assistantIdsToAttach || [];

    // [!code ++:3]
    if ((assistantIdsToAttach || []).indexOf(id) === -1) {
      ids.push(id);
    }

    // [!code ++:4]
    // update the selection store with the new list of article ids to attach,
    // the spread operator is used to create a new array, which is necessary to trigger change detection in the store
    this.selectionStore.update({ assistantIdsToAttach: [...ids] });
  }
}
```

The store is the only link with the assistant: `AssistantComponent` reads `assistantIdsToAttach` and attaches
those documents to the conversation. The new array (`[...ids]`) is what triggers change detection.

**4. `record-card.ts` and `record-card.html`.** The compact card of `/search` has no context menu of its own, so the
menu comes back here: import it, declare the input, and render `<card-menu>` with the flag.

```ts
import { cn } from "cn";
import { CardMenuComponent } from "../card-menu"; // [!code ++]

@Component({
  imports: [
    // …
    EyeIcon,
    CardMenuComponent, // [!code ++]
    CheckboxComponent
  ],
  // …
})
export class RecordCard {
  cn = cn;
  public readonly customMetadata = input<CustomMetadata[] | undefined>([{ title: "labels", fields: ["public_label", "private_label"] }]);
  public readonly article = model<Article>({} as Article);
  public readonly strategy = input<SelectionStrategy>();

  // [!code ++:2]
  // by default add to assistant is disabled
  public readonly allowAI = input<boolean>(false);
  // …
}
```

In the template, the menu goes at the end of the title row — the `<section>` that holds the source icon, the title link,
the bookmark button and the preview button — &#x2A;*right after the preview `<button>`**:

```html
            <button variant="tertiary" size="sm" [iconOnly]="true" … (click)="openPreview($event)">
              <eye-icon />
              <span class="sr-only">{{ "openPreview" | transloco }}</span>
            </button>

            <!-- [!code ++:2] -->
            <!-- card context-menu -->
            <card-menu [tabIndex]="controlTabIndex()" [(article)]="article" [allowAI]="allowAI()" />
          </section>
```

The menu also lists "Edit labels" and "Add to collection", as it did on the former card: restoring the assistant
brings them back too.

**5. `slide-card.html`.** `SlideCard` extends `RecordCard`, so it inherits the `allowAI` input: only the
template changes, with the same line as above, in the `card context-menu` section:

```html
          <card-menu [tabIndex]="controlTabIndex()" [(article)]="article" /> <!-- [!code --] -->
          <card-menu [tabIndex]="controlTabIndex()" [(article)]="article" [allowAI]="allowAI()" /> <!-- [!code ++] -->
```

<Callout type="warn" title="Add the input on both sides, or on neither">
  The result component is mounted with `ngComponentOutlet`, which throws on an input the component does not
  declare. If you restore `allowAI` in `search-all.html` (AI Overview step) but not in `record-card.ts`, the
  result list fails to render.
</Callout>

**5. `search-all.html`: the multi-selection bar.** `<MultiSelectionToolbar>` shows its own "Add to the AI
Overview" action only when the host opts in, because the library cannot tell whether the application embeds an
assistant. Bind `allowAI`:

```html
<MultiSelectionToolbar
  id="search-zone-selection"
  data-page-zone="selection"
  tabindex="-1"
  class="z-(--z-multiselection)"
  [allowAI]="true" <!-- [!code ++] -->
  [hint]="'searchZones.selectionHint' | transloco"
```

The bar still checks that the assistant is allowed and that user input is enabled in the backend
configuration, so `true` is the right value here. The input exists from the `@sinequa/atomic-angular` version
that introduced it (see the changelog): on an older version the template does not compile.

Previous: [Step 7: AI Overview](/mint/integration/reintegrate-assistant/ai-overview)
Next: [Step 10: preview tabs](/mint/integration/reintegrate-assistant/preview-tabs)
