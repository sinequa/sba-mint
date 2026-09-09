/**
 * Resolves a relative page link to the URL the host site serves it at.
 *
 * Fumadocs resolves relative links for markdown anchors, through
 * `createRelativeLink` — but only for those. A component that takes an `href` of
 * its own, `Card` being the one this documentation uses everywhere, never passes
 * through that mapping, so its href reaches the browser untouched.
 *
 * That fails in a way worth spelling out, because it is silent: with
 * `trailingSlash`, a page lives at `/docs/filters/aggregation/`, so a browser
 * resolves `./filters-bar.mdx` *below* it — `/docs/filters/aggregation/filters-bar.mdx`,
 * which does not exist. Every "What's next" card was a 404.
 *
 * Deliberately a pure function over plain data: it takes the paths and URLs the
 * host already has, so it carries no Fumadocs dependency and can be unit-tested
 * and reused by any host that mounts this content.
 */

/** The minimum a host has to provide about each page. */
export type PageRef = {
  /** Path of the source file, relative to the content root: `filters/aggregation.mdx`. */
  path: string;
  /** URL the host serves that page at, prefix included: `/docs/filters/aggregation`. */
  url: string;
};

/** POSIX-style dirname, on content paths that always use forward slashes. */
function parentOf(path: string): string {
  const index = path.lastIndexOf("/");
  return index === -1 ? "" : path.slice(0, index);
}

/** Applies `.` and `..` segments without touching the filesystem. */
function normalize(path: string): string {
  const out: string[] = [];

  for (const segment of path.split("/")) {
    if (!segment || segment === ".") continue;
    if (segment === "..") out.pop();
    else out.push(segment);
  }

  return out.join("/");
}

/**
 * @param href - The link as written in the page: `./filters-bar.mdx`, `../auth/sign-in.mdx#anchor`.
 * @param fromPath - Path of the page containing the link: `filters/aggregation.mdx`.
 * @param pages - Every page the host knows about.
 * @returns The resolved URL, or the href unchanged when it is not a relative page link.
 */
export function resolveHref(
  href: string,
  fromPath: string,
  pages: readonly PageRef[],
): string {
  // Absolute, external and pure anchors are already what they need to be.
  if (!href.startsWith(".")) return href;

  const [path, anchor] = href.split("#");
  const target = normalize(`${parentOf(fromPath)}/${path}`);

  const found = pages.find((page) => page.path === target);

  // Unresolved is returned as-is rather than guessed at: a broken link should look
  // broken, and `scripts/check-links.mjs` is what catches it before publication.
  if (!found) return href;

  return anchor ? `${found.url}#${anchor}` : found.url;
}
