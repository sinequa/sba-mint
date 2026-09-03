import { Component, computed, effect, inject, output, signal } from "@angular/core";
import { PreviewNavbarComponent } from "@shared/preview/preview-navbar/preview-navbar";
import { TranslocoPipe } from "@jsverse/transloco";
import { Article as A, LegacyFilter, PreviewData } from "@sinequa/atomic";
import {
  AppStore,
  CConverter,
  ConverterSelectComponent,
  DocumentLocatorComponent,
  MetadataComponent,
  PreviewContentComponent,
  PreviewHeaderComponent,
  PreviewService,
  QueryParamsStore,
  SelectionStore,
  TranslocoDateImpurePipe
} from "@sinequa/atomic-angular";
import { injectTabletBreakpoint } from "../../../core/composables/inject-tablet-breakpoint";

type Article = A & {
  [key: string]: string[] | undefined;
};

@Component({
  selector: "agent-preview",
  imports: [
    PreviewNavbarComponent,
    PreviewHeaderComponent,
    ConverterSelectComponent,
    PreviewContentComponent,
    TranslocoPipe,
    TranslocoDateImpurePipe,
    DocumentLocatorComponent,
    MetadataComponent
  ],
  template: `
    <div class="flex size-full max-w-[inherit] flex-col">
      <preview-navbar
        class="block border-b border-(--stroke-neutral-disabled)"
        [isPrimary]="!conversion() || conversion()!.primary === true || conversion()!.conversion?.isPrimary === true"
        [config]="{ showSearchButton: false, showExpandButton: !tabletBreakpoint.isTabletOrMobile() }"
        [article]="article()"
        (onClose)="onClose.emit()" />

      <div class="@container relative flex h-full flex-col gap-(--spacing-4xs)">
        @if (id()) {
          @if (article()) {
            <section class="relative hidden border-b border-(--stroke-neutral-disabled) py-(--spacing-3xs) pe-(--spacing-3xs) ps-(--spacing-xl) @min-md:block">
              <preview-header [title]="article()!.title!">
                <tr>
                  <th>{{ "location" | transloco }}</th>
                  <td class="flex items-center gap-(--spacing-2xs) overflow-hidden">
                    <DocumentLocator [article]="article()!" aggregation="Sources" />
                  </td>
                </tr>

                @if ((article()!.authors || []).length > 0) {
                  <tr>
                    <th>{{ "lastUpdatedBy" | transloco }}</th>
                    <td class="flex flex-wrap gap-(--spacing-2xs)">
                      <Metadata variant="secondary" [article]="article()!" metadata="authors" />
                    </td>
                  </tr>
                }

                @if (article()!.modified) {
                  <tr>
                    <th>{{ "lastUpdatedOn" | transloco }}</th>
                    <td class="flex gap-(--spacing-2xs)">
                      <p>{{ article()!.modified | translocoDate: "mediumDate" }}</p>
                    </td>
                  </tr>
                }

                @if (hasLabels()) {
                  <tr>
                    <th>{{ "labels" | transloco }}</th>
                    <td class="flex flex-col gap-(--spacing-3xs)">
                      <!-- public labels-->
                      <Metadata class="cursor-pointer" [article]="article()!" [metadata]="labels.public" (click)="onMetadataClick($event)" />
                      <!-- private labels -->
                      <Metadata class="cursor-pointer bg-(--bg-secondary-lightest)" [article]="article()!" [metadata]="labels.private" (click)="onMetadataClick($event)" />
                    </td>
                  </tr>
                }

                <tr>
                  <th>{{ "type" | transloco }}</th>
                  <td>
                    <Metadata class="cursor-pointer" [article]="article()!" metadata="docformat" (click)="onMetadataClick($event)" />
                  </td>
                </tr>
              </preview-header>
              <section class="absolute bottom-0 left-0 w-full overflow-hidden" [class.invisible]="!loading()">
                <div class="animate-progress h-(--spacing-4xs) bg-linear-to-r from-(--bg-accent-base-alt)/40 to-(--bg-accent-hover)/40"></div>
              </section>
            </section>
          }
          <!-- multiformat (converter) dropdown only — no summary/discussion tabs in the agent -->
          <converter-select class="self-end pt-(--spacing-3xs) pe-(--spacing-md)" [previewData]="previewData()" (onConversionSelect)="conversion.set($event)" />
          <preview-content class="h-full" [conversion]="conversion()" (onLoadedData)="previewData.set($event)" />
        } @else {
          <preview-content class="h-full" />
        }
      </div>
    </div>
  `
})
export class AgentPreview {
  previewService = inject(PreviewService);
  private readonly selectionStore = inject(SelectionStore);
  protected readonly tabletBreakpoint = injectTabletBreakpoint();
  protected readonly queryParamsStore = inject(QueryParamsStore);
  protected readonly labels = inject(AppStore).getLabels();

  onClose = output();

  // The selection id drives the structural gate. In the agent, a document/reference is selected via
  // SelectionStore.update({ id }) WITHOUT an article (unlike the assistant, which also sets article),
  // so gating on `article` would hide the preview + converter dropdown. The id is set synchronously on
  // selection and stays set for the whole load, so <preview-content> mounts once and is never
  // destroyed/recreated mid-load — recreating it killed the in-flight preview and left an endless spinner.
  id = computed(() => this.selectionStore.id?.());

  // `article` is used only for the header/navbar. It is decoupled from the structural gate above so
  // that resolving it (undefined → record) never remounts <preview-content>. Since the selection often
  // carries no article in the agent, fall back to the loaded preview record.
  article = signal<Article | undefined>(undefined);

  // Loaded preview data (feeds the converter dropdown) and the currently selected converter.
  previewData = signal<PreviewData | undefined>(undefined);
  conversion = signal<CConverter | undefined>(undefined);

  loading = computed(() => !this.previewService.DOMContentLoaded());

  protected readonly hasLabels = computed(() => {
    const article = this.article();
    const publicLabels = article?.[this.labels.public];
    const privateLabels = article?.[this.labels.private];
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

  constructor() {
    effect(() => {
      const events = this.previewService.events();

      if (events === "loading") {
        this.article.set(undefined);
        this.previewData.set(undefined);
        this.conversion.set(undefined);
      }

      if (events === "loaded") {
        const record = (this.selectionStore.article?.() ?? this.previewService.previewData?.record) as Article;
        this.article.set(record);
      }
    });
  }
}
