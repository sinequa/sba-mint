import { getHelpIndexUrl, globalConfig } from "@sinequa/atomic";

/**
 * Origin of the Sinequa server, followed by the path it is served under (`apiPrefix`, e.g. `/sinequa` on
 * Argonos, empty in a standalone deployment). `apiPrefix` is detected from the page URL by
 * `initializeAppConfig()`, so nothing is hardcoded here.
 */
function serverBase(): string {
  const origin = (globalConfig.backendUrl ?? window.location.origin).replace(/\/+$/, "");
  const prefix = (globalConfig.apiPrefix ?? "").trim().replace(/^\/+|\/+$/g, "");
  return prefix ? `${origin}/${prefix}` : origin;
}

/**
 * Where the sidebar's "Help" and "Administration" entries lead. Shared with the site map, which lists the
 * same two entries: a destination written in two places ends up different in one of them (RGAA 12.3).
 */
export function helpUrl(lang: string): string {
  return `${serverBase()}${getHelpIndexUrl(lang, {
    folder: "mint-search",
    path: "/r/_sinequa/webpackages/help",
    indexFile: "olh-index.html",
    useLocale: true,
    useLocaleAsPrefix: true
  })}`;
}

export function adminUrl(): string {
  return `${serverBase()}/admin`;
}
