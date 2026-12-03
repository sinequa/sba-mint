import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";
import { RadioComponent } from "@sinequa/galactik";
import { SearchWidth } from "./search-width";

let nextId = 0;

/**
 * The width of the search results, the collections, the workspaces and the home search field, as a section of the Appearance panel of the settings (`appearanceSections`).
 *
 * Desktop only: under md the results already take the whole page, so there is nothing to choose.
 */
@Component({
  selector: "app-search-width-setting",
  imports: [RadioComponent, TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "hidden md:block" },
  template: `
    <!-- Same look as the chat width picker of @sinequa/agent: two preview cards, each paired with a native radio (arrow keys move
         between them, the state is exposed). The previews stay clickable for the mouse and are decorative for assistive technologies. -->
    <fieldset class="m-0 flex min-w-0 flex-col gap-(--spacing-3xs) border-0 p-0" [attr.aria-describedby]="groupName + '-description'">
      <legend class="p-0 font-semibold text-(--font-neutral-black)">{{ "searchPage.width.title" | transloco }}</legend>
      <span [id]="groupName + '-description'" class="mb-(--spacing-xs) text-(--font-primary-base)">{{ "searchPage.width.description" | transloco }}</span>

      <div class="bg-sage-50 dark:bg-sage-900 flex flex-wrap gap-(--spacing-xl) rounded-(--radius-lg) p-(--spacing-xl)">
        @for (option of options; track option.wider) {
          <div class="flex min-w-32 flex-1 flex-col items-center gap-(--spacing-xs)">
            <div
              class="w-full cursor-pointer rounded-(--radius-md) border-(length:--stroke-xs) bg-(--bg-neutral-white) p-(--spacing-md) transition-colors"
              [class]="width.wider() === option.wider ? 'border-(--font-primary-dark)' : 'border-transparent'"
              aria-hidden="true"
              (click)="width.set(option.wider)">
              <div class="flex w-full flex-col gap-(--spacing-2xs) py-(--spacing-xs)" [class]="option.wider ? 'px-(--spacing-xs)' : 'px-(--spacing-xl)'">
                <!-- The search box, then the results: the column is what widens. -->
                <div class="mx-auto flex flex-col gap-(--spacing-2xs)" [class]="option.wider ? 'w-4/5' : 'w-2/3'">
                  <div class="relative h-5 w-full rounded-(--radius-xs) border-(length:--stroke-xs) border-(--stroke-primary-light)">
                    <div class="absolute top-1/2 left-(--spacing-3xs) size-2 -translate-y-1/2 rounded-(--radius-rounded) bg-(--bg-accent-base-alt)"></div>
                  </div>
                  <div class="bg-sage-300 dark:bg-sage-600 mt-(--spacing-3xs) h-2 w-1/2 rounded-(--radius-sm)"></div>
                  <div class="bg-sage-200 dark:bg-sage-700 h-1.5 w-full rounded-(--radius-sm)"></div>
                  <div class="bg-sage-200 dark:bg-sage-700 h-1.5 w-5/6 rounded-(--radius-sm)"></div>
                  <div class="bg-sage-300 dark:bg-sage-600 mt-(--spacing-3xs) h-2 w-2/5 rounded-(--radius-sm)"></div>
                  <div class="bg-sage-200 dark:bg-sage-700 h-1.5 w-full rounded-(--radius-sm)"></div>
                </div>
              </div>
            </div>
            <Radio [name]="groupName" [checked]="width.wider() === option.wider" (checkedChange)="$event && width.set(option.wider)">
              {{ option.labelKey | transloco }}
            </Radio>
          </div>
        }
      </div>
    </fieldset>
  `
})
export class SearchWidthSettingComponent {
  protected readonly width = inject(SearchWidth);

  protected readonly options = [
    { wider: false, labelKey: "searchPage.width.default" },
    { wider: true, labelKey: "searchPage.width.wider" }
  ];

  /** Unique per instance: the dialog can be opened again while an earlier one is still closing. */
  protected readonly groupName = `search-width-setting-${++nextId}`;
}
