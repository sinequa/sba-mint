import { Component, computed, effect, inject, input, model, output } from "@angular/core";
import { TranslocoService } from "@jsverse/transloco";
import { PreviewData } from "@sinequa/atomic";
import { AppStore, CConverter } from "@sinequa/atomic-angular";
import { SelectComponent } from "@sinequa/galactik";

/** One configured converter, paired with the matching entry of `previewData.conversions`. */
export type ConverterOption = CConverter & {
  conversion: NonNullable<PreviewData["conversions"]>[number] | undefined;
};

/**
 * Converter (multi-format) select
 *
 * Usage:
 * ```html
 * <converter-select
 *    [previewData]="previewData()"
 *    (onConversionSelect)="conversion.set($event)" />
 * ```
 *
 * Renders the dropdown that lets the user pick which converter/format to preview, built from the
 * `general.converters` configured with `display: true` and matched against the loaded
 * `previewData.conversions`. It only renders when the `previewMultiConversion` feature is enabled
 * and at least one matching conversion exists — otherwise the host is hidden (zero footprint), so it
 * can be dropped into any layout (a tab bar row, a toolbar, etc.) without leaving a gap.
 *
 * The selected {@link CConverter} is emitted via `onConversionSelect` and should be fed into
 * `<preview-content [conversion]="...">` so the previewed URL switches accordingly.
 */
@Component({
  selector: "converter-select",
  standalone: true,
  imports: [SelectComponent],
  template: `
    @if (converterOptions().length) {
      <!-- w-auto cancels the SelectMenu's own w-full (it is built as a full-width form field);
           tailwind-merge inside the component resolves the conflict. -->
      <SelectMenu size="sm" class="w-auto" [options]="converterOptions()" [label]="optionLabel" [(value)]="currentConversion" />
    }
  `,
  host: {
    // a real display, so the host lines up as a flex item instead of an inline box
    class: "inline-flex items-center",
    "[class.hidden]": "!converterOptions().length"
  }
})
export class ConverterSelectComponent {
  protected readonly appStore = inject(AppStore);
  protected readonly translocoService = inject(TranslocoService);

  /** Loaded preview data, whose `conversions` are matched against the configured converters. */
  previewData = input<PreviewData | undefined>(undefined);
  /** Emits the currently selected converter (or undefined when none applies). */
  onConversionSelect = output<CConverter | undefined>();

  previewMultiConversion = computed(() => this.appStore.general()?.features?.previewMultiConversion);

  /**
   * Selected option. `null` and not `undefined` when empty: that is the empty state galactik's
   * SelectMenu binds to.
   */
  currentConversion = model<ConverterOption | null>(null);

  /** Option label — SelectMenu takes a text function, so the translation happens here. */
  protected readonly optionLabel = (option: ConverterOption) => this.translocoService.translate(option.name);

  /** Configured converters (display: true) that have a matching conversion in the preview data. */
  converters = computed(() =>
    !this.previewData()?.conversions?.length
      ? undefined
      : this.appStore
          .general()
          ?.converters?.filter(
            converter =>
              converter.display && this.previewData()?.conversions?.some(c => c.converterName === converter.converter && c.format === converter.format)
          )
  );

  /** All options for the converters dropdown */
  converterOptions = computed(() => {
    // return [] if the feature is disabled or there are no available conversions
    const converters = this.converters();
    if (!this.previewMultiConversion() || !converters?.length) return [];

    return (
      converters
        .map(converter => ({
          ...converter,
          conversion: this.previewData()?.conversions?.find(c => c.converterName === converter.converter && c.format === converter.format)
        }))
        // sort to have defaults first, then primaries, then others
        .sort((a, b) => ((a.default && !b.default) || (!a.default && !b.default && a.primary && !b.primary) ? -1 : 1))
    );
  });

  constructor() {
    effect(() => {
      // setting the current conversion to the first conversion
      // (the conversions being sorted to be defaults then primaries first, the first element will always be the one to pick by default)
      const [first] = this.converterOptions();
      if (this.previewMultiConversion() && first) {
        this.currentConversion.set(first);
      }
    });

    effect(() => {
      if (this.previewMultiConversion()) {
        this.onConversionSelect.emit(this.currentConversion() ?? undefined);
      }
    });
  }
}
