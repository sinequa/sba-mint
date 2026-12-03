#!/usr/bin/env node
/**
 * Turns a `rgaa-verify.mjs` report into a standalone page — the shareable form of the run.
 *
 * The page is a register, not a dashboard: one row per criterion the auditor judged, in RGAA order,
 * carrying the audit's original verdict, ours, and the measurement ours rests on. Filters are the
 * only interaction, because the only question a reader arrives with is "what moved?".
 *
 * Usage:
 *   node rgaa-report-html.mjs                                  # latest.json → reports/rgaa/rgaa.html
 *   node rgaa-report-html.mjs --in <report.json> --out <file.html>
 */

import { execSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { SKILL_DIR } from "./cdp-a11y.mjs";
import { TOPICS, byCriterion } from "./rgaa-grid.mjs";

const OUT_DIR = join(SKILL_DIR, "reports", "rgaa");

const args = process.argv.slice(2).reduce((acc, arg, i, all) => {
  if (!arg.startsWith("--")) return acc;
  return { ...acc, [arg.slice(2)]: all[i + 1]?.startsWith("--") || all[i + 1] === undefined ? "true" : all[i + 1] };
}, {});

const report = JSON.parse(readFileSync(args.in ?? join(OUT_DIR, "latest.json"), "utf8"));
const GRID_COUNTS = report.pages.map(page => `${page.rows.length} critères sur <code>${page.route === "/" ? "/ (accueil)" : page.route}</code>`).join(", ");
const outFile = args.out ?? join(OUT_DIR, "rgaa.html");

const git = command => {
  try {
    return execSync(command, { cwd: join(SKILL_DIR, "..", ".."), encoding: "utf8" }).trim();
  } catch {
    return null;
  }
};
const branch = args.branch ?? git("git rev-parse --abbrev-ref HEAD");
const commit = args.commit ?? git("git rev-parse --short HEAD");

const esc = value =>
  String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const MOVEMENTS = [
  { key: "corrigé", label: "Corrigés", hint: "NC dans l'audit, conformes à la mesure", tone: "pass" },
  { key: "toujours non conforme", label: "Toujours NC", hint: "NC dans l'audit, encore NC", tone: "fail" },
  { key: "maintenu", label: "Maintenus", hint: "conformes avant, conformes après", tone: "steady" },
  { key: "régression", label: "Régressions", hint: "conformes dans l'audit, NC à la mesure", tone: "fail" },
  { key: "mesuré pour la première fois", label: "Non testés", hint: "NT dans l'audit (non testé), mesurés ici", tone: "steady" },
  { key: "non remesurable", label: "Non remesurables", hint: "conformes dans l'audit, hors de portée d'une mesure automatique : le C de l'audit tient", tone: "steady" },
  { key: "à vérifier", label: "À vérifier", hint: "aucune mesure automatisable — protocole fourni", tone: "warn" }
];

const STATUS_LABEL = { C: "C", NC: "NC", NT: "non testé", TOCHECK: "à vérifier" };
const MOVEMENT_TONE = Object.fromEntries(MOVEMENTS.map(m => [m.key, m.tone]));
// Les identifiants de filtre voyagent dans le HTML : diacritiques dépliés puis retirés par plage
// explicite (les marques combinantes en littéral dans une regex sont invisibles à la relecture).
const slug = value =>
  String(value)
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();

/** The id of a page's tab and section: the root route, `/`, has no letters to build one from. */
const pageId = route => slug(route) || "home";
/** What a page is called in the report: `/` is the home page. */
const pageLabel = route => (route === "/" ? "/ (accueil)" : route);

/**
 * Reading notes on a run, by `route:criterion` — a reviewer's judgement of what the measurement does
 * and does not prove, kept apart from the measurement itself. They belong to the run of 2026-10-13 at
 * 14:08Z (local backend, no assistant, no advanced search panel), updated on 2026-10-14 with the assistant kit replayed: re-read them after any new passage,
 * a note outliving its run is worse than none.
 */
const REVIEW_NOTES = {
  "/:7.1": "Le NC des passages précédents venait du harnais, qui ne trouvait pas le bouton de la barre latérale (attribut sidebarTrigger) et lisait mal son état. Corrigé : le bouton est trouvé, nommé, avec aria-expanded.",
  "/:10.2": "Conforme depuis que « Effacer la recherche » et « Lancer la recherche » portent un texte masqué (galactik next.49) : sans CSS, il s'affiche. La mesure porte sur toute la page ; elle ne dit rien d'une info-bulle seule, qui disparaît avec le CSS.",
  "/:10.4": "Faux positif levé : la sonde ouvre désormais le panneau latéral et les menus à 200 % avant de conclure, et lit les titres de section (les onglets des widgets deviennent des titres sous 768 px). Rien ne disparaît, comme vérifié à la main (1280 px contre 640 px). Le bouton « Demander à l'IA » de l'audit n'existe que sur un backend avec assistant.",
  "/:10.12": "Conforme depuis que galactik ne tronque plus le texte des listes par défaut (next.49) : c'est à l'application d'ajouter l'ellipse là où elle la veut. L'audit de septembre jugeait déjà ce critère conforme.",
  "/:8.7": "Mesuré sur le panneau de recherche avancée : un texte d'un autre paquet de langue sans lang est NC. Les noms de colonnes de l'index (« scope », « person »…) sont balisés lang=\"en\" par le panneau depuis atomic-angular next.62. Le résumé IA et les libellés de l'agent ne sont pas rejoués (pas d'assistant).",
  "/:11.1": "La modale « Gérer le profil » est maintenant mesurée (12 champs, 11 par <label>). Le panneau de recherche avancée et les cases « tout sélectionner » ne sont ouverts par aucune scène du harnais : à relire.",
  "/:11.5": "Les cinq facettes sont mesurées une à une (Date, Source, Sociétés, Auteurs, Tailles) : toutes regroupées par un conteneur nommé. Source est un tree et les trois autres des listbox, dont les cases sont décoratives : c'est le regroupement que prévoit l'ARIA, pas le fieldset que demande l'audit. À arbitrer avec l'auditeur.",
  "/search:5.3": "Le role=grid est un pattern ARIA volontaire (navigation aux flèches entre les cartes). L'auditeur le lit comme un tableau de mise en page. Le retirer coûte la navigation : arbitrage produit.",
  "/search:7.1": "Le bouton « Ouvrir l'aperçu » expose maintenant aria-haspopup=\"dialog\", aria-expanded (false puis true après le clic) et aria-controls=\"preview-panel\" (mesuré dans Edge le 14/10). Reste le NC du résumé IA : 5 boutons icône sans nom, défaut de @sinequa/assistant.",
  "/search:10.2": "Sans CSS, les boutons de la barre de recherche et des cartes portent un texte masqué. Reste le résumé IA, rejoué avec l'assistant réintégré : ses 5 boutons icône n'ont aucun texte, défaut de @sinequa/assistant.",
  "/search:8.7": "Rejoué avec l'assistant réintégré : le résumé IA suit la langue de la question (français ou anglais) sans attribut lang, et le composant garde « Send message », « Scroll down » et « search » en anglais. Le panneau de recherche avancée est conforme.",
  "/search:10.4": "Passé de NC à vérifier : la sonde ne tranche plus par comparaison de libellés. Elle retrouve le panneau latéral et les onglets, mais pas les facettes du panneau des filtres (persistant sur une fenêtre large, tiroir sur une étroite) : à vérifier à la main. Mesuré à la main sur 640 px, aucune action ne disparaît. Le bouton « Demander à l'IA » n'existe que sur un backend avec assistant.",
  "/search:10.7": "Six anneaux sous 3:1, dont les boutons de widgets de la barre latérale (2,8:1). Le jeton --stroke-focus de galactik est en cause : l'auditeur annonce le correctif avec une évolution du design system.",
  "/search:6.1": "Rejoué avec l'assistant réintégré (kit, 14/10) : les liens de sources du résumé IA sont des <a role=\"button\"> qui ne portent que le numéro. Les 66 liens de la page hors résumé sont explicites. Défaut de @sinequa/assistant.",
  "/search:11.2": "Corrigé et mesuré dans Edge le 14/10 : les cases des cartes s'appellent « Sélectionner <titre du document> » (20 cases sur 20). Le harnais ne les lit pas lui-même, car elles sont transparentes.",
  "/search:10.13": "Rejoué avec l'assistant réintégré : l'info-bulle d'une source s'ouvre au survol et Échap la ferme, mais la citation n'est pas focalisable au clavier, donc rien ne s'ouvre au focus. La liste de suggestions du champ de recherche se ferme bien avec Échap.",
  "/search:1.2": "Rejoué avec l'assistant réintégré : aucune image ni icône hors aria-hidden dans le résumé IA. Le panneau de chat complet et les toasts n'ont pas été parcourus.",
  "/search:11.1": "Rejoué avec l'assistant réintégré : le champ de saisie du chat n'a que son placeholder pour nom. Les cases « tout sélectionner » de l'audit ne sont toujours pas ouvertes par une scène du harnais."
};
const reviewNote = row => {
  const note = REVIEW_NOTES[`${row.page}:${row.criterion}`];
  return note ? `<p class="note note-review"><span class="note-label">À relire</span>${esc(note)}</p>` : "";
};

const tally = rows => MOVEMENTS.map(m => ({ ...m, count: rows.filter(row => row.movement === m.key).length }));

const allRows = report.pages.flatMap(page => page.rows);
const globalTally = tally(allRows);

/** Rows of one page, grouped by RGAA family so the register reads in the order the grid does. */
function registerFor(page) {
  const families = [...new Set(page.rows.map(row => Number(row.criterion.split(".")[0])))].sort((a, b) => a - b);
  return families
    .map(family => {
      const rows = page.rows.filter(row => Number(row.criterion.split(".")[0]) === family).sort(byCriterion);
      return `
        <section class="family">
          <h3 class="family-name"><span class="family-number">${family}</span>${esc(TOPICS[family] ?? "?")}</h3>
          <div class="rows">
            ${rows.map(rowHtml).join("")}
          </div>
        </section>`;
    })
    .join("");
}

function rowHtml(row) {
  const tone = MOVEMENT_TONE[row.movement] ?? "warn";
  return `
    <article class="row" data-movement="${slug(row.movement)}" data-tone="${tone}">
      <div class="row-id">
        <span class="criterion">${esc(row.criterion)}</span>
        <span class="level">${esc(row.level)}</span>
      </div>
      <div class="row-body">
        <p class="wording">${esc(row.wording ?? "")}</p>
        <p class="verdict">
          <span class="chip chip-before">${esc(STATUS_LABEL[row.original] ?? row.original)}</span>
          <span class="arrow" aria-hidden="true">→</span>
          <span class="chip chip-after tone-${tone}">${esc(STATUS_LABEL[row.now] ?? row.now)}</span>
          <span class="movement">${esc(row.movement)}</span>
        </p>
        ${row.ask ? `<p class="note note-ask"><span class="note-label">Correctif demandé</span>${esc(row.ask)}</p>` : ""}
        ${row.askSince ? `<p class="note note-since"><span class="note-label">Depuis l'audit</span>${esc(row.askSince)}</p>` : ""}
        <p class="note note-evidence"><span class="note-label">Mesure</span>${esc(row.evidence)}</p>
        ${row.protocol ? `<p class="note note-protocol"><span class="note-label">À jouer à la main</span>${esc(row.protocol)}</p>` : ""}
        ${row.residual ? `<p class="note note-residual"><span class="note-label">Réserve</span>${esc(row.residual)}</p>` : ""}
        ${reviewNote(row)}
      </div>
    </article>`;
}

/** Scenes that never opened: a reader has to know which verdicts rest on nothing. */
function unreachedScenes(page) {
  return Object.entries(page.data?.scenes ?? {})
    .filter(([, scene]) => scene?.reached === false)
    .map(([id, scene]) => `<li><code>${esc(id)}</code> — ${esc(scene.why ?? "non atteint")}</li>`)
    .join("");
}

/** Which states were actually visited, and in what configuration — the run's own provenance. */
function conditions(page) {
  const scenes = page.data?.scenes ?? {};
  const visited = Object.entries(scenes).filter(([, scene]) => scene?.reached !== false).map(([id]) => id);
  const sidebar = scenes.default?.sidebar;
  // Name each theme with whether its surfaces were proven settled: a contrast verdict is only worth
  // as much as that proof.
  const themes = [
    scenes.default ? { name: scenes.default.theme, settled: scenes.default.themeConsistent } : null,
    ...Object.values(page.data?.themes ?? {}).map(run => ({ name: run.theme, settled: run.themeConsistent }))
  ].filter(Boolean);
  return [
    visited.length ? `${visited.length} état(s) mesuré(s) : ${visited.map(esc).join(", ")}` : null,
    themes.length
      ? `thèmes : ${themes.map(t => `${esc(t.name)} (${t.settled ? "surfaces stabilisées" : "NON stabilisé — contrastes écartés"})`).join(" et ")}`
      : null,
    sidebar ? `panneau latéral ${sidebar.expanded ? "déplié" : `« ${esc(sidebar.was ?? "?")} »`}${sidebar.clicked ? " (déplié par le harnais)" : ""}` : null
  ]
    .filter(Boolean)
    .join(" · ");
}

/**
 * The cross-page action list.
 *
 * The register is organised per page because the grid is; what a team acts on is the union — a
 * criterion failing on both pages is one piece of work, not two. Only what is still non-conformant
 * appears here, with the pages it was measured on.
 */
const todoSection = (() => {
  const byCriterion = new Map();
  for (const page of report.pages) {
    for (const row of page.rows.filter(r => r.now === "NC")) {
      const entry = byCriterion.get(row.criterion) ?? { ...row, pages: [] };
      entry.pages.push(page.route);
      byCriterion.set(row.criterion, entry);
    }
  }
  const rows = [...byCriterion.values()].sort((a, b) => {
    const level = { A: 0, AA: 1, AAA: 2 };
    return (level[a.level] ?? 9) - (level[b.level] ?? 9) || a.criterion.localeCompare(b.criterion, "fr", { numeric: true });
  });
  if (!rows.length) return "";
  return `
    <section class="todo">
      <h2>Ce qui reste à corriger</h2>
      <p class="todo-lede">${rows.length} correctif(s) distinct(s), niveau A d'abord. Un critère qui échoue sur les deux pages est un seul chantier.${(() => {
        // Says up front where the remaining work actually lives. Without it a reader counts the
        // non-conformities and assumes they are all Mint's to fix, when the markup at fault belongs to
        // a published package — which changes both who fixes it and how long it takes.
        const owned = rows.filter(row => row.owner);
        if (!owned.length) return "";
        // `repo` may name several packages for one criterion ("assistant + galactik"), so it is split
        // before deduplication — otherwise the summary lists "assistant, assistant + galactik". No
        // entry needs it since sonner-a11y took the toaster's two criteria down to a single owner, but
        // the next shared non-conformity will.
        const repos = [...new Set(owned.flatMap(row => row.owner.repo.split("+").map(name => name.trim())))].sort();
        return ` <strong>${owned.length} sur ${rows.length} ne sont pas corrigeables dans Mint</strong> : le balisage en cause appartient à ${repos.join(", ")}. Chaque ligne nomme le dépôt et le fichier à reprendre.`;
      })()}</p>
      <ol class="todo-list">
        ${rows
          .map(
            row => `
          <li class="todo-item">
            <div class="todo-head">
              <span class="criterion">${esc(row.criterion)}</span>
              <span class="level">niveau ${esc(row.level)}</span>
              <span class="todo-pages">${row.pages.map(esc).join(" + ")}</span>
              <span class="todo-owner">${row.owner ? `à corriger dans ${esc(row.owner.repo)}` : "à corriger dans Mint"}</span>
            </div>
            ${row.owner ? `<p class="note note-owner"><span class="note-label">Dépôt</span><code>${esc(row.owner.file)}</code> — ${esc(row.owner.note)}</p>` : ""}
            <p class="note note-ask"><span class="note-label">Demandé par l'audit</span>${esc(row.ask ?? "—")}</p>
            ${row.askSince ? `<p class="note note-since"><span class="note-label">Depuis l'audit</span>${esc(row.askSince)}</p>` : ""}
            <p class="note note-evidence"><span class="note-label">Constaté</span>${esc(row.evidence)}</p>
            ${reviewNote(row)}
          </li>`
          )
          .join("")}
      </ol>
    </section>`;
})();

const pageNav = report.pages
  .map((page, index) => `<button type="button" class="page-tab${index === 0 ? " is-current" : ""}" data-page="${pageId(page.route)}" aria-pressed="${index === 0}">${esc(pageLabel(page.route))}</button>`)
  .join("");

const pageSections = report.pages
  .map((page, index) => {
    const counts = tally(page.rows);
    const unreached = unreachedScenes(page);
    return `
      <section class="page${index === 0 ? " is-current" : ""}" id="page-${pageId(page.route)}" data-page="${pageId(page.route)}">
        <header class="page-head">
          <h2>${esc(pageLabel(page.route))}</h2>
          <p class="page-meta">${page.rows.length} critères jugés par l'auditeur · <code>${esc(page.url)}</code></p>
          <p class="page-meta">${conditions(page)}</p>
          <dl class="mix">
            ${counts.map(c => `<div class="mix-item" data-tone="${c.tone}"><dt>${esc(c.label)}</dt><dd>${c.count}</dd></div>`).join("")}
          </dl>
          ${unreached ? `<div class="warning"><p><strong>États non atteints sur cette page</strong> — les critères qui en dépendent sortent en « à vérifier », jamais en conforme.</p><ul>${unreached}</ul></div>` : ""}
        </header>
        ${registerFor(page)}
      </section>`;
  })
  .join("");

const html = `<title>Grille RGAA de Mint</title>
<style>
  :root {
    /* Palette empruntée au système de design de l'État (DSFR), l'univers d'où sort le RGAA :
       bleu France pour la structure, et les trois couleurs sémantiques officielles pour le verdict. */
    --accent: #000091;
    --pass: #18753c;
    --fail: #ce0500;
    --warn: #b34000;
    --steady: #4a4a6a;
    --ground: #f5f5f9;
    --surface: #ffffff;
    --surface-sunken: #eeeef4;
    --ink: #16161c;
    --ink-soft: #4d4d5c;
    --ink-faint: #75758a;
    --rule: #dedee9;
    --rule-strong: #c3c3d4;

    --display: "Iowan Old Style", "Palatino Linotype", Palatino, Cambria, Georgia, serif;
    --body: "Segoe UI Variable Text", "Segoe UI", system-ui, -apple-system, "Helvetica Neue", sans-serif;
    --data: "Cascadia Mono", Consolas, "SF Mono", ui-monospace, monospace;

    --measure: 68ch;
    --gutter: clamp(1rem, 4vw, 3.5rem);
  }

  /* Le réglage « système » n'estampille rien sur la racine : seule cette média-requête sépare alors
     clair et sombre. Le :not([data-theme="light"]) fait gagner un choix explicite de thème clair
     par-dessus un OS sombre. */
  @media (prefers-color-scheme: dark) {
    :root:not([data-theme="light"]) {
      --accent: #8b8bf9;
      --pass: #3ec86a;
      --fail: #ff7b76;
      --warn: #ff9d4d;
      --steady: #a2a2c0;
      --ground: #101017;
      --surface: #191922;
      --surface-sunken: #22222e;
      --ink: #ededf4;
      --ink-soft: #a8a8b8;
      --ink-faint: #85859a;
      --rule: #2d2d3b;
      --rule-strong: #3f3f52;
    }
  }

  :root[data-theme="dark"] {
    --accent: #8b8bf9;
    --pass: #3ec86a;
    --fail: #ff7b76;
    --warn: #ff9d4d;
    --steady: #a2a2c0;
    --ground: #101017;
    --surface: #191922;
    --surface-sunken: #22222e;
    --ink: #ededf4;
    --ink-soft: #a8a8b8;
    --ink-faint: #85859a;
    --rule: #2d2d3b;
    --rule-strong: #3f3f52;
  }

  * { box-sizing: border-box; }

  body {
    margin: 0;
    background: var(--ground);
    color: var(--ink);
    font-family: var(--body);
    font-size: 16px;
    line-height: 1.55;
    -webkit-font-smoothing: antialiased;
  }

  .wrap {
    max-width: 78rem;
    margin: 0 auto;
    padding: clamp(2rem, 6vw, 4.5rem) var(--gutter) 6rem;
    display: flex;
    flex-direction: column;
    gap: 2.5rem;
  }

  /* ── masthead ─────────────────────────────────────────────────────────── */
  .masthead { display: flex; flex-direction: column; gap: 1rem; }

  .eyebrow {
    font-family: var(--data);
    font-size: 0.7rem;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--accent);
    margin: 0;
  }

  h1 {
    font-family: var(--display);
    font-size: clamp(2.1rem, 5.5vw, 3.4rem);
    line-height: 1.05;
    font-weight: 600;
    letter-spacing: -0.015em;
    text-wrap: balance;
    margin: 0;
  }

  .standfirst {
    margin: 0;
    max-width: var(--measure);
    font-size: 1.075rem;
    color: var(--ink-soft);
  }

  .provenance {
    margin: 0;
    padding-top: 1rem;
    border-top: 1px solid var(--rule);
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem 1.75rem;
    font-family: var(--data);
    font-size: 0.76rem;
    color: var(--ink-faint);
  }
  .provenance b { color: var(--ink-soft); font-weight: 600; }

  /* ── verdict band ─────────────────────────────────────────────────────── */
  .band {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr));
    gap: 1px;
    background: var(--rule);
    border: 1px solid var(--rule);
    border-radius: 2px;
    overflow: hidden;
  }

  .tile {
    background: var(--surface);
    padding: 1.15rem 1.25rem 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
    border-top: 3px solid var(--tone);
  }
  .tile[data-tone="pass"] { --tone: var(--pass); }
  .tile[data-tone="fail"] { --tone: var(--fail); }
  .tile[data-tone="warn"] { --tone: var(--warn); }
  .tile[data-tone="steady"] { --tone: var(--steady); }

  .tile-count {
    font-family: var(--data);
    font-variant-numeric: tabular-nums;
    font-size: 2.4rem;
    line-height: 1;
    font-weight: 600;
    color: var(--tone);
  }
  .tile-label { font-size: 0.9rem; font-weight: 600; }
  .tile-hint { font-size: 0.78rem; color: var(--ink-faint); }

  /* ── controls ─────────────────────────────────────────────────────────── */
  .controls {
    position: sticky;
    top: 0;
    z-index: 5;
    background: color-mix(in srgb, var(--ground) 92%, transparent);
    backdrop-filter: blur(6px);
    padding: 0.85rem 0;
    border-bottom: 1px solid var(--rule);
    display: flex;
    flex-wrap: wrap;
    gap: 1.5rem 2rem;
    align-items: center;
  }

  .control-group { display: flex; flex-wrap: wrap; gap: 0.4rem; align-items: baseline; }
  .control-label {
    font-family: var(--data);
    font-size: 0.68rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--ink-faint);
    margin-right: 0.35rem;
  }

  .page-tab, .filter {
    font: inherit;
    font-size: 0.83rem;
    padding: 0.32rem 0.75rem;
    border: 1px solid var(--rule-strong);
    border-radius: 999px;
    background: var(--surface);
    color: var(--ink-soft);
    cursor: pointer;
    transition: background 120ms, color 120ms, border-color 120ms;
  }
  .page-tab { font-family: var(--data); }
  .page-tab:hover, .filter:hover { border-color: var(--accent); color: var(--ink); }
  .page-tab.is-current, .filter.is-current {
    background: var(--accent);
    border-color: var(--accent);
    color: var(--surface);
    font-weight: 600;
  }
  :focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }

  /* ── pages & register ─────────────────────────────────────────────────── */
  .page { display: none; flex-direction: column; gap: 2rem; }
  .page.is-current { display: flex; }

  .page-head { display: flex; flex-direction: column; gap: 0.75rem; }
  .page-head h2 {
    font-family: var(--data);
    font-size: 1.5rem;
    margin: 0;
    letter-spacing: -0.01em;
  }
  .page-meta { margin: 0; font-size: 0.85rem; color: var(--ink-faint); }
  .page-meta code { font-family: var(--data); font-size: 0.8rem; }

  .mix { display: flex; flex-wrap: wrap; gap: 0.35rem 1.5rem; margin: 0.35rem 0 0; }
  .mix-item { display: flex; align-items: baseline; gap: 0.4rem; }
  .mix-item[data-tone="pass"] { --tone: var(--pass); }
  .mix-item[data-tone="fail"] { --tone: var(--fail); }
  .mix-item[data-tone="warn"] { --tone: var(--warn); }
  .mix-item[data-tone="steady"] { --tone: var(--steady); }
  .mix dt { font-size: 0.8rem; color: var(--ink-soft); }
  .mix dd {
    margin: 0;
    font-family: var(--data);
    font-variant-numeric: tabular-nums;
    font-weight: 600;
    color: var(--tone);
  }

  .warning {
    border-left: 3px solid var(--warn);
    background: var(--surface-sunken);
    padding: 0.85rem 1rem;
    font-size: 0.85rem;
  }
  .warning p { margin: 0 0 0.4rem; }
  .warning ul { margin: 0; padding-left: 1.2rem; color: var(--ink-soft); }
  .warning code { font-family: var(--data); font-size: 0.8rem; }

  .family { display: flex; flex-direction: column; gap: 0.75rem; }
  .family-name {
    display: flex;
    align-items: baseline;
    gap: 0.6rem;
    margin: 0;
    padding-bottom: 0.4rem;
    border-bottom: 1px solid var(--rule-strong);
    font-family: var(--display);
    font-size: 1.3rem;
    font-weight: 600;
  }
  .family-number {
    font-family: var(--data);
    font-size: 0.78rem;
    color: var(--surface);
    background: var(--accent);
    padding: 0.1rem 0.45rem;
    border-radius: 2px;
    font-weight: 600;
  }
  .family[hidden] { display: none; }

  .rows { display: flex; flex-direction: column; gap: 1px; background: var(--rule); }

  .row {
    display: grid;
    grid-template-columns: 5.5rem 1fr;
    gap: 0 1.25rem;
    background: var(--surface);
    padding: 1.1rem 1.25rem;
    border-left: 3px solid var(--tone);
  }
  .row[data-tone="pass"] { --tone: var(--pass); }
  .row[data-tone="fail"] { --tone: var(--fail); }
  .row[data-tone="warn"] { --tone: var(--warn); }
  .row[data-tone="steady"] { --tone: color-mix(in srgb, var(--steady) 40%, transparent); }
  .row[hidden] { display: none; }

  .row-id { display: flex; flex-direction: column; gap: 0.2rem; }
  .criterion {
    font-family: var(--data);
    font-size: 1.05rem;
    font-variant-numeric: tabular-nums;
    font-weight: 600;
  }
  .level {
    font-family: var(--data);
    font-size: 0.68rem;
    letter-spacing: 0.1em;
    color: var(--ink-faint);
  }

  .row-body { display: flex; flex-direction: column; gap: 0.5rem; min-width: 0; }
  .wording { margin: 0; font-size: 0.95rem; max-width: var(--measure); }

  .verdict { display: flex; align-items: center; flex-wrap: wrap; gap: 0.45rem; margin: 0; }
  .chip {
    font-family: var(--data);
    font-size: 0.74rem;
    font-weight: 600;
    letter-spacing: 0.04em;
    padding: 0.14rem 0.5rem;
    border-radius: 2px;
    border: 1px solid var(--rule-strong);
    color: var(--ink-soft);
  }
  .chip-before { background: var(--surface-sunken); }
  .chip-after.tone-pass { background: var(--pass); border-color: var(--pass); color: #fff; }
  .chip-after.tone-fail { background: var(--fail); border-color: var(--fail); color: #fff; }
  .chip-after.tone-warn { background: var(--warn); border-color: var(--warn); color: #fff; }
  .chip-after.tone-steady { background: transparent; border-color: var(--rule-strong); }
  .arrow { color: var(--ink-faint); font-size: 0.85rem; }
  .movement { font-size: 0.78rem; color: var(--ink-faint); font-style: italic; }

  .note {
    margin: 0;
    font-size: 0.855rem;
    color: var(--ink-soft);
    max-width: 92ch;
    overflow-wrap: anywhere;
  }
  .note-label {
    display: block;
    font-family: var(--data);
    font-size: 0.66rem;
    letter-spacing: 0.13em;
    text-transform: uppercase;
    color: var(--ink-faint);
    margin-bottom: 0.1rem;
  }
  .note-evidence { font-family: var(--data); font-size: 0.8rem; line-height: 1.5; }
  .note-ask { border-left: 2px solid var(--rule-strong); padding-left: 0.7rem; }
  .note-protocol { border-left: 2px solid var(--warn); padding-left: 0.7rem; }
  /* Sits right under the auditor's ask, and reads as a continuation of it: same rule, dimmer ink. */
  .note-since { border-left: 2px solid var(--rule-strong); padding-left: 0.7rem; color: var(--ink-soft); }
  .note-review { border-left: 2px solid var(--warn); padding-left: 0.7rem; color: var(--ink-soft); }
  .note-residual { color: var(--ink-faint); font-size: 0.8rem; }

  /* ── liste d'actions ──────────────────────────────────────────────────── */
  .todo { display: flex; flex-direction: column; gap: 1rem; border-top: 1px solid var(--rule); padding-top: 1.75rem; }
  .todo h2 { font-family: var(--display); font-size: 1.6rem; margin: 0; font-weight: 600; }
  .todo-lede { margin: 0; color: var(--ink-soft); max-width: var(--measure); font-size: 0.95rem; }
  /* Pas de numérotation visible : l'identifiant qui compte est le numéro de critère RGAA, déjà là.
     L'<ol> reste un ordre — celui de la priorité, niveau A d'abord. */
  .todo-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 1px; background: var(--rule); }
  .todo-item {
    background: var(--surface);
    padding: 1rem 1.25rem;
    border-left: 3px solid var(--fail);
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
  }
  .todo-head { display: flex; align-items: baseline; flex-wrap: wrap; gap: 0.6rem; }
  .todo-pages { font-family: var(--data); font-size: 0.74rem; color: var(--ink-faint); }
  .todo-owner {
    margin-left: auto;
    font-family: var(--data);
    font-size: 0.7rem;
    letter-spacing: 0.05em;
    padding: 0.12rem 0.5rem;
    border: 1px solid var(--rule-strong);
    border-radius: 999px;
    color: var(--ink-soft);
  }
  .note-owner { border-left: 2px solid var(--accent); padding-left: 0.7rem; }
  .note-owner code { font-family: var(--data); font-size: 0.78rem; }
  .todo-item .level { text-transform: none; letter-spacing: 0.04em; }

  .method { display: flex; flex-direction: column; gap: 0.75rem; border-top: 1px solid var(--rule); padding-top: 1.75rem; }
  .method h2 { font-family: var(--display); font-size: 1.4rem; margin: 0; font-weight: 600; }
  .method p, .method li { margin: 0; font-size: 0.9rem; color: var(--ink-soft); max-width: var(--measure); }
  .method ul { display: flex; flex-direction: column; gap: 0.4rem; padding-left: 1.2rem; margin: 0; }
  .method code { font-family: var(--data); font-size: 0.82rem; }

  @media (prefers-reduced-motion: reduce) {
    * { transition: none !important; }
  }

  @media (max-width: 34rem) {
    .row { grid-template-columns: 1fr; gap: 0.5rem; }
    .row-id { flex-direction: row; align-items: baseline; gap: 0.5rem; }
  }
</style>

<div class="wrap">
  <header class="masthead">
    <p class="eyebrow">RGAA 4 · revérification mesurée</p>
    <h1>Grille RGAA de Mint</h1>
    <p class="standfirst">
      L'audit externe (septembre 2026) a jugé ${GRID_COUNTS}.
      Chacun a été rejoué dans un vrai navigateur, sur l'application locale, et porte ici la mesure
      dont son verdict est tiré. Les critères non applicables de la grille ne figurent pas.
    </p>
    <p class="standfirst">
      <strong>À lire avant de conclure « corrigé » :</strong> l'audit a porté sur la démo
      (<code>mint_develop</code>), la mesure sur la branche locale. L'assistant n'est plus livré avec Mint :
      les critères du résumé IA et du chat (1.2, 6.1, 7.1, 8.7, 10.2, 10.13, 11.1 sur /search) ont été rejoués
      le 14/10/2026 avec le kit de réintégration activé (<code>npm run assistant:enable</code>), sur un backend
      qui sert un assistant, puis le kit a été retiré. Ces lignes viennent d'un passage complémentaire, pas du
      harnais : leur défaut est dans <code>@sinequa/assistant</code>, pas dans Mint. Aucune scène du harnais
      n'ouvre non plus le panneau de recherche avancée. La modale « Gérer le profil » est, elle, mesurée.
      10.4 ne tranche plus par comparaison de libellés : un contrôle que la barre latérale ou un menu replie à
      200 % n'est plus compté comme perdu (vérifié à la main sur l'accueil (/), rien ne disparaît) ; seul un défilement
      horizontal mesuré donne un NC, le reste passe à vérifier.
    </p>
    <p class="provenance">
      <span><b>Source</b> ${esc(report.source ?? "grille d'audit externe")}</span>
      <span><b>Branche</b> ${esc(branch ?? "?")}${commit ? ` @ ${esc(commit)}` : ""}</span>
      <span><b>Mesuré le</b> ${esc(new Date(report.generatedAt).toLocaleString("fr-FR"))}</span>
      <span><b>Thèmes</b> ${esc(report.themes ?? "light")}</span>
      <span><b>Base</b> ${esc(report.base ?? "")}</span>
    </p>
  </header>

  <div class="band">
    ${globalTally
      .map(
        item => `
      <div class="tile" data-tone="${item.tone}">
        <span class="tile-count">${item.count}</span>
        <span class="tile-label">${esc(item.label)}</span>
        <span class="tile-hint">${esc(item.hint)}</span>
      </div>`
      )
      .join("")}
  </div>

  <div class="controls">
    <div class="control-group" role="group" aria-label="Page auditée">
      <span class="control-label">Page</span>
      ${pageNav}
    </div>
    <div class="control-group" role="group" aria-label="Filtrer par mouvement">
      <span class="control-label">Mouvement</span>
      <button type="button" class="filter is-current" data-filter="all" aria-pressed="true">Tous</button>
      ${MOVEMENTS.map(m => `<button type="button" class="filter" data-filter="${slug(m.key)}" aria-pressed="false">${esc(m.label)}</button>`).join("")}
    </div>
  </div>

  ${pageSections}

  ${todoSection}

  <section class="method">
    <h2>Comment ces verdicts ont été obtenus</h2>
    <p>
      Un vrai Edge piloté en CDP sur l'application authentifiée. Chaque page est visitée plusieurs
      fois, une par état dont la grille parle : liste de suggestions ouverte, menu utilisateur,
      panneau de filtres, navigation par zones, bascule de langue, contraintes de mise en page.
    </p>
    <ul>
      <li><b>Ce qui est vérifié, c'est le correctif demandé par l'auditeur</b>, pas notre lecture du critère. La portée qui reste hors mesure est énoncée en réserve.</li>
      <li><b>Trois statuts seulement.</b> Un critère sans preuve exploitable sort en « à vérifier » avec son protocole, jamais en conforme.</li>
      <li><b>Les contrastes sont mesurés dans les deux thèmes</b>, et écartés si le thème n'était pas stabilisé. La classe <code>dark</code> posée ne suffit pas : les surfaces sont échantillonnées et doivent cesser de changer entre deux lectures, aucune grande surface opaque ne devant contredire la clarté du thème. Sans cette preuve, une page à moitié repeinte produit des écarts de contraste qui n'existent pas.</li>
      <li><b>Un état qui ne s'ouvre pas ne produit pas de verdict.</b> Les états non atteints sont listés au-dessus du registre de chaque page.</li>
      <li>Rejouable : <code>node .claude/skills/a11y-audit/scripts/rgaa-verify.mjs</code>, puis <code>rgaa-report-html.mjs</code> pour cette page.</li>
    </ul>
  </section>
</div>

<script>
  const state = { page: document.querySelector(".page-tab")?.dataset.page, filter: "all" };

  const apply = () => {
    for (const page of document.querySelectorAll(".page")) {
      page.classList.toggle("is-current", page.dataset.page === state.page);
    }
    for (const tab of document.querySelectorAll(".page-tab")) {
      const current = tab.dataset.page === state.page;
      tab.classList.toggle("is-current", current);
      tab.setAttribute("aria-pressed", String(current));
    }
    for (const row of document.querySelectorAll(".row")) {
      row.hidden = state.filter !== "all" && row.dataset.movement !== state.filter;
    }
    // Une famille dont tous les critères sont filtrés ne doit pas laisser son titre orphelin.
    for (const family of document.querySelectorAll(".family")) {
      family.hidden = ![...family.querySelectorAll(".row")].some(row => !row.hidden);
    }
    for (const button of document.querySelectorAll(".filter")) {
      const current = button.dataset.filter === state.filter;
      button.classList.toggle("is-current", current);
      button.setAttribute("aria-pressed", String(current));
    }
  };

  document.addEventListener("click", event => {
    const tab = event.target.closest(".page-tab");
    if (tab) { state.page = tab.dataset.page; return apply(); }
    const filter = event.target.closest(".filter");
    if (filter) { state.filter = filter.dataset.filter; apply(); }
  });

  apply();
</script>
`;

writeFileSync(outFile, html, "utf8");
console.log(`✔ Page écrite : ${outFile}`);
console.log(`  ${allRows.length} critères · ${globalTally.map(t => `${t.label} ${t.count}`).join(" · ")}`);
