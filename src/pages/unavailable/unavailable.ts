import { Component, inject } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { Title } from "@angular/platform-browser";
import { Router } from "@angular/router";
import { TranslocoPipe, TranslocoService } from "@jsverse/transloco";
import { ButtonComponent } from "@sinequa/galactik";
import { ServiceUnavailableService } from "@core/http/service-unavailable";

/**
 * Shown when the backend answers 503 (see `ServiceUnavailableService`). It calls no endpoint: the
 * backend is the thing that is down, and a request here would only redirect to this page again.
 */
@Component({
  selector: "app-unavailable",
  imports: [TranslocoPipe, ButtonComponent],
  template: `
    <main class="mx-auto flex min-h-dvh max-w-xl flex-col items-center justify-center gap-(--spacing-md) px-(--spacing-md) text-center">
      <h1 class="text-(length:--size-3xl) font-semibold">{{ "unavailable.title" | transloco }}</h1>
      <p>{{ "unavailable.description" | transloco }}</p>
      <button variant="primary" type="button" (click)="retry()">{{ "unavailable.retry" | transloco }}</button>
    </main>
  `
})
export class UnavailableComponent {
  private readonly router = inject(Router);
  private readonly service = inject(ServiceUnavailableService);

  constructor() {
    // The tab title is the page's name (RGAA 8.6). `ApplicationService.setTitle` is not used on purpose: it
    // reads the app store, which is empty when the backend is the thing that is down, and injecting the service
    // before the bootstrap has resolved `backendUrl` is forbidden (see app.config.ts).
    const title = inject(Title);
    inject(TranslocoService)
      .selectTranslate("pageTitle.unavailable")
      .pipe(takeUntilDestroyed())
      .subscribe(label => title.setTitle(label));
  }

  /** Same as the library's error page: back to the root, then a full reload so the bootstrap runs again. */
  protected async retry(): Promise<void> {
    this.service.reset();
    await this.router.navigateByUrl("/");
    window.location.reload();
  }
}
