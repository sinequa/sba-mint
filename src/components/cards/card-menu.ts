import { Component, inject, Injector, input, model } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";
import { Article as A, error } from "@sinequa/atomic";
import { AddToCollection, AppStore, EditLabels, SelectionStore } from "@sinequa/atomic-angular";
import { MenuComponent, MenuContentComponent, MenuItemComponent, MenuTriggerDirective } from "@sinequa/galactik";
import { ButtonComponent, EllipsisVerticalIcon, IconButtonComponent, InboxIcon, PaperclipIcon, TagIcon } from "@sinequa/ui";
import { QueryClient } from "@tanstack/angular-query-experimental";

type Article = A & {
  [key: string]: unknown;
};

@Component({
  selector: "card-menu, CardMenu, cardmenu",
  standalone: true,
  imports: [
    ButtonComponent,
    MenuComponent,
    MenuContentComponent,
    MenuItemComponent,
    TranslocoPipe,
    EllipsisVerticalIcon,
    TagIcon,
    InboxIcon,
    PaperclipIcon,
    IconButtonComponent,
    MenuTriggerDirective
  ],
  template: `
    @let buttonLabel = "article.openMenu" | transloco;
    <button
      [menuTrigger]="menu"
      variant="none"
      icon-button
      [title]="buttonLabel"
      [attr.aria-label]="buttonLabel"
      [attr.tabindex]="tabIndex()"
      (click)="$event.stopPropagation()">
      <span class="sr-only">{{ buttonLabel }}</span>
      <EllipsisVerticalIcon />
    </button>

    <Menu #menu="menu" (itemSelected)="handleClick($event)" placement="right-start" class="invisible group-hover:visible">
      <MenuContent>
        @if (appStore.allowLabels()) {
          <MenuItem value="editLabels" class="whitespace-nowrap">
            <TagIcon />
            <span>{{ "article.editLabels" | transloco }}</span>
          </MenuItem>
        }
        <MenuItem value="addToCollection" class="whitespace-nowrap">
          <InboxIcon />
          <span>{{ "article.addToCollection" | transloco }}</span>
        </MenuItem>
        @if (allowAI()) {
          <MenuItem value="attachToAssistant" class="whitespace-nowrap" variant="ai">
            <PaperclipIcon />
            <span>{{ "article.addToAIOverview" | transloco }}</span>
          </MenuItem>
        }
      </MenuContent>
    </Menu>
  `
})
export class CardMenuComponent {
  private readonly injector = inject(Injector);
  selectionStore = inject(SelectionStore);
  appStore = inject(AppStore);
  queryClient = inject(QueryClient);

  article = model<Article>();

  // by default add to assistant is disabled
  readonly allowAI = input(false);

  /**
   * Tab index applied to the trigger button.
   *
   * The host is a custom element, so a caller managing the focus itself — the result grid's roving
   * tabindex — cannot otherwise reach the only focusable element inside. Unset means default.
   */
  readonly tabIndex = input<number | undefined>(undefined);

  handleClick(type: string) {
    switch (type) {
      case "editLabels":
        this.editLabels();
        break;
      case "addToCollection":
        this.addToCollection();
        break;
      case "attachToAssistant":
        this.attachToAssistant();
        break;
    }
  }

  editLabels(): void {
    const article = this.article();
    if (!article) return;
    EditLabels.call(article, { injector: this.injector })
      .then(v => {
        // update the article with the new labels
        this.article.set({ ...v.article } as Article);
      })
      .catch(e => error("LabelsEditDialog error", e));
  }

  addToCollection(): void {
    const article = this.article();
    if (!article) return;
    AddToCollection.call(article, { injector: this.injector })
      .then(event => {
        if (event === "dialog-yes" || event === "dialog-no") {
          this.queryClient.invalidateQueries().catch(e => error("Error invalidating queries", e));
        }
      })
      .catch(e => error("CollectionsDialog error", e));
  }

  attachToAssistant(): void {
    const id = this.article()?.id;
    if (!id) return;

    const assistantIdsToAttach = this.selectionStore.assistantIdsToAttach();
    const ids = assistantIdsToAttach || [];

    if ((assistantIdsToAttach || []).indexOf(id) === -1) {
      ids.push(id);
    }

    // update the selection store with the new list of article ids to attach,
    // the spread operator is used to create a new array, which is necessary to trigger change detection in the store
    this.selectionStore.update({ assistantIdsToAttach: [...ids] });
  }
}
