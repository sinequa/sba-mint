import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { provideTranslocoScope } from "@jsverse/transloco";
import { PreviewComponent } from "@shared/preview/preview";
import { injectTabletBreakpoint } from "@core/composables/inject-tablet-breakpoint";
import { LibraryNavComponent } from "./library/library-nav";

@Component({
  selector: "widgets-layout",
  imports: [RouterOutlet, PreviewComponent, LibraryNavComponent],
  template: `
    <!-- The inset layout of the settings of atomic-angular: the navigation sits on a tinted surface and the
         page is a white card set into it. Stacked on a narrow screen, with the navigation above the card.

         The layout takes the whole height left by the shell, and it is the list, not the page, that
         scrolls: the shell gives <main> no height of its own (the agent and search pages size
         themselves the same way), so the height is stated here, 100dvh minus what the shell keeps
         around the content: the fixed mobile header, or on desktop the margin of the inset on both
         sides. overflow-hidden keeps the tinted surface from ever scrolling with the card. -->
    <div
      class="flex flex-col gap-(--spacing-xs) overflow-hidden rounded-(--radius-2xl) bg-(--bg-primary-lighter) p-(--spacing-xs) max-md:h-[calc(100dvh-var(--mobile-header-height))] md:h-[calc(100dvh-var(--spacing-2xs)*2)] md:flex-row">
      <div class="shrink-0 p-(--spacing-3xs) md:w-60 md:p-(--spacing-sm)">
        <library-nav />
      </div>

      <!-- The column holding the single card a library page renders (header, then the list that scrolls). The
           pages and library-page take no box of their own, so the cards are its direct children. -->
      <div class="flex min-h-0 min-w-0 grow flex-col gap-(--spacing-xs)">
        <router-outlet />
      </div>
    </div>
    <!-- compact on the ipad range too (1024px), not just true mobile (768px): the full <preview>
         and its "expand" button opening a desktop dialog is too cramped there (ES-30542). -->
    <preview mode="sheet" [compact]="tabletBreakpoint.isTabletOrMobile()" />
  `,
  providers: [provideTranslocoScope("bookmarks", "searches", "collections", "alerts", "sort-selector", "article")]
})
export class WidgetsLayout2Component {
  protected readonly tabletBreakpoint = injectTabletBreakpoint();
}
