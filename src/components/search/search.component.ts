import { FocusMonitor, FocusOrigin } from "@angular/cdk/a11y";
import {
  booleanAttribute,
  Component,
  computed,
  DestroyRef,
  Directive,
  effect,
  ElementRef,
  inject,
  input,
  model,
  output,
  signal,
  viewChild
} from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { FormControl, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { provideTranslocoScope, TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { getState } from "@ngrx/signals";
import { toast } from "ngx-sonner";
import { debounceTime, Subject } from "rxjs";

import { CCApp, warn } from "@sinequa/atomic";
import { AppStore, AutocompleteService, QueryParamsStore, SearchItem } from "@sinequa/atomic-angular";
import {
  ButtonComponent,
  cn,
  DialogService,
  SearchInputComponent,
  SearchInputFooter,
  SendHorizontalIconComponent,
  SparklesIcon,
  type SearchVariants
} from "@sinequa/ui";

import { SavedSearchPopover } from "./saved-search-popover/saved-search-popover";

@Component({
  selector: "app-search",
  imports: [
    ReactiveFormsModule,
    TranslocoPipe,
    ButtonComponent,
    SendHorizontalIconComponent,
    SparklesIcon,
    SearchInputComponent,
    SavedSearchPopover,
    SearchInputFooter
  ],
  templateUrl: "./search.component.html",
  host: {
    "(keydown.enter)": "emitText($event)"
  },
  styles: [
    `
      :host {
        /* Hides cancel button from input that as type='search' */
        input[type="search"]::-webkit-search-cancel-button {
          -webkit-appearance: none;
        }
      }
    `
  ],
  providers: [provideTranslocoScope("search-input")]
})
export class SearchComponent {
  cn = cn;

  // search input reference (optional: read before view init by the projected autocomplete)
  inputComponent = viewChild<SearchInputComponent>(SearchInputComponent);

  /**
   * The `ngCombobox` instance of the inner SearchInput. The projected
   * autocomplete binds its `ngComboboxPopup` template to it, and the
   * expansion state replaces the former Dropdown open/close logic.
   */
  combobox = computed(() => this.inputComponent()?.combobox());
  // search input footer reference
  searchFooterComponent = viewChild.required<ElementRef>("searchInputFooter");

  protected readonly route = inject(ActivatedRoute);
  protected readonly router = inject(Router);
  protected readonly autocompleteService = inject(AutocompleteService);
  protected readonly queryParamsStore = inject(QueryParamsStore);
  protected readonly appStore = inject(AppStore);
  protected readonly translocoService = inject(TranslocoService);
  protected readonly dialogService = inject(DialogService);
  protected readonly appFeatures = this.appStore.general()?.features;

  public readonly showSave = input(true, { transform: booleanAttribute });
  public readonly variant = input<SearchVariants["variant"]>("default");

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

  // Since SearchInputFooter is always defined, it has its p-2 class making a blank space,
  // this computed allows to remove the padding
  protected hasFooter = computed(() => !!this.searchFooterComponent().nativeElement.childNodes.length);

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
    e.stopImmediatePropagation();
    const text = this.searchInputText()?.trim() ?? "";

    if (this.allowAdvancedFilters() && text === "") {
      return;
    }
    if (this.allowEmptySearch() === false && text.length === 0) {
      const message = this.translocoService.translate("searchInput.allowEmptySearch");
      console.warn(message);
      toast.info(message);
      return;
    }

    if (this.allowEmptySearch() || !!text) {
      this.validated.emit(text);
      this.collapse();
    }
  }

  onSearch(e: Event) {
    e.stopImmediatePropagation();
    this.collapse();
    const text = this.searchInputText()?.trim() ?? "";
    if (this.allowEmptySearch() === false && text.length === 0) {
      const message = this.translocoService.translate("searchInput.allowEmptySearch");
      warn(message);
      toast.info(message);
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
    this.router.navigate(["/assistant"], { queryParams: { q: this.searchInputText(), f: this.filters() } });
  }

  /**
   * Handles click events by stopping the event's immediate propagation
   * and closing the associated dropdown component.
   *
   * @param e - The event object triggered by the click.
   */
  handleClick(e: Event): void {
    // click comes from the filter button in the footer, we don't want the input to be focused again
    // so we stop the event propagation and close the popup
    e.stopImmediatePropagation();
    this.collapse();
  }
}

@Directive({
  selector: ".search-footer, search-footer, SearchFooter, searchfooter",
  standalone: true
})
export class SearchFooter {}
