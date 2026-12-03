/**
 * `ngx-sonner` compatibility layer over `sonner-a11y`.
 *
 * Mint no longer uses `ngx-sonner` — but `@sinequa/agent` does. It imports `toast` at the top of its
 * bundle (`fesm2022/sinequa-agent.mjs`) and raises toasts from the directives Mint attaches to the
 * agent page: copy-to-clipboard, feedback, generation, admin, error, connection lifecycle. Dropping
 * the package outright fails to resolve at build time; keeping the real one back would keep an
 * Angular-compiled dependency, which is what this migration removes. So the name stays resolvable
 * and points here instead, and every toast in the application — Mint's own and the library's — comes
 * out of one accessible implementation.
 *
 * `sonner-a11y` is resolved from the host's `node_modules`: this package is linked into the repo
 * (`"ngx-sonner": "file:shims/ngx-sonner"`), so Node walks up from its real path and finds Mint's own
 * copy. That is deliberately not declared as a dependency here — a second, nested copy of the
 * library would mean a second toaster host and a second live region.
 *
 * Only what `@sinequa/agent` actually calls is mapped. `custom` and `promise` are absent on purpose:
 * nothing calls them today, and a half-faithful forward would be worse than a loud
 * `toast.promise is not a function` the day something does. `NgxSonnerToaster` is absent for the same
 * reason — there is no component to render any more, and an unresolved named import fails the build
 * rather than silently mounting nothing.
 */
import sonner from "sonner-a11y";

/** `sonner-a11y` spells "never closes on its own" as 0. */
const PERMANENT = 0;

/**
 * `ngx-sonner` spells it as Infinity, and `@sinequa/agent` passes `Number.POSITIVE_INFINITY`
 * literally for the "connection lost" toast. Left alone it would reach a timer as a non-finite
 * delay, which fires immediately — the toast would flash and vanish, exactly when the user most
 * needs it to stay.
 */
function normalize(options) {
  if (!options || options.duration === undefined || Number.isFinite(options.duration)) return options;
  return { ...options, duration: PERMANENT };
}

export const toast = Object.assign((message, options) => sonner(message, normalize(options)), {
  message: (message, options) => sonner.message(message, normalize(options)),
  success: (message, options) => sonner.success(message, normalize(options)),
  info: (message, options) => sonner.info(message, normalize(options)),
  warning: (message, options) => sonner.warning(message, normalize(options)),
  error: (message, options) => sonner.error(message, normalize(options)),
  loading: (message, options) => sonner.loading(message, normalize(options)),
  dismiss: id => sonner.dismiss(id)
});
