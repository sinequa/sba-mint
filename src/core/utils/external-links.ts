import { getHelpIndexUrl } from "@sinequa/atomic";

/**
 * Where the sidebar's "Help" and "Administration" entries lead. Shared with the site map, which lists the
 * same two entries: a destination written in two places ends up different in one of them (RGAA 12.3).
 */
export function helpUrl(lang: string): string {
  return getHelpIndexUrl(lang, {
    folder: "mint-search",
    path: "/r/_sinequa/webpackages/help",
    indexFile: "olh-index.html",
    useLocale: true,
    useLocaleAsPrefix: true
  });
}

export function adminUrl(): string {
  return `${window.location.origin}/admin`;
}
