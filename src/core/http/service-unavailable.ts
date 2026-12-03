import { HttpErrorResponse, HttpInterceptorFn } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { catchError, throwError } from "rxjs";

/** Route of the page shown when the backend answers 503. */
export const UNAVAILABLE_PATH = "/unavailable";

/**
 * Requests whose 503 must not take the whole application down. Same list as the library's silent
 * endpoints (a failed preview is local to the preview), plus the static assets: the unavailable page
 * loads its own translations, and a 503 on those must not redirect to itself.
 */
const IGNORED_URLS = ["api/v1/preview", "api/v1/audit.notify", "api/v2/security/password/change", "assets/"];

/**
 * Turns a 503 into a navigation to the unavailable page.
 *
 * Two channels report here: the HttpClient interceptor below (the agent) and the `requestFailed`
 * listener of the atomic client (search, bootstrap) installed in `provideServiceUnavailable`.
 */
@Injectable({ providedIn: "root" })
export class ServiceUnavailableService {
  private readonly router = inject(Router);
  private flagged = false;

  /** True once a 503 has been seen and not yet cleared by a retry. */
  isFlagged(): boolean {
    return this.flagged;
  }

  /** Forgets the 503: called by the retry button before it reloads the application. */
  reset(): void {
    this.flagged = false;
  }

  /** Records a 503 answered for `url` and goes to the unavailable page, unless the request is ignored. */
  report(url: string | null | undefined): void {
    if (url && IGNORED_URLS.some(ignored => url.includes(ignored))) return;
    this.flagged = true;
    if (this.router.url.startsWith(UNAVAILABLE_PATH)) return;
    void this.router.navigateByUrl(UNAVAILABLE_PATH, { replaceUrl: true });
  }
}

/** HttpClient channel. Placed last in the chain, so it sees the error before the toast interceptor does. */
export const serviceUnavailableInterceptorFn: HttpInterceptorFn = (request, next) => {
  const service = inject(ServiceUnavailableService);
  return next(request).pipe(
    catchError((error: unknown) => {
      if (error instanceof HttpErrorResponse && error.status === 503) service.report(request.url);
      return throwError(() => error);
    })
  );
};
