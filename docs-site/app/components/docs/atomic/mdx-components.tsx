import { Accordion, Accordions } from "fumadocs-ui/components/accordion";
import { Card } from "fumadocs-ui/components/card";
import { DynamicCodeBlock } from "fumadocs-ui/components/dynamic-codeblock";
import { File, Files, Folder } from "fumadocs-ui/components/files";
import { InlineTOC } from "fumadocs-ui/components/inline-toc";
import { Step, Steps } from "fumadocs-ui/components/steps";
import { Tab, Tabs } from "fumadocs-ui/components/tabs";
import { TypeTable } from "fumadocs-ui/components/type-table";
import type { ComponentProps } from "react";

import { ApiTable } from "./api-table";
import { CodeSample } from "./code-lang/code-sample";
import { FilterPlayground } from "./filter-playground";
import { Lang } from "./code-lang/lang";
import { LanguageSelect } from "./code-lang/language-select";
import { type PageRef, resolveHref } from "./resolve-href";

/**
 * Every component the pages use beyond Fumadocs' own MDX defaults.
 *
 * Left out on purpose:
 * - `Callout`, `Cards` already come from `fumadocs-ui/mdx`; re-declaring them here
 *   would override whatever the host has customised.
 * - `Mermaid` depends on the host's rendering choice, so the host provides it.
 * - `ImageZoom` needs an extra stylesheet imported by the host, a poor trade for
 *   documentation with almost no screenshots.
 * - `Banner` belongs to a site's layout; `GithubInfo` fetches at render time, which
 *   a statically exported site cannot keep truthful.
 */
export const atomicDocsComponents = {
  Accordion,
  Accordions,
  ApiTable,
  CodeSample,
  DynamicCodeBlock,
  File,
  Files,
  FilterPlayground,
  Folder,
  InlineTOC,
  Lang,
  LanguageSelect,
  Step,
  Steps,
  Tab,
  Tabs,
  TypeTable,
};

/**
 * The same map, plus a `Card` that resolves its relative `href`.
 *
 * Prefer this over the plain map: `Card` never passes through the `a` mapping
 * Fumadocs resolves links with, so a relative href otherwise reaches the browser
 * untouched and resolves *below* the current page — every card a 404.
 *
 * @param page - Source path of the page being rendered: `auth/how-it-works.mdx`.
 * @param pages - Every page's source path and URL, from the host's loader.
 */
export function createAtomicDocsComponents(
  page: string,
  pages: readonly PageRef[],
) {
  return {
    ...atomicDocsComponents,
    Card: ({ href, ...rest }: ComponentProps<typeof Card>) => (
      <Card {...rest} href={href ? resolveHref(href, page, pages) : href} />
    ),
  };
}
