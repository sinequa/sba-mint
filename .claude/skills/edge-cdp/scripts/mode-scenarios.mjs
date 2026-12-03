#!/usr/bin/env node
/**
 * Rejoue, dans un vrai Edge, les combinaisons de feature flags (`general.features`), de licence (`agentStore`) et de
 * config agent (custom json « agents ») qui pilotent les modes « agent » / « search » de Mint (ES-33873).
 *
 * Les réponses `/api/v1/app` et `/api/v2/version` sont réécrites LOCALEMENT (domaine CDP Fetch) : rien n'est modifié
 * côté admin ni backend. Pour chaque scénario : entrées de la sidebar, accès direct aux routes (/search, /collections,
 * /chat, /workspaces, /agents) et page d'accueil sont comparés à l'attendu. Sortie : ✔ / ✘ par scénario, code 1 si échec.
 *
 * Usage (depuis la racine du dépôt) :
 *   node .claude/skills/edge-cdp/scripts/mode-scenarios.mjs [--port 9225] [filtre…]
 * Les arguments restants filtrent les scénarios par sous-chaîne de leur nom (aucun = tous).
 * Edge déjà à l'écoute sur le port : réutilisé ; sinon il est lancé (profil jetable) et l'on s'authentifie à la main.
 * Les libellés de la sidebar sont attendus en anglais.
 */
import { spawn } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const argv = process.argv.slice(2);
const portAt = argv.indexOf("--port");
const PORT = portAt >= 0 ? Number(argv.splice(portAt, 2)[1]) : 9225;
const URL_ = "https://localhost:4200/#/";
const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const sleep = ms => new Promise(r => setTimeout(r, ms));

const alreadyUp = await fetch(`http://127.0.0.1:${PORT}/json/version`).then(() => true, () => false);
if (!alreadyUp) spawn(
  EDGE,
  [`--remote-debugging-port=${PORT}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), "edge-cdp-"))}`, "--ignore-certificate-errors", "--no-first-run", "--no-default-browser-check", "--window-position=40,20", "--window-size=1500,950", "--new-window", URL_],
  { detached: true, stdio: "ignore" }
).unref();

// ---- client CDP
const version = await (async () => { for (let i = 0; i < 60; i++) { try { return await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json(); } catch { await sleep(500); } } throw new Error("Edge CDP introuvable"); })();

const connect = async url => {
  const ws = new WebSocket(url);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = () => rej(new Error("ws")); });
  let id = 0; const pend = new Map(); const handlers = [];
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } else if (m.method) handlers.forEach(h => h(m)); };
  const send = (method, params = {}) => new Promise((resolve, reject) => { const i = ++id; const t = setTimeout(() => { pend.delete(i); reject(new Error("timeout " + method)); }, 15000); pend.set(i, m => { clearTimeout(t); m.error ? reject(new Error(method + ": " + m.error.message)) : resolve(m.result); }); ws.send(JSON.stringify({ id: i, method, params })); });
  return { ws, send, on: h => handlers.push(h) };
};

const browser = await connect(version.webSocketDebuggerUrl);
let pageTarget;
for (let i = 0; i < 60 && !pageTarget; i++) {
  await sleep(500);
  const pages = (await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()).filter(t => t.type === "page" && !t.url.startsWith("devtools://"));
  for (const t of pages) { try { const w = await browser.send("Browser.getWindowForTarget", { targetId: t.id }); if (w.windowId != null) { pageTarget = t; break; } } catch {} }
}
if (!pageTarget) throw new Error("aucune page avec fenêtre");
const page = await connect(pageTarget.webSocketDebuggerUrl);
const ev = async expr => (await page.send("Runtime.evaluate", { expression: expr, returnByValue: true })).result?.value;
await page.send("Page.enable");

console.log("⏳ Connecte-toi dans la fenêtre Edge (attente max 10 min)…");
const t0 = Date.now();
while (Date.now() - t0 < 600000) { if (await ev(`!!document.querySelector('app-sidebar a')`).catch(() => false)) break; await sleep(1000); }
if (!(await ev(`!!document.querySelector('app-sidebar a')`))) { console.log("❌ sidebar jamais apparue"); process.exit(2); }
console.log("✔ connecté, début des scénarios\n");

// ---- interception
let scenario = null;
const FLAGS = ["allowSearch", "allowAgent", "allowWorkspaces", "allowAgentBuilder", "agentHome"];
const transform = (url, text) => {
  let j; try { j = JSON.parse(text); } catch { return text; }
  if (/\/api\/v2\/version/.test(url)) {
    j.features ??= {}; j.features.isAvailable ??= {};
    j.features.isAvailable.agentStore = scenario.licensed;
    return JSON.stringify(j);
  }
  if (Array.isArray(j.customJSONs)) {
    const full = !/preLogin=true/.test(url);
    for (const c of j.customJSONs) {
      const key = "data" in c ? "data" : "Data";
      if (c.name === "general") {
        const isStr = typeof c[key] === "string";
        const d = isStr ? JSON.parse(c[key]) : c[key];
        d.features ??= {};
        for (const f of FLAGS) delete d.features[f];
        Object.assign(d.features, scenario.flags);
        c[key] = isStr ? JSON.stringify(d) : d;
      }
      if (c.name === "agents" && full) {
        const isStr = typeof c[key] === "string";
        const d = isStr ? JSON.parse(c[key]) : c[key];
        if (scenario.agent) d.chatSearchInstance = { ...(d.chatSearchInstance ?? {}), defaultAgent: d.chatSearchInstance?.defaultAgent || "test-agent" };
        else delete d.chatSearchInstance;
        c[key] = isStr ? JSON.stringify(d) : d;
      }
    }
    if (full) {
      // JSON « agent_builder » (ES-33910) : valide par défaut ; `builderJson` = null (absent) ou un defaultAgent précis.
      const sample = j.customJSONs[0]; const bKey = sample && "Data" in sample && !("data" in sample) ? "Data" : "data";
      const bStr = typeof sample?.[bKey] === "string";
      j.customJSONs = j.customJSONs.filter(c => c.name !== "agent_builder");
      if (scenario.builderJson !== null) {
        const b = { agentBuilderTesterInstance: { defaultAgent: scenario.builderJson ?? "test-agent" } };
        j.customJSONs.push({ name: "agent_builder", [bKey]: bStr ? JSON.stringify(b) : b });
      }
    }
    if (full && scenario.agent && !j.customJSONs.some(c => c.name === "agents")) j.customJSONs.push({ name: "agents", data: { chatSearchInstance: { defaultAgent: "test-agent" } } });
    return JSON.stringify(j);
  }
  return text;
};
page.on(async m => {
  if (m.method !== "Fetch.requestPaused") return;
  const { requestId, request, responseStatusCode, responseHeaders } = m.params;
  try {
    if (!scenario || responseStatusCode !== 200) return void (await page.send("Fetch.continueRequest", { requestId }));
    const b = await page.send("Fetch.getResponseBody", { requestId });
    const text = b.base64Encoded ? Buffer.from(b.body, "base64").toString("utf8") : b.body;
    const out = transform(request.url, text);
    const headers = (responseHeaders ?? []).filter(h => !/^(content-encoding|content-length)$/i.test(h.name));
    await page.send("Fetch.fulfillRequest", { requestId, responseCode: 200, responseHeaders: headers, body: Buffer.from(out, "utf8").toString("base64") });
  } catch (e) { try { await page.send("Fetch.continueRequest", { requestId }); } catch {} }
});
await page.send("Fetch.enable", { patterns: [{ urlPattern: "*/api/v1/app*", requestStage: "Response" }, { urlPattern: "*/api/v2/version*", requestStage: "Response" }] });

// ---- scénarios : [nom, {licensed, agent, flags}, attendu {search, chat, workspaces, builder}]
// `homeOnChat` : "/" doit mener au chat alors que la recherche est aussi affichée (agentHome).
// `builderJson` : undefined = JSON « agent_builder » valide, null = absent, chaîne = defaultAgent du testeur.
const S = (name, licensed, agent, flags, expect, homeOnChat = false, builderJson = undefined) => ({ name, scenario: { licensed, agent, flags, builderJson }, expect, homeOnChat });
const SC = [
  S("auto: agent configuré + licence", true, true, {}, { search: 0, chat: 1, workspaces: 1, builder: 0 }),
  S("auto: licence sans config agent", true, false, {}, { search: 1, chat: 0, workspaces: 0, builder: 0 }),
  S("auto: config agent sans licence", false, true, {}, { search: 1, chat: 0, workspaces: 0, builder: 0 }),
  S("auto: ni config ni licence", false, false, {}, { search: 1, chat: 0, workspaces: 0, builder: 0 }),
  S("allowAgent+allowWorkspaces (mode search auto)", false, false, { allowAgent: true, allowWorkspaces: true }, { search: 0, chat: 1, workspaces: 1, builder: 0 }),
  S("allowSearch+allowAgent+allowWorkspaces", false, false, { allowSearch: true, allowAgent: true, allowWorkspaces: true }, { search: 1, chat: 1, workspaces: 1, builder: 0 }),
  S("allowAgent+allowSearch", false, false, { allowAgent: true, allowSearch: true }, { search: 1, chat: 1, workspaces: 0, builder: 0 }),
  S("allowAgent seul (mode search auto)", false, false, { allowAgent: true }, { search: 0, chat: 1, workspaces: 0, builder: 0 }),
  S("allowWorkspaces seul (mode search auto)", false, false, { allowWorkspaces: true }, { search: 1, chat: 0, workspaces: 1, builder: 0 }),
  S("agent auto + allowAgent:false", true, true, { allowAgent: false }, { search: 1, chat: 0, workspaces: 1, builder: 0 }),
  S("agent auto + allowWorkspaces:false", true, true, { allowWorkspaces: false }, { search: 0, chat: 1, workspaces: 0, builder: 0 }),
  S("agent auto + allowSearch:true", true, true, { allowSearch: true }, { search: 1, chat: 1, workspaces: 1, builder: 0 }),
  S("agent auto + allowSearch:false", true, true, { allowSearch: false }, { search: 0, chat: 1, workspaces: 1, builder: 0 }),
  S("search auto + allowSearch:false (repli accueil)", false, false, { allowSearch: false }, { search: 1, chat: 0, workspaces: 0, builder: 0 }),
  S("allowAgentBuilder:true sans licence", false, false, { allowAgentBuilder: true }, { search: 1, chat: 0, workspaces: 0, builder: 0 }),
  S("allowAgentBuilder:false avec licence", true, false, { allowAgentBuilder: false }, { search: 1, chat: 0, workspaces: 0, builder: 0 }),
  S("tous flags false (cas de l'utilisateur)", true, true, { allowSearch: false, allowAgent: false, allowWorkspaces: false, allowAgentBuilder: false }, { search: 1, chat: 0, workspaces: 0, builder: 0 }),
  S("allowSearch+allowAgent+agentHome ('/' = chat)", false, false, { allowSearch: true, allowAgent: true, agentHome: true }, { search: 1, chat: 1, workspaces: 0, builder: 0 }, true),
  S("agent auto + allowSearch+agentHome ('/' = chat)", true, true, { allowSearch: true, agentHome: true }, { search: 1, chat: 1, workspaces: 1, builder: 0 }, true),
  S("agentHome sans agent (ignoré, '/' = search)", false, false, { agentHome: true }, { search: 1, chat: 0, workspaces: 0, builder: 0 }),
  S("builder: licence + allowAgentBuilder:true", true, false, { allowAgentBuilder: true }, { search: 1, chat: 0, workspaces: 0, builder: 1 }),
  S("builder: licence + allowAgentBuilder:\"yes\" (non booléen)", true, false, { allowAgentBuilder: "yes" }, { search: 1, chat: 0, workspaces: 0, builder: 0 }),
  S("builder: licence + allowAgentBuilder:true + agent configuré", true, true, { allowAgentBuilder: true }, { search: 0, chat: 1, workspaces: 1, builder: 1 }),
  S("builder: allowAgentBuilder:true + JSON agent_builder absent", true, false, { allowAgentBuilder: true }, { search: 1, chat: 0, workspaces: 0, builder: 1 }, false, null)
];

const ROUTES = { search: "/search", collections: "/collections", chat: "/chat", workspaces: "/workspaces", agents: "/agents" };
let failed = 0;
const only = argv;
for (const { name, scenario: sc, expect, homeOnChat } of SC.filter(x => !only.length || only.some(o => x.name.includes(o)))) {
  scenario = sc;
  await page.send("Page.navigate", { url: "about:blank" });
  await sleep(500);
  await page.send("Page.navigate", { url: URL_ });
  let ready = false;
  for (let i = 0; i < 40; i++) { await sleep(700); if (await ev(`!!document.querySelector('app-sidebar a') && document.readyState==='complete'`).catch(() => false)) { ready = true; break; } }
  await sleep(1500);
  const labels = ready ? await ev(`[...document.querySelectorAll('app-sidebar a, app-sidebar button')].map(e => e.textContent.trim().replace(/\\s+/g,' ')).filter(Boolean)`) : [];
  const has = l => labels.includes(l);
  const got = { search: +(has("New search") && has("History") && has("Collections")), chat: +(has("New chat") && has("Search chats")), workspaces: +has("Workspaces"), builder: +has("Agent Builder") };
  const home = await ev("location.hash");
  // accessibilité directe des routes
  const reach = {};
  for (const [k, r] of Object.entries(ROUTES)) {
    await ev(`location.hash = '#${r}'`);
    await sleep(1300);
    const h = await ev("location.hash");
    reach[k] = h.startsWith("#" + r) ? 1 : 0;
  }
  const expReach = { search: expect.search, collections: expect.search, chat: expect.chat, workspaces: expect.workspaces, agents: expect.builder };
  // Sidebar attendue = ce qui est disponible, quelle que soit la route d'arrivée (ES : !1173 « show the search and
  // agent entries on every route »). Avant ce correctif, la sidebar ne montrait que la section courante.
  const expSidebar = expect;
  const okSidebar = JSON.stringify(got) === JSON.stringify(expSidebar);
  const okRoutes = JSON.stringify(reach) === JSON.stringify(expReach);
  const homeOk = (expect.search && !homeOnChat ? home === "#/" : home.startsWith("#/chat"));
  const ok = okSidebar && okRoutes && homeOk;
  if (!ok) failed++;
  console.log(`${ok ? "✔" : "✘"} ${name}`);
  console.log(`   sidebar ${JSON.stringify(got)}${okSidebar ? "" : "  ATTENDU " + JSON.stringify(expSidebar)}`);
  if (!okSidebar) console.log(`   libellés ${JSON.stringify(labels)}`);
  console.log(`   routes  ${JSON.stringify(reach)}${okRoutes ? "" : "  ATTENDU " + JSON.stringify(expReach)}`);
  console.log(`   accueil ${home}${homeOk ? "" : "  (attendu " + (expect.search && !homeOnChat ? "#/" : "#/chat…") + ")"}`);
}
scenario = null;
await page.send("Fetch.disable").catch(() => {});
console.log(`\n${failed ? "✘ " + failed + " scénario(s) en échec" : "✔ tous les scénarios passent"} sur ${SC.length}`);
process.exit(failed ? 1 : 0);
