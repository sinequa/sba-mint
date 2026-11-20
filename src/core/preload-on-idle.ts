import { inject, Injectable } from "@angular/core";
import type { PreloadingStrategy, Route } from "@angular/router";
import { defer, EMPTY, Observable, switchMap } from "rxjs";
import { AppModeService } from "./app-mode.service";

/** `Route.data` key: a predicate on the app mode, telling whether the lazy route is worth loading while the browser is idle. */
export const PRELOAD_ON_IDLE = "preloadOnIdle";

export type PreloadOnIdle = (mode: AppModeService) => boolean;

/** Emits once, when the browser has nothing better to do (at most `timeout` ms later; `setTimeout` where `requestIdleCallback` is missing, as in Safari). */
function whenIdle(timeout = 5000): Observable<void> {
  return new Observable<void>(subscriber => {
    const done = () => {
      subscriber.next();
      subscriber.complete();
    };
    if (typeof requestIdleCallback === "function") {
      const handle = requestIdleCallback(done, { timeout });
      return () => cancelIdleCallback(handle);
    }
    const handle = setTimeout(done, 1000);
    return () => clearTimeout(handle);
  });
}

/**
 * Loads the lazy routes that ask for it (`data: { preloadOnIdle: mode => … }`) once the application is up and the browser is idle, so that
 * the start-up path stays as light as before. Other lazy routes are left alone, loaded on their first visit as usual.
 *
 * The router also creates the environment injector of the routes it preloads (their `providers`): that is what makes the injector of
 * `/chat` — the one the sidebar hosts the agent entries with — exist before the chat is ever visited.
 */
@Injectable({ providedIn: "root" })
export class PreloadOnIdleStrategy implements PreloadingStrategy {
  private readonly appMode = inject(AppModeService);

  preload(route: Route, load: () => Observable<unknown>): Observable<unknown> {
    const wanted = route.data?.[PRELOAD_ON_IDLE] as PreloadOnIdle | undefined;
    if (!wanted) return EMPTY;
    // Asked at the moment of loading rather than at the time of the call: the app mode is a signal loaded at startup.
    return whenIdle().pipe(switchMap(() => defer(() => (wanted(this.appMode) ? load() : EMPTY))));
  }
}
