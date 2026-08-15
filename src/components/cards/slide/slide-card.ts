import { GridCell, GridCellWidget } from "@angular/aria/grid";
import { Component, computed, signal } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";

import { BookmarkButtonComponent, MetadataComponent, MissingTermsComponent, SourceComponent, TranslocoDateImpurePipe } from "@sinequa/atomic-angular";
import { ButtonComponent } from "@sinequa/galactik";
import { BadgeComponent, CalendarDayIcon, CardComponent, CardContentComponent, EyeIcon, SquareCheckBigIcon, SquareIcon, UserIcon } from "@sinequa/ui";

import { CardMenuComponent } from "../card-menu";
import { RecordCard } from "../record/record-card";

@Component({
  selector: "slide-card, slidecard, SlideCard",
  imports: [
    BookmarkButtonComponent,
    TranslocoDateImpurePipe,
    TranslocoPipe,
    MissingTermsComponent,
    MetadataComponent,
    CardComponent,
    CardContentComponent,
    BadgeComponent,
    CardMenuComponent,
    SourceComponent,
    ButtonComponent,
    GridCell,
    GridCellWidget,
    EyeIcon,
    SquareCheckBigIcon,
    SquareIcon,
    UserIcon,
    CalendarDayIcon
  ],
  templateUrl: "./slide-card.html",
  host: {
    "(document:keydown.shift.t)": "isLineClamped.set(!isLineClamped())"
  }
})
export class SlideCard extends RecordCard {
  thumbnailFailed = signal(false);

  protected override docformatMetadata = computed(() => {
    return this.article().docformat ? { field: "docformat", value: this.article().docformat! } : { field: "doctype", value: this.article().doctype! };
  });
}
