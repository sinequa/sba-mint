import { afterNextRender, Component, computed, ElementRef, inject, input, output, signal, viewChild } from "@angular/core";
import { FormField, form } from "@angular/forms/signals";
import { provideTranslocoScope, TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { notify } from "@sinequa/atomic";
import { SavedSearchesService, type SearchItem, UserSettingsStore } from "@sinequa/atomic-angular";
import {
  ButtonComponent,
  createCallable,
  DialogBodyComponent,
  DialogComponent,
  DialogContentComponent,
  DialogFooterComponent,
  DialogHeaderComponent,
  type DialogResult,
  DialogTitleComponent,
  InputComponent,
  InputControlDirective,
  injectCallRef
} from "@sinequa/galactik";
import { StarIcon } from "@sinequa/ui";

/** Naming step for a new saved search — mirrors atomic-angular's `SavedSearchDialog` pattern. */
@Component({
  selector: "saved-search-name-dialog, SavedSearchNameDialog, savedsearchnamedialog",
  imports: [
    TranslocoPipe,
    ButtonComponent,
    DialogComponent,
    DialogHeaderComponent,
    DialogTitleComponent,
    DialogContentComponent,
    DialogBodyComponent,
    DialogFooterComponent,
    InputComponent,
    InputControlDirective,
    FormField
  ],
  providers: [provideTranslocoScope("search-input")],
  template: `
    <dialog #dialog (closed)="call.end($event)">
      <DialogContent size="md">
        <DialogHeader>
          <DialogTitle>{{ "searches.saved.saveYourSearch" | transloco }}</DialogTitle>
        </DialogHeader>

        <DialogBody>
          <input-group>
            <input
              input-control
              #nameInput
              type="text"
              autocomplete="off"
              spellcheck="false"
              [formField]="saveNameForm.name"
              [attr.aria-label]="'searches.saved.saveName' | transloco"
              [attr.placeholder]="'searches.saved.saveName' | transloco"
              (keydown.enter)="saveNameForm.name().value().trim() && confirm()" />
          </input-group>
        </DialogBody>

        <DialogFooter>
          <button variant="secondary" [title]="'cancel' | transloco" (click)="dialog.close()">
            {{ "cancel" | transloco }}
          </button>
          <button [title]="'confirm' | transloco" [disabled]="!saveNameForm.name().value().trim()" (click)="confirm()">
            {{ "confirm" | transloco }}
          </button>
        </DialogFooter>
      </DialogContent>
    </dialog>
  `
})
export class SavedSearchNameDialog {
  protected readonly call = injectCallRef<string, DialogResult>();
  private readonly savedSearchesService = inject(SavedSearchesService);
  private readonly transloco = inject(TranslocoService);
  private readonly dialog = viewChild<DialogComponent>(DialogComponent);
  private readonly nameInputRef = viewChild<ElementRef<HTMLInputElement>>("nameInput");

  /** Signal Forms model backing the name input, bound via `[formField]="saveNameForm.name"`. */
  protected readonly saveNameModel = signal({ name: "" });
  protected readonly saveNameForm = form(this.saveNameModel);

  constructor() {
    afterNextRender(() => {
      this.saveNameForm.name().value.set(this.call.props() || "");
      this.dialog()?.showModal();

      // showModal() just flipped isOpen() above, but Angular hasn't re-rendered
      // the `@if (isOpen())` content yet — the name input isn't in the DOM
      // until that happens, so focusing it synchronously here is a no-op.
      // Same requestAnimationFrame-deferred focus the previous popover-based
      // version of this component already relied on.
      requestAnimationFrame(() => this.nameInputRef()?.nativeElement.focus());
    });
  }

  protected confirm(): void {
    this.savedSearchesService.saveSearch(this.saveNameForm.name().value().trim());
    notify.success(this.transloco.translate("searches.saved.saved"), { duration: 2000 });
    // Closing emits (closed) → resolves the call with "dialog-confirm".
    this.dialog()?.close("dialog-confirm");
  }
}

/** Imperative entry point: `await SaveSearchName.call(initialName)`. */
export const SaveSearchName = createCallable<string, DialogResult>(SavedSearchNameDialog);

@Component({
  selector: "saved-search-popover, SavedSearchPopover, savedsearchpopover",
  imports: [TranslocoPipe, ButtonComponent, StarIcon],
  template: `
    @if (!savedSearch()) {
      <button
        variant="tertiary"
        [iconOnly]="true"
        size="sm"
        [title]="'searchInput.saveSearch' | transloco"
        [attr.aria-label]="'searchInput.saveSearch' | transloco"
        (click)="openSavedSearch($event)">
        <StarIcon />
      </button>
    } @else {
      <button
        variant="tertiary"
        [iconOnly]="true"
        size="sm"
        class="transition-transform duration-200 ease-in-out peer-disabled:opacity-50 hover:scale-110"
        [attr.title]="'searchInput.saveSearch' | transloco"
        [attr.aria-label]="'searchInput.saveSearch' | transloco"
        (click)="saveQuery($event)"
        (keydown.enter)="saveQuery($event)">
        <StarIcon solid class="animate-save" />
      </button>
    }
  `,
  host: {
    class: "flex"
  }
})
export class SavedSearchPopover {
  protected readonly userSettingsStore = inject(UserSettingsStore);
  protected readonly savedSearchesService = inject(SavedSearchesService);
  protected readonly transloco = inject(TranslocoService);

  queryText = input<string>("");

  onSavedSearch = output<SearchItem | undefined>();

  /** Returns true if the current search (current input() + filters) is in the saved searches */
  protected readonly savedSearch = computed(() => this.userSettingsStore.getSavedSearch(this.queryText()));

  async openSavedSearch(e: Event): Promise<void> {
    // stop propagation to avoid the parent to manage the click event
    e.stopPropagation();

    // open the naming dialog, pre-filled with the current search input text;
    // saving itself (and its toast) happens inside SavedSearchNameDialog
    await SaveSearchName.call(this.queryText());
  }

  protected saveQuery(event: Event): void {
    event.stopPropagation();

    const savedSearch = this.savedSearch();
    if (savedSearch) {
      // no animation when unsaving
      const index = this.savedSearchesService.getSavedSearches().indexOf(savedSearch);
      if (index !== -1) {
        this.savedSearchesService.deleteSavedSearch(index);
        notify.success(this.transloco.translate("searches.saved.deleted"), { duration: 2000 });
      }
      this.onSavedSearch.emit(savedSearch);
    }
  }
}
