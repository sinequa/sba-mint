import { FocusMonitor, FocusOrigin } from "@angular/cdk/a11y";
import { booleanAttribute, Component, computed, DestroyRef, effect, ElementRef, inject, input, model, output, signal, viewChild } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { FormControl, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { provideTranslocoScope, TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { getState } from "@ngrx/signals";
import { debounceTime, Subject } from "rxjs";

import { CCApp, notify, warn } from "@sinequa/atomic";
import { AppStore, QueryParamsStore, SavedSearchPopover, SearchItem } from "@sinequa/atomic-angular";
import { ButtonComponent, SearchBarComponent, type SearchBarVariants } from "@sinequa/galactik";
import { SparklesIcon } from "@sinequa/ui";
import { cn } from "cn";

@Component({
  selector: "app-search",
  imports: [ReactiveFormsModule, TranslocoPipe, ButtonComponent, SparklesIcon, SearchBarComponent, SavedSearchPopover],
  templateUrl: "./search.html",
  host: {
    "(keydown.enter)": "emitText($event)",
    "(focusout)": "collapseOnFocusLeave($event)"
  },
  // no styles: galactik's SearchBar already neutralizes the native
  // `input[type=search]` clear/reveal pseudo-elements
  providers: [provideTranslocoScope("search-input")]
})
export class SearchComponent {
  cn = cn;

  // search bar reference (optional: read before view init by the projected autocomplete)
  inputComponent = viewChild<SearchBarComponent>(SearchBarComponent);

  /**
   * The `ngCombobox` instance of the inner SearchBar. The projected
   * autocomplete binds its `ngComboboxPopup` template to it, and the
   * expansion state replaces the former Dropdown open/close logic.
   */
  combobox = computed(() => this.inputComponent()?.combobox());

  protected readonly route = inject(ActivatedRoute);
  protected readonly router = inject(Router);
  protected readonly queryParamsStore = inject(QueryParamsStore);
  protected readonly appStore = inject(AppStore);
  protected readonly translocoService = inject(TranslocoService);
  protected readonly appFeatures = this.appStore.general()?.features;

  public readonly showSave = input(true, { transform: booleanAttribute });
  /** galactik SearchBar scale — `medium` keeps the 36px height the former SearchInput had. */
  public readonly size = input<SearchBarVariants["size"]>("medium");

  readonly debounced = output<string>();
  readonly validated = output<string>();
  readonly saved = output<SearchItem | undefined>();
  readonly selected = output<HTMLElement | null>();

  // focus monitor
  protected readonly lastFocusOrigin = signal<FocusOrigin>(null);
  private readonly focusMonitor = inject(FocusMonitor);

  public readonly searchInputText = model<string>("");
  private debounceInputText = new Subject<string>();

  filters = computed(() => {
    const { filters } = getState(this.queryParamsStore);
    return filters ? JSON.stringify(filters) : undefined;
  });

  hasFilters = computed(() => {
    // when the query parameters store updates, update the hasFilters signal
    // to show or hide the clear filters button
    const { filters } = getState(this.queryParamsStore);
    return Array.isArray(filters) && filters.length > 0;
  });

  protected readonly allowAI = computed(() => this.appStore.isAssistantAllowed(this.instanceId()));
  readonly instanceId = computed(() => {
    const { usePrefixName = false } = this.appFeatures?.assistant || {};
    if (usePrefixName) {
      const { name } = getState(this.appStore) as CCApp;
      return `${name}-standalone-assistant`;
    } else {
      return "standalone-assistant";
    }
  });

  protected allowEmptySearch = computed(() => {
    const { queryName } = this.route.snapshot.data;
    return this.appStore.allowEmptySearch(queryName);
  });
  allowAdvancedFilters = computed(() => this.appStore.customizationJson()?.allowAdvancedFilters);

  protected form = new FormGroup({
    searchInputText: new FormControl(this.searchInputText(), { nonNullable: true })
  });

  // el is the ElementRef of the component, it is injected by Angular and used by the AutoComplete component
  public readonly el = inject(ElementRef);
  protected readonly destroyRef = inject(DestroyRef);

  constructor() {
    this.destroyRef.onDestroy(async () => {
      const input = this.inputComponent();
      if (input) this.focusMonitor.stopMonitoring(input.searchInput());
      this.debounceInputText.complete();
    });

    // on input value change, update directly searchInputText but have debounced to emit with debounceTime
    // (the combobox expands itself while the user types)
    this.form.controls.searchInputText.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((value: string) => {
      this.searchInputText.set(value);
      this.debounceInputText.next(value);
    });

    this.debounceInputText.pipe(takeUntilDestroyed(this.destroyRef), debounceTime(300)).subscribe((value: string) => {
      this.debounced.emit(value);
    });

    // sync the input value from the query params (initial load, navigation).
    // Never while the input is focused: the store lags behind the keystrokes
    // (debounced search → params update) and the rewrite would restore
    // characters the user just deleted.
    effect(() => {
      const { text } = getState(this.queryParamsStore);
      const element = this.inputComponent()?.searchInput().nativeElement;
      if (element && document.activeElement === element) return;
      this.form.controls.searchInputText.setValue(text || "");
    });

    // focus monitor to track focus origin
    effect(() => {
      const input = this.inputComponent();
      if (!input) return;
      this.focusMonitor
        .monitor(input.searchInput(), true)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(origin => {
          this.lastFocusOrigin.set(origin);
          // URL-bar behavior: any user-driven focus (click, tap, Tab) expands the
          // suggestions — with an empty input they are the recent searches /
          // bookmarks. `program` is excluded on purpose: a programmatic refocus
          // (after committing a suggestion or validating a search) must not
          // re-expand the popup we just collapsed. `null` means blur — the
          // combobox collapses itself on focusout.
          if (origin === "keyboard" || origin === "mouse" || origin === "touch") {
            this.combobox()?.expanded.set(true);
          }
        });
    });

    // Keyboard handling attached to the input element itself: while the popup
    // is expanded, the ngCombobox keydown manager calls stopPropagation() on
    // Enter and the arrow keys, so host-level bindings never fire. Listeners
    // on the same element still run.
    // - Enter validates the search (emitText's stopImmediatePropagation also
    //   prevents the host binding from double-firing when collapsed)
    // - arrows / typing drive `navigatedSinceTyping` for the suggestion preview
    effect(() => {
      const input = this.inputComponent();
      if (!input || this.inputListenersAttached) return;
      this.inputListenersAttached = true;

      const element = input.searchInput().nativeElement as HTMLElement;
      const onKeydown = (e: KeyboardEvent) => {
        if (e.key === "Enter") this.emitText(e);
        else if (e.key === "ArrowDown" || e.key === "ArrowUp") this.navigatedSinceTyping.set(true);
      };
      const onInput = () => this.navigatedSinceTyping.set(false);

      element.addEventListener("keydown", onKeydown);
      element.addEventListener("input", onInput);
      this.destroyRef.onDestroy(() => {
        element.removeEventListener("keydown", onKeydown);
        element.removeEventListener("input", onInput);
      });
    });
  }

  private inputListenersAttached = false;

  /**
   * Whether the user pressed an arrow key since the last typed character.
   * The autocomplete uses it to only preview listbox selections that come
   * from an actual keyboard navigation — the listbox auto-selects its first
   * option whenever the suggestions render, and that programmatic selection
   * must never overwrite the text the user is typing.
   */
  readonly navigatedSinceTyping = signal(false);

  /** Collapses the suggestions popup (replaces the former Dropdown close()). */
  collapse(): void {
    this.combobox()?.expanded.set(false);
  }

  /**
   * Collapses the popup once focus leaves the search block entirely.
   *
   * The combobox does not collapse on its own here: the popup is a DOM descendant of this
   * component, so tabbing from the input walks *into* the suggestions instead of leaving them, and
   * the panel stayed open over the page once focus had moved on. `relatedTarget` tells an inside
   * move from a real exit; `null` (focus left the document) leaves the popup alone, so an
   * alt-tab does not discard what the user was reading.
   */
  protected collapseOnFocusLeave(event: FocusEvent): void {
    const next = event.relatedTarget;
    if (!next || !(next instanceof Node)) return;
    if ((this.el.nativeElement as HTMLElement).contains(next)) return;
    this.collapse();
  }

  public setInput(text: string | undefined, silent: boolean = true): void {
    if (text === undefined) return;

    this.searchInputText.set(text);
    if (!silent) this.emitText(new Event("input"));
  }

  /**
   * Bridges the SearchInput `valueChange` into the reactive form so the
   * existing `valueChanges` pipeline (debounce) keeps working.
   */
  onValueChange(value: string): void {
    this.form.controls.searchInputText.setValue(value);
  }

  /**
   * Previews a suggestion in the input while navigating with the keyboard
   * (URL-bar style): the displayed text is updated but no `valueChanges` is
   * emitted, so the suggestions list is not re-fetched under the user.
   */
  previewSuggestion(text: string): void {
    this.searchInputText.set(text);
    this.form.controls.searchInputText.setValue(text, { emitEvent: false });
  }

  protected emitText(e: Event): void {
    // Enter also triggers the browser's implicit form submission (a native GET that reloads the page and
    // drops the in-memory user override, ES-33215): cancel it, the search is driven by `validated`.
    e.preventDefault();
    e.stopImmediatePropagation();
    const text = this.searchInputText()?.trim() ?? "";

    if (this.allowAdvancedFilters() && text === "") {
      return;
    }
    if (this.allowEmptySearch() === false && text.length === 0) {
      const message = this.translocoService.translate("searchInput.allowEmptySearch");
      console.warn(message);
      notify.info(message);
      return;
    }

    if (this.allowEmptySearch() || !!text) {
      this.validated.emit(text);
      this.collapse();
    }
  }

  /**
   * Handles the SearchBar built-in send button (`search` output). The component
   * emits the current query and has already stopped the event propagation, so
   * no DOM event reaches this handler.
   */
  onSearchText(value: string): void {
    this.collapse();
    const text = value.trim();
    if (this.allowEmptySearch() === false && text.length === 0) {
      const message = this.translocoService.translate("searchInput.allowEmptySearch");
      warn(message);
      notify.info(message);
      return;
    }

    this.validated.emit(text);
  }

  /**
   * Commits a suggestion picked in the autocomplete (mouse click): writes it
   * into the input, emits `selected` and closes the popup.
   */
  commitSuggestion(text: string, element: HTMLElement | null): void {
    this.form.controls.searchInputText.setValue(text);
    this.searchInputText.set(text);
    this.selected.emit(element);
    this.collapse();
  }

  handleRouting(e: Event): void {
    // to prevent the routerLink to be triggered when selecting an autocomplete item with the keyboard
    e.preventDefault();
    e.stopImmediatePropagation();
    // the button is only `aria-disabled` (see the template), so guard here too
    if (this.searchInputText() === "") return;
    this.router.navigate(["/assistant"], { queryParams: { q: this.searchInputText(), f: this.filters() } });
  }
}
