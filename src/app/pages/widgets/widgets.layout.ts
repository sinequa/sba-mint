import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { provideTranslocoScope } from "@jsverse/transloco";
import { SheetPreviewerComponent } from "@components/preview/sheet-previewer";
import { injectTabletBreakpoint } from "../../../core/composables/inject-tablet-breakpoint";

@Component({
  selector: "widgets-layout",
  imports: [RouterOutlet, SheetPreviewerComponent],
  template: `
    <div class="sm:m-auto sm:w-[70%]">
      <!-- pb-3: the app scroller ends exactly on the last row, so it is already at its maximum
           scroll offset and the scroll-my-3 the rows carry has nowhere to go. The row stays flush
           against the bottom edge and the focus ring, drawn 3.2px outside it, is clipped away.
           This padding lengthens the scrolled content by the same 12px the scroll margin asks for,
           which is what lets the browser stop short of the edge and keep the ring visible. -->
      <div class="mx-2 flex flex-col pb-3">
        <router-outlet />
      </div>
    </div>
    <!-- compact on the ipad range too (1024px), not just true mobile (768px): the full <preview>
         and its "expand" button opening a desktop dialog is too cramped there (ES-30542). -->
    <sheet-previewer [compact]="tabletBreakpoint.isTabletOrMobile()" />
  `,
  providers: [provideTranslocoScope("bookmarks", "searches", "collections", "alerts", "sort-selector", "article")]
})
export class WidgetsLayout2Component {
  protected readonly tabletBreakpoint = injectTabletBreakpoint();
}
