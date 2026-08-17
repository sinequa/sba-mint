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
  // Host-bound rather than on `document` — see RecordCard for why.
  host: {
    "(keydown.shift.t)": "isLineClamped.set(!isLineClamped())"
  }
})
export class SlideCard extends RecordCard {
  thumbnailFailed = signal(false);

  protected override docformatMetadata = computed(() => {
    return this.article().docformat ? { field: "docformat", value: this.article().docformat! } : { field: "doctype", value: this.article().doctype! };
  });
}
