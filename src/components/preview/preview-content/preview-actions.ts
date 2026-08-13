import { Component, effect, inject, input, linkedSignal, signal } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";
import { getState } from "@ngrx/signals";

import { PreviewService, SelectionStore } from "@sinequa/atomic-angular";
import { ButtonComponent } from "@sinequa/galactik";
// icons only — galactik does not export them yet (see GALACTIK_TOKENS_MIGRATION.md)
import { MagnifyingGlassMinusIcon, MagnifyingGlassPlusIcon, SlashIcon, SparklesIcon } from "@sinequa/ui";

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
  imports: [TranslocoPipe, ButtonComponent, MagnifyingGlassPlusIcon, MagnifyingGlassMinusIcon, SparklesIcon, SlashIcon],
  template: `
    <button variant="tertiary" [iconOnly]="true" size="sm" [attr.title]="'preview.zoomFit' | transloco" (click)="zoomFit()">
      <!-- lucide "expand" (arrows towards the four corners), inline because @sinequa/ui does not
           ship it. Its ArrowsMaximizeIcon is lucide "maximize-2" — two diagonal arrows, the very
           shape the navbar already uses for "open in a dialog": the same picture for two different
           actions. Fitting the document to the viewport is an expand in all four directions. -->
      <svg
        class="size-(--icon-md) shrink-0"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true">
        <path d="m21 21-6-6m6 6v-4.8m0 4.8h-4.8" />
        <path d="M3 16.2V21m0 0h4.8M3 21l6-6" />
        <path d="M21 7.8V3m0 0h-4.8M21 3l-6 6" />
        <path d="M3 7.8V3m0 0h4.8M3 3l6 6" />
      </svg>
    </button>

    <button variant="tertiary" [iconOnly]="true" size="sm" [attr.title]="'preview.zoomIn' | transloco" (click)="zoomIn()">
      <magnifying-glass-plus-icon class="shrink-0" />
    </button>

    <button variant="tertiary" [iconOnly]="true" size="sm" [attr.title]="'preview.zoomOut' | transloco" (click)="zoomOut()">
      <magnifying-glass-minus-icon class="shrink-0" />
    </button>

    @if (isPrimary()) {
      @if (hasAIDescription()) {
        @if (showAIDescription()) {
          <button variant="tertiary" [iconOnly]="true" size="sm" [attr.title]="'preview.toggleAIDescription' | transloco" (click)="toggleAIDescription()">
            <sparkles-icon class="shrink-0" />
          </button>
        } @else {
          <button variant="tertiary" [iconOnly]="true" size="sm" [attr.title]="'preview.toggleAIDescription' | transloco" (click)="toggleAIDescription()">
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
