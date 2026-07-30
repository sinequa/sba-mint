import { Component, effect, inject, input, linkedSignal, signal } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";
import { getState } from "@ngrx/signals";

import { PreviewService, SelectionStore } from "@sinequa/atomic-angular";
import {
  ArrowsMaximizeIcon,
  ButtonComponent,
  IconButtonComponent,
  MagnifyingGlassMinusIcon,
  MagnifyingGlassPlusIcon,
  SlashIcon,
  SparklesIcon
} from "@sinequa/ui";

/**
 * Preview actions component
 * Usage:
 * ```html
 * <preview-actions></preview-actions>
 * </html>
 * This component provides action buttons for interacting with the preview content:
 * zoom controls and the AI-description toggle.
 *
 * Per-category highlight activation is now handled by `<article-highlights>` (the sole authority for
 * the iframe `highlight` message); the former coarse extracts/entities toggle was removed from here.
 */
@Component({
  selector: "preview-actions",
  imports: [
    TranslocoPipe,
    ButtonComponent,
    ArrowsMaximizeIcon,
    MagnifyingGlassPlusIcon,
    MagnifyingGlassMinusIcon,
    SparklesIcon,
    SlashIcon,
    IconButtonComponent
  ],
  template: `
    <button variant="none" icon-button [attr.title]="'preview.zoomFit' | transloco" (click)="zoomFit()">
      <arrows-maximize-icon class="shrink-0" />
    </button>

    <button variant="none" icon-button [attr.title]="'preview.zoomIn' | transloco" (click)="zoomIn()">
      <magnifying-glass-plus-icon class="shrink-0" />
    </button>

    <button variant="none" icon-button [attr.title]="'preview.zoomOut' | transloco" (click)="zoomOut()">
      <magnifying-glass-minus-icon class="shrink-0" />
    </button>

    @if (isPrimary()) {
      @if (hasAIDescription()) {
        @if (showAIDescription()) {
          <button variant="none" icon-button [attr.title]="'preview.toggleAIDescription' | transloco" (click)="toggleAIDescription()">
            <sparkles-icon class="shrink-0" />
          </button>
        } @else {
          <button variant="none" icon-button [attr.title]="'preview.toggleAIDescription' | transloco" (click)="toggleAIDescription()">
            <span class="relative inline-flex shrink-0 items-center justify-center">
              <sparkles-icon />
              <slash-icon class="absolute" />
            </span>
          </button>
        }
      }
    }
  `
})
export class PreviewActionsComponent {
  private readonly previewService = inject(PreviewService);
  private readonly selectionStore = inject(SelectionStore);

  readonly isPrimary = input<boolean>(false);
  /**
   * True when the iframe revealed an AI page description by itself, because the
   * cited passage lives inside it. Drives {@link showAIDescription} so the toggle
   * does not claim the description is hidden while it is on screen.
   */
  readonly aiDescriptionShown = input<boolean>(false);

  /**
   * Visibility of the AI-generated descriptions. Follows `aiDescriptionShown`,
   * and can still be toggled locally by the button.
   */
  protected readonly showAIDescription = linkedSignal(() => this.aiDescriptionShown());
  /**
   * Computed signal that checks if the article has an AI-generated description.
   * It checks the flags of the article in the selection store to see if it includes 'ps'.
   */
  protected readonly hasAIDescription = signal(false);

  constructor() {
    effect(() => {
      const { article } = getState(this.selectionStore);
      if (!article) return;
      this.hasAIDescription.set(article.flags?.includes("ps") ?? false);
    });
  }

  zoomIn(): void {
    this.previewService.zoomIn();
  }

  zoomFit(): void {
    this.previewService.zoomFit();
  }

  zoomOut(): void {
    this.previewService.zoomOut();
  }

  toggleAIDescription() {
    this.previewService.toggleAIDescription(!this.showAIDescription());
    this.showAIDescription.set(!this.showAIDescription());
  }
}
