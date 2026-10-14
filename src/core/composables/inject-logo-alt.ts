import { computed, inject, type Signal } from "@angular/core";
import { toObservable, toSignal } from "@angular/core/rxjs-interop";
import { TranslocoService } from "@jsverse/transloco";
import { AppStore } from "@sinequa/atomic-angular";
import { of, switchMap } from "rxjs";

/**
 * The accessible name of the company logo, shared by every place that draws it (the sidebar, the home
 * page): the same information must read the same way.
 *
 * In order, the first that exists:
 * 1. `logo.alt` of the `general` administration JSON: the client's own wording, used as it is;
 * 2. `general.name`, the same fallback `@sinequa/atomic-angular` applies to `--logo-alt-text`
 *    (`ApplicationService.setGeneralApp()`), phrased as "Logo <name>" through the `logoAltNamed`
 *    translation so the image reads as a logo rather than as a bare brand name;
 * 3. the `logoAlt` translation ("Logo").
 *
 * The images carry it as `alt` **and** `aria-label`, and their CSS `content` must not hold a
 * `/ "text"` alternative: that text replaces the element and overrides `aria-label`.
 */
export function injectLogoAlt(): Signal<string> {
  const appStore = inject(AppStore);
  const transloco = inject(TranslocoService);

  const general = computed(() => appStore.general());
  const brand = computed(() => (general()?.logo?.alt ? null : general()?.name || null));

  const generic = toSignal(transloco.selectTranslate("logoAlt"), { initialValue: "" });
  const named = toSignal(toObservable(brand).pipe(switchMap(name => (name ? transloco.selectTranslate("logoAltNamed", { name }) : of("")))), {
    initialValue: ""
  });

  return computed(() => general()?.logo?.alt || named() || generic());
}
