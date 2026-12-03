import { GridCell } from "@angular/aria/grid";
import { afterRenderEffect, computed, effect, ElementRef, inject, input, model, signal, viewChild, Component, DestroyRef } from "@angular/core";
import { DomSanitizer } from "@angular/platform-browser";
import { TranslocoPipe } from "@jsverse/transloco";
import { getState } from "@ngrx/signals";

import { Article as A, LegacyFilter } from "@sinequa/atomic";
import {
  BookmarkButtonComponent,
  KeyboardShortcutsService,
  MetadataComponent,
  MissingTermsComponent,
  PreviewService,
  QueryParamsStore,
  SelectArticleDirective,
  SelectionService,
  SelectionStore,
  SelectionStrategy,
  SourceComponent,
  TranslocoDateImpurePipe
} from "@sinequa/atomic-angular";
import { ButtonComponent, CheckboxComponent, ChevronDownIcon, ChevronUpIcon, EyeIcon, LinkComponent, TooltipDirective } from "@sinequa/galactik";
import { cn } from "cn";

import { injectMetadataFilter } from "@core/composables/inject-metadata-filter";

type Tab = "attachments" | "similars";

type CustomMetadata = {
  fields: string[];
  title?: string;
};

type Article = A & {
  [key: string]: any;
};

const HIDDEN_METADATA = ["web", "htm", "html", "xhtm", "xhtml", "mht", "mhtml", "mht", "aspx", "page"];

/**
 * The extract fold, shared between the card and the page that owns the keyboard shortcut.
 *
 * A card knows how to fold; a page knows which card the focus is on and how to advertise the key.
 * These three constants are the seam, and they live here because the card is the thing being folded.
 */
export const TOGGLE_EXTRACT_EVENT = "mintToggleExtract";
/** Also the identity the card looks for to decide whether the combination is worth announcing. */
export const EXTRACT_SHORTCUT_LABEL_KEY = "shortcuts.toggleExtract";
/** Every card that folds its extract — `SlideCard` extends `RecordCard` and inherits the behaviour. */
export const RECORD_CARD_SELECTOR = "record-card, slide-card";

@Component({
  selector: "record-card, recordcard, RecordCard",
  imports: [
    BookmarkButtonComponent,
    SourceComponent,
    TranslocoDateImpurePipe,
    TranslocoPipe,
    MissingTermsComponent,
    MetadataComponent,
    ButtonComponent,
    LinkComponent,
    TooltipDirective,
    EyeIcon,
    ChevronDownIcon,
    ChevronUpIcon,
    CheckboxComponent
  ],
  templateUrl: "./record-card.html",
  // Shift+T unfolds the extract of the focused card — and the card no longer listens for the key
  // itself. The page registers the shortcut once, resolves which card has the focus and sends it
  // this event (see `search-all.ts`); the card only knows how to fold and unfold.
  //
  // Why the page and not the card: the shortcut service stacks registrations BY COMBINATION and
  // gives the key to the last one registered. Twenty cards declaring Shift+T would be twenty
  // entries in the help dialog and one working card. It also puts the combination where a user can
  // discover it — a shortcut nothing announces is a shortcut nobody has.
  //
  // WCAG 2.1.4 still holds: a character-key shortcut is allowed while it is only active when its own
  // component has focus, and that is exactly what the page's resolution does — plus the service
  // ignores keys typed into a field, so a capital T in the search box unfolds nothing.
  host: {
    "[attr.aria-keyshortcuts]": "extractShortcut()",
    "(mintToggleExtract)": "isLineClamped.set(!isLineClamped())",
    "(click)": "onHostClick($event)"
  },
  hostDirectives: [
    {
      directive: SelectArticleDirective,
      inputs: ["article", "strategy"]
    }
  ]
})
export class RecordCard {
  cn = cn;
  public readonly customMetadata = input<CustomMetadata[] | undefined>([{ title: "labels", fields: ["public_label", "private_label"] }]);
  public readonly article = model<Article>({} as Article);
  public readonly strategy = input<SelectionStrategy>();
  /**
   * Select mode of the results page: the card shows a checkbox, and a click on it ticks the document
   * instead of opening the preview (the page also passes the "emit" strategy, so the host directive stays
   * out of the way).
   */
  public readonly selectMode = input(false);

  destroyRef = inject(DestroyRef);
  sanitize = inject(DomSanitizer);
  selectionStore = inject(SelectionStore);
  queryParamStore = inject(QueryParamsStore);
  private readonly applyMetadataFilter = injectMetadataFilter();
  previewService = inject(PreviewService);
  // The host directive that opens the preview on click, so the dedicated button can trigger the
  // very same selection instead of duplicating it. Optional: host directives are not inherited,
  // and SlideCard extends this component without redeclaring them.
  private readonly selectArticle = inject(SelectArticleDirective, { self: true, optional: true });
  private readonly selectionService = inject(SelectionService);
  // The grid cell this card fills, when it is displayed inside the results grid.
  private readonly gridCell = inject(GridCell, { optional: true });
  // Read to know whether the page this card is on advertises the extract shortcut at all.
  private readonly shortcuts = inject(KeyboardShortcutsService);

  isLineClamped = signal<boolean>(true);

  // True when the clamped extract hides text, so the "show full passage" button is worth displaying.
  protected readonly isExtractTruncated = signal<boolean>(false);
  private readonly extractEl = viewChild<ElementRef<HTMLElement>>("extractEl");

  /**
   * The combination to announce on the card, or nothing.
   *
   * Read from the shortcut service rather than written as a literal, because the answer depends on
   * the page: the results page registers the toggle, the bookmarks widget renders the very same card
   * and registers nothing. An `aria-keyshortcuts="Shift+T"` there would promise a key that does
   * nothing — the attribute exists to tell a user what to press, not to describe an intention.
   */
  protected readonly extractShortcut = computed(() => this.shortcuts.shortcuts().find(s => s.labelKey === EXTRACT_SHORTCUT_LABEL_KEY)?.aria[0] ?? null);

  selected = computed(() => this.article()?.id === getState(this.selectionStore).id);
  // state of checkbox for multi-select
  checked = signal<boolean>(false);
  multiSelected = computed(() => getState(this.selectionStore).multiSelection.find(a => a.id === this.article().id));

  protected extract = computed(() => {
    if (!this.article().matchingpassages) return this.article().relevantExtracts;

    const topPassage = this.article().matchingpassages!.passages.sort((a, b) => (a.score > b.score ? -1 : 1))[0];
    return topPassage.highlightedText;
  });

  protected title = computed(() => {
    // article().displayTitle is the title used in the search results and may contain HTML tags, this will be sanitized
    const { displayTitle, title, id } = this.article();
    return this.sanitize.bypassSecurityTrustHtml(displayTitle || title || id || "");
  });

  // Plain text title, used for the tooltip and to build the title link's accessible name.
  // article().displayTitle carries highlighting markup, so strip it when it's the only value available.
  protected plainTitle = computed(() => {
    const { displayTitle, title, id } = this.article();
    return title || displayTitle?.replace(/<[^>]*>/g, "") || id || "";
  });

  // The document url, when there is one. Drives the title link's href so screen readers
  // announce it as a link and users can open it from the browser context menu.
  /** Where the document lives, as the prototype writes it: "Source › Folder › Subfolder". */
  protected locationPath = computed(() => (this.article().treepath?.[0]?.split("/").slice(1, -1) ?? []).join(" › "));

  protected documentUrl = computed(() => this.article().url1 || null);

  protected showTab = signal(false);
  protected currentTab: Tab = "attachments";

  protected docformatMetadata = computed(() => {
    if (this.article().docformat && !HIDDEN_METADATA.includes(this.article().docformat.toLowerCase()))
      return { field: "docformat", value: this.article().docformat! };

    if (this.article().doctype && !HIDDEN_METADATA.includes(this.article().doctype!.toLowerCase())) return { field: "doctype", value: this.article().doctype! };

    return undefined;
  });

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    // The checkbox's inner input is out of reach of a `tabindex` binding (galactik's Checkbox has no such input), so
    // it joins the card's shared tab index from here: the focus lands on the card and Tab walks that card's own
    // controls, instead of every card of the page keeping one more tab stop.
    afterRenderEffect(() => {
      const index = this.controlTabIndex();
      this.selectMode();
      const input = this.host.nativeElement.querySelector<HTMLInputElement>("input.checkbox-input");
      if (!input) return;
      if (index === undefined) input.removeAttribute("tabindex");
      else input.tabIndex = index;
    });

    effect(() => {
      this.checked.set(!!this.multiSelected());
      this.article().$selected = !!this.multiSelected();
    });

    // Re-measure once the extract is rendered, and whenever the clamp is toggled.
    afterRenderEffect(() => {
      this.extract();
      this.isLineClamped();
      this.measureExtract();
    });

    // Re-measure when the card width changes (window resize, preview panel opened...).
    effect(onCleanup => {
      const el = this.extractEl()?.nativeElement;
      if (!el || typeof ResizeObserver === "undefined") return;
      const observer = new ResizeObserver(() => this.measureExtract());
      observer.observe(el);
      onCleanup(() => observer.disconnect());
    });
  }

  /**
   * Fold or unfold this card's extract from its button. Same state as the Shift+T event, scoped to this card.
   * The click must not reach the card, which would open the preview (or tick the card in select mode).
   */
  protected toggleExtract(event: Event): void {
    event.stopPropagation();
    this.isLineClamped.set(!this.isLineClamped());
  }

  private measureExtract(): void {
    const el = this.extractEl()?.nativeElement;
    // Only measurable while clamped: once unfolded, keep the last value so the button stays.
    if (!el || !this.isLineClamped()) return;
    this.isExtractTruncated.set(el.scrollHeight > el.clientHeight + 1);
  }

  public toggleTab(tab: Tab): void {
    if (this.currentTab === tab) {
      this.showTab.set(!this.showTab());
      return;
    }

    this.currentTab = tab;
    this.showTab.set(true);
  }

  /**
   * Apply filter from the metadata click
   * @param field field to filter on
   * @param value value from the filter
   */
  setFilter(field: string, value: string, event: Event): void {
    event.stopImmediatePropagation();
    const filter: LegacyFilter = { field, value };
    this.queryParamStore.updateFilter(filter);
  }

  onCtrlEnter(): void {
    if (this.article()) {
      this.previewService.openExternal(this.article());
    }
  }

  /**
   * Tab index shared by every control of the card.
   *
   * The focus lands on the card itself — the grid cell wrapping it — and Tab then walks that card's
   * controls. Controls of the other cards stay out of the tab order, otherwise reaching the second
   * result would mean tabbing through the first one's four controls. `null` (no cell, e.g. the
   * bookmarks widget on the home page) leaves the natural behaviour untouched — Angular drops an
   * `attr.tabindex` bound to `undefined`.
   */
  protected readonly controlTabIndex = computed(() => (this.gridCell ? (this.gridCell.active() ? 0 : -1) : undefined));

  /**
   * Opens the preview from the card's own button.
   *
   * The click is stopped rather than left to bubble: the host directive would then run a second
   * time on the very same article.
   */
  protected openPreview(event: Event): void {
    event.stopPropagation();
    if (this.selectArticle) this.selectArticle.onClick();
    else this.selectionService.setCurrentArticle(this.article());
  }

  onMetadataClick({ filter, event }: { filter: LegacyFilter; event: Event }): void {
    event.stopImmediatePropagation();
    this.applyMetadataFilter(filter);
  }

  /** A click on the card while selecting ticks it. Buttons and the checkbox's own label look after themselves. */
  protected onHostClick(event: Event): void {
    if (!this.selectMode()) return;
    if ((event.target as HTMLElement).closest("button, label")) return;
    this.toggleMultiSelect();
  }

  /** The checkbox of the select mode was ticked or unticked. */
  protected onSelectToggle(): void {
    this.toggleMultiSelect();
  }

  onMultiSelectToggle(event: Event): void {
    event.stopImmediatePropagation();
    this.toggleMultiSelect();
  }

  private toggleMultiSelect(): void {
    this.checked.set(!this.checked());

    if (this.article()) {
      this.article().$selected = !this.article().$selected;

      if (this.article().$selected) this.selectionStore.addArticleToMultiSelection(this.article());
      else this.selectionStore.removeArticleFromMultiSelection(this.article());
    }
  }

  openExternal(event: Event) {
    // Selecting: the title is part of the card, a click ticks it (the event goes on to the host) and the link stays shut.
    if (this.selectMode()) {
      event.preventDefault();
      return;
    }
    if (!this.article().url1) return;
    event.stopPropagation();
    // The link now carries a real href, so let openExternal do the navigation to keep
    // the audit event; without this the browser would open a second tab.
    event.preventDefault();
    this.previewService.openExternal(this.article());
  }
}
