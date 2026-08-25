"use client";

import type { ReactNode } from "react";
import { type CodeLang, useCodeLang } from "./lang-context";

/**
 * One language's variant of an example. Use inside a {@link CodeSample}.
 *
 * Every variant is rendered into the HTML and the inactive ones are hidden,
 * rather than only mounting the selected one. Three things follow from that:
 * switching language is instant with no re-render of the code blocks, the static
 * export contains all three variants so site search finds them, and a reader
 * with no JavaScript still gets the default language instead of an empty frame.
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
