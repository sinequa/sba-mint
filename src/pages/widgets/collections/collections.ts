import { afterNextRender, Component, computed, ElementRef, inject, Injector, linkedSignal, signal, viewChild } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Router, RouterModule } from "@angular/router";
import { provideTranslocoScope, TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { error, notify } from "@sinequa/atomic";

import { ApplicationService, Basket, DeleteCollection, UserSettingsStore } from "@sinequa/atomic-angular";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  GripVerticalIcon,
  ButtonComponent,
  InboxIcon,
  InputComponent,
  InputControlDirective,
  PenToSquareIcon,
  PlusIcon,
  RowGridComponent,
  SortableDirective,
  SortableItemDirective,
  TagComponent,
  TrashIcon,
  LinkComponent
} from "@sinequa/galactik";
import { LibraryPageComponent, LibrarySort } from "../library/library-page";
import { LibraryRowComponent } from "../library/library-row";

@Component({
  selector: "Collections",
  host: { class: "contents" },
  imports: [
    RouterModule,
    FormsModule,
    TranslocoPipe,
    ButtonComponent,
    InputComponent,
    InputControlDirective,
    TagComponent,
    RowGridComponent,
    SortableDirective,
    SortableItemDirective,
    LibraryPageComponent,
    LinkComponent,
    LibraryRowComponent,
    PenToSquareIcon,
    TrashIcon,
    GripVerticalIcon,
    ArrowUpIcon,
    ArrowDownIcon,
    PlusIcon
  ],
  template: `
    <library-page
      [heading]="'myCollections' | transloco"
      [icon]="icon"
      [emptyTitle]="'library.collections.empty' | transloco"
      [emptyText]="'library.collections.emptyText' | transloco"
      [total]="collections().length"
      [shown]="visible().length"
      [sortOptions]="sortOptions()"
      [(filter)]="filter"
      [(sort)]="sort">
      <button toolbar-actions variant="primary" (click)="onCreate()">
        <PlusIcon />
        {{ "library.collections.new" | transloco }}
      </button>
      <button empty-action variant="primary" (click)="onCreate()">
        <PlusIcon />
        {{ "library.collections.new" | transloco }}
      </button>

      <!-- The new collection form: under the toolbar, and in the empty state too. -->
      @if (creating()) {
        <form below-toolbar class="mb-(--spacing-md) flex flex-wrap items-end gap-(--spacing-2xs)" (submit)="$event.preventDefault(); postCreate()" (keydown.escape)="onCreate()">
          <div class="flex min-w-48 grow basis-60 flex-col gap-(--spacing-3xs)">
            <label for="new-collection-name" class="text-(length:--size-base) font-semibold">{{ "library.collections.name" | transloco }}</label>
            <input-group>
              <input
                #createInput
                id="new-collection-name"
                input-control
                type="text"
                autocomplete="off"
                spellcheck="false"
                [ngModel]="newCollectionName()"
                [ngModelOptions]="{ standalone: true }"
                (ngModelChange)="newCollectionName.set($event)" />
            </input-group>
          </div>
          <button type="submit" variant="primary" [disabled]="!newCollectionName().trim()">{{ "library.collections.create" | transloco }}</button>
          <button type="button" variant="secondary" (click)="onCreate()">{{ "library.collections.cancel" | transloco }}</button>
        </form>
      }

      <!-- sortable sits on the grid host and sortableItem on each projected row, as the rows are rendered
           from sortable.items(): the order shown while an item is dragged, not the stored one. The
           directive only reports the new order, saving it is up to the page. Disabled outside the
           custom order: a reorder of a filtered or sorted view would not mean anything. -->
      @if (manualOrder() && visible().length > 1) {
        <p class="mb-(--spacing-2xs) text-(length:--size-xs) text-(--font-primary-muted) pointer-coarse:hidden">{{ "library.collections.reorderHint" | transloco }}</p>
      }

      <row-grid
        (keydown.alt.arrowup)="onMoveKey($event, -1)"
        (keydown.alt.arrowdown)="onMoveKey($event, 1)"
        [sortable]="visible()"
        #sortable="sortable"
        [sortableDisabled]="!manualOrder()"
        [sortableAnnounce]="announceMove"
        (reorder)="reorder($event)"
        [items]="sortable.items()"
        [ariaLabel]="'myCollections' | transloco"
        [trackBy]="trackCollection"
        gridClass="gap-(--spacing-2xs)"
        cellClass="rounded-(--radius-sm) focus-visible:-outline-offset-2"
        (rowActivate)="openCollection($event)">
        <ng-template let-collection let-index="index">
          @if (modified() !== collection) {
            <library-row [sortableItem]="collection">
              <!-- The same handle, at the same place, as the alerts list. Kept in the layout (invisible)
                   when there is nothing to reorder, so switching the sort does not shift the rows. -->
              <grip-vertical-icon
                handle
                aria-hidden="true"
                class="shrink-0 cursor-grab text-(--font-neutral-muted) opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 pointer-coarse:hidden"
                [class.invisible]="!manualOrder() || visible().length < 2" />
              <a link size="md" class="inline-block max-w-full min-h-6 font-semibold break-words whitespace-normal after:absolute after:inset-0 after:rounded-(--radius-sm) after:content-['']" [routerLink]="['/search']" [queryParams]="{ b: collection.name }">{{ collection.name }}</a>
              <div class="mt-(--spacing-4xs) flex items-center gap-(--spacing-2xs) text-(length:--size-xs) text-(--font-primary-muted)">
                @if (collection.ids?.length; as count) {
                  <Tag variant="primary" scheme="sage" size="xs">{{ "library.collections.documents" | transloco: { count } }}</Tag>
                } @else {
                  <Tag variant="secondary" size="xs">{{ "library.collections.empty1" | transloco }}</Tag>
                }
              </div>

              <ng-container actions>
                <button
                  variant="tertiary"
                  [iconOnly]="true"
                  class="focus-visible:-outline-offset-2"
                  [attr.aria-label]="'library.collections.rename' | transloco: { name: collection.name }"
                  (click)="$event.stopPropagation(); onEdit(collection)">
                  <PenToSquareIcon />
                </button>
                <button
                  variant="tertiary"
                  [iconOnly]="true"
                  class="text-(--font-error-base) focus-visible:-outline-offset-2"
                  [attr.aria-label]="'library.collections.remove' | transloco: { name: collection.name }"
                  (click)="$event.stopPropagation(); deleteCollection(collection)">
                  <TrashIcon />
                </button>

                <!-- Alt + arrows (on the grid) is the keyboard way to reorder; these buttons are for touch screens,
                     where there is neither a native drag nor a keyboard. Only in the custom order and with
                     no filter: elsewhere "up" would not mean anything. -->
                @if (manualOrder()) {
                  <span class="hidden items-center pointer-coarse:flex">
                    <button
                      variant="tertiary"
                      [iconOnly]="true"
                      class="focus-visible:-outline-offset-2"
                      [disabled]="index === 0"
                      [attr.aria-label]="'library.collections.moveUp' | transloco: { name: collection.name }"
                      (click)="$event.stopPropagation(); move(collection, -1)">
                      <ArrowUpIcon />
                    </button>
                    <button
                      variant="tertiary"
                      [iconOnly]="true"
                      class="focus-visible:-outline-offset-2"
                      [disabled]="index === visible().length - 1"
                      [attr.aria-label]="'library.collections.moveDown' | transloco: { name: collection.name }"
                      (click)="$event.stopPropagation(); move(collection, 1)">
                      <ArrowDownIcon />
                    </button>
                  </span>
                }
              </ng-container>
            </library-row>
          } @else {
            <input-group>
              <input
                #renameInput
                input-control
                type="text"
                autocomplete="off"
                spellcheck="false"
                [attr.aria-label]="'library.collections.name' | transloco"
                [ngModel]="collectionName()"
                (ngModelChange)="collectionName.set($event)"
                (keydown.enter)="onBlur($event)"
                (keydown.escape)="onBlur($event)"
                (blur)="onBlur($event)" />
            </input-group>
          }
        </ng-template>
      </row-grid>

      <p role="status" class="sr-only">{{ moved() }}</p>
    </library-page>
  `,
  providers: [provideTranslocoScope("collections")]
})
export class CollectionsComponent {
  private readonly router = inject(Router);
  readonly userSettingsStore = inject(UserSettingsStore);
  readonly transloco = inject(TranslocoService);
  readonly applicationService = inject(ApplicationService);
  private readonly injector = inject(Injector);

  readonly renameInput = viewChild<ElementRef>("renameInput");
  readonly createInput = viewChild<ElementRef>("createInput");

  protected readonly icon = InboxIcon;

  collectionName = signal<string>("");
  newCollectionName = signal<string>("");
  creating = signal<boolean>(false);

  /** The collection being renamed, by reference: its place in the visible list is not its place in the store. */
  protected readonly modified = signal<Basket | undefined>(undefined);

  /** Working copy of the stored collections, reordered and renamed here before being saved. */
  protected readonly collections = linkedSignal<Basket[]>(() => this.userSettingsStore.baskets().map(c => Object.assign({}, c)));

  protected readonly filter = signal("");
  protected readonly sort = signal<LibrarySort | null>(null);
  protected readonly moved = signal("");

  protected readonly sortOptions = computed<LibrarySort[]>(() => [
    { key: "manual", label: this.transloco.translate("library.sortManual") },
    { key: "alpha", label: this.transloco.translate("library.sortAlpha") },
    { key: "size", label: this.transloco.translate("library.sortSize") }
  ]);

  /** Reordering only means something on the full list, in the order the user chose. */
  protected readonly manualOrder = computed(() => (this.sort()?.key ?? "manual") === "manual" && !this.filter().trim());

  protected readonly visible = computed(() => {
    const filter = this.filter().trim().toLowerCase();
    const list = filter ? this.collections().filter(c => c.name.toLowerCase().includes(filter)) : [...this.collections()];

    switch (this.sort()?.key) {
      case "alpha":
        return list.sort((a, b) => a.name.localeCompare(b.name));
      case "size":
        return list.sort((a, b) => (b.ids?.length ?? 0) - (a.ids?.length ?? 0));
      default:
        return list;
    }
  });

  constructor() {
    afterNextRender(this.setTitle.bind(this));

    this.transloco.langChanges$.subscribe(this.setTitle.bind(this));
  }

  /** The order the user dropped (or Alt + arrowed) a collection into. */
  protected reorder(list: Basket[]): void {
    this.collections.set(list);
    this.save().catch(err => error("update basket failed!", err));
  }

  /** What a screen reader hears after a keyboard move made by the directive itself. */
  protected readonly announceMove = (collection: Basket, position: number, total: number) =>
    this.transloco.translate("library.collections.position", { name: collection.name, position, total });

  /**
   * Alt + ↑ / ↓ on a row of the grid. The directive's own shortcut only fires when the sortable
   * element has the focus, and here the focus is on the grid cell that wraps it, so it is handled on
   * the grid: the collection is found from the row inside the focused cell.
   */
  protected onMoveKey(event: Event, delta: -1 | 1): void {
    if (!this.manualOrder()) return;

    const target = event.target as HTMLElement;
    const row = target.closest('[role="gridcell"], [role="row"]')?.querySelector("library-row");
    const index = row ? Array.from(target.closest("row-grid")?.querySelectorAll("library-row") ?? []).indexOf(row) : -1;
    const collection = this.visible()[index];
    if (!collection) return;

    event.preventDefault();
    this.move(collection, delta);
  }

  /** Moves a collection one place up or down, and says where it landed. */
  protected move(collection: Basket, delta: -1 | 1): void {
    const list = [...this.collections()];
    const from = list.indexOf(collection);
    const to = from + delta;
    if (from < 0 || to < 0 || to >= list.length) return;

    list.splice(to, 0, list.splice(from, 1)[0]);
    this.collections.set(list);
    this.moved.set(this.transloco.translate("library.collections.position", { name: collection.name, position: to + 1, total: list.length }));
    this.save().catch(err => error("update basket failed!", err));
  }

  protected readonly trackCollection = (collection: Basket) => collection.name;

  /** Enter on a row opens the collection in search, as clicking its link does. */
  protected openCollection(collection: Basket): void {
    this.router.navigate(["/search"], { queryParams: { b: collection.name } }).catch(err => error("navigation to /search failed!", err));
  }

  onEdit(collection: Basket): void {
    if (this.modified() === collection) return;

    this.collectionName.set(collection.name);
    this.modified.set(collection);
    setTimeout(() => {
      this.renameInput()?.nativeElement.focus();
    });
  }

  onCreate(): void {
    if (this.creating()) {
      this.creating.set(false);
      return;
    }

    this.creating.set(true);
    setTimeout(() => {
      this.createInput()?.nativeElement.focus();
    }, 1);
  }

  onBlur(e: Event): void {
    e.preventDefault();
    e.stopImmediatePropagation();

    const collection = this.modified();
    if (!collection) return;

    const name = this.collectionName().trim();
    const renamed = !!name && collection.name !== name;
    if (renamed) collection.name = name;

    this.modified.set(undefined);
    if (renamed) {
      this.collections.update(list => [...list]);
      this.save();
    }
  }

  postCreate(): void {
    const name = this.newCollectionName().trim();
    if (!name) return;

    this.userSettingsStore.createBasket({ name }).catch(err => error("create basket failed!", err));
    notify.success(this.transloco.translate("library.collections.created", { name }), { duration: 4000 });
    this.newCollectionName.set("");
    this.creating.set(false);
  }

  deleteCollection(collection: Basket) {
    DeleteCollection.call({ collection, index: this.collections().indexOf(collection) }, { injector: this.injector });
  }

  async save(): Promise<void> {
    await this.userSettingsStore.updateBaskets(this.collections());
  }

  /** Sets the page title to the translated "myCollections" text. */
  private setTitle() {
    const title = this.transloco.translate("myCollections");
    this.applicationService.setTitle(title);
  }
}
