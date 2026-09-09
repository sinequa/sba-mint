"use client";

import type { ReactNode } from "react";
import { type CodeLang, useCodeLang } from "./lang-context";

/**
 * One language's variant of an example. Use inside a {@link CodeSample}.
 *
 * Every variant is rendered into the HTML and the inactive ones are hidden,
 * rather than only mounting the selected one. With a single language today
 * (`CODE_LANGS = ["angular"]`) there is only ever one active variant, but pages
 * still wrap each example in `<Lang value="angular">` — adding a second language
 * later costs one array entry rather than a rewrite of every page.
 */
export function Lang({
  value,
  children,
}: {
  value: CodeLang;
  children: ReactNode;
}) {
  const active = useCodeLang();
  const isActive = value === active;

  return (
    <div
      data-code-lang={value}
      // Both the attribute and the class: the attribute keeps the variant out of
      // the accessibility tree, the class survives a host stylesheet that resets
      // [hidden] to a display value of its own.
      hidden={!isActive}
      className={isActive ? undefined : "hidden"}
    >
      {children}
    </div>
  );
}
