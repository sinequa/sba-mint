import { NgTemplateOutlet } from "@angular/common";
import {
  afterNextRender,
  ApplicationRef,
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
  untracked,
  viewChild
} from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { provideTranslocoScope, TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { Article as A, LegacyFilter } from "@sinequa/atomic";
import {
  ApplicationService,
  AppStore,
  CConverter,
  DocumentLocatorComponent,
  MetadataComponent,
  OverflowActionsComponent,
  PreviewContentComponent,
  PreviewFindPanelComponent,
  PreviewHeaderComponent,
  PreviewService,
  QueryParamsStore,
  SelectionService,
  SelectionStore,
  SourceComponent,
  TranslocoDateImpurePipe
} from "@sinequa/atomic-angular";
import {
  ButtonComponent,
  BreakpointObserverService,
  CalendarDayIcon,
  DialogTitleComponent,
  FolderIcon,
  SheetBodyComponent,
  SheetComponent,
  SheetHeaderComponent,
  TooltipDirective,
  XMarkIcon
} from "@sinequa/galactik";
import { injectMetadataFilter } from "@core/composables/inject-metadata-filter";
import { PreviewTabsComponent } from "./preview-tabs/preview-tabs";
import { morphSurface } from "./preview-transition";

type Article = A & {
  [key: string]: string[] | undefined;
};

/** Where the preview is drawn: inline in the page, or in a modal side sheet. */
export type PreviewMode = "panel" | "sheet";

/** What the header of the preview offers. */
export type PreviewNavbarConfig = {
  /** `false` makes the title plain text instead of a link that opens the document. */
  showOpenButton?: boolean;
};

/**
 * Preview component
 *
 * Usage:
 * ```html
 * <preview></preview>
 * <preview mode="sheet" [compact]="isMobile()"></preview>
 * ```
 * This component displays the preview of the selected article along with its header (the title, its actions and
 * its metadata) and tabs.
 *
 * `expanded` is a third state of the same container, never a second preview: one `<preview-content>`,
 * one iframe, one document fetch (a large document is not downloaded twice just to be shown bigger).
 * The surface that holds them changes shape in place — a panel is promoted to the top layer with the
 * Popover API, a sheet is restyled — and the results of the find field are pinned beside the document. Nothing is ever re-parented, which
 * would reload the iframe.
 *
 * `mode` picks the container, and nothing else changes:
 * - `panel` (default): the preview is drawn where the element is, and the host sizes it;
 * - `sheet`: the preview lives in a modal side sheet (the galactik `Sheet`, a native `<dialog>`).
 *   That is where its keyboard and screen-reader behaviour comes from — focus trap, focus handed
 *   back to whatever opened the document, `Escape` from anywhere, the rest of the page made inert.
 *   The selected article drives the sheet: an effect opens it when a document is selected and
 *   closes it when the selection goes away.
 */
@Component({
  selector: "preview, Preview",
  providers: [provideTranslocoScope({ scope: "preview" })],
  imports: [
    NgTemplateOutlet,
    PreviewTabsComponent,
    PreviewHeaderComponent,
    PreviewFindPanelComponent,
    PreviewContentComponent,
    SheetComponent,
    SheetHeaderComponent,
    SheetBodyComponent,
    DialogTitleComponent,
    TranslocoPipe,
    TranslocoDateImpurePipe,
    DocumentLocatorComponent,
    MetadataComponent,
    SourceComponent,
    ButtonComponent,
    TooltipDirective,
    OverflowActionsComponent,
    XMarkIcon,
    CalendarDayIcon,
    FolderIcon
  ],
  templateUrl: "./preview.html",
  host: {
    // Target of the preview buttons' aria-controls on the cards (RGAA 7.1): one preview per page.
    id: "preview-panel",
    "[class]": "hostClass()",
    // -1, not 1: a positive tabindex jumps the element ahead of the whole document and no one can
    // reason about the resulting order. What the panel needs is to be focusable by script, which
    // is exactly what -1 gives — see the focus handover in the constructor.
    // Panel only: in a sheet the focus belongs to the dialog, and the host is display:contents.
    "[attr.tabindex]": "isSheet() ? null : -1",
    // Named region: the panel is rendered after an endlessly growing result list, so being able to
    // reach it by region is the difference between finding it and not. In a sheet the dialog is
    // the named container instead (see `[ariaLabel]` on the Sheet).
    "[attr.role]": "isSheet() ? null : 'region'",
    "[attr.aria-label]": "isSheet() ? null : regionLabel()"
  }
})
export class PreviewComponent {
  protected readonly previewTabs = viewChild(PreviewTabsComponent);

  /* injectables */
  protected readonly selectionStore = inject(SelectionStore);
  protected readonly selectionService = inject(SelectionService);
  protected readonly previewservice = inject(PreviewService);
  protected readonly applicationService = inject(ApplicationService);
  private readonly transloco = inject(TranslocoService);
  private readonly breakpointService = inject(BreakpointObserverService);
  protected readonly queryParamsStore = inject(QueryParamsStore);
  private readonly applyMetadataFilter = injectMetadataFilter();
  protected readonly labels = inject(AppStore).getLabels();

  onClose = output();

  /** Container the preview is drawn in. */
  readonly mode = input<PreviewMode>("panel");
  /** Side the sheet slides in from (`mode="sheet"` only). */
  readonly position = input<"left" | "right">("right");
  /**
   * Forces the compact sheet — the document's title in a header, `preview-content` below, full
   * width — whatever the viewport (`mode="sheet"` only).
   *
   * Left unset it follows `BreakpointObserverService`, whose threshold is 768px. A page that
   * switches its own layout at another width passes its own flag instead: /search sends tablets
   * into its mobile branch at 1024px, and reading the service here rendered the desktop variant of
   * the sheet between 768 and 1023px — a 75%-wide document panel inside a phone layout.
   */
  readonly compact = input<boolean | undefined>(undefined);
  /** Full-width sheet with square corners, whatever the content variant (`mode="sheet"` only). */
  readonly fullscreen = input(false);

  /** `false` for a narrower host (e.g. /chat's ResizablePanel) without preview/summary/discussion tabs — renders `<preview-content>` directly instead. */
  readonly showTabs = input(true);
  /** `false` hides the search-in-document pill (and its popover) entirely. */
  readonly showAdvancedSearch = input(true);
  /** Header overrides (`showOpenButton`). Named after the navbar the header replaced. */
  readonly navbarConfig = input<PreviewNavbarConfig>({});
  /** `true` for a narrower host — tighter header padding. */
  readonly compactHeader = input(false);
  /** `false` stops the previewed document from hijacking the browser tab title (e.g. /chat, which keeps its own title). */
  readonly setPageTitle = input(true);

  protected readonly isSheet = computed(() => this.mode() === "sheet");
  protected readonly isCompact = computed(() => this.compact() ?? this.breakpointService.isMobile());

  /**
   * Host classes.
   *
   * Panel: a single-column grid, so the root div keeps the 'align-self: stretch' height it had when
   * the panel was a second column — a plain block would need an h-full that changes how the
   * document's ancestors resolve their height (and with it, how a scroll walks out of the iframe).
   * The radius matches the surface the panel fills (--radius-lg on its container in
   * search-all.html): the host is what takes the focus, so without it the focus ring drew a
   * rectangle around a rounded panel. Same fix as the filter button's pill in atomic-angular.
   * The ring is drawn *inside* the panel. The host takes the focus as soon as a document opens
   * (see the handover in the constructor), and the panel can sit flush against edges of the window,
   * so an outward ring, the browser default included, would be clipped on those sides with nothing
   * left to scroll. A negative offset keeps it on the panel's own surface, where it is always whole.
   *
   * Sheet: `contents`. The Sheet renders its `<dialog>` in place and its own host is display:contents,
   * so a box on this element would only ever be an empty one — and a `display:none` from a page
   * above would keep the dialog from generating a box at all, top layer included.
   */
  protected readonly hostClass = computed(() =>
    this.isSheet()
      ? "contents"
      : "grid w-full rounded-(--radius-lg) focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--stroke-focus)"
  );

  /* models used by inner components */
  protected readonly loading = computed(() => !this.previewservice.DOMContentLoaded());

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
    return article as Article;
  });

  /**
   * The generic title, as a signal. `transloco.translate()` read inside a `computed` is evaluated once:
   * the panel was named « Preview » in an interface that is in French (RGAA 7.1, 8.7) because the
   * French file was not loaded yet, and it stayed that way after the language changed. The service
   * (not `translateSignal`) resolves the key in the root namespace instead of this component's
   * "preview" scope.
   */
  private readonly previewTitle = toSignal(this.transloco.selectTranslate("pageTitle.preview"), { initialValue: "" });

  /** Names the panel — the open document, or the generic preview title when untitled. */
  protected readonly regionLabel = computed(() => this.selectionStore.article?.()?.title || this.previewTitle());

  /**
   * The header's wrapper. `relative` anchors the loading bar at its foot. The bar of actions below it has its own
   * top padding, so the header ends with just enough bottom padding to keep the two apart.
   */
  protected readonly headerClasses = computed(() =>
    this.compactHeader() ? "relative px-(--spacing-xs) pt-(--spacing-xs) pb-(--spacing-3xs)" : "relative px-(--spacing-md) pt-(--spacing-md) pb-(--spacing-3xs)"
  );

  /** The title of the header: the document's, or the generic preview title while there is no article yet. */
  protected readonly title = computed(() => this.article()?.title || this.regionLabel());

  /** Only an http(s) link is something the document can be opened on: `window.open` on anything else is a trap. */
  protected readonly isExternalLinkValid = computed(() => {
    const url = this.article()?.url1;
    if (!url) return false;
    try {
      const { protocol } = new URL(url);
      return protocol === "http:" || protocol === "https:";
    } catch {
      return false;
    }
  });

  /** Where the title links to: the document itself, unless the host turned that off or the link is not valid. */
  protected readonly externalHref = computed(() =>
    this.navbarConfig().showOpenButton !== false && this.isExternalLinkValid() ? this.article()!.url1 : undefined
  );

  protected readonly hasLabels = computed(() => {
    const article = this.article();
    if (!article) return false;
    const publicLabels = article[this.labels.public];
    const privateLabels = article[this.labels.private];
    return (publicLabels && publicLabels.length > 0) || (privateLabels && privateLabels.length > 0);
  });

  /** Full width when compact; three quarters of the viewport otherwise. */
  protected readonly sheetSize = computed(() => (this.isFull() && !this.expanded() ? ("full" as const) : undefined));
  private readonly isFull = computed(() => this.fullscreen() || this.isCompact());

  /** The expand button only makes sense where there is a bigger container to grow into. */
  protected readonly canExpand = computed(() => !(this.isSheet() && this.isFull()));

  /** The preview is shown big, with the results of its find field pinned beside the document. */
  protected readonly expanded = signal(false);

  /**
   * Classes of the sheet itself.
   *
   * A full-width sheet takes galactik's own `full` look: a card inset from every edge of the viewport,
   * rounded on all four corners — nothing to add here. (It used to be forced square and borderless, back
   * when `full` meant flush against the viewport.)
   *
   * Expanded, the sheet leaves its edge and becomes a centered box almost as big as the window.
   *
   * `!` is load-bearing for the expanded state: the sheet's `side` variant states one flush edge and a
   * single pair of rounded corners, tailwind-merge does not recognise the `rounded-l-(--var)` form, and
   * both sets of classes reach the element. The important flag is what settles the cascade.
   */
  protected readonly sheetClass = computed(() => {
    // The box is only the room the two cards sit in (see `columnClass`): no background, border or shadow of its own.
    if (this.expanded()) return "inset-4! h-[calc(100dvh-2rem)]! w-[calc(100vw-2rem)]! max-w-none! border-0! bg-transparent! p-0! shadow-none!";
    return this.isFull() ? "" : "w-[75%] max-w-dvw";
  });

  /**
   * The element that changes shape. Panel: the surface div, which is the popover. Sheet: the
   * `<dialog>` of the galactik Sheet (this div then just lays the content out).
   *
   * The UA stylesheet of `[popover]` (fixed, inset 0, fit-content, border, padding, overflow:auto,
   * `display:none` while closed) is reset below for the in-flow state: author rules win over it
   * whatever their specificity, so plain utilities are enough — `flex` brings it back from
   * `display:none` and the popover stays in the page, ready to be promoted by `showPopover()`.
   */
  protected readonly surfaceClass = computed(() => {
    if (this.isSheet()) return this.expanded() ? "relative flex max-w-[inherit] gap-(--spacing-md)" : "relative flex max-w-[inherit]";
    // Expanded, the surface is only the room for two cards side by side: the document's (`columnClass`) and the results'.
    return this.expanded()
      ? "fixed inset-4 m-0 flex h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-none gap-(--spacing-md) border-0 bg-transparent p-0 text-(--layer-page-font) backdrop:bg-black/40"
      : "relative m-0 flex h-auto w-auto max-w-[inherit] overflow-visible border-0 bg-transparent p-0 text-inherit [inset:auto]";
  });

  /**
   * The document's column: header, action bar and iframe. Expanded, it is a card — the one that grows out of the panel,
   * see `morphSurface` — with the results of the find field in a card of its own beside it.
   */
  protected readonly columnClass = computed(() =>
    this.expanded()
      ? "relative flex max-w-[inherit] min-w-0 flex-1 flex-col overflow-hidden rounded-(--radius-lg) border border-(--stroke-neutral-disabled) bg-(--layer-page-layer) text-(--layer-page-font) shadow-(--shadow-3)"
      : "relative flex max-w-[inherit] min-w-0 flex-1 flex-col"
  );

  /**
   * Where the results of the find field show. Docked, in a popover under the field; expanded, there is room to pin
   * them in a card beside the document (`<preview-find-panel>`): the same iframe, never reloaded.
   */
  protected readonly findPanel = computed<"popover" | "pinned">(() => (this.expanded() ? "pinned" : "popover"));

  protected readonly surface = viewChild<ElementRef<HTMLElement>>("surface");
  /** The document's column: what the view transition morphs between the panel (or sheet) and the expanded card. */
  private readonly column = viewChild<ElementRef<HTMLElement>>("column");

  private readonly sheet = viewChild<SheetComponent>("sheet");
  private readonly appRef = inject(ApplicationRef);

  /** Siblings made `inert` while a panel is expanded, so the page behind it is out of reach. */
  private inerted: HTMLElement[] = [];

  /** Toggles the expanded view, morphing the surface between the two shapes. */
  protected toggleExpanded(): void {
    if (!this.canExpand()) return;
    const next = !this.expanded();
    void morphSurface(this.column()?.nativeElement ?? null, () => this.setExpanded(next));
  }

  private setExpanded(expanded: boolean): void {
    const surface = this.surface()?.nativeElement;
    // A sheet is already a modal dialog: restyling it is enough. A panel has to be promoted.
    const popover = !this.isSheet() && surface?.matches("[popover]") ? surface : undefined;

    if (!expanded) {
      this.unlockBackground();
      popover?.hidePopover();
    }
    this.expanded.set(expanded);
    // The new state is captured by the view transition as soon as this returns.
    this.appRef.tick();

    if (expanded && popover) {
      popover.showPopover();
      this.lockBackground(popover);
      popover.focus({ preventScroll: true });
    }
  }

  /**
   * Makes everything but the expanded panel inert: unlike a `<dialog>` opened with `showModal()`, a
   * popover has no focus trap and does not make the page behind it inert. The siblings of each of the
   * panel's ancestors are marked, so the panel itself stays reachable without being re-parented.
   */
  private lockBackground(element: HTMLElement): void {
    this.unlockBackground();
    let node: HTMLElement | null = element;
    while (node && node !== this.document.body) {
      const parent: HTMLElement | null = node.parentElement;
      if (!parent) break;
      for (const sibling of Array.from(parent.children)) {
        if (sibling !== node && sibling instanceof HTMLElement && !sibling.inert) {
          sibling.inert = true;
          this.inerted.push(sibling);
        }
      }
      node = parent;
    }
  }

  private unlockBackground(): void {
    for (const element of this.inerted) element.inert = false;
    this.inerted = [];
  }

  /** `Escape` leaves the expanded view first; only a second one closes a sheet. */
  protected onEscape(event: Event): void {
    if (!this.expanded()) return;
    event.preventDefault();
    event.stopPropagation();
    this.toggleExpanded();
  }

  /**
   * Apply filter from the metadata click
   * @param field field to filter on
   * @param value value from the filter
   */
  protected onMetadataClick({ filter, event }: { filter: LegacyFilter; event: Event }): void {
    event.stopImmediatePropagation();
    this.applyMetadataFilter(filter);
  }

  conversion = signal<CConverter | undefined>(undefined);
  host = inject(ElementRef<HTMLElement>);
  document = inject(DOCUMENT);
  private readonly injector = inject(Injector);

  /**
   * Whatever had the focus when a sheet was opened, so closing it gives it back.
   *
   * A native dialog does this on its own — but it records the focus at the instant `showModal()`
   * runs, and that is one change-detection pass after the click that selected the document, by
   * which time the focus has already left the result. Measured: the browser restored the focus to
   * `<body>` while the result it came from was still in the page, perfectly focusable.
   */
  private sheetOpener: HTMLElement | null = null;

  /**
   * The close button of the header. Drops the selection first — and the `id` of the URL with it, which would
   * otherwise bring the preview back when the user navigates back to the page — then, in a sheet, closes the
   * dialog (and `closeEnd` then tells the host); in a panel the host is told right away.
   */
  protected onCloseClicked(): void {
    // `patch()` does not write `id` in the URL (it only knows q, f, p, s, t, b, n), so it could not take it out: the
    // selection service does, with the selection. The store is told without a navigation, which would race with it.
    this.queryParamsStore.patch({ id: "" }, undefined, { syncUrl: false });
    this.selectionService.clearCurrentArticle();

    this.unlockBackground();
    this.expanded.set(false);
    const sheet = this.sheet();
    if (this.isSheet() && sheet) sheet.close();
    else this.onClose.emit();
  }

  /** The title opens the document in a new tab, through the service, which audits the click. */
  protected onTitleClick(event: MouseEvent): void {
    event.preventDefault();
    const article = this.article();
    if (article) this.previewservice.openExternal(article as A);
  }

  /**
   * The sheet has finished sliding out — through its close button, `Escape`, or a click on the
   * scrim. Dropping the selection is what closes the loop: the effect in the constructor sees it and
   * leaves the sheet closed.
   *
   * `closeEnd` and not `closed`: the latter fires when closing *starts*, and clearing the article
   * then destroys the content of a sheet that is still on screen. Measured — it slid out empty.
   */
  protected onSheetClosed(): void {
    this.expanded.set(false);
    this.selectionService.clearCurrentArticle();

    const opener = this.sheetOpener;
    this.sheetOpener = null;
    if (opener && opener !== this.document.body && opener.isConnected) opener.focus({ preventScroll: true });

    this.onClose.emit();
  }

  constructor(destroyRef: DestroyRef) {
    // Where the focus came from, so closing the panel gives it back instead of dropping it on the
    // body. Null when the document was opened by mouse — nothing to restore in that case. A sheet
    // does its own handover (see `onSheetClosed`).
    const opener = this.document.activeElement as HTMLElement | null;
    destroyRef.onDestroy(() => {
      this.unlockBackground();
      if (this.isSheet()) return;
      if (opener && opener !== this.document.body && opener.isConnected) opener.focus({ preventScroll: true });
    });

    // Hand the focus to the panel when a document opens. Without this the panel is unreachable in
    // practice: it follows the result list in the DOM, and that list keeps growing as the user
    // scrolls, so no realistic number of Tab presses ever gets there.
    //
    // Not in a sheet: both halves of the handover are then the browser's job — `showModal()` moves
    // the focus into the dialog, and closing it hands the focus back. Doing it ourselves as well is
    // not merely redundant, it is harmful: the deferred `focus()` lands *after* the dialog has
    // closed and pins the focus on a panel that is no longer displayed.
    effect(() => {
      if (!this.selectionStore.article?.()) return;
      if (this.isSheet()) return;
      afterNextRender(() => this.host.nativeElement.focus({ preventScroll: true }), { injector: this.injector });
    });

    // The selection drives the sheet, not the other way round. It is the `id` that counts, not the
    // article: an agent selection (/chat) can carry only an id, with no article ever in the store.
    //
    // `untracked` is load-bearing. `open()` and `close()` both read the sheet's own `isOpen` signal
    // to stay idempotent, and a read inside an effect is a subscription: without it, closing the
    // sheet flipped `isOpen`, the effect re-ran, saw the article still selected and reopened it on
    // the spot. Measured — the dialog emitted `cancel`, then `close`, then went straight back to
    // `open=true`, and Escape appeared to do nothing at all.
    effect(() => {
      const sheet = this.sheet();
      const id = this.id();
      if (!sheet) return;

      untracked(() => {
        if (!id) {
          sheet.close();
          return;
        }

        if (!sheet.isOpen()) {
          // Anything already inside the sheet is not an opener — that would hand the focus back
          // to an element the closed dialog has just hidden, and the focus would land nowhere.
          const active = this.document.activeElement as HTMLElement | null;
          this.sheetOpener = active && !active.closest("preview") ? active : null;
        }
        sheet.open();
      });
    });

    // Tab title: a side effect, so it lives in an effect and not in the `article` computed.
    // Fallback for untitled documents — translated so the tab title never stays English in a
    // French/German interface (RGAA 8.6).
    effect(() => {
      if (!this.setPageTitle()) return;
      const article = this.article();
      const title = article?.title || this.previewTitle();
      if (article && title) this.applicationService.setTitle(title);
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
