#!/usr/bin/env node
/**
 * Pilote générique d'un vrai Edge via le Chrome DevTools Protocol, pour vérifier le comportement
 * réel de Mint : charger une URL, attendre l'authentification manuelle, évaluer du JS, lire le
 * DOM / l'arbre d'accessibilité, capturer des réponses réseau, naviguer, prendre une capture.
 *
 * Aucune dépendance : Node >= 22 (WebSocket global). Le client CDP, la gestion du certificat
 * auto-signé et l'attente de sélecteur sont importés de ../../a11y-audit/scripts/cdp-a11y.mjs
 * (sans effet de bord à l'import). stdout ne contient que le JSON final ; les logs vont sur stderr.
 *
 * Voir ../SKILL.md pour les options et les pièges.
 */

import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { CDP, ignoreCertificateErrors, waitForSelector } from "../../a11y-audit/scripts/cdp-a11y.mjs";

// Garde stdout propre : tout ce que les helpers importés loguent part sur stderr.
console.log = (...parts) => console.error(...parts);
const log = (...parts) => console.error(...parts);
const sleep = ms => new Promise(done => setTimeout(done, ms));

const DEFAULT_URL = "https://localhost:4200/#/";
const DEFAULT_READY = "app-sidebar a, app-sidebar button";
const EDGE_CANDIDATES = [
  process.env.EDGE_PATH,
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe"
].filter(Boolean);

const HELP = `edge-cdp — pilote Edge via CDP (JSON sur stdout)

  node edge-cdp.mjs [--url <url>] [--port 9223] [options] [étapes...]

Options
  --url <url>            page à charger (défaut ${DEFAULT_URL} ; avec --no-launch et sans --url, pas de navigation)
  --port <n>             port CDP (défaut 9223)
  --no-launch            réutiliser un Edge déjà à l'écoute (échoue sinon)
  --profile <dir>        profil Edge (défaut : dossier temporaire jetable) — jamais le profil par défaut
  --no-reload            ne recharge pas la page déjà ouverte sur l'URL (par défaut un rechargement rejoue les appels réseau)
  --auth-timeout <ms>    attente de l'authentification manuelle (défaut 300000)
  --ready <css>          condition « app prête » (défaut « ${DEFAULT_READY} »)
  --settle <ms>          pause après le chargement (défaut 1500)
  --capture <regex>      capture les réponses réseau dont l'URL matche (répétable), corps JSON décodé
  --capture-timeout <ms> attente max d'une réponse par motif (défaut 15000)
  --custom-json <nom>    extrait un custom JSON (general, agents...) d'une réponse capturée (répétable)
  --max-chars <n>        troncature des corps texte / HTML (défaut 20000 ; 0 = illimité)
  --edge-path <chemin>   msedge.exe (défaut : auto, ou variable EDGE_PATH)

Étapes (exécutées dans l'ordre où elles sont écrites)
  --eval "<js>"          évalue une expression (promesses attendues, résultat par valeur)
  --eval-file <fichier>  idem, depuis un fichier (recommandé : pas de pièges d'échappement)
  --wait-for "<css>"     attend un sélecteur (timeout 30 s)
  --goto <url|#route>    navigue (une route hash se résout sur l'URL courante, sans rechargement)
  --dom <css>            outerHTML du premier élément qui matche
  --ax-tree [css]        arbre d'accessibilité (de la page, ou du sous-arbre de l'élément)
  --sidebar              entrées de la sidebar : href, libellé, aria-current
  --screenshot <chemin>  capture PNG (ou .jpg) ; --full-page pour la page entière
`;

// ---------------------------------------------------------------------------- args

const VALUE_OPTS = new Set(["url", "port", "profile", "auth-timeout", "ready", "settle", "capture", "capture-timeout", "custom-json", "max-chars", "edge-path"]);
const STEP_VALUE = new Set(["eval", "eval-file", "wait-for", "goto", "dom", "screenshot"]);

function fail(message) {
  console.error(`\n✖ ${message}\n`);
  process.exit(1);
}

function parseArgs(argv) {
  const args = { port: "9223", launch: true, reload: true, authTimeout: 300000, settle: 1500, captureTimeout: 15000, maxChars: 20000, captures: [], customJsons: [], steps: [], fullPage: false };
  for (let i = 0; i < argv.length; i++) {
    const raw = argv[i];
    if (!raw.startsWith("--")) fail(`argument inattendu : ${raw}`);
    const name = raw.slice(2);
    const takeValue = () => {
      if (i + 1 >= argv.length) fail(`--${name} attend une valeur`);
      return argv[++i];
    };
    if (name === "no-launch") args.launch = false;
    else if (name === "no-reload") args.reload = false;
    else if (name === "full-page") args.fullPage = true;
    else if (name === "help") args.help = true;
    else if (name === "sidebar") args.steps.push({ type: "sidebar" });
    else if (name === "ax-tree") args.steps.push({ type: "ax-tree", selector: argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[++i] : null });
    else if (STEP_VALUE.has(name)) args.steps.push({ type: name, value: takeValue() });
    else if (VALUE_OPTS.has(name)) {
      const value = takeValue();
      if (name === "capture") args.captures.push(value);
      else if (name === "custom-json") args.customJsons.push(value);
      else args[name.replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = value;
    } else fail(`option inconnue : --${name}\n${HELP}`);
  }
  for (const key of ["port", "authTimeout", "settle", "captureTimeout", "maxChars"]) args[key] = Number(args[key]);
  return args;
}

// ---------------------------------------------------------------------------- navigateur

const isUp = port =>
  fetch(`http://127.0.0.1:${port}/json/version`)
    .then(() => true)
    .catch(() => false);

/**
 * Id du premier onglet qui a une VRAIE fenêtre Edge (celle où l'utilisateur s'authentifie). Edge expose aussi des
 * cibles « page » sans fenêtre : s'y attacher fait afficher l'application dans une petite fenêtre à part, tandis que
 * la vraie fenêtre reste ailleurs.
 */
async function windowedPageId(port) {
  const version = await fetch(`http://127.0.0.1:${port}/json/version`).then(r => r.json());
  const pages = (await fetch(`http://127.0.0.1:${port}/json/list`).then(r => r.json())).filter(t => t.type === "page" && !t.url.startsWith("devtools://"));
  const socket = new WebSocket(version.webSocketDebuggerUrl);
  await new Promise((done, reject) => {
    socket.addEventListener("open", done);
    socket.addEventListener("error", () => reject(new Error("connexion navigateur impossible")));
  });
  let nextId = 1;
  const waiting = new Map();
  socket.addEventListener("message", ev => {
    const m = JSON.parse(ev.data);
    waiting.get(m.id)?.(m);
    waiting.delete(m.id);
  });
  try {
    for (const page of pages) {
      const reply = await new Promise(done => {
        const id = nextId++;
        waiting.set(id, done);
        socket.send(JSON.stringify({ id, method: "Browser.getWindowForTarget", params: { targetId: page.id } }));
      });
      if (reply.result?.windowId != null) return page.id;
    }
    return undefined;
  } finally {
    socket.close();
  }
}

async function ensureBrowser(args) {
  if (await isUp(args.port)) {
    log(`· Edge déjà à l'écoute sur le port ${args.port} — réutilisé`);
    return false;
  }
  if (!args.launch) fail(`aucun navigateur sur le port ${args.port} (--no-launch est actif)`);
  const edge = args.edgePath ?? EDGE_CANDIDATES.find(existsSync);
  if (!edge) fail("msedge.exe introuvable — passez --edge-path ou lancez Edge à la main avec --remote-debugging-port");
  // Profil distinct obligatoire : un Edge déjà ouvert sur le profil par défaut absorbe le second
  // lancement et ignore silencieusement --remote-debugging-port.
  const profile = args.profile ? resolve(args.profile) : mkdtempSync(join(tmpdir(), "edge-cdp-"));
  log(`· démarrage d'Edge (profil ${profile}, port ${args.port}) — une fenêtre va s'ouvrir`);
  spawn(
    edge,
    [`--remote-debugging-port=${args.port}`, `--user-data-dir=${profile}`, "--ignore-certificate-errors", "--no-first-run", "--no-default-browser-check", "--window-position=40,20", "--window-size=1500,950", "--new-window", args.url ?? DEFAULT_URL],
    { detached: true, stdio: "ignore" }
  ).unref();
  for (let i = 0; i < 60; i++) {
    await sleep(500);
    if (await isUp(args.port)) return true;
  }
  fail("Edge n'a pas ouvert le port CDP dans les 30 s");
}

// ---------------------------------------------------------------------------- capture réseau

function decodeBody(body, maxChars) {
  if (body == null) return { body: null };
  try {
    const json = JSON.parse(body);
    if (!maxChars || body.length <= maxChars) return { json };
    return { jsonTruncated: true, body: body.slice(0, maxChars), size: body.length };
  } catch {
    return maxChars && body.length > maxChars ? { body: body.slice(0, maxChars), truncated: true, size: body.length } : { body };
  }
}

/** Seconde connexion WebSocket au même onglet : le client CDP partagé n'expose pas les événements. */
async function startCapture(port, hostHint, patterns, maxChars, targetId) {
  const list = await fetch(`http://127.0.0.1:${port}/json/list`).then(r => r.json());
  const pages = list.filter(t => t.type === "page" && !t.url.startsWith("devtools://"));
  const target = pages.find(t => t.id === targetId) ?? pages.find(t => t.url.includes(hostHint)) ?? pages[0];
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((done, reject) => {
    socket.addEventListener("open", done);
    socket.addEventListener("error", () => reject(new Error("capture : connexion impossible")));
  });
  const regexes = patterns.map(p => new RegExp(p));
  let nextId = 1;
  const waiting = new Map();
  const send = (method, params = {}) =>
    new Promise(done => {
      const id = nextId++;
      waiting.set(id, done);
      socket.send(JSON.stringify({ id, method, params }));
    });
  const requests = new Map();
  const captured = [];
  socket.addEventListener("message", async event => {
    const message = JSON.parse(event.data);
    if (message.id && waiting.has(message.id)) {
      waiting.get(message.id)(message);
      waiting.delete(message.id);
      return;
    }
    const { method, params } = message;
    if (method === "Network.responseReceived") {
      const { url, status, mimeType } = params.response;
      const hit = regexes.findIndex(r => r.test(url));
      if (hit >= 0) requests.set(params.requestId, { pattern: patterns[hit], url, status, mimeType });
    } else if (method === "Network.loadingFinished" && requests.has(params.requestId)) {
      const entry = requests.get(params.requestId);
      const reply = await send("Network.getResponseBody", { requestId: params.requestId });
      let body = reply.result?.body ?? null;
      if (body && reply.result?.base64Encoded) body = Buffer.from(body, "base64").toString("utf8");
      captured.push({ ...entry, ...decodeBody(body, maxChars) });
    }
  });
  await send("Network.enable");
  return {
    captured,
    async settled(timeoutMs) {
      const deadline = Date.now() + timeoutMs;
      while (Date.now() < deadline && !patterns.every(p => captured.some(c => c.pattern === p))) await sleep(250);
    },
    close: () => socket.close()
  };
}

/** Les custom JSON de l'application sont dans `customJSONs` ; `data` est une chaîne JSON. */
function extractCustomJson(captured, name) {
  for (const entry of captured) {
    const list = entry.json?.customJSONs ?? entry.json?.app?.customJSONs;
    const found = list?.find(c => c.name === name);
    if (!found) continue;
    let data = found.data;
    if (typeof data === "string") {
      try {
        data = JSON.parse(data);
      } catch {
        /* texte brut conservé */
      }
    }
    return { name, from: entry.url, data };
  }
  return { name, error: `custom JSON « ${name} » absent des réponses capturées (ajouter --capture "/api/v1/app")` };
}

// ---------------------------------------------------------------------------- étapes

async function waitForApp(cdp, args, ready) {
  const startedAt = Date.now();
  let announced = false;
  while (Date.now() - startedAt < args.authTimeout) {
    const ok = await cdp.evaluate(`!!document.querySelector(${JSON.stringify(ready)})`).catch(() => false);
    if (ok) return true;
    if (!announced && Date.now() - startedAt > 4000) {
      const href = await cdp.evaluate("location.href").catch(() => "?");
      log(`\n  ⏳ Authentification requise — connectez-vous dans la fenêtre Edge (attente max ${Math.round(args.authTimeout / 1000)} s).\n     Page courante : ${href}\n`);
      announced = true;
    }
    await sleep(1000);
  }
  return false;
}

async function navigate(cdp, url, reload) {
  const here = await cdp.evaluate("location.href").catch(() => "");
  await cdp.send("Page.navigate", { url });
  await sleep(300);
  // Même document (seul le hash change) : sans rechargement, aucun appel réseau n'est rejoué.
  const strip = u => u.split("#")[0];
  if (reload && new URL(url).hash && strip(here) === strip(url)) await cdp.send("Page.reload", { ignoreCache: true });
}

function axLines(nodes, rootBackendId) {
  const byId = new Map(nodes.map(n => [n.nodeId, n]));
  const roots = rootBackendId == null ? [nodes[0]] : nodes.filter(n => n.backendDOMNodeId === rootBackendId);
  const lines = [];
  const interesting = ["focused", "disabled", "checked", "expanded", "selected", "pressed", "level", "invalid", "required", "current"];
  const walk = (node, depth) => {
    if (!node) return;
    const visible = !node.ignored;
    if (visible) {
      const props = (node.properties ?? []).filter(p => interesting.includes(p.name) && p.value?.value !== false).map(p => (p.value.value === true ? p.name : `${p.name}=${p.value.value}`));
      const name = node.name?.value ? ` "${node.name.value}"` : "";
      const value = node.value?.value ? ` value="${node.value.value}"` : "";
      lines.push(`${"  ".repeat(depth)}${node.role?.value ?? "?"}${name}${value}${props.length ? ` [${props.join(", ")}]` : ""}`);
    }
    for (const id of node.childIds ?? []) walk(byId.get(id), depth + (visible ? 1 : 0));
  };
  roots.forEach(r => walk(r, 0));
  return lines;
}

const SIDEBAR_JS = `[...document.querySelectorAll('app-sidebar a, app-sidebar button')].map(e => ({
  tag: e.tagName.toLowerCase(),
  href: e.getAttribute('href') || e.getAttribute('routerlink') || null,
  label: (e.getAttribute('aria-label') || e.textContent).trim().replace(/\\s+/g, ' '),
  current: e.getAttribute('aria-current')
})).filter(e => e.label || e.href)`;

async function runStep(cdp, step, args) {
  switch (step.type) {
    case "eval":
    case "eval-file": {
      const expression = step.type === "eval" ? step.value : readFileSync(resolve(step.value), "utf8");
      const source = step.type === "eval" ? step.value : resolve(step.value);
      try {
        return { step: step.type, source, result: (await cdp.evaluate(expression)) ?? null };
      } catch (error) {
        return { step: step.type, source, error: error.message };
      }
    }
    case "wait-for":
      return { step: "wait-for", selector: step.value, found: await waitForSelector(cdp, step.value, 30_000) };
    case "goto": {
      const href = await cdp.evaluate("location.href").catch(() => DEFAULT_URL);
      const url = new URL(step.value, href).href;
      await navigate(cdp, url, false);
      await waitForApp(cdp, { ...args, authTimeout: Math.min(args.authTimeout, 60_000) }, args.ready);
      await sleep(args.settle);
      return { step: "goto", url, href: await cdp.evaluate("location.href") };
    }
    case "dom": {
      const html = await cdp.evaluate(`document.querySelector(${JSON.stringify(step.value)})?.outerHTML ?? null`);
      const cut = html && args.maxChars && html.length > args.maxChars;
      return { step: "dom", selector: step.value, found: html != null, html: cut ? html.slice(0, args.maxChars) : html, ...(cut ? { truncated: true, size: html.length } : {}) };
    }
    case "ax-tree": {
      await cdp.send("Accessibility.enable");
      let backendId = null;
      if (step.selector) {
        const { root } = await cdp.send("DOM.getDocument", { depth: 0 });
        const { nodeId } = await cdp.send("DOM.querySelector", { nodeId: root.nodeId, selector: step.selector });
        if (!nodeId) return { step: "ax-tree", selector: step.selector, found: false };
        backendId = (await cdp.send("DOM.describeNode", { nodeId })).node.backendNodeId;
      }
      const { nodes } = await cdp.send("Accessibility.getFullAXTree");
      return { step: "ax-tree", selector: step.selector, tree: axLines(nodes, backendId) };
    }
    case "sidebar":
      return { step: "sidebar", entries: await cdp.evaluate(SIDEBAR_JS) };
    case "screenshot": {
      const lower = step.value.toLowerCase();
      const format = lower.endsWith(".jpg") || lower.endsWith(".jpeg") ? "jpeg" : "png";
      const { data } = await cdp.send("Page.captureScreenshot", { format, captureBeyondViewport: args.fullPage });
      const path = resolve(step.value);
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, Buffer.from(data, "base64"));
      return { step: "screenshot", path };
    }
  }
}

// ---------------------------------------------------------------------------- main

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) return void process.stdout.write(HELP);
  args.ready ??= DEFAULT_READY;

  await ensureBrowser(args);
  const url = args.url ?? (args.launch ? DEFAULT_URL : null);
  const hostHint = new URL(url ?? DEFAULT_URL).host;
  const targetId = await windowedPageId(args.port).catch(() => undefined);
  const cdp = await CDP.attach(args.port, hostHint, targetId);
  for (const domain of ["Page", "DOM", "Runtime"]) await cdp.send(`${domain}.enable`);
  await ignoreCertificateErrors(cdp);
  // Sans émulation de focus, une fenêtre Edge en arrière-plan ne reçoit ni focus ni clavier.
  await cdp.send("Emulation.setFocusEmulationEnabled", { enabled: true }).catch(() => {});
  await cdp.send("Page.bringToFront").catch(() => {});

  const capture = await startCapture(args.port, hostHint, args.captures, args.maxChars, targetId);
  const output = { ok: true, url: null, page: null, steps: [], captures: capture.captured, customJsons: [] };

  if (url) await navigate(cdp, url, args.reload);
  const ready = await waitForApp(cdp, args, args.ready);
  if (!ready) {
    output.ok = false;
    output.error = `page non prête après ${Math.round(args.authTimeout / 1000)} s (sélecteur « ${args.ready} » absent) — authentification non faite, ou le 4200 n'est pas Mint`;
  } else {
    await sleep(args.settle);
    for (const step of args.steps) output.steps.push(await runStep(cdp, step, args));
    if (args.captures.length) await capture.settled(args.captureTimeout);
  }
  output.page = await cdp
    .evaluate(`({ href: location.href, title: document.title, isMint: !!document.querySelector('app-sidebar'), ngVersion: document.querySelector('[ng-version]')?.getAttribute('ng-version') ?? null })`)
    .catch(() => null);
  output.url = output.page?.href ?? null;
  for (const name of args.customJsons) output.customJsons.push(extractCustomJson(capture.captured, name));
  for (const pattern of args.captures) {
    if (!capture.captured.some(c => c.pattern === pattern)) output.captures.push({ pattern, error: "aucune réponse capturée (le rechargement a-t-il eu lieu ? essayer sans --no-reload)" });
  }

  process.stdout.write(`${JSON.stringify(output, null, 2)}\n`);
  capture.close();
  cdp.close();
  process.exit(output.ok ? 0 : 1);
}

main().catch(error => fail(error.stack ?? error.message));
