// Publishes the static docs site (build/client/) to the `gh-pages` branch of a GitHub
// repository of your choice, WITHOUT committing the docs sources there: only the
// generated HTML is pushed, from a throwaway git repo created in a temp folder.
//
// Usage:
//   npm run deploy:ghpages -- <org>/<repo>            # https://<org>.github.io/<repo>/
//   npm run deploy:ghpages -- <org>/<org>.github.io    # organisation site (basePath empty)
//   npm run deploy:ghpages -- <org>/<repo> --root      # custom domain (basePath empty)
//   npm run deploy:ghpages -- <org>/<repo> --base-path /custom
//   npm run deploy:ghpages -- <org>/<repo> --skip-build  # reuse the existing build/client and demo build
//   npm run deploy:ghpages -- <org>/<repo> --no-demo     # docs only
//   npm run deploy:ghpages -- <org>/<repo> --demo-repo <path>  # atomic-angular checkout (default ../atomic-angular)
//   npm run deploy:ghpages -- <org>/<repo> --versions-url <url>  # target of the "Versions" link
//   npm run deploy:ghpages -- <org>/<repo> --create      # create the repo if missing, enable Pages
//   node scripts/deploy-ghpages.mjs <org>/<repo> --dry-run  # assemble the site, push nothing
//                                                            (not via `npm run`: npm swallows --dry-run)
//   npm run deploy:ghpages -- --help                     # list the options
//
// Without --create the repository must already exist (a push never creates one) and Pages must be
// enabled by hand. --create needs the GitHub CLI (`gh`, logged in): it creates a missing repo as
// public (free accounts cannot serve Pages from a private one) and, after the push, enables Pages on
// gh-pages / (root) if it is not enabled yet.
//
// The atomic-angular demo app (projects/demo of the atomic-angular checkout) is built in production
// mode and published under <basePath>/demo/. GitHub Pages only serves the ROOT 404.html, which is the
// docs' "not found" page: it gets a small redirect (deep link → /demo/?p=<path>) that only fires under
// <basePath>/demo/, and the published demo/index.html restores the URL from it. The sources of the demo
// are left untouched. The docs build gets VITE_DEMO_URL so that its navigation links to the demo (a
// --skip-build reuses the previous build, link included or not).
// `npm run build` already flattens the base path folder and writes .nojekyll and 404.html (see
// scripts/postbuild.mjs), so the BASE_PATH must be the one used here.
//
// Authentication relies on your own git credentials (Windows Credential Manager).

import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { cp, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const outDir = path.join(root, "build", "client");
const repoRoot = path.resolve(root, "..");

// Where the previous documentation (11.14.0) lives: the preview has no sibling /versions/ page.
const OFFICIAL_SITE = "https://sinequa.github.io/sba-mint/";

const USAGE = `Publishes the docs site (and the atomic-angular demo app under /demo/) to the gh-pages branch of a GitHub repo.

Usage:
  npm run deploy:ghpages -- <org>/<repo> [options]
  node scripts/deploy-ghpages.mjs <org>/<repo> [options]

<org>/<repo> can also be a full GitHub URL. URL: https://<org>.github.io/<repo>/

Options:
  --versions-url <u>  Target of the "Versions" link (default: ${OFFICIAL_SITE}, the 11.14.0 docs)
  --create            Create the repo (public) if missing and enable GitHub Pages (needs gh)
  --root              Empty base path (custom domain)
  --base-path <path>  Force the base path (default: /<repo>, empty for <org>/<org>.github.io)
  --skip-build        Reuse the existing build/client and demo build
  --no-demo           Publish the docs only
  --demo-repo <path>  atomic-angular checkout holding the demo (default: $ATOMIC_ANGULAR_DIR or ../atomic-angular)
  --dry-run           Assemble the site and push nothing (use node: npm swallows --dry-run)
  -h, --help          Show this help (use "npm run deploy:ghpages -- --help": npm swallows --help)
`;

function fail(message) {
  console.error(`\n✖ ${message}\n`);
  process.exit(1);
}

function parseArgs(argv) {
  const opts = {
    target: undefined,
    root: false,
    basePath: undefined,
    skipBuild: false,
    demo: true,
    demoRepo: undefined,
    versionsUrl: OFFICIAL_SITE,
    dryRun: false,
    create: false
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      console.log(USAGE);
      process.exit(0);
    } else if (arg === "--root") opts.root = true;
    else if (arg === "--create") opts.create = true;
    else if (arg === "--skip-build") opts.skipBuild = true;
    else if (arg === "--no-demo") opts.demo = false;
    else if (arg === "--dry-run") opts.dryRun = true;
    else if (arg === "--base-path") opts.basePath = argv[++i];
    else if (arg === "--demo-repo") opts.demoRepo = argv[++i];
    else if (arg === "--versions-url") opts.versionsUrl = argv[++i];
    else if (arg.startsWith("-")) fail(`Unknown option: ${arg}\n\n${USAGE}`);
    else opts.target = arg;
  }
  return opts;
}

/** `org/repo` or a full git URL → { remote, owner, repo } */
function resolveTarget(target) {
  if (!target) {
    fail(`Missing target repository.\n\n${USAGE}`);
  }
  const slug = target.match(/^([\w.-]+)\/([\w.-]+?)(?:\.git)?$/);
  if (slug) {
    return { remote: `https://github.com/${slug[1]}/${slug[2]}.git`, owner: slug[1], repo: slug[2] };
  }
  const url = target.match(/github\.com[/:]([\w.-]+)\/([\w.-]+?)(?:\.git)?$/);
  if (url) return { remote: target, owner: url[1], repo: url[2] };
  return fail(`Cannot read "${target}" as <org>/<repo> or a github.com URL.`);
}

function run(command, args, options = {}) {
  // Only npm/npx need a shell on Windows (.cmd shims); with git it would split the commit message.
  const shell = process.platform === "win32" && (command === "npm" || command === "npx");
  const result = spawnSync(command, args, { stdio: "inherit", shell, ...options });
  if (result.status !== 0) fail(`Command failed: ${command} ${args.join(" ")}`);
}

/** Runs `gh` silently and returns its status: used for the existence checks of --create. */
function gh(args) {
  const result = spawnSync("gh", args, { stdio: "pipe", encoding: "utf8" });
  if (result.error) fail("--create needs the GitHub CLI (gh): https://cli.github.com, then `gh auth login`.");
  return result.status;
}

/** --create, before the build: fail fast rather than after several minutes of build. */
function ensureRepository(slug, dryRun) {
  if (gh(["repo", "view", slug, "--json", "name"]) === 0) {
    console.log(`\n▶ Repository ${slug} already exists.`);
    return;
  }
  if (dryRun) {
    console.log(`\n▶ Dry run: repository ${slug} is missing and would be created (public).`);
    return;
  }
  console.log(`\n▶ Creating repository ${slug} (public)…`);
  run("gh", [
    "repo",
    "create",
    slug,
    "--public",
    "--description",
    "Static build of the Mint, Atomic & Atomic for Angular documentation + atomic-angular demo app (GitHub Pages only, no sources)"
  ]);
}

/** --create, after the push: Pages can only target a branch that exists. */
function ensurePages(slug) {
  if (gh(["api", `repos/${slug}/pages`]) === 0) {
    console.log(`\n▶ GitHub Pages already enabled on ${slug}.`);
    return;
  }
  console.log(`\n▶ Enabling GitHub Pages on ${slug} (gh-pages / root)…`);
  run("gh", ["api", "-X", "POST", `repos/${slug}/pages`, "-f", "source[branch]=gh-pages", "-f", "source[path]=/"], {
    stdio: ["inherit", "ignore", "inherit"]
  });
}

/** Deep-link support for the demo router on GitHub Pages (see header comment). */
async function addSpaFallback(siteDir, demoPath) {
  const base = JSON.stringify(demoPath);

  const redirect = `<script>(function(){var b=${base},l=location;if(l.pathname.indexOf(b)===0){l.replace(b+'?p='+encodeURIComponent(l.pathname.slice(b.length)+l.search)+l.hash)}})()</script>`;
  const notFound = path.join(siteDir, "404.html");
  if (!existsSync(notFound)) fail("Root 404.html missing from the docs build.");
  const notFoundHtml = await readFile(notFound, "utf8");
  if (!notFoundHtml.includes("<head>")) fail("Unexpected 404.html: no <head>.");
  await writeFile(notFound, notFoundHtml.replace("<head>", `<head>${redirect}`));

  const restore = `<script>(function(){var p=new URLSearchParams(location.search).get('p');if(p!==null)history.replaceState(null,'',${base}+p+location.hash)})()</script>`;
  const index = path.join(siteDir, "demo", "index.html");
  const indexHtml = await readFile(index, "utf8");
  if (!indexHtml.includes("<head>")) fail("Unexpected demo/index.html: no <head>.");
  await writeFile(index, indexHtml.replace("<head>", `<head>${restore}`));
}

const opts = parseArgs(process.argv.slice(2));
const { remote, owner, repo } = resolveTarget(opts.target);

const isOrgSite = repo.toLowerCase() === `${owner.toLowerCase()}.github.io`;
const basePath = opts.basePath ?? (opts.root || isOrgSite ? "" : `/${repo}`);
const slug = `${owner}/${repo}`;

// The demo lives in the atomic-angular checkout: its own dist/ (gitignored) receives the build, so
// nothing is written in this repository.
const demoRepo = path.resolve(opts.demoRepo ?? process.env.ATOMIC_ANGULAR_DIR ?? path.join(repoRoot, "..", "atomic-angular"));
const demoDist = path.join(demoRepo, "dist", "demo-ghpages");
if (opts.demo && !existsSync(path.join(demoRepo, "angular.json"))) {
  fail(`atomic-angular checkout not found at ${demoRepo}. Use --demo-repo <path> (or ATOMIC_ANGULAR_DIR), or --no-demo.`);
}

if (opts.create) ensureRepository(slug, opts.dryRun);

const demoPath = `${basePath}/demo/`;

if (!opts.skipBuild) {
  console.log(`\n▶ Building the site (BASE_PATH="${basePath}")…`);
  // VITE_DEMO_URL adds the "Demo" link to the navigation (see app/lib/layout.shared.tsx).
  const env = {
    ...process.env,
    BASE_PATH: basePath,
    VITE_DEMO_URL: opts.demo ? demoPath : "",
    VITE_VERSIONS_URL: opts.versionsUrl
  };
  run("npm", ["run", "build"], { cwd: root, env });
}
if (opts.demo && !opts.skipBuild) {
  console.log(`
▶ Building the demo app from ${demoRepo} (--base-href ${demoPath})…`);
  await rm(demoDist, { recursive: true, force: true });
  run("npx", ["ng", "build", "demo", "--configuration", "production", "--base-href", demoPath, "--output-path", demoDist], {
    cwd: demoRepo
  });
}

if (!existsSync(outDir)) fail(`${outDir} not found — run without --skip-build.`);

const tmp = await mkdtemp(path.join(os.tmpdir(), "ghpages-"));
try {
  await cp(outDir, tmp, { recursive: true });
  // postbuild already writes it; kept so that --skip-build on an older build cannot lose it.
  await writeFile(path.join(tmp, ".nojekyll"), "");

  if (opts.demo) {
    const demoBrowser = path.join(demoDist, "browser");
    if (!existsSync(demoBrowser)) fail(`${demoBrowser} not found — run without --skip-build.`);
    await cp(demoBrowser, path.join(tmp, "demo"), { recursive: true });
    await addSpaFallback(tmp, demoPath);
  }

  if (opts.dryRun) {
    // process.exit skips the `finally` below on purpose: the assembled folder is kept for inspection.
    console.log(`\n✔ Dry run: site assembled in ${tmp} (nothing pushed, folder kept).`);
    process.exit(0);
  }

  console.log(`\n▶ Pushing build/client/ to ${remote} (branch gh-pages)…`);
  run("git", ["init", "-b", "gh-pages"], { cwd: tmp });
  run("git", ["add", "-A"], { cwd: tmp });
  run("git", ["commit", "-m", "docs: publish static site", "--no-gpg-sign"], { cwd: tmp });
  run("git", ["push", "--force", remote, "gh-pages"], { cwd: tmp });
} finally {
  await rm(tmp, { recursive: true, force: true });
}

if (opts.create) ensurePages(slug);

const pagesHint = opts.create
  ? "The first Pages build takes a minute or two."
  : 'In the repository: Settings → Pages → Source "Deploy from a branch" → gh-pages / (root).';
console.log(`
✔ Published. ${pagesHint}
  URL: https://${owner}.github.io${basePath}/
`);
