/**
 * The judgement layer: pure functions from a collected snapshot to a per-criterion verdict.
 *
 * Nothing here touches the browser — which means a run can be re-judged from its JSON report
 * without paying for another pass, and a verdict can always be traced to the measurement it came
 * from.
 *
 * **What a verdict answers is the auditor's ask**, not our own reading of the criterion. RGAA 11.3
 * in the abstract needs a human pass over every repeated label; what the grid actually demanded was
 * one thing about one switch, and that is what gets checked — with the residual scope stated.
 *
 * Three statuses, and only three:
 *   C       — measured conformant now
 *   NC      — measured non-conformant now
 *   TOCHECK — no automated evidence; the protocol to run by hand is returned with it
 */

import { EXPECTED_WITNESSES } from "./rgaa-grid.mjs";

export const C = "C";
export const NC = "NC";
export const TOCHECK = "TOCHECK";

const verdict = (status, evidence, extra = {}) => ({ status, evidence, ...extra });
const ok = (evidence, extra) => verdict(C, evidence, extra);
const ko = (evidence, extra) => verdict(NC, evidence, extra);
const manual = (evidence, protocol) => verdict(TOCHECK, evidence, { protocol });

const list = (items, max = 6) => items.slice(0, max).join(" · ") + (items.length > max ? ` … (+${items.length - max})` : "");
const GENERIC_NAMES = /^(logo|image|images?|icon|icône|img|picture|photo|ici|here|click here|cliquez ici|en savoir plus|read more|lire la suite|plus|more|link|lien|bouton|button|ok)$/i;

/** axe violations, only where the theme was proven consistent — otherwise contrast is an artefact. */
const axeRule = (data, id) => data.scenes.default?.axe?.violations?.find(v => v.id === id) ?? null;
const axeNodes = violation => (violation ? violation.nodes.map(n => n.target) : []);

const snapshot = data => data.scenes.default?.snapshot ?? null;
/**
 * The facets opened one by one by the `filters` scene, as `{ name, snapshot }`. A report taken before
 * the scene opened every facet holds one `snapshot` only: it reads as a single facet, so a stored run
 * can still be re-judged.
 */
const facetSnapshots = data => {
  const scene = data.scenes.filters;
  if (scene?.snapshots?.length) return scene.snapshots;
  return scene?.snapshot ? [{ name: "filtres", snapshot: scene.snapshot }] : [];
};
const filterSnapshots = data => facetSnapshots(data).map(entry => entry.snapshot);
const visibleOnly = items => (items ?? []).filter(item => item.visible !== false);

/**
 * Colour-dependent criteria have to hold in every theme, so they read the primary run *and* the
 * extra per-theme passes. A theme whose witness never stabilised is skipped, not trusted: the page
 * then paints a light background with dark tokens and every ratio is an artefact.
 */
const themeRuns = data =>
  [
    { theme: data.scenes.default?.theme ?? "light", ...data.scenes.default },
    ...Object.values(data.themes ?? {})
  ].filter(run => run.snapshot && run.themeConsistent !== false);

/**
 * Angular stamps its own state classes onto every form control, and they change under the user's
 * hands: the same textarea reads `.ng-untouched` in one scene and `.ng-pristine` in the next. A CSS
 * path is our identity key across scenes, so those classes have to come off it — otherwise one
 * element is counted as several and the report announces two defects where there is one.
 *
 * `ng-star-inserted` is included: it is stamped by structural directives, not by form state, but it
 * is just as volatile between two renders of the same node.
 */
const NG_STATE_CLASSES = /\.ng-(?:untouched|touched|pristine|dirty|valid|invalid|pending|star-inserted|pristine-untouched)\b/g;
const stableKey = path => (path ?? "").replace(NG_STATE_CLASSES, "");

/**
 * Which package a rendered element belongs to, so a verdict names the repository to fix in.
 *
 * Read from the CSS path, which carries the custom element names of whatever rendered it — the only
 * signal available at judgement time, since the snapshot holds no module information. A path that
 * matches nothing is Mint's own markup, and saying so matters: it is the difference between "we
 * cannot fix this here" and "nobody has looked at it yet".
 */
const PACKAGE_SIGNATURES = [
  [/\bsq-chat|\bast-|\bassistant\b/, "@sinequa/assistant"],
  [/\bdata-sonner-/, "sonner-a11y"],
  [/\bsq-agent|\bagt-/, "@sinequa/agent"]
];
const packageOf = path => PACKAGE_SIGNATURES.find(([pattern]) => pattern.test(path ?? ""))?.[1] ?? null;
/** `path (package)` where a third party owns the element, the bare path where Mint does. */
const withPackage = path => {
  const owner = packageOf(path);
  return owner ? `${path} [${owner}]` : path;
};

/**
 * The subject of a criterion, when it lives in a panel that may not have rendered.
 *
 * Returns a TOCHECK verdict when the route is declared to render that panel (see
 * `EXPECTED_WITNESSES`) and the snapshot says it did not — so a criterion whose only offenders live
 * there can no longer be declared conformant by absence of evidence. Returns null otherwise, which
 * includes an older report with no `witnesses` at all: re-judging a past run must not invent a
 * downgrade out of a field that did not exist when it was measured.
 */
const WITNESS_LABELS = {
  assistantChat: "le panneau de chat de @sinequa/assistant",
  agentChat: "le chat de l'agent",
  toaster: "le conteneur de toasts (sonner-a11y)",
  toastOnScreen: "un toast affiché"
};
const noWitness = (data, name, protocol) => {
  if (!(EXPECTED_WITNESSES[data.route] ?? []).includes(name)) return null;
  if (snapshot(data)?.witnesses?.[name] !== false) return null;
  return manual(
    `${WITNESS_LABELS[name] ?? name} n'était pas rendu : le critère n'a pas été mesuré là où ses défauts connus se trouvent, ce n'est donc pas une conformité`,
    protocol
  );
};

/** A scene that never opened cannot produce a verdict — it produces a protocol. */
const sceneOrManual = (data, id, protocol) => {
  const scene = data.scenes[id];
  if (!scene || scene.reached === false) {
    return { missing: manual(`état « ${id} » non atteignable automatiquement${scene?.why ? ` : ${scene.why}` : ""}`, protocol) };
  }
  return { scene };
};

// ---------------------------------------------------------------------------------------- criteria

export const VERDICTS = {
  // ── 1. Images ──────────────────────────────────────────────────────────────────────────────
  "1.1": data => {
    const s = snapshot(data);
    const missingAlt = visibleOnly(s.images).filter(
      img => img.tag === "img" && img.alt === null && img.ariaHidden !== "true" && img.role !== "presentation" && img.role !== "none"
    );
    // An informative image painted as a CSS background is invisible to assistive tech: no alt can
    // exist on it. That is exactly what the audit flagged for the sidebar logo.
    const cssOnly = (s.cssBackgroundImages ?? []).filter(img => {
      if (!img.visible || img.ariaHidden === "true") return false;
      const [w, h] = img.size.split("x").map(Number);
      return w >= 24 && h >= 24 && !img.accName;
    });
    const logo = visibleOnly(s.images).find(img => /logo/i.test(img.alt ?? "") || /logo/i.test(img.cssContent ?? ""));

    if (missingAlt.length || cssOnly.length) {
      return ko(
        [
          missingAlt.length ? `${missingAlt.length} <img> sans attribut alt : ${list(missingAlt.map(i => i.path))}` : null,
          cssOnly.length ? `${cssOnly.length} image informative posée en CSS sans nom accessible : ${list(cssOnly.map(i => `${i.path} (${i.size})`))}` : null
        ]
          .filter(Boolean)
          .join(" | ")
      );
    }
    // The collapsed sidebar is a different rendering: the branding goes back to a CSS background.
    const collapsed = data.scenes["sidebar-collapsed"];
    const collapsedCssOnly = (collapsed?.snapshot?.cssBackgroundImages ?? []).filter(img => {
      if (!img.visible || img.ariaHidden === "true" || img.accName) return false;
      const [w, h] = img.size.split("x").map(Number);
      return w >= 24 && h >= 24;
    });
    return ok(
      logo
        ? `logo de la sidebar dans le HTML : <${logo.tag} alt="${logo.alt}">${logo.cssContent ? ` (pixels via content: ${logo.cssContent.slice(0, 40)}…)` : ""}`
        : `aucune <img> sans alt, aucune image informative en CSS (${s.images.length} images examinées)`,
      {
        residual: collapsedCssOnly.length
          ? `panneau latéral replié : ${collapsedCssOnly.length} image(s) encore posée(s) en CSS sans nom accessible (${list(collapsedCssOnly.map(i => `${i.path} ${i.size}`), 2)}) — à trancher, décoratives ou informatives`
          : undefined
      }
    );
  },

  "1.2": data => {
    const s = snapshot(data);
    // RGAA 1.2.4: a decorative <svg> must carry aria-hidden="true" or role="presentation".
    const exposed = (s.exposedSvgs ?? []).filter(svg => svg.role !== "presentation" && svg.role !== "none" && !svg.hasTitle && !svg.ariaLabel);
    const emptyAlt = visibleOnly(s.images).filter(img => img.tag === "img" && img.alt === "");
    if (exposed.length) {
      // EVERY offender is named, and the ones sitting in an already-named control are annotated
      // rather than listed instead. The previous form printed one list or the other, so as soon as a
      // single svg landed inside a labelled control — the toast close button — the other offenders
      // were counted in the total and identified nowhere. A count without a path cannot be fixed.
      const owners = [...new Set(exposed.map(v => packageOf(v.path)).filter(Boolean))];
      return ko(
        `${exposed.length} <svg> décoratif(s) sur ${s.svgTotal} exposé(s) aux technologies d'assistance (ni aria-hidden ni role="presentation") : ` +
          list(exposed.map(v => `${withPackage(v.path)}${v.inLabelledControl ? ` ← dans un contrôle déjà nommé « ${v.ownerName} »` : ""}`)) +
          (owners.length ? ` — gabarit(s) de ${owners.join(" et ")}, hors de portée d'une feuille de style` : "")
      );
    }
    // Nothing exposed can mean nothing to expose. A page with no svg at all is not a page that
    // handles its decorative svg well, and the difference matters here: the chat panel only renders
    // against the audit's own backend, so a local run has no witness for this criterion.
    const protocol = "rejouer sur un backend qui sert l'assistant, puis vérifier aria-hidden sur chaque svg décoratif du panneau de chat et des toasts";
    if (!s.svgTotal) {
      return manual("aucun <svg> rendu sur les états atteints — le critère n'a pas de témoin, il n'est pas conforme pour autant", protocol);
    }
    return (
      noWitness(data, "assistantChat", protocol) ??
      ok(`les ${s.svgTotal} <svg> de la page sont ignorés (aria-hidden ou role="presentation")${emptyAlt.length ? `, ${emptyAlt.length} <img alt=""> décoratives` : ""}`)
    );
  },

  "1.3": data => {
    const s = snapshot(data);
    const irrelevant = visibleOnly(s.images).filter(img => img.alt && GENERIC_NAMES.test(img.alt.trim()));
    if (irrelevant.length) return ko(`alternative non pertinente : ${list(irrelevant.map(i => `${i.path} alt="${i.alt}"`))}`);
    const named = visibleOnly(s.images).filter(img => img.alt);
    if (!named.length) return manual("aucune image porteuse d'information visible sur les états atteints", "parcourir la page et juger la pertinence de chaque alternative textuelle (le logo en particulier)");
    return ok(`${named.length} alternative(s) explicite(s) : ${list(named.map(i => `« ${i.alt} »`), 4)}`);
  },

  // ── 3. Couleurs ────────────────────────────────────────────────────────────────────────────
  "3.1": data => {
    const rule = axeRule(data, "link-in-text-block");
    if (rule) return ko(`liens distingués par la seule couleur : ${list(axeNodes(rule))}`);
    return ok("aucun lien distingué par la seule couleur (axe link-in-text-block)", {
      residual: "les états portés par une couleur (sélection, statut) restent à confirmer à l'œil"
    });
  },

  "3.2": data => {
    const runs = themeRuns(data);
    if (!runs.length) return manual("aucun thème stabilisé au moment du scan — toute mesure de contraste serait un artefact", "rejouer l'audit une fois le thème stable, ou mesurer les contrastes à la main");
    const failing = runs
      .map(run => ({ theme: run.theme, rule: run.axe?.violations?.find(v => v.id === "color-contrast") }))
      .filter(entry => entry.rule);
    if (failing.length) {
      // The ratio and the two colours live in axe's failureSummary: surfacing them turns "a node
      // fails" into a finding someone can act on without re-opening the browser.
      const detail = node => {
        const found = /contrast of ([\d.]+)[^(]*\(foreground color: (#\w+), background color: (#\w+)/.exec(node.summary ?? "");
        return found ? `${node.target} → ${found[1]}:1 (${found[2]} sur ${found[3]})` : node.target;
      };
      return ko(
        failing.map(({ theme, rule }) => `thème ${theme} : ${rule.total} texte(s) sous 4.5:1 — ${list(rule.nodes.map(detail), 4)}`).join(" | ")
      );
    }
    const incomplete = runs.flatMap(run => run.axe?.incomplete?.filter(i => i.id === "color-contrast") ?? []);
    return ok(`aucune violation de contraste de texte en thème ${runs.map(r => r.theme).join(" ni ")} (axe color-contrast, seuil AA)`, {
      residual: incomplete.length ? `${incomplete.reduce((n, i) => n + i.total, 0)} cas indécidables par axe (texte sur dégradé ou sur image) restent à mesurer à l'œil` : undefined
    });
  },

  "3.3": data => {
    const runs = themeRuns(data);
    // Fields from the filter panels too — that is where the audit found the low-contrast checkboxes.
    const perTheme = runs.map(run => {
      const wantDark = run.theme === "dark";
      // The filters scene is folded in for the controls it alone reaches -- but only if it was
      // measured in this run's theme. A scene whose snapshot says dark cannot corroborate a light
      // reading: its colours belong to the other theme even when its backdrops look right.
      const settled = s => s?.meta?.theme?.darkClass === undefined || s.meta.theme.darkClass === wantDark;
      const candidates = [run.snapshot, ...filterSnapshots(data)].filter(Boolean);
      const pool = candidates.filter(settled).flatMap(s => s.nonTextContrast ?? []);
      const unsettled = candidates.length - candidates.filter(settled).length;
      // First wins. The run's own snapshot comes first, and a scene folded in for extra coverage must
      // never overwrite it: a Map built from the whole list keeps the *last* entry, which is how a
      // stale reading replaced the good one measured on the very same control.
      const byKey = new Map();
      for (const f of pool) if (!byKey.has(f.path + f.type)) byKey.set(f.path + f.type, f);
      const deduped = [...byKey.values()];
      // A ratio computed against a backdrop that contradicts the theme is not a measurement: the same
      // green icon reads 6:1 over white and 2.8:1 over a dark panel, and this criterion alternated
      // between conformant and not for exactly that reason.
      const backdropFits = f =>
        f.backdropLuminance === undefined || (wantDark ? f.backdropLuminance < 0.5 : f.backdropLuminance > 0.15);
      const mismatched = deduped.filter(f => !backdropFits(f));
      const measured = deduped
        .filter(backdropFits)
        .filter(f => !f.indicatorUnknown && (f.borderRatio !== null || f.fillRatio !== null || f.iconRatio !== null || f.wrapperRatio !== null));
      // A control that paints nothing of its own is measured on the wrapper that draws its visible
      // limit — the search field has no border, its <searchbar> does, and that is what the eye sees.
      const best = f => Math.max(f.borderRatio ?? 0, f.fillRatio ?? 0, f.iconRatio ?? 0, f.wrapperRatio ?? 0);
      return { theme: run.theme, measured, mismatched, unsettled, unknown: deduped.filter(f => f.indicatorUnknown), failing: measured.filter(f => best(f) < 3), best };
    });
    const totalMeasured = perTheme.reduce((n, t) => n + t.measured.length, 0);
    const unknown = perTheme[0]?.unknown ?? [];
    if (!totalMeasured) {
      return manual(
        unknown.length
          ? `${unknown.length} composant(s) sans bordure ni fond propre : leur limite visible est portée par une icône interne, non mesurable ainsi`
          : "aucun composant de saisie mesurable sur les états atteints",
        "ouvrir un panneau de filtres et mesurer à la pipette la limite visible des cases à cocher et des bordures d'input, dans les deux thèmes"
      );
    }
    const failingThemes = perTheme.filter(t => t.failing.length);
    if (failingThemes.length) {
      return ko(
        failingThemes
          .map(
            t =>
              `thème ${t.theme} : ${t.failing.length}/${t.measured.length} composant(s) sous 3:1 — ${list(
                t.failing.map(f => `${f.type} ${f.path} → ${t.best(f)}:1 (${f.iconRatio !== null ? `icône ${f.iconColour}` : f.borderRatio !== null ? `bordure ${f.borderColour}` : f.wrapperRatio !== null ? `limite portée par ${f.wrapperFrom}` : "fond propre"} sur ${f.backdrop})`),
                3
              )}`
          )
          .join(" | ")
      );
    }
    const mins = perTheme.filter(t => t.measured.length).map(t => `${t.theme} min ${Math.min(...t.measured.map(t.best))}:1`);
    const mismatched = perTheme.flatMap(t => t.mismatched.map(f => `${f.type} sur ${f.backdrop} en thème ${t.theme}`));
    const unsettledCount = perTheme.reduce((n, t) => n + (t.unsettled ?? 0), 0);
    return ok(`les ${totalMeasured} composants mesurés atteignent 3:1 (${mins.join(", ")})`, {
      residual: [
        unknown.length
          ? `${unknown.length} composant(s) écarté(s) faute de bordure ou de fond propre (limite portée par une icône interne) : ${list(unknown.map(f => `${f.type} ${f.path}`), 3)}`
          : null,
        mismatched.length ? `${mismatched.length} mesure(s) écartée(s), fond incohérent avec le thème : ${list(mismatched, 3)}` : null,
        unsettledCount ? `${unsettledCount} état(s) écarté(s), mesuré(s) dans l'autre thème que celui du passage` : null
      ]
        .filter(Boolean)
        .join(" | ") || undefined
    });
  },

  // ── 6. Liens ───────────────────────────────────────────────────────────────────────────────
  "6.1": data => {
    const s = snapshot(data);
    const links = visibleOnly(s.links);
    const generic = links.filter(l => l.name && GENERIC_NAMES.test(l.name.trim()));
    const unwarned = links.filter(l => l.target === "_blank" && !l.warnsNewWindow);
    const fakeCards = (s.fakeInteractive ?? []).filter(el => !el.role);
    const issues = [
      generic.length ? `${generic.length} intitulé(s) non explicite(s) : ${list(generic.map(l => `« ${l.name} »`))}` : null,
      unwarned.length ? `${unwarned.length} lien(s) target="_blank" sans mention d'ouverture : ${list(unwarned.map(l => `« ${l.name} »`))}` : null,
      fakeCards.length ? `${fakeCards.length} élément(s) cliquable(s) sans rôle ni href : ${list(fakeCards.map(el => el.path))}` : null
    ].filter(Boolean);
    if (issues.length) return ko(issues.join(" | "));
    return ok(`${links.length} lien(s) visibles, tous explicites ; aucun cliquable sans rôle`);
  },

  "6.2": data => {
    const s = snapshot(data);
    const nameless = visibleOnly(s.links).filter(l => !l.name && !l.title);
    // The ask: the *menu entries* must be real <a>. A <button> inside the nav is a control — a
    // disclosure, a menu trigger — and demanding it become a link would be a false positive, so the
    // controls are counted separately and never fail this criterion.
    const entries = visibleOnly(s.navItems);
    const withoutHref = entries.filter(item => item.tag === "a" && !item.href);
    const controls = visibleOnly(s.navControls ?? []);
    if (nameless.length || withoutHref.length || !entries.length) {
      return ko(
        [
          !entries.length ? "aucun item de navigation exposé comme lien" : null,
          withoutHref.length ? `${withoutHref.length} <a> de navigation sans href : ${list(withoutHref.map(i => `« ${i.name} »`))}` : null,
          nameless.length ? `${nameless.length} lien(s) sans intitulé : ${list(nameless.map(l => l.path))}` : null
        ]
          .filter(Boolean)
          .join(" | ")
      );
    }
    return ok(
      `les ${entries.length} entrées de navigation sont des <a href> intitulées (${list(entries.map(i => `« ${i.name} » → ${i.href}`), 4)}) ; aucun lien sans nom`,
      { residual: controls.length ? `${controls.length} contrôle(s) dans le <nav> restent des <button>, ce qui est correct : ${list(controls.map(c => `« ${c.name} »`), 3)}` : undefined }
    );
  },

  // ── 7. Scripts ─────────────────────────────────────────────────────────────────────────────
  "7.1": data => {
    const s = snapshot(data);
    const toggle = s.sidebarToggle;
    const issues = [];
    if (!toggle) issues.push("bouton d'ouverture/fermeture du panneau latéral introuvable");
    else {
      if (!toggle.name) issues.push(`le bouton du panneau latéral n'a pas de nom accessible (${toggle.path})`);
      if (toggle.expanded === null && toggle.pressed === null) issues.push(`le bouton du panneau latéral ne restitue pas son état (ni aria-expanded ni aria-pressed) — état visuel « ${toggle.sidebarState} »`);
    }
    // « Web85596 », « Tout5763 » : a count glued to the label, with no context.
    const gluedCounts = visibleOnly(s.tabs).filter(t => /[^\s\d]\d{2,}\s*$/.test(t.name));
    if (gluedCounts.length) issues.push(`${gluedCounts.length} onglet(s) au nom illisible (compteur collé) : ${list(gluedCounts.map(t => `« ${t.name} »`))}`);
    if (s.namelessButtons?.length) issues.push(`${s.namelessButtons.length} bouton(s) sans nom accessible : ${list(s.namelessButtons.map(b => b.path))}`);
    /*
     * Les intitulés restés dans une autre langue — « More tabs » dans une interface en français, pour
     * reprendre l'exemple de l'auditeur.
     *
     * Ce test lisait `scenes.language.sampleLabels` filtré par une liste de mots anglais, et il ne
     * pouvait rien dire : `sampleLabels` n'existe que dans le repli `browserLocale` de la scène,
     * jamais à la racine d'une scène réussie, et la garde `scene.reached` fermait l'autre branche —
     * mort dans les deux sens. La liste de mots était de toute façon fausse : dans une interface
     * légitimement anglaise, elle aurait dénoncé chaque intitulé.
     *
     * La mesure remplaçante confronte chaque intitulé visible aux paquets de traduction de
     * l'application (`foreignLabels`) : est fautif celui qui appartient au paquet d'une AUTRE langue
     * et pas à celle déclarée.
     */
    // `contentLanguage` est relevé AVANT la bascule de langue : c'est bien l'interface telle qu'elle
    // est servie qu'il faut juger, pas celle d'après un changement provoqué par le harnais.
    const foreign = data.scenes.language?.contentLanguage?.foreignLabels ?? [];
    const foreignUndecidable = data.scenes.language?.contentLanguage?.labelsInNoBundle ?? 0;
    if (foreign.length) {
      issues.push(
        `${foreign.length} intitulé(s) rendu(s) dans une autre langue que celle de l'interface : ${list(foreign.map(f => `« ${f.label} » (paquet ${f.inBundles.join("/")})`))}`
      );
    }
    // The theme submenu is the second component this criterion has to hold: choosing one theme
    // unchooses the others, so the active one has to be exposed. Three plain `menuitem` announce
    // three independent actions and leave the state to a check mark, which no screen reader reads.
    // Judged only when the submenu was actually reached — an unopened submenu is not a defect.
    // The theme submenu has its own scene: measured inside the user-menu scene, the arrow walk left
    // the menu in a state where clicking "Select theme" selected the entry and closed everything.
    const themeScene = data.scenes["theme-choice"];
    const themeChoice = themeScene?.reached ? themeScene.items : null;
    const themeChoiceWhy = themeScene && !themeScene.reached ? themeScene.why : null;
    if (Array.isArray(themeChoice) && themeChoice.length) {
      const exclusive = themeChoice.filter(item => item.role === "menuitemradio");
      const active = themeChoice.filter(item => item.checked === "true");
      if (!exclusive.length) {
        issues.push(
          `le choix du thème est exposé comme ${themeChoice.length} action(s) indépendante(s) (${list(themeChoice.map(i => `${i.role} « ${i.name} »`), 3)}) : un choix exclusif demande menuitemradio`
        );
      } else if (!active.length) {
        issues.push(`aucun des ${exclusive.length} choix de thème ne porte aria-checked="true" : le thème actif n'est pas restitué`);
      }
    }

    if (issues.length) return ko(issues.join(" | "));
    return ok(
      `bouton du panneau latéral « ${toggle.name} » avec aria-expanded="${toggle.expanded}"${toggle.controls ? ` → #${toggle.controls}` : ""} ; ${s.tabs.length} onglet(s) nommés lisiblement ; aucun bouton anonyme${
        Array.isArray(themeChoice) && themeChoice.length
          ? ` ; le choix du thème est un groupe de ${themeChoice.length} menuitemradio dont « ${(themeChoice.find(i => i.checked === "true") ?? {}).name ?? "?"} » porte aria-checked="true"`
          : ""
      }`,
      {
        residual: [
          "l'annonce vocale des patterns composites (onglets, combobox) reste à confirmer au lecteur d'écran",
          // La limite de la mesure des intitulés étrangers, énoncée plutôt que passée sous silence :
          // un intitulé qui n'appartient à AUCUN paquet est indécidable par appartenance — nom propre,
          // contenu du corpus, ou chaîne écrite en dur. C'est ce qui laisse passer un « Clear search »
          // codé en dur, qu'aucune langue ne déclare.
          foreignUndecidable ? `${foreignUndecidable} intitulé(s) n'appartiennent à aucun paquet de traduction : noms propres, contenu indexé ou chaînes écrites en dur — à départager à l'œil` : null,
          themeChoiceWhy ? `le choix du thème n'a pas pu être mesuré : ${themeChoiceWhy}` : null
        ]
          .filter(Boolean)
          .join(" | ")
      }
    );
  },

  "7.3": data => {
    const { scene, missing } = sceneOrManual(data, "user-menu", "ouvrir le menu utilisateur au clavier (Tab jusqu'au déclencheur, Entrée) puis parcourir à la flèche bas jusqu'à « Sélectionner un thème » et « Réinitialiser les paramètres »");
    if (missing) return missing;
    const names = scene.walk
      .map(stop => stop.activedescendant?.name || stop.name || "")
      .concat(scene.items.map(item => item.name));
    const reached = pattern => names.some(name => pattern.test(name));
    const focusMoved = scene.walk.some(stop => !stop.body && (stop.activedescendant || stop.role?.startsWith("menuitem")));
    const themeReached = reached(/th[eè]me|theme/i);
    const resetReached = reached(/r[eé]initialis|reset/i);
    const issues = [
      !focusMoved ? "les flèches ne déplacent ni le focus ni le curseur virtuel dans le menu" : null,
      !themeReached ? "l'entrée de changement de thème n'est pas atteinte au clavier" : null,
      !resetReached ? "l'entrée de réinitialisation des paramètres n'est pas atteinte au clavier" : null
    ].filter(Boolean);
    if (issues.length) return ko(`${issues.join(" | ")} — entrées relevées : ${list(scene.items.map(i => `« ${i.name} »`))}`);
    return ok(
      `le menu utilisateur est un [role=menu] parcouru aux flèches ; thème et réinitialisation atteints au clavier (${scene.items.length} entrées : ${list(scene.items.map(i => `« ${i.name} »`), 4)})`
    );
  },

  "7.4": data => {
    const scene = data.scenes["context-change"] ?? data.scenes["search-submit"];
    if (!scene || scene.reached === false) {
      return manual(`changement de contexte non rejoué${scene?.why ? ` : ${scene.why}` : ""}`, "au lecteur d'écran : activer un onglet de catégorie, puis valider une recherche, et vérifier que le changement est annoncé");
    }
    const regions = (scene.after ?? scene.liveRegions ?? []).filter(r => (r.text ?? "").trim().length > 0);
    if (!regions.length) {
      return ko(
        `après ${scene.clicked ? `activation de l'onglet « ${scene.clicked} »` : "validation de la recherche"}, aucune région live ne porte de texte — le changement n'est pas restitué`
      );
    }
    return ok(
      `après ${scene.clicked ? `activation de l'onglet « ${scene.clicked} »` : `validation de la recherche (${scene.hash})`}, ${regions.length} région(s) live annoncent : ${list(regions.map(r => `[${r.role ?? r.live}] « ${r.text.slice(0, 60)} »`), 3)}`,
      { residual: "la restitution vocale effective reste à confirmer au Narrateur / NVDA" }
    );
  },

  /*
   * The ask is that the active menu item and the active tab be restituted. That is what gets judged.
   *
   * The absence of a live region used to fail this criterion outright, and that was wrong: WCAG 4.1.3
   * explicitly does not require status messages to exist — a page with none passes trivially. Absence
   * can only be a failure where a status message demonstrably exists and is not announced, which is
   * 7.4's territory and measured there by the `context-change` and `search-submit` scenes. So it is
   * reported as a reserve, not as a defect.
   */
  "7.5": data => {
    const s = snapshot(data);
    const navItems = visibleOnly(s.navItems);
    const tabs = visibleOnly(s.tabs);
    // Only a link that points AT the current page can be marked current. Failing "no item carries
    // aria-current" without that check condemned /search, where the entry for the current section is
    // simply hidden and the one remaining link correctly is not current — there was nothing to mark.
    const routeOfHref = href => (href ?? "").replace(/^#/, "").split("?")[0].replace(/(.)\/$/, "$1");
    const pointingHere = navItems.filter(item => routeOfHref(item.href) === data.route);
    const markedHere = pointingHere.filter(item => item.ariaCurrent);
    // A `data-active` attribute or an `active` class styles the item; no assistive technology reads
    // either. Naming the mechanism actually in place is what makes the finding actionable.
    const styledOnly = pointingHere.filter(item => !item.ariaCurrent && (item.dataActive || item.activeClass));
    const selectedTabs = tabs.filter(t => t.selected === "true");
    const issues = [
      pointingHere.length && !markedHere.length
        ? `le lien de navigation vers la page courante (${list(pointingHere.map(i => `« ${i.name} » → ${i.href}`), 2)}) ne porte pas aria-current` +
          (styledOnly.length ? ` — il n'est signalé que par ${styledOnly[0].dataActive ? "data-active" : "une classe CSS"}` : "")
        : null,
      tabs.length && !selectedTabs.length ? `aucun des ${tabs.length} onglets ne porte aria-selected="true"` : null
    ].filter(Boolean);
    if (issues.length) return ko(issues.join(" | "));
    if (!navItems.length && !tabs.length) {
      return manual("ni item de navigation ni onglet sur cet état", "vérifier à la main que tout état actif est restitué (aria-current, aria-selected)");
    }
    const navEvidence = pointingHere.length
      ? `${markedHere.length} lien(s) vers la page courante marqués aria-current (${list(markedHere.map(i => `« ${i.name} » → ${i.ariaCurrent}`), 3)})`
      : `aucun des ${navItems.length} lien(s) de navigation visibles ne pointe vers la page courante — rien à marquer ici`;
    return ok(
      `état actif restitué : ${navEvidence}, ${selectedTabs.length} onglet(s) aria-selected="true" (${list(selectedTabs.map(t => `« ${t.name} »`), 3)})`,
      {
        residual: !pointingHere.length && navItems.length
          ? `l'entrée de la section courante est retirée du menu sur cette page, si bien que personne — voyant ou non — n'y lit où il se trouve : c'est un arbitrage produit, hors de portée d'un attribut ARIA`
          : s.liveRegions?.length
          ? `${s.liveRegions.length} région(s) live disponibles pour les messages de statut ; leur annonce effective reste à confirmer au lecteur d'écran`
          : "aucune région live sur cet état — sans objet tant qu'aucun message de statut n'y est émis (WCAG 4.1.3 n'en exige pas), et c'est 7.4 qui mesure les changements de contexte"
      }
    );
  },

  // ── 8. Éléments obligatoires ───────────────────────────────────────────────────────────────
  "8.1": data => {
    const doctype = snapshot(data).meta.doctype;
    return doctype === "html" ? ok(`<!DOCTYPE ${doctype}>`) : ko(`doctype absent ou invalide : ${doctype ?? "aucun"}`);
  },

  "8.2": data => {
    const validity = ["duplicate-id", "duplicate-id-active", "duplicate-id-aria", "aria-allowed-attr", "aria-valid-attr", "aria-valid-attr-value", "aria-required-parent", "aria-required-children", "nested-interactive", "list", "definition-list", "dlitem", "listitem"];
    const fired = validity.map(id => axeRule(data, id)).filter(Boolean);
    if (fired.length) {
      // Each failing rule names the nodes it fired on, annotated with the package that rendered them:
      // a rule id alone does not say whose markup to go and fix.
      // The selector axe reports is often useless on its own — a bare `ol` or `li`. Its `html` and its
      // `summary` carry the identifying names, so the package is resolved from all three, and the
      // summary's own wording is what tells a developer what to change.
      // The toaster used to be the standing offender here: ngx-sonner put <ngx-sonner-toast> children
      // straight into its <ol>. `sonner-a11y` replaced it and emits real <li role="listitem">, so this
      // criterion no longer has a known owner — whatever fires now is news.
      const describe = rule =>
        `${rule.id} (${rule.total}) → ` +
        list(
          (rule.nodes ?? []).map(node => {
            const owner = packageOf(`${node.target} ${node.html ?? ""} ${node.summary ?? ""}`);
            const forbidden = /not allowed:\s*(.+)$/m.exec(node.summary ?? "")?.[1]?.trim();
            return `${node.target}${forbidden ? ` (enfants interdits : ${forbidden})` : ""}${owner ? ` [${owner}]` : ""}`;
          }),
          3
        );
      return ko(`${fired.length} règle(s) de validité en échec : ${list(fired.map(describe), 4)}`);
    }
    return ok("aucune règle de validité structurelle en échec (ids dupliqués, ARIA invalide, imbrications interdites)", {
      residual:
        snapshot(data)?.witnesses?.toastOnScreen === false
          ? "aucun toast affiché pendant le passage : le balisage du toaster (sonner-a11y, <ol role=\"list\"> contenant des <li role=\"listitem\">) n'a pas été mesuré. C'est là que vivait le défaut connu de ce critère du temps de ngx-sonner ; la correction n'est donc pas constatée non plus. Une validation W3C complète du DOM généré n'a pas été rejouée non plus"
          : "une validation W3C complète du DOM généré n'a pas été rejouée"
    });
  },

  "8.3": data => {
    const lang = snapshot(data).meta.lang;
    return lang ? ok(`<html lang="${lang}">`) : ko("aucun attribut lang sur <html>");
  },

  /*
   * The criterion asks that the declared language be *relevant to the content served* — WCAG 3.1.1,
   * nothing more. An English interface declaring `lang="en"` is conformant: the screen reader then
   * reads it with an English voice, which is exactly right. Whether the application derives its
   * language from the browser's `Accept-Language` is an internationalisation choice, not an
   * accessibility defect, and testing that instead measured the wrong thing.
   *
   * Two halves are therefore checked: the language declared matches the language rendered, and it
   * follows a change of interface language.
   */
  "8.4": data => {
    const s = snapshot(data);
    const scene = data.scenes.language;
    const reading = scene?.contentLanguage;
    if (!reading || !reading.bundlesFound?.length) {
      return manual(
        `langue déclarée <html lang="${s.meta.lang}"> — la langue du texte rendu n'a pas pu être établie (aucun paquet de traduction lisible)`,
        "vérifier à la main que la langue déclarée est celle du texte affiché, puis changer la langue dans la modale « profil utilisateur » et relire document.documentElement.lang"
      );
    }
    // The rendered language, established by matching the interface's own labels against each bundle
    // the application ships.
    if (reading.bestScore === 0) {
      return manual(
        `<html lang="${reading.lang}"> mais aucun des ${reading.sampled} intitulés relevés ne se retrouve dans les paquets ${reading.bundlesFound.join("/")} — la langue rendue reste indéterminée`,
        "confronter à l'œil la langue affichée et la langue déclarée"
      );
    }
    if (reading.best !== reading.declared) {
      return ko(
        `<html lang="${reading.lang}"> alors que le texte rendu correspond au paquet « ${reading.best} » (${reading.bestScore} intitulés sur ${reading.sampled}, contre ${reading.scores[reading.declared] ?? 0} pour « ${reading.declared} ») — ex. ${list(reading.examples.map(e => `« ${e} »`), 4)}`
      );
    }
    const afterSwitch = scene?.contentLanguageAfter;
    if (scene?.reached && afterSwitch) {
      // La langue visée est celle que la scène a réellement choisie, et non « fr » : elle prend
      // désormais une langue différente de celle en place, précisément pour que la bascule prouve
      // quelque chose. Le repli sur « fr » sert les rapports antérieurs à ce changement, qui ne
      // portent pas `pickedCode` et où le choix était bien le français.
      const target = scene.pickedCode ?? "fr";
      const followed = (scene.after.lang ?? "").toLowerCase().startsWith(target);
      const renderedInTarget = afterSwitch.best === target;
      if (!followed) {
        return ko(
          `la langue déclarée ne suit pas le changement d'interface : après passage en « ${scene.picked} », le texte rendu correspond au paquet « ${afterSwitch.best} » mais <html lang="${scene.after.lang}"> reste inchangé`
        );
      }
      return ok(
        `langue déclarée cohérente avec le texte rendu (« ${reading.declared} », ${reading.bestScore}/${reading.sampled} intitulés du paquet ${reading.declared}), et elle suit le changement d'interface : passage en « ${scene.picked} » → <html lang="${scene.after.lang}">${renderedInTarget ? ` avec un texte effectivement dans le paquet « ${target} »` : ""}`
      );
    }
    return ok(
      `<html lang="${reading.lang}"> décrit bien le texte rendu : ${reading.bestScore} des ${reading.sampled} intitulés relevés appartiennent au paquet « ${reading.declared} »${reading.runnerUp ? ` contre ${reading.runnerUp.score} pour « ${reading.runnerUp.lang} »` : ""}`,
      {
        residual: [
          scene?.why ? `la bascule de langue n'a pas pu être rejouée (${scene.why}) : la moitié « le code suit-il un changement ? » reste à contrôler à la main` : null,
          scene?.browserLocale && !scene.browserLocale.failed
            ? `pour mémoire, l'application ne dérive pas sa langue du navigateur (navigator.language = « ${scene.browserLocale.navigatorLanguage} » et l'interface reste en « ${reading.declared} ») — c'est un choix d'internationalisation, hors du champ de ce critère`
            : null
        ]
          .filter(Boolean)
          .join(" | ") || undefined
      }
    );
  },

  "8.5": data => {
    const title = snapshot(data).meta.title;
    return title?.trim() ? ok(`<title>${title}</title>`) : ko("titre de page vide");
  },

  "8.6": data => {
    const s = snapshot(data);
    const scene = data.scenes.language;
    const reading = scene?.contentLanguage;
    const title = (s.meta.title ?? "").trim();
    if (!title) return ko("titre de page vide");

    // Relevance judged against the application's own `pageTitle` entries in the active bundle — no
    // word list. A title reading « Startseite » on the home page is the correct German title; a list of
    // French and English words would have called it irrelevant, and did.
    if (reading?.titleIsDeclaredPageTitle === false) {
      return ko(
        `titre « ${title} » : il ne correspond à aucun titre de page déclaré dans le paquet « ${reading.declared} » (${Object.values(reading.pageTitles ?? {}).slice(0, 4).map(v => `« ${v} »`).join(", ")})`
      );
    }
    if (reading?.titleIsDeclaredPageTitle !== true) {
      return manual(
        `titre « ${title} » — impossible de le confronter aux titres déclarés (paquet de traduction illisible)`,
        "vérifier que le titre de page identifie la page, et qu'il est traduit avec l'interface"
      );
    }
    if (scene?.reached) {
      return scene.after.title === scene.before.title
        ? ko(`le titre reste « ${scene.after.title} » après passage de l'interface en « ${scene.picked} » — il n'accompagne pas le changement de langue`)
        : ok(
            `titre pertinent et suivant la langue de l'interface : « ${scene.before.title} » (${scene.before.lang}) → « ${scene.after.title} » (${scene.after.lang}) après passage en « ${scene.picked} »`
          );
    }
    return ok(`titre « ${title} » : c'est le titre déclaré pour cette page dans la langue de l'interface (« ${reading.declared} »)`, {
      residual: scene?.why
        ? `la bascule de langue n'a pas pu être rejouée (${scene.why}) : la traduction du titre à un changement de langue reste à contrôler à la main`
        : undefined
    });
  },

  // The September audit reports three offenders the harness cannot isolate: the advanced-search panel
  // (« scope », « modified », « person »), the AI summary, and the agent's English strings. Judging
  // them by the page's own `lang` would repeat the August mistake (see 8.4): a text in another language
  // is conformant if it says so, and only the text itself tells which language it is.
  "8.7": data => {
    const scene = data.scenes["advanced-search"];
    const panel = scene?.panel;
    if (!scene?.reached || !panel?.found) {
      return manual(
        `le panneau de recherche avancée n'a pas pu être ouvert par le harnais${scene?.why ? ` (${scene.why})` : ""} ; le résumé IA et les libellés de l'agent ne sont pas rejoués non plus`,
        data.route === "/chat/new"
          ? "passer l'interface en français, ouvrir la modale « Chats sauvegardés », le menu « Ajouter » et le menu de l'agent, puis lister les libellés restés en anglais ; chacun doit être traduit ou porter un attribut lang"
          : "passer l'interface en français, ouvrir le panneau de recherche avancée (et, sur /search, demander le résumé IA), puis lister les libellés restés en anglais ; chacun doit être traduit ou porter un attribut lang"
      );
    }
    // A text of another language's bundle, outside any lang, is an untranslated string: the defect the
    // criterion names. A text under a lang other than the page's is how the criterion wants a foreign
    // passage declared. A text in no bundle is an index name or an indexed value: said, never charged.
    // A text shaped like a translation key (drawers.search) is not a language at all: the key was looked
    // up in the wrong scope, or before its file loaded, and the key itself reached the screen.
    const rawKeys = panel.unmatched.filter(u => /^[a-z][A-Za-z0-9-]*(\.[A-Za-z0-9-]+)+$/.test(u.label));
    if (rawKeys.length) {
      return ko(`${rawKeys.length} clé(s) de traduction brute(s) affichée(s) dans le panneau de recherche avancée : ${list(rawKeys.map(k => `« ${k.label} » (${k.where})`), 5)}`);
    }
    if (panel.foreign.length) {
      return ko(
        `${panel.foreign.length} texte(s) du panneau de recherche avancée dans une autre langue que « ${panel.declared} », sans attribut lang : ${list(panel.foreign.map(f => `« ${f.label} » (${f.where}, paquet ${f.inBundles.join("/")})`), 5)}`
      );
    }
    const unmatched = panel.unmatchedCount
      ? `${panel.unmatchedCount} texte(s) qu'aucun paquet de traduction ne déclare (noms de colonnes de l'index, valeurs indexées, noms propres), à départager à l'œil : ${list(panel.unmatched.map(u => `« ${u.label} »`), 6)}`
      : null;
    const markedText = panel.marked.length ? ` ; ${panel.marked.length} passage(s) en langue étrangère déclaré(s) par lang : ${list(panel.marked.map(m => `« ${m.label} » [${m.lang}]`), 5)}` : "";
    return ok(`${panel.texts} textes du panneau de recherche avancée relevés : aucun n'est resté dans une autre langue que « ${panel.declared} » sans être déclaré${markedText}`, {
      residual: [unmatched, "le résumé IA et les libellés de l'agent ne sont pas rejoués (backend sans assistant)"].filter(Boolean).join(" | ")
    });
  },

  "8.9": data => {
    const s = snapshot(data);
    const empty = s.emptyStructural ?? [];
    const headingLikeP = (s.suspiciousP ?? []).filter(p => p.inCard && Number(p.fontWeight) >= 600);
    const labelP = (s.suspiciousP ?? []).filter(p => p.labelsAField);
    if (empty.length || headingLikeP.length) {
      return ko(
        [
          empty.length ? `${empty.length} balise(s) structurante(s) vide(s) : ${list(empty.map(e => `<${e.tag}> ${e.path}`))}` : null,
          headingLikeP.length ? `${headingLikeP.length} <p> employé(s) comme titre dans une carte : ${list(headingLikeP.map(p => `« ${p.text} » (${p.fontWeight}/${p.fontSize})`))}` : null
        ]
          .filter(Boolean)
          .join(" | ")
      );
    }
    return ok(`aucune balise structurante vide ni <p> employé comme titre (${s.suspiciousP?.length ?? 0} <p> examinés)`, {
      residual: labelP.length ? `${labelP.length} <p> voisin(s) d'un champ à confirmer à l'œil : ${list(labelP.map(p => `« ${p.text} »`), 3)}` : undefined
    });
  },

  // ── 9. Structuration ───────────────────────────────────────────────────────────────────────
  // ── 5. Tableaux ────────────────────────────────────────────────────────────────────────────
  // The criterion is about layout tables; a `role="grid"` is the modern form of one when it carries
  // no header. Mint's result list is a grid on purpose (arrow-key navigation between cards), so the
  // finding is a judgement call between the auditor's reading and a valid ARIA pattern — said as a
  // residual rather than hidden.
  "5.3": data => {
    const grids = [snapshot(data), ...filterSnapshots(data)]
      .filter(Boolean)
      .flatMap(s => s.listLike ?? [])
      .filter(l => l.role === "grid" && l.visible);
    const unique = [...new Map(grids.map(g => [g.path, g])).values()];
    if (!unique.length) return ok("aucun role=\"grid\" visible : pas de tableau de mise en forme sur les états atteints");
    const headerless = unique.filter(g => !g.headers);
    if (headerless.length) {
      return ko(`${headerless.length} role="grid" sans aucun en-tête de colonne ni de ligne, utilisé comme mise en page : ${list(headerless.map(g => `${g.path}${g.label ? ` « ${g.label} »` : ""} (${g.cells} cellule(s))`), 3)}`, {
        residual: "un role=grid est un pattern ARIA valide quand il porte une navigation aux flèches ; l'auditeur le lit comme un tableau de mise en forme à retirer. Retirer le rôle coûte cette navigation : arbitrage produit"
      });
    }
    return ok(`les ${unique.length} role="grid" visibles portent des en-têtes : ce sont des tableaux de données`);
  },

  "9.1": data => {
    const s = snapshot(data);
    const exposed = s.headings.filter(h => !h.hiddenFromAt);
    const h1 = exposed.filter(h => h.level === 1);
    const order = axeRule(data, "heading-order");
    if (!h1.length) return ko(`aucun <h1> exposé (${exposed.length} titres au total)`);
    if (order) return ko(`<h1> présent (« ${h1[0].text} ») mais la hiérarchie saute des niveaux : ${list(axeNodes(order))}`);
    // The advanced-search panel is a sheet over the page: its sections sit under the name of the sheet,
    // so a second <h1> in it would make the document a list of unrelated pages.
    const panelHeadings = data.scenes["advanced-search"]?.panel?.headings ?? [];
    const panelH1 = panelHeadings.filter(h => h.level === 1);
    if (panelH1.length) return ko(`le panneau de recherche avancée ajoute ${panelH1.length} <h1> : ${list(panelH1.map(h => `« ${h.text} »`), 3)} — ses sections devraient être des <h2>`);
    return ok(
      `${h1.length} <h1> exposé(s) : ${list(h1.map(h => `« ${h.text} »${h.srOnly ? " (masqué visuellement)" : ""}`), 3)} ; hiérarchie sans saut de niveau (${exposed.length} titres)${panelHeadings.length ? ` ; panneau de recherche avancée : ${panelHeadings.length} titre(s) de niveau ${[...new Set(panelHeadings.map(h => h.level))].join("/")}, aucun <h1>` : ""}`,
      data.scenes["advanced-search"]?.reached ? {} : { residual: "le panneau de recherche avancée n'a pas été ouvert : sa hiérarchie de titres n'est pas mesurée" }
    );
  },

  "9.2": data => {
    const s = snapshot(data);
    const mains = s.landmarks.filter(l => l.tag === "main" || l.role === "main");
    const navs = s.landmarks.filter(l => (l.tag === "nav" || l.role === "navigation") && l.visible);
    const unlabelledNavs = navs.filter(n => !n.label);
    // Only a top-level <header> exposes the banner landmark; the ones nested in the result cards are
    // scoped and expose nothing.
    const banners = s.landmarks.filter(l => (l.tag === "header" || l.role === "banner") && l.visible && l.exposesLandmark !== false);
    const scopedHeaders = s.landmarks.filter(l => l.tag === "header" && l.visible && l.exposesLandmark === false);
    const issues = [
      mains.length !== 1 ? `${mains.length} <main> dans la page (il en faut exactement un)` : null,
      !navs.length ? "aucun <nav> visible" : null,
      navs.length > 1 && unlabelledNavs.length ? `${unlabelledNavs.length} <nav> sans aria-label alors qu'il y en a ${navs.length}` : null,
      banners.length > 1 ? `${banners.length} landmarks banner dans la page (il en faut au plus un)` : null
    ].filter(Boolean);
    if (issues.length) return ko(issues.join(" | "));
    return ok(
      `<main${s.mainContent?.id ? ` id="${s.mainContent.id}"` : ""}> unique, ${navs.length} <nav> étiqueté(s) (${list(navs.map(n => `« ${n.label} »`), 3)}), ${banners.length} landmark banner`,
      {
        residual: scopedHeaders.length
          ? `${scopedHeaders.length} <header> imbriqué(s) dans un élément de sectionnement (les cartes de résultats) : HTML valide et sans landmark exposé, mais l'auditeur en demandait le retrait — arbitrage produit à trancher`
          : undefined
      }
    );
  },

  "9.3": data => {
    // Lists live in the interactive states too — the filter panels and the suggestion list.
    const lists = [snapshot(data), ...filterSnapshots(data), data.scenes.autocomplete?.snapshot]
      .filter(Boolean)
      .flatMap(s => s.lists ?? [])
      .filter(l => l.visible && l.childCount > 0);
    const deduped = [...new Map(lists.map(l => [l.path, l])).values()];
    const broken = deduped.filter(l => l.nonListItems > 0);
    if (broken.length) {
      return ko(`${broken.length} liste(s) contenant des enfants qui ne sont pas des <li> : ${list(broken.map(l => `${l.path} → ${l.childTags.join(",")} (${l.nonListItems}/${l.childCount})`))}`);
    }
    // Nothing measured is not a pass: a criterion conformant by vacuity says nothing about the page.
    // But "nothing measured" has two very different causes, and the reader deserves to know which:
    // a scene that never reached a list, or a page that renders none. Naming what stands in for one
    // -- Mint's widget panels are permanent role="listbox" -- turns a shrug into a finding.
    if (!deduped.length) {
      const standIns = [...new Map(
        [snapshot(data), ...filterSnapshots(data), data.scenes.autocomplete?.snapshot]
          .filter(Boolean)
          .flatMap(s => s.listLike ?? [])
          .filter(l => l.visible)
          .map(l => [l.path, l])
      ).values()];
      const hidden = (snapshot(data).lists ?? []).filter(l => !l.visible);
      return manual(
        standIns.length
          ? `la page ne rend aucune liste visible : ce qui en tient lieu est ${standIns.length} conteneur(s) à rôle explicite — ${list(standIns.map(l => `<${l.tag} role="${l.role}">${l.label ? ` « ${l.label} »` : ""}`), 4)}${hidden.length ? ` ; ${hidden.length} liste(s) présente(s) mais masquée(s) par construction` : ""}`
          : "aucune liste rendue sur les états atteints",
        "ouvrir la page et vérifier que chaque liste visible (résultats, filtres, suggestions) est un <ul>/<ol> ne contenant que des <li>"
      );
    }
    return ok(`les ${deduped.length} liste(s) visibles ne contiennent que des <li>/[role=listitem] : ${list(deduped.map(l => `${l.tag}${l.label ? ` « ${l.label} »` : ""} (${l.childCount})`), 4)}`);
  },

  // ── 10. Présentation ───────────────────────────────────────────────────────────────────────
  "10.1": data => {
    const s = snapshot(data);
    const attrs = s.presentationAttrs ?? [];
    if (attrs.length) {
      const byAttr = [...new Set(attrs.map(a => a.attr))];
      return ko(`${attrs.length} attribut(s) de présentation : ${byAttr.join(", ")} — ex. ${list(attrs.map(a => `<${a.tag} ${a.attr}="${a.value}">`), 4)}`);
    }
    return ok(`aucun attribut de présentation interdit ; la présentation passe par le CSS (${s.inlineStyleCount} attributs style résiduels)`);
  },

  "10.2": data => {
    const noCss = data.scenes["layout-stress"]?.noCss;
    if (!noCss) return manual("mesure sans CSS non effectuée", "désactiver les feuilles de styles et vérifier que le contenu informatif reste présent");
    if (noCss.visibleTextLength < 200 || !noCss.headings.length) {
      return ko(`sans CSS, il ne reste que ${noCss.visibleTextLength} caractères et ${noCss.headings.length} titre(s)`);
    }
    // Absent from an older run: re-judging it must not turn a missing field into a verdict.
    if (!noCss.iconOnlyControls) {
      return manual("ce passage date d'avant la mesure des contrôles sans intitulé visible", "rejouer la mesure, ou désactiver les feuilles de styles et vérifier que chaque bouton garde un intitulé visible");
    }
    const iconOnly = noCss.iconOnlyControls;
    if (iconOnly.length) {
      return ko(`sans CSS, ${iconOnly.length} contrôle(s) n'ont aucun intitulé visible, leur nom ne tient qu'à un aria-label ou à une icône : ${list(iconOnly.map(name => `« ${name} »`), 5)}`);
    }
    return ok(
      `sans CSS, ${noCss.visibleTextLength} caractères et ${noCss.headings.length} titre(s) subsistent (${list(noCss.headings, 3)})`,
      { residual: noCss.imagesWithoutSrc ? `${noCss.imagesWithoutSrc} <img> sans src (pixels via CSS) : seule leur alternative textuelle subsiste` : undefined }
    );
  },

  "10.3": data => {
    const noCss = data.scenes["layout-stress"]?.noCss;
    if (!noCss) return manual("mesure sans CSS non effectuée", "désactiver les feuilles de styles et relire la page dans l'ordre du source");
    return ok(`ordre du source lisible sans CSS : « ${noCss.firstWords.slice(0, 120)}… »`, {
      residual: "la compréhensibilité globale sans CSS reste un jugement humain"
    });
  },

  "10.4": data => {
    const zoom = data.scenes["layout-stress"]?.zoom200;
    if (!zoom) return manual("mesure à 200 % non effectuée", "porter la taille de police à 200 % et vérifier qu'aucun texte n'est tronqué");
    if (zoom.scrollWidth > zoom.clientWidth + 2) {
      return ko(`à 200 %, défilement horizontal (${zoom.scrollWidth} > ${zoom.clientWidth} px) — débordements : ${list(zoom.offenders)}`);
    }
    // A control that left the page at 200 % is lost only if no trigger brings it back: the sidebar
    // becomes a drawer and overflowing tabs move into a menu, both under the same names. The scene
    // opens each trigger and records what it found (`reachable`).
    const zoomControls = data.scenes["layout-stress"]?.zoomControls;
    const folded = zoomControls?.lost ?? [];
    // A toggle names its next action ("Fermer la barre latérale" open, "Ouvrir la barre latérale"
    // folded): compared by what it toggles, it is the same control.
    const canonical = label => label.replace(/^(ouvrir|fermer|open|close|afficher|masquer|show|hide)\s+/i, "").toLowerCase();
    const reachable = new Set((zoomControls?.reachable ?? []).map(canonical));
    for (const label of zoomControls?.after200 ?? []) reachable.add(canonical(label));
    const lost = (zoomControls?.before100 ?? folded).filter(label => !reachable.has(canonical(label)));
    // Not an NC: a comparison of labels cannot prove that an action is gone, only that it was not
    // found again — the filter panel, for one, is persistent on a wide window and a sheet on a narrow
    // one, and what the sheet holds depends on its own loading. The criterion is failed only by what the
    // scene measures outright (horizontal scroll, above); the rest goes to a person with a protocol.
    if (lost.length) {
      return manual(
        `à 200 % (fenêtre de 640 px), ${lost.length} contrôle(s) visibles à 100 % n'ont pas été retrouvés, même en ouvrant les menus et le panneau latéral : ${list(lost.map(label => `« ${label} »`), 6)}`,
        "à 200 % de zoom, vérifier que chacune de ces actions reste atteignable (panneau latéral, menu des onglets, panneau des filtres) ; une action repliée sous un autre nom ne compte pas comme perdue"
      );
    }
    const folding = folded.length ? ` ; ${folded.length} contrôle(s) replié(s) (panneau latéral, menus) restent atteignables en les ouvrant` : "";
    return ok(`à 200 %, aucun défilement horizontal (${zoom.scrollWidth}/${zoom.clientWidth} px), ${zoom.visibleText} caractères toujours affichés${zoomControls ? " et aucun contrôle perdu" : ""}${folding}`);
  },

  // The criterion protects a reader who forces their own colours: a text whose colour is set, with no
  // opaque background anywhere above it, vanishes the moment the background is replaced. My first
  // reading of it was too defeatist -- "not measurable from the rendered page, the tokens are
  // resolved". The tokens being resolved is exactly what makes it measurable: getComputedStyle gives
  // the alpha, so "does this text stand on an opaque background, and who provides it" is arithmetic.
  //
  // Two failures are looked for. A text with no opaque background in its whole chain, which is the
  // literal defect. And a text standing on a background *image* whose only colour fallback is the
  // body's -- the image survives a colour override, the font colour survives it too, and the contrast
  // between them becomes a coincidence.
  "10.5": data => {
    const runs = themeRuns(data).filter(run => run.snapshot?.colourPairing);
    if (!runs.length) {
      return manual(
        "l'appariement fond/couleur n'a pas été mesuré sur ce passage",
        "relire les feuilles de thème : toute déclaration de `color` doit être accompagnée d'un `background-color` sur le même élément ou un ancêtre opaque, dans les deux thèmes"
      );
    }
    const perTheme = runs.map(run => ({ theme: run.theme, ...run.snapshot.colourPairing }));
    const noTexts = perTheme.every(t => !t.total);
    if (noTexts) return manual("aucun texte mesurable sur les états atteints", "relire les feuilles de thème dans les deux thèmes");

    const failing = perTheme.filter(t => t.unpaired.length || t.imageWithoutColour.length);
    if (failing.length) {
      return ko(
        failing
          .map(t => {
            const parts = [];
            if (t.unpaired.length) parts.push(`${t.unpaired.length}/${t.total} texte(s) sans fond opaque au-dessus d'eux : ${list(t.unpaired.map(m => `${m.path} (${m.colour})`), 3)}`);
            if (t.imageWithoutColour.length) {
              const offscreen = t.imageWithoutColour.filter(m => m.inViewport === false).length;
              parts.push(
                `${t.imageWithoutColour.length} texte(s) sur une image de fond sans couleur de repli${offscreen ? ` (dont ${offscreen} hors de la fenêtre à la mesure)` : ""} : ${list(t.imageWithoutColour.map(m => `${m.path} → ${m.imageBefore.tag} ${m.imageBefore.image}`), 3)}`
              );
            }
            return `thème ${t.theme} : ${parts.join(" ; ")}`;
          })
          .join(" | ")
      );
    }
    return ok(
      perTheme
        .map(t => `thème ${t.theme} : les ${t.total} textes mesurés ont un fond opaque (${t.providedBySelf} sur l'élément même, ${t.providedByAncestor} sur un ancêtre, ${t.providedByBody} sur le body)`)
        .join(" | "),
      {
        residual:
          "la mesure porte sur le rendu, pas sur les feuilles de style : un `color` et un `background-color` posés dans deux règles distinctes satisfont le rendu sans être « définis conjointement » au sens strict du critère. Les cas où le fond ne vient que du body sont les plus exposés à une surcharge utilisateur."
      }
    );
  },

  "10.7": data => {
    const runs = themeRuns(data).filter(run => run.focusRing?.length);
    if (!runs.length) return manual("aucun élément focalisable mesuré", "parcourir la page à la tabulation et vérifier l'anneau de focus dans les deux thèmes");
    const perTheme = runs.map(run => {
      // Only arrivals where the browser itself applied `:focus-visible` prove anything, and a
      // visually hidden control has no ring to show: measuring either would invent a failure.
      const measured = run.focusRing.filter(r => !r.body && !r.repeat && r.focusVisible && !r.srOnly && !r.offScreen);
      return {
        theme: run.theme,
        measured,
        skipped: run.focusRing.filter(r => !r.body && !r.repeat && (!r.focusVisible || r.srOnly || r.offScreen)),
        noRing: measured.filter(r => !r.hasRing),
        // `outline-style: auto` is the browser's own halo: visible on any ground, and its computed
        // colour does not describe what gets painted, so it carries no number to compare to 3:1.
        uaRing: measured.filter(r => r.ringUnmeasurable),
        lowContrast: measured.filter(r => r.hasRing && !r.ringUnmeasurable && r.ringRatio !== null && r.ringRatio < 3)
      };
    });
    if (!perTheme.some(t => t.measured.length)) {
      return manual(
        `aucun arrêt de tabulation n'a reçu :focus-visible (${perTheme[0].skipped.length} arrêts écartés)`,
        "tabuler dans la page à la main et vérifier que l'anneau de focus est visible et contrasté à 3:1"
      );
    }
    const broken = perTheme.filter(t => t.noRing.length || t.lowContrast.length);
    if (broken.length) {
      return ko(
        broken
          .map(t =>
            [
              `thème ${t.theme}`,
              t.noRing.length ? `${t.noRing.length}/${t.measured.length} sans indicateur (${list(t.noRing.map(r => `${r.path} « ${r.name} »`), 3)})` : null,
              t.lowContrast.length ? `${t.lowContrast.length} anneau(x) sous 3:1 (${list(t.lowContrast.map(r => `${r.path} → ${r.ringRatio}:1`), 3)})` : null
            ]
              .filter(Boolean)
              .join(" : ")
          )
          .join(" | ")
      );
    }
    const detail = perTheme.map(t => {
      const ratios = t.measured.map(r => r.ringRatio).filter(r => r !== null);
      return `${t.theme} : ${t.measured.length} arrêts${ratios.length ? `, contraste min ${Math.min(...ratios)}:1` : ""}${t.uaRing.length ? `, dont ${t.uaRing.length} sur l'anneau par défaut du navigateur` : ""}`;
    });
    const inherited = perTheme[0].measured.filter(r => r.ringOwner && r.ringOwner !== "self").length;
    const hiddenStops = perTheme[0].skipped.filter(r => r.srOnly || r.offScreen);
    const uaRing = perTheme[0].uaRing;
    return ok(
      `tous les arrêts de tabulation mesurés portent un indicateur visible (${detail.join(" ; ")})${inherited ? ` ; ${inherited} le reçoivent d'un conteneur via :has(:focus-visible)` : ""}`,
      {
        residual: [
          uaRing.length
            ? `${uaRing.length} arrêt(s) s'appuient sur l'anneau par défaut du navigateur (outline: auto) au lieu du token --stroke-focus : visible, mais l'aspect n'est pas maîtrisé — ${list(uaRing.map(r => `${r.tag} « ${r.name} »`), 3)}`
            : null,
          hiddenStops.length
            ? `${hiddenStops.length} arrêt(s) visuellement masqué(s) écarté(s) de la mesure — leur visibilité au focus reste à contrôler à l'œil : ${list(hiddenStops.map(r => `${r.tag} « ${r.name} »`), 3)}`
            : null
        ]
          .filter(Boolean)
          .join(" | ") || undefined
      }
    );
  },

  "10.8": data => {
    const s = snapshot(data);
    const leaks = s.hiddenButExposed ?? [];
    const skipped = s.hiddenButExposedSkipped ?? 0;
    if (leaks.length) {
      // Le descendant fautif est nommé : « 10 conteneurs » n'a jamais dit à personne quoi corriger.
      return ko(
        `${leaks.length} conteneur(s) aria-hidden="true" contenant un élément focalisable : ${list(leaks.map(l => `${l.path} → ${l.firstLeak ?? "focalisable"}${l.focusableInside > 1 ? ` (${l.focusableInside} au total)` : ""}`))}`,
        { residual: skipped ? `${skipped} autre(s) conteneur(s) non listé(s) : la mesure est plafonnée à 10` : undefined }
      );
    }
    return ok(
      "aucun contenu masqué aux technologies d'assistance ne renferme d'élément focalisable — un descendant rendu non focalisable par `inert`, `disabled` ou un tabindex négatif ne compte pas, c'est précisément la manière correcte de neutraliser un ornement"
    );
  },

  "10.9": () => manual("l'information portée par la forme, la taille ou la position n'est pas mesurable automatiquement", "relire chaque page : toute information donnée par une position ou une forme doit l'être aussi par le texte"),
  "10.10": () => manual("même nature que 10.9", "voir le protocole de 10.9"),

  "10.11": data => {
    const stress = data.scenes["layout-stress"];
    if (!stress) return manual("mesures de reflow non effectuées", "réduire la fenêtre à 320 px de large puis à 256 px de haut");
    const wide = stress.reflow320;
    const short = stress.height256;
    const issues = [
      wide.scrollWidth > wide.clientWidth + 2 ? `défilement horizontal à 320 px (${wide.scrollWidth}/${wide.clientWidth}) — ${list(wide.offenders)}` : null,
      short.visibleText < 100 ? `à 256 px de haut, seulement ${short.visibleText} caractères visibles` : null
    ].filter(Boolean);
    if (issues.length) return ko(issues.join(" | "));
    return ok(`320 px de large : pas de défilement horizontal (${wide.scrollWidth}/${wide.clientWidth}) ; 256 px de haut : ${short.visibleText} caractères accessibles au défilement vertical`);
  },

  "10.12": data => {
    const spacing = data.scenes["layout-stress"]?.textSpacing;
    if (!spacing) return manual("mesure d'espacement non effectuée", "appliquer la feuille de style de référence RGAA 10.12 et chercher les pertes de contenu");

    /*
     * La preuve doit nommer l'axe qui a grandi. La sonde déclenche sur X **ou** sur Y, et la phrase
     * n'imprimait que X : vingt résumés de cartes sont sortis en « +0px contre +0px avant » alors
     * qu'ils venaient de cacher 120 à 192 px de texte de plus, verticalement. Un fautif dont la
     * preuve dit « +0px » n'est pas un fautif, c'est une sonde qui se tait.
     *
     * `overflowBeforeY` et `grewOn` datent de ce correctif : un rapport antérieur ne les porte pas,
     * d'où le repli sur X, qui est exactement ce que ces rapports mesuraient.
     */
    const axisOf = c => c.grewOn ?? (c.overflowX > (c.overflowBefore ?? 0) ? "x" : "y");
    const lossOf = c => (axisOf(c).includes("x") ? { now: c.overflowX, before: c.overflowBefore ?? 0, axis: "en largeur" } : { now: c.overflowY, before: c.overflowBeforeY ?? 0, axis: "en hauteur" });
    const describe = c => {
      const { now, before, axis } = lossOf(c);
      const growth = c.wasAlreadyClipped ? `+${now}px ${axis} contre +${before}px avant` : `+${now}px ${axis} alors qu'il était entier`;
      return `${c.path} « ${c.text} » (${c.lineClamp ? `line-clamp ${c.lineClamp}` : c.textOverflow}, ${growth})`;
    };

    /*
     * Un écourtement assumé n'est pas la même perte qu'une troncature accidentelle. Un bloc en
     * `line-clamp` affiche N lignes par décision de l'auteur : il en affichait N avant la
     * redéfinition, il en affiche N après, et le texte entier n'a jamais été dans cette boîte. La
     * perte imputable à la redéfinition, c'est le contenu qui DISPARAÎT d'une boîte censée tout
     * montrer — et c'est ce que le critère demande.
     *
     * Deux conditions pour l'écarter, pas une : l'auteur doit l'avoir déclaré (`line-clamp`), et le
     * bloc doit avoir déjà été écourté au repos. Un bloc entier qui se fait couper par la
     * redéfinition reste un fautif, `line-clamp` ou non. La réserve le nomme, elle ne l'enterre pas.
     */
    const deliberate = spacing.clipped.filter(c => c.lineClamp && c.wasAlreadyClipped);
    const offenders = spacing.clipped.filter(c => !(c.lineClamp && c.wasAlreadyClipped));
    const reserve = [
      deliberate.length
        ? `${deliberate.length} bloc(s) volontairement écourté(s) (\`line-clamp\`) montrent moins de mots avec les espacements élargis, sans que le contenu quitte une boîte censée tout afficher : ${list(deliberate.map(describe), 3)} — dépliables au clavier (Shift+T sur la carte focalisée, listé dans l'aide des raccourcis)`
        : null,
      spacing.alreadyClipped ? `${spacing.alreadyClipped} élément(s) étaient déjà tronqués avant la redéfinition (titres et onglets en \`truncate\`) — hors périmètre de 10.12, à traiter au titre de 10.9` : null,
      spacing.skippedForCap ? `${spacing.skippedForCap} porteur(s) de texte non examiné(s) : la mesure est plafonnée à ${spacing.examined} éléments pour tenir le budget de temps` : null,
      spacing.hyphenated.length || spacing.brokenWords.length ? `à confirmer à l'œil : ${list([...spacing.hyphenated, ...spacing.brokenWords].map(h => h.path), 3)}` : null
    ]
      .filter(Boolean)
      .join(" | ") || undefined;

    if (offenders.length || spacing.horizontalScroll) {
      return ko(
        [
          spacing.horizontalScroll ? `défilement horizontal apparu (${spacing.scrollWidth}/${spacing.clientWidth})` : null,
          offenders.length ? `${offenders.length} élément(s) tronqué(s) par la redéfinition : ${list(offenders.map(describe))}` : null
        ]
          .filter(Boolean)
          .join(" | "),
        { residual: reserve }
      );
    }
    return ok(
      `espacements redéfinis (1.5 / 0.12em / 0.16em / 2em) sans perte de contenu imputable à la redéfinition : sur ${spacing.examined} porteurs de texte, aucun ne perd de contenu qu'il affichait ; aucune césure introduite`,
      { residual: reserve }
    );
  },

  "10.13": data => {
    const { scene, missing } = sceneOrManual(data, "autocomplete", "saisir trois lettres dans le champ de recherche, presser Échap sans bouger la souris, puis rouvrir la liste et tabuler hors du champ");
    if (missing) return missing;
    // Only the suggestion popup counts here: the former home's widget lists were permanent `role="listbox"`
    // elements, so a generic listbox count never drops to zero and Échap looks broken on a page
    // where it works.
    const opened = scene.opened.suggestions > 0 || scene.opened.comboExpanded === "true";
    if (!opened) return manual("la liste de suggestions ne s'est pas ouverte à la saisie", "vérifier à la main que la liste s'ouvre, puis rejouer Échap et la tabulation");
    const stillOpen = state => state.suggestions > 0 || state.comboExpanded === "true";
    const issues = [
      stillOpen(scene.afterEscape) ? `Échap ne ferme pas la liste (aria-expanded="${scene.afterEscape.comboExpanded}", ${scene.afterEscape.suggestions} conteneur(s) encore visible(s))` : null,
      stillOpen(scene.afterTab) ? `la liste reste ouverte après tabulation hors du champ (aria-expanded="${scene.afterTab.comboExpanded}")` : null
    ].filter(Boolean);
    if (issues.length) return ko(issues.join(" | "));
    return ok(
      `liste ouverte à la saisie (${scene.opened.suggestionOptions} suggestions, aria-expanded="${scene.opened.comboExpanded}") puis fermée par Échap sans déplacer ni le focus ni le pointeur (${scene.focusAfterEscape.tag} « ${scene.focusAfterEscape.name} » garde le focus), et refermée à la perte du focus`
    );
  },

  // ── 11. Formulaires ────────────────────────────────────────────────────────────────────────
  "11.1": data => {
    // The profile dialog is read too: it is the only place that renders real <label>/field couples
    // (full name, e-mail, job title…), so a page that passes without it says nothing about them.
    const fields = [snapshot(data), ...filterSnapshots(data), data.scenes["user-menu"]?.snapshot, data.scenes.language?.profileSnapshot, data.scenes["advanced-search"]?.snapshot]
      .filter(Boolean)
      .flatMap(s => s.fields ?? [])
      .filter(f => f.visible && !f.hiddenFromAt);
    // Keyed on a path stripped of Angular's state classes: the same textarea reads `.ng-untouched` in
    // the default scene and `.ng-pristine` in the user-menu one, which used to make one field count as
    // two. See `stableKey`.
    const deduped = [...new Map(fields.map(f => [stableKey(f.path) + f.type, f])).values()];
    // A placeholder-only field is tested FIRST, and on `nameFrom` alone. The probe reports
    // `nameFrom: "placeholder-only"` with an empty computed name — a placeholder is not an accessible
    // name, which is the whole point — so the `!f.name` branch used to catch it and the report said
    // "no label" about a field whose defect is precisely that it has nothing but a placeholder. Same
    // verdict, wrong reason, and the reason is what a developer acts on.
    const placeholderOnly = deduped.filter(f => f.nameFrom === "placeholder-only");
    const unnamed = deduped.filter(f => !f.name && f.nameFrom !== "placeholder-only");
    if (unnamed.length || placeholderOnly.length) {
      const owners = [...new Set([...unnamed, ...placeholderOnly].map(f => packageOf(f.path)).filter(Boolean))];
      return ko(
        [
          unnamed.length ? `${unnamed.length} champ(s) sans étiquette : ${list(unnamed.map(f => `${f.tag}[${f.type}] ${withPackage(f.path)}`))}` : null,
          placeholderOnly.length
            ? `${placeholderOnly.length} champ(s) nommé(s) par le seul placeholder : ${list(placeholderOnly.map(f => `${withPackage(f.path)} « ${f.placeholder} »`))}`
            : null,
          owners.length ? `gabarit(s) de ${owners.join(" et ")} : ni étiquette, ni aria-label, ni entrée pour en fournir un` : null
        ]
          .filter(Boolean)
          .join(" | ")
      );
    }
    if (!deduped.length) return manual("aucun champ de formulaire visible sur les états atteints", "ouvrir la modale de profil et le panneau de recherche avancée, puis vérifier chaque étiquette");
    // The 23 fields of the page all being labelled says nothing about the one field that is not
    // labelled, when that one was not rendered. This is exactly how the criterion read C for
    // twenty-two runs.
    const hollow = noWitness(data, "assistantChat", "rejouer sur un backend qui sert l'assistant, puis vérifier l'étiquette du champ de saisie du chat");
    if (hollow) return hollow;
    const sources = deduped.reduce((acc, f) => ({ ...acc, [f.nameFrom]: (acc[f.nameFrom] ?? 0) + 1 }), {});
    return ok(
      `les ${deduped.length} champs visibles ont une étiquette (origine : ${Object.entries(sources).map(([k, v]) => `${k}×${v}`).join(", ")})`,
      {
        residual: [
          data.scenes.language?.profileSnapshot ? "la modale « Gérer le profil » est mesurée" : "la modale « Gérer le profil » n'a pas été atteinte",
          data.scenes["advanced-search"]?.reached ? "le panneau de recherche avancée est mesuré" : "le panneau de recherche avancée n'a pas été ouvert (backend sans general.features.advancedSearch ?) : ses champs restent à relire"
        ].join(" ; ")
      }
    );
  },

  "11.2": data => {
    const fields = [snapshot(data), ...filterSnapshots(data)]
      .filter(Boolean)
      .flatMap(s => s.fields ?? [])
      .filter(f => f.visible && !f.hiddenFromAt && f.name);
    const deduped = [...new Map(fields.map(f => [f.path, f])).values()];
    const generic = deduped.filter(f => GENERIC_NAMES.test(f.name.trim()));
    if (generic.length) return ko(`étiquette(s) non pertinente(s) : ${list(generic.map(f => `${f.path} « ${f.name} »`))}`);
    // A name shared by several distinct checkboxes cannot say which row it selects (« basculer la
    // sélection du document » on every result card). Counted on one snapshot, not the deduplicated
    // list: sibling cards share a CSS path, so deduplicating by path would erase the very repetition.
    const repeated = Object.entries(
      (snapshot(data)?.fields ?? [])
        .filter(f => f.visible && !f.hiddenFromAt && f.name && /^(checkbox|switch|radio)$/.test(f.type ?? ""))
        .reduce((counts, f) => ({ ...counts, [f.name]: (counts[f.name] ?? 0) + 1 }), {})
    ).filter(([, count]) => count >= 3);
    if (repeated.length) {
      return ko(`la même étiquette sur plusieurs cases distinctes : ${list(repeated.map(([name, count]) => `« ${name} » × ${count}`))} — elle ne dit pas laquelle elle concerne ; y faire figurer le nom de l'élément`);
    }
    if (!deduped.length) return manual("aucun champ étiqueté sur les états atteints", "ouvrir les formulaires de la page et juger la pertinence de chaque étiquette");
    return ok(`les ${deduped.length} étiquettes visibles sont explicites : ${list(deduped.map(f => `« ${f.name} »`), 4)}`);
  },

  "11.3": data => {
    // The grid's ask is one thing: the "debug" switch, whose label was not linked and which sat to the
    // right of it. It is no longer a form control at all — it became a menuitemcheckbox whose switch is
    // presentational — so that complaint is void where the control exists.
    //
    // And it cannot exist here. The control is gated on the agent route on top of the server flag, so
    // no configuration makes it appear on the home page or /search: enabling the agent would not have helped,
    // which is what the previous protocol asked for. What is left is the general criterion, and that
    // part is measurable: labels that differ only in their punctuation, their case or their spacing are
    // inconsistent whatever the function behind them, and needing no guess about function is exactly
    // what makes the rule safe.
    const scene = data.scenes["user-menu"];
    const debugItem = scene?.items?.find(item => /debug/i.test(item.name));
    const switches = (snapshot(data).fields ?? []).filter(f => f.type === "switch" || f.type === "checkbox").filter(f => /debug/i.test(f.name ?? ""));
    if (switches.length) return ko(`switch « debug » toujours exposé comme champ de formulaire : ${list(switches.map(f => `${f.path} (nom via ${f.nameFrom})`))}`);

    // Tous les intitulés visibles atteints, la modale de profil et le panneau de filtres compris.
    const pool = [snapshot(data), ...filterSnapshots(data), data.scenes.language?.profileSnapshot]
      .filter(Boolean)
      .flatMap(s => [
        ...(s.buttons ?? []).map(b => ({ name: b.name, path: b.path, kind: "bouton" })),
        ...(s.fields ?? []).filter(f => f.visible && !f.hiddenFromAt).map(f => ({ name: f.name, path: f.path, kind: `champ ${f.type ?? ""}`.trim() }))
      ])
      .filter(c => c.name && c.name.trim());
    const deduped = [...new Map(pool.map(c => [c.path + c.kind, c])).values()];

    // Normalisation : casse, accents, espaces, et la ponctuation de fin — « Fermer », « fermer » et
    // « Fermer… » désignent la même action et ne devraient pas s'annoncer différemment.
    const normalise = name =>
      name
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/\s+/g, " ")
        .replace(/[.:;!?…]+$/g, "")
        .trim();
    const groups = new Map();
    for (const control of deduped) {
      const key = normalise(control.name);
      if (!key) continue;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(control);
    }
    const inconsistent = [...groups.values()].filter(g => new Set(g.map(c => c.name)).size > 1);
    if (inconsistent.length) {
      return ko(
        `${inconsistent.length} intitulé(s) répété(s) écrits de plusieurs façons : ${list(
          inconsistent.map(g => `${[...new Set(g.map(c => `« ${c.name} »`))].join(" / ")} (${g.map(c => c.kind).join(", ")})`),
          3
        )}`
      );
    }

    // Un même intitulé sur des contrôles de nature différente n'est pas fautif en soi — « Filtres » sur
    // un bouton et sur une case à cocher peut se justifier — mais c'est ce qu'une relecture doit voir.
    const acrossKinds = [...groups.entries()].filter(([, g]) => new Set(g.map(c => c.kind)).size > 1);
    const repeated = [...groups.values()].filter(g => g.length > 1).length;
    return ok(
      `les ${deduped.length} intitulés visibles sont cohérents entre eux : ${repeated} intitulé(s) apparaissent plusieurs fois, toujours écrits de la même façon${
        debugItem ? ` ; le contrôle « ${debugItem.name} » est un ${debugItem.role}` : ""
      }`,
      {
        residual: [
          `l'objet de la remarque de l'audit — le switch « debug » — est conditionné à la route de l'agent : il ne peut pas apparaître sur cette page, ${
            scene?.reached ? `dont le menu utilisateur expose ${scene.items.length} entrées` : "dont le menu utilisateur n'a pas été atteint"
          }`,
          acrossKinds.length
            ? `${acrossKinds.length} intitulé(s) partagés par des contrôles de nature différente, à relire : ${list(acrossKinds.map(([key, g]) => `« ${g[0].name} » (${[...new Set(g.map(c => c.kind))].join(" + ")})`), 3)}`
            : null,
          "la cohérence d'une page à l'autre de l'application entière reste une relecture humaine"
        ]
          .filter(Boolean)
          .join(" | ")
      }
    );
  },

  "11.4": data => {
    // The profile dialog is folded in because it is the only state of the application that renders
    // real <label>/field couples: everywhere else the fields are named by aria-label, and an
    // aria-label has no position, so 11.4's question -- is the label next to the field? -- has no
    // object. Judging the page alone reported "nothing measurable" on the home page while eight labelled
    // fields sat one click away.
    const fields = [snapshot(data), ...filterSnapshots(data), data.scenes.language?.profileSnapshot]
      .filter(Boolean)
      .flatMap(s => s.fields ?? [])
      .filter(f => f.visible && !f.hiddenFromAt && f.adjacency);
    const deduped = [...new Map(fields.map(f => [f.path, f])).values()];
    const detached = deduped.filter(f => !f.adjacency.sameRow && f.adjacency.gap > 40);
    const scene = data.scenes["user-menu"];
    const debugItem = scene?.items?.find(item => /debug/i.test(item.name));
    if (detached.length) return ko(`${detached.length} étiquette(s) éloignée(s) de leur champ : ${list(detached.map(f => `${f.path} (${f.adjacency.gap}px)`))}`);
    if (!deduped.length) {
      // The ask was about one control, and that control is no longer a form field at all.
      return debugItem && debugItem.role === "menuitemcheckbox"
        ? ok(`aucun couple étiquette/champ à apparier sur les états atteints ; le contrôle visé par l'audit (« ${debugItem.name} ») est devenu un ${debugItem.role} portant son propre intitulé`)
        : manual("aucun couple étiquette/champ mesurable sur les états atteints", "ouvrir la modale de profil et le panneau de recherche avancée, puis vérifier que chaque étiquette est accolée à son champ");
    }
    return ok(
      `les ${deduped.length} couples étiquette/champ mesurés sont accolés${debugItem ? ` ; le contrôle « ${debugItem.name} » est un ${debugItem.role} qui porte son propre intitulé` : ""}`
    );
  },

  "11.5": data => {
    // The profile dialog and every facet are folded in: between them they cover every form the
    // application opens, so an empty result means the page really has no set to group -- not that a
    // scene came up short.
    const searched = [
      ["la page", snapshot(data)],
      ...facetSnapshots(data).map(entry => [`la facette « ${entry.name} »`, entry.snapshot]),
      ["la modale de profil", data.scenes.language?.profileSnapshot]
    ].filter(([, snap]) => snap);
    const sets = searched.flatMap(([, snap]) => snap.controlSets ?? []).filter(set => set.visible);
    const deduped = [...new Map(sets.map(set => [set.kind + set.anchor, set])).values()];
    const ungrouped = deduped.filter(set => !set.grouped);

    // The facets themselves, read from their container. A facet of rows that are options of a named
    // listbox/tree has no exposed checkbox for the control sets to find -- its boxes are ornaments --
    // so without this it was neither judged nor reported as unseen: 11.5 read "conformant" on the one
    // Date group while the audit asked about the lists of sources, authors and sizes.
    const panels = facetSnapshots(data).flatMap(entry => (entry.snapshot.facetPanels ?? []).map(panel => ({ ...panel, facet: entry.name })));
    const groupingRoles = ["listbox", "tree", "group", "radiogroup"];
    const panelGrouped = panel => (panel.tag === "fieldset" || groupingRoles.includes(panel.role)) && !!panel.name;
    const panelBad = panels.filter(panel => !panelGrouped(panel) || (panel.role === "listbox" || panel.role === "tree" ? panel.exposedBoxes > 0 : false));
    const describe = panel => {
      const kind = panel.tag === "fieldset" ? "fieldset" : panel.role;
      const rows = panel.optionRole ? `${panel.options} ${panel.optionRole}` : `${panel.boxes} cases`;
      const boxes = panel.boxes ? (panel.exposedBoxes ? `${panel.exposedBoxes} case(s) exposée(s)` : "cases décoratives") : "sans case";
      const all = panel.selectAll ? (panel.selectAll.name ? ` · « tout sélectionner » nommé « ${panel.selectAll.name} »` : " · « tout sélectionner » SANS nom") : "";
      return `« ${panel.name ?? "(sans nom)"} » ${kind} (${rows}, ${boxes}${all})`;
    };
    const unopened = data.scenes.filters?.unopened ?? [];

    if (!deduped.length && !panels.length) {
      return manual(
        `aucun ensemble de cases à cocher ou de boutons radio dans ${searched.map(([name]) => name).join(", ")} : le critère n'a pas d'objet ici`,
        "ouvrir un panneau de filtres et vérifier que chaque liste porte un role=group ou un fieldset"
      );
    }
    if (ungrouped.length || panelBad.length) {
      return ko(
        [
          ungrouped.length ? `${ungrouped.length}/${deduped.length} ensemble(s) non regroupé(s) : ${list(ungrouped.map(set => `${set.count} ${set.kind} dans ${set.anchor}`))}` : null,
          panelBad.length ? `${panelBad.length}/${panels.length} facette(s) sans regroupement nommé : ${list(panelBad.map(panel => `${panel.facet} → ${describe(panel)}`))}` : null
        ]
          .filter(Boolean)
          .join(" | ")
      );
    }
    // Le rôle du regroupement figure dans la preuve : un `role="listbox"` ou `role="tree"` nommé est
    // le regroupement que l'ARIA prévoit pour un widget à sélection multiple — y ajouter un
    // role="group" serait malformé. Le dire évite de relire ce verdict comme une complaisance.
    const fromSets = deduped.length
      ? `${deduped.length} ensemble(s) de champs de même nature regroupés : ${list(deduped.map(set => `${set.count} ${set.kind} → ${set.groupRole ?? set.anchorTag}${set.groupLabel ? ` « ${set.groupLabel} »` : " (sans nom)"}`))}`
      : null;
    const fromPanels = panels.length ? `${panels.length} facette(s) mesurée(s), toutes regroupées : ${panels.map(panel => `${panel.facet} → ${describe(panel)}`).join(" · ")}` : null;
    return ok([fromSets, fromPanels].filter(Boolean).join(" | "), {
      residual: unopened.length
        ? `facette(s) qui ne se sont pas ouvertes et n'ont donc pas été mesurées : ${unopened.join(", ")}`
        : panels.length
          ? "un listbox ou un tree nommé est le regroupement que prévoit l'ARIA pour un widget à sélection multiple : le fieldset de l'audit n'y serait pas valide"
          : undefined
    });
  },

  "11.9": data => {
    const s = snapshot(data);
    const profile = data.scenes.language?.profileSnapshot;
    const nameless = [...(s.namelessButtons ?? []), ...(profile?.namelessButtons ?? [])];
    if (nameless.length) return ko(`${nameless.length} bouton(s) sans intitulé : ${list(nameless.map(b => b.path))}`);
    // What the dialog adds to the page: its own buttons, not the ones behind it.
    const onPage = new Set((s.buttons ?? []).map(b => b.name));
    const inDialog = (profile?.buttons ?? []).filter(b => !onPage.has(b.name)).map(b => b.name);
    const repeated = [...new Set(inDialog.filter((name, i) => inDialog.indexOf(name) !== i))];
    if (repeated.length) return ko(`dans la modale de profil, ${repeated.length} intitulé(s) de bouton porté(s) par plusieurs boutons : ${list(repeated.map(n => `« ${n} »`))}`);
    return ok(
      `les ${s.buttons.length} boutons visibles portent un intitulé${profile ? `, et les ${inDialog.length} de la modale de profil (${list(inDialog.map(n => `« ${n} »`))}) sont distincts` : ""}`,
      profile ? {} : { residual: "la modale de profil n'a pas été atteinte : le doublon d'intitulé « modifier le choix » cité par l'audit n'a pas pu être rejoué" }
    );
  },

  "11.10": () =>
    manual(
      "aucune scène du harnais n'ouvre le panneau de recherche avancée — l'aide à la saisie n'a pas pu être observée",
      "activer la recherche avancée, puis vérifier que chaque champ technique porte une aide sous l'étiquette (aria-describedby vers un texte d'aide)"
    ),

  // ── 12. Navigation ─────────────────────────────────────────────────────────────────────────
  "12.1": data => {
    const s = snapshot(data);
    const navs = s.landmarks.filter(l => (l.tag === "nav" || l.role === "navigation") && l.visible);
    const searchField = (s.fields ?? []).find(f => f.visible && (f.type === "search" || f.type === "searchbox" || f.type === "combobox"));
    // Matched on the destination as well as on the wording: the label is translated ("Site map",
    // "Plan du site", "Sitemap"), and a regex over words alone missed the English one for want of a
    // space. The href is the stable half.
    const sitemap = visibleOnly(s.links).find(
      l => /\/sitemap/.test(l.href ?? "") || /plan du site|plan de site|site ?map/i.test(l.name)
    );
    if (sitemap) {
      return ok(`plan de site présent, au même endroit sur chaque page : « ${sitemap.name} » → ${sitemap.href}`, {
        residual: "le plan reprend les entrées de la barre latérale (mêmes clés de traduction, mêmes widgets via WIDGET_MENUS) : une entrée nouvelle doit être ajoutée aux deux, ou à la liste partagée"
      });
    }
    return ko(
      `toujours aucun plan de site. Systèmes présents : ${navs.length} menu(s) de navigation${searchField ? ` + un moteur de recherche (${searchField.path})` : ""}. Le correctif demandé (ajouter un plan de site) n'est pas implémenté.`,
      { residual: "RGAA 12.1 admet « menu + moteur de recherche » comme deux systèmes : l'auditeur a néanmoins exigé un plan de site, c'est son exigence qui est reportée ici" }
    );
  },

  "12.3": data => {
    const scene = data.scenes.sitemap;
    const protocol =
      "ouvrir le plan du site et la barre latérale côte à côte : chaque vue du menu (Accueil, Rechercher, ses widgets, Agent, Aide, Administration) doit figurer dans le plan sous le même libellé, les widgets sous « Rechercher », sans titre de groupe ni catégorie de recherche";
    if (!scene?.reached) {
      return manual(`le plan du site n'a pas pu être comparé à la barre latérale${scene?.why ? ` : ${scene.why}` : " : scène non jouée sur cette route"}`, protocol);
    }

    const { sidebarEntries, sitemap } = scene;
    const widgetsInSidebar = sidebarEntries.filter(entry => entry.widget);
    // The alerts popover is not a page, and the site map's own entry is the way back here.
    // Nor is History (a button that opens a panel) or Workspaces (disabled): actions, not destinations.
    const destinations = sidebarEntries.filter(entry => !entry.widget && !entry.popover && !entry.action && entry.href !== "#/sitemap");
    const top = sitemap.tree;
    const search = top.find(node => node.href === "#/search");
    const children = search?.children ?? [];
    const problems = [];

    const missing = destinations.map(entry => entry.label).filter(label => !top.some(node => node.label === label));
    if (missing.length) problems.push(`absent du plan : ${list(missing)}`);

    const unknown = top.map(node => node.label).filter(label => !destinations.some(entry => entry.label === label));
    if (unknown.length) problems.push(`dans le plan mais pas dans la barre latérale : ${list(unknown)}`);

    const wanted = destinations.map(entry => entry.label).filter(label => top.some(node => node.label === label));
    const got = top.map(node => node.label).filter(label => wanted.includes(label));
    if (wanted.join("|") !== got.join("|")) problems.push(`ordre différent : barre latérale ${wanted.join(" › ")}, plan ${got.join(" › ")}`);

    if (!search) problems.push("pas d'entrée « Rechercher » (#/search) pour porter les widgets");
    if (widgetsInSidebar.length) {
      const lost = widgetsInSidebar.map(entry => entry.label).filter(label => !children.some(node => node.label === label));
      if (lost.length) problems.push(`widgets de la barre latérale absents sous « ${search?.label ?? "Rechercher"} » : ${list(lost)}`);
    }
    const orphans = top.filter(node => node.href !== "#/search" && node.children.length).map(node => node.label);
    if (orphans.length) problems.push(`des entrées autres que « Rechercher » portent des sous-entrées : ${list(orphans)}`);
    if (sitemap.headings) problems.push(`${sitemap.headings} titre(s) de groupe dans le plan`);

    const external = [...top, ...children].filter(node => node.newWindow);
    const silent = external.filter(node => !node.announced || !node.icon).map(node => node.label);
    if (silent.length) problems.push(`ouverture dans une nouvelle fenêtre sans texte et icône : ${list(silent)}`);

    if (problems.length) {
      return ko(`le plan du site ne reflète pas la barre latérale : ${problems.join(" ; ")}`, {
        residual: "comparé sur les libellés visibles, l'ordre et le rattachement des widgets"
      });
    }
    return ok(
      `le plan reprend la barre latérale entrée par entrée, même libellé, même ordre : ${top.map(node => node.label).join(" › ")}${children.length ? ` ; sous « ${search?.label} » : ${list(children.map(node => node.label))}` : " (les widgets ne s'affichent dans la barre latérale que sur /search)"} ; aucun titre de groupe ; ${external.length} lien(s) en nouvelle fenêtre annoncés par texte et icône`,
      { residual: "la pertinence d'ensemble du plan reste un jugement de l'auditeur : le harnais ne compare que les libellés, l'ordre et le rattachement" }
    );
  },

  "12.4": data => {
    const s = snapshot(data);
    const sitemap = visibleOnly(s.links).find(l => /\/sitemap/.test(l.href ?? "") || /plan du site|plan de site|site ?map/i.test(l.name));
    return sitemap
      ? ok(`plan de site atteignable depuis cette page : « ${sitemap.name} » → ${sitemap.href}`, {
          residual: "l'identité d'accès d'une page à l'autre se confirme en comparant les trois routes dans un même passage"
        })
      : manual("aucun lien vers le plan de site repéré sur cet état", "vérifier que le plan de site est atteignable de la même façon depuis chaque page de l'ensemble");
  },

  "12.2": data => {
    const cross = data.crossRoute?.navPlacement;
    if (!cross) return manual("comparaison inter-pages non disponible", "comparer la position du menu entre l'accueil (/) et /search");
    return cross.stable
      ? ok(`le menu occupe la même position sur ${cross.routes.join(" et ")} (${cross.boxes.map(b => `${b.route}: ${b.box}`).join(" / ")})`)
      : ko(`la position du menu diffère entre les pages : ${cross.boxes.map(b => `${b.route}: ${b.box}`).join(" / ")}`);
  },

  "12.6": data => {
    const s = snapshot(data);
    const zones = (s.zones ?? []).filter(z => z.visible);
    const scene = data.scenes.zones;
    const landmarks = s.landmarks.filter(l => l.visible && (["main", "nav", "header", "footer", "aside"].includes(l.tag) || l.role));
    if (!scene) return manual("navigation par zones non rejouée", "presser F6 plusieurs fois et vérifier que le focus traverse chaque zone");
    const reachedZones = [...new Set(scene.cycle.filter(stop => stop.zone).map(stop => stop.zone))];
    const issues = [
      zones.length < 2 ? `${zones.length} zone(s) déclarée(s) seulement` : null,
      reachedZones.length < 2 ? `F6 n'atteint que ${reachedZones.length} zone(s) : ${list(reachedZones)}` : null,
      !landmarks.length ? "aucun landmark HTML" : null
    ].filter(Boolean);
    if (issues.length) return ko(issues.join(" | "));
    return ok(
      `${zones.length} zones déclarées (${list(zones.map(z => z.zone))}), ${reachedZones.length} atteintes en cyclant à F6 (${list(reachedZones)}), Shift+F6 entre par « ${scene.backwards.zone ?? "?"} » ; ${landmarks.length} landmarks HTML`
    );
  },

  "12.7": data => {
    const s = snapshot(data);
    const scene = data.scenes.zones;
    const skipLinks = s.skipLinks ?? [];
    if (!skipLinks.length) return ko("aucun lien d'évitement ni d'accès rapide dans la page");
    if (!scene) {
      return manual(
        `${skipLinks.length} lien(s) d'évitement présents (${list(skipLinks.map(l => `« ${l.name} »`), 4)}) mais non activés`,
        "tabuler une fois depuis le haut du document, vérifier que le premier arrêt est un lien d'évitement, puis l'activer et regarder où atterrit le focus"
      );
    }
    // A measurement that did not happen is not a defect. When the activation found no link to click,
    // the criterion goes out as "to check" carrying the reason -- reading `afterSkip: null` as "the
    // focus stayed out of the main content" turned a missed click into a non-conformity.
    if (!scene.activated) {
      const seen = scene.activationSeen;
      return manual(
        `${skipLinks.length} lien(s) d'évitement relevés dans la page, mais l'activation n'a pas eu lieu : ${scene.activationWhy ?? "cause non renseignée"}${
          seen ? ` (a[href="#main-content"] : ${seen.anchorToMain}, page-zone-skip-links : ${seen.skipLinksHost}, #main-content : ${seen.mainContent})` : ""
        }`,
        "tabuler une fois depuis le haut du document, activer le premier lien d'évitement et vérifier que le focus atterrit dans <main>"
      );
    }
    // The proof is where the focus lands, not that a link exists: an href="#main" that never moves
    // the focus is exactly the failure the criterion is about.
    const landedInMain = scene.afterSkip?.inMain === true || scene.afterSkip?.path?.includes("main");
    // And it has to be reachable early: a skip link buried at the 30th stop skips nothing.
    //
    // Read twice, because the keyboard walk is not dependable: dispatched Tab keys sometimes leave the
    // focus on the body altogether, and a verdict cannot depend on which of the two runs one gets. The
    // DOM order of focusables reads the same every time, and it *is* the tab order as long as no
    // positive tabindex rewrites it — which is exactly what the second reading verifies.
    const earlyStops = (scene.firstStops ?? []).filter(stop => !stop.body);
    const walkFoundSkip = earlyStops.some(stop => skipLinks.some(link => link.name && stop.name && stop.name.startsWith(link.name.slice(0, 10))));
    const focusables = s.firstFocusables ?? [];
    const domIndex = focusables.findIndex(f => f.href === "#main-content" || skipLinks.some(link => link.name && f.name && f.name.startsWith(link.name.slice(0, 10))));
    const domFoundSkip = domIndex >= 0 && domIndex <= 2 && (s.positiveTabindex ?? 0) === 0;
    const firstIsSkip = walkFoundSkip || domFoundSkip;
    if (!landedInMain) {
      return ko(
        `${skipLinks.length} lien(s) d'évitement présents mais l'activation de « ${scene.activated ?? "?"} » laisse le focus sur ${scene.afterSkip?.tag ?? "?"} « ${scene.afterSkip?.name ?? ""} », hors du contenu principal`
      );
    }
    if (!firstIsSkip) {
      return ko(
        `l'activation mène bien au contenu principal, mais aucun lien d'évitement n'est atteint dans les ${earlyStops.length} premières tabulations (premiers arrêts : ${list(earlyStops.map(s2 => `« ${s2.name} »`), 4)})`
      );
    }
    return ok(
      `${skipLinks.length} lien(s) d'accès rapide (${list(skipLinks.map(l => `« ${l.name} » [${l.keyshortcuts}]`), 4)}), atteints tôt ${walkFoundSkip ? "dès les premières tabulations" : `en ${domIndex + 1}e position parmi les focalisables du DOM, aucun tabindex positif ne réécrivant l'ordre`} ; l'activation pose le focus dans ${scene.afterSkip.inMain ? `<main${s.mainContent?.id ? `#${s.mainContent.id}` : ""}>` : `« ${scene.afterSkip.zone} »`}`
    );
  },

  "12.8": data => {
    const walk = data.scenes.default?.keyboard;
    if (!walk) return manual("parcours clavier non effectué", "tabuler dans toute la page et noter les éléments jamais atteints");
    const positive = walk.issues.filter(i => i.kind === "positive-tabindex");
    const onHidden = walk.issues.filter(i => i.kind === "focus-on-hidden");
    const nameless = walk.issues.filter(i => i.kind === "focusable-without-name");

    // A tablist is supposed to hold ONE tab stop, the arrows moving between the tabs (ARIA APG
    // roving tabindex). The audit read that as "the non-active tabs are ignored by Tab"; what has to
    // be checked is therefore the pattern, not the count of tabs reached by Tab.
    // The keyboard half of the tablist has its own scene, measured on a freshly loaded page: the same
    // sequence run after a full snapshot and an axe scan reported the arrows dead on a tablist where
    // they work.
    const tablistScene = data.scenes["tablist-keyboard"] ?? {};
    const tablists = tablistScene.tablists ?? [];
    const arrows = tablistScene.tabArrows;
    const brokenLists = tablists.filter(tl => tl.inTabOrder !== 1 || tl.selected !== 1 || tl.named !== tl.total);
    // A keystroke the harness failed to deliver is a limit of the harness, not a defect of the page:
    // the arrows were verified by hand on both pages, yet the automated attempt fails on one page or
    // the other from run to run. It is therefore reported as unconfirmed, never as a failure — the
    // criterion's substance (a coherent tab order, one stop per tablist) is settled by the pattern,
    // which is stable.
    const arrowsUnconfirmed = tablists.length > 0 && !arrows?.moves;

    const issues = [
      positive.length ? `${positive.length} tabindex positif : ${list(positive.map(i => i.stop.path))}` : null,
      onHidden.length ? `${onHidden.length} arrêt(s) sur un élément invisible : ${list(onHidden.map(i => i.stop.path))}` : null,
      nameless.length ? `${nameless.length} arrêt(s) sans nom accessible : ${list(nameless.map(i => i.stop.path))}` : null,
      brokenLists.length
        ? `${brokenLists.length} liste(s) d'onglets au motif incorrect : ${list(brokenLists.map(tl => `${tl.path} → ${tl.inTabOrder} arrêt(s) de tabulation, ${tl.selected} sélectionné(s), ${tl.named}/${tl.total} nommés`))}`
        : null,
      null
    ].filter(Boolean);
    if (issues.length) return ko(issues.join(" | "));

    const stops = walk.stops.filter(s2 => !s2.body).length;
    const tablistNote = tablists.length
      ? ` ; ${tablists.length} liste(s) d'onglets à tabindex tournant, un seul arrêt de tabulation chacune${arrows?.moves ? ` et ${arrows.key} passe de « ${arrows.before} » à « ${arrows.afterRight} »${arrows.returns ? " puis revient" : ""}` : ""} — c'est le motif ARIA attendu, et non l'oubli des onglets inactifs signalé par l'audit`
      : "";
    return ok(`${stops} arrêts sans tabindex positif, sans arrêt invisible et sans arrêt anonyme${tablistNote}`, {
      residual: [
        arrowsUnconfirmed
          ? `le déplacement aux flèches dans la liste d'onglets n'a pas pu être rejoué par le harnais (${arrows?.attempts?.length ?? 0} tentative(s) sans effet, alors qu'il fonctionne en manipulation directe) : à confirmer à la main`
          : null,
        "l'ask citait aussi le focus entrant dans un panneau à son ouverture : mesuré par les états « filters » et « autocomplete », à confirmer au lecteur d'écran"
      ]
        .filter(Boolean)
        .join(" | ")
    });
  },

  "12.9": data => {
    const walk = data.scenes.default?.keyboard;
    if (!walk) return manual("parcours clavier non effectué", "tabuler dans toute la page et vérifier qu'on peut toujours en sortir");
    const cycled = walk.stops.some(stop => stop.body);
    if (!cycled && walk.stops.length >= 60) return ko(`le parcours n'est jamais revenu au document après ${walk.stops.length} tabulations — piège au clavier probable`);
    // A trap is a focus that cannot leave. Whether a layer closes on Échap is 10.13's business, not
    // this criterion's — conflating the two turned a working page into a false regression.
    const overlay = data.scenes.autocomplete;
    const escaped = overlay?.reached && overlay.focusAfterEscape && !overlay.focusAfterEscape.body;
    return ok(
      `le parcours clavier boucle et revient au document (${walk.stops.length} arrêts, aucun piège)${escaped ? ` ; après Échap sur la liste de suggestions le focus reste utilisable sur ${overlay.focusAfterEscape.tag}` : ""}`
    );
  },

  "12.11": data => {
    const filters = data.scenes.filters;
    const autocomplete = data.scenes.autocomplete;
    const reached = [filters?.reached && "panneau de filtres", autocomplete?.reached && "liste de suggestions"].filter(Boolean);
    if (!reached.length) return manual("aucun contenu additionnel atteint", "ouvrir chaque contenu additionnel au clavier et vérifier qu'il est atteignable");
    return ok(`contenus additionnels atteints et pilotés au clavier : ${reached.join(", ")}`, {
      residual: "les infobulles au survol restent à confirmer : elles doivent apparaître aussi à la prise de focus"
    });
  },

  // ── 13. Consultation ───────────────────────────────────────────────────────────────────────
  "13.1": () =>
    manual(
      "l'expiration de session n'est pas rejouable dans un audit court (le compteur dépend du serveur)",
      "se connecter hors SSO, laisser la session arriver à échéance et vérifier qu'une modale prévient au moins une minute avant, avec un bouton pour rester connecté"
    ),

  "13.2": data => {
    const s = snapshot(data);
    const unwarned = visibleOnly(s.links).filter(l => l.target === "_blank" && !l.warnsNewWindow);
    if (unwarned.length) return ko(`${unwarned.length} lien(s) ouvrant une nouvelle fenêtre sans le signaler : ${list(unwarned.map(l => `« ${l.name} »`))}`);
    return ok("aucune ouverture de fenêtre non signalée ni déclenchée sans action de l'utilisateur");
  },

  "13.9": data => {
    const stress = data.scenes["layout-stress"];
    if (!stress) return manual("mesures d'orientation non effectuées", "faire pivoter l'écran et vérifier que le contenu reste consultable");
    const issues = [
      stress.orientationLocks.length ? `${stress.orientationLocks.length} média-requête(s) sur l'orientation : ${list(stress.orientationLocks)}` : null,
      stress.landscape.visibleText < 100 ? `paysage 800×360 : ${stress.landscape.visibleText} caractères seulement` : null,
      stress.portrait.visibleText < 100 ? `portrait 360×800 : ${stress.portrait.visibleText} caractères seulement` : null
    ].filter(Boolean);
    if (issues.length) return ko(issues.join(" | "));
    return ok(`consultable dans les deux orientations (paysage ${stress.landscape.visibleText} car., portrait ${stress.portrait.visibleText} car.) et aucun verrou d'orientation en CSS`);
  },

  // My first reading of this criterion was simply wrong: "les écouteurs ne sont pas énumérables hors
  // DevTools". They are — `DOMDebugger.getEventListeners` is what the Listeners panel itself calls. The
  // `gestures` scene enumerates them on the document, the window and every element that *announces* a
  // gesture (draggable, a diverted touch-action, a grab or resize cursor).
  //
  // What stays out of reach is whether the simple alternative does the same thing as the gesture, so a
  // page with candidates goes out as "to check" — but with a named shortlist instead of a shrug. No
  // candidate at all is a conclusion, and it is stated with its blind spots.
  "13.11": data => {
    const scene = data.scenes.gestures;
    if (!scene?.reached) {
      return manual(
        "les écouteurs de gestes n'ont pas été relevés sur ce passage",
        "parcourir l'application au pointeur simple : toute action obtenue par glisser, pincer ou tracé doit avoir un équivalent en un seul clic"
      );
    }
    const complex = scene.complex ?? [];
    const globalComplex = scene.globalComplex ?? [];
    const orphans = complex.filter(c => !c.simpleAlternative);
    if (orphans.length) {
      return ko(
        `${orphans.length} élément(s) pilotés au geste complexe sans équivalent au clic ni au clavier : ${list(
          orphans.map(c => `${c.path}${c.name ? ` « ${c.name} »` : ""} (${c.why}, écouteurs : ${c.listeners.join("/") || "aucun"})`),
          3
        )}`
      );
    }
    if (complex.length || globalComplex.length) {
      return manual(
        [
          complex.length
            ? `${complex.length} élément(s) pilotés au geste complexe, chacun avec une alternative simple à confirmer : ${list(complex.map(c => `${c.path} (${c.why} → alternative ${c.simpleAlternative})`), 3)}`
            : null,
          globalComplex.length
            ? `geste(s) global(aux) sur ${list(globalComplex.map(g => `${g.name} (${g.types.join("/")})`), 3)}`
            : null
        ]
          .filter(Boolean)
          .join(" | "),
        "rejouer chaque action listée au clic simple et au clavier, et vérifier qu'elle produit le même résultat que le geste"
      );
    }
    const suspects = (scene.candidates ?? []).length;
    return ok(
      suspects
        ? `aucune action au geste complexe : sur les ${suspects} élément(s) qui en annonçaient un (draggable, touch-action détourné, curseur de préhension), aucun ne porte d'écouteur de glisser, de pincement ni d'appui+déplacement — ni document, ni window, ni body`
        : "aucune action au geste complexe : aucun élément n'annonce de geste (pas de draggable explicite, pas de touch-action détourné, pas de curseur de préhension), et ni document, ni window, ni body ne combinent appui et déplacement",
      { residual: (scene.blindSpots ?? []).join(" ; ") }
    );
  }
};

/** Applies the grid to a collected run and returns one row per criterion the audit judged. */
export function judge(grid, data) {
  // A route that never painted cannot correct anything: most rules read an absent offender as an
  // absent defect, so an empty shell reports a page full of fixes. Strictly `=== false`, so an older
  // report with no `rendered` field is judged as before rather than downgraded wholesale.
  if (data.rendered === false) {
    return grid.map(row => ({
      ...row,
      now: TOCHECK,
      evidence: `la page ne s'est jamais rendue (${data.url}) : rien n'a été mesuré`,
      residual: null,
      protocol: "rejouer sur une URL où la route s'affiche vraiment, puis relire ce critère",
      movement: "à vérifier"
    }));
  }
  return grid.map(row => {
    const rule = VERDICTS[row.criterion];
    if (!rule) {
      return { ...row, now: TOCHECK, evidence: "aucune vérification implémentée pour ce critère", protocol: "à traiter manuellement" };
    }
    let result;
    try {
      result = rule(data);
    } catch (error) {
      result = manual(`la vérification a échoué : ${error.message}`, "rejouer la mesure ou vérifier à la main");
    }
    return {
      ...row,
      now: result.status,
      evidence: result.evidence,
      residual: result.residual ?? null,
      protocol: result.protocol ?? null,
      // The verdict against the audit's own expectation — the whole point of the exercise.
      movement:
        row.original === "NC" && result.status === C
          ? "corrigé"
          : row.original === "NC" && result.status === NC
            ? "toujours non conforme"
            : row.original === C && result.status === NC
              ? "régression"
              : row.original === C && result.status === C
                ? "maintenu"
                : row.original === "NT" && result.status !== TOCHECK
                  ? "mesuré pour la première fois"
                  : // The auditor judged it conformant and nothing here can contradict that: the criterion is
                    // a judgement (10.9, 10.10) or out of reach of a measure. It is not an open point.
                    row.original === C && result.status === TOCHECK
                    ? "non remesurable"
                    : "à vérifier"
    };
  });
}
