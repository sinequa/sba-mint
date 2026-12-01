import { Component, computed, signal } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";

import { BookmarkButtonComponent, MetadataComponent, MissingTermsComponent, SourceComponent, TranslocoDateImpurePipe } from "@sinequa/atomic-angular";
import {
  ButtonComponent,
  CalendarDayIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  EyeIcon,
  SquareCheckBigIcon,
  SquareIcon,
  TagComponent,
  TooltipDirective,
  UserIcon
} from "@sinequa/galactik";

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
    TooltipDirective,
    EyeIcon,
    SquareCheckBigIcon,
    SquareIcon,
    UserIcon,
    CalendarDayIcon,
    ChevronDownIcon,
    ChevronUpIcon
  ],
  templateUrl: "./slide-card.html",
  // Host bindings are not inherited, so the extract fold is redeclared here verbatim — see RecordCard
  // for why the page owns the key and the card only owns the fold.
  host: {
    "[attr.aria-keyshortcuts]": "extractShortcut()",
    "(mintToggleExtract)": "isLineClamped.set(!isLineClamped())"
  }
})
export class SlideCard extends RecordCard {
  thumbnailFailed = signal(false);

  protected override docformatMetadata = computed(() => {
    return this.article().docformat ? { field: "docformat", value: this.article().docformat! } : { field: "doctype", value: this.article().doctype! };
  });
}
