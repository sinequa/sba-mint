/**
 * The slice of the `ngx-sonner` surface this shim provides. See `index.mjs` for why it exists and
 * why it is deliberately incomplete.
 *
 * `@sinequa/agent` ships its own `.d.ts` and never names a `ngx-sonner` type in it, so nothing in
 * Mint type-checks against this file today. It is here so that an import added tomorrow is checked
 * rather than silently `any`.
 */
export type ToastId = number | string;

export type ExternalToast = {
  id?: ToastId;
  description?: string;
  duration?: number;
  closeButton?: boolean;
  /** `true` announces assertively, interrupting the screen reader. */
  important?: boolean;
  action?: {
    label: string;
    onClick: (event: MouseEvent) => void;
  };
};

type ToastFn = (message: string, data?: ExternalToast) => ToastId;

export declare const toast: ToastFn & {
  message: ToastFn;
  success: ToastFn;
  info: ToastFn;
  warning: ToastFn;
  error: ToastFn;
  loading: ToastFn;
  dismiss: (id?: ToastId) => void;
};
