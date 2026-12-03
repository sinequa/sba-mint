import { afterNextRender, ChangeDetectionStrategy, Component, effect, inject, Injector, signal, untracked, viewChild } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { NavigationEnd, Router } from "@angular/router";
import { getState } from "@ngrx/signals";
import { SelectionStore } from "@sinequa/atomic-angular";
import { BreakpointObserverService, ResizableHandleComponent, ResizablePanelComponent, ResizablePanelGroupComponent } from "@sinequa/galactik";
import { PreviewComponent } from "@shared/preview/preview";
import { filter } from "rxjs";

/**
 * Puts the document preview next to a page that the agent libraries own, the way `/chat` does it in
 * `agent-page-layout`: the selected document opens a resizable panel on desktop, or a full-screen sheet below md.
 *
 * The Agent Builder (`/agents`) is mounted whole by `@sinequa/agent-builder`, which has no slot for a preview and
 * leaves the selection to the host. Without this shell, a click on a document in one of its chats selected the
 * document and nothing showed it.
 *
 * The page goes in the content. `/chat` keeps its own panel and does not use this component: both would react to
 * the same selection.
 */
@Component({
  selector: "app-agent-preview-shell",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ResizablePanelGroupComponent, ResizablePanelComponent, ResizableHandleComponent, PreviewComponent],
  template: `
    <ResizablePanelGroup>
      <ResizablePanel [defaultSize]="100" [minSize]="25">
        <ng-content />
      </ResizablePanel>

      <!-- Only rendered while a document is open, like on /chat: a collapsed panel that stays in the DOM comes back
           with its empty message showing when the viewport crosses the md breakpoint. -->
      @if (!isMobile() && !previewCollapsed()) {
        <ResizableHandle [withHandle]="true" />
        <ResizablePanel [defaultSize]="0" [minSize]="25">
          <div class="sticky top-14 me-8 h-full">
            <div class="relative h-full">
              <preview
                class="absolute inset-4 h-[calc(100%-2rem)] w-full border border-(--stroke-neutral-disabled) bg-(--layer-page-layer) shadow-(--shadow-3)"
                [showTabs]="false"
                [showAdvancedSearch]="false"
                [compactHeader]="true"
                [setPageTitle]="false"
                (onClose)="closePreview()" />
            </div>
          </div>
        </ResizablePanel>
      }
    </ResizablePanelGroup>

    <!-- Below md: the same preview as a modal sheet, which opens and closes with the selection. -->
    @if (isMobile()) {
      <preview
        mode="sheet"
        [compact]="false"
        [fullscreen]="true"
        [showTabs]="false"
        [showAdvancedSearch]="false"
        [compactHeader]="true"
        [setPageTitle]="false"
        (onClose)="closePreview()" />
    }
  `,
  host: { class: "block h-full min-h-0" }
})
export class AgentPreviewShellComponent {
  private readonly router = inject(Router);
  private readonly selectionStore = inject(SelectionStore);
  private readonly injector = inject(Injector);
  private readonly panelGroup = viewChild(ResizablePanelGroupComponent);

  protected readonly isMobile = inject(BreakpointObserverService).isMobile;
  protected readonly previewCollapsed = signal(true);

  private readonly navigation = toSignal(this.router.events.pipe(filter(event => event instanceof NavigationEnd)));

  constructor() {
    // A selected document opens the panel on desktop. `isMobile` is read outside `untracked` on purpose: crossing
    // the md threshold swaps the shell, so the effect has to run again for a document opened on the other side.
    effect(() => {
      const { id } = getState(this.selectionStore);
      const isMobile = this.isMobile();

      untracked(() => {
        if (isMobile || !id || !this.previewCollapsed()) return;
        this.previewCollapsed.set(false);
        // The panel only exists once the view has rendered, and setLayout returns early unless the group holds both.
        afterNextRender(() => this.panelGroup()?.setLayout([60, 40]), { injector: this.injector });
      });
    });

    // Moving to another page of the builder drops the document that was open.
    effect(() => {
      this.navigation();
      this.selectionStore.clear();
      untracked(() => {
        this.previewCollapsed.set(true);
        this.panelGroup()?.setLayout([100, 0]);
      });
    });
  }

  /** The single close path of both shells: the panel's close button, and the sheet's own close on mobile. */
  protected closePreview(): void {
    this.previewCollapsed.set(true);
    this.panelGroup()?.setLayout([100, 0]);
    // Clear the selection so that a click on the same reference opens the preview again.
    this.selectionStore.clear();
  }
}
