import type { ReactNode } from "react";
import { LanguageSelect } from "./language-select";

/**
 * Labels one example and carries the language picker for it.
 *
 * Deliberately frameless: Fumadocs already renders each code block as a bordered
 * card with its own filename bar and copy button, and wrapping that in a second
 * card reads as a box inside a box. The heading row sits above the block instead,
 * separated from it, so the code keeps the appearance it has everywhere else on
 * the site.
 *
 * Wrap exactly one {@link Lang} per language inside. The `id` is the anchor other
 * pages link to, and the label the import checker reports against, so keep it
 * stable once published.
 */
export function CodeSample({
  id,
  title,
  children,
}: {
  id?: string;
  title?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="my-6">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        {title ? (
          <span className="text-sm font-medium text-fd-foreground">
            {title}
          </span>
        ) : (
          <span />
        )}
        <LanguageSelect />
      </div>

      {children}
    </section>
  );
}
