import {
  afterNextRender,
  Component,
  computed,
  DestroyRef,
  DOCUMENT,
  ElementRef,
  effect,
  inject,
  Injector,
  input,
  output,
  signal,
  viewChild
} from "@angular/core";
import { EventManager } from "@angular/platform-browser";
import { provideTranslocoScope, TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { Article as A, LegacyFilter } from "@sinequa/atomic";
import {
  AdvancedSearch,
  ApplicationService,
  AppStore,
  CConverter,
  DocumentLocatorComponent,
  MetadataComponent,
  PreviewContentComponent,
  PreviewHeaderComponent,
  PreviewService,
  QueryParamsStore,
  SelectionStore,
  TranslocoDateImpurePipe
} from "@sinequa/atomic-angular";
import { ButtonComponent } from "@sinequa/galactik";
// icons have no galactik equivalent yet — see GALACTIK_TOKENS_MIGRATION.md
import { XMarkIcon } from "@sinequa/ui";
import { PreviewNavbarComponent, PreviewNavbarConfig } from "./preview-navbar/preview-navbar";
import { PreviewTabsComponent } from "./preview-tabs/preview-tabs";

type Article = A & {
  [key: string]: string[] | undefined;
};

/**
 * Preview component
 *
 * Usage:
 * ```html
 * <preview></preview>
 * ```
 * This component displays the preview of the selected article along with its navigation bar and tabs.
 * It also manages the extended view state for the preview.
 *
 */
@Component({
  selector: "preview, Preview",
  providers: [provideTranslocoScope({ scope: "preview" })],
  imports: [
    PreviewNavbarComponent,
    PreviewTabsComponent,
    PreviewHeaderComponent,
    AdvancedSearch,
    PreviewContentComponent,
    ButtonComponent,
    XMarkIcon,
    TranslocoPipe,
    TranslocoDateImpurePipe,
    DocumentLocatorComponent,
    MetadataComponent
  ],
  templateUrl: "./preview.html",
  host: {
    // a single-column grid, so the root div keeps the 'align-self: stretch' height it had when the
    // panel was a second column — a plain block would need an h-full that changes how the
    // document's ancestors resolve their height (and with it, how a scroll walks out of the iframe)
    // The radius matches the surface the panel fills (--radius-lg on its container in
    // search-all.html): the host is what takes the focus, so without it the focus ring drew a
    // rectangle around a rounded panel. Same fix as the filter button's pill in atomic-angular.
    // The ring is drawn *inside* the panel. The host takes the focus as soon as a document opens
    // (see the handover in the constructor), and in a sheet the panel is flush against three edges
    // of the window — measured, its border box ends exactly on them — so an outward ring, the
    // browser default included, is clipped by the window on those three sides with nothing left to
    // scroll. A negative offset keeps it on the panel's own surface, where it is always whole.
    class: "grid w-full rounded-(--radius-lg) focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--stroke-focus)",
    // -1, not 1: a positive tabindex jumps the element ahead of the whole document and no one can
    // reason about the resulting order. What the panel needs is to be focusable by script, which
    // is exactly what -1 gives — see the focus handover in the constructor.
    tabindex: "-1",
    // Named region: the panel is rendered after an endlessly growing result list, so being able to
    // reach it by region is the difference between finding it and not.
    role: "region",
    "[attr.aria-label]": "regionLabel()"
  }
})
export class PreviewComponent {
  protected readonly previewTabs = viewChild(PreviewTabsComponent);

  /* injectables */
  protected readonly selectionStore = inject(SelectionStore);
  protected readonly previewservice = inject(PreviewService);
  protected readonly applicationService = inject(ApplicationService);
  private readonly transloco = inject(TranslocoService);
  protected readonly queryParamsStore = inject(QueryParamsStore);
  protected readonly labels = inject(AppStore).getLabels();

  onClose = output();

  /** `false` for a narrower host (e.g. /chat's ResizablePanel) without preview/summary/discussion tabs — renders `<preview-content>` directly instead. */
  readonly showTabs = input(true);
  /** `false` hides the floating "search in document" panel entirely (and, unless overridden in `navbarConfig`, its toolbar toggle). */
  readonly showAdvancedSearch = input(true);
  /** `PreviewNavbarConfig` overrides merged on top of a `showSearchButton` default derived from `showAdvancedSearch`. */
  readonly navbarConfig = input<PreviewNavbarConfig>({});
  /** `true` for a narrower host — tighter header padding, and the metadata row shows from `@min-md` instead of `@min-lg`. */
  readonly compactHeader = input(false);
  /** `false` stops the previewed document from hijacking the browser tab title (e.g. /chat, which keeps its own title). */
  readonly setPageTitle = input(true);

  protected readonly resolvedNavbarConfig = computed<PreviewNavbarConfig>(() => ({
    showSearchButton: this.showAdvancedSearch(),
    ...this.navbarConfig()
  }));

  /* models used by inner components */
  protected readonly loading = computed(() => !this.previewservice.DOMContentLoaded());

  /* opens the floating advanced-search panel, overlaid on top of the document (never resizes it) */
  protected readonly extended = signal(false);

  /** The structural gate: set synchronously on selection, well before `article` resolves, so
   * `<preview-content>`/`<preview-tabs>` never gets destroyed/recreated mid-load. */
  protected readonly id = computed(() => this.selectionStore.id?.());

  protected readonly article = computed(() => {
    // `events()` is read for its dependency, not its value: an agent selection can carry only an id
    // (no article ever lands in the store), so without this the fallback below would never
    // re-evaluate once the record actually loads. Treated as absent while "loading" so a selection
    // in flight never shows the *previous* selection's record.
    const events = this.previewservice.events();
    const article = this.selectionStore.article?.() ?? (events === "loading" ? undefined : (this.previewservice.previewData?.record as Article | undefined));
    if (article && this.setPageTitle()) {
      // Fallback for untitled documents — translated so the tab title never stays English in a
      // French/German interface (RGAA 8.6). The service call (not `translateSignal`) resolves the
      // key in the root namespace instead of this component's "preview" scope.
      this.applicationService.setTitle(article.title || this.transloco.translate("pageTitle.preview"));
    }
    return article as Article;
  });

  /** Names the panel's region — the open document, or the generic preview title when untitled. */
  protected readonly regionLabel = computed(() => this.selectionStore.article?.()?.title || this.transloco.translate("pageTitle.preview"));

  /** Header section classes: tighter padding and an earlier breakpoint for narrower hosts. */
  protected readonly headerClasses = computed(() =>
    this.compactHeader()
      ? "relative hidden border-b border-(--stroke-neutral-disabled) py-(--spacing-3xs) pe-(--spacing-3xs) ps-(--spacing-xl) @min-md:block"
      : "relative hidden border-b border-(--stroke-neutral-disabled) px-(--spacing-xl) py-(--spacing-md) @min-lg:block"
  );

  protected readonly hasLabels = computed(() => {
    const article = this.article();
    const publicLabels = article[this.labels.public];
    const privateLabels = article[this.labels.private];
    return (publicLabels && publicLabels.length > 0) || (privateLabels && privateLabels.length > 0);
  });

  /**
   * Apply filter from the metadata click
   * @param field field to filter on
   * @param value value from the filter
   */
  protected onMetadataClick({ filter, event }: { filter: LegacyFilter; event: Event }): void {
    event.stopImmediatePropagation();
    this.queryParamsStore.updateFilter(filter);
  }

  /**
   * Whether the panel is being shown inside a modal `<dialog>` — which is what the sheet previewer
   * does. Both halves of the focus handover below are then the browser's job: `showModal()` moves
   * the focus into the dialog, and closing it hands the focus back to whatever opened the document.
   * Doing it ourselves as well is not merely redundant, it is harmful: the deferred `focus()` lands
   * *after* the dialog has closed and pins the focus on a panel that is no longer displayed.
   * Measured — the focus stayed on `<preview>` instead of returning to the result it came from.
   */
  private insideDialog(): boolean {
    return !!this.host.nativeElement.closest("dialog");
  }

  conversion = signal<CConverter | undefined>(undefined);
  eventManager = inject(EventManager);
  host = inject(ElementRef<HTMLElement>);
  document = inject(DOCUMENT);
  private readonly injector = inject(Injector);

  constructor(destroyRef: DestroyRef) {
    // Where the focus came from, so closing the panel gives it back instead of dropping it on the
    // body. Null when the document was opened by mouse — nothing to restore in that case.
    const opener = this.document.activeElement as HTMLElement | null;
    destroyRef.onDestroy(() => {
      if (this.insideDialog()) return;
      if (opener && opener !== this.document.body && opener.isConnected) opener.focus({ preventScroll: true });
    });

    // Hand the focus to the panel when a document opens. Without this the panel is unreachable in
    // practice: it follows the result list in the DOM, and that list keeps growing as the user
    // scrolls, so no realistic number of Tab presses ever gets there.
    effect(() => {
      if (!this.selectionStore.article?.()) return;
      if (this.insideDialog()) return;
      afterNextRender(() => this.host.nativeElement.focus({ preventScroll: true }), { injector: this.injector });
    });

    afterNextRender(() => {
      // listen on the body, not on the panel: opening it from the navbar leaves the focus on the toggle button.
      // keydown, not keyup, so preventDefault still cancels the browser default action.
      const removeEscapeListener = this.eventManager.addEventListener(this.document.body, "keydown", (event: KeyboardEvent) => {
        if (event.key !== "Escape") return;

        // Only the floating advanced-search panel is handled here. Closing the preview itself used
        // to be this listener's job too, through the SheetService of @sinequa/ui; the panel is now
        // a native <dialog>, which the browser closes on Escape from anywhere. On the search page,
        // where the preview is an inline panel and not a sheet, that call did nothing anyway —
        // measured before removing it.
        // Escape inside the panel input[type=search] would otherwise clear the field: closing is all we want
        if (this.extended()) {
          event.preventDefault();
          this.extended.set(false);
        }
      });

      destroyRef.onDestroy(() => removeEscapeListener());
    });

    // if the scrollTo event is emitted, set the active tab to preview if the active tab is not already preview
    effect(() => {
      const event = this.previewservice.events();

      // If the event is scrollTo, set the events to idle to avoid multiple triggers
      if (event === "scrollTo") {
        this.previewservice.events.set("idle");
      }
    });
  }
}
