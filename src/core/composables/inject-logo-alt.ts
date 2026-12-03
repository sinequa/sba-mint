import { computed, inject, type Signal } from "@angular/core";
import { toObservable, toSignal } from "@angular/core/rxjs-interop";
import { TranslocoService } from "@jsverse/transloco";
import { AppStore } from "@sinequa/atomic-angular";
import { of, switchMap } from "rxjs";

/**
 * The accessible name of the company logo, shared by every place that draws it (the sidebar, the home
 * page): the same information must read the same way.
 *
 * In order, the first that applies:
 * 1. `logo.alt` of the `general` administration JSON: the client's own wording, used as it is;
 * 2. no sidebar logo configured (`logo.light.sidebar` / `logo.dark.sidebar`): the image shown is the bundled
 *    wordmark, so the name is its text, the `logoAltDefault` translation ("Logo Sinequa by Argonos"). The text of
 *    an image must be its alternative (RGAA 1.1): `general.name` names the application, not what the image reads;
 * 3. `general.name`, the same fallback `@sinequa/atomic-angular` applies to `--logo-alt-text`
 *    (`ApplicationService.setGeneralApp()`), phrased as "Logo <name>" through the `logoAltNamed`
 *    translation so the image reads as a logo rather than as a bare brand name;
 * 4. the `logoAlt` translation ("Logo").
 *
 * The images carry it as `alt` **and** `aria-label`, and their CSS `content` must not hold a
 * `/ "text"` alternative: that text replaces the element and overrides `aria-label`.
 */
export function injectLogoAlt(): Signal<string> {
  const appStore = inject(AppStore);
  const transloco = inject(TranslocoService);

  const general = computed(() => appStore.general());
  const customImage = computed(() => !!(general()?.logo?.light?.sidebar || general()?.logo?.dark?.sidebar));
  const brand = computed(() => (general()?.logo?.alt ? null : general()?.name || null));

  const generic = toSignal(transloco.selectTranslate("logoAlt"), { initialValue: "" });
  const bundled = toSignal(transloco.selectTranslate("logoAltDefault"), { initialValue: "" });
  const named = toSignal(toObservable(brand).pipe(switchMap(name => (name ? transloco.selectTranslate("logoAltNamed", { name }) : of("")))), {
    initialValue: ""
  });

  return computed(() => general()?.logo?.alt || (customImage() ? named() || generic() : bundled()));
}
