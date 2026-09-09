"use client";

import { buttonVariants } from "fumadocs-ui/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "fumadocs-ui/components/ui/popover";
import { useState } from "react";
import {
  CODE_LANG_LABELS,
  CODE_LANGS,
  setCodeLang,
  useCodeLang,
} from "./lang-context";

// Inlined rather than imported from lucide-react: that package is a dependency of
// fumadocs-ui, not of this content package, and relying on a transitive dependency
// is how a component breaks when a host site's tree changes.
function ChevronsUpDownIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-3.5 shrink-0 opacity-60"
    >
      <path d="m7 15 5 5 5-5" />
      <path d="m7 9 5-5 5 5" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-3.5 shrink-0"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

/**
 * Picks the language every example on the site is shown in.
 *
 * Built on the Popover and button primitives Fumadocs exposes, so it inherits the
 * site's own surfaces, focus rings and dark mode instead of approximating them —
 * a native `select` cannot be styled to match, and dropping in a third-party
 * combobox would add a dependency to a package that has none.
 *
 * With a single entry in `CODE_LANGS`, `CodeSample` never mounts this component —
 * see `code-sample.tsx`. It is kept working as-is so a second language costs one
 * array entry, not a rewrite.
 */
export function LanguageSelect({ label = "Language" }: { label?: string }) {
  const lang = useCodeLang();
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        aria-label={`${label}: ${CODE_LANG_LABELS[lang]}`}
        className={buttonVariants({
          color: "secondary",
          size: "sm",
          className: "gap-2 text-xs font-medium",
        })}
      >
        {CODE_LANG_LABELS[lang]}
        <ChevronsUpDownIcon />
      </PopoverTrigger>

      <PopoverContent align="end" className="w-40 p-1">
        <div role="listbox" aria-label={label}>
          {CODE_LANGS.map((value) => {
            const active = value === lang;

            return (
              <button
                key={value}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  setCodeLang(value);
                  setOpen(false);
                }}
                className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-start text-sm transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground"
              >
                <span className={active ? undefined : "invisible"}>
                  <CheckIcon />
                </span>
                {CODE_LANG_LABELS[value]}
              </button>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}
