#!/usr/bin/env node
/**
 * Accessibility audit harness — drives a real Edge (or any Chromium) over the Chrome DevTools
 * Protocol and reports WCAG 2.2 AA issues for a page, in every interactive state and theme.
 *
 * Zero dependency in the project: Node >= 22 ships a global WebSocket, and axe-core is installed
 * on first run into `vendor/` (git-ignored), never into the app's package.json.
 *
 * Usage:
 *   node cdp-a11y.mjs --url https://localhost:4200/#/
 *   node cdp-a11y.mjs --url https://localhost:4200/search --themes light --states default
 *
 * Options:
 *   --url <url>          page to audit (required)
 *   --themes <list>      light,dark            (default: light,dark)
 *   --states <list>      subset of the route's declared states (default: all of them)
 *   --port <n>           CDP port              (default: 9222)
 *   --out <dir>          report directory      (default: ../reports/<route>)
 *   --no-launch          fail instead of starting Edge when the CDP port is closed
 *   --auth-timeout <ms>  how long to wait for the user to sign in (default: 300000)
 *   --keyboard-stops <n> max Tab presses in the keyboard walk (default: 60)
 */

import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { readySelectorForRoute, statesForRoute } from "./states.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
export const SKILL_DIR = resolve(HERE, "..");
const VENDOR_DIR = join(SKILL_DIR, "vendor");
const AXE_PATH = join(VENDOR_DIR, "node_modules", "axe-core", "axe.min.js");

const EDGE_CANDIDATES = ["C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe", "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe"];

// WCAG 2.2 AA + the best-practice ruleset (reported separately, never mixed with real failures).
const AXE_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"];

// ---------------------------------------------------------------------------- args

function parseArgs(argv) {
  const args = { themes: "light,dark", port: "9222", launch: true, authTimeout: "300000", keyboardStops: "60" };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--no-launch") args.launch = false;
    else if (arg.startsWith("--")) {
      const key = arg.slice(2).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      args[key] = argv[i + 1]?.startsWith("--") ? "true" : argv[++i];
    }
  }
  if (!args.url) fail("--url is required, e.g. --url https://localhost:4200/#/");
  return args;
}

export const log = (...parts) => console.log(...parts);
export const fail = message => {
  console.error(`\n✖ ${message}\n`);
  process.exit(1);
};
export const sleep = ms => new Promise(done => setTimeout(done, ms));

// ---------------------------------------------------------------------------- CDP client

export class CDP {
  #socket;
  #nextId = 1;
  #pending = new Map();

  static async attach(port, targetUrl, targetId) {
    const target = await CDP.#findTarget(port, targetUrl, targetId);
    const client = new CDP();
    await client.#connect(target.webSocketDebuggerUrl);
    return client;
  }

  static async #findTarget(port, targetUrl, targetId) {
    const targets = await fetch(`http://127.0.0.1:${port}/json/list`).then(r => r.json());
    const wanted = targetId && targets.find(t => t.id === targetId);
    if (wanted) return wanted;
    const pages = targets.filter(t => t.type === "page" && !t.url.startsWith("devtools://"));
    if (!pages.length) throw new Error("no page target exposed on the CDP port");
    const host = new URL(targetUrl).host;
    // Prefer a tab already on the audited host — the user may have several tabs open.
    return pages.find(t => t.url.includes(host)) ?? pages[0];
  }

  #connect(wsUrl) {
    return new Promise((done, reject) => {
      this.#socket = new WebSocket(wsUrl);
      this.#socket.addEventListener("open", () => done());
      this.#socket.addEventListener("error", () => reject(new Error(`cannot open ${wsUrl}`)));
      this.#socket.addEventListener("message", event => {
        const message = JSON.parse(event.data);
        const pending = this.#pending.get(message.id);
        if (!pending) return; // an event we do not subscribe to
        this.#pending.delete(message.id);
        message.error ? pending.reject(new Error(`${message.error.message} (${JSON.stringify(message.error.data ?? "")})`)) : pending.resolve(message.result);
      });
    });
  }

  send(method, params = {}) {
    const id = this.#nextId++;
    this.#socket.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve, reject) => {
      this.#pending.set(id, { resolve, reject });
      setTimeout(() => {
        if (this.#pending.delete(id)) reject(new Error(`CDP timeout on ${method}`));
      }, 120_000);
    });
  }

  /** Evaluates an expression in the page and returns its value (promises are awaited). */
  async evaluate(expression) {
    const { result, exceptionDetails } = await this.send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true
    });
    if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
    return result.value;
  }

  close() {
    this.#socket?.close();
  }
}

// ---------------------------------------------------------------------------- bootstrap

export async function ensureAxe() {
  if (existsSync(AXE_PATH)) return readFileSync(AXE_PATH, "utf8");
  log("· axe-core absent — installation dans vendor/ (hors dépôt)…");
  mkdirSync(VENDOR_DIR, { recursive: true });
  writeFileSync(join(VENDOR_DIR, "package.json"), JSON.stringify({ name: "a11y-audit-vendor", private: true }, null, 2));
  await new Promise((done, reject) => {
    const npm = spawn("npm", ["install", "axe-core", "--no-save", "--no-audit", "--no-fund", "--silent"], {
      cwd: VENDOR_DIR,
      stdio: "inherit",
      shell: true
    });
    npm.on("exit", code => (code === 0 ? done() : reject(new Error(`npm install axe-core a échoué (code ${code})`))));
  });
  if (!existsSync(AXE_PATH)) throw new Error(`axe-core installé mais ${AXE_PATH} est introuvable`);
  return readFileSync(AXE_PATH, "utf8");
}

/**
 * `profileName` gives a caller its **own** browser instance.
 *
 * Two audits sharing a port would drive each other's tab: keystrokes land in the wrong page, the
 * theme is toggled under the other one's scan, and both reports are fiction. A distinct port plus a
 * distinct `--user-data-dir` is what makes a session actually isolated — the port alone is not
 * enough, since Edge hands a second launch on the same profile over to the running instance and
 * silently drops the debugging port.
 */
export async function ensureBrowser(port, url, allowLaunch, profileName = ".edge-profile") {
  const reachable = await fetch(`http://127.0.0.1:${port}/json/version`)
    .then(() => true)
    .catch(() => false);
  if (reachable) {
    log(`· navigateur déjà à l'écoute sur le port ${port}`);
    return;
  }
  if (!allowLaunch) fail(`aucun navigateur sur le port ${port} (et --no-launch est actif)`);

  const edge = EDGE_CANDIDATES.find(existsSync);
  if (!edge) fail("msedge.exe introuvable — lancez Edge manuellement avec --remote-debugging-port");
  const profile = join(SKILL_DIR, profileName);
  log(`· démarrage d'Edge (profil jetable ${profile})…`);
  spawn(
    edge,
    [
      `--remote-debugging-port=${port}`,
      `--user-data-dir=${profile}`,
      "--ignore-certificate-errors", // the dev server serves a self-signed cert
      "--no-first-run",
      "--no-default-browser-check",
      "--new-window",
      url
    ],
    { detached: true, stdio: "ignore" }
  ).unref();

  for (let i = 0; i < 60; i++) {
    await sleep(500);
    const up = await fetch(`http://127.0.0.1:${port}/json/version`)
      .then(() => true)
      .catch(() => false);
    if (up) return;
  }
  fail("Edge n'a pas ouvert le port CDP dans les 30 s");
}

/**
 * Makes the session accept the dev server's self-signed certificate.
 *
 * `--ignore-certificate-errors` alone is no longer honoured by current Edge: the interstitial
 * appears anyway, `app-root` never exists, and the harness waits for an authentication that will
 * never come while the page reads "Your connection isn't private". The CDP override is the one that
 * holds, and it has to be re-applied on every attach because it lives on the session, not the
 * profile.
 */
export async function ignoreCertificateErrors(cdp) {
  try {
    await cdp.send("Security.enable");
    await cdp.send("Security.setIgnoreCertificateErrors", { ignore: true });
    return true;
  } catch (error) {
    log(`· impossible d'ignorer les erreurs de certificat via CDP (${error.message}) — acceptez l'exception à la main dans Edge`);
    return false;
  }
}

// ---------------------------------------------------------------------------- page helpers

const PAGE_READY = `(() => {
  const root = document.querySelector('app-root, [ng-version]');
  return !!root && root.children.length > 0 && document.readyState === 'complete';
})()`;

/** Waits for the app to be rendered on the audited route, letting the user sign in meanwhile. */
export async function waitForApp(cdp, url, timeoutMs) {
  const target = new URL(url);
  const targetRoute = routeOf(url);
  const startedAt = Date.now();
  const deadline = startedAt + Number(timeoutMs);
  let announced = false;
  // The window is shared with a human: signing in happens there, and a hand that then browses
  // elsewhere used to strand the wait forever — the page was ready, just on another route, which is
  // neither an auth route nor another origin, so nothing was even announced. Drifting off the target
  // now re-navigates instead of waiting, a few times, out loud.
  let renavigations = 0;
  let driftedSince = null;
  while (Date.now() < deadline) {
    const state = await cdp.evaluate(`({ href: location.href, ready: ${PAGE_READY} })`).catch(() => null); // navigation in flight: the execution context is being replaced
    if (state) {
      const onRoute = state.href.startsWith(target.origin) && routeOf(state.href).startsWith(targetRoute);
      if (onRoute && state.ready) return;
      // The sign-in page is not necessarily on another origin: with credentials authentication it
      // is a route of the app itself, and only the route tells the two apart.
      //
      // And the message has to be earned: announcing on "8 s without being ready" cried wolf on
      // every slow reload, which is worse than silence — a real expiry then reads as noise. Only an
      // authentication route, or another origin entirely, is evidence that a human is needed.
      const onAuthRoute = /\/(login|signin|sign-in|auth|sso)\b/i.test(routeOf(state.href));
      const offOrigin = !state.href.startsWith(target.origin);
      // Ready, same origin, wrong route, and not signing in: someone navigated. Give it two seconds
      // in case it is the application's own redirect settling, then steer back.
      if (state.ready && !onRoute && !offOrigin && !onAuthRoute) {
        driftedSince ??= Date.now();
        if (Date.now() - driftedSince > 2000 && renavigations < 5) {
          renavigations++;
          log(`· la page a dérivé vers ${routeOf(state.href)} — retour sur ${targetRoute} (${renavigations}/5)`);
          await cdp.send("Page.navigate", { url }).catch(() => {});
          driftedSince = null;
        }
      } else {
        driftedSince = null;
      }
      if (!announced && (onAuthRoute || offOrigin) && Date.now() - startedAt > 3000) {
        log(`\n  ⏳ Authentification requise — connectez-vous dans la fenêtre Edge.\n     (page courante : ${state.href})\n`);
        announced = true;
      }
    }
    await sleep(1000);
  }
  fail(
    `délai d'authentification dépassé — la page auditée n'a jamais été atteinte${
      renavigations ? ` (${renavigations} tentative(s) de retour sur ${targetRoute})` : ""
    }`
  );
}

/**
 * `authTimeout` is what makes a mid-run session expiry survivable.
 *
 * The wait used to be a hard 60 s: a session that lapsed at the eighth minute of a nine-minute run
 * killed the whole run before anyone could type a password. It is the same wait as the initial one, so
 * it takes the same budget.
 */
export async function gotoState(cdp, url, readySelector, authTimeout = 60_000) {
  await cdp.send("Page.navigate", { url });
  await sleep(300);
  // With hash routing, navigating to a URL that differs only by its fragment is a same-document
  // navigation: the previous scenario's leftovers (open popover, selected record, toggled switch)
  // would survive into the next state. Reload for real so every state starts from a fresh page.
  if (new URL(url).hash) await cdp.send("Page.reload", {});
  await sleep(500);
  await waitForApp(cdp, url, authTimeout);
  // `app-root` exists long before the route is painted: without waiting for a selector that only
  // the rendered route produces, every state after the first one is audited on an empty shell —
  // axe then reports a spotlessly clean page.
  const appeared = await waitForSelector(cdp, readySelector, 30_000);
  if (!appeared) log(`    ⚠ page jamais rendue (sélecteur « ${readySelector} » absent) — état probablement inexploitable`);
  await waitForStableDom(cdp);
  // Returned, and not only logged: a caller that judges criteria on this state has to be able to
  // refuse to, rather than report conformity measured on an empty shell.
  return appeared;
}

export async function waitForSelector(cdp, selector, timeoutMs) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const found = await cdp.evaluate(`!!document.querySelector(${JSON.stringify(selector)})`).catch(() => false);
    if (found) return true;
    await sleep(300);
  }
  return false;
}

/** Waits until the DOM stops growing — the aggregations and widgets land asynchronously. */
export async function waitForStableDom(cdp, tries = 12) {
  let previous = -1;
  for (let i = 0; i < tries; i++) {
    const count = await cdp.evaluate("document.getElementsByTagName('*').length").catch(() => -1);
    if (count > 0 && count === previous) return;
    previous = count;
    await sleep(500);
  }
}

/**
 * Switches the theme and *proves* it took effect.
 *
 * The app re-syncs the `dark` class from persisted user settings (app.component.ts) and from the
 * `prefers-color-scheme` listener, so a single `classList.toggle` can be silently reverted — the
 * page then paints a light background with dark-theme token values, and every contrast reading is
 * an artefact. The returned witness is stored in the report so a contrast finding can be trusted.
 */
export async function applyTheme(cdp, theme) {
  const wantDark = theme === "dark";
  await cdp.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: theme }] });

  // The class sticking is NOT proof the theme took: a page can carry `dark` on <html> while large
  // surfaces are still painted with light values. Two runs on an identical DOM, both "verified",
  // once reported 6 contrast violations and once none — the difference being a search pill still at
  // rgb(255,255,255) over a body already at rgb(26,31,35). So the witness samples the *surfaces* and
  // requires them to (a) stop changing between two reads and (b) agree with the theme's lightness.
  const SURFACES = `(() => {
    const luminance = value => {
      const parts = String(value).match(/-?[\\d.]+/g);
      if (!parts) return null;
      const [r, g, b, a = 1] = parts.map(Number);
      if (a < 0.9) return null; // translucent: it shows whatever is behind, not its own lightness
      const channel = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
      return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
    };
    const sampled = [];
    for (const el of document.querySelectorAll('body, main, searchbar, sidebar, [data-sidebar=sidebar], record-card, [role=tabpanel]')) {
      const bg = getComputedStyle(el).backgroundColor;
      const l = luminance(bg);
      if (l === null) continue;
      const box = el.getBoundingClientRect();
      if (box.width * box.height < 2000) continue; // a sliver tells nothing about the page's ground
      sampled.push({ on: el.tagName.toLowerCase(), background: bg, luminance: Math.round(l * 1000) / 1000 });
    }
    return sampled;
  })()`;

  let witness = null;
  for (let attempt = 0; attempt < 8; attempt++) {
    await cdp.evaluate(`document.documentElement.classList.toggle('dark', ${wantDark}), true`);
    await sleep(500); // CSS transitions on colour are 150 ms; leave room for the app's own effects
    witness = await cdp.evaluate(`(() => {
      const root = getComputedStyle(document.documentElement);
      return {
        darkClass: document.documentElement.classList.contains('dark'),
        fontSecondaryAlt: root.getPropertyValue('--font-secondary-base-alt').trim(),
        bodyBackground: getComputedStyle(document.body).backgroundColor
      };
    })()`);
    if (witness.darkClass !== wantDark) continue;

    const first = await cdp.evaluate(SURFACES);
    await sleep(600);
    const second = await cdp.evaluate(SURFACES);
    const stable = JSON.stringify(first) === JSON.stringify(second);
    const stillDark = await cdp.evaluate("document.documentElement.classList.contains('dark')");

    // The page ground has to follow the theme — that is the one surface with no licence to differ.
    const body = second.find(s => s.on === "body");
    const groundMatches = !body || (wantDark ? body.luminance < 0.35 : body.luminance > 0.35);

    // Other panels may legitimately contradict the theme: Mint's sidebar is dark in BOTH themes, and
    // disqualifying the run over it silently downgraded every contrast verdict to "à vérifier". They
    // are recorded, not used as a veto — stability across two reads is what catches a page caught
    // mid-repaint, which was the actual failure mode.
    const strays = second.filter(s => s.on !== "body" && (wantDark ? s.luminance > 0.5 : s.luminance < 0.15));

    if (stable && stillDark === wantDark && groundMatches) {
      return { ...witness, surfaces: second, straySurfaces: strays, verified: true };
    }
    if (attempt === 7) {
      return {
        ...witness,
        surfaces: second,
        straySurfaces: strays,
        verified: false,
        why: !groundMatches ? `le fond de page ne suit pas le thème (body ${body.background})` : "les surfaces changeaient encore entre deux lectures"
      };
    }
  }
  log(`    ⚠ thème « ${theme} » non stabilisé — les mesures de contraste de cet état sont à écarter`);
  return { ...witness, verified: false };
}

export const CSS_PATH_FN = `
  function cssPath(el) {
    const parts = [];
    while (el && el.nodeType === 1 && parts.length < 6) {
      let part = el.tagName.toLowerCase();
      if (el.id) { parts.unshift(part + '#' + el.id); break; }
      const cls = (el.getAttribute('class') || '').trim().split(/\\s+/).filter(Boolean).slice(0, 2).join('.');
      if (cls) part += '.' + cls;
      parts.unshift(part);
      el = el.parentElement;
    }
    return parts.join(' > ');
  }`;

// ---------------------------------------------------------------------------- actions

export async function runAction(cdp, action) {
  switch (action.type) {
    case "click":
      await cdp.evaluate(`(() => {
        const el = document.querySelector(${JSON.stringify(action.selector)});
        if (!el) return false;
        el.scrollIntoView({ block: 'center' });
        el.focus?.();
        el.click();
        return true;
      })()`);
      await sleep(400);
      break;
    case "clickEach": {
      // A scripted `click()` reaches what no user can: a `visibility: hidden` trigger still fires its
      // `popovertarget`. The overflow button of `navbar-tabs` is hidden and aria-disabled while every tab
      // fits; clicking it opened an empty, unnamed `<menu>` that the keyboard walk then reported as a
      // « focusable without name » stop (found on /search, state `tabs`). The page was fine, the click
      // was not one: only what is rendered, and not under another element, is clicked.
      const count = await cdp.evaluate(`document.querySelectorAll(${JSON.stringify(action.selector)}).length`);
      const skipped = [];
      for (let i = 0; i < count; i++) {
        const outcome = await cdp.evaluate(`(() => {
          const el = document.querySelectorAll(${JSON.stringify(action.selector)})[${i}];
          if (!el) return { clicked: false, why: "absent" };
          const name = (el.getAttribute("aria-label") || el.textContent || el.tagName).trim().replace(/\\s+/g, " ").slice(0, 30);
          const shown = el.checkVisibility({ visibilityProperty: true });
          const box = el.getBoundingClientRect();
          if (!shown || box.width === 0 || box.height === 0) return { clicked: false, why: "non rendu", name };
          if (el.hasAttribute("inert") || el.closest("[inert]")) return { clicked: false, why: "inert", name };
          el.focus?.();
          el.click();
          return { clicked: true };
        })()`);
        if (outcome.clicked) await sleep(action.delay ?? 400);
        else skipped.push(`${outcome.name ?? "?"} (${outcome.why})`);
      }
      if (skipped.length)
        log(
          `    · clickEach « ${action.selector.slice(0, 50)} » : ${skipped.length} cible(s) que personne ne peut cliquer, ignorée(s) : ${skipped.join(", ")}`
        );
      break;
    }
    case "type":
      await cdp.evaluate(`(() => {
        const el = document.querySelector(${JSON.stringify(action.selector)});
        if (!el) return false;
        el.focus();
        return true;
      })()`);
      for (const char of action.text) {
        await cdp.send("Input.dispatchKeyEvent", { type: "keyDown", text: char, key: char });
        await cdp.send("Input.dispatchKeyEvent", { type: "keyUp", key: char });
        await sleep(80);
      }
      await sleep(600);
      break;
    case "key":
      // `pressKey` already took a modifier bitmask; the action just never passed one, so a state
      // could not exercise a shortcut.
      await pressKey(cdp, action.key, action.modifiers ?? 0);
      break;
    case "waitFor": {
      const deadline = Date.now() + (action.timeout ?? 5000);
      while (Date.now() < deadline) {
        if (await cdp.evaluate(`!!document.querySelector(${JSON.stringify(action.selector)})`)) return;
        await sleep(200);
      }
      log(`    ⚠ waitFor: ${action.selector} jamais apparu`);
      break;
    }
    case "wait":
      await sleep(action.ms);
      break;
    case "eval":
      await cdp.evaluate(action.expression);
      break;
  }
}

export const KEYS = {
  Tab: { windowsVirtualKeyCode: 9, code: "Tab", key: "Tab" },
  Escape: { windowsVirtualKeyCode: 27, code: "Escape", key: "Escape" },
  Enter: { windowsVirtualKeyCode: 13, code: "Enter", key: "Enter" },
  ArrowUp: { windowsVirtualKeyCode: 38, code: "ArrowUp", key: "ArrowUp" },
  ArrowDown: { windowsVirtualKeyCode: 40, code: "ArrowDown", key: "ArrowDown" },
  ArrowRight: { windowsVirtualKeyCode: 39, code: "ArrowRight", key: "ArrowRight" },
  ArrowLeft: { windowsVirtualKeyCode: 37, code: "ArrowLeft", key: "ArrowLeft" },
  Space: { windowsVirtualKeyCode: 32, code: "Space", key: " " },
  // F6 cycles the page regions — the convention the zone navigation uses.
  F6: { windowsVirtualKeyCode: 117, code: "F6", key: "F6" },
  // Letters, for combinations such as Ctrl+K. `code` is what the shortcut engine compares digits on,
  // and `key` what it compares letters on, so both are sent.
  KeyK: { windowsVirtualKeyCode: 75, code: "KeyK", key: "k" },
  // The letters of the global navigation family (src/core/navigation-shortcuts.ts): Alt+N, Alt+S, Alt+A.
  KeyA: { windowsVirtualKeyCode: 65, code: "KeyA", key: "a" },
  KeyN: { windowsVirtualKeyCode: 78, code: "KeyN", key: "n" },
  KeyS: { windowsVirtualKeyCode: 83, code: "KeyS", key: "s" },
  // Digits, for the Alt+0..5 zone shortcuts. `code` is what the application matches on — that is the
  // whole point of the shortcut engine, so sending a plausible `code` is what makes the test real.
  ...Object.fromEntries(
    Array.from({ length: 10 }, (_, digit) => [`Digit${digit}`, { windowsVirtualKeyCode: 48 + digit, code: `Digit${digit}`, key: String(digit) }])
  )
};

/** CDP modifier bitmask. */
export const MOD = { alt: 1, ctrl: 2, meta: 4, shift: 8 };

export async function pressKey(cdp, keyName, modifiers = 0) {
  const descriptor = KEYS[keyName];
  if (!descriptor) throw new Error(`touche non gérée : ${keyName}`);
  const base = { ...descriptor, nativeVirtualKeyCode: descriptor.windowsVirtualKeyCode, modifiers };
  await cdp.send("Input.dispatchKeyEvent", { type: "rawKeyDown", ...base });
  await cdp.send("Input.dispatchKeyEvent", { type: "keyUp", ...base });
  await sleep(120);
}

// ---------------------------------------------------------------------------- checks

/**
 * Waits until every `sonner-a11y` toast has finished its enter/exit transition.
 *
 * A toast fades in over 0.4 s (`opacity` 0 → 1). axe blends the colours with the page behind it, so a
 * scan during the fade reports a contrast ratio that no user ever sees (measured 1.2:1 on a title that
 * is 4.5:1+ once settled). The session-expiry warning shows up on its own timer, so it lands in an
 * arbitrary state of the audit and the failure looks real but never reproduces. Waits on the
 * transitions themselves (`getAnimations()`), not on a fixed delay, and gives up after `timeout`.
 * Returns what it saw so the report can say whether a toast was on screen during the scan.
 */
export async function waitForToastsSettled(cdp, timeout = 3000) {
  return cdp
    .evaluate(
      `(async () => {
        const toasts = () => {
          const root = document.querySelector('[data-sonner-toasters]')?.shadowRoot;
          return root ? [...root.querySelectorAll('[data-sonner-toast]')] : [];
        };
        const busy = () => toasts().some(t => t.getAnimations({ subtree: true }).length > 0 || t.dataset.state === 'created');
        const started = performance.now();
        while (busy() && performance.now() - started < ${timeout}) await new Promise(r => setTimeout(r, 50));
        return { present: toasts().length, settled: !busy(), waitedMs: Math.round(performance.now() - started) };
      })()`
    )
    .catch(() => ({ present: 0, settled: true, waitedMs: 0 }));
}

export async function runAxe(cdp, axeSource) {
  // Inject the library as its own script (never inlined in a template literal: 600 KB of source
  // re-serialized per call would be pointless) — CDP evaluation bypasses the page CSP.
  const alreadyThere = await cdp.evaluate("typeof window.axe !== 'undefined'");
  if (!alreadyThere) {
    const { exceptionDetails } = await cdp.send("Runtime.evaluate", { expression: axeSource, returnByValue: false });
    if (exceptionDetails) throw new Error(`injection d'axe-core impossible : ${exceptionDetails.text}`);
  }
  const tags = JSON.stringify(AXE_TAGS);
  const toasts = await waitForToastsSettled(cdp);
  if (!toasts.settled) log(`    ⚠ un toast animait encore après ${toasts.waitedMs} ms — ses mesures de contraste sont à écarter`);
  const result = await cdp.evaluate(`
    axe.run(document, { runOnly: { type: 'tag', values: ${tags} }, resultTypes: ['violations', 'incomplete'] })
      .then(r => ({
        violations: r.violations.map(v => ({
          id: v.id, impact: v.impact, help: v.help, helpUrl: v.helpUrl,
          tags: v.tags.filter(t => t.startsWith('wcag') || t === 'best-practice'),
          nodes: v.nodes.slice(0, 8).map(n => ({
            target: n.target.flat().join(' '),
            html: n.html.slice(0, 260),
            summary: (n.failureSummary || '').slice(0, 400)
          })),
          total: v.nodes.length
        })),
        incomplete: r.incomplete.map(v => ({
          id: v.id, impact: v.impact, help: v.help,
          nodes: v.nodes.slice(0, 4).map(n => ({ target: n.target.flat().join(' '), html: n.html.slice(0, 200) })),
          total: v.nodes.length
        }))
      }))`);
  return { ...result, toasts };
}

/**
 * Reads the accessibility tree the browser actually exposes — the DOM can look right while the
 * AX tree is empty (an <img> with no src, an aria-label on an ignored node, …).
 */
async function analyzeAxTree(cdp) {
  const { nodes } = await cdp.send("Accessibility.getFullAXTree");
  const named = node => node.name?.value?.trim() ?? "";
  const roleOf = node => node.role?.value ?? "";
  const interactive = new Set(["button", "link", "checkbox", "radio", "textbox", "combobox", "searchbox", "tab", "menuitem", "switch", "slider", "option"]);
  const landmarkRoles = new Set(["banner", "navigation", "main", "search", "complementary", "contentinfo", "form", "region"]);

  const unnamed = [];
  const landmarks = [];
  const headings = [];
  const tabs = [];
  const comboboxes = [];
  const images = [];

  for (const node of nodes) {
    const role = roleOf(node);
    const name = named(node);
    const prop = key => node.properties?.find(p => p.name === key)?.value?.value;
    if (node.ignored) continue;

    if (interactive.has(role) && !name && !prop("hidden")) {
      unnamed.push({ role, backendId: node.backendDOMNodeId, description: node.description?.value ?? null });
    }
    if (landmarkRoles.has(role)) landmarks.push({ role, name });
    if (role === "heading") headings.push({ level: prop("level") ?? null, name });
    if (role === "tab")
      tabs.push({
        name,
        selected: prop("selected") ?? null,
        disabled: prop("disabled") ?? null,
        controls: !!node.properties?.find(p => p.name === "controls")
      });
    if (role === "combobox" || role === "searchbox") {
      comboboxes.push({
        role,
        name,
        expanded: prop("expanded") ?? null,
        hasPopup: prop("haspopup") ?? null,
        controls: !!node.properties?.find(p => p.name === "controls"),
        activedescendant: !!node.properties?.find(p => p.name === "activedescendant")
      });
    }
    if (role === "image" || role === "img") images.push({ name, backendId: node.backendDOMNodeId });
  }

  return { unnamed, landmarks, headings, tabs, comboboxes, images, totalNodes: nodes.length };
}

/** Walks the page with Tab and records what receives focus, in order. */
export async function keyboardWalk(cdp, maxStops) {
  await cdp.evaluate("document.activeElement && document.activeElement.blur(), true");
  const stops = [];
  const seen = new Map();
  let repeats = 0;

  for (let i = 0; i < maxStops; i++) {
    await pressKey(cdp, "Tab");
    const stop = await cdp.evaluate(`(() => {
      ${CSS_PATH_FN}
      let el = document.activeElement;
      while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement;
      if (!el || el === document.body || el === document.documentElement) return { body: true };
      const cs = getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      return {
        path: cssPath(el),
        tag: el.tagName.toLowerCase(),
        role: el.getAttribute('role'),
        type: el.getAttribute('type'),
        // \`labels\` d'abord : un champ nommé par un <label for> n'a ni aria-label ni texte propre,
        // et serait sinon rapporté à tort comme dépourvu de nom accessible.
        name: ((el.labels && el.labels.length ? el.labels[0].textContent : '') || el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.getAttribute('title') || el.innerText || el.value || '').trim().slice(0, 70),
        tabindex: el.getAttribute('tabindex'),
        ariaDisabled: el.getAttribute('aria-disabled'),
        disabled: el.hasAttribute('disabled'),
        activedescendant: el.getAttribute('aria-activedescendant'),
        focusVisible: el.matches(':focus-visible'),
        outline: cs.outlineStyle === 'none' ? 'none' : cs.outlineStyle + ' ' + cs.outlineWidth,
        boxShadow: cs.boxShadow === 'none' ? 'none' : 'set',
        // L'anneau est souvent porté par un conteneur via \`:has(:focus-visible)\` — la pilule de
        // recherche en est un cas. Ne regarder que l'élément focalisé produirait un faux « pas de
        // focus visible » alors que l'utilisateur voit parfaitement où il est.
        ancestorRing: (() => {
          let parent = el.parentElement;
          for (let depth = 0; parent && depth < 3; depth++, parent = parent.parentElement) {
            const pcs = getComputedStyle(parent);
            if (pcs.outlineStyle !== 'none' && parseFloat(pcs.outlineWidth) > 0) return pcs.outlineStyle + ' ' + pcs.outlineWidth;
            if (pcs.boxShadow !== 'none') return 'box-shadow';
          }
          return null;
        })(),
        size: Math.round(rect.width) + 'x' + Math.round(rect.height),
        hidden: rect.width === 0 || rect.height === 0 || cs.visibility === 'hidden'
      };
    })()`);

    if (stop.body) {
      stops.push({ body: true });
      if (stops.filter(s => s.body).length > 2) break; // cycled back through the browser chrome
      continue;
    }
    const count = (seen.get(stop.path) ?? 0) + 1;
    seen.set(stop.path, count);
    if (count > 1) repeats++;
    stops.push(stop);
    if (repeats > 3) break; // focus is looping: either the walk is done or focus is trapped
  }

  const issues = [];
  for (const stop of stops) {
    if (stop.body) continue;
    if (stop.hidden) issues.push({ kind: "focus-on-hidden", stop });
    // Only conclusive when the browser itself applied `:focus-visible`. When it did not, the
    // element was most likely focused programmatically by a previous action — reported apart
    // instead of being counted as a missing focus indicator.
    if (stop.focusVisible && stop.outline === "none" && stop.boxShadow === "none" && !stop.ancestorRing) issues.push({ kind: "no-visible-focus", stop });
    else if (!stop.focusVisible) issues.push({ kind: "focus-visible-not-applied", stop, note: "à confirmer manuellement" });
    if (Number(stop.tabindex) > 0) issues.push({ kind: "positive-tabindex", stop });
    if (stop.ariaDisabled === "true" && stop.tabindex !== "-1") issues.push({ kind: "aria-disabled-focusable", stop });
    if (!stop.name) issues.push({ kind: "focusable-without-name", stop });
  }
  return { stops, issues };
}

/** Escape must close whatever the state opened (WCAG 2.1.2 / ARIA APG). */
async function escapeCheck(cdp) {
  const before = await cdp.evaluate("document.querySelectorAll(\"[role='listbox'],[role='dialog'],[role='menu'],[data-state='open']\").length");
  if (!before) return null;
  await pressKey(cdp, "Escape");
  await sleep(400);
  const after = await cdp.evaluate("document.querySelectorAll(\"[role='listbox'],[role='dialog'],[role='menu'],[data-state='open']\").length");
  return { before, after, closes: after < before };
}

/** WCAG 1.4.10 reflow: no horizontal scroll at 320 CSS px. */
async function reflowCheck(cdp) {
  await cdp.send("Emulation.setDeviceMetricsOverride", { width: 320, height: 800, deviceScaleFactor: 1, mobile: false });
  await sleep(800);
  const result = await cdp.evaluate(`({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    overflowing: [...document.querySelectorAll('body *')]
      .filter(el => el.getBoundingClientRect().right > 336)
      .slice(0, 8)
      .map(el => el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\\s+/).slice(0,2).join('.') : ''))
  })`);
  await cdp.send("Emulation.clearDeviceMetricsOverride");
  await sleep(400);
  return { ...result, horizontalScroll: result.scrollWidth > result.clientWidth + 2 };
}

// ---------------------------------------------------------------------------- main

/**
 * Mint shows a modal "application under development" notice on every load: it lays an overlay
 * over the page and traps focus for 10 s, which makes every audited state look empty. The app
 * honours `?noDevNotice` to skip it (src/app/app.component.ts) — always audit with it on.
 */
/**
 * The audited route, hash routing included.
 *
 * Mint routes on the fragment (`withHashLocation()`, app/app.config.ts): `/search` really lives
 * at `/#/search`, and such a URL has `/` for a pathname. Reading the pathname alone made the
 * harness look up the states of `/`, fall back to "default only", and — worse — consider any
 * rendered page as "on route", so a post-login redirect to `#/` was audited as if it were the
 * requested page.
 */
export function routeOf(rawUrl) {
  const url = new URL(rawUrl);
  if (url.hash.startsWith("#/")) return url.hash.slice(1).split("?")[0].replace(/\/$/, "") || "/";
  return url.pathname.replace(/(.)\/$/, "$1");
}

export function withoutDevNotice(rawUrl) {
  if (/[?&]noDevNotice\b/.test(rawUrl)) return rawUrl;
  const [beforeHash, hash] = rawUrl.split("#");
  const joined = beforeHash + (beforeHash.includes("?") ? "&" : "?") + "noDevNotice=1";
  return hash === undefined ? joined : `${joined}#${hash}`;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  args.url = withoutDevNotice(args.url);
  const route = routeOf(args.url);
  const outDir = resolve(args.out ? args.out : join(SKILL_DIR, "reports", route.replace(/\W+/g, "-").replace(/^-|-$/g, "") || "root"));
  mkdirSync(outDir, { recursive: true });

  const axeSource = await ensureAxe();
  await ensureBrowser(args.port, args.url, args.launch);

  const cdp = await CDP.attach(args.port, args.url);
  for (const domain of ["Page", "DOM", "Runtime", "Accessibility"]) await cdp.send(`${domain}.enable`);
  await ignoreCertificateErrors(cdp);
  // Without focus emulation, a Tab dispatched while the Edge window sits in the background moves
  // nothing: `activeElement` stays on <body> and the keyboard walk reports a 3-stop page.
  await cdp
    .send("Emulation.setFocusEmulationEnabled", { enabled: true })
    .catch(() => log("· focus emulation indisponible — gardez la fenêtre Edge au premier plan"));
  await cdp.send("Page.bringToFront").catch(() => {});

  log(`\n▶ Audit a11y de ${args.url}`);
  await cdp.send("Page.navigate", { url: args.url });
  await sleep(1000);
  await waitForApp(cdp, args.url, args.authTimeout);
  log("· page prête\n");

  const declared = statesForRoute(route);
  const readySelector = readySelectorForRoute(route);
  const stateNames = args.states ? args.states.split(",").filter(name => name in declared) : Object.keys(declared);
  const themes = args.themes.split(",");
  const report = { url: args.url, route, generatedAt: new Date().toISOString(), runs: [] };

  for (const theme of themes) {
    for (const stateName of stateNames) {
      log(`── ${theme} / ${stateName}`);
      await gotoState(cdp, args.url, readySelector);
      const themeWitness = await applyTheme(cdp, theme);
      for (const action of declared[stateName]) await runAction(cdp, action);
      await sleep(500);

      const run = { theme, state: stateName, themeWitness };
      // Re-read the witness after the state's actions: they can trigger the app's own theme sync.
      run.themeAtScan = await cdp.evaluate(`(() => {
        const root = getComputedStyle(document.documentElement);
        return {
          darkClass: document.documentElement.classList.contains('dark'),
          fontSecondaryAlt: root.getPropertyValue('--font-secondary-base-alt').trim()
        };
      })()`);
      run.themeConsistent = run.themeAtScan.darkClass === (theme === "dark") && run.themeWitness.verified;
      if (!run.themeConsistent) log("    ⚠ thème incohérent au moment du scan — contrastes non fiables pour cet état");
      run.axe = await runAxe(cdp, axeSource);
      run.ax = await analyzeAxTree(cdp);
      run.keyboard = await keyboardWalk(cdp, Number(args.keyboardStops));
      run.escape = await escapeCheck(cdp);
      if (stateName === "default") run.reflow = await reflowCheck(cdp);

      const criticals = run.axe.violations.filter(v => v.impact === "critical" || v.impact === "serious").length;
      log(`   axe: ${run.axe.violations.length} violations (${criticals} critical/serious), ${run.axe.incomplete.length} à vérifier`);
      log(`   AX : ${run.ax.unnamed.length} contrôles sans nom, ${run.ax.landmarks.length} landmarks`);
      log(`   clavier: ${run.keyboard.stops.length} arrêts, ${run.keyboard.issues.length} problèmes\n`);
      report.runs.push(run);
    }
  }

  const outFile = join(outDir, `report-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
  writeFileSync(outFile, JSON.stringify(report, null, 2));
  writeFileSync(join(outDir, "latest.json"), JSON.stringify(report, null, 2));

  summarize(report);
  log(`\n✔ Rapport complet : ${outFile}\n`);
  cdp.close();
}

function summarize(report) {
  const byRule = new Map();
  for (const run of report.runs) {
    for (const violation of run.axe.violations) {
      const entry = byRule.get(violation.id) ?? { ...violation, states: new Set(), nodesSeen: new Set() };
      entry.states.add(`${run.theme}/${run.state}`);
      for (const node of violation.nodes) entry.nodesSeen.add(node.target);
      byRule.set(violation.id, entry);
    }
  }
  const order = { critical: 0, serious: 1, moderate: 2, minor: 3 };
  const sorted = [...byRule.values()].sort((a, b) => (order[a.impact] ?? 9) - (order[b.impact] ?? 9));

  log("\n═══ SYNTHÈSE ═══");
  for (const rule of sorted) {
    log(`\n[${(rule.impact ?? "n/a").toUpperCase()}] ${rule.id} — ${rule.help}`);
    log(`  WCAG   : ${rule.tags.join(", ")}`);
    log(`  États  : ${[...rule.states].join(", ")}`);
    log(`  Cibles : ${[...rule.nodesSeen].slice(0, 6).join(" | ")}`);
  }
  const keyboardIssues = report.runs.flatMap(run => run.keyboard.issues.map(issue => ({ ...issue, where: `${run.theme}/${run.state}` })));
  const grouped = new Map();
  for (const issue of keyboardIssues) {
    const key = `${issue.kind}::${issue.stop.path}`;
    if (!grouped.has(key)) grouped.set(key, { ...issue, count: 0 });
    grouped.get(key).count++;
  }
  if (grouped.size) {
    log("\n─── clavier ───");
    for (const issue of grouped.values()) log(`  ${issue.kind}: ${issue.stop.path} « ${issue.stop.name} » (${issue.stop.size})`);
  }
}

// Exécuté seulement en ligne de commande : ce module est aussi le socle CDP de `rgaa-verify.mjs`,
// qui l'importe pour réutiliser la connexion, l'attente d'authentification et la bascule de thème.
const isEntryPoint = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isEntryPoint) main().catch(error => fail(error.stack ?? error.message));
