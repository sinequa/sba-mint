import { NgComponentOutlet } from "@angular/common";
import { Component, inject, Type } from "@angular/core";
import { RouterLink, RouterLinkActive } from "@angular/router";
import { TranslocoPipe } from "@jsverse/transloco";
import { SavedSearchesService, UserSettingsStore } from "@sinequa/atomic-angular";
import { BookmarkIcon, HistoryIcon, InboxIcon, StarIcon } from "@sinequa/galactik";

type LibraryLink = { path: string; label: string; icon: Type<unknown>; count: () => number };

/**
 * Vertical navigation between the four library pages, each entry showing how many items its page holds.
 *
 * Same look as the navigation of the settings dialog of atomic-angular. On a narrow screen the entries sit on two columns instead of scrolling sideways, which would hide the current one. Every page is its own route, so
 * the entries are real links (back button, address bar and "open in a new tab" keep working) and the
 * current one is flagged with `aria-current="page"`, which is what a screen reader reads out and what
 * the highlight is styled from.
 */
@Component({
  selector: "library-nav",
  imports: [NgComponentOutlet, RouterLink, RouterLinkActive, TranslocoPipe],
  template: `
    <nav [attr.aria-label]="'library.nav' | transloco">
      <ul class="grid grid-cols-2 gap-(--spacing-3xs) md:flex md:flex-col">
        @for (link of links; track link.path) {
          <li>
            <a
              [routerLink]="link.path"
              routerLinkActive
              ariaCurrentWhenActive="page"
              class="flex min-h-(--row-height-md) w-full items-center justify-start gap-(--spacing-xs) rounded-(--radius-sm) px-(--spacing-xs) py-(--spacing-3xs) text-left text-(--layer-page-font) transition-colors hover:bg-(--bg-primary-light) focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-(--stroke-focus) aria-[current=page]:bg-(--bg-primary-base) aria-[current=page]:text-(--font-neutral-white) aria-[current=page]:hover:bg-(--bg-primary-base)">
              <ng-container *ngComponentOutlet="link.icon" />
              <span>{{ link.label | transloco }}</span>
              <span class="ms-auto ps-(--spacing-2xs) text-(length:--size-sm) tabular-nums">{{ link.count() }}</span>
            </a>
          </li>
        }
      </ul>
    </nav>
  `
})
export class LibraryNavComponent {
  private readonly userSettings = inject(UserSettingsStore);
  private readonly savedSearches = inject(SavedSearchesService);

  protected readonly links: LibraryLink[] = [
    { path: "/widgets/recent-searches", label: "searches.recent.label", icon: HistoryIcon, count: () => this.userSettings.recentSearches().length },
    { path: "/widgets/saved-searches", label: "searches.saved.label", icon: StarIcon, count: () => this.savedSearches.getSavedSearches()?.length ?? 0 },
    { path: "/widgets/bookmarks", label: "bookmarks.label", icon: BookmarkIcon, count: () => this.userSettings.bookmarks().length },
    { path: "/widgets/collections", label: "collections.label", icon: InboxIcon, count: () => this.userSettings.baskets().length }
  ];
}
