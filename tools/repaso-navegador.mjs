/*
 * Repaso en navegador: abre las 9 páginas con las 9 clases en Chrome sin ventana y avisa de
 * errores de JavaScript, recursos locales que no cargan, textos «undefined»/«NaN» y páginas vacías.
 *
 * Uso, desde la carpeta del proyecto (Node 22 o posterior y Google Chrome o Edge instalado):
 *   node tools/repaso-navegador.mjs
 *   node tools/repaso-navegador.mjs brujo          solo una clase
 * Si no encuentra el navegador: CHROME="ruta/al/chrome" node tools/repaso-navegador.mjs
 *
 * Levanta su propio servidor estático en un puerto libre y cierra todo al terminar.
 * Sale con código 1 si encuentra algún problema.
 */
import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const only = process.argv[2];

/* Personaje de prueba por clase: rama, raza y facción. */
const CHARS = {
  guerrero: ["armas", "orco", "horda"], paladin: ["ret", "humano", "alianza"], cazador: ["bm", "sky_h", "horda"],
  picaro: ["combate", "nomuerto", "horda"], sacerdote: ["sombras", "enano", "alianza"], chaman: ["mejora", "tauren", "horda"],
  mago: ["escarcha", "gnomo", "alianza"], brujo: ["afliccion", "orco", "horda"], druida: ["feral", "tauren", "horda"]
};
const PAGES = ["index", "mapa", "talentos", "habilidades", "mascotas", "profesiones", "equipo", "mazmorras", "clase"];

/* ---------- Servidor estático ---------- */
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg" };
const server = http.createServer((req, res) => {
  const rel = decodeURIComponent(new URL(req.url, "http://x").pathname).replace(/^\/+/, "") || "index.html";
  const file = path.join(ROOT, rel);
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream", "Cache-Control": "no-store" });
  fs.createReadStream(file).pipe(res);
});
await new Promise(r => server.listen(0, "127.0.0.1", r));
const BASE = "http://127.0.0.1:" + server.address().port;

/* ---------- Chrome sin ventana ---------- */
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
const exe = findBrowser();
if (!exe) { console.error("No encuentro Chrome ni Edge. Indica la ruta con la variable CHROME."); server.close(); process.exit(2); }
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "bitacora-repaso-"));
const browser = spawn(exe, ["--headless=new", "--remote-debugging-port=0", "--user-data-dir=" + profile, "--disable-gpu", "--no-first-run", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
const wsUrl = await new Promise((resolve, reject) => {
  let buf = "";
  browser.stderr.on("data", d => { buf += d; const m = buf.match(/DevTools listening on (ws:\S+)/); if (m) resolve(m[1]); });
  setTimeout(() => reject(new Error("El navegador no arrancó a tiempo")), 20000);
});

function cleanup() {
  try { browser.kill(); } catch (e) { /* ya cerrado */ }
  server.close();
  setTimeout(() => { try { fs.rmSync(profile, { recursive: true, force: true }); } catch (e) { /* Windows puede tardar en soltarlo */ } }, 500);
}

/* ---------- Protocolo de DevTools ---------- */
const root = new WebSocket(wsUrl);
await new Promise(r => root.onopen = r);
let id = 0; const pend = {};
let logs = [];
root.onmessage = m => {
  const d = JSON.parse(m.data);
  if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; return; }
  const p = d.params || {};
  if (d.method === "Runtime.exceptionThrown") logs.push("Excepción: " + (p.exceptionDetails.exception?.description || p.exceptionDetails.text).split("\n")[0]);
  if (d.method === "Runtime.consoleAPICalled" && p.type === "error") logs.push("console.error: " + p.args.map(a => a.value ?? a.description).join(" "));
  /* Solo cuentan los fallos de archivos propios; los CDN externos (Wowhead, fuentes) pueden fallar sin conexión. */
  if (d.method === "Network.loadingFailed" && pend.urls?.[p.requestId]?.startsWith(BASE)) logs.push("No carga: " + pend.urls[p.requestId]);
  if (d.method === "Network.responseReceived" && p.response.url.startsWith(BASE) && p.response.status >= 400) logs.push("HTTP " + p.response.status + ": " + p.response.url);
  if (d.method === "Network.requestWillBeSent") (pend.urls ||= {})[p.requestId] = p.request.url;
};
let session;
const send = (method, params = {}) => new Promise(r => { const i = ++id; pend[i] = r; root.send(JSON.stringify({ id: i, method, params, sessionId: session })); });
const { result: { targetId } } = await send("Target.createTarget", { url: "about:blank" });
session = (await send("Target.attachToTarget", { targetId, flatten: true })).result.sessionId;
await send("Runtime.enable"); await send("Network.enable"); await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 1366, height: 900, deviceScaleFactor: 1, mobile: false });

const CHECK = `(() => {
  const main = document.querySelector("main");
  const text = document.body.innerText;
  return {
    cls: document.body.dataset.class,
    chars: main ? main.innerText.trim().length : 0,
    bad: (text.match(/\\bundefined\\b|\\bNaN\\b|\\[object Object\\]/g) || []).length,
    charbarRows: new Set([...document.querySelectorAll(".charbar-in > *")].map(e => Math.round(e.getBoundingClientRect().top))).size
  };
})()`;

let problems = 0, total = 0;
for (const [cls, [spec, race, faction]] of Object.entries(CHARS)) {
  if (only && cls !== only) continue;
  for (const page of PAGES) {
    logs = [];
    const url = `${BASE}/${page}.html?clase=${cls}&rama=${spec}&faccion=${faction}&raza=${race}&nivel=34`;
    await send("Page.navigate", { url });
    await new Promise(r => setTimeout(r, 1500));
    const v = (await send("Runtime.evaluate", { expression: CHECK, returnByValue: true })).result.result.value;
    const issues = [...logs];
    if (v.cls !== cls) issues.push("La página cargó la clase «" + v.cls + "»");
    if (v.chars < 80) issues.push("Página casi vacía (" + v.chars + " caracteres)");
    if (v.bad) issues.push(v.bad + " textos «undefined», «NaN» u «[object Object]»");
    if (v.charbarRows > 1) issues.push("La barra de personaje ocupa " + v.charbarRows + " filas a 1366 px");
    total++;
    if (issues.length) { problems++; console.log("✗ " + cls.padEnd(10) + page.padEnd(12) + "\n    " + issues.join("\n    ")); }
    else console.log("✓ " + cls.padEnd(10) + page);
  }
}
console.log("\n" + (total - problems) + " de " + total + " páginas sin problemas.");
root.close();
cleanup();
process.exit(problems ? 1 : 0);
