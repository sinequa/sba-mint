import { CdkDragDrop, DragDropModule } from "@angular/cdk/drag-drop";
import { afterNextRender, ChangeDetectorRef, Component, ElementRef, effect, inject, Injector, signal, viewChild } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Router, RouterModule } from "@angular/router";
import { TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { error } from "@sinequa/atomic";

import { ApplicationService, Basket, DeleteCollection, TranslocoDateImpurePipe, UserSettingsStore } from "@sinequa/atomic-angular";
import { RowGridComponent } from "@components/row-grid/row-grid";
import { ButtonComponent, InputControlDirective } from "@sinequa/galactik";
import { BarsIcon, InboxIcon, PenToSquareIcon, TrashIcon } from "@sinequa/ui";

@Component({
  selector: "Collections",
  imports: [
    RouterModule,
    FormsModule,
    TranslocoPipe,
    DragDropModule,
    ButtonComponent,
    InputControlDirective,
    RowGridComponent,
    InboxIcon,
    PenToSquareIcon,
    TrashIcon,
    BarsIcon
  ],
  template: `
    <h1 class="mt-6 mb-4 flex items-center gap-2 text-2xl font-semibold">
      <InboxIcon aria-hidden="true" />
      {{ "myCollections" | transloco }}
    </h1>

    <!-- No tabindex on any of these buttons. They carried tabindex="0" and tabindex="1": a positive
         value pulls the button ahead of every other control on the page, which is why it is an
         anti-pattern. DOM order already gives the right sequence.
         The input-control attribute is galactik's equivalent of the @sinequa/ui directive that used
         to style input[type=text] implicitly — galactik styles inputs only when asked. -->
    @if (creating()) {
      <span class="flex gap-(--spacing-2xs)">
        <input
          #createInput
          input-control
          type="text"
          autocomplete="off"
          spellcheck="false"
          [attr.aria-label]="'collections.collectionName' | transloco"
          [attr.placeholder]="'collections.collectionName' | transloco"
          [ngModel]="newCollectionName()"
          (ngModelChange)="newCollectionName.set($event)"
          (keydown.enter)="postCreate()"
          (keydown.escape)="$event.preventDefault(); onCreate()" />

        <button variant="secondary" class="w-fit" [attr.title]="'collections.cancelCreation' | transloco" (click)="onCreate()">
          {{ "collections.cancelCreation" | transloco }}
        </button>
        <button [attr.title]="'collections.save' | transloco" [disabled]="!newCollectionName().trim()" (click)="postCreate()">
          {{ "collections.save" | transloco }}
        </button>
      </span>
    } @else {
      <div class="row-reverse flex">
        <button [attr.title]="'collections.createCollection' | transloco" (click)="onCreate()">
          {{ "collections.createCollection" | transloco }}
        </button>
      </div>
    }

    <!-- cdkDropList sits on the grid host and cdkDrag on each projected row: CdkDrag finds its
         container by injection (inject(CDK_DROP_LIST, {skipSelf: true})), not by DOM parentage, so
         the rows still register even though row-grid generates the elements between them. -->
    <row-grid
      class="mt-(--spacing-md) block"
      cdkDropList
      [items]="tmpCollections"
      [ariaLabel]="'myCollections' | transloco"
      [trackBy]="trackCollection"
      gridClass="gap-0"
      cellClass="rounded-(--radius-xs) focus-visible:-outline-offset-2"
      [cdkDropListData]="tmpCollections"
      (cdkDropListDropped)="dropped($event)"
      (rowActivate)="openCollection($event)">
      <ng-template let-collection let-index="index">
        @if (modifiedIndex() === undefined || modifiedIndex() !== index) {
          <!-- The row opens the collection in search, so it is a link rather than a clickable li:
               onClick did nothing but router.navigate(["/search"], { queryParams: { b: name } }).
               The role="listitem" is gone too — redundant on a li, and it silently pulled in the
               ListItem directive of @sinequa/ui, whose entire colour layer is dead. -->
          <div
            class="group grid grid-cols-[auto_min-content_min-content_min-content] items-center rounded-(--radius-xs) hover:bg-(--bg-primary-lighter)"
            cdkDrag>
            <!-- No per-row icon: the page heading already carries the inbox. -->
            <a
              class="flex items-center p-(--spacing-3xs) focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--stroke-focus)"
              [routerLink]="['/search']"
              [queryParams]="{ b: collection.name }">
              <span class="mx-(--spacing-2xs)">{{ collection.name }}</span>
            </a>

            <button
              variant="tertiary"
              size="sm"
              [iconOnly]="true"
              class="invisible group-focus-within:visible group-hover:visible [@media(hover:none)]:visible"
              [attr.aria-label]="'renameCollection' | transloco"
              (click)="$event.stopPropagation(); onEdit(collection, index)">
              <PenToSquareIcon />
            </button>

            <button
              variant="tertiary"
              size="sm"
              [iconOnly]="true"
              class="invisible text-(--font-error-base) group-focus-within:visible group-hover:visible [@media(hover:none)]:visible"
              [attr.aria-label]="'collections.deleteCollection' | transloco"
              (click)="$event.stopPropagation(); deleteCollection(collection, index)">
              <TrashIcon />
            </button>

            <!-- Drag handle: cdkDrag makes the row draggable with a mouse, and this button is its
                 visible affordance. It is decorative for assistive technology, reordering having no
                 keyboard equivalent here — worth its own ticket. -->
            <button variant="tertiary" size="sm" [iconOnly]="true" aria-hidden="true" tabindex="-1">
              <BarsIcon />
            </button>
          </div>
        } @else {
          <input
            class="grow"
            #renameInput
            input-control
            type="text"
            autocomplete="off"
            spellcheck="false"
            [attr.aria-label]="'collections.collectionName' | transloco"
            [attr.placeholder]="'collections.collectionName' | transloco"
            [ngModel]="collectionName()"
            (ngModelChange)="collectionName.set($event)"
            (keydown.enter)="onBlur($event)"
            (keydown.escape)="onBlur($event)"
            (blur)="onBlur($event)" />
        }
      </ng-template>
    </row-grid>
  `,
  providers: [TranslocoDateImpurePipe]
})
export class CollectionsComponent {
  private readonly router = inject(Router);
  readonly userSettingsStore = inject(UserSettingsStore);
  readonly transloco = inject(TranslocoService);
  readonly applicationService = inject(ApplicationService);
  private readonly injector = inject(Injector);

  readonly renameInput = viewChild<ElementRef>("renameInput");
  readonly createInput = viewChild<ElementRef>("createInput");

  collectionName = signal<string>("");
  newCollectionName = signal<string>("");
  creating = signal<boolean>(false);
  modifiedIndex = signal<number | undefined>(undefined);

  tmpCollections: Basket[] = [];

  constructor(cdr: ChangeDetectorRef) {
    afterNextRender(this.setTitle.bind(this));

    effect(() => {
      const baskets = this.userSettingsStore.baskets();
      this.tmpCollections = baskets.map(c => Object.assign({}, c));
      cdr.markForCheck();
    });

    this.transloco.langChanges$.subscribe(this.setTitle.bind(this));
  }

  dropped(drop: CdkDragDrop<Basket[]>) {
    if (drop.currentIndex === drop.previousIndex) {
      return;
    }
    this.tmpCollections.splice(drop.currentIndex, 0, this.tmpCollections.splice(drop.previousIndex, 1)[0]);
    this.save().catch(err => error("update basket failed!", err));
  }

  protected readonly trackCollection = (collection: Basket, index: number) => collection.name + index;

  /** Enter on a row opens the collection in search, as clicking its link does. */
  protected openCollection(collection: Basket): void {
    this.router.navigate(["/search"], { queryParams: { b: collection.name } }).catch(err => error("navigation to /search failed!", err));
  }

  onEdit(collection: Basket, index: number): void {
    if (this.modifiedIndex() === index) return;

    this.collectionName.set(collection.name);
    this.modifiedIndex.set(index);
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
    let modifiedName = false;
    if (this.collectionName().trim()) {
      const collection = this.tmpCollections[this.modifiedIndex()!];
      modifiedName = collection.name !== this.collectionName();
      collection.name = this.collectionName().trim();
    }
    this.modifiedIndex.set(undefined);
    if (modifiedName) this.save();
  }

  postCreate(): void {
    if (!this.newCollectionName().trim()) return;

    const collection: Basket = { name: this.newCollectionName().trim() };
    this.userSettingsStore.createBasket(collection).catch(err => error("create basket failed!", err));
    this.newCollectionName.set("");
    this.creating.set(false);
  }

  deleteCollection(collection: Basket, index: number) {
    DeleteCollection.call({ collection, index }, { injector: this.injector });
  }

  async create(): Promise<void> {
    if (!this.collectionName()) return;
    await this.userSettingsStore.createBasket({ name: this.collectionName() });
  }

  async save(): Promise<void> {
    await this.userSettingsStore.updateBaskets(this.tmpCollections);
  }

  /**
   * Sets the page title to the translated "mySavedSearches" text.
   * Uses the transloco service to get the localized title and updates
   * the application title through the applicationService.
   * @private
   */
  private setTitle() {
    const title = this.transloco.translate("myCollections");
    this.applicationService.setTitle(title);
  }
}
