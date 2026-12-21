/*
 * Piezas comunes de las pruebas en navegador: servidor estático en un puerto libre, Chrome o Edge sin ventana
 * y pestañas manejadas con el protocolo de DevTools. Lo usan repaso-navegador.mjs y pruebas-funciones.mjs.
 * Si no encuentra el navegador: CHROME="ruta/al/chrome" node tools/…
 */
import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

export const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg" };

/* Aviso interno de Chrome: al recargar muy seguido, a veces cambia de página sin la animación de @view-transition.
   No viene del código de la web ni afecta a la página, y salta al azar. Se ignora solo este mensaje exacto. */
const SKIPPED = "InvalidStateError: Transition was aborted because of invalid state. ViewTransition opt-in disabled";

function findBrowser() {
  if (process.env.CHROME) return process.env.CHROME;
  const c = process.platform === "win32" ? [
    process.env["PROGRAMFILES"] + "/Google/Chrome/Application/chrome.exe",
    process.env["PROGRAMFILES(X86)"] + "/Google/Chrome/Application/chrome.exe",
    process.env.LOCALAPPDATA + "/Google/Chrome/Application/chrome.exe",
    process.env["PROGRAMFILES(X86)"] + "/Microsoft/Edge/Application/msedge.exe"
  ] : process.platform === "darwin" ? [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge"
  ] : ["/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/usr/bin/microsoft-edge"];
  return c.find(p => p && fs.existsSync(p));
}

/* Abre servidor y navegador. `override` permite servir otro contenido en una ruta, para simular una versión nueva.
   Con `http.cache` en verdadero responde como un servidor normal, sin `no-store`: el navegador puede reutilizar su caché. */
export async function open() {
  const override = {}, httpOpts = { cache: false };
  const server = http.createServer((req, res) => {
    const rel = decodeURIComponent(new URL(req.url, "http://x").pathname).replace(/^\/+/, "") || "index.html";
    const file = path.join(ROOT, rel), head = { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream", ...(httpOpts.cache ? { "Cache-Control": "max-age=600" } : { "Cache-Control": "no-store" }) };
    if (override[rel] !== undefined) { res.writeHead(200, head); res.end(override[rel]); return; }
    if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, head);
    fs.createReadStream(file).pipe(res);
  });
  await new Promise(r => server.listen(0, "127.0.0.1", r));
  const BASE = "http://127.0.0.1:" + server.address().port;

  const exe = findBrowser();
  if (!exe) { console.error("No encuentro Chrome ni Edge. Indica la ruta con la variable CHROME."); process.exit(2); }
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "bitacora-repaso-"));
  const browser = spawn(exe, ["--headless=new", "--remote-debugging-port=0", "--user-data-dir=" + profile, "--disable-gpu", "--no-first-run", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  const wsUrl = await new Promise((resolve, reject) => {
    let buf = "";
    browser.stderr.on("data", d => { buf += d; const m = buf.match(/DevTools listening on (ws:\S+)/); if (m) resolve(m[1]); });
    setTimeout(() => reject(new Error("El navegador no arrancó a tiempo")), 20000).unref();
  });
  const root = new WebSocket(wsUrl);
  await new Promise(r => root.onopen = r);
  let id = 0;
  const pend = {}, sessions = {};
  root.onmessage = m => {
    const d = JSON.parse(m.data);
    if (d.id) { pend[d.id]?.(d); delete pend[d.id]; } else sessions[d.sessionId]?.(d.method, d.params || {});
  };
  const call = (sessionId, method, params = {}) => new Promise((r, no) => {
    const i = ++id;
    pend[i] = d => d.error ? no(new Error(method + ": " + d.error.message)) : r(d.result);
    root.send(JSON.stringify({ id: i, method, params, sessionId }));
  });

  /* Pestaña nueva, con los errores de cada página en `logs`. Con `isolated` tiene su propio almacenamiento. */
  async function newPage({ isolated = false } = {}) {
    const ctx = isolated ? await call(undefined, "Target.createBrowserContext") : {};
    const { targetId } = await call(undefined, "Target.createTarget", { url: "about:blank", browserContextId: ctx.browserContextId });
    const { sessionId } = await call(undefined, "Target.attachToTarget", { targetId, flatten: true });
    const urls = {}, waiters = [];
    const page = { logs: [], browserContextId: ctx.browserContextId, send: (m, p) => call(sessionId, m, p) };
    sessions[sessionId] = (method, p) => {
      if (method === "Runtime.exceptionThrown") {
        const text = (p.exceptionDetails.exception?.description || p.exceptionDetails.text).split("\n")[0];
        if (text !== SKIPPED) page.logs.push("Excepción: " + text);
      }
      if (method === "Runtime.consoleAPICalled" && p.type === "error") page.logs.push("console.error: " + p.args.map(a => a.value ?? a.description).join(" "));
      /* Solo cuentan los fallos de archivos propios; los CDN externos (Wowhead, fuentes) pueden fallar sin conexión. */
      if (method === "Network.requestWillBeSent") urls[p.requestId] = p.request.url;
      if (method === "Network.loadingFailed" && !p.canceled && urls[p.requestId]?.startsWith(BASE)) page.logs.push("No carga: " + urls[p.requestId]);
      if (method === "Network.responseReceived" && p.response.url.startsWith(BASE) && p.response.status >= 400) page.logs.push("HTTP " + p.response.status + ": " + p.response.url);
      if (method === "Fetch.requestPaused") page.onFetch?.(p)?.catch(() => { /* la página ya no está */ });
      for (let i = waiters.length - 1; i >= 0; i--) if (waiters[i].method === method) waiters.splice(i, 1)[0].done();
    };
    /* Espera al evento de carga de verdad; el límite solo salta si un CDN externo no responde. */
    page.loaded = (ms = 20000) => new Promise(r => {
      const t = setTimeout(r, ms);
      waiters.push({ method: "Page.loadEventFired", done: () => { clearTimeout(t); r(); } });
    });
    page.goto = async url => {
      page.logs = [];
      const l = page.loaded();
      const nav = await page.send("Page.navigate", { url: /^\w+:/.test(url) ? url : BASE + "/" + url });
      if (nav.loaderId) await l;      // sin loaderId solo ha cambiado el ancla: la página no se vuelve a cargar
    };
    page.eval = async expression => {
      const r = await page.send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true, userGesture: true });
      if (r.exceptionDetails) throw new Error((r.exceptionDetails.exception?.description || r.exceptionDetails.text).split("\n")[0] + " en: " + expression.slice(0, 120));
      return r.result.value;
    };
    /* Espera hasta que la expresión sea cierta. */
    page.until = async (expression, ms = 8000) => {
      const end = Date.now() + ms;
      for (;;) {
        const v = await page.eval(expression).catch(() => false);      // durante una navegación no hay página
        if (v) return v;
        if (Date.now() > end) throw new Error("No llega a cumplirse: " + expression.slice(0, 160));
        await new Promise(r => setTimeout(r, 40));
      }
    };
    page.key = async (key, { text, modifiers = 0, code } = {}) => {
      const k = { key, code: code || key, modifiers, text, windowsVirtualKeyCode: { Enter: 13, Escape: 27, Tab: 9, ArrowRight: 39, ArrowDown: 40, ArrowUp: 38 }[key] || key.toUpperCase().charCodeAt(0) };
      await page.send("Input.dispatchKeyEvent", { ...k, type: text ? "keyDown" : "rawKeyDown" });
      await page.send("Input.dispatchKeyEvent", { ...k, type: "keyUp", text: undefined });
    };
    page.close = () => call(undefined, "Target.closeTarget", { targetId });
    await page.send("Runtime.enable"); await page.send("Network.enable"); await page.send("Page.enable");
    await page.send("Emulation.setDeviceMetricsOverride", { width: 1366, height: 900, deviceScaleFactor: 1, mobile: false });
    return page;
  }

  const stopServer = () => new Promise(r => { if (!server.listening) return r(); server.close(r); server.closeAllConnections(); });
  async function close() {
    await stopServer();
    const gone = new Promise(r => browser.once("exit", r));
    await call(undefined, "Browser.close").catch(() => browser.kill());
    await Promise.race([gone, new Promise(r => setTimeout(r, 5000).unref())]);
    try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch (e) { /* Windows puede tardar en soltarlo */ }
  }
  return { BASE, newPage, call, close, stopServer, override, http: httpOpts };
}
