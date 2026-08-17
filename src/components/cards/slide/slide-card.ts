import { Component, computed, signal } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";

import { BookmarkButtonComponent, MetadataComponent, MissingTermsComponent, SourceComponent, TranslocoDateImpurePipe } from "@sinequa/atomic-angular";
import { ButtonComponent, TagComponent } from "@sinequa/galactik";
import { CalendarDayIcon, EyeIcon, SquareCheckBigIcon, SquareIcon, UserIcon } from "@sinequa/ui";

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
    TagComponent,
    CardMenuComponent,
    SourceComponent,
    ButtonComponent,
    EyeIcon,
    SquareCheckBigIcon,
    SquareIcon,
    UserIcon,
    CalendarDayIcon
  ],
  templateUrl: "./slide-card.html",
  // Guarded document listener rather than a host binding — see RecordCard for why: in the results
  // grid the focus is on the cell, which is this card's ancestor.
  host: {
    "(document:keydown.shift.t)": "toggleLineClampIfFocused()"
  }
})
export class SlideCard extends RecordCard {
  thumbnailFailed = signal(false);

  protected override docformatMetadata = computed(() => {
    return this.article().docformat ? { field: "docformat", value: this.article().docformat! } : { field: "doctype", value: this.article().doctype! };
  });
}
