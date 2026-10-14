#!/usr/bin/env node
/**
 * Re-verifies the external RGAA 4 audit grid against the running application.
 *
 * Where `cdp-a11y.mjs` asks "what is wrong with this page?", this asks the narrower and more useful
 * question: "of the criteria the auditor judged on this page, which ones changed?" It visits one
 * scene per interactive state the grid talks about, measures, and only then judges — the raw
 * measurements land in the report next to every verdict.
 *
 * Usage:
 *   node rgaa-verify.mjs                                   # /home, /search and /chat/new, light + dark
 *   node rgaa-verify.mjs --routes /search --themes light
 *   node rgaa-verify.mjs --base https://localhost:4200 --scenes default,zones
 *   node rgaa-verify.mjs --rejudge reports/rgaa/latest.json # re-judge, no browser
 *
 * Options:
 *   --base <url>         application origin        (default: https://localhost:4200)
 *   --routes <list>      /home,/search,/chat/new   (default: all three)
 *   --scenes <list>      subset of scene ids       (default: all of them for the route)
 *   --themes <list>      light,dark               (default: light,dark — dark only re-measures
 *                                                  what depends on colour)
 *   --port <n>           CDP port                  (default: 9333, its own)
 *   --profile <dir>      Edge profile in the skill (default: .edge-profile-rgaa, its own)
 *   --auth-timeout <ms>  wait for manual sign-in   (default: 300000)
 *   --rejudge <file>     re-apply the verdicts to a previous report and exit
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { CDP, SKILL_DIR, applyTheme, ensureAxe, ensureBrowser, fail, gotoState, ignoreCertificateErrors, log, sleep, waitForApp, withoutDevNotice } from "./cdp-a11y.mjs";
import { GRID, PAGES } from "./rgaa-grid.mjs";
import { auditHashForRoute, readySelectorForRoute } from "./states.mjs";
import { scenesForRoute } from "./rgaa-scenes.mjs";
import { C, NC, TOCHECK, judge } from "./rgaa-verdicts.mjs";

const OUT_DIR = join(SKILL_DIR, "reports", "rgaa");

function parseArgs(argv) {
  // Its own port AND its own Edge profile: sharing either with another CDP session means both
  // drive the same tab, and neither report describes what it claims to.
  const args = { base: "https://localhost:4200", themes: "light,dark", port: "9333", profile: ".edge-profile-rgaa", authTimeout: "300000" };
  for (let i = 0; i < argv.length; i++) {
    if (!argv[i].startsWith("--")) continue;
    const key = argv[i].slice(2).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    args[key] = argv[i + 1]?.startsWith("--") || argv[i + 1] === undefined ? "true" : argv[++i];
  }
  return args;
}

const urlFor = (base, route) => withoutDevNotice(`${base.replace(/\/$/, "")}/#${auditHashForRoute(route)}`);

/** The nav landmark's box, for RGAA 12.2 — the same menu must sit in the same place. */
const NAV_BOX = `(() => {
  const nav = document.querySelector('nav[aria-label], nav, [role=navigation]');
  if (!nav) return null;
  const r = nav.getBoundingClientRect();
  return { top: Math.round(r.top), left: Math.round(r.left), width: Math.round(r.width) };
})()`;

async function measureRoute(cdp, route, args, axeSource, sceneFilter) {
  const url = urlFor(args.base, route);
  const readySelector = readySelectorForRoute(route);
  const scenes = scenesForRoute(route).filter(scene => !sceneFilter || sceneFilter.includes(scene.id));
  const themes = args.themes.split(",").map(t => t.trim()).filter(Boolean);
  const primaryTheme = themes[0] ?? "light";
  const defaultScene = scenes.find(scene => scene.id === "default") ?? scenesForRoute(route).find(scene => scene.id === "default");
  // `rendered` is what keeps a verdict honest when the route never painted: every criterion of an
  // empty page would otherwise be judged on nothing at all, and most of them read as conformant.
  const collected = { route, url, scenes: {}, themes: {}, navBox: null, rendered: null };

  for (const scene of scenes) {
    log(`── ${route} · ${scene.id}`);
    const appeared = await gotoState(cdp, url, readySelector, Number(args.authTimeout));
    if (scene.id === "default") collected.rendered = appeared;
    const witness = await applyTheme(cdp, primaryTheme);
    let result;
    try {
      result = await scene.measure(cdp, { axeSource, keyboardStops: 70, url, readySelector, authTimeout: Number(args.authTimeout) });
    } catch (error) {
      result = { reached: false, why: `la mesure a échoué : ${error.message}` };
      log(`   ✖ ${result.why}`);
    }
    result.theme = primaryTheme;
    result.themeWitness = witness;
    result.themeConsistent = witness.verified && witness.darkClass === (primaryTheme === "dark");
    if (result.reached === false) log(`   ⚠ état non atteint — ${result.why}`);
    collected.scenes[scene.id] = result;
    if (scene.id === "default") collected.navBox = await cdp.evaluate(NAV_BOX);
  }

  // Colour-dependent criteria have to hold in both themes: a second pass re-measures only what
  // depends on colour, rather than replaying every scene twice.
  for (const theme of themes.slice(1)) {
    log(`── ${route} · default (${theme})`);
    await gotoState(cdp, url, readySelector, Number(args.authTimeout));
    const witness = await applyTheme(cdp, theme);
    // Same measurements the primary theme takes, minus what colour cannot change: the structure is
    // identical, so re-running axe and the ring walk is enough.
    const secondary = await defaultScene.measure(cdp, { axeSource, keyboardStops: 40, url, readySelector, authTimeout: Number(args.authTimeout) });
    collected.themes[theme] = {
      theme,
      themeWitness: witness,
      themeConsistent: witness.verified && witness.darkClass === (theme === "dark"),
      snapshot: secondary.snapshot,
      axe: secondary.axe,
      focusRing: secondary.focusRing
    };
  }

  return collected;
}

function summarize(rows) {
  const tally = { corrigé: 0, "toujours non conforme": 0, régression: 0, maintenu: 0, "mesuré pour la première fois": 0, "non remesurable": 0, "à vérifier": 0 };
  for (const row of rows) tally[row.movement] = (tally[row.movement] ?? 0) + 1;
  return tally;
}

function printReport(report) {
  for (const page of report.pages) {
    log(`\n═══ ${page.route} — ${page.rows.length} critères ═══`);
    const tally = summarize(page.rows);
    log(`   corrigés ${tally["corrigé"]} · toujours NC ${tally["toujours non conforme"]} · maintenus ${tally["maintenu"]} · non testés mesurés ${tally["mesuré pour la première fois"]} · régressions ${tally["régression"]} · non remesurables ${tally["non remesurable"]} · à vérifier ${tally["à vérifier"]}`);
    for (const group of ["régression", "toujours non conforme", "à vérifier", "mesuré pour la première fois", "corrigé", "maintenu", "non remesurable"]) {
      const rows = page.rows.filter(row => row.movement === group);
      if (!rows.length) continue;
      log(`\n  ── ${group.toUpperCase()} (${rows.length})`);
      for (const row of rows) {
        log(`   ${row.criterion} [${row.level}] ${row.original} → ${row.now}`);
        log(`      ${row.evidence}`);
        if (row.protocol) log(`      protocole : ${row.protocol}`);
        if (row.residual) log(`      réserve : ${row.residual}`);
      }
    }
  }
}

/** Re-applies the verdicts to a stored run: no browser, no wait. */
function rejudge(file) {
  const previous = JSON.parse(readFileSync(file, "utf8"));
  const pages = previous.pages.map(page => ({
    route: page.route,
    url: page.url,
    rows: judge(GRID[page.route], page.data)
  }));
  const report = { ...previous, rejudgedAt: new Date().toISOString(), pages: pages.map((page, i) => ({ ...page, data: previous.pages[i].data })) };
  writeFileSync(join(OUT_DIR, "latest.json"), JSON.stringify(report, null, 2));
  printReport(report);
  log(`\n✔ Re-jugement écrit dans ${join(OUT_DIR, "latest.json")}\n`);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  mkdirSync(OUT_DIR, { recursive: true });
  if (args.rejudge && args.rejudge !== "true") return rejudge(args.rejudge);

  const routes = (args.routes ? args.routes.split(",").map(r => r.trim()) : PAGES).filter(route => {
    if (GRID[route]) return true;
    log(`· route « ${route} » absente de la grille — ignorée`);
    return false;
  });
  if (!routes.length) fail("aucune route de la grille à vérifier");
  const sceneFilter = args.scenes ? args.scenes.split(",").map(s => s.trim()) : null;

  const axeSource = await ensureAxe();
  await ensureBrowser(args.port, urlFor(args.base, routes[0]), true, args.profile);
  log(`· session isolée : port ${args.port}, profil ${args.profile}`);
  const cdp = await CDP.attach(args.port, args.base);
  for (const domain of ["Page", "DOM", "Runtime", "Accessibility"]) await cdp.send(`${domain}.enable`);
  await ignoreCertificateErrors(cdp);
  await cdp.send("Emulation.setFocusEmulationEnabled", { enabled: true }).catch(() => log("· émulation du focus indisponible — gardez la fenêtre Edge au premier plan"));
  await cdp.send("Page.bringToFront").catch(() => {});

  log(`\n▶ Revérification RGAA de ${routes.join(", ")} sur ${args.base}`);
  await cdp.send("Page.navigate", { url: urlFor(args.base, routes[0]) });
  await sleep(1200);
  await waitForApp(cdp, urlFor(args.base, routes[0]), args.authTimeout);
  log("· page prête\n");

  const measured = [];
  for (const route of routes) measured.push(await measureRoute(cdp, route, args, axeSource, sceneFilter));

  // 12.2 needs the two pages side by side, so it is resolved once every route is measured.
  const navPlacement = (() => {
    const boxes = measured.filter(m => m.navBox).map(m => ({ route: m.route, box: `top ${m.navBox.top} / left ${m.navBox.left} / ${m.navBox.width}px` }));
    if (boxes.length < 2) return null;
    const first = measured.find(m => m.navBox).navBox;
    const stable = measured.filter(m => m.navBox).every(m => Math.abs(m.navBox.top - first.top) <= 2 && Math.abs(m.navBox.left - first.left) <= 2 && Math.abs(m.navBox.width - first.width) <= 4);
    return { stable, boxes, routes: measured.filter(m => m.navBox).map(m => m.route) };
  })();

  const report = {
    generatedAt: new Date().toISOString(),
    base: args.base,
    themes: args.themes,
    source: "SINEQUA-PLATEFORME__rgaa4-grille-audit-09-2026.xlsx (onglets P01 - Accueil, P02 - Rechercher, P03 - Agent)",
    pages: measured.map(m => {
      const data = { ...m, crossRoute: { navPlacement } };
      return { route: m.route, url: m.url, rows: judge(GRID[m.route], data), data };
    })
  };

  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  writeFileSync(join(OUT_DIR, `report-${stamp}.json`), JSON.stringify(report, null, 2));
  writeFileSync(join(OUT_DIR, "latest.json"), JSON.stringify(report, null, 2));
  printReport(report);

  const all = report.pages.flatMap(page => page.rows);
  log(`\n═══ TOTAL ═══  ${all.length} critères · C ${all.filter(r => r.now === C).length} · NC ${all.filter(r => r.now === NC).length} · à vérifier ${all.filter(r => r.now === TOCHECK).length}`);
  log(`\n✔ Rapport : ${join(OUT_DIR, `report-${stamp}.json`)}\n`);
  cdp.close();
}

main().catch(error => fail(error.stack ?? error.message));
