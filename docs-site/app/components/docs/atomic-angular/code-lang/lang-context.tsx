"use client";

import { useEffect, useSyncExternalStore } from "react";

/**
 * The languages every guide example is written in.
 *
 * `@sinequa/atomic-angular` is an Angular-only library — there is no JS/React
 * variant to switch to. `CODE_LANGS` still exists (rather than removing the
 * language mechanism outright) so a second language costs one array entry
 * later, per DOCS-PLAYBOOK.md §5. `CodeSample` hides the picker whenever this
 * array holds a single entry — see `code-sample.tsx`.
 */
export const CODE_LANGS = ["angular"] as const;

export type CodeLang = (typeof CODE_LANGS)[number];

export const CODE_LANG_LABELS: Record<CodeLang, string> = {
  angular: "Angular",
};

export const DEFAULT_CODE_LANG: CodeLang = "angular";

const STORAGE_KEY = "atomic-angular-docs-lang";

// A module-level store rather than a React context, on purpose: the choice is
// global to the documentation, and every <CodeSample> on the page must follow it.
// A context would force each host site to wrap its docs layout in a provider —
// one more thing to get right when this content is mounted somewhere else (the
// Mint aggregator). With a store, registering the MDX components is enough.
const listeners = new Set<() => void>();
let currentLang: CodeLang = DEFAULT_CODE_LANG;
let hydrated = false;

function isCodeLang(value: unknown): value is CodeLang {
  return (
    typeof value === "string" &&
    (CODE_LANGS as readonly string[]).includes(value)
  );
}

function emit(): void {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): CodeLang {
  return currentLang;
}

// The server has no stored preference, so it always renders the default. Keeping
// this separate from getSnapshot() is what prevents a hydration mismatch.
function getServerSnapshot(): CodeLang {
  return DEFAULT_CODE_LANG;
}

/**
 * Adopt the stored preference, once, after the first mount.
 *
 * Reading storage during render would make the client markup disagree with the
 * HTML the server sent; reading it in an effect lets React hydrate against the
 * default first and switch afterwards.
 */
function hydrate(): void {
  if (hydrated) return;
  hydrated = true;

  let stored: string | null = null;
  try {
    stored = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    // Private browsing, blocked site data, or a thumbnail renderer. The default
    // language stays in force — nothing else to do.
    return;
  }

  if (isCodeLang(stored) && stored !== currentLang) {
    currentLang = stored;
    emit();
  }
}

export function setCodeLang(lang: CodeLang): void {
  if (lang === currentLang) return;
  currentLang = lang;
  emit();

  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // The choice still applies to this page, it just will not be remembered.
  }
}

export function useCodeLang(): CodeLang {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  useEffect(hydrate, []);
  return lang;
}
